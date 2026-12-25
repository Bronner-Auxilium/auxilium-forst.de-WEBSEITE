/* Vorlese-Funktion (Web Speech API, window.speechSynthesis)
   - liest ausschließlich den sichtbaren Text aus <main> vor
   - nutzt nur lokale Stimmen (localService) -> keine Datenübertragung an Dritte (DSGVO)
   - Sprache de-DE, Play/Pause/Stop; Bedienelement bleibt ausgeblendet, wenn nicht unterstützt */
(function () {
  'use strict';

  var root = document.getElementById('tts');
  if (!root) return;
  if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance === 'undefined') return;

  var synth = window.speechSynthesis;
  var main = document.querySelector('main');
  if (!main) return;

  var btnPlay = document.getElementById('ttsPlay');
  var btnStop = document.getElementById('ttsStop');
  var btnToggle = document.getElementById('ttsToggle');
  var statusEl = document.getElementById('ttsStatus');

  var voice = null;
  var chunks = [];
  var idx = 0;
  var state = 'idle'; // idle | playing | paused
  var token = 0;

  /* ── Stimme wählen: nur lokale deutsche Stimmen ─────────────── */
  function pickVoice() {
    var list = [];
    try { list = synth.getVoices() || []; } catch (e) { list = []; }
    var de = list.filter(function (v) { return /^de([-_]|$)/i.test(v.lang) && v.localService; });
    voice = null;
    for (var i = 0; i < de.length; i++) { if (/^de[-_]DE$/i.test(de[i].lang)) { voice = de[i]; break; } }
    if (!voice && de.length) voice = de[0];
    root.hidden = !voice;
    return !!voice;
  }

  pickVoice();
  if (typeof synth.addEventListener === 'function') synth.addEventListener('voiceschanged', pickVoice);
  else synth.onvoiceschanged = pickVoice;
  // Einige Browser liefern die Stimmenliste verzögert
  var tries = 0;
  var poll = setInterval(function () {
    tries++;
    if (pickVoice() || tries > 10) clearInterval(poll);
  }, 400);

  /* ── Text aus <main> einsammeln ─────────────────────────────── */
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEMPLATE: 1, SVG: 1, IFRAME: 1, OBJECT: 1, CANVAS: 1,
               SELECT: 1, TEXTAREA: 1, INPUT: 1, BUTTON: 1, VIDEO: 1, AUDIO: 1, HEAD: 1 };
  var BLOCK = /^(P|DIV|SECTION|ARTICLE|ASIDE|HEADER|FOOTER|NAV|UL|OL|LI|H[1-6]|BLOCKQUOTE|FIGURE|FIGCAPTION|TABLE|TR|DD|DT|DL|FORM|DETAILS|SUMMARY|HR|ADDRESS|MAIN)$/;

  function collect() {
    var out = [];
    var buf = '';
    function flush() {
      var t = buf.replace(/\s+/g, ' ').trim();
      buf = '';
      if (!t) return;
      if (!/[.!?:;…]["“”')\]]*$/.test(t)) t += '.';
      out.push(t);
    }
    function walk(n) {
      if (n.nodeType === 3) { buf += n.nodeValue; return; } // Textknoten (Kommentare = Typ 8 werden ignoriert)
      if (n.nodeType !== 1) return;
      var tag = n.tagName.toUpperCase();
      if (tag === 'BR') { buf += ' '; return; }
      if (SKIP[tag]) return;
      if (n.hasAttribute('hidden') || n.getAttribute('aria-hidden') === 'true' || n.hasAttribute('data-no-speech')) return;
      var cs = window.getComputedStyle(n);
      if (cs.display === 'none' || cs.visibility === 'hidden') return;
      var block = BLOCK.test(tag);
      if (block) flush();
      for (var c = n.firstChild; c; c = c.nextSibling) walk(c);
      if (block) flush();
    }
    walk(main);
    flush();
    return out;
  }

  /* Absätze in handliche Stücke teilen (lange Äußerungen brechen in manchen Browsern ab) */
  function toChunks(paragraphs) {
    var res = [];
    var MAX = 200;
    paragraphs.forEach(function (p) {
      var sentences = p.match(/[^.!?…]+[.!?…]+["“”')\]]*\s*|[^.!?…]+$/g) || [p];
      var cur = '';
      sentences.forEach(function (s) {
        s = s.trim();
        if (!s) return;
        if (s.length > MAX) {
          if (cur) { res.push(cur); cur = ''; }
          var words = s.split(' ');
          var part = '';
          words.forEach(function (w) {
            if ((part + ' ' + w).length > MAX && part) { res.push(part); part = w; }
            else part = part ? part + ' ' + w : w;
          });
          if (part) res.push(part);
          return;
        }
        if ((cur + ' ' + s).trim().length > MAX) { res.push(cur); cur = s; }
        else cur = (cur + ' ' + s).trim();
      });
      if (cur) res.push(cur);
    });
    return res;
  }

  /* ── Oberfläche ─────────────────────────────────────────────── */
  function say(msg) { if (statusEl) { statusEl.textContent = ''; setTimeout(function () { statusEl.textContent = msg; }, 30); } }

  function render() {
    var playing = state === 'playing';
    var idle = state === 'idle';
    root.setAttribute('data-state', state);
    btnPlay.setAttribute('aria-label', idle ? 'Vorlesen starten' : (playing ? 'Vorlesen pausieren' : 'Vorlesen fortsetzen'));
    btnPlay.setAttribute('aria-pressed', playing ? 'true' : 'false');
    var hadFocus = document.activeElement === btnStop;
    btnStop.hidden = idle;
    if (idle && hadFocus) btnPlay.focus();
    updateOpen();
  }

  /* ── Auf-/Zuklappen (rein optisch, startet NIE die Wiedergabe) ──
     Vorrang hat der Wiedergabestatus: läuft die Vorlesung, bleibt die Leiste offen. */
  var wantOpen = false;   // durch Hover / Tippen / Tastatur angefordert
  var hovering = false;   // Maus befindet sich über dem Element
  var kbNav = false;      // letzte Interaktion per Tastatur
  var lastPointer = 'mouse';

  function updateOpen() {
    var open = state === 'playing' || wantOpen;
    root.classList.toggle('is-open', open);
    btnToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    btnToggle.setAttribute('aria-label', open ? 'Vorlesefunktion schließen' : 'Vorlesefunktion öffnen');
  }
  function setOpen(v) { wantOpen = v; updateOpen(); }
  function canCollapse() { return state !== 'playing'; }

  root.addEventListener('pointerenter', function (e) {
    if (e.pointerType !== 'mouse') return;      // keine künstlichen Hover-Zustände bei Touch/Stift
    hovering = true;
    setOpen(true);
  });
  root.addEventListener('pointerleave', function (e) {
    if (e.pointerType !== 'mouse') return;
    hovering = false;
    if (canCollapse() && !root.contains(document.activeElement && kbNav ? document.activeElement : null)) setOpen(false);
  });
  root.addEventListener('pointerdown', function (e) { lastPointer = e.pointerType; kbNav = false; });
  document.addEventListener('keydown', function (e) { if (e.key === 'Tab' || e.key.indexOf('Arrow') === 0) kbNav = true; }, true);

  btnToggle.addEventListener('click', function (e) {
    // Maus: Leiste ist durch Hover schon offen -> offen lassen. Touch/Tastatur: umschalten.
    if (lastPointer === 'mouse' && e.detail > 0 && hovering) { setOpen(true); return; }
    if (state === 'playing') { setOpen(true); return; }
    setOpen(!wantOpen);
  });

  root.addEventListener('focusin', function () { if (kbNav) setOpen(true); });
  root.addEventListener('focusout', function (e) {
    var next = e.relatedTarget;
    if (next && root.contains(next)) return;
    if (canCollapse() && !hovering) setOpen(false);
  });

  // Tippen/Klicken außerhalb schließt die Leiste – aber nie während der Wiedergabe
  document.addEventListener('pointerdown', function (e) {
    if (root.contains(e.target)) return;
    if (canCollapse()) { hovering = false; setOpen(false); }
  });

  /* ── Wiedergabe ─────────────────────────────────────────────── */
  function speakCurrent() {
    if (idx >= chunks.length) { state = 'idle'; idx = 0; wantOpen = hovering; render(); say('Vorlesen beendet.'); return; }
    var t = token;
    var u = new window.SpeechSynthesisUtterance(chunks[idx]);
    u.lang = 'de-DE';
    if (voice) u.voice = voice;
    u.rate = 0.95;
    u.onend = function () {
      if (t !== token || state !== 'playing') return;
      idx++;
      speakCurrent();
    };
    u.onerror = function (e) {
      if (t !== token) return;
      if (e && (e.error === 'canceled' || e.error === 'interrupted')) return;
      state = 'idle'; idx = 0; wantOpen = hovering; render(); say('Vorlesen nicht möglich.');
    };
    synth.speak(u);
  }

  function start() {
    var paragraphs = collect();
    chunks = toChunks(paragraphs);
    if (!chunks.length) { say('Auf dieser Seite wurde kein Text zum Vorlesen gefunden.'); return; }
    idx = 0;
    state = 'playing';
    token++;
    render();
    say('Vorlesen gestartet.');
    synth.cancel();
    var t = token;
    setTimeout(function () { if (t === token && state === 'playing') speakCurrent(); }, 60);
  }

  function pause() {
    state = 'paused';
    token++;
    synth.cancel(); // robuster als pause(): setzt beim Fortsetzen am aktuellen Satz an
    render();
    say('Pausiert.');
  }

  function resume() {
    state = 'playing';
    token++;
    render();
    say('Vorlesen fortgesetzt.');
    var t = token;
    setTimeout(function () { if (t === token && state === 'playing') speakCurrent(); }, 60);
  }

  function stop(silent) {
    state = 'idle';
    token++;
    idx = 0;
    synth.cancel();
    wantOpen = hovering;
    render();
    if (!silent) say('Vorlesen gestoppt.');
  }

  btnPlay.addEventListener('click', function () {
    if (state === 'idle') start();
    else if (state === 'playing') pause();
    else resume();
  });
  btnStop.addEventListener('click', function () { stop(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (state !== 'idle') stop(false);
    else if (wantOpen) { setOpen(false); }
  });
  window.addEventListener('pagehide', function () { synth.cancel(); });
  window.addEventListener('beforeunload', function () { synth.cancel(); });

  render();
})();
