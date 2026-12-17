/* Lumen — Dictionary */
(() => {
  const { esc, posClass, debounce, shuffle } = L.util;

  const view = {
    q: "",
    letter: "",
    pos: "",
    lvl: "",
    selected: null,
    sort: "freq",
    listLimit: 120,
    index: null,
  };

  const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const POS_LABEL = { n: "noun", v: "verb", a: "adjective", r: "adverb" };
  const POS_FULL = { n: "noun", v: "verb", a: "adj", r: "adv" };

  function levelBadge(lvl) {
    return `<span class="tag other" title="Approximate level">${esc(lvl || "C2")}</span>`;
  }

  function posTags(entry) {
    const seen = new Set();
    return entry.s
      .map((s) => s.p)
      .filter((p) => (seen.has(p) ? false : seen.add(p)))
      .map((p) => `<span class="tag ${posClass(p)}">${esc(p)}</span>`)
      .join("");
  }

  function chips(words, cls = "", onclickAttr = "data-word") {
    if (!words || !words.length) return "";
    return `<div class="chip-row">${words
      .map((w) => `<span class="word-chip ${cls}" ${onclickAttr}="${esc(w)}">${esc(w)}</span>`)
      .join("")}</div>`;
  }

  /* ------------------------------------------------------------- entry view */
  async function renderEntry(container, entry) {
    if (!entry) {
      container.innerHTML = `<div class="empty"><span class="ei">⌕</span>No entry found.</div>`;
      return;
    }
    const word = entry.w;
    const ipa = entry.i ? `/${entry.i}/` : "";
    const syllables = entry.n ? `${entry.n} syllable${entry.n > 1 ? "s" : ""}` : "";
    const rank = entry.f ? `#${entry.f.toLocaleString()} most common` : "rare";
    const lvl = entry.lvl || "C2";

    const senses = entry.s
      .map((s, i) => {
        const defs = s.d.filter(Boolean).map((d) => `<p class="def">${esc(d)}</p>`).join("");
        const exs = (s.e || []).map((e) => `<div class="ex">${esc(e)}</div>`).join("");
        const syn = s.s ? `<div class="related-block"><div class="related-label">Synonyms</div>${chips(s.s.slice(0, 12))}</div>` : "";
        const ant = s.a ? `<div class="related-block"><div class="related-label">Antonyms</div>${chips(s.a.slice(0, 8), "ant")}</div>` : "";
        return `<div class="sense">
          <div class="sense-head"><span class="sense-num">${i + 1}</span><span class="tag ${posClass(s.p)}">${esc(s.p)}</span></div>
          ${defs}${exs}${syn}${ant}
        </div>`;
      })
      .join("");

    const blocks = [];
    if (entry.syn && entry.syn.length) blocks.push(`<div class="related-block"><div class="related-label">All synonyms</div>${chips(entry.syn.slice(0, 18))}</div>`);
    if (entry.ant && entry.ant.length) blocks.push(`<div class="related-block"><div class="related-label">All antonyms</div>${chips(entry.ant.slice(0, 10), "ant")}</div>`);
    if (entry.sim && entry.sim.length) blocks.push(`<div class="related-block"><div class="related-label">Similar words</div>${chips(entry.sim.slice(0, 14), "sim")}</div>`);
    if (entry.bro && entry.bro.length) blocks.push(`<div class="related-block"><div class="related-label">Broader category</div>${chips(entry.bro.slice(0, 6))}</div>`);
    if (entry.nar && entry.nar.length) blocks.push(`<div class="related-block"><div class="related-label">Narrower terms</div>${chips(entry.nar.slice(0, 10))}</div>`);
    if (entry.fam && entry.fam.length) blocks.push(`<div class="related-block"><div class="related-label">Word family</div>${chips(entry.fam.slice(0, 8))}</div>`);

    const more = entry.more && entry.more.length
      ? `<div class="related-block"><div class="related-label">More in the wild</div>${entry.more.slice(0, 3).map((e) => `<div class="ex">${esc(e)}</div>`).join("")}</div>`
      : "";

    const etymology = entry.o
      ? `<div class="related-block"><div class="related-label">Origin</div><p class="small" style="color:var(--ink-2);margin:0">${esc(entry.o)}</p></div>`
      : "";

    const saved = L.notebook.has(word);

    container.innerHTML = `
      <div class="entry">
        <div class="entry-head">
          <div>
            <h2 class="entry-word">${esc(word)}</h2>
            <div class="entry-pron">
              ${ipa ? `<span class="entry-ipa">${esc(ipa)}</span>` : ""}
              <button class="speak-btn" data-speak="${esc(word)}" title="Hear the word" aria-label="Pronounce ${esc(word)}">▶</button>
              ${syllables ? `<span class="small muted">${syllables}</span>` : ""}
            </div>
            <div class="entry-meta">
              ${posTags(entry)} ${levelBadge(lvl)}
              <span class="tag" title="Frequency in modern English">${esc(rank)}</span>
            </div>
          </div>
          <figure class="entry-figure" data-figure>
            <div class="img-skel"></div>
          </figure>
        </div>

        <div class="entry-actions">
          <button class="btn btn-sm ${saved ? "btn-primary" : ""}" data-save="${esc(word)}">${saved ? "✓ Saved" : "✧ Save word"}</button>
          <button class="btn btn-sm" data-thes="${esc(word)}">⇄ Thesaurus</button>
          <button class="btn btn-sm" data-simile="${esc(word)}">≈ Similes</button>
          <button class="btn btn-sm btn-ghost" data-copy="${esc(word)}">Copy</button>
        </div>

        ${senses}
        ${blocks.join("")}
        ${more}
        ${etymology}
        <div class="entry-foot">
          <span>Definitions adapted from WordNet 3.0 (Princeton University)</span>
          <span>Pronunciation: CMU Pronouncing Dictionary</span>
          <span>Images: Wikimedia Commons</span>
        </div>
      </div>`;

    // real photograph when the word names something visible
    const fig = container.querySelector("[data-figure]");
    const abstractish = /(ness|ity|tion|sion|ment|ance|ence|ism|ship|hood|acy|logy|graphy|itude|ery|our)$/.test(word);
    const nounish = entry.s[0]?.p === "noun";
    const prebuilt = L.data.images?.[word];
    let res = prebuilt ? { url: prebuilt } : null;
    if (!res && nounish && !abstractish) res = await L.images.resolve(word);
    if (res?.url) {
      fig.innerHTML = `<img alt="Illustration for ${esc(word)}" loading="lazy" src="${esc(res.url)}">
        <figcaption class="cap">Photo · Wikimedia Commons</figcaption>`;
      const img = fig.querySelector("img");
      img.addEventListener("error", () => {
        fig.innerHTML = `<div class="figure-fallback">${L.images.glyph(word)}</div>`;
      });
    } else {
      fig.innerHTML = `<div class="figure-fallback" aria-label="Decorative illustration">${L.images.glyph(word)}</div>`;
    }

    // wire actions
    container.querySelector("[data-speak]")?.addEventListener("click", (e) => {
      const btn = e.currentTarget;
      btn.classList.add("speaking");
      if (entry.au) L.playAudio(entry.au, word);
      else L.speak(word);
      setTimeout(() => btn.classList.remove("speaking"), 1400);
    });
    container.querySelector("[data-save]")?.addEventListener("click", (e) => {
      const gloss = entry.s[0]?.d[0] || "";
      const now = L.notebook.toggle(word, gloss);
      e.currentTarget.classList.toggle("btn-primary", now);
      e.currentTarget.textContent = now ? "✓ Saved" : "✧ Save word";
    });
    container.querySelector("[data-thes]")?.addEventListener("click", () => L.go(`/thesaurus?w=${encodeURIComponent(word)}`));
    container.querySelector("[data-simile]")?.addEventListener("click", () => L.go(`/similes?q=${encodeURIComponent(word)}`));
    container.querySelector("[data-copy]")?.addEventListener("click", async () => {
      const text = `${word}${ipa ? " " + ipa : ""}\n${entry.s.map((s) => `(${s.p}) ${s.d[0]}`).join("\n")}`;
      try { await navigator.clipboard.writeText(text); L.toast("Copied to clipboard", "✓"); }
      catch { L.toast("Copy blocked by the browser", "⚠"); }
    });
    container.querySelectorAll("[data-word]").forEach((el) => {
      el.addEventListener("click", () => {
        L.go(`/dictionary?w=${encodeURIComponent(el.dataset.word)}`);
      });
    });
  }

  /* ------------------------------------------------------------ word list */
  function rowHtml(row) {
    const [w, ipa, pos, rank, gloss] = row;
    return `<div class="word-row" data-word="${esc(w)}" data-w="${esc(w)}">
      <div class="wr-body">
        <div><span class="wr-w">${esc(w)}</span> <span class="wr-ipa">${esc(ipa ? "/" + ipa + "/" : "")}</span></div>
        <span class="wr-gloss">${esc(gloss || POS_FULL[pos] || "")}</span>
      </div>
    </div>`;
  }

  let azCache = null;

  function azOrdered() {
    if (!azCache) {
      azCache = view.index.slice().sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
    }
    return azCache;
  }

  function filtered() {
    if (!view.index) return [];
    const q = view.q.trim().toLowerCase();
    const browsing = Boolean(q || view.letter || view.pos || view.lvl);
    const source = view.sort === "az" ? azOrdered() : view.index;
    const hits = [];
    const contains = [];

    for (const row of source) {
      const w = row[0];
      if (view.letter && w[0] !== view.letter) continue;
      if (view.pos && row[2].indexOf(view.pos) === -1) continue;
      if (view.lvl && row[5] !== view.lvl) continue;
      if (!browsing && !(row[3] === 0 || row[3] > 150)) continue;
      if (q) {
        if (w.startsWith(q)) {
          hits.push(row);
          if (hits.length > 600) break;
        } else if (w.includes(q) && contains.length < 300) {
          contains.push(row);
        }
        continue;
      }
      hits.push(row);
    }
    return q ? hits.concat(contains) : hits;
  }

  function renderList(container) {
    const rows = filtered();
    const shown = rows.slice(0, view.listLimit);
    const listEl = container.querySelector("[data-list]");
    if (!listEl) return;
    if (!rows.length) {
      listEl.innerHTML = `<div class="empty" style="margin:8px"><span class="ei">⌕</span>No words match.<br><span class="small">Try a different letter or clear the filters.</span></div>`;
      return;
    }
    listEl.innerHTML = shown.map(rowHtml).join("") +
      (rows.length > shown.length
        ? `<button class="btn btn-sm btn-ghost" style="width:100%;margin-top:8px" data-more>Load ${Math.min(120, rows.length - shown.length)} more · ${(rows.length - shown.length).toLocaleString()} left</button>`
        : "");
    listEl.querySelectorAll(".word-row").forEach((el) => {
      el.addEventListener("click", () => {
        listEl.querySelectorAll(".word-row.on").forEach((x) => x.classList.remove("on"));
        el.classList.add("on");
        L.go(`/dictionary?w=${encodeURIComponent(el.dataset.w)}&${paramsQS()}`);
      });
    });
    listEl.querySelector("[data-more]")?.addEventListener("click", () => {
      view.listLimit += 120;
      renderList(container);
    });
    const countEl = container.querySelector("[data-count]");
    if (countEl) countEl.textContent = `${rows.length.toLocaleString()} words`;
  }

  function paramsQS() {
    const p = new URLSearchParams();
    if (view.letter) p.set("l", view.letter);
    if (view.pos) p.set("pos", view.pos);
    if (view.lvl) p.set("lvl", view.lvl);
    if (view.q) p.set("q", view.q);
    return p.toString();
  }

  /* ------------------------------------------------------------------ page */
  async function page(root, route) {
    view.q = route.params.q || "";
    view.letter = (route.params.l || "").toLowerCase();
    view.pos = route.params.pos || "";
    view.lvl = route.params.lvl || "";

    root.innerHTML = `
      <div class="page-head">
        <span class="eyebrow">The dictionary</span>
        <h1 class="page-title">Every word has a <em>life</em> of its own.</h1>
        <p class="page-lede">68,000 headwords with pronunciation, meaning, examples, synonyms and antonyms — plus photographs for the things you can see.</p>
      </div>

      <div class="dict-toolbar">
        <div class="search-wrap" style="max-width:340px;flex:1">
          <span class="search-ico">⌕</span>
          <input id="dict-q" type="search" placeholder="Filter words…" value="${esc(view.q)}" autocomplete="off" spellcheck="false" aria-label="Filter dictionary words" />
        </div>
        <div class="chip-scroll" id="pos-filter">
          <button class="chip ${!view.pos ? "on" : ""}" data-pos="">All</button>
          <button class="chip ${view.pos === "n" ? "on" : ""}" data-pos="n">Nouns</button>
          <button class="chip ${view.pos === "v" ? "on" : ""}" data-pos="v">Verbs</button>
          <button class="chip ${view.pos === "a" ? "on" : ""}" data-pos="a">Adjectives</button>
          <button class="chip ${view.pos === "r" ? "on" : ""}" data-pos="r">Adverbs</button>
        </div>
        <select id="sort-filter" class="chip" style="appearance:none;padding:6px 12px" aria-label="Sort words">
          <option value="freq" ${view.sort === "freq" ? "selected" : ""}>Common first</option>
          <option value="az" ${view.sort === "az" ? "selected" : ""}>A–Z</option>
        </select>
        <select id="lvl-filter" class="chip" style="appearance:none;padding:6px 12px" aria-label="Filter by level">
          <option value="">All levels</option>
          ${LEVELS.map((l) => `<option value="${l}" ${view.lvl === l ? "selected" : ""}>${l}</option>`).join("")}
        </select>
        <span class="spacer"></span>
        <span class="small muted" data-count>loading…</span>
      </div>

      <div class="letter-bar" id="letter-bar" style="margin-bottom:16px">
        <span class="letter ${!view.letter ? "on" : ""}" data-l="">•</span>
        ${"abcdefghijklmnopqrstuvwxyz".split("").map((c) => `<span class="letter ${view.letter === c ? "on" : ""}" data-l="${c}">${c}</span>`).join("")}
      </div>

      <div class="dict-layout">
        <div class="word-list" data-list aria-label="Word list">
          ${Array.from({ length: 10 }).map(() => `<div style="padding:8px 11px"><div class="skeleton" style="height:16px;width:${40 + Math.random() * 50}%"></div></div>`).join("")}
        </div>
        <div class="entry-panel" data-panel>
          <div class="card pad"><div class="loading-bar"><i></i></div><p class="muted small" style="margin-top:14px">Loading the lexicon…</p></div>
        </div>
      </div>`;

    // wire filters
    const qEl = root.querySelector("#dict-q");
    qEl.addEventListener("input", debounce(() => {
      view.q = qEl.value;
      view.listLimit = 120;
      renderList(root);
    }, 160));
    root.querySelectorAll("[data-pos]").forEach((b) =>
      b.addEventListener("click", () => {
        view.pos = b.dataset.pos;
        root.querySelectorAll("[data-pos]").forEach((x) => x.classList.toggle("on", x === b));
        view.listLimit = 120;
        renderList(root);
      })
    );
    root.querySelector("#sort-filter").addEventListener("change", (e) => {
      view.sort = e.target.value;
      view.listLimit = 120;
      renderList(root);
    });
    root.querySelector("#lvl-filter").addEventListener("change", (e) => {
      view.lvl = e.target.value;
      view.listLimit = 120;
      renderList(root);
    });
    root.querySelectorAll("[data-l]").forEach((el) =>
      el.addEventListener("click", () => {
        view.letter = el.dataset.l;
        root.querySelectorAll("[data-l]").forEach((x) => x.classList.toggle("on", x === el));
        view.listLimit = 120;
        renderList(root);
      })
    );

    const panel = root.querySelector("[data-panel]");
    const target = route.params.w;
    const seeds = ["serendipity", "lucid", "wander", "resilience", "ephemeral", "solace", "tender", "vivid", "quiet", "glimmer"];
    const seed = target || seeds[Math.floor(Date.now() / 864e5) % seeds.length];

    // The entry needs one letter shard, the list needs the whole index: show the entry first.
    const entryTask = (async () => {
      panel.innerHTML = `<div class="card pad"><div class="loading-bar"><i></i></div><p class="muted small" style="margin-top:14px">Turning to “${esc(seed)}”…</p></div>`;
      const entry = await L.getEntry(seed);
      if (!entry) {
        if (target) {
          panel.innerHTML = `<div class="empty"><span class="ei">⌕</span>“${esc(target)}” is not in the dictionary.<br><span class="small">Check the spelling, or try the search box above.</span></div>`;
        } else {
          panel.innerHTML = `<div class="empty"><span class="ei">⌕</span>Pick a word from the list.</div>`;
        }
        return;
      }
      await renderEntry(panel, entry);
      if (target) {
        L.noteWordView();
        L.state.lastWord = entry.w;
        L.save();
      }
    })();

    try {
      view.index = await L.loadIndex();
    } catch (e) {
      panel.innerHTML = `<div class="empty"><span class="ei">⚠</span>Could not load the dictionary data.<br><span class="small">Make sure the app is served over HTTP (not opened as a file).</span></div>`;
      return;
    }
    renderList(root);
    const row = root.querySelector(`.word-row[data-w="${CSS.escape(seed.toLowerCase())}"]`);
    if (row) row.classList.add("on");
    await entryTask;
  }

  L.register("dictionary", page);
  L.dictionary = { renderEntry };
})();
