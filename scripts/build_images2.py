"""Second pass: fill gaps for common nouns, with a Commons search fallback."""
import json, os, re, time, urllib.parse, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data")
UA = {"User-Agent": "LumenEnglish/1.0 (educational demo)"}
BAD_FILE = re.compile(
    r"(flag|map|logo|seal|coat[_ ]of[_ ]arms|diagram|icon|symbol|chart|graph|"
    r"signature|banner|emblem|screenshot|poster|cover|stamp|coin|\.svg|\.gif|"
    r"\.tif|\.pdf|\.webm|\.ogv)", re.I)
STOP = set("""a an the in on at of to for with by from and or but not no yes is are was were be
been am do does did have has had will would can could shall should may might must this that
these those i you he she it we they me him her us them my your his its our their who whom whose
which what when where why how if because although while since until before after above below under
over between among through across during without within about against along behind beside beyond
toward until per than as like so yet nor all any each every both few many much more most other
another such own same very too also just only even still already always never often sometimes
usually rarely soon now then there here today tomorrow yesterday maybe perhaps quite rather almost
enough again together however therefore one two three four five six seven eight nine ten""".split())


def api(host, params):
    url = f"https://{host}/w/api.php?" + urllib.parse.urlencode(params)
    for attempt in range(3):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=25) as r:
                return json.load(r)
        except Exception:
            time.sleep(2 + attempt * 2)
    return {}


def wiki_images(words):
    data = api("en.wikipedia.org", {
        "action": "query", "format": "json", "redirects": "1",
        "titles": "|".join(words), "prop": "pageimages|pageprops",
        "piprop": "thumbnail|name", "pithumbsize": "720"})
    got = {}
    q = data.get("query", {})
    norm = {n["to"].lower(): n["from"] for n in q.get("normalized", [])}
    for p in q.get("pages", {}).values():
        img = p.get("thumbnail", {}).get("source")
        if not img or BAD_FILE.search(p.get("pageimage", "")):
            continue
        if p.get("pageprops", {}).get("disambiguation"):
            continue
        key = p.get("title", "").lower()
        got[key] = img.split("?")[0]
        if key in norm:
            got[norm[key]] = got[key]
    return got


def commons_image(word):
    data = api("commons.wikimedia.org", {
        "action": "query", "format": "json", "generator": "search",
        "gsrsearch": f"filetype:bitmap {word}", "gsrnamespace": "6", "gsrlimit": "6",
        "prop": "imageinfo", "iiprop": "url|size", "iiurlwidth": "720"})
    best = None
    for p in data.get("query", {}).get("pages", {}).values():
        info = (p.get("imageinfo") or [{}])[0]
        url = info.get("thumburl")
        if not url or BAD_FILE.search(p.get("title", "")):
            continue
        w, h = info.get("thumbwidth", 1), info.get("thumbheight", 1)
        if h and w / h < 0.55:
            continue
        score = min(w, 1200) * (1 if "jpg" in url.lower() else 0.8)
        if best is None or score > best[0]:
            best = (score, url.split("?")[0])
    return best[1] if best else None


images = json.load(open(os.path.join(DATA, "images.json")))
images = {k: v for k, v in images.items() if not BAD_FILE.search(v)}
index = json.load(open(os.path.join(DATA, "index.json")))

nouns = [(rank, w) for w, ipa, pos, rank, gloss, lvl in index
         if "n" in pos and 0 < rank <= 6000 and w.isalpha() and w not in STOP]
nouns.sort()
missing = [w for _, w in nouns if w not in images]
print("missing common nouns:", len(missing), flush=True)

for i in range(0, len(missing), 45):
    batch = missing[i:i + 45]
    got = wiki_images(batch)
    images.update({k: v for k, v in got.items() if k in set(batch)})
    time.sleep(1.2)
print("after wikipedia pass:", len(images), flush=True)

still = [w for w in missing if w not in images][:220]
print("commons fallback for:", len(still), flush=True)
for i, w in enumerate(still):
    u = commons_image(w)
    if u:
        images[w] = u
    time.sleep(0.9)
    if i % 40 == 0:
        print("  ", i, len(images), flush=True)

json.dump(images, open(os.path.join(DATA, "images.json"), "w"), separators=(",", ":"))
print("total images:", len(images))
