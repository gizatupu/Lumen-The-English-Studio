"""Enrich core vocabulary with real IPA, audio, etymology and examples
from the free dictionaryapi.dev service. Writes data/enrich/<letter>.json."""
import json, os, time, urllib.parse, urllib.request
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data")
os.makedirs(os.path.join(DATA, "enrich"), exist_ok=True)
UA = {"User-Agent": "Mozilla/5.0 (LumenEnglish educational demo)"}
LIMIT = 9000

index = json.load(open(os.path.join(DATA, "index.json")))
words = [w for w, ipa, pos, rank, gloss, lvl in index if 0 < rank <= LIMIT]
print("targets:", len(words), flush=True)


def fetch(word):
    url = "https://api.dictionaryapi.dev/api/v2/entries/en/" + urllib.parse.quote(word)
    for attempt in range(2):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=12) as r:
                return word, json.load(r)
        except Exception as e:
            if "404" in str(e):
                return word, None
            time.sleep(1.5)
    return word, None


def compact(word, payload):
    if not payload or not isinstance(payload, list):
        return None
    out = {}
    ipa, audio, origin = "", "", ""
    defs = []
    examples = []
    for entry in payload:
        for ph in entry.get("phonetics", []) or []:
            if ph.get("text") and not ipa:
                ipa = ph["text"].strip("/[] ")
            if ph.get("audio") and not audio:
                audio = ph["audio"]
        if entry.get("origin") and not origin:
            origin = entry["origin"]
        for m in entry.get("meanings", []) or []:
            pos = m.get("partOfSpeech", "")
            ds = []
            for d in m.get("definitions", []) or []:
                if d.get("definition"):
                    ds.append(d["definition"].strip())
                if d.get("example"):
                    examples.append(d["example"].strip())
            if ds:
                defs.append({"p": pos, "d": ds[:4]})
    if ipa:
        out["i"] = ipa
    if audio:
        out["au"] = audio
    if origin:
        out["o"] = origin[:400]
    if defs:
        out["d"] = defs[:5]
    if examples:
        seen, ex = set(), []
        for e in examples:
            if e not in seen:
                seen.add(e)
                ex.append(e)
        out["e"] = ex[:4]
    return out or None


shards = defaultdict(dict)
done = 0
t0 = time.time()
with ThreadPoolExecutor(6) as ex:
    for word, payload in ex.map(fetch, words):
        c = compact(word, payload)
        if c:
            shards[word[0]][word] = c
        done += 1
        if done % 500 == 0:
            print(f"  {done}/{len(words)}  {round(time.time()-t0)}s  hits={sum(len(v) for v in shards.values())}", flush=True)
            for letter, data in shards.items():
                path = os.path.join(DATA, "enrich", f"{letter}.json")
                merged = {}
                if os.path.exists(path):
                    merged = json.load(open(path))
                merged.update(data)
                json.dump(merged, open(path, "w"), separators=(",", ":"), ensure_ascii=False)
            shards = defaultdict(dict)

for letter, data in shards.items():
    path = os.path.join(DATA, "enrich", f"{letter}.json")
    merged = json.load(open(path)) if os.path.exists(path) else {}
    merged.update(data)
    json.dump(merged, open(path, "w"), separators=(",", ":"), ensure_ascii=False)

total = 0
for f in os.listdir(os.path.join(DATA, "enrich")):
    total += len(json.load(open(os.path.join(DATA, "enrich", f))))
print("enriched words:", total)
