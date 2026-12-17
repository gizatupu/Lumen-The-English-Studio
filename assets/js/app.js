/* Lumen — app shell: home, notebook, global search, boot */
(() => {
  const { esc, todayKey, pick, shuffle } = L.util;

  function greeting() {
    const h = new Date().getHours();
    if (h < 5) return "Still awake";
    if (h < 12) return "Good morning";
    if (h < 18) return "Good afternoon";
    return "Good evening";
  }

  function wotd() {
    const list = L.data.curriculum?.wordOfDay || [];
    if (!list.length) return { w: "lumen", d: "A unit of light.", e: "The lumen is the unit of luminous flux." };
    const day = Math.floor(Date.now() / 864e5);
    return list[day % list.length];
  }

  /* ------------------------------------------------------------------ home */
  function home(root) {
    const day = todayKey();
    const todayXp = L.state.dayXp[day] || 0;
    const goal = L.state.dailyGoal || 40;
    const pct = Math.min(100, Math.round((todayXp / goal) * 100));
    const lv = L.levelInfo();
    const word = wotd();
    const lessonsDone = Object.keys(L.state.lessonsDone).length;
    const totalLessons = L.data.curriculum?.lessons.length || 17;

    root.innerHTML = `
      <section class="hero">
        <div>
          <span class="eyebrow">${esc(greeting())} · ${new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}</span>
          <h1>Words are <em>small doors</em> into large rooms.</h1>
          <p>Lumen is a studio for English: an illustrated dictionary of 68,000 words, a thesaurus you can wander, similes to borrow, and lessons that turn rules into instinct.</p>
          <div class="hero-actions">
            <button class="btn btn-primary" data-go="/dictionary?w=${encodeURIComponent(word.w)}">Open the dictionary</button>
            <button class="btn" data-go="/learn">Continue learning</button>
            <button class="btn btn-ghost" data-spell>Aa Spelling bee</button>
          </div>
          <div style="margin-top:22px;display:flex;align-items:center;gap:12px;max-width:330px">
            <div style="flex:1">
              <div class="small muted" style="display:flex;justify-content:space-between;margin-bottom:5px">
                <span>Today's goal</span><span>${todayXp} / ${goal} XP</span>
              </div>
              <div class="quiz-progress" style="margin:0"><i style="width:${pct}%"></i></div>
            </div>
            <span class="tag ${pct >= 100 ? "adjective" : ""}">${pct >= 100 ? "goal met" : pct + "%"}</span>
          </div>
        </div>
        <div class="hero-aside">
          <div class="wotd">
            <div class="w">${esc(word.w)}</div>
            <div class="ipa">${esc(word.d ? "" : "")}</div>
            <div class="def">${esc(word.d)}</div>
            <div class="ex">${esc(word.e)}</div>
            <div style="display:flex;gap:8px;margin-top:14px">
              <button class="btn btn-sm" data-say="${esc(word.w)}">▶ Hear it</button>
              <button class="btn btn-sm btn-ghost" data-go="/dictionary?w=${encodeURIComponent(word.w)}">Explore →</button>
            </div>
          </div>
        </div>
      </section>

      <div class="stat-row" style="margin-top:18px">
        <div class="stat"><div class="n">${L.state.xp.toLocaleString()}</div><div class="l">Total XP</div></div>
        <div class="stat"><div class="n">${lv.level}</div><div class="l">Level · ${lv.pct}% to next</div></div>
        <div class="stat"><div class="n">${L.state.streak}</div><div class="l">Day streak</div></div>
        <div class="stat"><div class="n">${lessonsDone}/${totalLessons}</div><div class="l">Lessons finished</div></div>
      </div>

      <div class="section-head"><h2>Where to wander</h2><span class="hint">six ways in</span></div>
      <div class="quick-grid">
        <div class="quick" data-go="/dictionary"><span class="qi">▤</span><strong>Dictionary</strong><span>68,000 words, illustrated, with pronunciation and examples.</span></div>
        <div class="quick" data-go="/thesaurus"><span class="qi">⇄</span><strong>Thesaurus</strong><span>Synonyms and antonyms, with a map of nearby words.</span></div>
        <div class="quick" data-go="/similes"><span class="qi">≈</span><strong>Similes</strong><span>${(L.data.similes?.items || []).length} comparisons for sharper writing.</span></div>
        <div class="quick" data-go="/learn?tab=lessons"><span class="qi">✎</span><strong>Lessons</strong><span>Parts of speech, tense, punctuation, register.</span></div>
        <div class="quick" data-go="/learn?tab=spelling"><span class="qi">Aa</span><strong>Spelling bee</strong><span>Hear it, spell it, keep your streak alive.</span></div>
        <div class="quick" data-go="/learn?tab=reading"><span class="qi">▣</span><strong>Reading</strong><span>Six passages with comprehension questions.</span></div>
      </div>

      <div class="section-head"><h2>A word to keep</h2><span class="hint">pulled from the dictionary</span></div>
      <div class="grid cols-3" id="home-samples">
        ${Array.from({ length: 3 }).map(() => `<div class="card pad"><div class="skeleton" style="height:18px;width:60%;margin-bottom:10px"></div><div class="skeleton" style="height:12px;width:90%"></div></div>`).join("")}
      </div>

      <div class="section-head"><h2>Your shelf</h2><span class="hint">${L.state.notebook.length} saved · ${L.state.badges.length} badges</span></div>
      <div class="card pad" style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-between">
        <div style="display:flex;gap:18px;flex-wrap:wrap">
          ${L.BADGES.slice(0, 8).map((b) => {
            const earned = L.state.badges.includes(b.id);
            return `<div class="badge ${earned ? "earned" : ""}" style="min-width:96px;padding:12px 8px">
              <div class="bi">${b.icon}</div><div class="bn">${esc(b.name)}</div><div class="bd">${esc(b.desc)}</div>
            </div>`;
          }).join("")}
        </div>
        <button class="btn" data-go="/notebook">Open notebook →</button>
      </div>`;

    root.querySelectorAll("[data-go]").forEach((el) =>
      el.addEventListener("click", () => L.go(el.dataset.go)));
    root.querySelectorAll("[data-say]").forEach((el) =>
      el.addEventListener("click", () => L.speak(el.dataset.say)));
    root.querySelector("[data-spell]")?.addEventListener("click", () => L.go("/learn?tab=spelling"));

    // sample words
    const samples = shuffle(["lucid", "solace", "wander", "quiet", "glimmer", "tender", "brisk", "mirth", "hush", "vivid"]).slice(0, 3);
    const box = root.querySelector("#home-samples");
    Promise.all(samples.map((w) => L.getEntry(w))).then((entries) => {
      box.innerHTML = entries.filter(Boolean).map((e) => `
        <article class="card pad hover" style="cursor:pointer" data-go="/dictionary?w=${encodeURIComponent(e.w)}">
          <div class="entry-meta" style="margin:0 0 8px"><span class="tag ${L.util.posClass(e.s[0].p)}">${esc(e.s[0].p)}</span>
          ${e.i ? `<span class="small muted mono">/${esc(e.i)}/</span>` : ""}</div>
          <h3 style="font-family:var(--font-display);font-size:22px;margin:0 0 6px">${esc(e.w)}</h3>
          <p class="small" style="color:var(--ink-2);margin:0">${esc(e.s[0].d[0] || "")}</p>
        </article>`).join("");
      box.querySelectorAll("[data-go]").forEach((el) =>
        el.addEventListener("click", () => L.go(el.dataset.go)));
    });
  }

  /* -------------------------------------------------------------- notebook */
  function notebook(root) {
    const saved = L.state.notebook;
    const lv = L.levelInfo();
    root.innerHTML = `
      <div class="page-head">
        <span class="eyebrow">Your notebook</span>
        <h1 class="page-title">The words you <em>kept</em>.</h1>
        <p class="page-lede">Saved words, finished lessons and the badges you have collected. Everything is stored in this browser.</p>
      </div>

      <div class="stat-row" style="margin-bottom:8px">
        <div class="stat"><div class="n">${saved.length}</div><div class="l">Saved words</div></div>
        <div class="stat"><div class="n">${Object.keys(L.state.lessonsDone).length}</div><div class="l">Lessons done</div></div>
        <div class="stat"><div class="n">${L.state.quizzes}</div><div class="l">Right answers</div></div>
        <div class="stat"><div class="n">${L.state.spellingBest}</div><div class="l">Best bee score</div></div>
      </div>

      <div class="section-head"><h2>Saved words</h2><span class="hint">${saved.length ? "click to reopen" : ""}</span></div>
      <div class="grid cols-2" data-saved></div>

      <div class="section-head"><h2>Progress</h2><span class="hint">level ${lv.level} · ${L.state.xp} XP</span></div>
      <div class="card pad" style="margin-bottom:16px">
        <div class="small muted" style="display:flex;justify-content:space-between;margin-bottom:8px">
          <span>Level ${lv.level}</span><span>${lv.into} / ${lv.need} XP</span>
        </div>
        <div class="quiz-progress" style="margin:0"><i style="width:${lv.pct}%"></i></div>
      </div>

      <div class="section-head"><h2>Achievements</h2><span class="hint">${L.state.badges.length} / ${L.BADGES.length}</span></div>
      <div class="badge-grid">
        ${L.BADGES.map((b) => `<div class="badge ${L.state.badges.includes(b.id) ? "earned" : ""}">
          <div class="bi">${b.icon}</div><div class="bn">${esc(b.name)}</div><div class="bd">${esc(b.desc)}</div>
        </div>`).join("")}
      </div>

      <div class="section-head"><h2>Housekeeping</h2></div>
      <div class="card pad" style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between">
        <p class="small muted" style="margin:0">Resetting clears your XP, streak, notebook and progress in this browser.</p>
        <button class="btn btn-sm" data-reset>Reset everything</button>
      </div>`;

    const holder = root.querySelector("[data-saved]");
    if (!saved.length) {
      holder.innerHTML = `<div class="empty" style="grid-column:1/-1"><span class="ei">✧</span>No words saved yet.<br><span class="small">Open any dictionary entry and press “Save word”.</span><div style="margin-top:16px"><button class="btn btn-primary" data-go="/dictionary">Browse the dictionary</button></div></div>`;
      holder.querySelector("[data-go]")?.addEventListener("click", () => L.go("/dictionary"));
    } else {
      holder.innerHTML = saved.map((s) => `
        <div class="saved-item">
          <div style="flex:1;min-width:0">
            <div class="sw">${esc(s.w)}</div>
            <div class="small muted" style="overflow:hidden;text-overflow:ellipsis">${esc(s.g || "")}</div>
          </div>
          <div style="display:flex;gap:6px">
            <button class="btn btn-sm btn-ghost" data-open="${esc(s.w)}">Open</button>
            <button class="btn btn-sm btn-ghost" data-del="${esc(s.w)}" aria-label="Remove">✕</button>
          </div>
        </div>`).join("");
      holder.querySelectorAll("[data-open]").forEach((b) =>
        b.addEventListener("click", () => L.go(`/dictionary?w=${encodeURIComponent(b.dataset.open)}`)));
      holder.querySelectorAll("[data-del]").forEach((b) =>
        b.addEventListener("click", () => { L.notebook.toggle(b.dataset.del); notebook(root); }));
    }

    root.querySelector("[data-reset]").addEventListener("click", () => {
      L.modal(`<h3 style="font-family:var(--font-display);margin:0 0 8px">Reset all progress?</h3>
        <p class="muted small">This cannot be undone.</p>
        <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:18px">
          <button class="btn" data-close>Cancel</button>
          <button class="btn btn-primary" data-yes>Reset</button>
        </div>`, {
        onMount: (m) => {
          m.querySelector("[data-yes]").addEventListener("click", () => {
            localStorage.removeItem("lumen.v2");
            location.reload();
          });
        },
      });
    });
  }

  /* ---------------------------------------------------------- global search */
  function wireSearch() {
    const input = document.getElementById("global-search");
    const panel = document.getElementById("search-results");
    if (!input || !panel) return;
    let rows = [];
    let sel = -1;

    const close = () => { panel.hidden = true; panel.innerHTML = ""; sel = -1; };

    const paint = () => {
      if (!rows.length) {
        panel.innerHTML = `<div class="sr-empty">No words found. Try a shorter spelling.</div>`;
        panel.hidden = false;
        return;
      }
      panel.innerHTML = rows.slice(0, 12).map((r, i) => `
        <div class="sr-item ${i === sel ? "sel" : ""}" data-i="${i}" role="option">
          <span class="w">${esc(r[0])}</span>
          <span class="p">${esc(r[1] ? "/" + r[1] + "/" : "")}</span>
          <span class="g">${esc(r[4] || "")}</span>
        </div>`).join("");
      panel.hidden = false;
      panel.querySelectorAll(".sr-item").forEach((el) =>
        el.addEventListener("mousedown", (e) => {
          e.preventDefault();
          const row = rows[+el.dataset.i];
          close();
          input.value = "";
          L.go(`/dictionary?w=${encodeURIComponent(row[0])}`);
        }));
    };

    const run = L.util.debounce(async () => {
      const q = input.value.trim();
      if (q.length < 2) return close();
      try {
        rows = await L.searchIndex(q, 24);
      } catch (e) { rows = []; }
      sel = -1;
      paint();
    }, 140);

    input.addEventListener("input", run);
    input.addEventListener("focus", () => { if (input.value.trim().length >= 2) run(); });
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); sel = Math.min(sel + 1, Math.min(rows.length, 12) - 1); paint(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(sel - 1, 0); paint(); }
      else if (e.key === "Enter") {
        e.preventDefault();
        const row = rows[sel >= 0 ? sel : 0];
        if (row) { close(); input.value = ""; L.go(`/dictionary?w=${encodeURIComponent(row[0])}`); }
        else if (input.value.trim()) { close(); L.go(`/dictionary?q=${encodeURIComponent(input.value.trim())}`); }
      } else if (e.key === "Escape") { close(); input.blur(); }
    });
    document.addEventListener("click", (e) => {
      if (!panel.contains(e.target) && e.target !== input) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && document.activeElement !== input && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
        e.preventDefault();
        input.focus();
        input.select();
      }
    });
  }

  /* ---------------------------------------------------------------- mobile */
  function wireMobile() {
    const btn = document.getElementById("menu-btn");
    const side = document.getElementById("sidebar");
    btn?.addEventListener("click", (e) => { e.stopPropagation(); side.classList.toggle("open"); });
    document.addEventListener("click", (e) => {
      if (side.classList.contains("open") && !side.contains(e.target) && e.target !== btn) side.classList.remove("open");
    });
    document.querySelectorAll(".sidebar .nav-item").forEach((a) =>
      a.addEventListener("click", () => side.classList.remove("open")));
  }

  /* ------------------------------------------------------------------ boot */
  async function boot() {
    L.init();
    wireSearch();
    wireMobile();
    L.register("home", home);
    L.register("notebook", notebook);

    const view = document.getElementById("view");
    view.innerHTML = `<div id="boot-splash" style="padding:60px 0;text-align:center">
      <div style="font-family:var(--font-display);font-size:34px;letter-spacing:-.03em">Lumen</div>
      <p class="small muted" style="margin-top:8px">lighting the lexicon…</p>
      <div class="loading-bar" style="max-width:240px;margin:20px auto"><i></i></div>
    </div>`;

    try {
      await L.loadStatic();
    } catch (e) {
      console.warn("static data failed", e);
    }
    L.renderXp();
    window.addEventListener("hashchange", L.render);
    if (!location.hash) location.hash = "#/home";
    L.render();

    // If the first screen never paints, say so instead of staring at a spinner.
    setTimeout(() => {
      const splash = document.getElementById("boot-splash");
      if (!splash) return;
      splash.innerHTML = `<div style="font-family:var(--font-display);font-size:30px;letter-spacing:-.03em">Still loading</div>
        <p class="small muted" style="margin-top:10px">This is taking longer than it should. Check your connection and try again.</p>
        <button class="btn btn-primary" style="margin-top:18px" onclick="location.reload()">Reload</button>`;
    }, 15000);

    // Warm the search index while the reader is busy, so the first keystroke is instant.
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1500));
    idle(() => L.loadIndex().catch(() => {}), { timeout: 5000 });
  }

  document.addEventListener("DOMContentLoaded", boot);
  if (document.readyState === "interactive" || document.readyState === "complete") boot();
})();
