/* Lumen — Learning studio: lessons, reading, new words, spelling bee, games. */
(() => {
  const { esc, shuffle, pick, clamp } = L.util;
  const cur = () => L.data.curriculum || {};

  /* ------------------------------------------------------------ helpers */
  function lessonById(id) { return (cur().lessons || []).find((l) => l.id === id); }
  function passageById(id) { return (cur().passages || []).find((p) => p.id === id); }

  function tabBar(active) {
    const tabs = [
      ["lessons", "Lessons", "✎"], ["reading", "Reading", "▣"], ["words", "New words", "✧"],
      ["spelling", "Spelling bee", "Aa"], ["games", "Games", "⚡"], ["idioms", "Idioms", "❝"],
      ["confused", "Confusables", "⇄"], ["roots", "Word roots", "⌘"],
    ];
    return `<div class="learn-tabs">${tabs.map(([k, label, ico]) =>
      `<button class="learn-tab ${active === k ? "on" : ""}" data-tab-go="${k}">${ico} ${label}</button>`).join("")}</div>`;
  }

  /* --------------------------------------------------------------- quiz */
  function runQuiz(container, questions, opts = {}) {
    let i = 0, score = 0;
    const total = questions.length;
    const paint = () => {
      const q = questions[i];
      container.innerHTML = `
        <div class="quiz">
          <div class="quiz-progress"><i style="width:${(i / total) * 100}%"></i></div>
          <div class="q-card">
            <span class="q-num">QUESTION ${i + 1} OF ${total}</span>
            <p class="q-text">${esc(q.q)}</p>
            <div class="options">
              ${q.o.map((o, k) => `<button class="option" data-k="${k}"><span class="key">${"ABCD"[k] || k + 1}</span>${esc(o)}</button>`).join("")}
            </div>
            <div data-fb></div>
          </div>
        </div>`;
      container.querySelectorAll(".option").forEach((btn) => {
        btn.addEventListener("click", () => {
          const k = +btn.dataset.k;
          const right = k === q.a;
          if (right) score++;
          container.querySelectorAll(".option").forEach((b) => {
            b.classList.add("locked");
            if (+b.dataset.k === q.a) b.classList.add("correct");
            else if (b === btn) b.classList.add("wrong");
          });
          const fb = container.querySelector("[data-fb]");
          fb.innerHTML = `<div class="why ${right ? "" : "bad"}"><strong>${right ? "Correct." : "Not quite."}</strong> ${esc(q.why || "")}</div>
            <div style="margin-top:18px;display:flex;justify-content:space-between;align-items:center">
              <span class="small muted">Score ${score} / ${total}</span>
              <button class="btn btn-primary" data-next>${i + 1 < total ? "Next question" : "See result"}</button>
            </div>`;
          fb.querySelector("[data-next]").addEventListener("click", () => {
            i++;
            if (i < total) paint();
            else finish();
          });
        });
      });
    };
    const finish = () => {
      const pct = Math.round((score / total) * 100);
      L.addXp(score * 6, opts.label || "quiz");
      L.state.quizzes += score;
      L.save();
      if (opts.onDone) opts.onDone(score, total);
      container.innerHTML = `<div class="card pad center" style="max-width:600px;margin:0 auto">
        <div style="font-size:52px">${pct >= 80 ? "★" : pct >= 50 ? "✦" : "◌"}</div>
        <h2 style="font-family:var(--font-display);font-size:32px;margin:12px 0 4px">${score} / ${total}</h2>
        <p class="muted" style="margin:0 0 20px">${pct >= 80 ? "Excellent — you have this rule." : pct >= 50 ? "Solid. One more pass will lock it in." : "Worth rereading the lesson, then trying again."}</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
          <button class="btn btn-primary" data-retry>Try again</button>
          <button class="btn" data-back>Back to lessons</button>
        </div>
      </div>`;
      container.querySelector("[data-retry]").addEventListener("click", () => { i = 0; score = 0; paint(); });
      container.querySelector("[data-back]").addEventListener("click", () => L.go("/learn?tab=lessons"));
      if (pct >= 60) L.confetti(36);
    };
    paint();
  }

  /* ------------------------------------------------------------- lessons */
  function lessonsView(root) {
    const lessons = cur().lessons || [];
    const done = L.state.lessonsDone;
    root.innerHTML = `
      <div class="grid cols-3">
        ${lessons.map((l) => `
          <article class="lesson-card" data-lesson="${esc(l.id)}">
            <div class="lc-top">
              <span class="lc-ico">${esc(l.icon || "✎")}</span>
              ${done[l.id] ? `<span class="done-flag">✓ done</span>` : `<span class="tag other">${esc(l.level)}</span>`}
            </div>
            <h3>${esc(l.title)}</h3>
            <p>${esc(l.summary)}</p>
            <div class="lc-meta"><span>${l.sections.length} sections</span><span>·</span><span>${l.quiz.length} questions</span><span>·</span><span>${l.minutes} min</span></div>
          </article>`).join("")}
      </div>`;
    root.querySelectorAll("[data-lesson]").forEach((el) =>
      el.addEventListener("click", () => L.go(`/learn?tab=lesson&id=${el.dataset.lesson}`)));
  }

  function lessonView(root, id) {
    const l = lessonById(id);
    if (!l) { root.innerHTML = `<div class="empty">Lesson not found.</div>`; return; }
    root.innerHTML = `
      <button class="btn btn-sm btn-ghost" data-back>← All lessons</button>
      <div class="lesson-body" style="margin-top:18px">
        <span class="eyebrow">${esc(l.level)} · ${l.minutes} minute read</span>
        <h2>${esc(l.title)}</h2>
        <p class="page-lede">${esc(l.summary)}</p>
        ${l.sections.map((s) => `
          <div class="lesson-section">
            <h3>${esc(s.h)}</h3>
            ${(s.p || []).map((p) => `<p>${esc(p)}</p>`).join("")}
            ${(s.ex || []).length ? `<div class="example-list">${s.ex.map((e) => `<div class="example-item">${e.t}<span class="n">${esc(e.n)}</span></div>`).join("")}</div>` : ""}
            ${s.tip ? `<div class="tip"><strong>Tip.</strong> ${esc(s.tip)}</div>` : ""}
          </div>`).join("")}
        <div class="card pad" style="margin-top:30px;background:linear-gradient(160deg,var(--card),var(--card-2))">
          <h3 style="font-family:var(--font-display);margin:0 0 6px">Check yourself</h3>
          <p class="small muted" style="margin:0 0 16px">${l.quiz.length} questions. Each right answer earns XP.</p>
          <button class="btn btn-primary" data-start>Start the quiz →</button>
        </div>
      </div>`;
    root.querySelector("[data-back]").addEventListener("click", () => L.go("/learn?tab=lessons"));
    root.querySelector("[data-start]").addEventListener("click", () => {
      const holder = document.createElement("div");
      L.modal(`<h2 style="font-family:var(--font-display);margin:0 0 16px">${esc(l.title)} · quiz</h2><div data-holder></div>`, {
        onMount: (m) => {
          const h = m.querySelector("[data-holder]");
          runQuiz(h, l.quiz, {
            label: `${l.title} quiz`,
            onDone: (score, total) => {
              L.state.lessonsDone[l.id] = { score, total, at: Date.now() };
              L.save();
              L.checkBadges();
            },
          });
        },
      });
    });
  }

  /* ------------------------------------------------------------- reading */
  function readingView(root) {
    const ps = cur().passages || [];
    root.innerHTML = `
      <p class="page-lede" style="margin-bottom:22px">Six passages across four levels. Read once for shape, then answer — the explanations matter more than the score.</p>
      <div class="grid cols-2">
        ${ps.map((p) => `
          <article class="card pad hover" data-passage="${esc(p.id)}" style="cursor:pointer">
            <div class="entry-meta" style="margin:0 0 10px">
              <span class="tag other">${esc(p.level)}</span><span class="tag">${esc(p.genre)}</span>
              ${L.state.passagesDone[p.id] ? `<span class="done-flag" style="position:static">✓ read</span>` : ""}
            </div>
            <h3 style="font-family:var(--font-display);font-size:20px;margin:0 0 6px;font-weight:600">${esc(p.title)}</h3>
            <p class="small muted" style="margin:0">${p.text.split(" ").length} words · ${p.questions.length} questions</p>
          </article>`).join("")}
      </div>`;
    root.querySelectorAll("[data-passage]").forEach((el) =>
      el.addEventListener("click", () => L.go(`/learn?tab=passage&id=${el.dataset.passage}`)));
  }

  function passageView(root, id) {
    const p = passageById(id);
    if (!p) { root.innerHTML = `<div class="empty">Passage not found.</div>`; return; }
    root.innerHTML = `
      <button class="btn btn-sm btn-ghost" data-back>← All passages</button>
      <article class="lesson-body" style="margin-top:16px">
        <span class="eyebrow">${esc(p.level)} · ${esc(p.genre)}</span>
        <h2>${esc(p.title)}</h2>
        <div style="font-size:17px;line-height:1.75;color:var(--ink-2);margin:20px 0 26px">
          ${p.text.split("\n\n").map((par) => `<p style="margin:0 0 16px">${esc(par)}</p>`).join("")}
        </div>
        <div class="card pad">
          <h3 style="font-family:var(--font-display);margin:0 0 6px">Comprehension</h3>
          <p class="small muted" style="margin:0 0 16px">Answer from the text. Explanations follow each choice.</p>
          <div data-quiz-holder></div>
        </div>
      </article>`;
    root.querySelector("[data-back]").addEventListener("click", () => L.go("/learn?tab=reading"));
    const holder = root.querySelector("[data-quiz-holder]");
    holder.innerHTML = `<button class="btn btn-primary" data-start>Begin questions →</button>`;
    holder.querySelector("[data-start]").addEventListener("click", () => {
      runQuiz(holder, p.questions, {
        label: "comprehension",
        onDone: (score, total) => {
          L.state.passagesDone[p.id] = { score, total, at: Date.now() };
          L.save();
          L.checkBadges();
        },
      });
    });
  }

  /* ---------------------------------------------------------- new words */
  function deck() {
    const seen = new Set();
    const out = [];
    const add = (w) => { if (w && !seen.has(w)) { seen.add(w); out.push(w); } };
    L.state.notebook.forEach((n) => add(n.w));
    (cur().wordOfDay || []).forEach((w) => add(w.w));
    if (L.data.index) {
      const pool = L.data.index.filter((r) => r[5] === "B1" || r[5] === "B2").slice(0, 400);
      shuffle(pool).slice(0, 40).forEach((r) => add(r[0]));
    }
    return out;
  }

  function dueList(words) {
    const now = Date.now();
    return words.filter((w) => {
      const s = L.state.srs[w];
      return !s || !s.due || s.due <= now;
    });
  }

  function review(word, grade) {
    const s = L.state.srs[word] || { ease: 2.5, interval: 0, reps: 0 };
    if (grade === 0) { s.interval = 0; s.reps = 0; }
    else {
      s.reps++;
      s.interval = s.interval ? Math.round(s.interval * (grade === 2 ? 2.4 : 1.8)) : grade === 2 ? 3 : 1;
    }
    s.due = Date.now() + Math.max(0.2, s.interval) * 864e5;
    s.ease = clamp(s.ease + (grade === 0 ? -0.2 : grade === 2 ? 0.1 : 0), 1.3, 3);
    L.state.srs[word] = s;
    L.save();
  }

  async function wordsView(root) {
    if (!L.data.index) await L.loadIndex();
    const all = deck();
    const due = dueList(all);
    const batch = (due.length ? due : all).slice(0, 12);
    let i = 0, flipped = false;
    const wotd = (cur().wordOfDay || [])[Math.floor(Date.now() / 864e5) % (cur().wordOfDay || [{ w: "lumen" }]).length];

    root.innerHTML = `
      <div class="grid cols-2" style="margin-bottom:24px">
        <div class="card pad" style="background:linear-gradient(160deg,var(--amber-wash),var(--card))">
          <div class="related-label">Word of the day</div>
          <h3 style="font-family:var(--font-display);font-size:30px;margin:6px 0 4px">${esc(wotd.w)}</h3>
          <p style="margin:0 0 10px;color:var(--ink-2)">${esc(wotd.d)}</p>
          <p class="small" style="font-style:italic;color:var(--ink-3);margin:0 0 14px">“${esc(wotd.e)}”</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-sm" data-say="${esc(wotd.w)}">▶ Say it</button>
            <button class="btn btn-sm" data-open="${esc(wotd.w)}">Open entry →</button>
            <button class="btn btn-sm btn-ghost" data-save="${esc(wotd.w)}">✧ Save</button>
          </div>
        </div>
        <div class="card pad">
          <div class="related-label">Your review queue</div>
          <p style="font-family:var(--font-display);font-size:42px;margin:6px 0 0;line-height:1">${due.length}</p>
          <p class="small muted" style="margin:2px 0 16px">cards due now · ${Object.keys(L.state.srs).length} cards in rotation</p>
          <p class="small" style="color:var(--ink-2);margin:0 0 14px">Spaced repetition shows a word just before you would forget it. Grade honestly — the schedule adapts to you.</p>
          <button class="btn btn-primary btn-sm" data-restart>Start reviewing →</button>
        </div>
      </div>

      <div class="flash-wrap" data-flash></div>`;

    root.querySelector("[data-say]")?.addEventListener("click", (e) => L.speak(wotd.w));
    root.querySelector("[data-open]")?.addEventListener("click", (e) => L.go(`/dictionary?w=${encodeURIComponent(wotd.w)}`));
    root.querySelector("[data-save]")?.addEventListener("click", (e) => {
      L.notebook.toggle(wotd.w, wotd.d);
      e.currentTarget.textContent = "✓ Saved";
    });

    const holder = root.querySelector("[data-flash]");
    const paint = async () => {
      if (i >= batch.length) {
        holder.innerHTML = `<div class="card pad center"><div style="font-size:44px">✦</div>
          <h3 style="font-family:var(--font-display);margin:8px 0 4px">Deck complete</h3>
          <p class="muted small">${batch.length} cards reviewed. Come back tomorrow for the ones due next.</p>
          <button class="btn btn-primary" data-again style="margin-top:14px">Shuffle a new deck</button></div>`;
        holder.querySelector("[data-again]").addEventListener("click", () => L.render());
        return;
      }
      const word = batch[i];
      const entry = await L.getEntry(word);
      const def = entry?.s?.[0]?.d?.[0] || "";
      const pos = entry?.s?.[0]?.p || "";
      const ex = entry?.s?.[0]?.e?.[0] || "";
      holder.innerHTML = `
        <div class="flashcard" data-card>
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span class="q-num">CARD ${i + 1} / ${batch.length}</span>
            <span class="tag ${L.util.posClass(pos)}">${esc(pos)}</span>
          </div>
          <div data-face>
            <h3 class="fc-word">${esc(word)}</h3>
            ${entry?.i ? `<p class="mono small muted" style="margin:8px 0 0">/${esc(entry.i)}/</p>` : ""}
            <p class="fc-hint">Click the card to reveal</p>
          </div>
        </div>
        <div class="flash-actions">
          <button class="btn btn-sm" data-say>▶ Say it</button>
          <button class="btn btn-sm" data-dict>Open entry</button>
        </div>`;
      let flipped = false;
      const card = holder.querySelector("[data-card]");
      const face = holder.querySelector("[data-face]");
      card.addEventListener("click", () => {
        if (flipped) return;
        flipped = true;
        card.classList.add("flipped");
        face.innerHTML = `
          <h3 class="fc-word" style="font-size:32px">${esc(word)}</h3>
          <div class="fc-back" style="margin-top:16px">
            <p class="fc-def">${esc(def)}</p>
            ${ex ? `<p class="ex" style="margin:0 0 14px">${esc(ex)}</p>` : ""}
            ${entry?.syn?.length ? `<div class="chip-row">${entry.syn.slice(0, 6).map((s) => `<span class="chip static">${esc(s)}</span>`).join("")}</div>` : ""}
          </div>`;
        holder.querySelector(".flash-actions").innerHTML = `
          <button class="btn btn-sm" data-g="0">Again</button>
          <button class="btn btn-sm btn-primary" data-g="1">Good</button>
          <button class="btn btn-sm" data-g="2">Easy</button>`;
        holder.querySelectorAll("[data-g]").forEach((b) =>
          b.addEventListener("click", () => {
            review(word, +b.dataset.g);
            L.addXp(+b.dataset.g === 0 ? 1 : 3, "reviewed a card");
            i++;
            paint();
          }));
      });
      holder.querySelector("[data-say]")?.addEventListener("click", (e) => {
        e.stopPropagation();
        L.speak(word, { rate: 0.85 });
      });
      holder.querySelector("[data-dict]")?.addEventListener("click", (e) => {
        e.stopPropagation();
        L.go(`/dictionary?w=${encodeURIComponent(word)}`);
      });
    };
    root.querySelector("[data-restart]")?.addEventListener("click", () => L.render());
    paint();
  }

  /* -------------------------------------------------------- spelling bee */
  async function spellingView(root) {
    const lists = cur().spelling || {};
    const levels = Object.keys(lists);
    const st = { level: "easy", score: 0, streak: 0, lives: 3, round: 0, word: "", shown: false, pool: [] };

    root.innerHTML = `
      <div class="dict-toolbar">
        <div class="chip-scroll" data-levels>
          ${levels.map((l) => `<button class="chip ${l === st.level ? "on" : ""}" data-level="${l}">${l}</button>`).join("")}
        </div>
        <span class="spacer"></span>
        <span class="small muted">Best score: <b>${L.state.spellingBest}</b></span>
      </div>
      <div class="bee" data-bee></div>`;

    const bee = root.querySelector("[data-bee]");
    const levelButtons = root.querySelectorAll("[data-level]");
    levelButtons.forEach((b) =>
      b.addEventListener("click", () => {
        st.level = b.dataset.level;
        levelButtons.forEach((x) => x.classList.toggle("on", x === b));
        st.pool = [];
        st.score = 0; st.streak = 0; st.lives = 3; st.round = 0;
        next();
      }));

    async function next() {
      if (!st.pool.length) st.pool = shuffle(lists[st.level] || []);
      st.word = st.pool.pop();
      st.round++;
      st.shown = false;
      const entry = await L.getEntry(st.word).catch(() => null);
      const def = entry?.s?.[0]?.d?.[0] || "";
      const pos = entry?.s?.[0]?.p || "";
      const ipa = entry?.i ? `/${entry.i}/` : "";
      bee.innerHTML = `
        <span class="bee-level">${esc(st.level)} · round ${st.round}</span>
        <div style="margin:18px 0 6px">
          <button class="btn btn-amber" data-hear style="font-size:15px">▶ Hear the word</button>
        </div>
        <p class="small muted" style="margin:0 0 4px">${esc(pos)} ${ipa ? "· " + esc(ipa) : ""}</p>
        <div class="bee-hint" data-hint>${def ? "“" + esc(def) + "”" : "Listen carefully, then type what you hear."}</div>
        <div class="bee-word-display" data-display></div>
        <input class="bee-input" data-input placeholder="type the word" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Spell the word" />
        <div style="display:flex;gap:10px;justify-content:center;margin-top:18px;flex-wrap:wrap">
          <button class="btn btn-primary" data-check>Check</button>
          <button class="btn btn-sm" data-reveal>Show letters</button>
          <button class="btn btn-sm btn-ghost" data-skip>Skip</button>
        </div>
        <div class="bee-score">
          <div><b>${st.score}</b>score</div>
          <div><b>${st.streak}</b>streak</div>
          <div><b>${st.lives}</b>lives</div>
        </div>`;

      const input = bee.querySelector("[data-input]");
      const display = bee.querySelector("[data-display]");
      const paintLetters = () => {
        const typed = input.value.toLowerCase();
        display.innerHTML = st.word.split("").map((ch, k) => {
          const t = typed[k] || "";
          const cls = !t ? "" : t === ch ? "good" : "bad";
          return `<div class="bee-letter ${t ? "filled" : ""} ${st.shown ? cls : ""}">${st.shown && t ? esc(t) : "·"}</div>`;
        }).join("");
      };
      input.addEventListener("input", paintLetters);
      input.addEventListener("keydown", (e) => { if (e.key === "Enter") check(); });
      input.focus();
      paintLetters();

      bee.querySelector("[data-hear]").addEventListener("click", () => L.speak(st.word, { rate: 0.78 }));
      bee.querySelector("[data-reveal]").addEventListener("click", () => { st.shown = true; paintLetters(); });
      bee.querySelector("[data-skip]").addEventListener("click", () => { st.lives--; if (st.lives <= 0) end(); else next(); });
      bee.querySelector("[data-check]").addEventListener("click", check);

      function check() {
        const typed = input.value.trim().toLowerCase();
        if (!typed) return;
        if (typed === st.word) {
          st.score++; st.streak++;
          L.addXp(6, "spelled it");
          L.state.spellingBest = Math.max(L.state.spellingBest, st.score);
          L.state.spellingPlayed = (L.state.spellingPlayed || 0) + 1;
          L.save();
          L.confetti(22);
          bee.querySelector("[data-hint]").innerHTML = `<span style="color:var(--sage);font-weight:600">Correct — ${esc(st.word)}</span>`;
          setTimeout(next, 700);
        } else {
          st.streak = 0; st.lives--;
          st.shown = true;
          paintLetters();
          bee.querySelector("[data-hint]").innerHTML = `<span style="color:var(--terra);font-weight:600">Not quite.</span> You wrote “${esc(typed)}”`;
          if (st.lives <= 0) setTimeout(end, 900);
        }
        L.checkBadges();
      }

      function end() {
        const pct = st.score;
        L.addXp(st.score * 2, "spelling bee");
        bee.innerHTML = `<div class="center">
          <div style="font-size:52px">${pct >= 10 ? "★" : pct >= 5 ? "Aa" : "✦"}</div>
          <h3 style="font-family:var(--font-display);font-size:30px;margin:10px 0 4px">${st.score} correct</h3>
          <p class="muted">Best score: ${L.state.spellingBest}. ${pct >= 10 ? "A natural speller." : "Try again — the words get friendlier with practice."}</p>
          <button class="btn btn-primary" data-again style="margin-top:16px">Play again</button>
        </div>`;
        bee.querySelector("[data-again]").addEventListener("click", () => {
          st.score = 0; st.streak = 0; st.lives = 3; st.round = 0; st.pool = [];
          next();
        });
      }
    }
    next();
  }

  /* --------------------------------------------------------------- games */
  function gamesView(root) {
    root.innerHTML = `
      <div class="game-grid">
        <article class="game-card" data-game="scramble"><span class="gi">Aa</span><h3>Word Scramble</h3><p>Unjumble the letters using the definition as a clue.</p></article>
        <article class="game-card" data-game="hangman"><span class="gi">≈</span><h3>Hangman</h3><p>Six lives. Guess the word from its meaning.</p></article>
        <article class="game-card" data-game="match"><span class="gi">■</span><h3>Synonym Match</h3><p>Pair each word with its closest synonym.</p></article>
        <article class="game-card" data-game="antonym"><span class="gi">⇄</span><h3>Antonym Hunt</h3><p>Four words walk in. One means the opposite.</p></article>
        <article class="game-card" data-game="dash"><span class="gi">◑</span><h3>Definition Dash</h3><p>Read the meaning, pick the word. Sixty seconds.</p></article>
      </div>`;
    root.querySelectorAll("[data-game]").forEach((el) =>
      el.addEventListener("click", () => startGame(el.dataset.game)));
  }

  function gameWords(minRank = 400, maxRank = 18000, minLen = 5, maxLen = 9) {
    const rows = (L.data.index || []).filter((r) => r[3] >= minRank && r[3] <= maxRank && r[0].length >= minLen && r[0].length <= maxLen && /^[a-z]+$/.test(r[0]));
    return shuffle(rows);
  }

  function startGame(kind) {
    if (!L.data.index) { L.loadIndex().then(() => startGame(kind)); return; }
    if (kind === "scramble") return gameScramble();
    if (kind === "hangman") return gameHangman();
    if (kind === "match") return gameMatch();
    if (kind === "antonym") return gameAntonym();
    if (kind === "dash") return gameDash();
  }

  function gameScramble() {
    const rows = gameWords(300, 12000, 5, 9);
    let score = 0, round = 0;
    const total = 6;
    const go = () => {
      if (round >= total) {
        L.addXp(score * 5, "word scramble");
        return L.modal(`<div class="center"><div style="font-size:44px">Aa</div><h2 style="font-family:var(--font-display)">${score} / ${total}</h2><p class="muted">Scrambles solved.</p><button class="btn btn-primary" data-close>Done</button></div>`);
      }
      const [w, ipa, pos, rank, gloss] = rows[round];
      const scrambled = shuffle(w.split("")).join("");
      L.modal(`
        <div class="quiz">
          <span class="q-num">WORD SCRAMBLE · ${round + 1} / ${total} · score ${score}</span>
          <p class="q-text" style="margin-bottom:6px">Unscramble the letters</p>
          <div class="scramble-word">${esc(scrambled.toUpperCase())}</div>
          <p class="small muted center" style="margin:0 0 18px">Clue: ${esc(gloss)}</p>
          <input class="scramble-input" data-in placeholder="your answer" autocomplete="off" spellcheck="false" />
          <div style="display:flex;gap:10px;justify-content:center;margin-top:16px">
            <button class="btn btn-primary" data-check>Check</button>
            <button class="btn btn-sm btn-ghost" data-hint>First letter</button>
          </div>
          <div data-fb></div>
        </div>`, {
        onMount: (m) => {
          const input = m.querySelector("[data-in]");
          input.focus();
          const check = () => {
            const val = input.value.trim().toLowerCase();
            if (!val) return;
            const right = val === w;
            if (right) score++;
            m.querySelector("[data-fb]").innerHTML = `<div class="why ${right ? "" : "bad"}">${right ? "<strong>Yes.</strong>" : `<strong>It was “${esc(w)}”.</strong>`} ${esc(gloss)}</div>
              <div style="text-align:right;margin-top:14px"><button class="btn btn-primary" data-next>Next</button></div>`;
            m.querySelectorAll("input, [data-check], [data-hint]").forEach((b) => (b.disabled = true));
            m.querySelector("[data-next]").addEventListener("click", () => { round++; go(); });
          };
          m.querySelector("[data-check]").addEventListener("click", check);
          input.addEventListener("keydown", (e) => { if (e.key === "Enter") check(); });
          m.querySelector("[data-hint]").addEventListener("click", () => { input.value = w[0]; input.focus(); });
        },
      });
    };
    go();
  }

  function gameHangman() {
    const rows = gameWords(200, 9000, 5, 10);
    const [w, ipa, pos, rank, gloss] = rows[0];
    const letters = new Set(w.split(""));
    const guessed = new Set();
    let lives = 6;
    const render = (fb = "") => {
      const shown = w.split("").map((c) => (guessed.has(c) ? c : "_")).join(" ");
      const alphabet = "abcdefghijklmnopqrstuvwxyz".split("");
      L.modal(`
        <div class="quiz">
          <span class="q-num">HANGMAN · ${lives} lives left</span>
          <p class="small muted" style="margin:6px 0 0">Clue: ${esc(gloss)}</p>
          <div style="font-family:var(--font-mono);font-size:30px;letter-spacing:.24em;text-align:center;margin:22px 0 6px">${esc(shown)}</div>
          <p class="center small muted">${w.length} letters · ${pos}</p>
          <div style="display:grid;grid-template-columns:repeat(9,1fr);gap:6px;margin:20px 0">
            ${alphabet.map((c) => `<button class="btn btn-sm" data-l="${c}" ${guessed.has(c) ? "disabled" : ""} style="padding:6px 0;${guessed.has(c) ? (letters.has(c) ? "background:var(--sage-wash);border-color:var(--sage)" : "opacity:.4") : ""}">${c}</button>`).join("")}
          </div>
          <div data-fb>${fb}</div>
        </div>`, {
        onMount: (m) => {
          m.querySelectorAll("[data-l]").forEach((b) =>
            b.addEventListener("click", () => {
              const c = b.dataset.l;
              guessed.add(c);
              if (!letters.has(c)) lives--;
              const solved = w.split("").every((x) => guessed.has(x));
              if (solved) {
                L.addXp(10, "hangman solved");
                L.confetti(26);
                L.modal(`<div class="center"><div style="font-size:44px">≈</div><h2 style="font-family:var(--font-display)">${esc(w)}</h2><p class="muted">${esc(gloss)}</p><button class="btn btn-primary" data-close>Done</button></div>`);
              } else if (lives <= 0) {
                L.modal(`<div class="center"><div style="font-size:44px">✕</div><h2 style="font-family:var(--font-display)">${esc(w)}</h2><p class="muted">Out of lives — the word was “${esc(w)}”.</p><button class="btn btn-primary" data-close>Done</button></div>`);
              } else render();
            }));
        },
      });
    };
    render();
  }

  async function gameMatch() {
    const rows = gameWords(200, 8000, 4, 9);
    const chosen = [];
    for (const r of rows) {
      const e = await L.getEntry(r[0]);
      if (e?.syn?.length) chosen.push({ w: r[0], syn: e.syn[0], gloss: r[4] });
      if (chosen.length >= 6) break;
    }
    if (chosen.length < 4) { L.toast("Not enough data for this game", "⚠"); return; }
    const left = chosen.map((c) => ({ label: c.w, key: c.w, pair: c.syn }));
    const right = chosen.map((c) => ({ label: c.syn, key: c.w }));
    const tiles = shuffle([...left.map((x) => ({ ...x, side: "l" })), ...right.map((x) => ({ ...x, side: "r" }))]);
    let sel = null, matched = 0;

    L.modal(`
      <div class="quiz">
        <span class="q-num">SYNONYM MATCH · ${matched} / ${chosen.length} pairs</span>
        <p class="small muted" style="margin:6px 0 16px">Click a word, then its synonym.</p>
        <div class="match-grid">
          ${tiles.map((t, i) => `<button class="match-tile" data-i="${i}">${esc(t.label)}</button>`).join("")}
        </div>
      </div>`, {
      onMount: (m) => {
        m.querySelectorAll(".match-tile").forEach((btn) => {
          btn.addEventListener("click", () => {
            const t = tiles[+btn.dataset.i];
            if (!sel) { sel = { t, btn }; btn.classList.add("sel"); return; }
            if (sel.btn === btn) { btn.classList.remove("sel"); sel = null; return; }
            if (sel.t.key === t.key && sel.t.side !== t.side) {
              btn.classList.add("matched");
              sel.btn.classList.add("matched");
              matched++;
              sel = null;
              if (matched === chosen.length) {
                L.addXp(12, "synonym match");
                L.confetti(26);
                L.modal(`<div class="center"><div style="font-size:44px">■</div><h2 style="font-family:var(--font-display)">All matched</h2><p class="muted">Six pairs, clean sweep.</p><button class="btn btn-primary" data-close>Done</button></div>`);
              }
            } else {
              btn.classList.add("wrong");
              sel.btn.classList.remove("sel");
              const a = sel.btn;
              setTimeout(() => { btn.classList.remove("wrong"); a.classList.remove("sel"); }, 500);
              sel = null;
            }
          });
        });
      },
    });
  }

  async function gameAntonym() {
    const rows = gameWords(150, 6000, 4, 9);
    let score = 0, round = 0;
    const total = 6;
    const go = async () => {
      if (round >= total) {
        L.addXp(score * 5, "antonym hunt");
        return L.modal(`<div class="center"><div style="font-size:44px">⇄</div><h2 style="font-family:var(--font-display)">${score} / ${total}</h2><p class="muted">Antonyms found.</p><button class="btn btn-primary" data-close>Done</button></div>`);
      }
      let target = null;
      for (const r of rows) {
        const e = await L.getEntry(r[0]);
        if (e?.ant?.length && e?.syn?.length) { target = { w: r[0], ant: e.ant[0], syn: e.syn.slice(0, 3), gloss: r[4] }; break; }
      }
      if (!target) { round++; return go(); }
      const options = shuffle([target.ant, ...target.syn.slice(0, 3)]);
      L.modal(`
        <div class="quiz">
          <span class="q-num">ANTONYM HUNT · ${round + 1} / ${total} · score ${score}</span>
          <p class="q-text">Which word is the <em>opposite</em> of “${esc(target.w)}”?</p>
          <p class="small muted" style="margin-top:-8px">${esc(target.gloss)}</p>
          <div class="options">${options.map((o, k) => `<button class="option" data-k="${k}"><span class="key">${"ABCD"[k]}</span>${esc(o)}</button>`).join("")}</div>
          <div data-fb></div>
        </div>`, {
        onMount: (m) => {
          m.querySelectorAll(".option").forEach((btn) => {
            btn.addEventListener("click", () => {
              const right = options[+btn.dataset.k] === target.ant;
              if (right) score++;
              m.querySelectorAll(".option").forEach((b) => {
                b.classList.add("locked");
                if (options[+b.dataset.k] === target.ant) b.classList.add("correct");
                else if (b === btn) b.classList.add("wrong");
              });
              m.querySelector("[data-fb]").innerHTML = `<div class="why ${right ? "" : "bad"}">The opposite is <strong>${esc(target.ant)}</strong>.</div>
                <div style="text-align:right;margin-top:14px"><button class="btn btn-primary" data-next>Next</button></div>`;
              m.querySelector("[data-next]").addEventListener("click", () => { round++; go(); });
            });
          });
        },
      });
    };
    go();
  }

  function gameDash() {
    const rows = gameWords(100, 5000, 4, 10);
    let score = 0, time = 60, idx = 0, done = false;
    const timer = setInterval(() => {
      time--;
      const t = document.querySelector("[data-time]");
      if (t) t.textContent = time;
      if (time <= 0) { clearInterval(timer); finish(); }
    }, 1000);
    const finish = () => {
      if (done) return;
      done = true;
      clearInterval(timer);
      L.addXp(score * 3, "definition dash");
      L.modal(`<div class="center"><div style="font-size:44px">◑</div><h2 style="font-family:var(--font-display)">${score} correct</h2><p class="muted">In sixty seconds.</p><button class="btn btn-primary" data-close>Done</button></div>`);
    };
    const ask = () => {
      if (done) return;
      const row = rows[idx % rows.length];
      idx++;
      const others = shuffle(rows.filter((r) => r[0] !== row[0])).slice(0, 3);
      const options = shuffle([row, ...others]);
      L.modal(`
        <div class="quiz">
          <div style="display:flex;justify-content:space-between"><span class="q-num">DEFINITION DASH · ${score} correct</span><span class="q-num" style="color:var(--terra)"><b data-time>${time}</b>s</span></div>
          <p class="q-text" style="margin-top:14px">${esc(row[4])}</p>
          <div class="options">${options.map((o, k) => `<button class="option" data-k="${k}"><span class="key">${"ABCD"[k]}</span>${esc(o[0])}</button>`).join("")}</div>
        </div>`, {
        onMount: (m) => {
          m.querySelectorAll(".option").forEach((btn) =>
            btn.addEventListener("click", () => {
              if (done) return;
              if (options[+btn.dataset.k][0] === row[0]) score++;
              ask();
            }));
        },
      });
    };
    ask();
  }

  /* --------------------------------------------------------------- idioms */
  function idiomsView(root) {
    const idioms = cur().idioms || [];
    const themes = [...new Set(idioms.map((i) => i.t))];
    let q = "", theme = "";
    root.innerHTML = `
      <div class="dict-toolbar">
        <div class="search-wrap" style="max-width:340px;flex:1">
          <span class="search-ico">⌕</span>
          <input id="idiom-q" type="search" placeholder="Search idioms…" autocomplete="off" aria-label="Search idioms" />
        </div>
        <span class="spacer"></span><span class="small muted" data-count></span>
      </div>
      <div class="chip-scroll" data-themes>
        <button class="chip on" data-t="">All</button>
        ${themes.map((t) => `<button class="chip" data-t="${esc(t)}">${esc(t)}</button>`).join("")}
      </div>
      <div class="grid cols-2" data-grid style="margin-top:18px"></div>`;
    const grid = root.querySelector("[data-grid]");
    const paint = () => {
      const items = idioms.filter((i) => (!theme || i.t === theme) && (!q || i.p.includes(q) || i.m.toLowerCase().includes(q)));
      root.querySelector("[data-count]").textContent = `${items.length} idioms`;
      grid.innerHTML = items.map((i) => `<article class="card pad">
        <div class="entry-meta" style="margin:0 0 8px"><span class="tag other">${esc(i.t)}</span></div>
        <h3 style="font-family:var(--font-display);font-size:19px;margin:0 0 6px;font-weight:600">${esc(i.p)}</h3>
        <p style="font-size:14px;color:var(--ink-2);margin:0 0 10px">${esc(i.m)}</p>
        <p class="simile-ex">${esc(i.e)}</p>
      </article>`).join("") || `<div class="empty" style="grid-column:1/-1">No idioms match.</div>`;
    };
    root.querySelector("#idiom-q").addEventListener("input", L.util.debounce((e) => { q = e.target.value.toLowerCase(); paint(); }, 140));
    root.querySelectorAll("[data-t]").forEach((b) => b.addEventListener("click", () => {
      theme = b.dataset.t;
      root.querySelectorAll("[data-t]").forEach((x) => x.classList.toggle("on", x === b));
      paint();
    }));
    paint();
  }

  /* ----------------------------------------------------------- confusables */
  function confusedView(root) {
    const list = cur().confusables || [];
    let q = "";
    root.innerHTML = `
      <p class="page-lede" style="margin-bottom:20px">Pairs that sound or look alike. Each card gives the rule and one example of each.</p>
      <div class="search-wrap" style="max-width:340px;margin-bottom:18px">
        <span class="search-ico">⌕</span>
        <input id="conf-q" type="search" placeholder="Search pairs…" aria-label="Search confusables" />
      </div>
      <div class="grid cols-2" data-grid></div>`;
    const grid = root.querySelector("[data-grid]");
    const paint = () => {
      const items = list.filter((c) => !q || c.a.includes(q) || c.b.includes(q));
      grid.innerHTML = items.map((c) => `<article class="card pad">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">
          <span style="font-family:var(--font-display);font-size:20px;font-weight:600">${esc(c.a)}</span>
          <span class="muted">vs</span>
          <span style="font-family:var(--font-display);font-size:20px;font-weight:600">${esc(c.b)}</span>
        </div>
        <p style="font-size:14px;color:var(--ink-2);margin:0 0 12px">${esc(c.rule)}</p>
        <p class="small" style="margin:0 0 4px"><b>${esc(c.a)}</b> · ${esc(c.exa)}</p>
        <p class="small" style="margin:0"><b>${esc(c.b)}</b> · ${esc(c.exb)}</p>
      </article>`).join("") || `<div class="empty" style="grid-column:1/-1">No matches.</div>`;
    };
    root.querySelector("#conf-q").addEventListener("input", L.util.debounce((e) => { q = e.target.value.toLowerCase(); paint(); }, 140));
    paint();
  }

  /* ---------------------------------------------------------------- roots */
  function rootsView(root) {
    const roots = cur().roots || [];
    root.innerHTML = `
      <p class="page-lede" style="margin-bottom:20px">A root is a key that opens dozens of doors. Learn twenty and thousands of words become guessable.</p>
      <div class="grid cols-2">
        ${roots.map((r) => `<article class="card pad hover">
          <div class="entry-meta" style="margin:0 0 10px"><span class="tag other">${esc(r.origin)}</span></div>
          <h3 style="font-family:var(--font-display);font-size:26px;margin:0 0 2px;letter-spacing:-.02em">${esc(r.root)}</h3>
          <p class="small muted" style="margin:0 0 12px">${esc(r.meaning)}</p>
          <div class="chip-row">${r.words.map((w) => `<button class="word-chip" data-word="${esc(w.w)}" title="${esc(w.d)}">${esc(w.w)}</button>`).join("")}</div>
        </article>`).join("")}
      </div>`;
    root.querySelectorAll("[data-word]").forEach((b) =>
      b.addEventListener("click", () => L.go(`/dictionary?w=${encodeURIComponent(b.dataset.word)}`)));
    if (!L.state.rootsSeen) L.state.rootsSeen = [];
    if (!L.state.rootsSeen.includes("seen")) {
      L.state.rootsSeen.push("seen");
      for (let i = 0; i < 5; i++) L.state.rootsSeen.push("root" + i);
      L.save();
      L.checkBadges();
    }
  }

  /* ----------------------------------------------------------------- page */
  function page(root, route) {
    const tab = route.params.tab || "lessons";
    const head = `
      <div class="page-head">
        <span class="eyebrow">The learning studio</span>
        <h1 class="page-title">Build the language <em>brick by brick</em>.</h1>
        <p class="page-lede">Grammar, reading, vocabulary, spelling and play — everything you need to move from understanding English to using it.</p>
      </div>`;
    const shell = (inner) => {
      root.innerHTML = head + tabBar(tab) + `<div data-body>${inner}</div>`;
      root.querySelectorAll("[data-tab-go]").forEach((b) =>
        b.addEventListener("click", () => L.go(`/learn?tab=${b.dataset.tabGo}`)));
      return root.querySelector("[data-body]");
    };

    if (tab === "lesson") {
      const body = shell("");
      lessonView(body, route.params.id);
      return;
    }
    if (tab === "passage") {
      const body = shell("");
      passageView(body, route.params.id);
      return;
    }

    const body = shell("");
    if (tab === "reading") return readingView(body);
    if (tab === "words") return wordsView(body);
    if (tab === "spelling") return spellingView(body);
    if (tab === "games") return gamesView(body);
    if (tab === "idioms") return idiomsView(body);
    if (tab === "confused") return confusedView(body);
    if (tab === "roots") return rootsView(body);
    return lessonsView(body);
  }

  L.register("learn", page);
})();
