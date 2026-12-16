# Repository notes

Lumen is a static English-learning app. No bundler, no framework: ES modules loaded from
`assets/js/`, data as pre-generated JSON under `data/`.

## Run

```bash
python3 serve.py            # port 12000, gzip + cache headers
```

## Build data

```bash
python3 scripts/build_dict.py     # ~90s, writes data/dict/*.json (26 shards) + data/index.json
python3 scripts/build_images.py   # slow, network-bound; Wikipedia API with backoff
python3 scripts/build_enrich.py   # slow, network-bound; resumable, checkpoints in data/enrich.json
python3 scripts/build_content.py  # instant; reads scripts/content_*.py
```

Curated copy lives in `scripts/content_similes.py`, `content_learn.py`, `content_extras.py`
and `scripts/core_words.py`. Edit those, then re-run `build_content.py` / `build_dict.py`.

## Conventions

- JS: plain ES modules, `L` is the global namespace from `core.js` (`L.state`, `L.util`,
  `L.images`, `L.say`). Each section exports `render()` and optionally `mount()`.
- Routing: hash routes `#/name?key=value`; `L.go()` navigates, `L.params()` reads the query.
- Styling: CSS custom properties only, defined in `:root` and `[data-theme="dark"]`.
  Reuse `.card`, `.chip`, `.btn`, `.eyebrow`, `.serif`.
- Glyphs: stick to widely supported symbols (◆ ◇ ● ○ ▲ ▼ → ← ⇄ ≈ ∞ ✎ ✧ ⚡ ❖ § ¶ •).
  Emoji and rare symbols (⌨ ⌖ ▤ ⏱ ❟ ⌗ ☰) do not render in every font — avoid them.
- Dictionary entry shape: `{w, ipa, syl, pos, r, lvl, s:[{p,d[],e[],s[],a[]}], syn, ant, sim, bro, nar, fam}`.
  Senses are ordered by SemCor lemma counts so the most common meaning comes first.

## Gotchas

- `.bottom-nav` and other responsive overrides must come after their base rules in
  `main.css`; several blocks were re-asserted at the end of the file for this reason.
- Reset `figure` margins: browser defaults (40px) cause horizontal overflow on mobile.
- Runtime image lookups are budgeted (`imgBudget` in `dictionary.js`) and only fire when
  the first sense is a noun.
