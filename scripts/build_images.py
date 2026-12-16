"""Fetch real photographs for concrete headwords from Wikipedia lead images."""
import json, os, re, time, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor

from nltk.corpus import wordnet as wn

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data")
UA = {"User-Agent": "LumenEnglish/1.0 (educational demo)"}

CONCRETE = {
    "noun.animal", "noun.artifact", "noun.body", "noun.food", "noun.object",
    "noun.plant", "noun.substance", "noun.location", "noun.phenomenon",
    "noun.shape", "noun.possession", "noun.quantity", "noun.event",
    "noun.person", "noun.group", "noun.time", "noun.communication",
    "noun.state", "noun.act", "noun.attribute", "noun.cognition",
    "noun.process", "noun.relation", "noun.feeling", "noun.motive",
}
BAD_FILE = re.compile(
    r"(flag|map|logo|seal|coat[_ ]of[_ ]arms|diagram|icon|symbol|chart|graph|"
    r"signature|banner|emblem|screenshot|poster|cover|stamp|coin)", re.I)


def is_concrete(word):
    for syn in wn.synsets(word, pos=wn.NOUN)[:2]:
        if syn.lexname() not in CONCRETE:
            continue
        seen, stack, depth = set(), [syn], 0
        while stack and depth < 12:
            cur = stack.pop()
            if cur.name() in seen:
                continue
            seen.add(cur.name())
            if cur.name().startswith(("physical_entity", "abstraction", "thing")):
                return cur.name().startswith("physical_entity")
            stack.extend(cur.hypernyms())
            depth += 1
    return False


index = json.load(open(os.path.join(DATA, "index.json")))
cands = []
for word, ipa, pos, rank, gloss, lvl in index:
    if "n" not in pos:
        continue
    if rank == 0 or rank > 9000:
        continue
    if not word.isalpha():
        continue
    cands.append(word)
print("noun candidates:", len(cands), flush=True)

concrete = [w for w in cands if is_concrete(w)]
print("concrete:", len(concrete), flush=True)

out = {}
if os.path.exists(os.path.join(DATA, "images.json")):
    out = json.load(open(os.path.join(DATA, "images.json")))


def fetch_batch(words):
    params = urllib.parse.urlencode({
        "action": "query", "format": "json", "redirects": "1",
        "titles": "|".join(words), "prop": "pageimages|pageprops",
        "piprop": "thumbnail|name", "pithumbsize": "720",
    })
    url = "https://en.wikipedia.org/w/api.php?" + params
    data = None
    for attempt in range(4):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=25) as r:
                data = json.load(r)
            break
        except Exception as e:
            time.sleep(2 + attempt * 3)
    if data is None:
        print("batch failed", words[0], flush=True)
        return {}
    got = {}
    pages = data.get("query", {}).get("pages", {})
    norm = {}
    for n in data.get("query", {}).get("normalized", []):
        norm[n["to"].lower()] = n["from"]
    for p in pages.values():
        title = p.get("title", "")
        img = p.get("thumbnail", {}).get("source")
        if not img:
            continue
        fname = p.get("pageimage", "")
        if BAD_FILE.search(fname):
            continue
        if p.get("pageprops", {}).get("disambiguation"):
            continue
        key = title.lower()
        got[key] = img.split("?")[0]
        if key in norm:
            got[norm[key]] = got[key]
    return got


concrete = concrete[:3200]
batchset = set(concrete)
batches = [concrete[i:i + 45] for i in range(0, len(concrete), 45)]
print("batches:", len(batches), flush=True)
start = time.time()
for i, b in enumerate(batches):
    res = fetch_batch(b)
    out.update({k: v for k, v in res.items() if k in batchset})
    time.sleep(1.1)
    if i % 5 == 0:
        print(f"  {i}/{len(batches)} -> {len(out)} images", round(time.time() - start), "s", flush=True)

with open(os.path.join(DATA, "images.json"), "w") as f:
    json.dump(out, f, separators=(",", ":"))
print("images:", len(out), "size MB:", round(os.path.getsize(os.path.join(DATA, "images.json")) / 1e6, 2))
