/* Lumen — Thesaurus (synonyms, antonyms, word webs) */
(() => {
  const { esc, posClass, shuffle, pick } = L.util;
  const state = { word: "", entry: null, indexMap: null, trail: [] };

  async function ensureIndexMap() {
    if (state.indexMap) return state.indexMap;
    const idx = await L.loadIndex();
    const map = new Map();
    for (const row of idx) map.set(row[0], row);
    state.indexMap = map;
    return map;
  }

  function glossOf(w) {
    const row = state.indexMap?.get(w);
    return row ? row[4] : "";
  }
  function rankOf(w) {
    const row = state.indexMap?.get(w);
    return row ? row[3] : 0;
  }

  function chip(w, cls, kind) {
    const g = glossOf(w);
    return `<button class="thes-item" data-w="${esc(w)}" title="${esc(g || w)}">${esc(w)}${
      kind === "ant" ? "" : ""
    }</button>`;
  }

  function web(entry) {
    const syn = (entry.syn || []).slice(0, 7);
    const ant = (entry.ant || []).slice(0, 5);
    const sim = (entry.sim || []).slice(0, 5);
    const nodes = [
      ...syn.map((w) => ({ w, kind: "syn" })),
      ...ant.map((w) => ({ w, kind: "ant" })),
      ...sim.map((w) => ({ w, kind: "sim" })),
    ].slice(0, 14);
    if (!nodes.length) return "";
    const R = 40, cx = 50, cy = 50;
    const colors = { syn: "var(--sage)", ant: "var(--terra)", sim: "var(--lilac)" };
    const items = nodes.map((n, i) => {
      const a = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
      const r = 33 + (i % 3) * 5;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      const size = n.kind === "ant" ? 2.6 : 3;
      return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${colors[n.kind]}" stroke-opacity=".35" stroke-width=".35"/>
        <g class="web-node" data-w="${esc(n.w)}">
          <circle cx="${x}" cy="${y}" r="${size}" fill="${colors[n.kind]}" fill-opacity=".85"/>
          <text x="${x}" y="${y + size + 3.4}" font-size="3.1" text-anchor="middle" fill="currentColor" style="pointer-events:none">${esc(n.w.length > 12 ? n.w.slice(0, 11) + "…" : n.w)}</text>
        </g>`;
    }).join("");
    return `<div class="wordweb" aria-hidden="true">
      <svg viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="12.5" fill="var(--ink)"/>
        <text class="web-center" x="50" y="51.4" text-anchor="middle" fill="var(--paper)" font-size="${entry.w.length > 8 ? 3.4 : entry.w.length > 5 ? 4 : 4.6}">${esc(entry.w.length > 10 ? entry.w.slice(0, 9) + "…" : entry.w)}</text>
        ${items}
      </svg>
    </div>`;
  }

  function spectrum(entry) {
    const words = (entry.syn || []).filter((w) => rankOf(w));
    if (words.length < 3) return "";
    const sorted = words.slice(0, 10).sort((a, b) => rankOf(a) - rankOf(b));
    return `<div class="card pad" style="margin-top:16px">
      <div class="related-label">Register spectrum · everyday → literary</div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:8px">
        ${sorted.map((w, i) => `<span class="word-chip" data-word="${esc(w)}" style="opacity:${(1 - i * 0.06).toFixed(2)}">${esc(w)}</span>`).join("")}
      </div>
      <p class="small muted" style="margin:10px 0 0">Words on the left are more common in speech; those on the right are rarer and more formal.</p>
    </div>`;
  }

  async function paint(root, word) {
    const panel = root.querySelector("[data-panel]");
    panel.innerHTML = `<div class="card pad"><div class="loading-bar"><i></i></div><p class="small muted" style="margin-top:14px">Opening “${esc(word)}”…</p></div>`;
    const entry = await L.getEntry(word);
    if (!entry) {
      panel.innerHTML = `<div class="empty"><span class="ei">⌕</span>“${esc(word)}” is not in the thesaurus.<br><span class="small">Try a simpler form, or search from the box above.</span></div>`;
      return;
    }
    state.entry = entry;
    state.word = entry.w;
    const syn = entry.syn || [];
    const ant = entry.ant || [];
    const sim = entry.sim || [];
    const fam = entry.fam || [];
    const pos = [...new Set(entry.s.map((s) => s.p))];

    panel.innerHTML = `
      <div class="thes-hero">
        <div>
          <div class="entry-meta" style="margin:0 0 10px">${pos.map((p) => `<span class="tag ${posClass(p)}">${esc(p)}</span>`).join("")}
            ${entry.lvl ? `<span class="tag other">${esc(entry.lvl)}</span>` : ""}</div>
          <h2 class="thes-word">${esc(entry.w)}</h2>
          <div class="entry-pron">
            ${entry.i ? `<span class="entry-ipa">/${esc(entry.i)}/</span>` : ""}
            <button class="speak-btn" data-speak="${esc(entry.w)}" aria-label="Pronounce">▶</button>
            <button class="btn btn-sm btn-ghost" data-dict="${esc(entry.w)}">Open full entry →</button>
          </div>
          <p class="page-lede" style="margin-top:14px">${esc(entry.s[0]?.d[0] || "")}</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px">
            <span class="tag" style="background:var(--sage-wash);color:var(--sage);border:0">${syn.length} synonyms</span>
            <span class="tag" style="background:var(--terra-wash);color:var(--terra);border:0">${ant.length} antonyms</span>
            <span class="tag" style="background:var(--lilac-wash);color:var(--lilac);border:0">${sim.length + fam.length} related</span>
          </div>
        </div>
        ${web(entry)}
      </div>

      <div class="thes-cols">
        <div class="thes-col syn">
          <h3><span>▲</span> Synonyms</h3>
          ${syn.length ? `<div class="thes-list">${syn.map((w) => chip(w)).join("")}</div>` : `<p class="small muted">No direct synonyms recorded. ${sim.length ? "Try the similar words below." : ""}</p>`}
          <div class="intensity"><span>mild</span><span class="bar"><i style="width:${Math.min(100, syn.length * 7)}%"></i></span><span>strong</span></div>
        </div>
        <div class="thes-col ant">
          <h3><span>▼</span> Antonyms</h3>
          ${ant.length ? `<div class="thes-list">${ant.map((w) => chip(w, "ant", "ant")).join("")}</div>` : `<p class="small muted">This word has no recorded opposite — some ideas stand alone.</p>`}
        </div>
      </div>

      ${sim.length ? `<div class="card pad" style="margin-top:16px">
        <div class="related-label">Similar in meaning</div>
        <div class="thes-list">${sim.map((w) => `<button class="thes-item" data-w="${esc(w)}" title="${esc(glossOf(w))}">${esc(w)}</button>`).join("")}</div>
      </div>` : ""}

      ${fam.length ? `<div class="card pad" style="margin-top:16px">
        <div class="related-label">Same family</div>
        <div class="thes-list">${fam.map((w) => `<button class="thes-item" data-w="${esc(w)}" title="${esc(glossOf(w))}">${esc(w)}</button>`).join("")}</div>
      </div>` : ""}

      ${spectrum(entry)}

      ${(entry.nar && entry.nar.length) ? `<div class="card pad" style="margin-top:16px">
        <div class="related-label">More specific terms</div>
        <div class="thes-list">${entry.nar.map((w) => `<button class="thes-item" data-w="${esc(w)}" title="${esc(glossOf(w))}">${esc(w)}</button>`).join("")}</div>
      </div>` : ""}

      <div class="entry-foot">
        <span>WordNet 3.0 — Princeton University</span>
        <span>Click any word to travel</span>
      </div>`;

    panel.querySelector("[data-speak]")?.addEventListener("click", () => {
      if (entry.au) L.playAudio(entry.au, entry.w); else L.speak(entry.w);
    });
    panel.querySelector("[data-dict]")?.addEventListener("click", () => L.go(`/dictionary?w=${encodeURIComponent(entry.w)}`));
    panel.querySelectorAll("[data-w]").forEach((b) =>
      b.addEventListener("click", () => L.go(`/thesaurus?w=${encodeURIComponent(b.dataset.w)}`)));
    panel.querySelectorAll("[data-word]").forEach((b) =>
      b.addEventListener("click", () => L.go(`/thesaurus?w=${encodeURIComponent(b.dataset.word)}`)));
  }

  function page(root, route) {
    const start = route.params.w || L.state.lastWord || "beautiful";
    root.innerHTML = `
      <div class="page-head">
        <span class="eyebrow">The thesaurus</span>
        <h1 class="page-title">Find the word that <em>fits</em>.</h1>
        <p class="page-lede">Thousands of synonyms and antonyms, drawn from WordNet's lexical web. Follow the threads from any word to its neighbours.</p>
      </div>

      <div class="dict-toolbar">
        <div class="search-wrap" style="max-width:380px;flex:1">
          <span class="search-ico">⌕</span>
          <input id="thes-q" type="search" placeholder="Type a word — e.g. brave, quiet, happy…" value="${esc(start)}" autocomplete="off" aria-label="Search the thesaurus" />
        </div>
        <button class="btn btn-sm" data-random>✧ Surprise me</button>
        <span class="spacer"></span>
        <span class="small muted">Tip: press Enter to explore</span>
      </div>

      <div data-panel></div>`;

    const input = root.querySelector("#thes-q");
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") L.go(`/thesaurus?w=${encodeURIComponent(input.value.trim())}`);
    });
    root.querySelector("[data-random]").addEventListener("click", () => {
      const pool = ["serene", "furious", "delicate", "sturdy", "clever", "gloomy", "vivid", "tender", "brisk", "solemn", "radiant", "weary"];
      L.go(`/thesaurus?w=${pick(pool)}`);
    });

    ensureIndexMap().then(() => paint(root, start));
  }

  L.register("thesaurus", page);
})();
