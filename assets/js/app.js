/* =========================================================
   EnglischLab – App-Logik
   Router, Fortschritt, Quiz-Engine, Vokabeltrainer,
   Reading/Listening/Writing und Language Coach.
   ========================================================= */

(function () {
  `use strict`;

  const EN = window.EN;
  const TOPICS = EN.topics;
  const TOPIC = {};
  const VOCAB = EN.vocab;
  const VFIELD = {};
  const ALL_WORDS = [];

  TOPICS.forEach(function (t) {
    TOPIC[t.id] = t;
    t.allItems = [];
    t.sets.forEach(function (s) {
      s.items.forEach(function (it) {
        it.topic = t.id;
        it.setId = s.id;
        t.allItems.push(it);
      });
    });
  });

  VOCAB.forEach(function (f) {
    VFIELD[f.id] = f;
    f.words.forEach(function (w) { ALL_WORDS.push({ field: f.id, word: w }); });
  });

  /* ---------------- Basics ---------------- */

  const $ = function (sel, root) { return (root || document).querySelector(sel); };
  const $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function escapeHtml(s) {
    return String(s).replace(/&/g, `&amp;`).replace(/</g, `&lt;`).replace(/>/g, `&gt;`).replace(/"/g, `&quot;`).replace(/'/g, `&#39;`);
  }
  function stripTags(s) { return String(s).replace(/<[^>]*>/g, ``).replace(/\s+/g, ` `).trim(); }
  function shuffle(a) {
    const arr = a.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }
  function pct(c, t) { return t ? Math.round((c / t) * 100) : 0; }
  function dayKey(d) {
    d = d || new Date();
    return d.getFullYear() + `-` + String(d.getMonth() + 1).padStart(2, `0`) + `-` + String(d.getDate()).padStart(2, `0`);
  }
  function mmss(sec) { sec = Math.max(0, Math.round(sec)); return Math.floor(sec / 60) + `:` + String(sec % 60).padStart(2, `0`); }
  function toTop() { window.scrollTo({ top: 0, left: 0, behavior: `instant` }); }
  function norm(s) {
    return String(s || ``).toLowerCase().replace(/[’‘]/g, `'`).replace(/\s+/g, ` `).replace(/^[\s.,!?;:]+|[\s.,!?;:]+$/g, ``).trim();
  }
  function normLoose(s) { return norm(s).replace(/'/g, ``); }

  /* ---------------- Store ---------------- */

  const STORAGE_KEY = `englischlab.v1`;

  function topicStats() {
    const o = {};
    TOPICS.forEach(function (t) { o[t.id] = { c: 0, t: 0 }; });
    o.reading = { c: 0, t: 0 };
    o.listening = { c: 0, t: 0 };
    o.vocab = { c: 0, t: 0 };
    return o;
  }
  function vocabStats() {
    const o = {};
    VOCAB.forEach(function (f) { o[f.id] = { c: 0, t: 0 }; });
    return o;
  }

  const Store = {
    data: null,

    init: function () {
      const def = {
        xp: 0, answered: 0, correct: 0, topics: topicStats(), vocab: vocabStats(),
        known: [], reading: [], listening: [], writing: [], badges: [],
        days: [], lastDay: null, streak: 0, bestStreak: 0,
        combo: 0, bestCombo: 0, sound: true, perfectRuns: 0,
        exams: [], bestGrade: null, coach: 0, checks: {}, drafts: {}
      };
      let saved = null;
      try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || `null`); } catch (e) { saved = null; }
      if (saved && typeof saved === `object`) {
        this.data = Object.assign({}, def, saved);
        this.data.topics = Object.assign({}, def.topics, saved.topics || {});
        this.data.vocab = Object.assign({}, def.vocab, saved.vocab || {});
        [`known`, `reading`, `listening`, `writing`, `badges`, `days`, `exams`].forEach(function (k) {
          if (!Array.isArray(this.data[k])) this.data[k] = [];
        }, this);
        if (!this.data.checks || typeof this.data.checks !== `object`) this.data.checks = {};
        if (!this.data.drafts || typeof this.data.drafts !== `object`) this.data.drafts = {};
      } else {
        this.data = def;
      }
      this.save();
    },

    save: function () {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data)); } catch (e) { /* privat / voll */ }
    },

    markDay: function () {
      const today = dayKey();
      if (this.data.lastDay === today) return;
      const yesterday = dayKey(new Date(Date.now() - 86400000));
      this.data.streak = this.data.lastDay === yesterday ? (this.data.streak || 0) + 1 : 1;
      this.data.lastDay = today;
      if (this.data.streak > this.data.bestStreak) this.data.bestStreak = this.data.streak;
      if (this.data.days.indexOf(today) === -1) this.data.days.push(today);
      this.data.days = this.data.days.slice(-120);
      this.save();
    },

    effectiveStreak: function () {
      const today = dayKey();
      const yesterday = dayKey(new Date(Date.now() - 86400000));
      return (this.data.lastDay === today || this.data.lastDay === yesterday) ? (this.data.streak || 0) : 0;
    },

    bumpCombo: function (ok) {
      const d = this.data;
      d.combo = ok ? (d.combo || 0) + 1 : 0;
      if (d.combo > d.bestCombo) d.bestCombo = d.combo;
    },

    answer: function (topic, ok) {
      this.markDay();
      const d = this.data;
      d.answered++;
      if (ok) d.correct++;
      if (!d.topics[topic]) d.topics[topic] = { c: 0, t: 0 };
      d.topics[topic].t++;
      if (ok) d.topics[topic].c++;
      this.bumpCombo(ok);
      this.save();
    },

    answerVocab: function (field, ok) {
      this.markDay();
      const d = this.data;
      if (!d.vocab[field]) d.vocab[field] = { c: 0, t: 0 };
      d.vocab[field].t++;
      if (ok) d.vocab[field].c++;
      if (!d.topics.vocab) d.topics.vocab = { c: 0, t: 0 };
      d.topics.vocab.t++;
      if (ok) d.topics.vocab.c++;
      this.bumpCombo(ok);
      this.save();
    },

    addXp: function (n) { this.data.xp += n; this.save(); },

    level: function () {
      const xp = this.data.xp;
      return { level: Math.floor(xp / 120) + 1, into: xp % 120, pct: Math.round((xp % 120) / 120 * 100) };
    },

    isKnown: function (field, en) { return this.data.known.indexOf(field + `|` + en) !== -1; },
    markKnown: function (field, en) {
      const key = field + `|` + en;
      if (this.data.known.indexOf(key) === -1) {
        this.data.known.push(key);
        this.save();
        return true;
      }
      return false;
    },
    knownInField: function (field) {
      return this.data.known.filter(function (k) { return k.indexOf(field + `|`) === 0; }).length;
    }
  };

  Store.init();

  /* ---------------- Badges ---------------- */

  const TOPIC_BADGES = TOPICS.map(function (t) {
    return {
      id: `topic-` + t.id,
      mark: t.code,
      name: t.short + `-Profi`,
      desc: `10 richtige Aufgaben in ` + t.short,
      test: function (s) { return (s.topics[t.id] || { c: 0 }).c >= 10; }
    };
  });

  const BADGES = [
    { id: `first`, mark: `01`, name: `First step`, desc: `Erste Aufgabe gelöst`, test: function (s) { return s.answered >= 1; } },
    { id: `ten`, mark: `10`, name: `Getting started`, desc: `10 Aufgaben gelöst`, test: function (s) { return s.answered >= 10; } },
    { id: `fifty`, mark: `50`, name: `Hard worker`, desc: `50 Aufgaben gelöst`, test: function (s) { return s.answered >= 50; } },
    { id: `twohundred`, mark: `200`, name: `English machine`, desc: `200 Aufgaben gelöst`, test: function (s) { return s.answered >= 200; } }
  ].concat(TOPIC_BADGES).concat([
    { id: `vocab20`, mark: `V20`, name: `Word collector`, desc: `20 Vokabeln als gewusst markiert`, test: function (s) { return s.known.length >= 20; } },
    { id: `vocab60`, mark: `V60`, name: `Vocabulary pro`, desc: `60 Vokabeln als gewusst markiert`, test: function (s) { return s.known.length >= 60; } },
    { id: `reader`, mark: `R`, name: `Bookworm`, desc: `Alle Reading-Texte bearbeitet`, test: function (s) { return s.reading.length >= EN.reading.length; } },
    { id: `listener`, mark: `L`, name: `Good listener`, desc: `Alle Listening-Texte bearbeitet`, test: function (s) { return s.listening.length >= EN.listening.length; } },
    { id: `writer`, mark: `W`, name: `Writer`, desc: `Einen eigenen Text geprüft`, test: function (s) { return s.writing.length >= 1; } },
    { id: `coach`, mark: `C`, name: `Coached`, desc: `Den Language Coach benutzt`, test: function (s) { return s.coach >= 1; } },
    { id: `combo10`, mark: `10×`, name: `On fire`, desc: `10 richtige Antworten in Folge`, test: function (s) { return s.bestCombo >= 10; } },
    { id: `perfect`, mark: `100`, name: `Perfect round`, desc: `Eine Runde mit 100 %`, test: function (s) { return s.perfectRuns >= 1; } },
    { id: `note1`, mark: `1`, name: `A* candidate`, desc: `Probe-Klausur mit Note 1`, test: function (s) { return s.bestGrade === 1; } },
    { id: `streak3`, mark: `3T`, name: `Dranbleiber`, desc: `3 Tage in Folge geübt`, test: function (s) { return s.bestStreak >= 3; } },
    { id: `level5`, mark: `L5`, name: `Level 5`, desc: `480 XP gesammelt`, test: function (s) { return s.xp >= 480; } },
    { id: `allround`, mark: `A`, name: `Allrounder`, desc: `In allen Grammar-Themen geübt`, test: function (s) { return TOPICS.every(function (t) { return (s.topics[t.id] || { t: 0 }).t > 0; }); } }
  ]);

  /* ---------------- UI-Helfer ---------------- */

  function toast(icon, text, opts) {
    opts = opts || {};
    const host = $(`#toasts`);
    if (!host) return;
    const el = document.createElement(`div`);
    el.className = `toast` + (opts.gold ? ` gold` : ``);
    el.innerHTML = `<span class="t-ico">` + icon + `</span><span>` + escapeHtml(text) + `</span>`;
    host.appendChild(el);
    setTimeout(function () {
      el.classList.add(`out`);
      setTimeout(function () { el.remove(); }, 340);
    }, opts.duration || 3200);
  }

  function checkBadges() {
    const s = Store.data;
    const newly = BADGES.filter(function (b) { return b.test(s) && s.badges.indexOf(b.id) === -1; });
    if (!newly.length) return;
    newly.forEach(function (b) { s.badges.push(b.id); });
    Store.save();
    newly.forEach(function (b, i) {
      setTimeout(function () {
        SFX.play(`level`);
        toast(b.mark, `Badge freigeschaltet: ` + b.name, { gold: true, duration: 4200 });
      }, 650 + i * 950);
    });
  }

  function updateHeader() {
    const xpEl = $(`#hdrXp`), streakEl = $(`#hdrStreak`);
    if (xpEl) xpEl.textContent = Store.data.xp;
    if (streakEl) streakEl.textContent = Store.effectiveStreak();
  }

  function updateSoundUI() {
    const btn = $(`#soundToggle`);
    if (!btn) return;
    btn.setAttribute(`aria-pressed`, String(Store.data.sound));
    btn.title = Store.data.sound ? `Sound ausschalten` : `Sound einschalten`;
  }

  function setActiveNav(path) {
    $$(`#mainNav a`).forEach(function (a) { a.classList.toggle(`active`, a.getAttribute(`data-nav`) === path); });
  }

  function closeMenu() {
    const nav = $(`#mainNav`), btn = $(`#menuBtn`);
    if (nav) nav.classList.remove(`open`);
    if (btn) { btn.setAttribute(`aria-expanded`, `false`); btn.setAttribute(`aria-label`, `Menü öffnen`); }
  }

  /* ---------------- Konfetti ---------------- */

  let confettiRaf = null;

  function launchConfetti(duration) {
    const canvas = $(`#confetti`);
    if (!canvas) return;
    const ctx = canvas.getContext(`2d`);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + `px`;
    canvas.style.height = window.innerHeight + `px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const colors = [`#e0356b`, `#d4fa55`, `#ff5b3d`, `#11120b`, `#ffffff`, `#ffd84d`];
    const symbols = [`A`, `B`, `C`, `✓`, `!`, `?`, `En`];
    const particles = [];
    for (let i = 0; i < 130; i++) {
      particles.push({
        x: window.innerWidth / 2 + (Math.random() - 0.5) * 180,
        y: window.innerHeight * 0.32 + (Math.random() - 0.5) * 80,
        vx: (Math.random() - 0.5) * 13, vy: -Math.random() * 13 - 3,
        size: Math.random() * 7 + 3, color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3,
        shape: Math.random() > 0.78 ? `sym` : Math.random() > 0.5 ? `rect` : `circle`,
        sym: symbols[Math.floor(Math.random() * symbols.length)]
      });
    }
    const start = performance.now();
    const total = duration || 2400;
    if (confettiRaf) cancelAnimationFrame(confettiRaf);
    function frame(now) {
      const elapsed = now - start;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      particles.forEach(function (p) {
        p.vy += 0.32; p.vx *= 0.995; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        const life = Math.max(0, 1 - elapsed / total);
        ctx.save();
        ctx.globalAlpha = Math.min(1, life * 1.6);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.shape === `rect`) ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        else if (p.shape === `sym`) { ctx.font = `700 ` + (p.size * 2.2) + `px Space Grotesk, sans-serif`; ctx.fillText(p.sym, 0, 0); }
        else { ctx.beginPath(); ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2); ctx.fill(); }
        ctx.restore();
      });
      if (elapsed < total) confettiRaf = requestAnimationFrame(frame);
      else { ctx.clearRect(0, 0, window.innerWidth, window.innerHeight); confettiRaf = null; }
    }
    confettiRaf = requestAnimationFrame(frame);
  }

  /* ---------------- Sprachausgabe ---------------- */

  // Nur Stimmen, die direkt auf dem Gerät laufen (localService). Online-Stimmen wie
  // „Google UK English“ oder „Microsoft … Online“ schicken den Text an einen Server.
  function pickEnVoice() {
    if (!(`speechSynthesis` in window)) return null;
    const en = window.speechSynthesis.getVoices().filter(function (v) { return /^en(-|_)/i.test(v.lang) && v.localService; });
    if (!en.length) return null;
    const gb = en.filter(function (v) { return /^en(-|_)gb/i.test(v.lang); });
    const pool = gb.length ? gb : en;
    return pool.find(function (v) { return /hazel|george|susan|libby|sonia|daniel|kate|serena|zira|samantha/i.test(v.name); }) || pool[0];
  }
  // Stimmenliste früh anstoßen – Chrome lädt sie erst beim ersten Abruf
  if (`speechSynthesis` in window) { try { window.speechSynthesis.getVoices(); } catch (e) {} }
  const NO_LOCAL_VOICE = `Auf diesem Gerät ist keine englische Stimme installiert – Vorlesen geht hier nicht.`;

  let activeSpeech = false;

  function speakEn(text, rate) {
    if (!(`speechSynthesis` in window)) { toast(`🔇`, `Dein Browser hat keine Sprachausgabe.`); return false; }
    const v = pickEnVoice();
    if (!v) { toast(`🔇`, NO_LOCAL_VOICE); return false; }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text).replace(/\s+/g, ` `));
      u.lang = v.lang;
      u.rate = rate || 0.95;
      u.pitch = 1;
      u.voice = v;
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) {
      return false;
    }
  }

  function speakScript(lines, rate, onEnd) {
    if (!(`speechSynthesis` in window)) {
      toast(`🔇`, `Dein Browser hat keine Sprachausgabe. Nutze das Transkript.`);
      if (onEnd) onEnd();
      return false;
    }
    const v = pickEnVoice();
    if (!v) {
      toast(`🔇`, NO_LOCAL_VOICE + ` Nutze das Transkript.`);
      if (onEnd) onEnd();
      return false;
    }
    try {
      window.speechSynthesis.cancel();
      activeSpeech = true;
      lines.forEach(function (line, i) {
        const u = new SpeechSynthesisUtterance(line.text);
        u.lang = v.lang;
        u.rate = rate || 0.92;
        u.pitch = /^(Mia|Ben|Lily|Interviewer)/.test(line.who) ? (i % 2 ? 0.9 : 1.08) : 1;
        u.voice = v;
        if (i === lines.length - 1) {
          u.onend = function () { activeSpeech = false; if (onEnd) onEnd(); };
          u.onerror = function () { activeSpeech = false; if (onEnd) onEnd(); };
        }
        window.speechSynthesis.speak(u);
      });
      return true;
    } catch (e) {
      activeSpeech = false;
      if (onEnd) onEnd();
      return false;
    }
  }

  function stopSpeech() {
    activeSpeech = false;
    if (`speechSynthesis` in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
  }

  /* ---------------- Antworten prüfen ---------------- */

  function ensurePrepared(item) {
    if (item._prepared) return item;
    item._prepared = true;
    if (item.type === `mc`) {
      item.opts = item.options.map(function (html, i) { return { html: html, ok: i === item.a }; });
      item.opts = shuffle(item.opts);
    }
    if (item.type === `fill`) {
      item.accepted = Array.isArray(item.a) ? item.a : [item.a];
    }
    if (item.type === `order`) {
      item.pool = item.tokens.map(function (t, i) { return { id: i, text: t }; });
    }
    return item;
  }

  function checkFill(item, raw) {
    const v = norm(raw);
    if (!v) return false;
    return item.accepted.some(function (a) {
      return norm(a) === v || normLoose(a) === normLoose(raw);
    });
  }

  function correctAnswerHtml(item) {
    if (item.type === `mc`) {
      const ok = item.opts.find(function (o) { return o.ok; });
      return ok ? ok.html : ``;
    }
    if (item.type === `fill`) return escapeHtml(item.accepted.join(` / `));
    if (item.type === `order`) return escapeHtml(item.a.join(` `));
    return ``;
  }

  /* ---------------- Quiz-Engine ---------------- */

  const Quiz = {
    active: false,
    state: null,
    timer: null,

    stop: function () {
      this.active = false;
      if (this.timer) { clearInterval(this.timer); this.timer = null; }
    },

    start: function (config) {
      this.stop();
      const items = config.make().map(function (it) { return ensurePrepared(Object.assign({}, it)); });
      this.active = true;
      this.state = {
        config: config, items: items, idx: 0, correct: 0, results: [],
        answered: false, pending: null, xp: 0,
        startedAt: Date.now(), deadline: config.timeLimit ? Date.now() + config.timeLimit * 1000 : null
      };
      this.renderShell();
      this.paintQuestion();
      if (this.state.deadline) {
        const self = this;
        this.timer = setInterval(function () {
          if (!self.active) return;
          self.updateMeta();
          if (Date.now() >= self.state.deadline) {
            toast(`⏱`, `Die Zeit ist um – Abgabe!`);
            self.finish();
          }
        }, 1000);
      }
    },

    renderShell: function () {
      const s = this.state;
      const c = s.config;
      const t = c.topic ? TOPIC[c.topic] : null;
      const hint = c.exam
        ? `Wie in der Klassenarbeit: keine Tipps, keine Rückmeldung bis zur Abgabe. Lies jede Aufgabe genau – besonders die Signalwörter.`
        : t ? t.merke : `Erst die Zeitform und das Signalwort erkennen, dann antworten. Jede Lösung kommt mit einer kurzen Erklärung.`;
      $(`#app`).innerHTML =
        `<div class="container">` +
          `<div class="quiz-wrap` + (c.exam ? ` is-exam` : ``) + `">` +
            `<div class="quiz-bar">` +
              `<a class="qback" href="` + (c.backHref || `#/`) + `">← ` + (c.exam ? `Abbrechen` : `Verlassen`) + `</a>` +
              `<div class="qtitle">` + escapeHtml(c.title) + `</div>` +
              `<div class="qmeta" id="quizMeta"></div>` +
            `</div>` +
            `<div class="qprogress"><i id="quizProgress" style="width:0%"></i></div>` +
            `<div id="quizStage"></div>` +
            (c.exam ? `` : `<p class="kbd-hint">Tipp: Mit <kbd>1</kbd>–<kbd>4</kbd> wählen, mit <kbd>Enter</kbd> prüfen und weiter.</p>`) +
            `<div class="quiz-note"><span>` + (c.exam ? `Prüfung` : `Merke`) + `</span><p>` + hint + `</p></div>` +
          `</div>` +
        `</div>`;
    },

    updateMeta: function () {
      const s = this.state;
      const meta = $(`#quizMeta`), bar = $(`#quizProgress`);
      if (meta) {
        let html = `Aufgabe <b>` + (s.idx + 1) + `</b> / ` + s.items.length;
        if (!s.config.exam) {
          html += ` &nbsp;·&nbsp; <b>` + s.correct + `</b> richtig`;
          if (Store.data.combo >= 3) html += ` &nbsp;·&nbsp; Serie <b>` + Store.data.combo + `</b>`;
        }
        if (s.deadline) {
          const left = (s.deadline - Date.now()) / 1000;
          html += ` &nbsp;·&nbsp; <span class="q-timer` + (left < 60 ? ` low` : ``) + `">⏱ ` + mmss(left) + `</span>`;
        }
        meta.innerHTML = html;
      }
      if (bar) bar.style.width = (s.idx / s.items.length * 100) + `%`;
    },

    paintQuestion: function () {
      const s = this.state;
      const item = s.items[s.idx];
      const stage = $(`#quizStage`);
      if (!stage) return;
      s.answered = false;
      s.pending = null;
      this.updateMeta();
      const exam = !!s.config.exam;
      const t = TOPIC[item.topic];
      const long = stripTags(item.q).length > 90;

      let html = `<div class="question-card">`;
      html += `<div class="q-top"><span class="q-hint">` + (t ? t.short + ` · ` : ``) + escapeHtml(item.label || ``) + `</span>`;
      if (item.tip && !exam) html += `<button class="tip-btn" type="button" id="tipBtn"><span>?</span> Tipp</button>`;
      html += `</div>`;
      html += `<h2 class="q-text` + (long ? ` long` : ``) + `">` + item.q + `</h2>`;
      if (item.tip && !exam) html += `<div class="tip-box" id="tipBox" hidden><b>Tipp:</b> ` + item.tip + `</div>`;

      if (item.type === `mc`) {
        html += `<div class="options" role="group" aria-label="Antwortmöglichkeiten">`;
        item.opts.forEach(function (o, i) {
          html += `<button class="opt" type="button" data-i="` + i + `"><span class="key">` + (i + 1) + `</span><span class="opt-text">` + o.html + `</span></button>`;
        });
        html += `</div>`;
        if (exam) html += `<div class="exam-next"><button class="btn primary" type="button" id="nextBtn">Weiter <span class="arrow">→</span></button></div>`;
      } else if (item.type === `fill`) {
        html += `<form class="answer-form" id="answerForm" autocomplete="off">` +
          `<input class="answer-input" id="answerInput" type="text" placeholder="` + escapeHtml(item.ph || `Deine Antwort`) + `" aria-label="Deine Antwort" autocomplete="off" autocapitalize="off" spellcheck="false">` +
          `<button class="btn primary" type="submit">` + (exam ? `Speichern` : `Prüfen`) + `</button>` +
        `</form>`;
        html += `<div class="input-msg" id="inputMsg" aria-live="polite"></div>`;
        if (exam) html += `<div class="exam-next"><button class="btn primary" type="button" id="nextBtn">Weiter <span class="arrow">→</span></button></div>`;
      } else if (item.type === `order`) {
        html += `<div class="order-sentence" id="orderAnswer" aria-live="polite"></div>` +
          `<div class="order-pool" id="orderPool" aria-label="Wörter"></div>` +
          `<div class="order-actions">` +
            `<button class="btn ghost small" type="button" id="orderClear">Leeren</button>` +
            `<button class="btn primary" type="button" id="orderCheck">` + (exam ? `Speichern` : `Prüfen`) + `</button>` +
          `</div>` +
          `<div class="input-msg" id="inputMsg" aria-live="polite"></div>`;
        if (exam) html += `<div class="exam-next"><button class="btn primary" type="button" id="nextBtn">Weiter <span class="arrow">→</span></button></div>`;
      }
      html += `<div id="feedback"></div></div>`;
      stage.innerHTML = html;

      const tipBtn = $(`#tipBtn`);
      if (tipBtn) {
        tipBtn.addEventListener(`click`, function () {
          const box = $(`#tipBox`);
          if (!box || !box.hidden) return;
          box.hidden = false;
          tipBtn.disabled = true;
          SFX.play(`pop`);
        });
      }

      if (item.type === `mc`) this.bindMc(item);
      if (item.type === `fill`) this.bindFill(item);
      if (item.type === `order`) this.bindOrder(item);
    },

    bindMc: function (item) {
      const s = this.state;
      const self = this;
      $$(`.opt`, $(`#quizStage`)).forEach(function (btn) {
        btn.addEventListener(`click`, function () {
          if (s.answered) return;
          const i = Number(btn.getAttribute(`data-i`));
          if (s.config.exam) {
            s.pending = i;
            $$(`.opt`).forEach(function (b) { b.classList.remove(`chosen`); });
            btn.classList.add(`chosen`);
            sfxTap();
            return;
          }
          s.answered = true;
          const ok = item.opts[i].ok;
          $$(`.opt`).forEach(function (b, j) {
            b.disabled = true;
            if (item.opts[j].ok) b.classList.add(`correct`);
            else if (j === i) b.classList.add(`wrong`);
            else b.classList.add(`dim`);
          });
          self.commit(item, ok, i);
        });
      });
      const next = $(`#nextBtn`);
      if (next) next.addEventListener(`click`, this.nextClick.bind(this));
    },

    bindFill: function (item) {
      const s = this.state;
      const form = $(`#answerForm`), input = $(`#answerInput`);
      if (!form) return;
      form.addEventListener(`submit`, function (e) {
        e.preventDefault();
        if (s.answered) return;
        const val = input.value;
        if (!val.trim()) { $(`#inputMsg`).textContent = `Schreib zuerst deine Antwort.`; SFX.play(`tap`); return; }
        if (s.config.exam) {
          s.pending = val;
          input.classList.add(`is-ok`);
          input.disabled = true;
          $(`#inputMsg`).textContent = `Antwort gespeichert. Klicke auf Weiter.`;
          return;
        }
        s.answered = true;
        const ok = checkFill(item, val);
        input.disabled = true;
        input.classList.add(ok ? `is-ok` : `is-bad`);
        this.commit(item, ok, val);
      }.bind(this));
      const next = $(`#nextBtn`);
      if (next) next.addEventListener(`click`, this.nextClick.bind(this));
      if (!s.config.exam) input.focus();
    },

    bindOrder: function (item) {
      const s = this.state;
      const pool = item.pool.map(function (t) { return { id: t.id, text: t.text }; });
      const answer = [];
      const self = this;

      function paint() {
        const host = $(`#orderAnswer`), poolHost = $(`#orderPool`);
        if (!host || !poolHost) return;
        host.innerHTML = answer.length
          ? answer.map(function (t) { return `<button class="order-token" type="button" data-zone="answer" data-id="` + t.id + `">` + escapeHtml(t.text) + `</button>`; }).join(``)
          : `<span class="order-empty">Tippe unten auf die Wörter …</span>`;
        poolHost.innerHTML = pool.map(function (t) { return `<button class="order-token" type="button" data-zone="pool" data-id="` + t.id + `">` + escapeHtml(t.text) + `</button>`; }).join(``);
        $$(`.order-token`, host).forEach(function (b) {
          b.addEventListener(`click`, function () {
            if (s.answered) return;
            const id = Number(b.getAttribute(`data-id`));
            const idx = answer.findIndex(function (x) { return x.id === id; });
            if (idx !== -1) { const t = answer.splice(idx, 1)[0]; pool.push(t); paint(); SFX.play(`tap`); }
          });
        });
        $$(`.order-token`, poolHost).forEach(function (b) {
          b.addEventListener(`click`, function () {
            if (s.answered) return;
            const id = Number(b.getAttribute(`data-id`));
            const idx = pool.findIndex(function (x) { return x.id === id; });
            if (idx !== -1) { const t = pool.splice(idx, 1)[0]; answer.push(t); paint(); SFX.play(`click`); }
          });
        });
      }

      function evalOrder() { return answer.map(function (t) { return t.text; }).join(` `); }

      function submit() {
        if (s.answered) return;
        if (!answer.length) { $(`#inputMsg`).textContent = `Baue zuerst einen Satz.`; SFX.play(`tap`); return; }
        if (s.config.exam) {
          s.pending = evalOrder();
          $(`#inputMsg`).textContent = `Antwort gespeichert. Klicke auf Weiter.`;
          $(`#orderCheck`).disabled = true;
          return;
        }
        s.answered = true;
        const ok = norm(evalOrder()) === norm(item.a.join(` `));
        $(`#orderCheck`).disabled = true;
        self.commit(item, ok, evalOrder());
      }

      const clear = $(`#orderClear`), check = $(`#orderCheck`);
      if (clear) clear.addEventListener(`click`, function () {
        if (s.answered) return;
        while (answer.length) pool.push(answer.pop());
        paint(); SFX.play(`tap`);
      });
      if (check) check.addEventListener(`click`, submit);
      const next = $(`#nextBtn`);
      if (next) next.addEventListener(`click`, this.nextClick.bind(this));
      paint();
    },

    nextClick: function () {
      const s = this.state;
      if (!s) return;
      const item = s.items[s.idx];
      if (s.config.exam) {
        if (s.pending === null || s.pending === undefined) {
          toast(`✏️`, `Bitte beantworte zuerst die Aufgabe.`);
          return;
        }
        let ok = false;
        if (item.type === `mc`) ok = item.opts[s.pending].ok;
        else if (item.type === `fill`) ok = checkFill(item, s.pending);
        else if (item.type === `order`) ok = norm(s.pending) === norm(item.a.join(` `));
        this.commit(item, ok, s.pending);
      }
      this.next();
    },

    commit: function (item, ok, given) {
      const s = this.state;
      const gain = ok ? 10 : 0;
      if (item.vocabField) Store.answerVocab(item.vocabField, ok);
      else Store.answer(item.topic || `mix`, ok);
      if (gain) Store.addXp(gain);
      s.xp += gain;
      s.results.push({ item: item, ok: ok, given: given });
      if (ok) {
        s.correct++;
        SFX.play(`correct`);
      } else {
        SFX.play(`wrong`);
      }
      updateHeader();
      checkBadges();
      if (!s.config.exam) this.showFeedback(item, ok, given);
    },

    showFeedback: function (item, ok, given) {
      const s = this.state;
      const fb = $(`#feedback`);
      if (!fb) return;
      const correct = correctAnswerHtml(item);
      let givenHtml = ``;
      if (item.type === `mc`) {
        givenHtml = escapeHtml(stripTags(item.opts[given] ? item.opts[given].html : ``));
      } else {
        givenHtml = escapeHtml(String(given || ``));
      }
      fb.innerHTML =
        `<div class="feedback ` + (ok ? `` : `bad`) + `">` +
          `<div class="feedback-head"><span class="f-icon">` + (ok ? `✓` : `✕`) + `</span>` + (ok ? `Richtig!` : `Noch nicht ganz`) + `</div>` +
          (ok ? `` : `<p class="correct-answer">Richtig ist: <b>` + correct + `</b>` + (givenHtml ? ` &nbsp;·&nbsp; <span class="fb-note">Deine Antwort: ` + givenHtml + `</span>` : ``) + `</p>`) +
          `<p>` + (item.why || ``) + `</p>` +
          `<div class="feedback-foot"><span class="xp-gain">` + (ok ? `+10 XP` : `0 XP`) + `</span><button class="btn primary small" type="button" id="nextBtn">Weiter <span class="arrow">→</span></button></div>` +
        `</div>`;
      const next = $(`#nextBtn`);
      if (next) next.addEventListener(`click`, this.next.bind(this));
      this.updateMeta();
    },

    next: function () {
      const s = this.state;
      if (!s) return;
      s.idx++;
      if (s.idx >= s.items.length) this.finish();
      else this.paintQuestion();
    },

    finish: function () {
      const s = this.state;
      if (!this.active) return;
      this.active = false;
      if (this.timer) { clearInterval(this.timer); this.timer = null; }
      const total = s.items.length;
      const percent = total ? Math.round((s.correct / total) * 100) : 0;
      const exam = !!s.config.exam;
      const grade = gradeFor(percent);
      const d = Store.data;

      if (exam) {
        d.exams.push({ d: dayKey(), p: percent, g: grade, n: total, mode: s.config.mode || `Grammar` });
        d.exams = d.exams.slice(-20);
        if (d.bestGrade === null || grade < d.bestGrade) d.bestGrade = grade;
        Store.addXp(25);
        s.xp += 25;
      } else if (percent === 100 && total >= 4) {
        d.perfectRuns = (d.perfectRuns || 0) + 1;
      }
      Store.save();
      updateHeader();
      checkBadges();
      if (exam && grade === 1) launchConfetti(3000);
      else if (percent >= 80) launchConfetti(2000);

      const wrong = s.results.filter(function (r) { return !r.ok; });
      const reviewHtml = wrong.length
        ? `<div class="review"><h3>Das solltest du dir noch ansehen</h3>` + wrong.map(function (r) {
            const item = r.item;
            const t = TOPIC[item.topic];
            const given = item.type === `mc`
              ? escapeHtml(stripTags(item.opts[r.given] ? item.opts[r.given].html : ``))
              : escapeHtml(String(r.given || `–`));
            return `<div class="review-item bad"><div class="ri-top"><span class="ri-mark">✕</span><span class="ri-topic">` + escapeHtml(t ? t.short : (item.vocabField ? `Vocabulary` : `Mix`)) + `</span></div>` +
              `<div class="ri-q">` + item.q + `</div>` +
              `<div class="ri-a">Richtig: ` + correctAnswerHtml(item) + `</div>` +
              `<div class="ri-e">Deine Antwort: <span class="ri-given">` + given + `</span> · ` + (item.why || ``) + `</div></div>`;
          }).join(``) + `</div>`
        : `<div class="review"><h3>Alles richtig – stark!</h3><p class="muted" style="font-size:.85rem">Nichts zum Nacharbeiten. Versuch es beim nächsten Mal mit einer schwereren Runde oder einer Probe-Klausur.</p></div>`;

      $(`#app`).innerHTML =
        `<div class="container">` +
          `<div class="result-card">` +
            `<div class="result-score">` +
              (exam ? `<span class="grade-badge g` + grade + `"><span>Note</span><b>` + grade + `</b><em>` + GRADE_WORD[grade] + `</em></span>` : ``) +
              `<b>` + percent + `%</b><span>` + s.correct + ` von ` + total + ` richtig</span>` +
            `</div>` +
            `<h2>` + (exam ? `Klausur abgegeben` : percent === 100 ? `Perfekte Runde!` : percent >= 70 ? `Gut gemacht!` : `Weiter dranbleiben!`) + `</h2>` +
            `<p class="result-sub">` + (exam ? `Note ` + grade + ` (` + GRADE_WORD[grade] + `). ` + (percent >= 75 ? `Das sitzt.` : `Schau dir die Fehler unten an – genau daraus lernst du.`) : `Du hast ` + s.xp + ` XP in dieser Runde gesammelt.`) + `</p>` +
            `<div class="result-stats">` +
              `<div class="result-stat"><b>` + s.correct + `</b><span>richtig</span></div>` +
              `<div class="result-stat"><b>` + wrong.length + `</b><span>Fehler</span></div>` +
              `<div class="result-stat"><b>+` + s.xp + `</b><span>XP</span></div>` +
            `</div>` +
            `<div class="result-actions">` +
              `<button class="btn primary" type="button" id="retryBtn">Nochmal <span class="arrow">→</span></button>` +
              `<a class="btn ghost" href="` + (s.config.backHref || `#/grammar`) + `">Zurück</a>` +
              `<a class="btn ghost" href="#/fortschritt">Fortschritt</a>` +
            `</div>` +
            reviewHtml +
          `</div>` +
        `</div>`;

      document.title = (exam ? `Klausur-Ergebnis` : `Runde geschafft`) + ` – EnglischLab`;
      const retry = $(`#retryBtn`);
      if (retry) retry.addEventListener(`click`, function () {
        Quiz.start(Object.assign({}, s.config, { make: s.config.make }));
      });
    }
  };

  function sfxTap() { SFX.play(`tap`); }

  function gradeFor(p) {
    if (p >= 87.5) return 1;
    if (p >= 75) return 2;
    if (p >= 62.5) return 3;
    if (p >= 50) return 4;
    if (p >= 25) return 5;
    return 6;
  }
  const GRADE_WORD = { 1: `sehr gut`, 2: `gut`, 3: `befriedigend`, 4: `ausreichend`, 5: `mangelhaft`, 6: `ungenügend` };

    /* ---------------- Konfigurationen ---------------- */

  function practiceConfig(topicId, setId) {
    const t = TOPIC[topicId];
    if (!t) return null;
    if (setId === `mix`) {
      return {
        title: t.short + `-Mix`, topic: topicId, backHref: `#/grammar/` + topicId,
        make: function () { return shuffle(t.allItems).slice(0, 12); }
      };
    }
    const set = t.sets.find(function (x) { return x.id === setId; });
    if (!set) return null;
    return {
      title: set.title, topic: topicId, backHref: `#/grammar/` + topicId,
      make: function () { return shuffle(set.items); }
    };
  }

  function dailyConfig() {
    const pool = [];
    TOPICS.forEach(function (t) { pool.push.apply(pool, t.allItems); });
    return {
      title: `Tages-Challenge`, topic: `mix`, backHref: `#/`,
      make: function () { return shuffle(pool).slice(0, 8); }
    };
  }

  function buildVocabQuestions(fieldId, count) {
    const f = VFIELD[fieldId];
    if (!f) return [];
    const picked = shuffle(f.words).slice(0, count);
    return picked.map(function (w, i) {
      const enToDe = i % 2 === 0;
      const correct = enToDe ? w.de : w.en;
      const pool = f.words.filter(function (x) { return x !== w; }).map(function (x) { return enToDe ? x.de : x.en; });
      const opts = shuffle([correct].concat(shuffle(pool).slice(0, 3)));
      return {
        type: `mc`,
        label: f.title + ` · ` + (enToDe ? `EN → DE` : `DE → EN`),
        q: enToDe ? `Was heißt „` + escapeHtml(w.en) + `“?` : `Wie sagt man „` + escapeHtml(w.de) + `“ auf Englisch?`,
        options: opts.map(escapeHtml),
        a: opts.indexOf(correct),
        why: w.en + ` – ` + w.de + `. Beispiel: ` + w.ex,
        vocabField: fieldId,
        topic: `vocab`
      };
    });
  }

  function vocabTestConfig(fieldId) {
    const f = VFIELD[fieldId];
    if (!f) return null;
    return {
      title: f.title + `-Test`, topic: `vocab`, backHref: `#/vocab`,
      make: function () { return buildVocabQuestions(fieldId, 10); }
    };
  }

  /* ---------------- Gemeinsame Bausteine ---------------- */

  function progressOf(id) {
    const t = Store.data.topics[id] || { c: 0, t: 0 };
    return pct(t.c, t.t);
  }

  function pageHead(eyebrow, h1, lead, back) {
    const labels = {
      "#/": `Start`, "#/grammar": `Alle Grammar-Themen`, "#/vocab": `Vocabulary`,
      "#/skills": `Skills`, "#/reading": `Reading`, "#/listening": `Listening`,
      "#/writing": `Writing`, "#/exam": `Klausur-Trainer`
    };
    return `<div class="page-head">` +
      (back ? `<a class="back" href="` + back + `">← ` + (labels[back] || `Zurück`) + `</a>` : ``) +
      `<span class="eyebrow">` + eyebrow + `</span><h1>` + h1 + `</h1><p>` + lead + `</p></div>`;
  }

  function topicCard(t) {
    const p = progressOf(t.id);
    return `<a class="topic-card" href="#/grammar/` + t.id + `">` +
      `<span class="topic-icon tone-` + t.tone + `"><b>` + t.no + `</b></span>` +
      `<div class="topic-body"><h3>` + t.title + `</h3><p>` + t.desc + `</p></div>` +
      `<div class="topic-meta"><div class="topic-progress"><div class="bar"><i style="width:` + p + `%"></i></div></div><span>` + p + `%</span></div>` +
      `<span class="card-arrow">→</span></a>`;
  }

  function setCard(href, title, sub, meta, tag) {
    return `<a class="set-card" href="` + href + `">` +
      `<div class="set-top"><span class="set-label">` + tag + `</span><span class="set-count">` + meta + `</span></div>` +
      `<h3>` + title + `</h3><p>` + sub + `</p>` +
      `<span class="set-go">Loslegen <span>→</span></span></a>`;
  }

  function topicLink(topicId) {
    if (!topicId || !TOPIC[topicId]) return ``;
    return `<a class="link" href="#/grammar/` + topicId + `">Zur Erklärung →</a>`;
  }

  function wordOfDay() {
    if (!ALL_WORDS.length) return null;
    const d = new Date();
    const idx = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000) % ALL_WORDS.length;
    return ALL_WORDS[idx];
  }

  /* ---------------- Home ---------------- */

  function viewHome() {
    const d = Store.data;
    const lvl = Store.level();
    const streak = Store.effectiveStreak();
    const wod = wordOfDay();
    const readDone = EN.reading.filter(function (x) { return d.reading.indexOf(x.id) !== -1; }).length;
    const listenDone = EN.listening.filter(function (x) { return d.listening.indexOf(x.id) !== -1; }).length;
    const known = d.known.length;

    return `<div class="container">` +
      `<section class="hero en-hero">` +
        `<div class="hero-copy">` +
          `<span class="badge"><span class="dot"></span> Klasse 9 · Gymnasium · kostenlos</span>` +
          `<h1>English,<br><span class="grad">das sitzt.</span></h1>` +
          `<p class="lead">Dein Training für die <b>9. Klasse</b>: Grammatik von Tenses bis Reported Speech, Vokabeln, Reading, Listening und Writing – mit <b>Sofort-Feedback</b>, klaren Erklärungen und einem Language Coach, der komplett lokal läuft.</p>` +
          `<div class="hero-actions">` +
            `<a class="btn primary" href="#/grammar">Jetzt üben <span class="arrow">→</span></a>` +
            `<a class="btn ghost" href="#/coach">Language Coach</a>` +
          `</div>` +
          `<div class="hero-stats">` +
            `<div><b>` + lvl.level + `</b><span>Level</span></div>` +
            `<div><b>` + d.xp + `</b><span>XP gesammelt</span></div>` +
            `<div><b>` + streak + `</b><span>` + (streak === 1 ? `Tag in Folge` : `Tage in Folge`) + `</span></div>` +
          `</div>` +
          `<div class="en-quote"><b>„The limits of my language mean the limits of my world.“</b><small>Ludwig Wittgenstein · übersetzt aus dem Deutschen</small></div>` +
        `</div>` +
        `<div class="hero-visual">` +
          `<div class="demo-card" id="demoQuiz">` +
            `<div class="demo-top"><span class="chip">Quick check</span><span class="dots"><i></i><i></i><i></i></span></div>` +
            `<div class="demo-q">Which sentence is correct?</div>` +
            `<div class="demo-hint">Signalwort: <b>yesterday</b>.</div>` +
            `<div class="demo-options">` +
              `<button class="demo-opt" type="button" data-answer="a">I have seen him yesterday. <span class="key">1</span></button>` +
              `<button class="demo-opt" type="button" data-answer="b">I saw him yesterday. <span class="key">2</span></button>` +
            `</div>` +
            `<div id="demoFeedback" class="demo-feedback" hidden></div>` +
          `</div>` +
          `<div class="float-chip c1">+10 XP</div>` +
          `<div class="float-chip c2"><span class="dot-coral"></span> Serie ` + streak + `</div>` +
          `<div class="float-chip c3">Grammar ✓</div>` +
        `</div>` +
      `</section>` +

      `<div class="marquee" aria-hidden="true"><div class="marquee-track">` +
        [0, 1].map(function () {
          return `<span>Present Perfect</span><i></i><span>Passive</span><i></i><span>Reported Speech</span><i></i><span>If-Clauses</span><i></i><span>Relative Clauses</span><i></i><span>Gerund</span><i></i><span>Modals</span><i></i><span>Word Order</span><i></i>`;
        }).join(``) +
      `</div></div>` +

      `<section class="section">` +
        `<div class="section-head"><div><span class="eyebrow">01 · Grammar</span><h2>Deine Themen für Klasse 9</h2>` +
        `<p>Acht Grammatikthemen, jedes mit Regeln, typischen Fehlern und drei Trainings-Sets. Jede Aufgabe kommt mit Erklärung.</p></div>` +
        `<a class="link" href="#/grammar">Alle Themen →</a></div>` +
        `<div class="topic-grid">` +
          `<a class="topic-card ki wide" href="#/coach">` +
            `<span class="topic-icon tone-lime"><b>C</b></span>` +
            `<div class="topic-body"><h3>Language Coach – prüft deine Sätze</h3>` +
            `<p>Tipp einen englischen Satz ein und bekomm typische Fehler markiert: Zeitformen, since/for, if-Sätze, Kollokationen. Dazu gibt es eine Mini-Wissensbasis für Grammatikfragen.</p></div>` +
            `<div class="topic-meta"><span>Ideal für Hausaufgaben und Texte</span><span>` + d.coach + ` Checks</span></div>` +
            `<span class="card-arrow">↗</span>` +
          `</a>` +
          `<a class="topic-card challenge" href="#/daily">` +
            `<span class="topic-icon tone-ink"><b>TC</b></span>` +
            `<div class="topic-body"><h3>Tages-Challenge</h3><p>8 gemischte Aufgaben aus allen Themen. Einmal durch – fertig für heute.</p></div>` +
            `<div class="topic-meta"><span>+10 XP pro richtiger Antwort</span><span class="card-arrow">→</span></div>` +
          `</a>` +
          `<a class="topic-card" href="#/exam">` +
            `<span class="topic-icon tone-coral"><b>KA</b></span>` +
            `<div class="topic-body"><h3>Probe-Klausur</h3><p>Themen wählen, Zeit einstellen, abgeben – und eine Note mit Fehleranalyse bekommen.</p></div>` +
            `<div class="topic-meta"><span>` + (d.bestGrade ? `Beste Note: ` + d.bestGrade : `Noch keine Klausur geschrieben`) + `</span><span class="card-arrow">→</span></div>` +
          `</a>` +
          TOPICS.map(topicCard).join(``) +
        `</div>` +
        `<div class="features">` +
          `<div class="feature"><span>01</span><div><b>Erklärung zu jeder Lösung</b><small>Nicht nur „falsch“, sondern warum – auf Deutsch, mit englischem Beispiel.</small></div></div>` +
          `<div class="feature"><span>02</span><div><b>Alle Skills trainieren</b><small>Reading, Listening, Writing und Vokabeln in einem Lab.</small></div></div>` +
          `<div class="feature"><span>03</span><div><b>Language Coach</b><small>Lokaler Grammatik-Checker ohne API, ohne Konto.</small></div></div>` +
          `<div class="feature"><span>04</span><div><b>Für immer 0 €</b><small>Keine Anmeldung, keine Werbung, kein Tracking.</small></div></div>` +
        `</div>` +
      `</section>` +

      `<section class="section">` +
        `<div class="section-head"><div><span class="eyebrow">02 · Skills</span><h2>Reading, Listening &amp; Writing</h2>` +
        `<p>Grammatik ist die Basis – diese Aufgaben zeigen, ob du sie auch anwenden kannst.</p></div>` +
        `<a class="link" href="#/skills">Skills öffnen →</a></div>` +
        `<div class="en-skills">` +
          `<a class="en-skill tone-lime" href="#/reading">` +
            `<span class="sk-icon">R</span><b>Reading</b>` +
            `<p>Vier Texte zu Environment, Media, Literature und Globalisation – mit Glossary und Verständnisfragen.</p>` +
            `<span class="sk-foot"><span>` + readDone + ` / ` + EN.reading.length + ` bearbeitet</span><span class="sk-arrow">→</span></span></a>` +
          `<a class="en-skill" href="#/listening">` +
            `<span class="sk-icon">L</span><b>Listening</b>` +
            `<p>Drei Hörtexte mit Browser-Stimme: Dialog, Monolog und Interview. Transkript gibt es auf Wunsch.</p>` +
            `<span class="sk-foot"><span>` + listenDone + ` / ` + EN.listening.length + ` bearbeitet</span><span class="sk-arrow">→</span></span></a>` +
          `<a class="en-skill tone-coral" href="#/writing">` +
            `<span class="sk-icon">W</span><b>Writing</b>` +
            `<p>Email, Opinion, Summary, Mediation und Report – mit Aufbau, Phrasen, Mustertext und Text-Check.</p>` +
            `<span class="sk-foot"><span>` + EN.writing.length + ` Guides</span><span class=\"sk-arrow\">→</span></span></a>` +
        `</div>` +
      `</section>` +

      `<section class="section">` +
        `<div class="section-head"><div><span class="eyebrow">03 · Vocabulary</span><h2>Wortschatz, der in Klausuren hilft</h2>` +
        `<p>Sechs Wortfelder mit ` + ALL_WORDS.length + ` Vokabeln. Lerne mit Karteikarten oder teste dich mit Multiple Choice.</p></div>` +
        `<a class="link" href="#/vocab">Vokabeltrainer →</a></div>` +
        `<div class="en-skills">` +
          (wod ? `<a class="word-card" href="#/vocab/` + wod.field + `/learn">` +
            `<span class="wc-label">Wort des Tages</span>` +
            `<b>` + escapeHtml(wod.word.en) + `</b>` +
            `<span>` + escapeHtml(wod.word.de) + ` · ` + escapeHtml(wod.word.ex) + `</span></a>` : ``) +
          `<a class="en-skill tone-ink" href="#/vocab">` +
            `<span class="sk-icon">V</span><b>Vokabeltrainer</b>` +
            `<p>Karteikarten mit Aussprache und Beispielsatz. Gewusste Vokabeln landen in deinem persönlichen Fortschritt.</p>` +
            `<span class="sk-foot"><span>` + known + ` Vokabeln gewusst</span><span class=\"sk-arrow\">→</span></span></a>` +
          `<a class="en-skill" href="#/vocab/media/test">` +
            `<span class="sk-icon">T</span><b>Schnelltest</b>` +
            `<p>Zehn gemischte Vokabelfragen aus einem Wortfeld – ideal für fünf Minuten zwischendurch.</p>` +
            `<span class="sk-foot"><span>EN ↔ DE</span><span class="sk-arrow">→</span></span></a>` +
        `</div>` +
      `</section>` +
    `</div>`;
  }

  function initDemo() {
    const host = $(`#demoQuiz`);
    if (!host) return;
    $$(`.demo-opt`, host).forEach(function (btn) {
      btn.addEventListener(`click`, function () {
        if (host.dataset.done) return;
        host.dataset.done = `1`;
        const ok = btn.getAttribute(`data-answer`) === `b`;
        $$(`.demo-opt`, host).forEach(function (b) {
          b.disabled = true;
          if (b.getAttribute(`data-answer`) === `b`) b.classList.add(`correct`);
          else if (b === btn) b.classList.add(`wrong`);
        });
        const fb = $(`#demoFeedback`);
        fb.hidden = false;
        fb.className = `demo-feedback ` + (ok ? `ok` : `bad`);
        fb.innerHTML = ok
          ? `Richtig! „Yesterday“ ist ein klarer Vergangenheitszeitpunkt – also simple past. <a class="link" href="#/grammar/tenses">Mehr zu Tenses →</a>`
          : `Fast! „Yesterday“ verlangt simple past: <b>I saw him yesterday.</b> <a class="link" href="#/grammar/tenses">Zur Erklärung →</a>`;
        SFX.play(ok ? `correct` : `wrong`);
        if (ok) { Store.addXp(5); updateHeader(); }
      });
    });
  }

  /* ---------------- Grammar ---------------- */

  function viewGrammar() {
    const rows = TOPICS.map(function (t) {
      const p = progressOf(t.id);
      const st = Store.data.topics[t.id] || { c: 0, t: 0 };
      return `<article class="theme-row">` +
        `<a class="tr-main" href="#/grammar/` + t.id + `">` +
          `<span class="topic-icon tone-` + t.tone + `"><b>` + t.no + `</b></span>` +
          `<span class="tr-txt"><span class="tr-kicker">` + t.kicker + `</span><b>` + t.title + `</b><small>` + t.desc + `</small></span>` +
          `<span class="tr-prog"><span class="bar"><i style="width:` + p + `%"></i></span><small>` + st.c + ` / ` + st.t + ` richtig</small></span>` +
        `</a>` +
        `<div class="tr-sets">` +
          t.sets.map(function (s) { return `<a class="set-chip" href="#/practice/` + t.id + `/` + s.id + `">` + s.title + `</a>`; }).join(``) +
          `<a class="set-chip mix" href="#/practice/` + t.id + `/mix">Mix →</a>` +
        `</div>` +
      `</article>`;
    }).join(``);

    return `<div class="container page">` +
      pageHead(`Lehrplan · Klasse 9`, `Deine <span class="grad">Grammar-Themen</span>`,
        `Wähle ein Thema für Regeln, Beispiele und typische Fehler – oder spring über die Chips direkt in ein Trainings-Set. Die Inhalte orientieren sich an den Lehrplänen der 9. Klasse am Gymnasium: Tenses, Passive, Reported Speech, Conditionals, Relative Clauses, Gerund, Modals und Word Order.`) +
      `<div class="theme-list">` + rows + `</div>` +
      `<div class="trick-card" style="margin-top:28px"><span class="trick-icon">i</span><div><h3>Welches Thema kommt dran?</h3>` +
      `<p>Die Reihenfolge unterscheidet sich je nach Bundesland und Schulbuch. Schau im Inhaltsverzeichnis deines Englischbuchs nach – und übe dann genau diese Themen in der <a class="link" href="#/exam">Probe-Klausur</a>.</p></div></div>` +
    `</div>`;
  }

  function initGrammar() { /* statische Seite */ }

  function viewTopic(t) {
    const idx = TOPICS.indexOf(t);
    const prev = TOPICS[idx - 1], next = TOPICS[idx + 1];
    return `<div class="container page">` +
      pageHead(t.no + ` · ` + t.kicker, t.h1, t.lead, `#/grammar`) +
      `<h2 class="sr-only">Regeln und Beispiele</h2>` +
      `<div class="rule-grid">` + t.rules.map(function (r, i) {
        return `<div class="rule-card"><span class="rule-tag` + (i === 0 ? ` cyan` : ``) + `">` + r.tag + `</span><h3>` + r.title + `</h3><p>` + r.text + `</p><div class="mini">` + r.mini + `</div></div>`;
      }).join(``) + `</div>` +
      `<div class="trick-card"><span class="trick-icon">` + t.trick.icon + `</span><div><h3>` + t.trick.title + `</h3><p>` + t.trick.text + `</p></div></div>` +

      `<div class="section-head" style="margin:30px 0 18px"><div><span class="eyebrow">Üben</span><h2>Deine Trainings-Sets</h2><p>` + t.sets.length + ` Sets plus ein Mix – jede Runde wird neu gemischt.</p></div></div>` +
      `<div class="set-grid">` +
        t.sets.map(function (s) { return setCard(`#/practice/` + t.id + `/` + s.id, s.title, s.sub, s.items.length + ` Aufgaben`, `Übung`); }).join(``) +
        setCard(`#/practice/` + t.id + `/mix`, t.short + `-Mix`, `Alles gemischt – wie in der Klausur.`, `12 Aufgaben`, `Mix`) +
      `</div>` +

      `<div class="section-head" style="margin-top:40px;margin-bottom:18px"><div><span class="eyebrow">Achtung</span><h2>Typische Fehler</h2><p>Diese drei Fehler kosten in Klassenarbeiten die meisten Punkte.</p></div></div>` +
      `<div class="mistake-grid">` + t.mistakes.map(function (f) {
        return `<div class="mistake"><div class="mk-row bad"><span>✕</span><b>` + f.bad + `</b></div><div class="mk-row good"><span>✓</span><b>` + f.good + `</b></div><p>` + f.why + `</p></div>`;
      }).join(``) + `</div>` +

      `<nav class="topic-nav" aria-label="Weitere Themen">` +
        (prev ? `<a class="tn prev" href="#/grammar/` + prev.id + `"><small>← Vorheriges Thema</small><b>` + prev.title + `</b></a>` : `<span></span>`) +
        (next ? `<a class="tn next" href="#/grammar/` + next.id + `"><small>Nächstes Thema →</small><b>` + next.title + `</b></a>` : `<a class="tn next" href="#/exam"><small>Bereit? →</small><b>Probe-Klausur</b></a>`) +
      `</nav>` +
    `</div>`;
  }

  function initTopic() { /* statische Seite */ }

  /* ---------------- Vocabulary ---------------- */

  function viewVocab() {
    const cards = VOCAB.map(function (f) {
      const st = Store.data.vocab[f.id] || { c: 0, t: 0 };
      const known = Store.knownInField(f.id);
      const p = pct(known, f.words.length);
      return `<article class="vocab-card tone-` + f.tone + `">` +
        `<div class="vc-top"><span class="vc-icon">` + f.words.length + `</span><b>` + f.title + `</b></div>` +
        `<p>` + f.desc + `</p>` +
        `<div class="vc-bar"><i style="width:` + p + `%"></i></div>` +
        `<div class="vc-foot"><span>` + known + ` / ` + f.words.length + ` gewusst` + (st.t ? ` · ` + pct(st.c, st.t) + `% im Test` : ``) + `</span>` +
          `<span class="vc-actions"><a href="#/vocab/` + f.id + `/learn">Lernen</a><a class="solid" href="#/vocab/` + f.id + `/test">Test</a></span>` +
        `</div></article>`;
    }).join(``);

    return `<div class="container page">` +
      pageHead(`Vocabulary · Klasse 9`, `Dein <span class="grad">Vokabeltrainer</span>`,
        `Sechs Wortfelder, die in der 9. Klasse immer wieder auftauchen: Environment, Media, Society, Globalisation, School &amp; Work und Literature. Lerne mit Karteikarten oder teste dich mit zehn Fragen. Alles wird lokal gespeichert.`) +
      `<div class="vocab-grid">` + cards + `</div>` +
      `<div class="trick-card" style="margin-top:28px"><span class="trick-icon">↔</span><div><h3>So lernst du nachhaltig</h3>` +
      `<p>Erst die Karteikarten (EN → DE), dann der Test (EN ↔ DE). Markiere nur Vokabeln als „gewusst“, die du wirklich aktiv übersetzen kannst. Wiederhole schwierige Wörter nach zwei Tagen noch einmal – nicht direkt hintereinander.</p></div></div>` +
    `</div>`;
  }

  function initVocabOverview() { /* statische Seite */ }

  function viewFlashcards(f) {
    return `<div class="container page">` +
      pageHead(`Vocabulary · ` + f.kicker, f.title + ` – <span class=\"grad\">Karteikarten</span>`, f.desc + ` Klicke auf die Karte, um die Bedeutung zu sehen. Mit „Gewusst“ speicherst du die Vokabel in deinem Fortschritt.`, `#/vocab`) +
      `<div class="flash-shell" id="flashHost"></div>` +
    `</div>`;
  }

  function initFlashcards(f) {
    const host = $(`#flashHost`);
    if (!host) return;
    const words = shuffle(f.words);
    let i = 0;
    let flipped = false;

    function summary() {
      const known = Store.knownInField(f.id);
      host.innerHTML =
        `<div class="result-card">` +
          `<div class="result-score"><b>` + known + `</b><span>von ` + f.words.length + ` Vokabeln gewusst</span></div>` +
          `<h2>Runde geschafft</h2>` +
          `<p class="result-sub">` + (known === f.words.length ? `Alle Vokabeln dieses Wortfelds sitzen. Teste dich jetzt!` : `Wiederhole die Karten morgen noch einmal – dann bleiben sie hängen.`) + `</p>` +
          `<div class="result-stats">` +
            `<div class="result-stat"><b>` + known + `</b><span>gewusst</span></div>` +
            `<div class="result-stat"><b>` + (f.words.length - known) + `</b><span>offen</span></div>` +
            `<div class="result-stat"><b>` + f.words.length + `</b><span>gesamt</span></div>` +
          `</div>` +
          `<div class="result-actions">` +
            `<button class="btn primary" type="button" id="flashRestart">Nochmal <span class="arrow">→</span></button>` +
            `<a class="btn ghost" href="#/vocab/` + f.id + `/test">Test starten</a>` +
            `<a class="btn ghost" href="#/vocab">Alle Wortfelder</a>` +
          `</div>` +
        `</div>`;
      const r = $(`#flashRestart`);
      if (r) r.addEventListener(`click`, function () { i = 0; flipped = false; paint(); });
    }

    function paint() {
      if (i >= words.length) { summary(); return; }
      const w = words[i];
      const known = Store.isKnown(f.id, w.en);
      const knownCount = Store.knownInField(f.id);
      host.innerHTML =
        `<div class="flash-progress"><span>` + escapeHtml(f.title) + `</span><span>` + (i + 1) + ` / ` + words.length + `</span></div>` +
        `<div class="flash-track"><i style="width:` + Math.round(i / words.length * 100) + `%"></i></div>` +
        `<div class="flashcard` + (flipped ? ` flipped` : ``) + `" id="flashCard" role="button" tabindex="0" aria-label="Karte umdrehen">` +
          `<div class="flash-inner">` +
            `<div class="flash-face front">` +
              `<span class="flash-kicker">English</span>` +
              `<div class="flash-word">` + escapeHtml(w.en) + `</div>` +
              `<span class="flash-hint">Klicken zum Umdrehen</span>` +
              `<button class="flash-audio" type="button" data-say="` + escapeHtml(w.en) + `">🔊 Aussprache</button>` +
            `</div>` +
            `<div class="flash-face back">` +
              `<span class="flash-kicker">Deutsch</span>` +
              `<div class="flash-word de">` + escapeHtml(w.de) + `</div>` +
              `<p class="flash-ex">` + escapeHtml(w.ex) + `</p>` +
              `<span class="flash-hint">Klicken zum Umdrehen</span>` +
            `</div>` +
          `</div>` +
        `</div>` +
        `<div class="flash-actions">` +
          `<button class="btn ghost" type="button" id="flashAgain">Nochmal</button>` +
          `<button class="btn primary" type="button" id="flashKnown">Gewusst ✓</button>` +
        `</div>` +
        `<div class="flash-count">` + (known ? `Diese Vokabel kennst du schon.` : `Gewusst in diesem Wortfeld: ` + knownCount + ` / ` + f.words.length) + `</div>`;

      const card = $(`#flashCard`);
      function flip() { flipped = !flipped; card.classList.toggle(`flipped`, flipped); SFX.play(`click`); }
      if (card) {
        card.addEventListener(`click`, function (e) {
          if (e.target.closest(`.flash-audio`)) return;
          flip();
        });
        card.addEventListener(`keydown`, function (e) {
          if (e.key === `Enter` || e.key === ` `) { e.preventDefault(); flip(); }
        });
      }
      const audio = $(`.flash-audio`, host);
      if (audio) audio.addEventListener(`click`, function (e) {
        e.stopPropagation();
        speakEn(w.en, 0.9);
      });
      const again = $(`#flashAgain`);
      if (again) again.addEventListener(`click`, function () { i++; flipped = false; SFX.play(`tap`); paint(); });
      const know = $(`#flashKnown`);
      if (know) know.addEventListener(`click`, function () {
        if (Store.markKnown(f.id, w.en)) {
          Store.addXp(5);
          updateHeader();
          checkBadges();
          toast(`✓`, `Vokabel gespeichert: ` + w.en);
        }
        i++; flipped = false; SFX.play(`correct`); paint();
      });
    }

    paint();
  }

  /* ---------------- Skills ---------------- */

  function viewSkills() {
    const d = Store.data;
    const readDone = EN.reading.filter(function (x) { return d.reading.indexOf(x.id) !== -1; }).length;
    const listenDone = EN.listening.filter(function (x) { return d.listening.indexOf(x.id) !== -1; }).length;
    const writingDone = EN.writing.filter(function (x) { return d.writing.indexOf(x.id) !== -1; }).length;
    return `<div class="container page">` +
      pageHead(`Skills · Klasse 9`, `Reading, Listening &amp; <span class="grad">Writing</span>`,
        `In Klausuren reicht Grammatik nicht. Hier trainierst du die drei Kompetenzen, die in der 9. Klasse zählen – mit Texten auf B1-Niveau, Hörverstehen und Schreibaufgaben mit Checkliste.`) +
      `<div class="skill-grid">` +
        `<a class="skill-card tone-lime" href="#/reading"><span class="sc-icon">R</span><h3>Reading</h3><p>Vier Texte mit Glossary und Verständnisfragen. Erst lesen, dann quizzen.</p><span class="sc-foot"><span>` + readDone + ` / ` + EN.reading.length + ` bearbeitet</span><span>→</span></span></a>` +
        `<a class="skill-card tone-coral" href="#/listening"><span class="sc-icon">L</span><h3>Listening</h3><p>Drei Hörtexte mit Browser-Stimme, Geschwindigkeitsregler und Transkript.</p><span class="sc-foot"><span>` + listenDone + ` / ` + EN.listening.length + ` bearbeitet</span><span>→</span></span></a>` +
        `<a class="skill-card" href="#/writing"><span class="sc-icon">W</span><h3>Writing</h3><p>Email, Opinion, Summary, Mediation und Report – mit Mustertext und Text-Check.</p><span class="sc-foot"><span>` + writingDone + ` / ` + EN.writing.length + ` geprüft</span><span>→</span></span></a>` +
      `</div>` +
      `<div class="trick-card" style="margin-top:28px"><span class="trick-icon">✓</span><div><h3>Die Klausur-Reihenfolge</h3>` +
      `<p>Lies zuerst die Aufgaben, dann den Text. Markiere Schlüsselwörter und beantworte in eigenen Worten. Bei Listening: erst hören, dann während des zweiten Hörens Notizen machen. Bei Writing: fünf Minuten planen, dann schreiben, dann fünf Minuten prüfen.</p></div></div>` +
      `<div class="section-head" style="margin-top:36px;margin-bottom:16px"><div><span class="eyebrow">Bonus</span><h2>Noch mehr Übung</h2></div></div>` +
      `<div class="set-grid">` +
        setCard(`#/vocab`, `Vokabeltrainer`, `Sechs Wortfelder mit Karteikarten und Tests.`, ALL_WORDS.length + ` Wörter`, `Vocabulary`) +
        setCard(`#/coach`, `Language Coach`, `Sätze prüfen und Grammatikfragen stellen.`, `lokal`, `Coach`) +
        setCard(`#/exam`, `Probe-Klausur`, `Grammar und Vocabulary gemischt, mit Note.`, `10–20 Aufgaben`, `Test`) +
      `</div>` +
    `</div>`;
  }

  function initSkills() { /* statische Seite */ }

  /* ---------------- Reading ---------------- */

  function viewReading() {
    const cards = EN.reading.map(function (t) {
      const done = Store.data.reading.indexOf(t.id) !== -1;
      return `<a class="reading-tile" href="#/reading/` + t.id + `">` +
        `<div class="rt-top"><span class="rt-kicker">` + t.kicker + `</span><span class="rt-pill">` + t.level + ` · ` + t.minutes + `</span></div>` +
        `<h3>` + t.title + `</h3><p>` + t.intro + `</p>` +
        `<div class="rt-foot"><span` + (done ? ` class="done"` : ``) + `>` + (done ? `✓ bearbeitet` : t.questions.length + ` Fragen`) + `</span><span>→</span></div>` +
      `</a>`;
    }).join(``);
    return `<div class="container page">` +
      pageHead(`Skills · Reading`, `Reading – <span class="grad">Texte verstehen</span>`,
        `Vier Texte auf B1-Niveau aus den Themenfeldern der 9. Klasse. Zu jedem Text gibt es ein Glossary und fünf Verständnisfragen mit Erklärung. Lies zuerst den ganzen Text – ohne Wörterbuch.`, `#/skills`) +
      `<div class="reading-grid">` + cards + `</div>` +
      `<div class="trick-card" style="margin-top:28px"><span class="trick-icon">R</span><div><h3>So gehst du an einen Text</h3>` +
      `<p>1. Überschrift und Bilder nutzen. 2. Fragen lesen, Schlüsselwörter markieren. 3. Text einmal komplett lesen, ohne jedes Wort zu verstehen. 4. Fragen beantworten und die Stelle im Text suchen. 5. Unbekannte Wörter aus dem Kontext erschließen – erst danach nachschlagen.</p></div></div>` +
    `</div>`;
  }

  function initReadingList() { /* statische Seite */ }

  function inlineQuestions(qs, kind, id) {
    return qs.map(function (q, i) {
      return `<article class="inline-q" data-a="` + q.a + `" data-why="` + escapeHtml(q.why) + `" data-kind="` + kind + `" data-id="` + id + `">` +
        `<span class="iq-num"><b>` + (i + 1) + `</b> Frage</span>` +
        `<h3>` + escapeHtml(q.q) + `</h3>` +
        `<div class="iq-options">` + q.options.map(function (o, j) {
          return `<button class="iq-opt" type="button" data-i="` + j + `"><span class="iq-key">` + String.fromCharCode(65 + j) + `</span><span>` + escapeHtml(o) + `</span></button>`;
        }).join(``) + `</div>` +
        `<div class="iq-feedback" hidden></div>` +
      `</article>`;
    }).join(``);
  }

  function initInlineQuestions(kind, id) {
    const items = $$(`.inline-q`);
    let done = 0;
    items.forEach(function (el) {
      const a = Number(el.getAttribute(`data-a`));
      const why = el.getAttribute(`data-why`) || ``;
      const fb = $(`.iq-feedback`, el);
      const btns = $$(`.iq-opt`, el);
      btns.forEach(function (btn) {
        btn.addEventListener(`click`, function () {
          if (el.dataset.done) return;
          el.dataset.done = `1`;
          done++;
          const pick = Number(btn.getAttribute(`data-i`));
          const ok = pick === a;
          btns.forEach(function (b, j) {
            b.disabled = true;
            if (j === a) b.classList.add(`correct`);
            else if (j === pick) b.classList.add(`wrong`);
            else b.classList.add(`dim`);
          });
          fb.hidden = false;
          fb.className = `iq-feedback` + (ok ? `` : ` bad`);
          fb.innerHTML = ok
            ? `<b>Richtig!</b> ` + why
            : `<b>Nicht ganz.</b> Richtig ist ` + String.fromCharCode(65 + a) + `. ` + why;
          Store.answer(kind, ok);
          if (ok) { Store.addXp(10); SFX.play(`correct`); }
          else SFX.play(`wrong`);
          updateHeader();
          checkBadges();
          if (done === items.length) finishCollection(kind, id);
        });
      });
    });
  }

  function finishCollection(kind, id) {
    const arr = kind === `reading` ? Store.data.reading : Store.data.listening;
    if (arr.indexOf(id) === -1) {
      arr.push(id);
      Store.addXp(15);
      Store.save();
      updateHeader();
      checkBadges();
      toast(`✓`, (kind === `reading` ? `Text` : `Hörtext`) + ` abgeschlossen · +15 XP`, { gold: true });
    }
  }

  function viewReadingText(t) {
    const done = Store.data.reading.indexOf(t.id) !== -1;
    const next = EN.reading[(EN.reading.indexOf(t) + 1) % EN.reading.length];
    return `<div class="container page">` +
      pageHead(`Skills · Reading · ` + t.kicker, t.title, t.intro, `#/reading`) +
      `<div class="reading-layout">` +
        `<div>` +
          `<article class="text-paper">` +
            `<h2>` + t.title + `</h2>` +
            t.body.map(function (p) { return `<p>` + p + `</p>`; }).join(``) +
            `<div class="text-actions">` +
              `<button class="btn ghost small" type="button" id="readAloud">🔊 Text vorlesen</button>` +
              `<button class="btn ghost small" type="button" id="readStop">Stop</button>` +
              `<span class="muted" style="font-size:10px;font-weight:700;align-self:center">` + t.level + ` · ` + t.minutes + ` · ` + (done ? `✓ bearbeitet` : `noch offen`) + `</span>` +
            `</div>` +
          `</article>` +
          `<div class="section-head" style="margin:28px 0 10px"><div><span class="eyebrow">Comprehension</span><h2>Fragen zum Text</h2><p>Fünf Fragen – jede Antwort wird sofort erklärt.</p></div></div>` +
          `<div id="readingQuestions">` + inlineQuestions(t.questions, `reading`, t.id) + `</div>` +
        `</div>` +
        `<aside class="reading-side">` +
          `<div class="glossary"><h3>Glossary</h3>` +
            t.glossary.map(function (g) { return `<div><b>` + escapeHtml(g.en) + `</b><span>` + escapeHtml(g.de) + `</span></div>`; }).join(``) +
          `</div>` +
          `<div class="reading-meta-card"><h3>Textdaten</h3><p>` + t.level + ` · ` + t.minutes + ` · ` + t.questions.length + ` Fragen<br>` + t.body.join(` `).split(/\s+/).length + ` Wörter</p>` +
            `<div class="reading-progress"><span id="readProgress">` + (done ? `✓ abgeschlossen` : `0 / ` + t.questions.length + ` beantwortet`) + `</span></div></div>` +
          `<a class="side-card" href="#/reading/` + next.id + `" style="display:block"><h3 style="font-family:var(--display);font-size:.95rem">Nächster Text</h3><p style="font-size:.8rem;color:var(--muted);margin-top:4px">` + next.title + ` →</p></a>` +
        `</aside>` +
      `</div>` +
    `</div>`;
  }

  function initReadingText(id) {
    const t = EN.reading.find(function (x) { return x.id === id; });
    if (!t) return;
    const aloud = $(`#readAloud`), stop = $(`#readStop`);
    if (aloud) aloud.addEventListener(`click`, function () { speakEn(t.body.join(` `), 0.92); });
    if (stop) stop.addEventListener(`click`, stopSpeech);
    initInlineQuestions(`reading`, id);
    const progress = $(`#readProgress`);
    if (progress) {
      const items = $$(`.inline-q`);
      let done = 0;
      items.forEach(function (el) {
        const obs = new MutationObserver(function () {
          if (el.dataset.done === `1`) { done++; obs.disconnect(); progress.textContent = done + ` / ` + items.length + ` beantwortet`; }
        });
        obs.observe(el, { attributes: true, attributeFilter: [`data-done`] });
      });
    }
  }

  /* ---------------- Listening ---------------- */

  function viewListening() {
    const cards = EN.listening.map(function (t) {
      const done = Store.data.listening.indexOf(t.id) !== -1;
      return `<a class="reading-tile" href="#/listening/` + t.id + `">` +
        `<div class="rt-top"><span class="rt-kicker">` + t.kicker + `</span><span class="rt-pill">` + t.level + ` · ` + t.minutes + `</span></div>` +
        `<h3>` + t.title + `</h3><p>` + t.intro + `</p>` +
        `<div class="rt-foot"><span` + (done ? ` class="done"` : ``) + `>` + (done ? `✓ bearbeitet` : t.questions.length + ` Fragen`) + `</span><span>→</span></div>` +
      `</a>`;
    }).join(``);
    return `<div class="container page">` +
      pageHead(`Skills · Listening`, `Listening – <span class="grad">Hörverstehen</span>`,
        `Drei Hörtexte werden von der Stimme deines Browsers vorgelesen – kostenlos und ohne Download. Du kannst die Geschwindigkeit ändern und das Transkript einblenden. Am besten: erst einmal ohne Transkript hören.`, `#/skills`) +
      `<div class="reading-grid">` + cards + `</div>` +
      `<div class="trick-card" style="margin-top:28px"><span class="trick-icon">L</span><div><h3>So trainierst du Hörverstehen</h3>` +
      `<p>Höre den Text einmal komplett, ohne mitzulesen. Beim zweiten Hören machst du Stichpunkte. Erst danach beantwortest du die Fragen. Wenn du etwas nicht verstehst: nicht zurückspulen, sondern weiterhören – der Kontext klärt vieles.</p></div></div>` +
    `</div>`;
  }

  function initListeningList() { /* statische Seite */ }

  function viewListeningText(t) {
    const done = Store.data.listening.indexOf(t.id) !== -1;
    const next = EN.listening[(EN.listening.indexOf(t) + 1) % EN.listening.length];
    const speakers = {};
    t.script.forEach(function (line) { speakers[line.who] = true; });
    return `<div class="container page">` +
      pageHead(`Skills · Listening · ` + t.kicker, t.title, t.intro, `#/listening`) +
      `<div class="listen-player" id="listenPlayer">` +
        `<div class="listen-top">` +
          `<button class="listen-play" type="button" id="listenPlay" aria-label="Hörtext abspielen">▶</button>` +
          `<div class="listen-info"><b>` + t.title + `</b><span>` + Object.keys(speakers).join(` · `) + ` · ` + t.level + ` · ` + t.minutes + `</span></div>` +
        `</div>` +
        `<div class="listen-wave" aria-hidden="true">` + Array.from({ length: 36 }).map(function () { return `<i></i>`; }).join(``) + `</div>` +
        `<div class="listen-controls">` +
          `<button class="listen-btn on" type="button" data-rate="0.85">0,85×</button>` +
          `<button class="listen-btn" type="button" data-rate="1">1×</button>` +
          `<button class="listen-btn" type="button" data-rate="1.15">1,15×</button>` +
          `<button class="listen-btn" type="button" id="transcriptBtn">Transkript</button>` +
          `<button class="listen-btn" type="button" id="listenStop">Stop</button>` +
        `</div>` +
        `<p class="listen-note">Die Stimme kommt aus deinem Browser. Wenn du keine hörst, öffne das Transkript und lies mit.</p>` +
      `</div>` +
      `<div class="transcript" id="transcriptBox" hidden><h3>Transkript</h3>` +
        t.script.map(function (line) { return `<div class="speaker-line"><b>` + escapeHtml(line.who) + `</b><span>` + escapeHtml(line.text) + `</span></div>`; }).join(``) +
      `</div>` +
      `<div class="section-head" style="margin:28px 0 10px"><div><span class="eyebrow">Comprehension</span><h2>Fragen zum Hörtext</h2><p>` + (done ? `✓ Du hast diesen Hörtext schon bearbeitet.` : `Vier Fragen – hör bei Bedarf noch einmal.`) + `</p></div></div>` +
      `<div id="listeningQuestions">` + inlineQuestions(t.questions, `listening`, t.id) + `</div>` +
      `<div class="topic-nav"><a class="tn prev" href="#/listening"><small>← Alle Hörtexte</small><b>Listening</b></a><a class="tn next" href="#/listening/` + next.id + `"><small>Nächster Hörtext →</small><b>` + next.title + `</b></a></div>` +
    `</div>`;
  }

  function initListeningText(id) {
    const t = EN.listening.find(function (x) { return x.id === id; });
    if (!t) return;
    const player = $(`#listenPlayer`), play = $(`#listenPlay`);
    let rate = 0.85;
    let playing = false;

    function setPlaying(v) {
      playing = v;
      if (player) player.classList.toggle(`playing`, v);
      if (play) { play.textContent = v ? `■` : `▶`; play.classList.toggle(`playing`, v); play.setAttribute(`aria-label`, v ? `Hörtext stoppen` : `Hörtext abspielen`); }
    }

    function start() {
      if (!play || playing) return;
      setPlaying(true);
      const ok = speakScript(t.script, rate, function () { setPlaying(false); });
      if (!ok) setPlaying(false);
    }

    if (play) play.addEventListener(`click`, function () {
      if (playing) { stopSpeech(); setPlaying(false); return; }
      start();
    });
    const stop = $(`#listenStop`);
    if (stop) stop.addEventListener(`click`, function () { stopSpeech(); setPlaying(false); });
    $$(`.listen-btn[data-rate]`).forEach(function (b) {
      b.addEventListener(`click`, function () {
        rate = Number(b.getAttribute(`data-rate`));
        $$(`.listen-btn[data-rate]`).forEach(function (x) { x.classList.toggle(`on`, x === b); });
        if (playing) { stopSpeech(); setPlaying(false); setTimeout(start, 180); }
        SFX.play(`tap`);
      });
    });
    const tb = $(`#transcriptBtn`), box = $(`#transcriptBox`);
    if (tb && box) tb.addEventListener(`click`, function () {
      box.hidden = !box.hidden;
      tb.classList.toggle(`on`, !box.hidden);
      tb.textContent = box.hidden ? `Transkript` : `Transkript aus`;
    });
    initInlineQuestions(`listening`, id);
  }

  /* ---------------- Writing ---------------- */

  function viewWriting() {
    const cards = EN.writing.map(function (g) {
      const done = Store.data.writing.indexOf(g.id) !== -1;
      return `<a class="guide-tile" href="#/writing/` + g.id + `">` +
        `<span class="gt-kicker">` + g.kicker + `</span><h3>` + g.title + `</h3><p>` + g.intro + `</p>` +
        `<span class="gt-foot"><span` + (done ? ` style="color:var(--green)"` : ``) + `>` + (done ? `✓ Text geprüft` : g.structure.length + ` Bausteine · Mustertext`) + `</span><span>→</span></span>` +
      `</a>`;
    }).join(``);
    return `<div class="container page">` +
      pageHead(`Skills · Writing`, `Writing – <span class="grad">Texte, die Punkte bringen</span>`,
        `Fünf Textsorten, die in der 9. Klasse typisch sind: informelle Email, Opinion Essay, Summary, Mediation und Report. Zu jeder gibt es Aufbau, Phrasen, Mustertext, Checkliste und einen Text-Check mit dem Language Coach.`, `#/skills`) +
      `<div class="writing-grid">` + cards + `</div>` +
      `<div class="trick-card" style="margin-top:28px"><span class="trick-icon">W</span><div><h3>Die 5-Minuten-Regel</h3>` +
      `<p>Bevor du losschreibst: 5 Minuten planen. Wer? Warum? Welche drei Punkte? Welche Zeitform? Danach schreiben – und am Ende 5 Minuten prüfen: alle Inhaltspunkte, Zeitformen, Großschreibung, Apostrophe. Das bringt mehr Punkte als jedes komplizierte Wort.</p></div></div>` +
    `</div>`;
  }

  function initWritingList() { /* statische Seite */ }

  function viewWritingGuide(g) {
    const draft = Store.data.drafts[g.id] || ``;
    const checks = Store.data.checks[g.id] || [];
    return `<div class="container page">` +
      pageHead(`Writing · ` + g.kicker, g.title, g.intro, `#/writing`) +
      `<div class="writing-layout">` +
        `<div>` +
          `<div class="section-head" style="margin-bottom:14px"><div><span class="eyebrow">Aufbau</span><h2>So ist der Text aufgebaut</h2></div></div>` +
          `<div class="structure-list">` + g.structure.map(function (s, i) {
            return `<div class="structure-step"><span class="ss-num">` + (i + 1) + `</span><div><b>` + s.label + `</b><p>` + s.text + `</p></div></div>`;
          }).join(``) + `</div>` +
          `<div class="section-head" style="margin:26px 0 14px"><div><span class="eyebrow">Phrasen</span><h2>Bausteine zum Ausleihen</h2></div></div>` +
          `<div class="phrase-table">` + g.phrases.map(function (p) {
            return `<div class="phrase-row"><b>` + p.en + `</b><span>` + p.de + `</span></div>`;
          }).join(``) + `</div>` +
          `<div class="mt-18"><details class="model-box"><summary>Mustertext ansehen: ` + g.model.title + `</summary><div class=\"model-text\">` + escapeHtml(g.model.text) + `</div></details></div>` +
          `<div class="draft-box mt-18">` +
            `<h3>Dein Text</h3><p class="draft-task">` + g.task.prompt + `</p>` +
            `<textarea class="draft-area" id="draftArea" placeholder="Schreib hier deinen Text …" spellcheck="false">` + escapeHtml(draft) + `</textarea>` +
            `<div class="draft-meta"><span id="draftWords">` + (draft.trim() ? draft.trim().split(/\\s+/).length : 0) + ` Wörter</span><span>wird lokal gespeichert</span></div>` +
            `<div class="draft-actions"><button class="btn primary" type="button" id="draftCheck">Text prüfen</button><button class="btn ghost small" type="button" id="draftClear">Leeren</button><button class="btn ghost small" type="button" id="draftPrint">Drucken</button></div>` +
            `<div id="draftFeedback"></div>` +
          `</div>` +
        `</div>` +
        `<aside class="writing-side">` +
          `<div class="checklist-box"><h3>Checkliste</h3>` +
            g.checklist.map(function (c, i) {
              return `<label><input type="checkbox" data-check="` + i + `"` + (checks[i] ? ` checked` : ``) + `><span>` + c + `</span></label>`;
            }).join(``) +
          `</div>` +
          `<div class="faq-card"><h3>Aufgabe</h3><p>` + g.task.tips.map(function (t) { return `• ` + t; }).join(`<br>`) + `</p><a class="faq-link" href="#/coach">Zum Language Coach →</a></div>` +
          `<div class="faq-card"><h3>Tipp</h3><p>Der Text-Check findet typische Fehler, ersetzt aber keine Korrektur. Lies deinen Text am Ende laut – so hörst du fehlende Wörter und holprige Sätze.</p></div>` +
        `</aside>` +
      `</div>` +
    `</div>`;
  }

  function initWritingGuide(id) {
    const g = EN.writing.find(function (x) { return x.id === id; });
    if (!g) return;
    const area = $(`#draftArea`), words = $(`#draftWords`);
    let saveTimer = null;
    function updateWords() {
      const v = area.value.trim();
      words.textContent = (v ? v.split(/\s+/).length : 0) + ` Wörter`;
    }
    if (area) {
      updateWords();
      area.addEventListener(`input`, function () {
        updateWords();
        clearTimeout(saveTimer);
        saveTimer = setTimeout(function () {
          Store.data.drafts[id] = area.value;
          Store.save();
        }, 450);
      });
    }
    $$(`.checklist-box input[type="checkbox"]`).forEach(function (box) {
      box.addEventListener(`change`, function () {
        const arr = Store.data.checks[id] || [];
        arr[Number(box.getAttribute(`data-check`))] = box.checked;
        Store.data.checks[id] = arr;
        Store.save();
        SFX.play(`click`);
      });
    });
    const clear = $(`#draftClear`);
    if (clear) clear.addEventListener(`click`, function () {
      if (!window.confirm(`Deinen Text wirklich löschen?`)) return;
      area.value = ``;
      Store.data.drafts[id] = ``;
      Store.save();
      updateWords();
      $(`#draftFeedback`).innerHTML = ``;
      SFX.play(`tap`);
    });
    const print = $(`#draftPrint`);
    if (print) print.addEventListener(`click`, function () { window.print(); });

    const check = $(`#draftCheck`);
    if (check) check.addEventListener(`click`, function () {
      const text = area.value.trim();
      if (text.length < 15) { toast(`✏️`, `Schreib zuerst ein paar Sätze.`); return; }
      const res = Coach.check(text);
      let html = `<div class="draft-feedback ` + (res.fixes ? `bad` : `good`) + `">`;
      html += `<b>` + res.score + ` / 100 · ` + res.level + `</b> – ` + res.stats.words + ` Wörter, ` + res.stats.sentences + ` Sätze, Ø ` + res.stats.avg + ` Wörter pro Satz.`;
      if (res.findings.length) {
        html += `<br><br>` + res.findings.slice(0, 6).map(function (f) {
          return `• ` + (f.type === `fix` ? `„` + escapeHtml(f.bad) + `“ → „` + escapeHtml(f.good) + `“` : `Hinweis: ` + escapeHtml(f.title)) + ` – ` + escapeHtml(f.why);
        }).join(`<br>`);
        if (res.findings.length > 6) html += `<br>… und ` + (res.findings.length - 6) + ` weitere. Nutze den Language Coach für die volle Analyse.`;
      } else {
        html += `<br><br>Keine typischen Fehler gefunden. Prüfe trotzdem die Checkliste links – Inhalt zählt genauso wie Grammatik.`;
      }
      html += `<br><br><a class="link" href="#/coach">Im Language Coach öffnen →</a></div>`;
      $(`#draftFeedback`).innerHTML = html;
      Store.addXp(15);
      Store.save();
      updateHeader();
      if (Store.data.writing.indexOf(id) === -1) {
        Store.data.writing.push(id);
        Store.save();
        toast(`✓`, `Text geprüft · +15 XP`, { gold: true });
      }
      checkBadges();
      SFX.play(`pop`);
    });
  }

  /* ---------------- Language Coach ---------------- */

  function viewCoach() {
    const starters = Coach.starters();
    const samples = window.__EN_COACH_SAMPLES || [];
    return `<div class="container page">` +
      pageHead(`Language Coach · lokal`, `Dein <span class="grad">Language Coach</span>`,
        `Tipp einen englischen Satz ein – der Coach findet typische Fehler und erklärt sie auf Deutsch. Du kannst ihn auch Grammatikfragen stellen: since/for, present perfect, if-Sätze, indirekte Rede und mehr. Alles läuft in deinem Browser.`) +
      `<div class="coach-layout">` +
        `<section class="coach-card" aria-label="Language Coach">` +
          `<form class="coach-form" id="coachForm" autocomplete="off">` +
            `<input id="coachInput" type="text" placeholder="Frag den Coach: Wann since, wann for?" aria-label="Frage an den Coach" spellcheck="false" autocapitalize="off">` +
            `<button class="btn primary" type="submit">Fragen <span class="arrow">→</span></button>` +
          `</form>` +
          `<div class="coach-chips">` + starters.map(function (s) {
            return `<button class="chip-btn" type="button" data-ask="` + escapeHtml(s.q) + `">` + s.q + `</button>`;
          }).join(``) + `</div>` +
          `<textarea class="coach-big" id="coachText" placeholder="Oder schreib einen englischen Satz oder Absatz hier hinein …" spellcheck="false"></textarea>` +
          `<div class="coach-actions"><button class="btn primary" type="button" id="coachCheckBtn">Text prüfen</button><span class="hint">Beispielsätze zum Ausprobieren:</span></div>` +
          `<div class="chips coach-chips" style="border-top:0;padding-top:0">` + samples.map(function (s) {
            return `<button class="chip-btn" type="button" data-text="` + escapeHtml(s) + `">` + escapeHtml(s) + `</button>`;
          }).join(``) + `</div>` +
          `<div class="coach-out" id="coachOut"><div class="coach-empty"><b>Ready when you are.</b><span>Wähle eine Frage, einen Beispielsatz – oder tipp deinen eigenen Text ein.</span></div></div>` +
        `</section>` +
        `<aside class="ki-side">` +
          `<div class="side-card"><h3>Was der Coach kann</h3><ul class="check-list">` +
            `<li>Zeitformen prüfen: present perfect, simple past, past perfect</li>` +
            `<li>since/for, if-Sätze und indirekte Rede</li>` +
            `<li>Passiv, Gerund, Modalverben und Wortstellung</li>` +
            `<li>typische Kollokationen: depend on, good at, look forward to</li>` +
            `<li>Grammatikfragen auf Deutsch beantworten</li>` +
          `</ul></div>` +
          `<div class="side-card"><h3>Grenzen</h3><p class="side-small">Der Coach ist ein Regelwerk, keine KI. Er findet die häufigsten Fehler, aber nicht jeden Stilfehler. Für eine echte Korrektur frag deine Lehrkraft.</p></div>` +
          `<div class="side-note"><b>100 % lokal:</b> Keine API, keine Daten, keine Kosten. Dein Text verlässt deinen Browser nicht.</div>` +
        `</aside>` +
      `</div>` +
    `</div>`;
  }

  function renderCoachAnswer(item) {
    const out = $(`#coachOut`);
    if (!out) return;
    out.innerHTML = `<div class="coach-res">` +
      `<span class="q-hint">Language Coach · Wissen</span>` +
      `<div class="coach-text">` + item.a + `</div>` +
      (item.topic ? `<p class="coach-tip">Mehr dazu im Thema: ` + topicLink(item.topic) + `</p>` : ``) +
    `</div>`;
  }

  function renderCoachCheck(res) {
    const out = $(`#coachOut`);
    if (!out) return;
    let html = `<div class="coach-res">`;
    html += `<div class="coach-score"><span class="cs-num` + (res.score < 70 ? ` bad` : ``) + `">` + res.score + `</span><div><b>` + res.level + `</b><span>` + res.fixes + ` Korrektur` + (res.fixes === 1 ? `` : `en`) + ` · ` + res.warns + ` Hinweis` + (res.warns === 1 ? `` : `e`) + ` · ` + res.stats.words + ` Wörter</span></div></div>`;
    html += `<span class="q-hint">Korrigierter Text</span>`;
    html += `<div class="coach-text">` + escapeHtml(res.corrected) + `</div>`;
    html += `<div class="coach-stats"><span>` + res.stats.words + ` Wörter</span><span>` + res.stats.sentences + ` Sätze</span><span>Ø ` + res.stats.avg + ` Wörter/Satz</span>` + (res.stats.long ? `<span>` + res.stats.long + ` sehr lange Sätze</span>` : ``) + `</div>`;
    if (res.findings.length) {
      html += `<div class="coach-findings">` + res.findings.map(function (f) {
        const link = ``;
        return `<div class="finding ` + (f.type === `warn` ? `warn` : ``) + `">` +
          `<div class="finding-top"><span class="finding-mark">` + (f.type === `warn` ? `!` : `✓`) + `</span><b>` + escapeHtml(f.title) + `</b></div>` +
          (f.type === `fix` ? `<div class="finding-compare"><span class="bad">` + escapeHtml(f.bad) + `</span> → <span class="good">` + escapeHtml(f.good) + `</span></div>` : ``) +
          `<p>` + escapeHtml(f.why) + link + `</p>` +
        `</div>`;
      }).join(``) + `</div>`;
      html += `<div class="coach-legend"><span><i></i>korrigiert</span><span><i></i>Hinweis</span></div>`;
    } else {
      html += `<div class="mini-note mt-18"><b>Keine typischen Fehler gefunden.</b> Sehr gut! Prüfe trotzdem, ob alle Inhaltspunkte da sind und ob die Zeitformen zur Aufgabe passen.</div>`;
    }
    html += `</div>`;
    out.innerHTML = html;
  }

  function initCoach() {
    const form = $(`#coachForm`), input = $(`#coachInput`), text = $(`#coachText`);
    function ask(q) {
      const ans = Coach.ask(q);
      if (ans) { renderCoachAnswer(ans); Store.data.coach++; Store.save(); checkBadges(); SFX.play(`pop`); return; }
      if (q.trim().split(/\s+/).length >= 3) { checkText(q); return; }
      const out = $(`#coachOut`);
      if (out) out.innerHTML = `<div class="coach-err"><b>Hmm.</b><span>Dazu finde ich keine Antwort. Versuch es mit „Wann since, wann for?“ oder tippe einen ganzen englischen Satz ein.</span></div>`;
      SFX.play(`tap`);
    }
    function checkText(t) {
      if (!t.trim()) return;
      const res = Coach.check(t);
      renderCoachCheck(res);
      Store.data.coach++;
      Store.addXp(5);
      Store.save();
      updateHeader();
      checkBadges();
      SFX.play(res.fixes ? `tap` : `correct`);
    }
    if (form) form.addEventListener(`submit`, function (e) {
      e.preventDefault();
      const q = input.value.trim();
      if (!q) return;
      ask(q);
    });
    const checkBtn = $(`#coachCheckBtn`);
    if (checkBtn) checkBtn.addEventListener(`click`, function () { checkText(text.value); });
    $$(`[data-ask]`).forEach(function (b) {
      b.addEventListener(`click`, function () { input.value = b.getAttribute(`data-ask`); ask(input.value); });
    });
    $$(`[data-text]`).forEach(function (b) {
      b.addEventListener(`click`, function () { text.value = b.getAttribute(`data-text`); checkText(text.value); text.focus(); });
    });
    if (text && !(`ontouchstart` in window)) text.focus();
  }

  /* ---------------- Exam ---------------- */

  function buildExamItems(mode, topicIds, n) {
    const grammarPool = [];
    TOPICS.forEach(function (t) {
      if (topicIds.indexOf(t.id) !== -1) grammarPool.push.apply(grammarPool, t.allItems);
    });
    const vocabPool = [];
    VOCAB.forEach(function (f) { vocabPool.push.apply(vocabPool, buildVocabQuestions(f.id, f.words.length)); });
    let items = [];
    if (mode === `grammar`) {
      items = shuffle(grammarPool).slice(0, n);
    } else if (mode === `vocab`) {
      items = shuffle(vocabPool).slice(0, n);
    } else {
      const g = Math.round(n * 0.7);
      items = shuffle(grammarPool).slice(0, g).concat(shuffle(vocabPool).slice(0, n - g));
      if (items.length < n) {
        const rest = shuffle(grammarPool).filter(function (x) { return items.indexOf(x) === -1; });
        items = items.concat(rest.slice(0, n - items.length));
      }
      items = shuffle(items);
    }
    return items.map(function (it) {
      return it.vocabField ? Object.assign({}, it) : Object.assign({ topic: it.topic }, it);
    });
  }

  function viewExam() {
    const exams = Store.data.exams.slice().reverse().slice(0, 5);
    return `<div class="container page">` +
      pageHead(`Klausur-Simulator`, `Probe-<span class="grad">Klausur</span>`,
        `Wie in echt: gemischte Aufgaben, keine Tipps, keine Rückmeldung bis zur Abgabe. Danach bekommst du eine Note und siehst genau, was du noch üben musst.`) +
      `<div class="exam-layout">` +
        `<section class="exam-setup">` +
          `<div class="ex-group"><span class="ex-label">1 · Modus</span><div class="ex-chips" id="exMode">` +
            [`<button class="tog on" type="button" data-mode="grammar" aria-pressed="true">Grammar</button>`,
             `<button class="tog" type="button" data-mode="mixed" aria-pressed="false">Mixed</button>`,
             `<button class="tog" type="button" data-mode="vocab" aria-pressed="false">Vocabulary</button>`].join(``) +
          `</div></div>` +
          `<div class="ex-group"><span class="ex-label">2 · Themen</span><div class="ex-chips" id="exTopics">` +
            TOPICS.map(function (t) { return `<button class="tog on" type="button" data-t="` + t.id + `" aria-pressed="true">` + t.short + `</button>`; }).join(``) +
          `</div><button class="ex-all" type="button" id="exAll">alle an / aus</button></div>` +
          `<div class="ex-group"><span class="ex-label">3 · Aufgaben</span><div class="ex-chips" id="exCount">` +
            [10, 20].map(function (n, i) { return `<button class="tog` + (i === 0 ? ` on` : ``) + `" type="button" data-n="` + n + `" aria-pressed="` + (i === 0) + `">` + n + ` Aufgaben</button>`; }).join(``) +
          `</div></div>` +
          `<div class="ex-group"><span class="ex-label">4 · Zeit</span><div class="ex-chips" id="exTime">` +
            [[0, `ohne Zeit`], [20, `20 Min.`], [30, `30 Min.`], [45, `45 Min.`]].map(function (z, i) { return `<button class="tog` + (i === 2 ? ` on` : ``) + `" type="button" data-m="` + z[0] + `" aria-pressed="` + (i === 2) + `">` + z[1] + `</button>`; }).join(``) +
          `</div></div>` +
          `<button class="btn primary ex-start" type="button" id="exStart">Klausur starten <span class="arrow">→</span></button>` +
          `<p class="ex-note" id="exNote"></p>` +
        `</section>` +
        `<aside class="ki-side">` +
          `<div class="side-card"><h3>Notenschlüssel</h3><table class="grade-table"><tbody>` +
            `<tr><td>1</td><td>ab 87,5 %</td></tr><tr><td>2</td><td>ab 75 %</td></tr><tr><td>3</td><td>ab 62,5 %</td></tr><tr><td>4</td><td>ab 50 %</td></tr><tr><td>5</td><td>ab 25 %</td></tr><tr><td>6</td><td>darunter</td></tr>` +
          `</tbody></table><p class="side-small">Deine Lehrkraft kann einen anderen Schlüssel benutzen.</p></div>` +
          `<div class="side-card"><h3>Deine letzten Klausuren</h3>` +
            (exams.length ? `<ul class="exam-list">` + exams.map(function (e) {
              return `<li><span class="eg g` + e.g + `">` + e.g + `</span><span>` + e.p + ` % · ` + e.n + ` Aufgaben · ` + (e.mode || `Grammar`) + `</span><small>` + e.d.split(`-`).reverse().join(`.`) + `</small></li>`;
            }).join(``) + `</ul>` : `<p class="side-small">Noch keine – die erste wartet!</p>`) +
          `</div>` +
        `</aside>` +
      `</div>` +
    `</div>`;
  }

  function initExam() {
    function single(sel) {
      $$(sel + ` .tog`).forEach(function (b) {
        b.addEventListener(`click`, function () {
          $$(sel + ` .tog`).forEach(function (x) { x.classList.toggle(`on`, x === b); x.setAttribute(`aria-pressed`, String(x === b)); });
          SFX.play(`tap`);
          note();
        });
      });
    }
    function chosen() { return $$(`#exTopics .tog.on`).map(function (b) { return b.getAttribute(`data-t`); }); }
    function mode() { return ($(`#exMode .tog.on`) || {}).getAttribute ? $(`#exMode .tog.on`).getAttribute(`data-mode`) : `grammar`; }
    function count() { return Number($(`#exCount .tog.on`).getAttribute(`data-n`)); }
    function time() { return Number($(`#exTime .tog.on`).getAttribute(`data-m`)); }
    function available(m, topics, n) {
      if (m === `vocab`) return ALL_WORDS.length;
      let g = 0;
      TOPICS.forEach(function (t) { if (topics.indexOf(t.id) !== -1) g += t.allItems.length; });
      if (m === `grammar`) return g;
      return g + ALL_WORDS.length;
    }
    function note() {
      const m = mode(), topics = chosen(), n = count(), t = time(), avail = available(m, topics, n);
      const actual = Math.min(n, avail);
      const el = $(`#exNote`);
      if (!topics.length && m !== `vocab`) { el.textContent = `Wähle mindestens ein Thema.`; $(`#exStart`).disabled = true; return; }
      el.textContent = actual + ` Aufgaben` + (m === `vocab` ? ` aus allen Wortfeldern` : ` aus ` + topics.length + (topics.length === 1 ? ` Thema` : ` Themen`)) + (t ? `, ` + t + ` Minuten Zeit.` : `, ohne Zeitlimit.`) + (actual < n ? ` (Mehr Aufgaben gibt es mit dieser Auswahl nicht.)` : ``);
      $(`#exStart`).disabled = false;
    }
    $$(`#exTopics .tog`).forEach(function (b) {
      b.addEventListener(`click`, function () {
        b.classList.toggle(`on`);
        b.setAttribute(`aria-pressed`, String(b.classList.contains(`on`)));
        SFX.play(`tap`);
        note();
      });
    });
    $(`#exAll`).addEventListener(`click`, function () {
      const allOn = chosen().length === TOPICS.length;
      $$(`#exTopics .tog`).forEach(function (b) { b.classList.toggle(`on`, !allOn); b.setAttribute(`aria-pressed`, String(!allOn)); });
      note();
    });
    single(`#exMode`);
    single(`#exCount`);
    single(`#exTime`);
    $(`#exStart`).addEventListener(`click`, function () {
      const m = mode(), topics = chosen(), n = count(), t = time();
      if (m !== `vocab` && !topics.length) return;
      const items = buildExamItems(m, topics, n);
      SFX.play(`whoosh`);
      Quiz.start({
        title: `Probe-Klausur · ` + (m === `grammar` ? `Grammar` : m === `vocab` ? `Vocabulary` : `Mixed`),
        topic: `mix`, exam: true, mode: m, backHref: `#/exam`, timeLimit: t ? t * 60 : 0,
        make: function () { return items; }
      });
      setActiveNav(`/exam`);
      document.title = `Klausur läuft – EnglischLab`;
    });
    note();
  }

  /* ---------------- Fortschritt ---------------- */

  function viewProgress() {
    const d = Store.data;
    const lvl = Store.level();
    const accuracy = d.answered ? Math.round((d.correct / d.answered) * 100) : 0;
    const known = d.known.length;
    const grammarRows = TOPICS.map(function (t) {
      const st = d.topics[t.id] || { c: 0, t: 0 };
      const p = pct(st.c, st.t);
      return `<a class="tp-row" href="#/grammar/` + t.id + `"><span class="tp-name"><span class="set-label">` + t.code + `</span> ` + t.title + `</span>` +
        `<div class="bar"><i style="width:` + p + `%"></i></div><span class="tp-val">` + p + `% · ` + st.c + `/` + st.t + `</span></a>`;
    }).join(``);
    const vocabRows = VOCAB.map(function (f) {
      const st = d.vocab[f.id] || { c: 0, t: 0 };
      const k = Store.knownInField(f.id);
      const p = pct(k, f.words.length);
      return `<a class="tp-row" href="#/vocab/` + f.id + `/learn"><span class="tp-name"><span class="set-label">` + f.words.length + `</span> ` + f.title + `</span>` +
        `<div class="bar"><i style="width:` + p + `%"></i></div><span class="tp-val">` + k + `/` + f.words.length + ` gewusst` + (st.t ? ` · ` + pct(st.c, st.t) + `%` : ``) + `</span></a>`;
    }).join(``);
    const badgeHtml = BADGES.map(function (b) {
      const on = d.badges.indexOf(b.id) !== -1;
      return `<div class="badge-card ` + (on ? `unlocked` : `locked`) + `"><span class="badge-ico">` + (on ? b.mark : `—`) + `</span><b>` + b.name + `</b><small>` + b.desc + `</small></div>`;
    }).join(``);
    const weekLabels = [`So`, `Mo`, `Di`, `Mi`, `Do`, `Fr`, `Sa`];
    let week = ``;
    for (let i = 6; i >= 0; i--) {
      const dt = new Date(Date.now() - i * 86400000);
      const active = d.days.indexOf(dayKey(dt)) !== -1;
      week += `<div class="week-day ` + (active ? `active ` : ``) + (i === 0 ? `today` : ``) + `"><span>` + weekLabels[dt.getDay()] + `</span><i></i></div>`;
    }
    const exams = d.exams.slice().reverse().slice(0, 6);
    return `<div class="container page">` +
      pageHead(`Bilanz · dein Heft`, `Deine <span class="grad">Bilanz</span>`,
        `Alles wird lokal auf deinem Gerät gespeichert. Kein Konto, kein Tracking – nur du und deine Zahlen.`) +
      `<div class="progress-hero"><div class="level-block"><span class="level-kicker">Level</span><span class="level-num">` + lvl.level + `</span><span class="level-sub">` + d.xp + ` XP</span></div>` +
        `<div><h2>Level ${lvl.level} · ${d.xp} XP</h2><p>Noch ${120 - lvl.into} XP bis Level ${lvl.level + 1}. Jede richtige Antwort bringt dich näher.</p>` +
        `<div class="lvl-next"><span>${lvl.into} XP</span><span>120 XP</span></div><div class="bar"><i style="width:${lvl.pct}%"></i></div></div></div>` +
      `<div class="stats-grid">` +
        `<div class="stat-box"><span class="sb-label">Aufgaben</span><b>${d.answered}</b><span class="unit">gelöst</span></div>` +
        `<div class="stat-box"><span class="sb-label">Genauigkeit</span><b>${accuracy}%</b><span class="unit">richtig</span></div>` +
        `<div class="stat-box"><span class="sb-label">Vokabeln</span><b>${known}</b><span class="unit">von ${ALL_WORDS.length}</span></div>` +
        `<div class="stat-box"><span class="sb-label">Beste Note</span><b>${d.bestGrade || "–"}</b><span class="unit">${d.exams.length} Klausuren</span></div>` +
      `</div>` +
      `<div class="section-head" style="margin-bottom:14px"><div><h2 style="font-size:1.2rem">Grammar</h2></div></div>` +
      `<div class="topic-progress-list">` + grammarRows + `</div>` +
      `<div class="section-head" style="margin-bottom:14px"><div><h2 style="font-size:1.2rem">Vocabulary</h2></div></div>` +
      `<div class="topic-progress-list">` + vocabRows + `</div>` +
      `<div class="section-head" style="margin-bottom:14px"><div><h2 style="font-size:1.2rem">Badges</h2><p>` + d.badges.length + ` von ` + BADGES.length + ` freigeschaltet.</p></div></div>` +
      `<div class="badge-grid">` + badgeHtml + `</div>` +
      `<div class="section-head" style="margin-bottom:14px"><div><h2 style="font-size:1.2rem">Letzte 7 Tage</h2><p>Serie: ` + Store.effectiveStreak() + ` · Rekord: ` + d.bestStreak + ` Tage</p></div></div>` +
      `<div class="week-row">` + week + `</div>` +
      (exams.length ? `<div class="section-head" style="margin:22px 0 10px"><div><h2 style="font-size:1.2rem">Letzte Klausuren</h2></div></div><ul class="exam-list">` + exams.map(function (e) {
        return `<li><span class="eg g` + e.g + `">` + e.g + `</span><span>` + e.p + ` % · ` + e.n + ` Aufgaben · ` + (e.mode || `Grammar`) + `</span><small>` + e.d.split(`-`).reverse().join(`.`) + `</small></li>`;
      }).join(``) + `</ul>` : ``) +
      `<div class="danger-zone"><p>Alles zurücksetzen? Fortschritt, Vokabeln, Badges, Noten und Serie werden gelöscht.</p><button class="btn ghost small" type="button" id="resetProgress">Fortschritt löschen</button></div>` +
    `</div>`;
  }

  function initProgress() {
    const btn = $(`#resetProgress`);
    if (!btn) return;
    btn.addEventListener(`click`, function () {
      if (!window.confirm(`Wirklich allen Fortschritt löschen?`)) return;
      try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
      Store.init();
      updateHeader();
      updateSoundUI();
      renderRoute();
      toast(`↺`, `Fortschritt zurückgesetzt.`);
    });
  }


  /* ---------------- Init ---------------- */

  function initGlobal() {
    updateHeader();
    updateSoundUI();
    if (!Store.data.sound) SFX.setMuted(true);
    const soundBtn = $(`#soundToggle`);
    if (soundBtn) soundBtn.addEventListener(`click`, function () {
      Store.data.sound = !Store.data.sound;
      SFX.setMuted(!Store.data.sound);
      if (Store.data.sound) SFX.play(`pop`);
      Store.save();
      updateSoundUI();
    });
    const menuBtn = $(`#menuBtn`);
    if (menuBtn) menuBtn.addEventListener(`click`, function () {
      const nav = $(`#mainNav`);
      const open = !nav.classList.contains(`open`);
      nav.classList.toggle(`open`, open);
      menuBtn.setAttribute(`aria-expanded`, String(open));
      menuBtn.setAttribute(`aria-label`, open ? `Menü schließen` : `Menü öffnen`);
    });
    document.addEventListener(`click`, function (e) {
      const nav = $(`#mainNav`), btn = $(`#menuBtn`);
      if (!nav || !btn) return;
      if (!nav.contains(e.target) && !btn.contains(e.target)) closeMenu();
    });
    document.addEventListener(`keydown`, function (e) {
      if (!Quiz.active || !Quiz.state) return;
      const tag = (e.target.tagName || ``).toLowerCase();
      if (e.key === `Enter`) {
        if (tag === `input` || tag === `textarea`) return;
        const btn = $(`#nextBtn`);
        if (btn) { e.preventDefault(); btn.click(); }
        return;
      }
      if (/^[1-4]$/.test(e.key) && !Quiz.state.answered) {
        const item = Quiz.state.items[Quiz.state.idx];
        if (item && item.type === `mc`) {
          const btn = $$(`.opt`)[Number(e.key) - 1];
          if (btn) btn.click();
        }
      }
    });
  }

  function renderRoute() {
    const raw = decodeURIComponent(location.hash.replace(/^#/, ``)) || `/`;
    const parts = raw.split(`/`).filter(Boolean);
    const path = parts.length ? `/` + parts[0] : `/`;

    Quiz.stop();
    stopSpeech();
    closeMenu();

    const DEFAULT_TITLE = `EnglischLab – Englisch Klasse 9 verstehen`;
    const TITLES = {
      "/grammar": `Grammar Klasse 9 – EnglischLab`,
      "/vocab": `Vokabeltrainer – EnglischLab`,
      "/skills": `Reading, Listening & Writing – EnglischLab`,
      "/reading": `Reading – EnglischLab`,
      "/listening": `Listening – EnglischLab`,
      "/writing": `Writing – EnglischLab`,
      "/coach": `Language Coach – EnglischLab`,
      "/exam": `Probe-Klausur – EnglischLab`,
      "/fortschritt": `Dein Fortschritt – EnglischLab`
    };
    let html, title = DEFAULT_TITLE, nav = path;
    const id = parts[1];

    if (parts[0] === `practice`) {
      const cfg = practiceConfig(parts[1], parts[2] || `mix`);
      if (!cfg) { location.hash = `#/grammar`; return; }
      Quiz.start(cfg);
      setActiveNav(`/grammar`);
      document.title = cfg.title + ` – EnglischLab`;
      return;
    }
    if (path === `/daily`) {
      Quiz.start(dailyConfig());
      setActiveNav(`/`);
      document.title = `Tages-Challenge – EnglischLab`;
      return;
    }
    if (parts[0] === `vocab` && parts[2] === `test`) {
      const cfg = vocabTestConfig(parts[1]);
      if (!cfg) { location.hash = `#/vocab`; return; }
      Quiz.start(cfg);
      setActiveNav(`/vocab`);
      document.title = cfg.title + ` – EnglischLab`;
      return;
    }

    if (parts[0] === `grammar` && id) {
      const t = TOPIC[id];
      if (!t) { location.hash = `#/grammar`; return; }
      html = viewTopic(t); title = t.title + ` – EnglischLab`; nav = `/grammar`;
    } else if (parts[0] === `vocab` && id) {
      const f = VFIELD[id];
      if (!f) { location.hash = `#/vocab`; return; }
      html = viewFlashcards(f); title = f.title + ` – Vokabeln – EnglischLab`; nav = `/vocab`;
    } else if (parts[0] === `reading` && id) {
      const txt = EN.reading.find(function (x) { return x.id === id; });
      if (!txt) { location.hash = `#/reading`; return; }
      html = viewReadingText(txt); title = txt.title + ` – Reading – EnglischLab`; nav = `/skills`;
    } else if (parts[0] === `listening` && id) {
      const txt = EN.listening.find(function (x) { return x.id === id; });
      if (!txt) { location.hash = `#/listening`; return; }
      html = viewListeningText(txt); title = txt.title + ` – Listening – EnglischLab`; nav = `/skills`;
    } else if (parts[0] === `writing` && id) {
      const g = EN.writing.find(function (x) { return x.id === id; });
      if (!g) { location.hash = `#/writing`; return; }
      html = viewWritingGuide(g); title = g.title + ` – Writing – EnglischLab`; nav = `/skills`;
    } else if (path === `/grammar`) {
      html = viewGrammar(); nav = `/grammar`;
    } else if (path === `/vocab`) {
      html = viewVocab(); nav = `/vocab`;
    } else if (path === `/skills`) {
      html = viewSkills(); nav = `/skills`;
    } else if (path === `/reading`) {
      html = viewReading(); nav = `/skills`;
    } else if (path === `/listening`) {
      html = viewListening(); nav = `/skills`;
    } else if (path === `/writing`) {
      html = viewWriting(); nav = `/skills`;
    } else if (path === `/coach`) {
      html = viewCoach(); nav = `/coach`;
    } else if (path === `/exam`) {
      html = viewExam(); nav = `/exam`;
    } else if (path === `/fortschritt`) {
      html = viewProgress(); nav = `/fortschritt`;
    } else {
      html = viewHome(); nav = `/`;
    }

    if (title === DEFAULT_TITLE && TITLES[path]) title = TITLES[path];
    $(`#app`).innerHTML = html;
    setActiveNav(nav);
    document.title = title;
    toTop();

    if (nav === `/`) initDemo();
    if (path === `/grammar`) initGrammar();
    if (parts[0] === `grammar` && id) initTopic();
    if (path === `/vocab`) initVocabOverview();
    if (parts[0] === `vocab` && id) initFlashcards(VFIELD[id]);
    if (path === `/skills`) initSkills();
    if (path === `/reading`) initReadingList();
    if (path === `/listening`) initListeningList();
    if (path === `/writing`) initWritingList();
    if (parts[0] === `reading` && id) initReadingText(id);
    if (parts[0] === `listening` && id) initListeningText(id);
    if (parts[0] === `writing` && id) initWritingGuide(id);
    if (path === `/coach`) initCoach();
    if (path === `/exam`) initExam();
    if (path === `/fortschritt`) initProgress();
  }

  window.addEventListener(`hashchange`, renderRoute);

  if (document.readyState === `loading`) {
    document.addEventListener(`DOMContentLoaded`, function () {
      initGlobal();
      renderRoute();
    });
  } else {
    initGlobal();
    renderRoute();
  }
})();
