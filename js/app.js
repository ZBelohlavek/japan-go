(function () {
  "use strict";

  const C = window.CURRICULUM;
  const STORE_KEY = "japango.v1";
  const LESSON_SIZE = 5;
  const PASS_MARK = 0.8;
  // Review spacing per box, in minutes: 10 min, 1 day, 3 days, 1 week, 2 weeks, 1 month, 2 months, 4 months.
  const BOX_MINUTES = [10, 1440, 4320, 10080, 20160, 43200, 86400, 172800];
  const MASTERED_BOX = 5;

  // ---------- Data lookups ----------

  const ITEMS = {};
  const UNIT_OF = {};
  C.units.forEach((u) => u.items.forEach((it) => { ITEMS[it.id] = it; UNIT_OF[it.id] = u; }));
  const ALL_ITEMS = Object.values(ITEMS);

  // Kana track (js/kana.js). Its units and items go through the same lessons, tests and
  // reviews as phrases, but stay out of ALL_ITEMS so they never mix into phrase quizzes.
  const K = window.KANA || { scripts: [] };
  K.scripts.forEach((sc) => sc.units.forEach((u) => {
    u.script = sc;
    u.items.forEach((it) => { ITEMS[it.id] = it; UNIT_OF[it.id] = u; });
  }));
  const TEST_MAX_KANA = 15;

  function unitLessons(unit) {
    const n = Math.ceil(unit.items.length / (unit.lessonSize || LESSON_SIZE));
    const size = Math.ceil(unit.items.length / n);
    const out = [];
    for (let i = 0; i < unit.items.length; i += size) out.push(unit.items.slice(i, i + size));
    return out;
  }

  function reading(it) { return it.kana || it.jp; }

  // ---------- State ----------

  function freshState() {
    return {
      v: 1,
      onboarded: false,
      items: {},
      lessons: {},
      testedOut: {},
      dialogues: {},
      xp: 0,
      streak: { count: 0, last: null },
      settings: { romaji: true, rate: 0.85, autoplay: true }
    };
  }

  let S = load();

  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const s = JSON.parse(raw);
        const base = freshState();
        return Object.assign(base, s, { settings: Object.assign(base.settings, s.settings || {}) });
      }
    } catch (e) { /* storage unavailable: run without saving */ }
    return freshState();
  }

  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) { /* ignore */ }
  }

  function today() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function bumpStreak() {
    const t = today();
    if (S.streak.last === t) return;
    const y = new Date(); y.setDate(y.getDate() - 1);
    const yest = y.getFullYear() + "-" + String(y.getMonth() + 1).padStart(2, "0") + "-" + String(y.getDate()).padStart(2, "0");
    S.streak.count = S.streak.last === yest ? S.streak.count + 1 : 1;
    S.streak.last = t;
  }

  function streakNow() {
    if (!S.streak.last) return 0;
    const y = new Date(); y.setDate(y.getDate() - 1);
    const yest = y.getFullYear() + "-" + String(y.getMonth() + 1).padStart(2, "0") + "-" + String(y.getDate()).padStart(2, "0");
    return (S.streak.last === today() || S.streak.last === yest) ? S.streak.count : 0;
  }

  function setBox(id, box) {
    const rec = S.items[id] || { box: 0, right: 0, wrong: 0 };
    rec.box = Math.max(0, Math.min(BOX_MINUTES.length - 1, box));
    rec.due = Date.now() + BOX_MINUTES[rec.box] * 60000;
    S.items[id] = rec;
  }

  function tally(id, correct) {
    const rec = S.items[id] || { box: 0, right: 0, wrong: 0, due: Date.now() };
    if (correct) rec.right++; else rec.wrong++;
    S.items[id] = rec;
  }

  function learned(id) { return !!S.items[id]; }
  function dueItems() {
    const now = Date.now();
    return Object.keys(S.items).filter((id) => ITEMS[id] && S.items[id].due <= now)
      .sort((a, b) => S.items[a].due - S.items[b].due);
  }

  function lessonDone(unit, i) { return !!S.lessons[unit.id + ":" + i] || !!S.testedOut[unit.id]; }
  function unitDone(unit) { return unitLessons(unit).every((_, i) => lessonDone(unit, i)); }
  // The ordered list a unit belongs to: the phrase course, or one kana script.
  function unitSeq(unit) { return unit.script ? unit.script.units : C.units; }
  function unitIndex(unit) { return unitSeq(unit).indexOf(unit); }
  function unitUnlocked(unit) { const i = unitIndex(unit); return i === 0 || unitDone(unitSeq(unit)[i - 1]) || unitLessons(unit).some((_, j) => lessonDone(unit, j)); }
  function backHash(unit) { return unit && unit.script ? "#kana" : "#home"; }
  function currentUnit() { return C.units.find((u) => !unitDone(u)) || null; }

  // ---------- Speech ----------

  let jaVoice = null;
  function pickVoice() {
    if (!("speechSynthesis" in window)) return;
    const vs = speechSynthesis.getVoices().filter((v) => /^ja/i.test(v.lang));
    jaVoice = vs.find((v) => /Kyoko|O-ren|Google|Nanami|Haruka/i.test(v.name)) || vs[0] || null;
  }
  if ("speechSynthesis" in window) {
    pickVoice();
    speechSynthesis.onvoiceschanged = pickVoice;
  }
  function canSpeak() { return "speechSynthesis" in window && !!jaVoice; }

  function speak(text, rate) {
    if (!("speechSynthesis" in window)) return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text.replace(/[…]/g, "、"));
      u.lang = "ja-JP";
      if (jaVoice) u.voice = jaVoice;
      u.rate = rate || S.settings.rate;
      speechSynthesis.speak(u);
    } catch (e) { /* ignore */ }
  }

  // ---------- Helpers ----------

  function shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function h(html) { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; }

  const app = document.getElementById("app");
  const nav = document.getElementById("nav");

  function jpBlock(it, big) {
    const showKana = it.kana && it.kana !== it.jp;
    return '<div class="jp-block' + (big ? " big" : "") + '">' +
      (showKana ? '<div class="kana">' + esc(it.kana) + "</div>" : "") +
      '<div class="jp" lang="ja">' + esc(it.jp) + "</div>" +
      (S.settings.romaji ? '<div class="ro">' + esc(it.ro) + "</div>" : "") +
      "</div>";
  }

  function speakerBtn(text, label) {
    return '<button class="speak" data-say="' + esc(text) + '" aria-label="' + esc(label || "Play audio") + '">' + ICON_SPEAKER + "</button>";
  }

  const ICON_SPEAKER = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M3 9v6h4l5 5V4L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4.03v8.05A4.5 4.5 0 0 0 16.5 12zM14 3.23v2.06a7 7 0 0 1 0 13.42v2.06A9 9 0 0 0 14 3.23z"/></svg>';

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-say]");
    if (b) { e.preventDefault(); e.stopPropagation(); speak(b.getAttribute("data-say")); }
  }, true);

  // ---------- Question building ----------

  function distractors(item, pool, key, n) {
    const seen = new Set([item[key]]);
    const out = [];
    const sameUnit = shuffle(UNIT_OF[item.id].items);
    const rest = shuffle(pool.length ? pool.filter((c) => !c.k) : ALL_ITEMS);
    for (const cand of sameUnit.concat(rest, shuffle(ALL_ITEMS))) {
      if (out.length >= n) break;
      if (cand.id === item.id || seen.has(cand[key])) continue;
      seen.add(cand[key]);
      out.push(cand);
    }
    return out;
  }

  // Kana distractors: same script, same kind (character or word), and never the same sound.
  function kanaDistractors(item, pool, n) {
    const seen = new Set([item.ro]);
    const out = [];
    const unit = UNIT_OF[item.id];
    const all = [].concat.apply([], unit.script.units.map((u) => u.items));
    for (const cand of shuffle(pool).concat(shuffle(unit.items), shuffle(all))) {
      if (out.length >= n) break;
      if (cand.id === item.id || cand.k !== item.k || !!cand.en !== !!item.en || seen.has(cand.ro)) continue;
      seen.add(cand.ro);
      out.push(cand);
    }
    return out;
  }

  function availableTypes(item) {
    if (item.k) {
      const kt = ["kread", "kwrite"];
      if (item.en) kt.push("kmean");
      if (canSpeak()) kt.push("klisten");
      return kt;
    }
    const t = ["meaning", "produce"];
    if (item.parts && item.parts.length >= 2) t.push("build");
    if (canSpeak()) t.push("listen");
    return t;
  }

  function makeQuestion(item, type, pool) {
    if (item.k) {
      if (type === "klisten" && !canSpeak()) type = "kread";
      return { kind: "q", type, item, options: shuffle([item].concat(kanaDistractors(item, pool || [], 3))) };
    }
    if (type === "build" && !(item.parts && item.parts.length >= 2)) type = "produce";
    if (type === "listen" && !canSpeak()) type = "meaning";
    const q = { kind: "q", type, item };
    if (type === "build") {
      const used = new Set(item.parts);
      const extra = [];
      for (const cand of shuffle(ALL_ITEMS)) {
        if (!cand.parts) continue;
        for (const p of cand.parts) if (!used.has(p) && extra.length < 2) { used.add(p); extra.push(p); }
        if (extra.length >= 2) break;
      }
      q.tiles = shuffle(item.parts.concat(extra));
    } else {
      const key = type === "produce" ? "jp" : "en";
      q.options = shuffle([item].concat(distractors(item, pool || [], key, 3)));
    }
    return q;
  }

  // ---------- Sessions ----------

  let session = null;

  function startSession(opts) {
    session = Object.assign({ steps: [], i: 0, firstTry: {}, correct: 0, answered: 0, requeued: new Set(), known: new Set() }, opts);
    location.hash = "#session";
    render();
  }

  function startLesson(unit, idx) {
    const items = unitLessons(unit)[idx];
    const steps = items.map((it) => ({ kind: "learn", item: it }));
    let qs = [];
    items.forEach((it) => {
      const first = availableTypes(it)[0];
      const types = shuffle(availableTypes(it));
      qs.push(makeQuestion(it, first, items));
      qs.push(makeQuestion(it, types.find((t) => t !== first) || "produce", items));
    });
    qs = spreadOut(shuffle(qs));
    startSession({
      mode: "lesson", title: unit.title + " · Lesson " + (idx + 1), steps: steps.concat(qs), retry: true, back: backHash(unit),
      onFinish(sess) {
        items.forEach((it) => {
          const clean = sess.firstTry[it.id] !== false;
          const prev = S.items[it.id] ? S.items[it.id].box : 0;
          if (!clean) setBox(it.id, 0);
          else setBox(it.id, Math.max(prev, sess.known.has(it.id) ? 3 : 1));
        });
        S.lessons[unit.id + ":" + idx] = true;
      },
      next: nextAfterLesson(unit, idx)
    });
  }

  function nextAfterLesson(unit, idx) {
    if (idx + 1 < unitLessons(unit).length) return { label: "Next lesson", go: () => startLesson(unit, idx + 1) };
    const dl = C.dialogues.find((d) => d.unit === unit.id);
    if (dl) return { label: "Practice the conversation", go: () => { location.hash = "#talk-" + dl.id; } };
    return null;
  }

  // Avoid asking about the same item twice in a row.
  function spreadOut(qs) {
    for (let i = 1; i < qs.length; i++) {
      if (qs[i].item.id === qs[i - 1].item.id) {
        const j = qs.findIndex((q, k) => k > i && q.item.id !== qs[i].item.id && (k + 1 >= qs.length || qs[k + 1].item.id !== qs[i].item.id));
        if (j > 0) [qs[i], qs[j]] = [qs[j], qs[i]];
      }
    }
    return qs;
  }

  function startTest(unit, chain) {
    const items = unit.items;
    // Big kana units are sampled so a test-out stays short.
    const asked = unit.script ? shuffle(items).slice(0, TEST_MAX_KANA) : shuffle(items);
    const qs = asked.map((it) => makeQuestion(it, shuffle(availableTypes(it))[0], items));
    startSession({
      mode: "test", title: "Test out: " + unit.title, steps: qs, retry: false, unit, back: backHash(unit),
      onFinish(sess) {
        sess.passed = sess.correct / sess.answered >= PASS_MARK;
        if (sess.passed) {
          S.testedOut[unit.id] = true;
          items.forEach((it) => {
            const prev = S.items[it.id] ? S.items[it.id].box : 0;
            setBox(it.id, sess.firstTry[it.id] === false ? 0 : Math.max(prev, 2));
          });
        }
      },
      chain
    });
  }

  // Runs test-outs in order until one is missed. With no argument it covers the phrase course;
  // the Kana tab passes one script's units.
  function startPlacement(units) {
    units = units || C.units;
    const runFrom = (i) => {
      const unit = units[i];
      if (!unit) { location.hash = backHash(units[0]); return; }
      startTest(unit, (sess) => {
        if (sess.passed && units[i + 1]) return { label: "Next: " + units[i + 1].title, go: () => runFrom(i + 1), note: "Keep going to find your level, or stop here." };
        return null;
      });
    };
    runFrom(units.findIndex((u) => !unitDone(u)));
  }

  function startReview(practiceAnyway) {
    let ids = dueItems().slice(0, 15);
    if (!ids.length && practiceAnyway) {
      ids = shuffle(Object.keys(S.items).filter((id) => ITEMS[id]))
        .sort((a, b) => S.items[a].box - S.items[b].box).slice(0, 10);
    }
    if (!ids.length) return;
    const pool = ids.map((id) => ITEMS[id]);
    const qs = spreadOut(ids.map((id) => makeQuestion(ITEMS[id], shuffle(availableTypes(ITEMS[id]))[0], pool)));
    startSession({
      mode: "review", title: practiceAnyway && !dueItems().length ? "Extra practice" : "Review", steps: qs, retry: true,
      onFinish(sess) {
        ids.forEach((id) => {
          const box = S.items[id] ? S.items[id].box : 0;
          if (sess.firstTry[id] === false) setBox(id, Math.max(0, box - 2));
          else if (!practiceAnyway || S.items[id].due <= Date.now()) setBox(id, box + 1);
        });
      }
    });
  }

  function finishSession() {
    const sess = session;
    sess.onFinish && sess.onFinish(sess);
    S.xp += sess.correct;
    bumpStreak();
    save();
    sess.done = true;
    render();
  }

  // ---------- Session rendering ----------

  function renderSession() {
    const sess = session;
    if (!sess) { location.hash = "#home"; return; }
    nav.hidden = true;
    if (sess.done) return renderSessionEnd(sess);
    const step = sess.steps[sess.i];
    const pct = Math.round((sess.i / sess.steps.length) * 100);
    app.innerHTML = "";
    const wrap = h('<div class="session"><div class="sess-top"><button class="icon-btn close" aria-label="Quit">✕</button><div class="bar"><span style="width:' + pct + '%"></span></div></div><div class="sess-body"></div><div class="sess-foot"></div></div>');
    app.appendChild(wrap);
    wrap.querySelector(".close").onclick = () => {
      const quit = () => { session = null; location.hash = sess.mode === "review" ? "#review" : (sess.back || "#home"); };
      if (sess.i === 0) quit();
      else ask("Quit this session? Progress in it won't be saved.", "Quit", quit);
    };
    const body = wrap.querySelector(".sess-body");
    const foot = wrap.querySelector(".sess-foot");
    if (step.kind === "learn") renderLearn(step, body, foot);
    else renderQuestion(step, body, foot);
  }

  function advance() {
    session.i++;
    if (session.i >= session.steps.length) finishSession();
    else render();
  }

  function renderLearn(step, body, foot) {
    const it = step.item;
    const isNew = !learned(it.id);
    body.innerHTML =
      '<div class="tag">' + (!isNew ? "Refresher" : !it.k ? "New phrase" : it.en ? "New word" : "New character") + "</div>" +
      '<div class="card learn">' + (it.k ? kanaBlock(it, true) : jpBlock(it, true)) + speakerBtn(reading(it)) +
      (it.en ? '<div class="en">' + esc(it.en) + "</div>" : "") +
      (it.note ? '<div class="note">' + esc(it.note) + "</div>" : "") + "</div>";
    foot.innerHTML = '<button class="btn ghost know">I know this</button><button class="btn primary go">Got it</button>';
    foot.querySelector(".go").onclick = advance;
    foot.querySelector(".know").onclick = () => {
      session.known.add(it.id);
      // Skip the teaching for this phrase; keep one question so it gets checked.
      const qs = session.steps.filter((s, k) => k > session.i && s.kind === "q" && s.item.id === it.id);
      if (qs.length > 1) session.steps.splice(session.steps.indexOf(qs[1]), 1);
      advance();
    };
    if (S.settings.autoplay) setTimeout(() => speak(reading(it)), 250);
  }

  const PROMPTS = {
    meaning: "What does this mean?",
    produce: "How do you say this in Japanese?",
    listen: "What did you hear?",
    build: "Build the sentence"
  };

  // Kana cards always show the reading, whatever the romaji setting says: it is the answer.
  function kanaBlock(it, withRo) {
    return '<div class="jp-block big' + (it.en ? "" : " kana-char") + '"><div class="jp" lang="ja">' + esc(it.jp) + "</div>" +
      (withRo ? '<div class="ro">' + esc(it.ro) + "</div>" : "") + "</div>";
  }

  function renderKanaQuestion(q, body, foot) {
    const it = q.item;
    const word = !!it.en;
    const tag = {
      kread: word ? "How do you read this word?" : "How do you read this?",
      kwrite: word ? "Which word is this?" : "Which character is this?",
      kmean: "What does this say?",
      klisten: "What did you hear?"
    }[q.type];
    let prompt = '<div class="tag">' + tag + "</div>";
    if (q.type === "klisten") prompt += '<div class="card prompt listen"><button class="speak huge" data-say="' + esc(it.jp) + '" aria-label="Play again">' + ICON_SPEAKER + '</button><button class="link slow">Play slowly</button></div>';
    else if (q.type === "kwrite") prompt += '<div class="card prompt"><div class="en big ro-prompt">' + esc(it.ro) + "</div></div>";
    else prompt += '<div class="card prompt">' + kanaBlock(it, false) + "</div>";
    body.innerHTML = prompt;
    if (q.type === "klisten") {
      body.querySelector(".slow").onclick = () => speak(it.jp, 0.6);
      setTimeout(() => speak(it.jp), 250);
    }
    const pickKana = q.type === "kwrite" || q.type === "klisten";
    const opts = h('<div class="options' + (pickKana && !word ? " kana-grid" : "") + '"></div>');
    q.options.forEach((o) => {
      const label = pickKana ? '<span class="jp" lang="ja">' + esc(o.jp) + "</span>" : esc(q.type === "kmean" ? o.en : o.ro);
      const b = h('<button class="option' + (pickKana ? " jp-opt" : "") + '">' + label + "</button>");
      b.onclick = () => {
        if (opts.classList.contains("locked")) return;
        opts.classList.add("locked");
        const ok = o.id === it.id;
        b.classList.add(ok ? "right" : "wrong");
        if (!ok) opts.querySelectorAll(".option")[q.options.indexOf(it)].classList.add("right");
        speak(it.jp);
        grade(q, ok, foot);
      };
      opts.appendChild(b);
    });
    body.appendChild(opts);
  }

  function renderQuestion(q, body, foot) {
    const it = q.item;
    if (it.k) return renderKanaQuestion(q, body, foot);
    let prompt = '<div class="tag">' + PROMPTS[q.type] + "</div>";
    if (q.type === "meaning") prompt += '<div class="card prompt">' + jpBlock(it, true) + speakerBtn(reading(it)) + "</div>";
    else if (q.type === "listen") prompt += '<div class="card prompt listen"><button class="speak huge" data-say="' + esc(reading(it)) + '" aria-label="Play again">' + ICON_SPEAKER + '</button><button class="link slow" data-slow="1">Play slowly</button></div>';
    else prompt += '<div class="card prompt"><div class="en big">' + esc(it.en) + "</div></div>";
    body.innerHTML = prompt;

    if (q.type === "listen") {
      body.querySelector(".slow").onclick = () => speak(reading(it), 0.6);
      setTimeout(() => speak(reading(it)), 250);
    } else if (q.type === "meaning" && S.settings.autoplay) setTimeout(() => speak(reading(it)), 250);

    if (q.type === "build") return renderBuild(q, body, foot);

    const opts = h('<div class="options"></div>');
    q.options.forEach((o) => {
      const label = q.type === "produce"
        ? '<span class="jp" lang="ja">' + esc(o.jp) + "</span>" + (S.settings.romaji ? '<span class="ro">' + esc(o.ro) + "</span>" : "")
        : esc(o.en);
      const b = h('<button class="option' + (q.type === "produce" ? " jp-opt" : "") + '">' + label + "</button>");
      b.onclick = () => {
        if (opts.classList.contains("locked")) return;
        opts.classList.add("locked");
        const ok = o.id === it.id;
        b.classList.add(ok ? "right" : "wrong");
        if (!ok) opts.querySelectorAll(".option")[q.options.indexOf(it)].classList.add("right");
        if (q.type === "produce" || q.type === "listen") speak(reading(it));
        grade(q, ok, foot);
      };
      opts.appendChild(b);
    });
    body.appendChild(opts);
  }

  function renderBuild(q, body, foot) {
    const it = q.item;
    const answer = h('<div class="build-answer" lang="ja"></div>');
    const bank = h('<div class="tile-bank" lang="ja"></div>');
    body.appendChild(answer);
    body.appendChild(bank);
    const picked = [];
    q.tiles.forEach((t, idx) => {
      const tile = h('<button class="tile">' + esc(t) + "</button>");
      tile.onclick = () => {
        if (answer.classList.contains("locked")) return;
        if (tile.parentElement === bank) { answer.appendChild(tile); picked.push(idx); }
        else { bank.appendChild(tile); picked.splice(picked.indexOf(idx), 1); }
        check.disabled = picked.length === 0;
      };
      bank.appendChild(tile);
    });
    foot.innerHTML = '<button class="btn primary check" disabled>Check</button>';
    const check = foot.querySelector(".check");
    check.onclick = () => {
      answer.classList.add("locked");
      const built = picked.map((i) => q.tiles[i]).join("");
      const ok = built === it.jp;
      answer.classList.add(ok ? "right" : "wrong");
      speak(reading(it));
      grade(q, ok, foot);
    };
  }

  function grade(q, ok, foot) {
    const sess = session;
    const id = q.item.id;
    sess.answered++;
    if (ok) sess.correct++;
    if (!(id in sess.firstTry) || !ok) sess.firstTry[id] = sess.firstTry[id] === false ? false : ok;
    tally(id, ok);
    if (!ok && sess.retry && !sess.requeued.has(q)) {
      sess.requeued.add(q);
      const types = availableTypes(q.item).filter((t) => t !== q.type);
      const again = makeQuestion(q.item, shuffle(types)[0] || q.type, UNIT_OF[id].items);
      sess.requeued.add(again);
      sess.steps.push(again);
    }
    const it = q.item;
    foot.innerHTML =
      '<div class="feedback ' + (ok ? "ok" : "bad") + '">' +
      '<div class="fb-title">' + (ok ? pick(["Nice!", "Correct!", "すごい！", "Great!", "いいですね！"]) : "Not quite") + "</div>" +
      (ok ? "" : '<div class="fb-answer"><span lang="ja">' + esc(it.jp) + "</span>" + (S.settings.romaji || it.k ? " · " + esc(it.ro) : "") + (it.en ? "<br>" + esc(it.en) : "") + "</div>") +
      '<button class="btn ' + (ok ? "primary" : "danger") + ' cont">Continue</button></div>';
    const cont = foot.querySelector(".cont");
    cont.onclick = advance;
    cont.focus();
  }

  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

  function renderSessionEnd(sess) {
    const acc = sess.answered ? Math.round((sess.correct / sess.answered) * 100) : 100;
    let headline = "Lesson complete!";
    let sub = "";
    let next = sess.next || null;
    if (sess.mode === "review") headline = "Review done!";
    if (sess.mode === "test") {
      headline = sess.passed ? "Passed: " + sess.unit.title : "Not yet: " + sess.unit.title;
      sub = sess.passed
        ? "You've tested out of this unit. " + (sess.unit.script ? "Its characters" : "These phrases") + " are added to your reviews."
        : "You need " + Math.round(PASS_MARK * 100) + "% to test out. Start this unit's lessons; anything you already know will go quickly.";
      next = sess.chain ? sess.chain(sess) : null;
      if (!sess.passed) next = { label: "Start " + sess.unit.title, go: () => startLesson(sess.unit, firstOpenLesson(sess.unit)) };
    }
    app.innerHTML = "";
    const el = h('<div class="session end"><div class="end-card">' +
      '<div class="end-emoji">' + (sess.mode === "test" && !sess.passed ? "📘" : "🎉") + "</div>" +
      "<h2>" + esc(headline) + "</h2>" +
      (sub ? '<p class="muted">' + esc(sub) + "</p>" : "") +
      '<div class="stats"><div><b>' + acc + '%</b><span>accuracy</span></div><div><b>+' + sess.correct + '</b><span>XP</span></div><div><b>' + streakNow() + '</b><span>day streak</span></div></div>' +
      (next && next.note ? '<p class="muted">' + esc(next.note) + "</p>" : "") +
      "</div><div class=\"sess-foot\">" +
      (next ? '<button class="btn primary next">' + esc(next.label) + "</button>" : "") +
      '<button class="btn ' + (next ? "ghost" : "primary") + ' home">' + (sess.back === "#kana" ? "Back to kana" : "Back to course") + "</button></div></div>");
    app.appendChild(el);
    if (next) el.querySelector(".next").onclick = () => { session = null; next.go(); };
    el.querySelector(".home").onclick = () => { session = null; location.hash = sess.mode === "review" ? "#review" : (sess.back || "#home"); };
  }

  function firstOpenLesson(unit) {
    const i = unitLessons(unit).findIndex((_, j) => !lessonDone(unit, j));
    return i < 0 ? 0 : i;
  }

  // ---------- Home / course ----------

  function renderHome() {
    const due = dueItems().length;
    const total = ALL_ITEMS.length;
    const nLearned = Object.keys(S.items).filter((id) => ITEMS[id] && !ITEMS[id].k).length;
    const cur = currentUnit();
    app.innerHTML = "";
    const head = h('<section class="hero">' +
      '<div class="hero-row"><h1>Japan Go <span lang="ja">日本語</span></h1><a class="icon-btn" href="#options" aria-label="Settings">⚙︎</a></div>' +
      '<div class="pills"><span class="pill">🔥 ' + streakNow() + " day" + (streakNow() === 1 ? "" : "s") + '</span><span class="pill">⭐ ' + S.xp + ' XP</span><span class="pill">📚 ' + nLearned + "/" + total + " phrases</span></div>" +
      (due ? '<a class="due-banner" href="#review"><b>' + due + " to review</b><span>Keep them fresh →</span></a>" : "") +
      "</section>");
    app.appendChild(head);

    if (!canSpeak()) {
      app.appendChild(h('<div class="hint">No Japanese voice found on this device, so audio is off. On iPhone: Settings → Accessibility → Spoken Content → Voices → Japanese. On Android: install Japanese in Google text-to-speech.</div>'));
    }

    const list = h('<section class="units"></section>');
    C.units.forEach((u, ui) => list.appendChild(unitCard(u, ui, cur === u)));
    app.appendChild(list);
  }

  function unitCard(u, ui, isCur) {
    const lessons = unitLessons(u);
    const doneCount = lessons.filter((_, i) => lessonDone(u, i)).length;
    const open = unitUnlocked(u);
    const done = unitDone(u);
    const dl = C.dialogues.find((d) => d.unit === u.id);
    const card = h('<details class="unit' + (done ? " done" : "") + (open ? "" : " locked") + '"' + (isCur ? " open" : "") + ">" +
      '<summary><span class="u-num">' + (done ? "✓" : ui + 1) + '</span><span class="u-text"><b>' + esc(u.title) + "</b><small>" + esc(u.goal) + "</small></span>" +
      '<span class="u-prog">' + doneCount + "/" + lessons.length + "</span></summary>" +
      '<div class="u-body"></div></details>');
    const ub = card.querySelector(".u-body");
    lessons.forEach((items, li) => {
      const ld = lessonDone(u, li);
      const canStart = open && (li === 0 || lessonDone(u, li - 1));
      const b = h('<button class="lesson' + (ld ? " done" : "") + '"' + (canStart || ld ? "" : " disabled") + ">" +
        '<span class="l-dot">' + (ld ? "✓" : li + 1) + '</span><span class="l-text"><b>Lesson ' + (li + 1) + '</b><small lang="ja">' +
        esc(u.script && !items[0].en ? items.map((i) => i.jp).join(" ") : items.slice(0, 3).map((i) => i.jp).join("・") + "…") + "</small></span></button>");
      b.onclick = () => startLesson(u, li);
      ub.appendChild(b);
    });
    if (dl) {
      const ok = done;
      const best = S.dialogues[dl.id];
      const b = h('<button class="lesson talk' + (best != null ? " done" : "") + '"' + (ok ? "" : " disabled") + '><span class="l-dot">💬</span><span class="l-text"><b>Conversation: ' + esc(dl.title) + "</b><small>" +
        (best != null ? "Best: " + best + "%" : ok ? "Put it all together" : "Finish the lessons to unlock") + "</small></span></button>");
      b.onclick = () => { location.hash = "#talk-" + dl.id; };
      ub.appendChild(b);
    }
    if (!done) {
      const t = h('<button class="link test">Already know this? Test out →</button>');
      t.onclick = () => startTest(u);
      ub.appendChild(t);
    }
    return card;
  }

  // ---------- Kana tab ----------

  let kanaTab = null;

  function renderKana() {
    const scripts = K.scripts;
    if (!scripts.length) { location.hash = "#home"; return; }
    let sc = scripts.find((x) => x.id === kanaTab);
    if (!sc) sc = scripts.find((x) => !x.units.every(unitDone)) || scripts[0];
    const chars = [].concat.apply([], sc.units.map((u) => u.items)).filter((it) => !it.en);
    const known = chars.filter((it) => learned(it.id)).length;
    const cur = sc.units.find((u) => !unitDone(u)) || null;
    app.innerHTML = "";
    const el = h('<section class="page"><h1>Kana <span class="h-ja" lang="ja">かな</span></h1>' +
      '<p class="muted">Japanese is written with two sound alphabets. You can chat without them, but they let you read signs and menus, and they fix your pronunciation better than romaji can.</p>' +
      '<div class="seg" role="tablist">' + scripts.map((x) =>
        '<button role="tab" data-script="' + esc(x.id) + '" aria-selected="' + (x === sc) + '"' + (x === sc ? ' class="on"' : "") + '><span lang="ja">' + esc(x.sample) + "</span> " + esc(x.title) + "</button>").join("") + "</div>" +
      '<p class="muted small">' + esc(sc.blurb) + "</p>" +
      '<div class="pills"><span class="pill">' + known + "/" + chars.length + " characters</span></div>" +
      "</section>");
    app.appendChild(el);
    el.querySelectorAll("[data-script]").forEach((b) => { b.onclick = () => { kanaTab = b.dataset.script; renderKana(); }; });

    if (cur) {
      const all = h('<button class="link test">Already read ' + esc(sc.title.toLowerCase()) + "? Test out of it →</button>");
      all.onclick = () => startPlacement(sc.units);
      el.appendChild(all);
    }

    const list = h('<section class="units"></section>');
    sc.units.forEach((u, ui) => list.appendChild(unitCard(u, ui, cur === u)));
    app.appendChild(list);

    const chart = h('<section class="page chart"><h2>' + esc(sc.title) + ' chart</h2><p class="muted small">Tap a character to hear it. Ones you\'ve learned are tinted.</p></section>');
    sc.chart.forEach((part) => {
      const g = h("<div><h3>" + esc(part.title) + '</h3><div class="kgrid" style="grid-template-columns:repeat(' + part.cols + ',1fr)"></div></div>');
      const grid = g.querySelector(".kgrid");
      part.cells.forEach((id) => {
        const it = id && ITEMS[id];
        if (!it) { grid.appendChild(h("<span></span>")); return; }
        const rec = S.items[id];
        grid.appendChild(h('<button class="kcell' + (rec ? (rec.box >= MASTERED_BOX ? " m" : " l") : "") + '" data-say="' + esc(it.jp) + '"><b lang="ja">' + esc(it.jp) + "</b><small>" + esc(it.ro) + "</small></button>"));
      });
      chart.appendChild(g);
    });
    app.appendChild(chart);
  }

  // ---------- Review tab ----------

  function renderReview() {
    const due = dueItems();
    const ids = Object.keys(S.items).filter((id) => ITEMS[id]);
    const mastered = ids.filter((id) => S.items[id].box >= MASTERED_BOX).length;
    const next = ids.length ? Math.min.apply(null, ids.map((id) => S.items[id].due)) : null;
    app.innerHTML = "";
    const el = h('<section class="page"><h1>Review</h1>' +
      '<p class="muted">Phrases and kana come back right before you\'d forget them. A few minutes a day keeps them stuck.</p>' +
      '<div class="stats big"><div><b>' + due.length + '</b><span>due now</span></div><div><b>' + ids.length + '</b><span>learning</span></div><div><b>' + mastered + "</b><span>mastered</span></div></div>" +
      (due.length ? '<button class="btn primary start">Review ' + Math.min(due.length, 15) + (due.length === 1 ? " card" : " cards") + "</button>"
        : ids.length ? '<p class="center muted">All caught up! Next review ' + whenText(next) + '.</p><button class="btn ghost extra">Practice anyway</button>'
          : '<p class="center muted">Finish a lesson and what you learned will show up here.</p><a class="btn primary" href="#home">Go to lessons</a>') +
      "</section>");
    app.appendChild(el);
    const s = el.querySelector(".start"); if (s) s.onclick = () => startReview(false);
    const x = el.querySelector(".extra"); if (x) x.onclick = () => startReview(true);

    if (ids.length) {
      const weak = ids.filter((id) => S.items[id].wrong > 0).sort((a, b) => (S.items[b].wrong / (S.items[b].right + 1)) - (S.items[a].wrong / (S.items[a].right + 1))).slice(0, 8);
      if (weak.length) {
        const w = h('<section class="page"><h2>Trickiest for you</h2><div class="phrase-list"></div></section>');
        weak.forEach((id) => w.querySelector(".phrase-list").appendChild(phraseRow(ITEMS[id])));
        app.appendChild(w);
      }
    }
  }

  function whenText(t) {
    const m = Math.max(0, Math.round((t - Date.now()) / 60000));
    if (m < 60) return "in " + Math.max(1, m) + " min";
    const hr = Math.round(m / 60);
    if (hr < 36) return "in " + hr + " hour" + (hr === 1 ? "" : "s");
    return "in " + Math.round(hr / 24) + " days";
  }

  // ---------- Talk tab (dialogues) ----------

  function renderTalkList() {
    app.innerHTML = "";
    const el = h('<section class="page"><h1>Conversations</h1><p class="muted">Short real-world chats. Pick what you\'d say next. Each one unlocks when you finish its unit.</p><div class="talk-list"></div></section>');
    const list = el.querySelector(".talk-list");
    C.dialogues.forEach((d) => {
      const u = C.units.find((x) => x.id === d.unit);
      const ok = unitDone(u);
      const best = S.dialogues[d.id];
      const b = h('<button class="lesson talk' + (best != null ? " done" : "") + '"' + (ok ? "" : " disabled") + '><span class="l-dot">' + (ok ? "💬" : "🔒") + '</span><span class="l-text"><b>' + esc(d.title) + "</b><small>" +
        esc(u.title) + (best != null ? " · Best " + best + "%" : "") + "</small></span></button>");
      b.onclick = () => { location.hash = "#talk-" + d.id; };
      list.appendChild(b);
    });
    app.appendChild(el);
  }

  function renderDialogue(id) {
    const d = C.dialogues.find((x) => x.id === id);
    if (!d) { location.hash = "#talk"; return; }
    nav.hidden = true;
    app.innerHTML = "";
    const el = h('<div class="session chat"><div class="sess-top"><a class="icon-btn close" href="#talk" aria-label="Back">✕</a><div class="chat-title"><b>' + esc(d.title) + '</b></div></div>' +
      '<div class="scene">' + esc(d.scene) + '</div><div class="bubbles"></div><div class="sess-foot chat-foot"></div></div>');
    app.appendChild(el);
    const bubbles = el.querySelector(".bubbles");
    const foot = el.querySelector(".chat-foot");
    let li = 0, choices = 0, clean = 0;

    function bubble(line, who) {
      const b = h('<div class="bubble ' + who + '"><div class="b-jp" lang="ja">' + esc(line.jp) + "</div>" +
        (S.settings.romaji ? '<div class="b-ro">' + esc(line.ro) + "</div>" : "") +
        '<div class="b-en' + (who === "them" ? " hidden" : "") + '">' + esc(line.en) + "</div>" +
        (who === "them" ? '<div class="b-actions">' + speakerBtn(line.jp) + '<button class="link reveal">Show English</button></div>' : "") +
        (line.note ? '<div class="b-note">' + esc(line.note) + "</div>" : "") + "</div>");
      const r = b.querySelector(".reveal");
      if (r) r.onclick = () => { b.querySelector(".b-en").classList.remove("hidden"); r.remove(); };
      bubbles.appendChild(b);
      b.scrollIntoView({ behavior: "smooth", block: "end" });
    }

    function step() {
      foot.innerHTML = "";
      if (li >= d.lines.length) return end();
      const line = d.lines[li];
      if (line.who === "them") {
        bubble(line, "them");
        speak(line.jp, line.fast ? 1.15 : undefined);
        li++;
        if (li < d.lines.length && d.lines[li].who === "them") {
          foot.innerHTML = '<button class="btn primary">Continue</button>';
          foot.firstChild.onclick = step;
        } else step();
        return;
      }
      choices++;
      let missed = false;
      const box = h('<div class="choices">' + (line.prompt ? '<div class="tag">' + esc(line.prompt) + "</div>" : '<div class="tag">Your reply</div>') + "</div>");
      const why = h('<div class="why" hidden></div>');
      shuffle(line.options).forEach((o) => {
        const b = h('<button class="option jp-opt"><span class="jp" lang="ja">' + esc(o.jp) + "</span>" + (S.settings.romaji ? '<span class="ro">' + esc(o.ro) + "</span>" : "") + "</button>");
        b.onclick = () => {
          if (o.ok) {
            if (!missed) clean++;
            speak(o.jp);
            bubble(o, "you");
            li++;
            setTimeout(step, 600);
          } else {
            missed = true;
            b.classList.add("wrong");
            b.disabled = true;
            why.hidden = false;
            why.innerHTML = "<b>" + esc(o.en) + "</b> · " + esc(o.why || "Try another reply.");
          }
        };
        box.appendChild(b);
      });
      box.appendChild(why);
      foot.appendChild(box);
      box.scrollIntoView({ behavior: "smooth", block: "end" });
    }

    function end() {
      const score = choices ? Math.round((clean / choices) * 100) : 100;
      S.dialogues[d.id] = Math.max(S.dialogues[d.id] || 0, score);
      S.xp += clean;
      bumpStreak();
      save();
      foot.innerHTML = '<div class="end-card small"><h2>' + (score === 100 ? "Perfect conversation! 🎉" : "Conversation complete!") + "</h2>" +
        '<p class="muted">' + clean + " of " + choices + " replies right on the first try.</p></div>" +
        '<button class="btn primary again">Play again</button><a class="btn ghost" href="#home">Back to course</a>';
      foot.querySelector(".again").onclick = () => renderDialogue(id);
    }

    step();
  }

  // ---------- Phrasebook ----------

  function phraseRow(it) {
    const rec = S.items[it.id];
    const badge = rec ? (rec.box >= MASTERED_BOX ? '<span class="badge m">mastered</span>' : '<span class="badge">learning</span>') : "";
    const row = h('<div class="phrase" data-say="' + esc(reading(it)) + '">' +
      '<div class="p-main"><div class="jp" lang="ja">' + esc(it.jp) + "</div>" +
      (S.settings.romaji || it.k ? '<div class="ro">' + esc(it.ro) + "</div>" : "") +
      (it.en ? '<div class="en">' + esc(it.en) + "</div>" : "") + "</div>" + badge + '<span class="p-play">' + ICON_SPEAKER + "</span></div>");
    return row;
  }

  function renderPhrases() {
    app.innerHTML = "";
    const el = h('<section class="page"><h1>Phrasebook</h1><p class="muted">Tap any phrase to hear it. Handy for showing someone your screen, too.</p>' +
      '<input class="search" type="search" placeholder="Search English, Japanese or romaji" aria-label="Search phrases"><div class="pb"></div></section>');
    app.appendChild(el);
    const pb = el.querySelector(".pb");
    const input = el.querySelector(".search");
    function draw() {
      const q = input.value.trim().toLowerCase();
      pb.innerHTML = "";
      C.units.forEach((u) => {
        const items = u.items.filter((it) => !q || [it.jp, it.kana || "", it.ro, it.en].join(" ").toLowerCase().includes(q));
        if (!items.length) return;
        const g = h('<div class="pb-group"><h3>' + esc(u.title) + '</h3><div class="phrase-list"></div></div>');
        items.forEach((it) => g.querySelector(".phrase-list").appendChild(phraseRow(it)));
        pb.appendChild(g);
      });
      if (!pb.children.length) pb.innerHTML = '<p class="muted center">No phrases match.</p>';
    }
    input.oninput = draw;
    draw();
  }

  // ---------- Settings ----------

  function renderSettings() {
    app.innerHTML = "";
    const s = S.settings;
    const el = h('<section class="page"><h1>Settings</h1>' +
      '<label class="row"><span>Show romaji<small>Latin letters under the Japanese. Turn off once you can read kana.</small></span><input type="checkbox" class="romaji"' + (s.romaji ? " checked" : "") + "></label>" +
      '<label class="row"><span>Play audio automatically</span><input type="checkbox" class="autoplay"' + (s.autoplay ? " checked" : "") + "></label>" +
      '<label class="row col"><span>Speech speed <b class="rate-v">' + s.rate.toFixed(2) + '×</b></span><input type="range" class="rate" min="0.5" max="1.2" step="0.05" value="' + s.rate + '"></label>' +
      '<button class="btn ghost test-voice">Test voice: こんにちは</button>' +
      '<p class="muted small">' + (canSpeak() ? "Voice: " + esc(jaVoice.name) : "No Japanese voice found on this device.") + "</p>" +
      "<h2>Your progress</h2>" +
      '<p class="muted small">Progress is saved on this device. Copy it to move it to another phone or browser.</p>' +
      '<button class="btn ghost export">Copy progress code</button>' +
      '<button class="btn ghost import">Paste progress code</button>' +
      '<button class="btn ghost placement">Find my level (placement test)</button>' +
      '<button class="btn danger-ghost reset">Reset all progress</button>' +
      "</section>");
    app.appendChild(el);
    el.querySelector(".romaji").onchange = (e) => { s.romaji = e.target.checked; save(); };
    el.querySelector(".autoplay").onchange = (e) => { s.autoplay = e.target.checked; save(); };
    el.querySelector(".rate").oninput = (e) => { s.rate = parseFloat(e.target.value); el.querySelector(".rate-v").textContent = s.rate.toFixed(2) + "×"; save(); };
    el.querySelector(".test-voice").onclick = () => speak("こんにちは");
    el.querySelector(".export").onclick = () => {
      const code = btoa(unescape(encodeURIComponent(JSON.stringify(S))));
      const done = () => toast("Copied! Paste it on your other device.");
      const manual = () => codeBox("Copy this code and paste it on your other device.", code, null);
      try { navigator.clipboard.writeText(code).then(done, manual); } catch (e) { manual(); }
    };
    el.querySelector(".import").onclick = () => {
      codeBox("Paste your progress code. This replaces progress on this device.", "", (code) => {
        try {
          const data = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
          if (!data || data.v !== 1) throw new Error("bad");
          const base = freshState();
          S = Object.assign(base, data, { settings: Object.assign(base.settings, data.settings || {}) });
          save(); toast("Progress restored."); location.hash = "#home";
        } catch (e) { toast("That code didn't work."); }
      });
    };
    el.querySelector(".placement").onclick = startPlacement;
    el.querySelector(".reset").onclick = () => {
      ask("Erase all progress on this device?", "Erase", () => { S = freshState(); save(); location.hash = "#home"; render(); });
    };
  }

  // In-page dialogs (browser confirm/prompt are blocked in some embedded viewers).
  function ask(message, okLabel, onOk) {
    const m = h('<div class="modal"><div class="modal-card"><p>' + esc(message) + '</p><button class="btn primary ok">' + esc(okLabel) + '</button><button class="btn ghost cancel">Cancel</button></div></div>');
    document.body.appendChild(m);
    m.querySelector(".cancel").onclick = () => m.remove();
    m.querySelector(".ok").onclick = () => { m.remove(); onOk(); };
  }

  function codeBox(message, value, onSubmit) {
    const m = h('<div class="modal"><div class="modal-card"><p>' + esc(message) + '</p><textarea rows="5" aria-label="Progress code"></textarea>' +
      (onSubmit ? '<button class="btn primary ok">Restore</button>' : "") + '<button class="btn ghost cancel">Close</button></div></div>');
    document.body.appendChild(m);
    const ta = m.querySelector("textarea");
    ta.value = value;
    ta.focus();
    if (value) ta.select();
    m.querySelector(".cancel").onclick = () => m.remove();
    if (onSubmit) m.querySelector(".ok").onclick = () => { const v = ta.value; m.remove(); if (v.trim()) onSubmit(v); };
  }

  function toast(msg) {
    const t = h('<div class="toast">' + esc(msg) + "</div>");
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2600);
  }

  // ---------- Onboarding ----------

  function renderWelcome() {
    nav.hidden = true;
    app.innerHTML = "";
    const el = h('<section class="welcome"><div class="w-flag">🇯🇵</div><h1>Japan Go</h1>' +
      '<p>Learn to chat with people you meet in Japan: greetings, introductions, small talk, food, directions and goodbyes.</p>' +
      '<p class="muted">Short lessons with audio, a conversation at the end of each unit, and reviews that bring phrases back right before you forget them.</p>' +
      '<h2>Have you studied Japanese before?</h2>' +
      '<button class="btn primary new">I\'m brand new</button>' +
      '<button class="btn ghost some">I know some. Find my level</button></section>');
    app.appendChild(el);
    el.querySelector(".new").onclick = () => { S.onboarded = true; save(); location.hash = "#home"; render(); };
    el.querySelector(".some").onclick = () => { S.onboarded = true; save(); startPlacement(); };
  }

  // ---------- Router ----------

  // Routes are plain hash names: #home, #review, #talk, #talk-<dialogueId>, #kana, #phrases, #options, #session.
  function render() {
    const route = (location.hash || "#home").slice(1) || "home";
    window.scrollTo(0, 0);
    if (!S.onboarded) return renderWelcome();
    if (route === "session") return renderSession();
    if (route.indexOf("talk-") === 0) return renderDialogue(route.slice(5));
    nav.hidden = false;
    const tab = ["review", "talk", "kana", "phrases"].indexOf(route) >= 0 ? route : "learn";
    nav.querySelectorAll("a").forEach((a) => a.classList.toggle("active", a.dataset.tab === tab));
    const due = dueItems().length;
    const dot = nav.querySelector(".due-dot");
    dot.textContent = due; dot.hidden = !due;
    if (route === "review") return renderReview();
    if (route === "talk") return renderTalkList();
    if (route === "kana") return renderKana();
    if (route === "phrases") return renderPhrases();
    if (route === "options") return renderSettings();
    return renderHome();
  }

  window.addEventListener("hashchange", () => {
    if (location.hash !== "#session" && session && !session.done) session = null;
    render();
  });
  document.addEventListener("visibilitychange", () => {
    // Refresh review counts when coming back to the app, but never mid-lesson or mid-conversation.
    if (!document.hidden && !session && !/^#talk-/.test(location.hash)) render();
  });

  render();

  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }

  // Exposed for tests.
  window.__japango = { state: () => S, ITEMS, unitLessons };
})();
