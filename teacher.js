// The teacher player: a voice, code that lights up as she talks, and captions.
// The words, timings and highlights come from voice-data.js (see HOW-TO-EDIT.txt).
let stopTeacher = null;
function TEACHER(id) {
  const T = typeof VOICE === 'undefined' ? null : VOICE[id]; if (!T) return null;
  const clock = s => `${s / 60 | 0}:${String(s % 60 | 0).padStart(2, '0')}`;
  const box = el(`<section class="tch small" aria-label="Teacher explains"><div class="tch-top"><svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="#4c5fe0"/><path d="M10 48c1-10 7-14 14-14s13 4 14 14z" fill="#fff"/><circle cx="24" cy="21" r="9" fill="#ffd9bd"/><path d="M13 27c-2-13 4-18 11-18s13 5 11 18c-2-1-3-4-3-8-5 0-10-1-12-4-1 4-3 5-4 6 0 3-1 5-3 6z" fill="#7a3b1d"/></svg><div><h2 class="tch-h">Watch and listen first</h2><p>${clock(T.dur)}, AI voice, with captions</p></div><button class="btn tch-play" type="button">Play</button></div>
    <pre class="tch-code" aria-hidden="true"></pre><p class="tch-note" aria-hidden="true"></p><p class="tch-cap"></p>
    <div class="tch-bar"><input type="range" id="tch-pos" min="0" max="${T.dur}" step="0.1" value="0" aria-label="Position in the clip"><span class="tch-time">0:00</span><button class="btn alt tch-rate" type="button" aria-label="Speed: normal">1×</button></div>
    <details><summary>Read the words instead</summary><p>${esc(T.words.map(w => w[0]).join(' '))}</p></details><p class="tch-ai">The voice is AI-made, using ElevenLabs.</p></section>`);
  const $ = s => box.querySelector(s), code = $('.tch-code'), cap = $('.tch-cap'), note = $('.tch-note'), pos = $('#tch-pos'), play = $('.tch-play'), rate = $('.tch-rate'), au = new Audio();
  au.preload = 'none'; let ready = null, frame = -1, line = -1, raf = 0, dead = false, url = '';
  // group the words into short caption lines, ending at a full stop or about 9 words
  const caps = []; let cur = [];
  T.words.forEach((w, i) => { cur.push(i); if (/[.?!]$/.test(w[0]) && cur.length > 3 || cur.length > 9) { caps.push(cur); cur = []; } }); if (cur.length) caps.push(cur);
  const load = () => ready ??= fetch(T.src).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => { url = URL.createObjectURL(b); au.src = url; }).catch(() => { au.src = T.src; });
  function show(t) {
    let f = 0; T.frames.forEach((x, i) => { if (t >= x.t - .12) f = i; });
    if (f !== frame) {
      frame = f; const F = T.frames[f], src = F.code ?? T.code, marks = [];
      for (const h of F.hi || []) { const [s, n = 1] = Array.isArray(h) ? h : [h]; let at = -1; for (let k = 0; k < n; k++) at = src.indexOf(s, at + 1); if (at >= 0) marks.push([at, at + s.length]); }
      let out = '', i = 0; for (const [a, b] of marks.sort((x, y) => x[0] - y[0])) { out += esc(src.slice(i, a)) + `<mark>${esc(src.slice(a, b))}</mark>`; i = b; }
      code.innerHTML = out + esc(src.slice(i)); code.classList.toggle('dim', marks.length > 0); note.textContent = F.note || '';
    }
    let c = 0; caps.forEach((g, i) => { if (t >= T.words[g[0]][1] - .1) c = i; });
    if (c !== line) { line = c; cap.innerHTML = caps[c].map(i => `<span data-i="${i}">${esc(T.words[i][0])}</span>`).join(' '); }
    cap.querySelectorAll('span').forEach(s => s.classList.toggle('on', t >= T.words[s.dataset.i][1] - .05));
    if (document.activeElement !== pos || !au.paused) pos.value = t; pos.setAttribute('aria-valuetext', clock(t)); $('.tch-time').textContent = clock(t);
  }
  const tick = () => { show(au.currentTime); if (!au.paused && !dead) raf = requestAnimationFrame(tick); };
  const label = () => { play.textContent = !au.paused ? 'Pause' : au.ended ? 'Play again' : 'Play'; };
  play.onclick = async () => {
    box.classList.remove('small'); // the card stays short until the first Play
    if (!au.paused) { au.pause(); return; }
    play.disabled = true; await load(); play.disabled = false; if (dead) return;
    if (+pos.value && Math.abs(au.currentTime - pos.value) > .3 && !au.ended) au.currentTime = +pos.value;
    au.playbackRate = parseFloat(rate.textContent); try { await au.play(); } catch { cap.textContent = 'The sound could not play. You can read the words below.'; $('details').open = true; }
  };
  au.onplay = () => { label(); tick(); }; au.onpause = au.onended = () => { label(); show(au.currentTime); };
  pos.oninput = () => { if (au.readyState) au.currentTime = +pos.value; show(+pos.value); };
  rate.onclick = () => { const R = [1, 1.25, .75], r = R[(R.indexOf(parseFloat(rate.textContent)) + 1) % 3]; rate.textContent = r + '×'; rate.setAttribute('aria-label', `Speed: ${r === 1 ? 'normal' : r < 1 ? 'slow' : 'fast'}`); au.playbackRate = r; };
  stopTeacher?.(); stopTeacher = () => { dead = true; cancelAnimationFrame(raf); au.pause(); au.removeAttribute('src'); if (url) URL.revokeObjectURL(url); stopTeacher = null; };
  show(0); return box;
}
