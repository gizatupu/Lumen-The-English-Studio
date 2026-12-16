"""Build the dictionary dataset from WordNet, CMUdict and wordfreq.

Outputs:
  data/index.json      compact search index for every headword
  data/dict/<a-z>.json full entries, sharded by first letter
  data/meta.json       counts / build info
"""
import json, os, re
from collections import defaultdict

import cmudict
from nltk.corpus import wordnet as wn
from wordfreq import top_n_list, zipf_frequency

import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from core_words import CORE

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data")
os.makedirs(os.path.join(DATA, "dict"), exist_ok=True)

POS_NAME = {"n": "noun", "v": "verb", "a": "adjective", "s": "adjective", "r": "adverb"}

ARPABET = {
    "AA": "ɑ", "AE": "æ", "AH": "ʌ", "AO": "ɔ", "AW": "aʊ", "AY": "aɪ",
    "EH": "ɛ", "ER": "ɝ", "EY": "eɪ", "IH": "ɪ", "IY": "i", "OW": "oʊ",
    "OY": "ɔɪ", "UH": "ʊ", "UW": "u",
    "B": "b", "CH": "tʃ", "D": "d", "DH": "ð", "F": "f", "G": "ɡ", "HH": "h",
    "JH": "dʒ", "K": "k", "L": "l", "M": "m", "N": "n", "NG": "ŋ", "P": "p",
    "R": "ɹ", "S": "s", "SH": "ʃ", "T": "t", "TH": "θ", "V": "v", "W": "w",
    "Y": "j", "Z": "z", "ZH": "ʒ",
}
VOWELS = {"AA", "AE", "AH", "AO", "AW", "AY", "EH", "ER", "EY", "IH", "IY",
          "OW", "OY", "UH", "UW"}

ONSETS = set()
for c in "B CH D DH F G HH JH K L M N NG P R S SH T TH V W Y Z ZH".split():
    ONSETS.add((c,))
for a in "P B T D K G F TH SH".split():
    for b in "L R W Y".split():
        ONSETS.add((a, b))
for b in "P T K M N L W F".split():
    ONSETS.add(("S", b))
for t in [("S", "P", "L"), ("S", "P", "R"), ("S", "T", "R"), ("S", "K", "R"),
          ("S", "K", "W"), ("S", "P", "W"), ("S", "T", "W"), ("S", "K", "L")]:
    ONSETS.add(t)


def syllabify(phones):
    nuclei = [i for i, p in enumerate(phones) if p.rstrip("012") in VOWELS]
    if not nuclei:
        return [phones]
    bounds = []
    for a, b in zip(nuclei, nuclei[1:]):
        cluster = phones[a + 1:b]
        take = 0
        for k in range(len(cluster), 0, -1):
            if tuple(cluster[-k:]) in ONSETS:
                take = k
                break
        bounds.append(b - take)
    out, start = [], 0
    for b in bounds:
        out.append(phones[start:b])
        start = b
    out.append(phones[start:])
    return [s for s in out if s]


def to_ipa(phones, dots=True):
    parts = []
    for s in syllabify(phones):
        txt, stress = "", None
        for p in s:
            base = p.rstrip("012")
            digit = p[len(base):]
            if base in VOWELS:
                if base == "AH" and digit in ("0", ""):
                    txt += "ə"
                elif base == "ER" and digit in ("0", ""):
                    txt += "ɚ"
                else:
                    txt += ARPABET.get(base, base.lower())
                if digit == "1":
                    stress = "ˈ"
                elif digit == "2" and stress is None:
                    stress = "ˌ"
            else:
                txt += ARPABET.get(base, base.lower())
        parts.append((stress or "") + txt)
    return ("." if dots else "").join(parts)


CMU = cmudict.dict()
ipa_cache = {}


def ipa_for(word):
    if word in ipa_cache:
        return ipa_cache[word]
    entry = None
    if word in CMU:
        entry = CMU[word][0]
    else:
        for cand in (word.replace("-", ""), word.replace(" ", "")):
            if cand in CMU:
                entry = CMU[cand][0]
                break
    val = to_ipa(entry) if entry else ""
    ipa_cache[word] = val
    return val


print("loading frequency list ...", flush=True)
freq = top_n_list("en", 60000)
freq_rank = {}
for i, w in enumerate(freq):
    if re.fullmatch(r"[a-z][a-z'\-]*", w):
        freq_rank.setdefault(w, i + 1)

print("collecting WordNet lemmas ...", flush=True)
lemma_pos = defaultdict(set)
lemma_synsets = defaultdict(list)
for syn in wn.all_synsets():
    for lem in syn.lemmas():
        name = lem.name().lower()
        if "_" in name or not re.fullmatch(r"[a-z][a-z'\-]*", name):
            continue
        if lem.name()[0].isupper():   # proper nouns
            continue
        if len(name) < 2:
            continue
        lemma_pos[name].add(POS_NAME[syn.pos()])
        lemma_synsets[name].append((lem.count(), syn))

words = set(lemma_pos)
for w, rank in freq_rank.items():
    if rank <= 12000:
        words.add(w)
words = {w for w in words if w[0].isalpha()}
print("headwords:", len(words), flush=True)

POS_ORDER = ["noun", "verb", "adjective", "adverb"]
POS_CODE = {"noun": "n", "verb": "v", "adjective": "a", "adverb": "r",
            "article": "t", "pronoun": "p", "preposition": "i", "conjunction": "c",
            "determiner": "d", "modal verb": "m", "exclamation": "x", "particle": "u"}


EXPLICIT = re.compile(
    r"\b(fuck\w*|shit\w*|bullshit|cunt\w*|cock|dick|cocks?|puss(y|ies)|whore\w*|"
    r"slut\w*|bastard|asshole|arsehole|bollocks|wank\w*|masturbat\w*|blowjob|porn\w*|"
    r"penis|vagina|semen|orgasm\w*|intercourse|sexual\w*|lovemaking|hooker|prostitute\w*|"
    r"rape[ds]?|rapist|molest\w*|incest|sodom\w*|fellatio|genital\w*|anus|nymphomaniac|"
    r"sleep(s|ing)? with|sleep with|horny|naked|nude|bitch\w*|damn\w*)\b", re.I)


def clean(text):
    text = re.sub(r"\s+", " ", text or "").strip()
    # WordNet sometimes appends the source author inside the definition
    while True:
        stripped = re.sub(r"\s*[;:]\s*-\s*[A-Z][A-Za-z.\'-]*(?:\s+[A-Z][A-Za-z.\'-]*){0,3}\s*$", "", text)
        if stripped == text:
            break
        text = stripped
    text = text.strip(" \"'\u201c\u201d;:")
    if EXPLICIT.search(text) or len(text) < 3:
        return ""
    return text


ZIPF = {}


def zipf(w):
    if w not in ZIPF:
        ZIPF[w] = zipf_frequency(w, "en")
    return ZIPF[w]


def common_enough(words, floor=2.1, keep=4):
    strong = [w for w in words if zipf(w) >= floor]
    return strong if len(strong) >= keep else words


def uniq(seq, cap):
    seen, out = set(), []
    for x in seq:
        x = clean(x)
        if not x or x in seen:
            continue
        seen.add(x)
        out.append(x)
        if len(out) >= cap:
            break
    return out


def level_for(rank):
    if not rank:
        return "C2"
    if rank <= 800:
        return "A1"
    if rank <= 2500:
        return "A2"
    if rank <= 7000:
        return "B1"
    if rank <= 18000:
        return "B2"
    if rank <= 40000:
        return "C1"
    return "C2"


def build_entry(word):
    syns = lemma_synsets.get(word, [])
    by_pos = defaultdict(list)
    for cnt, s in syns:
        by_pos[POS_NAME[s.pos()]].append((cnt, s))

    senses = []
    word_syn, word_ant = [], []
    similar, broader, narrower, family = [], [], [], []

    ordered = [(pos, by_pos.get(pos, [])) for pos in POS_ORDER]
    ordered = [(pos, g) for pos, g in ordered if g]
    ordered.sort(key=lambda pg: (-max(c for c, _ in pg[1]), -len(pg[1])))
    for pos, group in ordered:
        group.sort(key=lambda pair: -pair[0])
        group = [s for _, s in group]
        for syn in group[:3]:
            d = clean(syn.definition())
            if not d:
                continue
            exs = [clean(e) for e in syn.examples()[:2]]
            exs = [e for e in exs if e]
            synl, antl = [], []
            for lem in syn.lemmas():
                name = lem.name().replace("_", " ").lower()
                if name != word and " " not in name:
                    synl.append(name)
                for ant in lem.antonyms():
                    an = ant.name().replace("_", " ").lower()
                    if " " not in an:
                        antl.append(an)
            sense = {"p": pos, "d": [d]}
            if exs:
                sense["e"] = uniq(exs, 2)
            synl = [x for x in uniq(synl, 14) if x != word]
            antl = [x for x in uniq(antl, 8) if x != word]
            if synl:
                sense["s"] = synl
                word_syn.extend(synl)
            if antl:
                sense["a"] = antl
                word_ant.extend(antl)
            senses.append(sense)

        if pos == "adjective":
            for s in group[:2]:
                for t in s.similar_tos():
                    for lem in t.lemmas():
                        similar.append(lem.name().replace("_", " ").lower())
        for s in group[:1]:
            for h in s.hypernyms():
                for lem in h.lemmas():
                    broader.append(lem.name().replace("_", " ").lower())
            for h in s.hyponyms()[:10]:
                for lem in h.lemmas():
                    narrower.append(lem.name().replace("_", " ").lower())
        for s in group:
            for lem in s.lemmas():
                if lem.name().lower() != word:
                    continue
                for dr in lem.derivationally_related_forms():
                    family.append(dr.name().replace("_", " ").lower())


    if word in CORE:
        core = CORE[word]
        core_senses = []
        for cs in core["s"]:
            s2 = {"p": cs["p"], "d": cs["d"][:3]}
            if cs.get("e"):
                s2["e"] = cs["e"][:3]
            core_senses.append(s2)
        seen_defs = {d for s2 in core_senses for d in s2["d"]}
        for s2 in senses:
            s2["d"] = [d for d in s2["d"] if d not in seen_defs]
            if s2["d"]:
                core_senses.append(s2)
        senses = core_senses[:5]
        if core.get("ipa"):
            ipa_cache[word] = core["ipa"]

    entry = {"w": word}
    ipa = ipa_for(word)
    if ipa:
        entry["i"] = ipa
        entry["n"] = sum(1 for p in CMU.get(word, [[]])[0] if p.rstrip("012") in VOWELS)
    rank = freq_rank.get(word)
    if rank:
        entry["f"] = rank
    entry["z"] = round(zipf_frequency(word, "en"), 1)
    entry["lvl"] = level_for(rank)
    senses = [sn for sn in senses if sn.get("d")]
    entry["s"] = senses
    for key, val, cap in (("syn", word_syn, 22), ("ant", word_ant, 10),
                          ("sim", similar, 14), ("bro", broader, 4),
                          ("nar", narrower, 10), ("fam", family, 8)):
        v = uniq([x for x in val if x != word], cap * 3)
        if key in ("syn", "sim", "nar", "fam"):
            v = common_enough(v, 2.15, 4)
        v = v[:cap]
        if v:
            entry[key] = v
    return entry


shards = defaultdict(list)
index = []
for i, word in enumerate(sorted(words)):
    e = build_entry(word)
    if not e["s"] and word not in CORE:
        continue
    if not e["s"]:
        continue
    shards[word[0]].append(e)
    gloss = ""
    for s in e["s"]:
        if s["d"] and s["d"][0]:
            gloss = s["d"][0]
            break
    if len(gloss) > 90:
        gloss = gloss[:87].rsplit(" ", 1)[0] + "…"
    pos = " ".join(sorted({POS_CODE.get(s["p"], "o") for s in e["s"]}))
    index.append([word, e.get("i", ""), pos, e.get("f", 0), gloss, e.get("lvl", "C2")])
    if i % 10000 == 0:
        print("  built", i, flush=True)

index.sort(key=lambda r: (r[3] == 0, r[3] if r[3] else 10**9, r[0]))

with open(os.path.join(DATA, "index.json"), "w") as f:
    json.dump(index, f, ensure_ascii=False, separators=(",", ":"))

total = 0
for letter, entries in shards.items():
    entries.sort(key=lambda e: (e.get("f", 10**9), e["w"]))
    total += len(entries)
    with open(os.path.join(DATA, "dict", f"{letter}.json"), "w") as f:
        json.dump(entries, f, ensure_ascii=False, separators=(",", ":"))

with open(os.path.join(DATA, "meta.json"), "w") as f:
    json.dump({"words": total, "letters": sorted(shards)}, f)

print("done:", total, "entries,", len(shards), "shards")
print("index MB:", round(os.path.getsize(os.path.join(DATA, "index.json")) / 1e6, 2))
