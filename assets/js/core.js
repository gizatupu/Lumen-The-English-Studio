/* Lumen core: state, storage, router, UI primitives, audio, images, data. */
const L = (() => {
  "use strict";

  /* ------------------------------------------------------------ storage */
  const KEY = "lumen.v2";
  const defaults = () => ({
    xp: 0,
    streak: 0,
    lastVisit: null,
    notebook: [],
    lessonsDone: {},
    passagesDone: {},
    srs: {},
    badges: [],
    spellingBest: 0,
    spellingPlayed: 0,
    wordsSeen: 0,
    quizzes: 0,
    theme: null,
    dailyGoal: 40,
    dayXp: {},
    spellingHistory: [],
    similesSeen: [],
    lastWord: null,
  });

  let state = defaults();
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) state = Object.assign(defaults(), JSON.parse(raw));
  } catch (e) { /* ignore corrupt storage */ }

  /* ---------------------------------------------------------- error surface */
  function surfaceError(message) {
    if (typeof document === "undefined" || !document.body || document.getElementById("lumen-error")) return;
    const text = String((message && message.message) || message || "unknown error").slice(0, 160);
    const bar = document.createElement("div");
    bar.id = "lumen-error";
    bar.className = "error-bar";
    bar.innerHTML = `<span>Something went wrong — ${esc(text)}</span>
      <button class="btn btn-sm" data-reload>Reload</button>
      <button class="btn btn-sm btn-ghost" data-dismiss aria-label="Dismiss">✕</button>`;
    bar.querySelector("[data-reload]").addEventListener("click", () => location.reload());
    bar.querySelector("[data-dismiss]").addEventListener("click", () => bar.remove());
    document.body.appendChild(bar);
    setTimeout(() => bar.remove(), 12000);
  }

  window.addEventListener("error", (e) => surfaceError(e.message || e.error));
  window.addEventListener("unhandledrejection", (e) => surfaceError(e.reason));

  let saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    }, 120);
  }

  /* -------------------------------------------------------------- utils */
  const todayKey = (d = new Date()) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const debounce = (fn, ms = 180) => {
    let t;
    return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
  };

  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const clamp = (n, a, b) => Math.min(b, Math.max(a, n));

  const POS_CLASS = {
    noun: "noun", verb: "verb", adjective: "adjective", adverb: "adverb",
    article: "other", pronoun: "other", preposition: "other", conjunction: "other",
    determiner: "other", "modal verb": "other", particle: "other", exclamation: "other",
  };
  const posClass = (p) => POS_CLASS[p] || "other";

  /* ---------------------------------------------------------- gamification */
  const LEVEL_STEP = 120;
  function levelInfo(xp = state.xp) {
    let level = 1, need = LEVEL_STEP, acc = 0;
    while (xp >= acc + need) { acc += need; level++; need = Math.round(LEVEL_STEP * Math.pow(1.18, level - 1)); }
    return { level, into: xp - acc, need, pct: Math.round(((xp - acc) / need) * 100) };
  }

  function addXp(n, reason) {
    state.xp += n;
    const k = todayKey();
    state.dayXp[k] = (state.dayXp[k] || 0) + n;
    save();
    renderXp();
    if (reason) toast(`+${n} XP · ${reason}`, "✦");
    checkBadges();
  }

  const BADGES = [
    { id: "first", icon: "✦", name: "First Light", desc: "Earn your first XP", test: () => state.xp > 0 },
    { id: "words50", icon: "▤", name: "Word Collector", desc: "View 50 words", test: () => state.wordsSeen >= 50 },
    { id: "words250", icon: "▥", name: "Lexicon", desc: "View 250 words", test: () => state.wordsSeen >= 250 },
    { id: "notebook10", icon: "✧", name: "Notebook", desc: "Save 10 words", test: () => state.notebook.length >= 10 },
    { id: "lesson3", icon: "✎", name: "Student", desc: "Finish 3 lessons", test: () => Object.keys(state.lessonsDone).length >= 3 },
    { id: "lessonAll", icon: "❖", name: "Grammarian", desc: "Finish every lesson", test: () => Object.keys(state.lessonsDone).length >= (window.CURRICULUM?.lessons.length || 17) },
    { id: "quiz10", icon: "◈", name: "Quizzer", desc: "Answer 10 quiz questions right", test: () => state.quizzes >= 10 },
    { id: "streak3", icon: "♨", name: "Kindled", desc: "3-day streak", test: () => state.streak >= 3 },
    { id: "streak7", icon: "♨", name: "Ablaze", desc: "7-day streak", test: () => state.streak >= 7 },
    { id: "bee5", icon: "Aa", name: "Speller", desc: "Score 5 in the spelling bee", test: () => state.spellingBest >= 5 },
    { id: "bee15", icon: "★", name: "Bee Champion", desc: "Score 15 in the spelling bee", test: () => state.spellingBest >= 15 },
    { id: "level5", icon: "★", name: "Rising", desc: "Reach level 5", test: () => levelInfo().level >= 5 },
    { id: "level10", icon: "☆", name: "Luminous", desc: "Reach level 10", test: () => levelInfo().level >= 10 },
    { id: "reader", icon: "▣", name: "Close Reader", desc: "Finish a comprehension passage", test: () => Object.keys(state.passagesDone).length >= 1 },
    { id: "polyglot", icon: "⌘", name: "Roots", desc: "Explore 5 word roots", test: () => (state.rootsSeen || []).length >= 5 },
  ];

  function checkBadges() {
    const earned = new Set(state.badges);
    for (const b of BADGES) {
      if (!earned.has(b.id) && b.test()) {
        state.badges.push(b.id);
        save();
        toast(`Achievement · ${b.name}`, b.icon);
        confetti(28);
      }
    }
  }

  /* ------------------------------------------------------------------ UI */
  function renderXp() {
    const xpEl = document.getElementById("xp-value");
    if (xpEl) xpEl.textContent = state.xp.toLocaleString();
    const info = levelInfo();
    const ring = document.getElementById("ring-fill");
    if (ring) {
      const c = 2 * Math.PI * 18;
      ring.style.strokeDasharray = c;
      ring.style.strokeDashoffset = c * (1 - info.pct / 100);
    }
    const lv = document.getElementById("level-num");
    if (lv) lv.textContent = info.level;
    const sd = document.getElementById("streak-days");
    if (sd) sd.textContent = state.streak;
    const sc = document.getElementById("streak-card");
    if (sc) sc.classList.toggle("on", (state.dayXp[todayKey()] || 0) > 0);
    const nc = document.getElementById("notebook-count");
    if (nc) nc.textContent = state.notebook.length;
  }

  function toast(msg, icon = "✓") {
    const stack = document.getElementById("toast-stack");
    if (!stack) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `<span class="ti">${esc(icon)}</span><span>${esc(msg)}</span>`;
    stack.appendChild(el);
    setTimeout(() => {
      el.classList.add("out");
      setTimeout(() => el.remove(), 320);
    }, 2600);
  }

  function modal(html, opts = {}) {
    const root = document.getElementById("modal-root");
    root.hidden = false;
    root.innerHTML = `
      <div class="modal-backdrop" data-close></div>
      <div class="modal" role="dialog" aria-modal="true">
        <button class="modal-close" data-close aria-label="Close">✕</button>
        ${html}
      </div>`;
    const close = () => { root.hidden = true; root.innerHTML = ""; document.removeEventListener("keydown", onKey); };
    const onKey = (e) => { if (e.key === "Escape") close(); };
    root.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", close));
    document.addEventListener("keydown", onKey);
    if (opts.onMount) opts.onMount(root.querySelector(".modal"));
    return close;
  }

  function confetti(count = 40) {
    const canvas = document.getElementById("confetti");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#f0b357", "#b0533a", "#4c6b4f", "#64548f", "#2f6480", "#e8d9b5"];
    const parts = Array.from({ length: count }, () => ({
      x: canvas.width / 2 + (Math.random() - 0.5) * canvas.width * 0.5,
      y: canvas.height * 0.35 + (Math.random() - 0.5) * 100,
      vx: (Math.random() - 0.5) * 9,
      vy: -Math.random() * 9 - 3,
      size: 4 + Math.random() * 6,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1,
    }));
    let raf;
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of parts) {
        p.vy += 0.22;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        p.life -= 0.007;
        if (p.life > 0) alive = true;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      }
      if (alive) raf = requestAnimationFrame(tick);
      else { cancelAnimationFrame(raf); ctx.clearRect(0, 0, canvas.width, canvas.height); }
    };
    tick();
  }

  /* --------------------------------------------------------------- audio */
  let voices = [];
  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    voices = window.speechSynthesis.getVoices() || [];
  }
  if ("speechSynthesis" in window) {
    loadVoices();
    window.speechSynthesis.addEventListener?.("voiceschanged", loadVoices);
  }

  function bestVoice(lang = "en") {
    const list = voices.length ? voices : (window.speechSynthesis?.getVoices() || []);
    const score = (v) => {
      let s = 0;
      if (v.lang?.toLowerCase().startsWith("en")) s += 10;
      if (/en-GB/i.test(v.lang)) s += 4;
      if (/en-US/i.test(v.lang)) s += 3;
      if (/google|natural|samantha|daniel|serena|aria/i.test(v.name)) s += 5;
      return s;
    };
    return list.filter((v) => v.lang?.toLowerCase().startsWith(lang)).sort((a, b) => score(b) - score(a))[0] || null;
  }

  let currentUtter = null;
  function speak(text, opts = {}) {
    if (!("speechSynthesis" in window)) { toast("Speech is unavailable in this browser", "⚠"); return; }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const v = bestVoice();
      if (v) u.voice = v;
      u.lang = v?.lang || "en-GB";
      u.rate = opts.rate ?? 0.92;
      u.pitch = opts.pitch ?? 1;
      u.onend = () => { currentUtter = null; opts.onend?.(); };
      u.onerror = () => { currentUtter = null; opts.onend?.(); };
      currentUtter = u;
      window.speechSynthesis.speak(u);
    } catch (e) { /* no-op */ }
  }

  function playAudio(url, fallbackText) {
    if (!url) { speak(fallbackText); return; }
    const a = new Audio(url);
    a.play().catch(() => speak(fallbackText));
  }

  /* -------------------------------------------------------------- images */
  let imageMap = {};
  let imgBudget = 40;
  const imgCache = {};
  const imgInflight = {};

  function imgKey(w) { return "lumen.img." + w; }

  function readImgCache(w) {
    try { return localStorage.getItem(imgKey(w)); } catch (e) { return null; }
  }
  function writeImgCache(w, url) {
    try { localStorage.setItem(imgKey(w), url); } catch (e) { /* quota */ }
  }

  async function wikiImage(word) {
    const params = new URLSearchParams({
      action: "query", format: "json", origin: "*", redirects: "1",
      titles: word, prop: "pageimages", piprop: "thumbnail", pithumbsize: "640",
    });
    const r = await fetch(`https://en.wikipedia.org/w/api.php?${params}`, { mode: "cors" });
    if (!r.ok) throw new Error("wiki");
    const j = await r.json();
    const pages = j?.query?.pages || {};
    for (const k in pages) {
      const src = pages[k]?.thumbnail?.source;
      if (src && !/\.svg/i.test(src)) return src.split("?")[0];
    }
    return null;
  }

  async function commonsImage(word) {
    const params = new URLSearchParams({
      action: "query", format: "json", origin: "*", generator: "search",
      gsrsearch: `filetype:bitmap ${word}`, gsrnamespace: "6", gsrlimit: "5",
      prop: "imageinfo", iiprop: "url", iiurlwidth: "640",
    });
    const r = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, { mode: "cors" });
    if (!r.ok) throw new Error("commons");
    const j = await r.json();
    const pages = j?.query?.pages || {};
    for (const k in pages) {
      const url = pages[k]?.imageinfo?.[0]?.thumburl;
      if (url && !/\.(svg|gif|tif|pdf)/i.test(url)) return url.split("?")[0];
    }
    return null;
  }

  async function resolveImage(word) {
    const w = word.toLowerCase();
    if (imageMap[w]) return { url: imageMap[w], source: "Wikimedia Commons" };
    if (imgCache[w]) return { url: imgCache[w], source: "Wikimedia Commons" };
    if (imgInflight[w]) return imgInflight[w];
    if (imgBudget <= 0) return null;
    imgBudget--;
    const p = (async () => {
      try {
        let url = await wikiImage(w);
        if (!url) url = await commonsImage(w);
        if (url) { imgCache[w] = url; writeImgCache(w, url); return { url, source: "Wikimedia Commons" }; }
      } catch (e) { /* offline or blocked */ }
      return null;
    })();
    imgInflight[w] = p;
    const res = await p;
    delete imgInflight[w];
    return res;
  }

  function glyphFor(word) {
    const map = {
      a: "✒", b: "♟", c: "☾", d: "✦", e: "❧", f: "✿", g: "◍", h: "⌂", i: "✧",
      j: "❖", k: "✶", l: "☘", m: "▲", n: "✺", o: "◯", p: "✎", q: "◈", r: "☼",
      s: "≈", t: "⌘", u: "◒", v: "✧", w: "⌁", x: "✕", y: "❋", z: "⚡",
    };
    return map[(word || "a")[0].toLowerCase()] || "✦";
  }

  /* ---------------------------------------------------------------- data */
  const data = {
    index: null,
    shards: {},
    enrich: {},
    images: null,
    similes: null,
    curriculum: null,
    _indexPromise: null,
    _shardPromises: {},
  };

  async function getJSON(path) {
    const r = await fetch(path);
    if (!r.ok) throw new Error(`Failed to load ${path}`);
    return r.json();
  }

  function loadIndex() {
    if (data.index) return Promise.resolve(data.index);
    if (data._indexPromise) return data._indexPromise;
    data._indexPromise = getJSON("data/index.json").then((idx) => {
      data.index = idx;
      return idx;
    });
    return data._indexPromise;
  }

  function loadShard(letter) {
    const l = letter.toLowerCase();
    if (data.shards[l]) return Promise.resolve(data.shards[l]);
    if (data._shardPromises[l]) return data._shardPromises[l];
    data._shardPromises[l] = getJSON(`data/dict/${l}.json`)
      .then((arr) => {
        const map = {};
        for (const e of arr) map[e.w] = e;
        data.shards[l] = map;
        return map;
      })
      .catch(() => ({}));
    return data._shardPromises[l];
  }

  async function loadEnrich(letter) {
    const l = letter.toLowerCase();
    if (data.enrich[l]) return data.enrich[l];
    try {
      const j = await getJSON(`data/enrich/${l}.json`);
      data.enrich[l] = j;
      return j;
    } catch (e) {
      data.enrich[l] = {};
      return {};
    }
  }

  async function loadStatic() {
    const [imgs, sim, cur] = await Promise.all([
      getJSON("data/images.json").catch(() => ({})),
      getJSON("data/similes.json").catch(() => ({ themes: [], items: [] })),
      getJSON("data/curriculum.json").catch(() => ({})),
    ]);
    data.images = imgs;
    imageMap = imgs;
    data.similes = sim;
    data.curriculum = cur;
    window.CURRICULUM = cur;
    return data;
  }

  async function getEntry(word) {
    const w = String(word).toLowerCase().trim();
    if (!w) return null;
    const letter = w[0];
    if (!/[a-z]/.test(letter)) return null;
    const shard = await loadShard(letter);
    const entry = shard[w];
    if (!entry) return null;
    const enrich = await loadEnrich(letter);
    return mergeEnrich(entry, enrich[w]);
  }

  function mergeEnrich(entry, ex) {
    if (!ex) return entry;
    const out = Object.assign({}, entry);
    if (ex.i && !out.i) out.i = ex.i;
    if (ex.au) out.au = ex.au;
    if (ex.o) out.o = ex.o;
    if (ex.e && ex.e.length) out.more = ex.e;
    if (ex.d && ex.d.length) {
      const have = new Set();
      out.s.forEach((s) => s.d.forEach((d) => have.add(d.toLowerCase())));
      const extra = [];
      for (const d of ex.d) {
        const fresh = d.d.filter((x) => !have.has(x.toLowerCase()));
        if (fresh.length) extra.push({ p: d.p || "other", d: fresh.slice(0, 2) });
      }
      if (extra.length) out.s = out.s.concat(extra).slice(0, 6);
    }
    return out;
  }

  async function searchIndex(q, limit = 40) {
    const idx = await loadIndex();
    const query = q.toLowerCase().trim();
    if (!query) return [];

    // The index is ordered by frequency, so the first matches are the common ones.
    const exact = [];
    const starts = [];
    for (const row of idx) {
      const w = row[0];
      if (!w.startsWith(query)) continue;
      if (w === query) exact.push(row);
      else if (starts.length < limit) starts.push(row);
      if (starts.length >= limit) break;
    }

    let out = exact.concat(starts);
    if (out.length < limit && query.length >= 3) {
      const seen = new Set(out.map((r) => r[0]));
      for (const row of idx) {
        const w = row[0];
        if (seen.has(w) || !w.includes(query)) continue;
        out.push(row);
        seen.add(w);
        if (out.length >= limit) break;
      }
    }

    // Typo tolerance, bounded: only similar lengths, most common first.
    if (out.length < 6 && query.length >= 4) {
      const seen = new Set(out.map((r) => r[0]));
      let tried = 0;
      for (const row of idx) {
        const w = row[0];
        if (w[0] !== query[0] || Math.abs(w.length - query.length) > 1) continue;
        if (++tried > 8000) break;
        if (seen.has(w) || slip(w, query) > 1) continue;
        out.push(row);
        seen.add(w);
        if (out.length >= limit) break;
      }
    }
    return out;
  }

  /** Edit distance that also counts a swapped pair as one slip ("braev" -> "brave"). */
  function slip(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 99;
    const m = a.length, n = b.length;
    let prev2 = null, prev = Array.from({ length: n + 1 }, (_, i) => i);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) {
        let best = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (prev2 && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          best = Math.min(best, prev2[j - 2] + 1);
        }
        cur[j] = best;
      }
      prev2 = prev;
      prev = cur;
    }
    return prev[n];
  }

  function levenshtein(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 99;
    const m = a.length, n = b.length;
    let prev = Array.from({ length: n + 1 }, (_, i) => i);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[n];
  }

  /* --------------------------------------------------------------- router */
  const routes = {};
  let currentRoute = { tab: "home", params: {} };

  function register(tab, fn) { routes[tab] = fn; }

  function parseHash() {
    const raw = location.hash.replace(/^#\/?/, "") || "home";
    const [path, qs] = raw.split("?");
    const params = {};
    new URLSearchParams(qs || "").forEach((v, k) => (params[k] = v));
    const segs = path.split("/").filter(Boolean);
    return { tab: segs[0] || "home", sub: segs[1], params };
  }

  async function render() {
    const route = parseHash();
    currentRoute = route;
    document.querySelectorAll("[data-tab]").forEach((el) => {
      el.classList.toggle("active", el.dataset.tab === route.tab);
    });
    const view = document.getElementById("view");
    if (!view) return;
    const fn = routes[route.tab] || routes.home;
    if (!fn) return;
    view.classList.remove("view-enter");
    void view.offsetWidth;
    view.classList.add("view-enter");
    try {
      await fn(view, route);
    } catch (err) {
      console.error(err);
      view.innerHTML = `<div class="empty"><span class="ei">⚠</span>Something went wrong rendering this view.<br><span class="small">${esc(err.message)}</span></div>`;
    }
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
    view.focus({ preventScroll: true });
  }

  function go(path) {
    if (location.hash === "#" + path) render();
    else location.hash = path;
  }

  window.addEventListener("hashchange", () => { render(); });

  /* -------------------------------------------------------------- notebook */
  function inNotebook(word) { return state.notebook.some((n) => n.w === word); }

  function toggleNotebook(word, gloss) {
    const i = state.notebook.findIndex((n) => n.w === word);
    if (i >= 0) {
      state.notebook.splice(i, 1);
      save();
      renderXp();
      toast(`Removed “${word}”`, "✕");
      return false;
    }
    state.notebook.unshift({ w: word, g: gloss || "", t: Date.now() });
    save();
    renderXp();
    addXp(3, "saved a word");
    return true;
  }

  function noteWordView() {
    state.wordsSeen++;
    save();
    checkBadges();
  }

  /* ---------------------------------------------------------------- streak */
  function touchStreak() {
    const today = todayKey();
    if (state.lastVisit === today) return;
    const y = new Date();
    y.setDate(y.getDate() - 1);
    state.streak = state.lastVisit === todayKey(y) ? state.streak + 1 : 1;
    state.lastVisit = today;
    save();
  }

  /* ------------------------------------------------------------------ boot */
  // The Android shell mirrors the in-app theme so the status bar never clashes.
  function syncShell(dark) {
    try {
      window.LumenAndroid?.setTheme(dark);
    } catch (e) { /* running in a plain browser */ }
  }

  function init() {
    touchStreak();
    const savedTheme = state.theme || (window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.dataset.theme = savedTheme;
    const tBtn = document.getElementById("theme-toggle");
    const paintToggle = () => {
      const dark = document.documentElement.dataset.theme === "dark";
      if (tBtn) tBtn.innerHTML = `<span class="theme-ico">${dark ? "☀" : "☾"}</span><span class="theme-label">${dark ? "Day" : "Night"}</span>`;
    };
    paintToggle();
    syncShell(savedTheme === "dark");
    tBtn?.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      state.theme = next;
      save();
      paintToggle();
      syncShell(next === "dark");
    });
    renderXp();
  }

  return {
    state, save, BADGES, LEVEL_STEP, surfaceError,
    util: { todayKey, esc, debounce, shuffle, pick, clamp, posClass, levenshtein },
    levelInfo, addXp, checkBadges, renderXp,
    toast, modal, confetti,
    speak, playAudio, bestVoice,
    images: { resolve: resolveImage, glyph: glyphFor, budget: () => imgBudget },
    data, loadIndex, loadShard, loadEnrich, loadStatic, getEntry, searchIndex,
    register, render, go, parseHash,
    notebook: { toggle: toggleNotebook, has: inNotebook },
    noteWordView, touchStreak, init,
    get route() { return currentRoute; },
  };
})();
