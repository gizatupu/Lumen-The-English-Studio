/* Lumen — Similes */
(() => {
  const { esc, shuffle, pick } = L.util;
  const state = { q: "", theme: "", limit: 60 };

  function highlight(phrase, q) {
    const safe = esc(phrase);
    if (!q) {
      // italicise the comparison tail for visual rhythm
      const m = phrase.match(/^(as .+? as|like)\s(.+)$/i);
      if (m) return `${esc(m[1])} <em>${esc(m[2])}</em>`;
      return safe;
    }
    const i = phrase.toLowerCase().indexOf(q.toLowerCase());
    if (i < 0) return safe;
    return `${esc(phrase.slice(0, i))}<mark style="background:var(--amber-wash);color:inherit;border-radius:4px;padding:0 2px">${esc(phrase.slice(i, i + q.length))}</mark>${esc(phrase.slice(i + q.length))}`;
  }

  function card(item, q) {
    return `<article class="simile-card">
      <span class="simile-theme">${esc(item.t)}</span>
      <h3 class="simile-phrase">${highlight(item.p, q)}</h3>
      <p class="simile-meaning">${esc(item.m)}</p>
      <p class="simile-ex">${esc(item.e)}</p>
      <div style="margin-top:12px"><button class="btn btn-sm btn-ghost" data-say="${esc(item.p)}">▶ Hear it</button></div>
    </article>`;
  }

  function filtered() {
    const all = L.data.similes?.items || [];
    const q = state.q.trim().toLowerCase();
    return all.filter((it) => {
      if (state.theme && it.t !== state.theme) return false;
      if (!q) return true;
      return it.p.toLowerCase().includes(q) || it.m.toLowerCase().includes(q) || it.e.toLowerCase().includes(q);
    });
  }

  function paint(root) {
    const items = filtered();
    const grid = root.querySelector("[data-grid]");
    const shown = items.slice(0, state.limit);
    grid.innerHTML = shown.length
      ? shown.map((it) => card(it, state.q)).join("")
      : `<div class="empty" style="grid-column:1/-1"><span class="ei">≈</span>No similes match “${esc(state.q)}”.</div>`;
    root.querySelector("[data-count]").textContent = `${items.length} simile${items.length === 1 ? "" : "s"}`;
    const more = root.querySelector("[data-more-wrap]");
    more.innerHTML = items.length > shown.length
      ? `<button class="btn" data-more>Show more (${items.length - shown.length} left)</button>` : "";
    more.querySelector("[data-more]")?.addEventListener("click", () => { state.limit += 60; paint(root); });
    grid.querySelectorAll("[data-say]").forEach((b) =>
      b.addEventListener("click", () => L.speak(b.dataset.say, { rate: 0.9 })));
  }

  /* --------------------------------------------------------------- the quiz */
  function startQuiz() {
    const all = L.data.similes?.items || [];
    const pool = shuffle(all).slice(0, 8);
    let i = 0, score = 0;

    const ask = () => {
      const item = pool[i];
      const others = shuffle(all.filter((x) => x.p !== item.p)).slice(0, 3);
      const options = shuffle([item, ...others]);
      L.modal(`
        <div class="quiz">
          <div class="quiz-progress"><i style="width:${(i / pool.length) * 100}%"></i></div>
          <span class="q-num">SIMILE SPRINT · ${i + 1} / ${pool.length} · score ${score}</span>
          <p class="q-text">Which simile means “${esc(item.m)}”?</p>
          <div class="options">
            ${options.map((o, k) => `<button class="option" data-k="${k}"><span class="key">${"ABCD"[k]}</span>${esc(o.p)}</button>`).join("")}
          </div>
          <div data-feedback></div>
        </div>`, {
        onMount: (m) => {
          m.querySelectorAll(".option").forEach((btn) => {
            btn.addEventListener("click", () => {
              const chosen = options[+btn.dataset.k];
              const right = chosen.p === item.p;
              if (right) score++;
              m.querySelectorAll(".option").forEach((b) => {
                b.classList.add("locked");
                const o = options[+b.dataset.k];
                if (o.p === item.p) b.classList.add("correct");
                else if (b === btn) b.classList.add("wrong");
              });
              m.querySelector("[data-feedback]").innerHTML =
                `<div class="why ${right ? "" : "bad"}"><strong>${right ? "Exactly." : "Not quite."}</strong> “${esc(item.p)}” — ${esc(item.e)}</div>
                 <div style="margin-top:16px;text-align:right"><button class="btn btn-primary" data-next>${i + 1 < pool.length ? "Next" : "Finish"}</button></div>`;
              m.querySelector("[data-next]").addEventListener("click", () => {
                i++;
                if (i < pool.length) ask();
                else {
                  L.addXp(score * 4, "simile sprint");
                  L.state.quizzes += score;
                  L.save();
                  L.modal(`<div class="center" style="padding:10px">
                    <div style="font-size:44px">${score >= 6 ? "★" : score >= 4 ? "✦" : "≈"}</div>
                    <h2 style="font-family:var(--font-display);margin:10px 0 6px">${score} / ${pool.length}</h2>
                    <p class="muted">${score >= 6 ? "You have an ear for comparison." : "Every simile you meet makes your writing sharper."}</p>
                    <button class="btn btn-primary" data-close>Done</button>
                  </div>`);
                }
              });
            });
          });
        },
      });
    };
    ask();
  }

  function page(root) {
    const sim = L.data.similes || { themes: [], items: [] };
    const themes = sim.themes || [];
    root.innerHTML = `
      <div class="page-head">
        <span class="eyebrow">Figures of speech</span>
        <h1 class="page-title">As vivid as <em>a painted sky</em>.</h1>
        <p class="page-lede">A simile compares two things with <em>like</em> or <em>as</em>. ${sim.items.length} of them, sorted by the feeling they carry — with meanings and examples so you can use them tomorrow.</p>
      </div>

      <div class="dict-toolbar">
        <div class="search-wrap" style="max-width:340px;flex:1">
          <span class="search-ico">⌕</span>
          <input id="sim-q" type="search" placeholder="Search similes…" value="${esc(state.q)}" autocomplete="off" aria-label="Search similes" />
        </div>
        <span class="spacer"></span>
        <span class="small muted" data-count></span>
        <button class="btn btn-primary btn-sm" data-quiz>⚡ Simile sprint</button>
      </div>

      <div class="chip-scroll" data-themes>
        <button class="chip ${!state.theme ? "on" : ""}" data-t="">All themes</button>
        ${themes.map((t) => `<button class="chip ${state.theme === t ? "on" : ""}" data-t="${esc(t)}">${esc(t)}</button>`).join("")}
      </div>

      <div class="simile-grid" data-grid style="margin-top:18px"></div>
      <div class="center" style="margin-top:26px" data-more-wrap></div>`;

    const qEl = root.querySelector("#sim-q");
    qEl.addEventListener("input", L.util.debounce(() => {
      state.q = qEl.value;
      state.limit = 60;
      paint(root);
    }, 140));
    root.querySelectorAll("[data-t]").forEach((b) =>
      b.addEventListener("click", () => {
        state.theme = b.dataset.t;
        root.querySelectorAll("[data-t]").forEach((x) => x.classList.toggle("on", x === b));
        state.limit = 60;
        paint(root);
      }));
    root.querySelector("[data-quiz]").addEventListener("click", startQuiz);
    paint(root);
  }

  L.register("similes", page);
})();
