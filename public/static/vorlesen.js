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
  var labelEl = document.getElementById('ttsPlayLabel');
  var iconEl = document.getElementById('ttsPlayIcon');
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
    labelEl.textContent = idle ? 'Seite vorlesen' : (playing ? 'Pause' : 'Fortsetzen');
    iconEl.className = 'fas ' + (idle || !playing ? 'fa-volume-up' : 'fa-pause');
    if (!idle && !playing) iconEl.className = 'fas fa-play';
    btnPlay.setAttribute('aria-pressed', playing ? 'true' : 'false');
    var hadFocus = document.activeElement === btnStop;
    btnStop.hidden = idle;
    if (idle && hadFocus) btnPlay.focus();
    root.classList.toggle('is-active', !idle);
  }

  /* ── Wiedergabe ─────────────────────────────────────────────── */
  function speakCurrent() {
    if (idx >= chunks.length) { state = 'idle'; idx = 0; render(); say('Vorlesen beendet.'); return; }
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
      state = 'idle'; idx = 0; render(); say('Vorlesen nicht möglich.');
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
    render();
    if (!silent) say('Vorlesen gestoppt.');
  }

  btnPlay.addEventListener('click', function () {
    if (state === 'idle') start();
    else if (state === 'playing') pause();
    else resume();
  });
  btnStop.addEventListener('click', function () { stop(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && state !== 'idle') stop(false); });
  window.addEventListener('pagehide', function () { synth.cancel(); });
  window.addEventListener('beforeunload', function () { synth.cancel(); });

  render();
})();
