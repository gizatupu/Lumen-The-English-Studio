import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from content_similes import SIMILES
from content_learn import LESSONS, PASSAGES
from content_extras import IDIOMS, CONFUSABLES, ROOTS, SPELLING, WORD_OF_DAY

DATA = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "data")

themes = []
for phrase, theme, meaning, example in SIMILES:
    if theme not in themes:
        themes.append(theme)
similes = [{"p": p, "t": t, "m": m, "e": e} for p, t, m, e in SIMILES]
json.dump({"themes": themes, "items": similes}, open(os.path.join(DATA, "similes.json"), "w"),
          ensure_ascii=False, indent=0)

curriculum = {
    "lessons": LESSONS,
    "passages": PASSAGES,
    "idioms": [{"p": p, "m": m, "e": e, "t": t} for p, m, e, t in IDIOMS],
    "confusables": [{"a": a, "b": b, "rule": r, "exa": x, "exb": y} for a, b, r, x, y in CONFUSABLES],
    "roots": [{"root": r, "origin": o, "meaning": m, "words": [{"w": w, "d": d} for w, d in ws]} for r, o, m, ws in ROOTS],
    "spelling": SPELLING,
    "wordOfDay": [{"w": w, "d": d, "e": e} for w, d, e in WORD_OF_DAY],
}
json.dump(curriculum, open(os.path.join(DATA, "curriculum.json"), "w"), ensure_ascii=False, separators=(",", ":"))
print("similes", len(similes), "themes", len(themes))
print("lessons", len(LESSONS), "passages", len(PASSAGES), "idioms", len(IDIOMS),
      "confusables", len(CONFUSABLES), "roots", len(ROOTS),
      "spelling", sum(len(v) for v in SPELLING.values()), "wod", len(WORD_OF_DAY))
print("sizes", {f: round(os.path.getsize(os.path.join(DATA, f))/1024) for f in ["similes.json", "curriculum.json"]}, "KB")
