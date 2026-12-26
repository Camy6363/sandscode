// Arcade games: Bit Drop, Bug Hunt, The Missing Dumpling (SQL) and Trace Race.
// Each is added to GAMES. Private code stays inside this block. Styles use the prefix ar-.
{
document.head.append(el(`<style>
.ar{--ar-font:Lexend,"Segoe UI",system-ui,sans-serif;container-type:inline-size;scroll-margin-top:12px;outline:0}
.ar h2,.ar h3{margin:0}.ar h2{font-size:26px}.ar h3{font-size:18px}.ar p{margin:8px 0}
.ar-in{max-width:780px}.ar-in>*+*{margin-top:16px}
.ar-card{background:var(--panel);border-radius:16px;padding:clamp(16px,3cqi,26px)}
.ar-card ol{margin:10px 0;padding-left:22px}.ar-card li{margin:6px 0;max-width:62ch}
.ar-set{border:0;padding:0;margin:18px 0 0}.ar-set legend{padding:0;font-weight:600;margin-bottom:8px}
.ar-opts{display:flex;flex-wrap:wrap;gap:8px}
.ar-opts label{position:relative;display:flex}
.ar-opts input{position:absolute;opacity:0;inset:0;width:100%;height:100%;margin:0;cursor:pointer}
.ar-opts span{display:flex;align-items:center;min-height:44px;padding:6px 16px;border-radius:10px;border:1px solid var(--line);background:var(--bg);font-size:15px;line-height:1.35}
.ar-opts input:checked+span{background:var(--blue);border-color:var(--blue);color:#fff}
.ar-opts input:disabled{cursor:default}.ar-opts input:disabled+span{color:var(--soft);border-style:dashed}
.ar-opts input:focus-visible+span{outline:3px solid var(--orange);outline-offset:2px}
.ar-hud{display:flex;flex-wrap:wrap;gap:8px 20px;align-items:center}
.ar-hud b{font-variant-numeric:tabular-nums}.ar-hud .ar-lv{flex:1 1 170px;font-weight:600}
.ar-hud .btn{padding:6px 14px}
.ar-say{min-height:52px;font-weight:500;margin:10px 0 0!important}.ar-say:empty{display:none}.ar-field+.ar-say:empty{display:block}
.ar-time{height:8px;border-radius:9px;background:var(--line);overflow:hidden}.ar-time i{display:block;height:100%;background:var(--orange);transform-origin:left}
.ar-field{position:relative;height:230px;border-radius:14px;background:var(--panel);border-bottom:6px solid var(--orange);overflow:hidden}
.ar-num{position:absolute;top:0;width:33.33%;display:grid;place-items:center;will-change:transform}
.ar-num b{display:block;background:var(--blue);color:#fff;border-radius:10px;padding:6px 8px;font-weight:600;font-size:26px;line-height:1.25;font-variant-numeric:tabular-nums;white-space:nowrap}
.ar-num b.ar-b{font:500 clamp(14px,2.6cqi,19px)/1.5 "Fira Code",Consolas,monospace}
.ar-num.ar-low b{background:#a83a17}
.ar-bits{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:5px;text-align:center}
.ar-bits small{color:var(--soft);font-size:14px;font-variant-numeric:tabular-nums}
.ar-bits button{border:2px solid var(--line);background:var(--bg);border-radius:10px;min-height:60px;padding:0;font-size:26px;font-weight:600;cursor:pointer;touch-action:manipulation}
.ar-bits button.on{background:var(--blue);border-color:var(--blue);color:#fff}
.ar-type{font:600 28px/48px "Fira Code",Consolas,monospace;min-height:52px;border:2px solid var(--line);border-radius:10px;text-align:center;background:var(--bg)}
.ar-pad{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}
.ar-pad button{min-height:50px;border:1px solid var(--line);border-radius:10px;background:var(--panel);font-weight:600;font-size:20px;padding:0;cursor:pointer;touch-action:manipulation}
.ar-pad button.ar-go{background:var(--blue);color:#fff;font-size:15px}.ar-pad button.ar-del{font-size:15px}
.ar-code{background:#12173c;color:#eef1ff;border:1px solid #333d80;border-radius:14px;padding:8px 0;font:15px/1.5 "Fira Code",Consolas,monospace;font-variant-ligatures:none;overflow:hidden}
.ar-ln{display:grid;grid-template-columns:38px minmax(0,1fr);width:100%;min-height:44px;align-items:center;border:0;background:none;color:inherit;font:inherit;text-align:left;padding:3px 10px 3px 0;white-space:pre-wrap;overflow-wrap:anywhere}
.ar-ln i{font-style:normal;color:#a4afe0;text-align:right;padding-right:12px;font-size:13px}
button.ar-ln{cursor:pointer}button.ar-ln:hover:enabled{background:#232b66}button.ar-ln:focus-visible{outline-offset:-3px}
.ar-ln.ar-hit{background:#1c4a3a}.ar-ln.ar-miss{background:#4a2030}
.ar-ln em{grid-column:2;font:500 13px/1.4 var(--ar-font);color:#ffd9a8}
.ar-prog .ar-ln{min-height:27px}
.ar-code .k{color:#8fb8ff}.ar-code .s{color:#ffc48a}.ar-code .c{color:#aab3dd}.ar-code .n{color:#a6e8c4}.ar-code .f{color:#d6b8ff}
.ar-run{background:#0b0f2b;color:#eef1ff;border-radius:12px;padding:12px 16px;font:14px/1.6 "Fira Code",Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere}
.ar-run .err{color:#ffaba3}
.ar-kinds{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(200px,100%),1fr));gap:8px;margin-top:10px}
.ar-kinds button{min-height:56px;text-align:left;border:2px solid var(--line);background:var(--bg);border-radius:12px;padding:8px 14px;cursor:pointer}
.ar-kinds small{display:block;color:var(--soft);line-height:1.4}.ar-kinds button:hover{border-color:var(--blue)}
.ar-lane{position:relative;height:46px;border-bottom:2px dashed var(--line);margin-right:86px}
.ar-lane i{position:absolute;top:6px;display:flex;align-items:center;height:34px;padding:0 12px;width:82px;justify-content:center;border-radius:8px 17px 17px 8px;font-style:normal;font-weight:600;font-size:14px;transition:left .4s}
.ar-you{background:var(--blue);color:#fff}.ar-pace{background:#a83a17;color:#fff}
.ar-track{border-right:8px double var(--ink);padding-right:2px;overflow:hidden}
.ar-ans{display:flex;flex-wrap:wrap;gap:10px;align-items:end}.ar-ans label{flex:1 1 200px;font-weight:600}
.ar-ans input{display:block;width:100%;height:50px;margin-top:6px;border:2px solid var(--line);border-radius:10px;background:var(--bg);padding:0 14px;font:500 20px "Fira Code",Consolas,monospace}
.ar-ans .btn{min-height:50px;flex:0 1 130px}
.ar-tab{overflow-x:auto}.ar-tab table{margin:8px 0;width:auto;font-family:"Fira Code",Consolas,monospace;font-size:14px}.ar-tab th{background:var(--line)}
.ar-case{display:grid;gap:22px}@container (min-width:900px){.ar-case{grid-template-columns:minmax(0,1fr) 330px;align-items:start}}
.ar-case .ed{margin:14px 0}
.ar-sus{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:6px}
.ar-sus button{min-height:44px;border:1px solid var(--line);background:var(--bg);border-radius:8px;cursor:pointer;padding:4px;font-size:15px}
.ar-sus button.x{text-decoration:line-through;color:var(--soft);background:none;border-style:dashed}
.ar-notes details{border-top:1px solid var(--line)}.ar-notes summary{min-height:44px;padding:9px 0;cursor:pointer;font-weight:500}
.ar-hint{background:var(--warn);border-radius:12px;padding:10px 16px}.ar-hint pre{margin:6px 0;font:14px/1.6 "Fira Code",Consolas,monospace;white-space:pre-wrap}
.ar-big{font-size:clamp(28px,6cqi,42px);font-weight:700;line-height:1.2}
@container (max-width:420px){.ar-code{font-size:13px}.ar-ln{grid-template-columns:30px minmax(0,1fr)}.ar-ln i{padding-right:9px}.ar-pad button.ar-del{font-size:13px}}
</style>`));

const pick = a => a[rnd(0, a.length - 1)];
const icon = d => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const calmFirst = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const typing = e => e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('input,textarea,select');

// One screen of a game. stop() ends its clock and removes its listeners.
function session() {
  const off = []; let dead = false, id = 0;
  return {
    paused: false,
    clock(fn) { let last; const f = t => { if (dead) return; const dt = Math.min(100, t - (last ?? t)) / 1000; last = t; if (!this.paused) fn(dt); if (!dead) id = requestAnimationFrame(f); }; id = requestAnimationFrame(f); },
    keys(fn) { document.addEventListener('keydown', fn); off.push(() => document.removeEventListener('keydown', fn)); },
    stop() { dead = true; cancelAnimationFrame(id); off.forEach(f => f()); },
    get dead() { return dead; }
  };
}

// Shared start screen, score line, pause and end screen.
function cabinet(box, G) {
  const key = 'ar-' + G.id, root = el('<div class="ar" tabindex="-1"></div>'); let cur = null; box.append(root);
  const save = () => ({top: 1, best: 0, calm: 0, timer: !calmFirst(), ...store.get(key, {})});
  const put = o => store.set(key, {...save(), ...o});
  const screen = (...kids) => { cur?.stop(); cur = session(); const d = el('<div class="ar-in"></div>'); d.append(...kids); root.replaceChildren(d); return cur; };
  const radios = (name, legend, list, on) => `<fieldset class="ar-set"><legend>${legend}</legend><div class="ar-opts">${list.map(([v, t, no]) => `<label><input type="radio" name="ar-${name}" value="${v}" ${v === on ? 'checked' : ''} ${no ? 'disabled' : ''}><span>${t}${no ? ' (locked)' : ''}</span></label>`).join('')}</div></fieldset>`;
  const C = {
    root, save, put, screen,
    start() {
      const s = save(), m = G.modes?.some(x => x[0] === s.mode) ? s.mode : G.modes?.[0][0];
      const c = el(`<form class="ar-card"><h2>How to play</h2><ol>${G.steps.map(x => `<li>${inline(x)}</li>`).join('')}</ol>
        ${G.modes ? radios('mode', 'Game', G.modes, m) : ''}
        ${radios('level', 'Start at level', G.levels.map((n, i) => [i + 1, `${i + 1}. ${n}`, i + 1 > s.top]), Math.min(s.top, G.levels.length))}
        ${radios('timer', 'Clock', [[1, 'Timed'], [0, 'No timer']], +!!s.timer)}
        <p>${G.calmNote}</p><p>${s.best || s.calm ? `Best score: <b>${s.best || 'none yet'}</b> timed, <b>${s.calm || 'none yet'}</b> with no timer.` : 'No best score yet.'}</p>
        <button class="btn">Start</button></form>`);
      c.onsubmit = e => {
        e.preventDefault(); const v = n => c.querySelector(`[name=ar-${n}]:checked`)?.value;
        const o = {mode: v('mode'), level: +v('level'), timed: v('timer') === '1', score: 0}; put({timer: o.timed, mode: o.mode}); C.o = o; G.go(C, o); C.show();
      };
      screen(c);
    },
    show() { (root.querySelector('.ar-ans input') || root).focus({preventScroll: true}); root.scrollIntoView({block: 'start'}); },
    hud(o, lives) {
      const h = el(`<div class="ar-hud"><span class="ar-lv">Level ${o.level}: ${G.levels[o.level - 1]}</span><span>Score <b class="sc"></b></span>${lives ? '<span>Lives <b class="li"></b></span>' : ''}<span class="row">${o.timed ? '<button class="btn alt pa" type="button">Pause</button>' : ''}<button class="btn alt qu" type="button">Quit</button></span></div>`);
      h.set = l => { h.querySelector('.sc').textContent = o.score; if (lives) h.querySelector('.li').textContent = l; };
      h.querySelector('.qu').onclick = () => { C.start(); C.show(); };
      const pa = h.querySelector('.pa'); if (pa) pa.onclick = () => {
        const S = cur, body = h.nextElementSibling; if (S.paused && !S.held) return; S.held = !S.held; S.paused = S.held; pa.textContent = S.held ? 'Carry on' : 'Pause'; body.hidden = S.held;
      };
      return h;
    },
    panel(title, html, button, next) { // a stop between levels, or an explanation
      const p = el(`<div class="ar-card" role="status"><h2>${title}</h2>${html}<div class="row" style="margin-top:14px"><button class="btn" type="button">${button}</button></div></div>`);
      p.querySelector('.btn').onclick = next; return p;
    },
    levelDone(o, html) {
      if (o.level >= G.levels.length) return C.end(o, 'You cleared every level', html);
      put({top: Math.max(save().top, o.level + 1)}); o.level++;
      const p = C.panel(`Level ${o.level - 1} clear`, `${html}<p>Score so far: <b>${o.score}</b>. Next is level ${o.level}: ${G.levels[o.level - 1]}.</p>`, 'Next level', () => { G.go(C, o); C.show(); });
      screen(p); C.show(); p.querySelector('.btn').focus({preventScroll: true});
    },
    end(o, title, html) {
      const s = save(), k = o.timed ? 'best' : 'calm', top = o.score > s[k]; if (top) put({[k]: o.score});
      const p = C.panel(title, `<p class="ar-big">${o.score} points</p><p>${top ? 'That is your new best score.' : `Your best is ${s[k]}.`} You reached level ${o.level}.</p>${html}<p>${inline(G.learn)}</p>`, 'Play again', () => { C.start(); C.show(); });
      screen(p); C.show(); p.querySelector('.btn').focus({preventScroll: true});
    },
    stop() { cur?.stop(); }
  };
  C.start(); return C;
}
const playWith = G => box => { const C = cabinet(box, G); return C.stop; };

// ================= 1. Bit Drop =================
{
const PV = [128, 64, 32, 16, 8, 4, 2, 1], MAX = [15, 31, 63, 127, 255, 255, 255, 255], FALL = [26, 26, 26, 28, 26, 24, 20, 16], MANY = [1, 1, 1, 2, 2, 2, 2, 3], EACH = 6;
const G = {
  id: 'bit-drop', learn: 'Need a reminder? Read [Binary to denary](#cs-binary-to-denary) and [Denary to binary](#cs-denary-to-binary).',
  levels: ['Up to 15', 'Up to 31', 'Up to 63', 'Up to 127', 'All 8 bits', 'No place values', 'Faster', 'Full speed'],
  modes: [['bits', 'Number to binary'], ['nums', 'Binary to number'], ['mix', 'Swap each level']],
  calmNote: 'With no timer, nothing falls. You can take as long as you like.',
  steps: ['A number falls. Match it before it lands. You have 3 lives on each level.', '**Number to binary:** tap the 8 bits, or press keys 1 to 8. The number is caught as soon as your bits match it.', '**Binary to number:** type the number, then press Enter or tap Send.', `Catch ${EACH} to clear the level. You get extra points for flipping only the bits you need.`],
  go(C, o) {
    const L = o.level - 1, rev = o.mode === 'nums' || (o.mode === 'mix' && L % 2 === 1), still = calmFirst();
    let lives = 3, got = 0, sent = 0, bits = 0, flips = 0, typed = '', wait = 0; const falling = [];
    const hud = C.hud(o, true), body = el(`<div class="ar-in"><div class="ar-field" role="img" aria-label="Falling numbers"></div><p class="ar-say" role="status"></p><div class="ar-ctl ar-in"></div></div>`);
    const S = C.screen(hud, body), field = body.querySelector('.ar-field'), say = body.querySelector('.ar-say'), ctl = body.querySelector('.ar-ctl');
    const heads = L < 5 ? PV.map(v => `<small>${v}</small>`).join('') : '';
    const why = n => `${n} = ${sumOf(n)}, which is ${bin8(n)}.`;
    let draw;
    if (rev) {
      ctl.append(el(`<div>${heads ? `<div class="ar-bits" aria-label="Place values">${heads}</div>` : ''}<div class="ar-type" aria-label="Your number" style="margin-top:8px"></div></div>`));
      const pad = el(`<div class="ar-pad">${[1, 2, 3, 4, 5].map(k => `<button type="button" data-k="${k}">${k}</button>`).join('')}<button type="button" class="ar-del" data-k="Backspace">Delete</button>${[6, 7, 8, 9, 0].map(k => `<button type="button" data-k="${k}">${k}</button>`).join('')}<button type="button" class="ar-go" data-k="Enter">Send</button></div>`);
      pad.onmousedown = e => e.preventDefault(); pad.onclick = e => e.target.dataset.k && press(e.target.dataset.k); ctl.append(pad);
      draw = () => { ctl.querySelector('.ar-type').textContent = typed || '\u00a0'; };
    } else {
      const g = el(`<div class="ar-bits">${heads}${PV.map((v, i) => `<button type="button" data-k="${i + 1}"></button>`).join('')}</div>`), sum = el('<p></p>');
      g.onmousedown = e => e.preventDefault(); g.onclick = e => e.target.dataset.k && press(e.target.dataset.k); ctl.append(g); if (L < 2) ctl.append(sum);
      draw = () => { g.querySelectorAll('button').forEach((b, i) => { const on = !!(bits & PV[i]); b.textContent = +on; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', L < 5 ? `Bit worth ${PV[i]}` : `Bit ${i + 1} from the left`); }); sum.innerHTML = `Your bits make <b>${bits}</b>.`; };
    }
    if (!o.timed) { const b = el('<button class="btn alt" type="button">Show me (costs a life)</button>'); b.onclick = () => falling[0] && !S.paused && miss(falling[0]); ctl.append(b); }
    function press(k) {
      if (S.paused || S.dead) return;
      if (rev) {
        if (/^\d$/.test(k)) { if (typed.length < 3) typed += k; }
        else if (k === 'Backspace') typed = typed.slice(0, -1);
        else if (k === 'Enter' && typed && falling.length) {
          const f = falling.find(x => x.n === +typed);
          if (f) caught(f, 5);
          else { say.innerHTML = `<span class="no">${+typed} does not match.</span> ${o.timed ? 'The number drops a little. ' : 'That costs a life. '}Add up the place values that have a 1.`; typed = ''; if (o.timed) falling.forEach(x => { x.y = Math.min(.97, x.y + .12); }); else { lives--; hud.set(lives); if (!lives) miss(falling[0], true); } }
        }
      } else { bits ^= PV[k - 1]; flips++; const f = falling.find(x => x.n === bits); draw(); if (f) caught(f, flips === [...bin8(f.n)].filter(x => x === '1').length ? 5 : 0); }
      if (!S.dead) draw();
    }
    function caught(f, bonus) {
      const pts = 10 + bonus + (o.timed ? Math.floor((1 - f.y) * 10) : 0); o.score += pts; got++; drop(f); bits = flips = 0; typed = ''; hud.set(lives);
      say.innerHTML = `<span class="ok">Caught, ${pts} points${bonus && !rev ? ' with no wasted flips' : ''}.</span> ${why(f.n)}`;
      if (got >= EACH) C.levelDone(o, `<p>You caught ${got} numbers with ${lives} ${lives === 1 ? 'life' : 'lives'} left.</p>`); else wait = .5;
    }
    const drop = f => { f.e.remove(); falling.splice(falling.indexOf(f), 1); };
    function miss(f, paid) {
      if (!paid) lives--; hud.set(lives); drop(f); bits = flips = 0; typed = ''; draw();
      const text = `<p>${f.n} is made from ${sumOf(f.n)}.</p><p class="mono ar-big">${bin8(f.n)}</p><p>You have caught ${got} of ${EACH}.</p>`;
      if (lives <= 0) return C.end(o, 'Out of lives', text);
      S.paused = true; body.hidden = true; const p = C.panel(paid ? 'Here is how it works' : 'That one got away', text, 'Carry on', () => { p.remove(); body.hidden = false; S.paused = false; wait = .3; say.textContent = ''; C.root.focus({preventScroll: true}); });
      body.before(p); p.querySelector('.btn').focus({preventScroll: true});
    }
    function add() {
      let n; do n = rnd(L > 3 ? 20 : 1, MAX[L]); while (n === o.last || falling.some(x => x.n === n)); o.last = n;
      const free = [0, 1, 2].filter(i => !falling.some(x => x.lane === i)), f = {n, y: o.timed ? 0 : .42, lane: o.timed ? pick(free) : 1};
      f.e = el(`<div class="ar-num" style="left:${f.lane * 33.33}%"><b class="${rev ? 'ar-b' : ''}">${rev ? bin8(n).replace(/(....)/, '$1 ') : n}</b></div>`); falling.push(f); field.append(f.e); sent++; place(f);
      if (!say.textContent) say.textContent = rev ? 'What number is this?' : `Make ${n} with your bits.`;
    }
    const place = f => { const y = still ? Math.floor(f.y * 12) / 12 : f.y; f.e.style.transform = `translateY(${y * (field.clientHeight - 46)}px)`; f.e.classList.toggle('ar-low', o.timed && f.y > .7); };
    let gap = 0;
    S.clock(dt => {
      wait -= dt; gap -= dt; const many = o.timed ? MANY[L] : 1;
      if (wait <= 0 && got + falling.length < EACH && falling.length < many && (gap <= 0 || !falling.length)) { add(); gap = FALL[L] / many; }
      if (o.timed) for (const f of [...falling]) { f.y += dt / FALL[L]; if (f.y >= 1) { miss(f); break; } place(f); }
    });
    S.keys(e => { if (typing(e) || S.paused) return; if (rev ? /^\d$|^Backspace$/.test(e.key) || (e.key === 'Enter' && !e.target.closest('button')) : /^[1-8]$/.test(e.key)) { e.preventDefault(); press(e.key); } });
    hud.set(lives); draw();
  }
};
GAMES.push({id: G.id, name: 'Bit Drop', sum: 'Flip 8 bits to catch falling numbers, or read binary before it lands.', how: 'Match each falling number in binary before it reaches the ground.', topics: ['cs'], icon: icon('<path d="M24 5v14M18 14l6 6 6-6"/><rect x="5" y="28" width="11" height="14" rx="2.5"/><rect x="18.5" y="28" width="11" height="14" rx="2.5"/><rect x="32" y="28" width="11" height="14" rx="2.5"/><path d="M10.5 32v6M37.5 32v6"/><circle cx="24" cy="35" r="2.6"/>'), play: playWith(G)});
}

// ================= 2. Bug Hunt =================
// n: line with the bug, also: another line that is fair to choose, k: S syntax, E execution, L logic,
// fix: the corrected line n, i: inputs used for the test run.
{
const BUGS = [
[ // level 1: short programs
{t: 'Greet Skye, then display a welcome message.', c: 'name = "Skye"\nprint("Hello", name\nprint("Welcome to the club")', n: 2, k: 'S', fix: 'print("Hello", name)', w: 'The closing bracket is missing, so not even line 1 runs. The error message may name line 3, because Python only notices when it gets there.'},
{t: 'Tell anyone aged 12 or over that they can ride.', c: 'age = 15\nif age >= 12\n    print("You can ride")', n: 2, k: 'S', fix: 'if age >= 12:', w: 'An if line must end with a colon.'},
{t: 'Add a bonus of 5 to the score and display it.', c: 'score = 10\nscore = score + 5\nprint("Score:", scor)', n: 3, k: 'E', fix: 'print("Score:", score)', w: 'The first two lines run. Then Python meets the name scor, which was never given a value, and crashes.'},
{t: 'Display the perimeter of a rectangle. It should be 26.', c: 'length = 8\nwidth = 5\nperimeter = length + width * 2\nprint("Perimeter:", perimeter)', n: 3, k: 'L', fix: 'perimeter = (length + width) * 2', w: 'Multiplying happens before adding, so the program displays 18. Brackets make it add first.'},
{t: 'Display the name of a town.', c: 'town = "Oban\nprint("Next stop:", town)', n: 1, k: 'S', fix: 'town = "Oban"', w: 'The string has no closing quotation mark, so the code breaks the rules of the language.'},
{t: 'Join a message and a total together.', c: 'total = 4 * 5\nprint("Total: " + total)\nprint("Thank you")', n: 2, k: 'E', fix: 'print("Total: " + str(total))', w: 'The + sign cannot join a string to an integer. The program starts, then crashes. Use str() to turn the number into text.'},
{t: 'Display the average of two numbers. It should be 8.', c: 'first = 6\nsecond = 10\naverage = first + second / 2\nprint("Average:", average)', n: 3, k: 'L', fix: 'average = (first + second) / 2', w: 'Dividing happens before adding, so only the second number is halved. The program displays 11.'}
],
[ // level 2: inputs and decisions
{t: 'People aged 12 or over can go on the ride.', c: 'age = int(input("Age? "))\nif age > 12:\n    print("You can ride")\nelse:\n    print("Too young")', i: ['12'], n: 2, k: 'L', fix: 'if age >= 12:', w: 'Someone who is exactly 12 is told they are too young. "12 or over" needs >=.'},
{t: 'Open the safe when the code is 1234.', c: 'code = int(input("Code? "))\nif code = 1234:\n    print("Open")\nelse:\n    print("Locked")', i: ['1234'], n: 2, k: 'S', fix: 'if code == 1234:', w: 'One = stores a value. Comparing two values needs ==.'},
{t: 'Ask for an age and display the age next year.', c: 'age = input("Age? ")\nnext_year = age + 1\nprint("Next year:", next_year)', i: ['15'], n: 1, also: 2, k: 'E', fix: 'age = int(input("Age? "))', w: 'input() gives a string, so adding 1 to it on line 2 crashes. Convert the input to an integer on line 1.'},
{t: 'Accept a mark only if it is from 0 to 100.', c: 'mark = int(input("Mark? "))\nif mark >= 0 or mark <= 100:\n    print("Valid")\nelse:\n    print("Not valid")', i: ['150'], n: 2, k: 'L', fix: 'if mark >= 0 and mark <= 100:', w: 'With or, only one part has to be true, so 150 is called valid. Both parts must be true, so use and.'},
{t: 'Give a warning when it is cold.', c: 'temp = 3\nif temp < 5:\nprint("Wear a coat")\nprint("Have a good day")', n: 3, k: 'S', fix: '    print("Wear a coat")', w: 'The line inside the if must be indented. Python needs this to understand the code.'},
{t: 'Ask for a price such as 4.50 and add £1 delivery.', c: 'price = int(input("Price? "))\ntotal = price + 1\nprint("Total:", total)', i: ['4.50'], n: 1, k: 'E', fix: 'price = float(input("Price? "))', w: 'int() cannot convert the text "4.50", so the program crashes while it is running. A real number needs float().'},
{t: 'Display the winning team. The higher score wins.', c: 'reds = 3\nblues = 1\nif reds < blues:\n    print("Reds win")\nelse:\n    print("Blues win or draw")', n: 3, k: 'L', fix: 'if reds > blues:', w: 'The comparison is the wrong way round. Reds have more points, but the program does not say they won.'}
],
[ // level 3: loops
{t: 'Display the numbers 1 to 5.', c: 'print("Counting")\nfor number in range(1, 5):\n    print(number)\nprint("Done")', n: 2, k: 'L', fix: 'for number in range(1, 6):', w: 'range stops before its second number, so the program displays only 1 to 4.'},
{t: 'Add up three numbers from the user.', c: 'total = 0\nfor i in range(3):\n    number = int(input("Number? "))\n    total = number\nprint("Total:", total)', i: ['4', '5', '6'], n: 4, k: 'L', fix: '    total = total + number', w: 'Each number replaces the last one, so the total is 6 and not 15. A running total must add to itself.'},
{t: 'Take away a life until there are none left.', c: 'lives = 3\nwhlie lives > 0:\n    print("Lives:", lives)\n    lives = lives - 1\nprint("Game over")', n: 2, k: 'S', fix: 'while lives > 0:', w: 'The keyword while is spelled wrongly, so Python cannot translate the line.'},
{t: 'Display Lap 0, Lap 1 and Lap 2.', c: 'print("Race started")\nfor i in range(3):\n    print("Lap", lap)\nprint("Race over")', n: 3, k: 'E', fix: '    print("Lap", i)', w: 'The loop variable is i. The name lap has no value, so the program crashes after the first message.'},
{t: 'Keep asking until the mark is from 0 to 100.', c: 'mark = int(input("Mark? "))\nwhile mark < 0 and mark > 100:\n    print("Not valid")\n    mark = int(input("Mark? "))\nprint("Mark saved:", mark)', i: ['150', '60'], n: 2, k: 'L', fix: 'while mark < 0 or mark > 100:', w: 'No mark can be below 0 and above 100 at once, so the loop never runs and 150 is saved. Use or.'},
{t: 'Display a message and a number four times.', c: 'for i in range(4):\n    print("Count" i)\nprint("Finished")', n: 2, k: 'S', fix: '    print("Count", i)', w: 'There must be a comma between two items inside print.'},
{t: 'Count down 3, 2, 1, then display Go.', c: 'count = 3\nwhile count > 1:\n    print(count)\n    count = count - 1\nprint("Go")', n: 2, k: 'L', fix: 'while count > 0:', w: 'The loop stops when count is 1, so 1 is never displayed.'},
{t: 'Share 60 sweets between 1, 2, 3, 4 and 5 people.', c: 'sweets = 60\nfor people in range(5):\n    share = sweets / people\n    print(people, "get", share)', n: 2, also: 3, k: 'E', fix: 'for people in range(1, 6):', w: 'range(5) starts at 0, so line 3 divides by zero and the program crashes. Start the range at 1.'}
],
[ // level 4: arrays and standard algorithms
{t: 'Display the last name in the array.', c: 'names = ["Isla", "Finn", "Ava", "Rory"]\nprint("Names loaded")\nprint("Last:", names[4])', n: 3, k: 'E', fix: 'print("Last:", names[3])', w: 'Indexes start at 0, so four names use 0 to 3. Index 4 does not exist and the program crashes.'},
{t: 'Display the total of five marks.', c: 'marks = [5, 7, 6, 9, 8]\ntotal = 0\nfor i in range(6):\n    total = total + marks[i]\nprint("Total:", total)', n: 3, also: 4, k: 'E', fix: 'for i in range(5):', w: 'The loop goes round 6 times but there are only 5 marks. On the last pass marks[5] does not exist.'},
{t: 'Display the average of five marks. It should be 7.', c: 'marks = [5, 7, 6, 9, 8]\ntotal = 0\nfor i in range(5):\n    total = total + marks[i]\naverage = total / 4\nprint("Average:", average)', n: 5, k: 'L', fix: 'average = total / 5', w: 'There are five marks, so the total must be divided by 5. The program displays 8.75.'},
{t: 'Display every name in the array.', c: 'names = ["Isla", "Finn", "Ava"]\nprint("Team list")\nfor i in range(3):\n    print(i)', n: 4, k: 'L', fix: '    print(names[i])', w: 'It displays the index numbers 0, 1 and 2. To get the value stored there, use names[i].'},
{t: 'Count how many marks are 50 or more.', c: 'marks = [62, 41, 50, 78]\ncount = 0\nfor i in range(4):\n    if marks[i] >= 50:\n        count = count + marks[i]\nprint("Passes:", count)', n: 5, k: 'L', fix: '        count = count + 1', w: 'It adds the marks together and displays 190. To count, add 1 each time. The answer should be 3.'},
{t: 'Display the total rainfall for four days.', c: 'rain = [5, 7 0, 9]\ntotal = 0\nfor i in range(4):\n    total = total + rain[i]\nprint("Total:", total)', n: 1, k: 'S', fix: 'rain = [5, 7, 0, 9]', w: 'A comma is missing between 7 and 0. Every value in an array needs a comma after it, except the last.'},
{t: 'Add up the price of three items.', c: 'total = 0\nfor i in range(3):\n    price = int(input("Price? "))\n    total = total + i\nprint("Total:", total)', i: ['10', '20', '5'], n: 4, k: 'L', fix: '    total = total + price', w: 'It adds the loop counter (0, 1, 2) and displays 3. It should add the price each time and display 35.'},
{t: 'Display the first and second names.', c: 'names = ["Isla", "Finn", "Ava"]\nprint("First:", names[0)\nprint("Second:", names[1])', n: 2, k: 'S', fix: 'print("First:", names[0])', w: 'The square bracket after 0 is never closed, so the program cannot be translated.'},
{t: 'Display the total number of goals.', c: 'goals = [2, 0, 3, 1]\ntotal = 0\nfor i in range(4):\n    total = total + goals\nprint("Goals:", total)', n: 4, k: 'E', fix: '    total = total + goals[i]', w: 'This tries to add the whole array to a number, which crashes. Use goals[i] to get one value.'}
]];
const KIND = {S: ['Syntax', 'It breaks the language rules, so nothing runs'], E: ['Execution', 'It starts, then crashes'], L: ['Logic', 'It runs, but the result is wrong']};
const EACH = 6, SECS = 90;
const line = (s, i, tag = 'div', extra = '') => `<${tag} class="ar-ln" ${extra}><i>${i + 1}</i><span>${paint(s, 'py')}</span></${tag}>`;
async function testRun(b, S) {
  let text = '', inputs = [...(b.i || [])], end = Date.now() + 5000;
  try { await runPython(b.c, {out: t => { text += t; }, ask: p => { text += p || ''; if (!inputs.length) throw new Error('No more test inputs.'); const v = inputs.shift(); text += v + '\n'; return Promise.resolve(v); }, stopped: () => S.dead || Date.now() > end}); return esc(text || '(nothing displayed)'); }
  catch (e) { return esc(text) + `<span class="err">${esc(pyError(e).text)}</span>`; }
}
const G = {
  id: 'bug-hunt', learn: 'Need a reminder? Read [Types of error](#sdd-errors).',
  levels: ['Short programs', 'Inputs and decisions', 'Loops', 'Arrays and totals'],
  calmNote: `Timed gives you ${SECS} seconds for each program. The clock stops while you read an explanation.`,
  steps: ['Read what the program should do. One line has a bug.', 'Tap the faulty line, or press its number. A wrong line costs a life, and you have 3 on each level.', 'Say what type of error it is: syntax, execution or logic. You can press S, E or L.', `Fix ${EACH} programs to clear the level. A test run shows what happens, but takes 3 points off that program.`],
  go(C, o) {
    const pack = shuffle(BUGS[o.level - 1]).slice(0, EACH); let lives = 3, at = 0;
    const next = () => {
      const b = pack[at], src = b.c.split('\n'); let left = SECS, stage = 'line', pts = 0, ran = 0;
      const hud = C.hud(o, true), body = el(`<div class="ar-in">${o.timed ? '<div class="ar-time"><i></i></div>' : ''}<div><b>Program ${at + 1} of ${pack.length}</b><p>${esc(b.t)}${b.i ? ` Test it with: ${b.i.join(', ')}.` : ''}</p></div><div class="ar-code" role="group" aria-label="Program. Choose the faulty line.">${src.map((s, i) => line(s, i, 'button', `type="button" data-i="${i + 1}"`)).join('')}</div><p class="ar-say" role="status">Which line has the bug?</p><div class="ar-more ar-in"><button class="btn alt ar-test" type="button">Test run</button></div></div>`);
      const S = C.screen(hud, body), say = body.querySelector('.ar-say'), more = body.querySelector('.ar-more'), bar = body.querySelector('.ar-time i'), lines = [...body.querySelectorAll('.ar-ln')];
      hud.set(lives);
      const mark = (i, c, t) => { const l = lines[i - 1]; l.classList.add(c); if (t && !l.querySelector('em')) l.append(el(`<em>${t}</em>`)); };
      function choose(i) {
        if (stage !== 'line' || S.paused || !lines[i - 1] || lines[i - 1].disabled) return;
        if (i !== b.n && i !== b.also) { lives--; hud.set(lives); pts -= 2; mark(i, 'ar-miss', 'This line is fine'); lines[i - 1].disabled = true; say.innerHTML = `<span class="no">Line ${i} is fine.</span> ${lives > 0 ? 'Try another line.' : ''}`; if (lives <= 0) reveal('You are out of lives', false); return; }
        stage = 'kind'; pts += 10; mark(i, 'ar-hit', 'Found it'); lines.forEach(l => l.disabled = true);
        say.innerHTML = `<span class="ok">Line ${i} is the one.</span> What type of error is it?`;
        more.querySelector('.ar-test')?.remove(); const k = el(`<div class="ar-kinds">${Object.entries(KIND).map(([x, [n, d]]) => `<button type="button" data-k="${x}"><b>${n}</b><small>${d}</small></button>`).join('')}</div>`);
        k.onclick = e => { const x = e.target.closest('button')?.dataset.k; if (x) kind(x); }; more.append(k); k.firstChild.focus();
      }
      function kind(x) { if (stage !== 'kind' || S.paused) return; const ok = x === b.k; if (ok) pts += 10 + (o.timed ? Math.round(left / SECS * 5) : 0); reveal(ok ? 'Bug fixed' : `Not ${KIND[x][0].toLowerCase()}. It is ${/^[E]/.test(b.k) ? 'an' : 'a'} ${KIND[b.k][0].toLowerCase()} error`, ok); }
      function reveal(title, ok) {
        stage = 'end'; S.paused = true; hud.querySelector('.pa')?.remove(); lines.forEach(l => l.disabled = true); mark(b.n, 'ar-hit');
        const won = Math.max(0, pts - ran); o.score += won; hud.set(Math.max(0, lives)); say.innerHTML = ''; say.hidden = true;
        const last = at === pack.length - 1, over = lives <= 0;
        const p = C.panel(title, `<p><b>${KIND[b.k][0]} error on line ${b.n}.</b> ${esc(b.w)}</p><p>Corrected line ${b.n}:</p><div class="ar-code ar-prog">${line(b.fix, b.n - 1)}</div><p>${won} points for this program.</p>`, over ? 'See your score' : last ? 'Finish the level' : 'Next program', () => {
          if (over) C.end(o, 'Out of lives', '<p>Read each line slowly and ask what it does.</p>'); else if (last) C.levelDone(o, `<p>You checked ${pack.length} programs with ${lives} ${lives === 1 ? 'life' : 'lives'} left.</p>`); else { at++; next(); C.show(); }
        });
        more.replaceChildren(p); const g = p.querySelector('.btn'); g.focus({preventScroll: true}); p.scrollIntoView({block: 'nearest'});
      }
      lines.forEach(l => l.onclick = () => choose(+l.dataset.i));
      more.querySelector('.ar-test').onclick = async e => { e.target.disabled = true; ran = 3; const r = el('<pre class="ar-run" role="status">Running…</pre>'); e.target.after(r); r.innerHTML = await testRun(b, S); };
      S.keys(e => { if (typing(e) || S.paused) return; if (stage === 'line' && /^[1-9]$/.test(e.key)) choose(+e.key); else if (stage === 'kind' && /^[sel]$/i.test(e.key)) kind(e.key.toUpperCase()); });
      if (o.timed) S.clock(dt => { left -= dt; bar.style.transform = `scaleX(${Math.max(0, left / SECS)})`; if (left <= 0) { lives--; reveal('Out of time', false); } });
    };
    next();
  }
};
GAMES.push({id: G.id, name: 'Bug Hunt', sum: 'Find the faulty line in a Python program and name the type of error.', how: 'Every program has one bug. Find the line, then say what kind of error it is.', topics: ['sdd'], icon: icon('<ellipse cx="24" cy="28" rx="10" ry="13"/><path d="M24 15v26M17 15a7 7 0 0 1 14 0M14 24 6 20M14 30H5M15 36l-8 5M34 24l8-4M34 30h9M33 36l8 5M19 9l-3-4M29 9l3-4"/>'), play: playWith(G), bugs: BUGS});
}

// ================= 3. The Missing Dumpling =================
{
const J = 'Dog.centreID = Centre.centreID';
const STEPS = [
{h: 'Who was there?', s: 'At the open day the prize dumpling was on a table in the hall. Now there are only crumbs. Dogs from all four centres were in the building.', ask: 'Show the **name**, **breed** and **size** of every dog.', st: 'SELECT name, breed\nFROM Dog;', a: 'SELECT name, breed, size\nFROM Dog;', hint: ['List the three fields after SELECT with commas between them.', 'SELECT ..., ..., ...\nFROM Dog;'], got: 'Twelve suspects. Use the notebook to cross names off as you rule them out.'},
{h: 'The paw print', s: 'There is a paw print in the flour. The vet measures it and says it came from a medium dog.', ask: 'Show the **name** and **breed** of dogs whose size is Medium.', st: 'SELECT name, breed\nFROM Dog\nWHERE ', a: 'SELECT name, breed\nFROM Dog\nWHERE size = "Medium";', hint: ['WHERE chooses the rows. Text values go inside quotation marks.', 'SELECT ..., ...\nFROM Dog\nWHERE size = "...";'], got: 'Only these five dogs could have left the print. Cross off everyone else.'},
{h: 'The face painter', s: '"It ran past the children and was gentle with them," says the face painter. "It must be good with kids."', ask: 'Show the **name**, **breed** and **age** of medium dogs that are good with kids.', st: '', a: 'SELECT name, breed, age\nFROM Dog\nWHERE size = "Medium" AND goodWithKids = TRUE;', hint: ['Both conditions must be true, so join them with AND. A Boolean value has no quotation marks.', 'SELECT ..., ..., ...\nFROM Dog\nWHERE size = "..." AND goodWithKids = ...;'], got: 'Skye is in the clear. Look at the ages: one of these dogs is very young.'},
{h: 'Puppy class', s: 'Every dog aged 1 or under was at puppy class when the dumpling vanished. The thief must be older than 1.', ask: 'Show the **name** and **age** of medium dogs that are good with kids and older than 1.', st: '', a: 'SELECT name, age\nFROM Dog\nWHERE size = "Medium" AND goodWithKids = TRUE AND age > 1;', hint: ['Take your last query and add one more AND. Numbers have no quotation marks.', 'SELECT ..., ...\nFROM Dog\nWHERE size = "..." AND goodWithKids = ... AND age > ...;'], got: 'Moss has an alibi. Three suspects are left.'},
{h: 'The van', s: 'Crumbs lead to a van. The driver collected dogs from two centres only: C1 and C2.', ask: 'Show the **name** and **centreID** of every dog from centre C1 or centre C2.', st: '', a: 'SELECT name, centreID\nFROM Dog\nWHERE centreID = "C1" OR centreID = "C2";', hint: ['A dog has one centre, so use OR. Write both conditions in full.', 'SELECT ..., ...\nFROM Dog\nWHERE centreID = "..." OR centreID = "...";'], got: 'The thief is on this list. Which of your three suspects is not?'},
{h: 'New arrivals', s: 'The thief did not know its way round the hall. The manager is sure it is one of the three dogs that arrived most recently.', ask: 'Show the **name** and **arrived** date of every dog, with the newest arrival first.', st: '', a: 'SELECT name, arrived\nFROM Dog\nORDER BY arrived DESC;', hint: ['The newest date is the largest, so sort in descending order.', 'SELECT ..., ...\nFROM Dog\nORDER BY ... DESC;'], got: 'Look at the top three names. Only one of them is still on your list of suspects. You have the thief.'},
{h: 'The lookout', s: 'The thief did not work alone. Someone barked to distract the judge. "It was the oldest terrier," she says.', ask: 'Show the **name**, **breed** and **age** of every dog. Sort by breed in alphabetical order, then put the oldest first within each breed.', st: '', a: 'SELECT name, breed, age\nFROM Dog\nORDER BY breed ASC, age DESC;', hint: ['You can sort on two fields. Put a comma between them.', 'SELECT ..., ..., ...\nFROM Dog\nORDER BY ... ASC, ... DESC;'], got: 'Find the terriers. The first one is the lookout.'},
{h: 'Home towns', s: 'The dumpling is still missing. It must be at one of the centres. The Dog table does not hold towns, so you need both tables.', ask: 'Join the tables to show the **name** and **town** of every dog.', st: 'SELECT name, town\nFROM Dog, Centre\nWHERE ', a: `SELECT name, town\nFROM Dog, Centre\nWHERE ${J};`, hint: ['Match the foreign key in Dog to the primary key in Centre. Put the table name and a full stop in front of each one.', 'SELECT ..., ...\nFROM Dog, Centre\nWHERE Dog.... = Centre....;'], got: 'That is an equi-join. Note which town the lookout went home to.'},
{h: 'The hiding place', s: 'The lookout took the dumpling home to Edinburgh and hid it in a greyhound\'s bed.', ask: 'Show the **name**, **breed** and **centreName** of the dogs whose town is Edinburgh.', st: '', a: `SELECT name, breed, centreName\nFROM Dog, Centre\nWHERE ${J}\nAND town = "Edinburgh";`, hint: ['Join the tables first, then use AND to add the town.', 'SELECT ..., ..., ...\nFROM Dog, Centre\nWHERE Dog.... = Centre....\nAND town = "...";'], got: 'Three dogs live there, but only one is a greyhound.'},
{h: 'One phone call', s: 'You need the number of the centre, and the staff want to know every dog there that costs more than £50, dearest first.', ask: 'Show the **name**, **fee** and **phone** of dogs in Edinburgh with a fee of more than 50. Put the highest fee first.', st: '', a: `SELECT name, fee, phone\nFROM Dog, Centre\nWHERE ${J}\nAND town = "Edinburgh" AND fee > 50\nORDER BY fee DESC;`, hint: ['Start with the join, add two conditions with AND, then sort.', 'SELECT ..., ..., ...\nFROM Dog, Centre\nWHERE Dog.... = Centre....\nAND town = "..." AND fee > ...\nORDER BY ... DESC;'], got: 'You make the call. A member of staff is on the way to look. It is time to name names.'}
];
const DOGS = ['Biscuit', 'Haggis', 'Skye', 'Bruno', 'Tattie', 'Moss', 'Pepper', 'Angus', 'Dot', 'Rory', 'Fern', 'Nip'], END = {thief: 'Dot', lookout: 'Tattie', bed: 'Rory'};
function play(box) {
  const root = el('<div class="ar" tabindex="-1"></div>'); box.append(root); let live = true;
  const fresh = () => ({step: 0, score: 0, hints: 0, out: [], notes: []}), get = () => store.get('ar-sql-case', {}), save = c => store.set('ar-sql-case', {...get(), now: c});
  const show = () => { root.focus({preventScroll: true}); root.scrollIntoView({block: 'start'}); };
  function start() {
    const s = get(), c = s.now;
    const p = el(`<div class="ar-in"><div class="ar-card"><h2>How to play</h2><ol><li>Someone took the prize dumpling. Each clue asks a question that the database can answer.</li><li>Write a real SQL query. Press <b>Run</b> to try it, as often as you like. Then press <b>Submit evidence</b>.</li><li>Cross suspects off in your notebook. After ${STEPS.length} clues, name the thief, the lookout and the hiding place.</li><li>Each clue is worth 10 points. Every hint takes 3 points off.</li></ol><p>There is no timer in this game. Your case is saved on this device.</p><p>${s.best ? `Best score: <b>${s.best}</b> out of ${STEPS.length * 10 + 20}.` : 'No best score yet.'}</p><div class="row">${c?.step ? `<button class="btn go" type="button">Carry on from clue ${Math.min(c.step + 1, STEPS.length)}</button><button class="btn alt new" type="button">Start a new case</button>` : '<button class="btn new" type="button">Open the case</button>'}</div></div></div>`);
    p.querySelector('.new').onclick = () => { const n = fresh(); save(n); clue(n); show(); }; const g = p.querySelector('.go'); if (g) g.onclick = () => { c.step < STEPS.length ? clue(c) : verdict(c); show(); };
    root.replaceChildren(p);
  }
  function frame(c, title) {
    const f = el(`<div class="ar-in" style="max-width:none"><div class="ar-hud"><span class="ar-lv">${title}</span><span>Score <b>${c.score}</b></span><button class="btn alt" type="button">Leave the case</button></div><div class="ar-case"><div></div><aside class="ar-card"><h3>Notebook</h3><p>Tap a name to cross it off.</p><div class="ar-sus">${DOGS.map(d => `<button type="button" aria-pressed="false">${d}</button>`).join('')}</div><div class="ar-notes" style="margin-top:14px"><details><summary>Tables and fields</summary><p><b>Dog</b>: dogID, name, breed, size, age, fee, goodWithKids, arrived, centreID*</p><p><b>Centre</b>: centreID, centreName, town, phone</p></details>${c.notes.map((n, i) => `<details><summary>Clue ${i + 1}: ${esc(STEPS[i].h)}</summary><p>${esc(STEPS[i].s)}</p><div class="scroll">${n}</div></details>`).join('')}</div></aside></div></div>`);
    f.querySelector('.ar-hud .btn').onclick = () => { start(); show(); };
    f.querySelectorAll('.ar-sus button').forEach(b => { const d = b.textContent, draw = () => { const x = c.out.includes(d); b.classList.toggle('x', x); b.setAttribute('aria-pressed', x); b.setAttribute('aria-label', d + (x ? ', crossed off' : '')); }; b.onclick = () => { c.out = c.out.includes(d) ? c.out.filter(x => x !== d) : [...c.out, d]; save(c); draw(); }; draw(); });
    root.replaceChildren(f); return f.querySelector('.ar-case > div');
  }
  function clue(c) {
    const s = STEPS[c.step], a = frame(c, `Clue ${c.step + 1} of ${STEPS.length}: ${esc(s.h)}`), ed = makeEditor('sql', s.st, {label: 'Your query'});
    a.append(el(`<div><p style="font-size:18px">${esc(s.s)}</p><p>${inline(s.ask)}</p></div>`), ed);
    const row = el('<div class="row"><button class="btn" type="button">Submit evidence</button><button class="btn alt" type="button">Hint</button></div>'), say = el('<div class="fb" role="status"></div>'), hints = el('<div></div>'); a.append(row, say, hints);
    const [sub, hint] = row.children;
    const drawHints = () => {
      hints.innerHTML = c.hints ? `<div class="ar-hint" style="margin-top:12px"><p>${esc(s.hint[0])}</p>${c.hints > 1 ? `<pre>${esc(c.hints > 2 ? s.a : s.hint[1])}</pre>` : ''}</div>` : '';
      hint.textContent = ['Hint (3 points)', 'Show the shape (3 points)', 'Show the query (3 points)', ''][c.hints]; hint.hidden = c.hints > 2;
    };
    hint.onclick = () => { c.hints++; save(c); drawHints(); }; drawHints();
    sub.onclick = async () => {
      if (!ed.code().trim()) { say.innerHTML = '<span class="no">Write a query first.</span>'; return; }
      sub.disabled = true; say.textContent = 'Checking…'; let r, tab;
      try { r = await checkTask('sql', ed.code(), s.a, []); if (r.ok) tab = table((await newDB()).exec(s.a)[0]); } catch (e) { r = {ok: false, msg: String(e.message || e)}; }
      if (!live || !root.contains(sub)) return; sub.disabled = false;
      if (!r.ok) { say.innerHTML = `<span class="no">${esc(r.msg)}</span>`; return; }
      const pts = 10 - 3 * c.hints; c.score += pts; c.hints = 0; c.step++; c.notes.push(tab); save(c);
      const d = el(`<div class="ar-card"><h2>Evidence logged</h2><p>${esc(s.got)}</p><div class="scroll">${tab}</div><p>${pts} points. Cross off any names you can before you go on.</p><button class="btn" type="button">${c.step < STEPS.length ? 'Next clue' : 'Solve the case'}</button></div>`), b = d.querySelector('.btn');
      b.onclick = () => { c.step < STEPS.length ? clue(c) : verdict(c); show(); };
      row.remove(); say.remove(); hints.remove(); ed.replaceWith(el(`<pre class="stat" style="white-space:pre-wrap">${esc(ed.code())}</pre>`)); a.append(d); root.querySelector('.ar-hud b').textContent = c.score; b.focus({preventScroll: true}); d.scrollIntoView({block: 'nearest'});
    };
  }
  function verdict(c) {
    const a = frame(c, 'Solve the case'), Q = {thief: 'Who took the dumpling?', lookout: 'Who was the lookout?', bed: 'Whose bed is it hidden in?'};
    const f = el(`<form><p style="font-size:18px">Use your notebook. You can open any clue again.</p>${Object.entries(Q).map(([k, q]) => `<fieldset class="ar-set"><legend>${q}</legend><div class="ar-opts">${DOGS.map(d => `<label><input type="radio" name="ar-${k}" value="${d}" required><span>${d}</span></label>`).join('')}</div></fieldset>`).join('')}<div class="row" style="margin-top:20px"><button class="btn">Make the accusation</button></div><p class="fb" role="status"></p></form>`); a.append(f);
    c.tries ??= 0;
    f.onsubmit = e => {
      e.preventDefault(); const ok = Object.keys(END).filter(k => f.querySelector(`[name=ar-${k}]:checked`).value === END[k]).length;
      if (ok < 3) { c.tries++; save(c); f.querySelector('.fb').innerHTML = `<span class="no">${ok} of your 3 answers ${ok === 1 ? 'is' : 'are'} right.</span> Look at clues 6, 7 and 9 again.`; return; }
      c.score += Math.max(5, 20 - 5 * c.tries); const best = get().best || 0, max = STEPS.length * 10 + 20; store.set('ar-sql-case', {best: Math.max(best, c.score)});
      const p = el(`<div class="ar-in"><div class="ar-card" role="status"><h2>Case closed</h2><p class="ar-big">${c.score} out of ${max}</p><p>Dot took it, Tattie barked, and it turned up in Rory's bed with only one bite missing.</p><p>${c.score > best ? 'That is your new best score.' : `Your best is ${best}.`}</p><p>You used SELECT, WHERE, AND, OR, ORDER BY and an equi-join. Want more? Read <a href="#ddd-joins">Joining two tables</a> or try your own queries in the <a href="#play-sql">SQL playground</a>.</p><button class="btn" type="button">New case file</button></div></div>`);
      p.querySelector('.btn').onclick = () => { start(); show(); }; root.replaceChildren(p); show();
    };
  }
  start(); return () => { live = false; };
}
GAMES.push({id: 'sql-case', name: 'The Missing Dumpling', sum: 'A detective story. Write real SQL queries to find the thief.', how: 'Question the database, follow ten clues and solve the case.', topics: ['ddd'], icon: icon('<circle cx="29" cy="19" r="13"/><path d="M19.5 28.5 6 42"/><ellipse cx="29" cy="14" rx="6" ry="2.5"/><path d="M23 14v10c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V14M23 19c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5"/>'), play, steps: STEPS});
}

// ================= 4. Trace Race =================
// Every maker returns the code, the answer worked out in step with it, and a trace table (first row is the headings).
{
const nums = (n, a, b) => Array.from({length: n}, () => rnd(a, b));
const MAKE = [
[ // variables
  () => { const a = rnd(2, 9), b = rnd(2, 9), x = a + b; return {c: `a = ${a}\nb = ${b}\na = a + b\nb = a * 2\nprint(b)`, v: x * 2, r: [['Line', 'a', 'b'], [2, a, b], [3, x, b], [4, x, x * 2]]}; },
  () => { const a = rnd(2, 9), b = a + rnd(1, 8); return {c: `a = ${a}\nb = ${b}\na = b\nb = a\nprint(a + b)`, v: b * 2, r: [['Line', 'a', 'b'], [2, a, b], [3, b, b], [4, b, b]], w: `The old value of a (${a}) is lost on line 3.`}; },
  () => { const p = rnd(2, 9), q = rnd(2, 6), s = rnd(2, 6); return {c: `start = ${p}\ntotal = start + ${q} * ${s}\nprint(total)`, v: p + q * s, r: [['Step', 'Result'], [`${q} * ${s}`, q * s], [`${p} + ${q * s}`, p + q * s]], w: 'Multiplying happens before adding.'}; },
  () => { const a = rnd(1, 9), b = rnd(1, 9); return {c: `first = "${a}"\nsecond = "${b}"\nprint(first + second)`, v: +`${a}${b}`, r: [['Variable', 'Value', 'Type'], ['first', `"${a}"`, 'string'], ['second', `"${b}"`, 'string']], w: 'These are strings, so + joins them together. It does not add.'}; },
  () => { const s = rnd(5, 20), a = rnd(2, 9), b = rnd(1, 4); return {c: `score = ${s}\nscore = score + ${a}\nscore = score - ${b}\nscore = score * 2\nprint(score)`, v: (s + a - b) * 2, r: [['Line', 'score'], [1, s], [2, s + a], [3, s + a - b], [4, (s + a - b) * 2]]}; },
  () => { const a = rnd(2, 9), b = rnd(1, 9); return {c: `side = ${a}\narea = side ** 2\narea = area + ${b}\nprint(area)`, v: a * a + b, r: [['Line', 'area'], [2, a * a], [3, a * a + b]], w: `** means to the power of, so ${a} ** 2 is ${a} × ${a}.`}; }
],
[ // decisions
  () => { const age = rnd(10, 21), n = rnd(2, 5), p = age < 16 ? 4 : 7; return {c: `age = ${age}\nif age < 16:\n    price = 4\nelse:\n    price = 7\nprint(price * ${n})`, v: p * n, r: [['Condition', 'Result'], [`${age} < 16`, age < 16 ? 'True' : 'False'], ['price', p], [`${p} * ${n}`, p * n]]}; },
  () => { const m = pick([39, 40, 41, 55, 69, 70, 71, 85]), p = m >= 70 ? 3 : m >= 40 ? 2 : 1; return {c: `mark = ${m}\nif mark >= 70:\n    stars = 3\nelif mark >= 40:\n    stars = 2\nelse:\n    stars = 1\nprint(stars + 10)`, v: p + 10, r: [['Condition', 'Result'], [`${m} >= 70`, m >= 70 ? 'True' : 'False'], ...(m < 70 ? [[`${m} >= 40`, m >= 40 ? 'True' : 'False']] : []), ['stars', p]], w: 'Only the first true branch runs.'}; },
  () => { const s = rnd(4, 24), A = s > 10, x = A ? s + 5 : s, B = x > 20, y = B ? x + 2 : x; return {c: `score = ${s}\nif score > 10:\n    score = score + 5\nif score > 20:\n    score = score + 2\nprint(score)`, v: y, r: [['Condition', 'Result', 'score'], [`${s} > 10`, A ? 'True' : 'False', x], [`${x} > 20`, B ? 'True' : 'False', y]], w: 'These are two separate ifs, so both are checked. The second uses the new score.'}; },
  () => { const t = rnd(8, 26), r = rnd(0, 1), a = t > 15, b = r === 0, ok = a && b; return {c: `temp = ${t}\nrain = ${r}\npoints = 10\nif temp > 15 and rain == 0:\n    points = points * 3\nprint(points)`, v: ok ? 30 : 10, r: [['Condition', 'Result'], [`${t} > 15`, a ? 'True' : 'False'], [`${r} == 0`, b ? 'True' : 'False'], ['both, using and', ok ? 'True' : 'False']]}; },
  () => { const h = rnd(6, 22), a = h < 9, b = h > 17, ok = a || b, f = rnd(3, 8); return {c: `hour = ${h}\nfare = ${f}\nif hour < 9 or hour > 17:\n    fare = fare + 2\nfare = fare * 2\nprint(fare)`, v: (ok ? f + 2 : f) * 2, r: [['Condition', 'Result'], [`${h} < 9`, a ? 'True' : 'False'], [`${h} > 17`, b ? 'True' : 'False'], ['either, using or', ok ? 'True' : 'False'], ['fare', (ok ? f + 2 : f) * 2]]}; }
],
[ // fixed loops
  () => { const n = rnd(4, 6), R = [['i', 'total']]; let t = 0; for (let i = 0; i < n; i++) { t += i; R.push([i, t]); } return {c: `total = 0\nfor i in range(${n}):\n    total = total + i\nprint(total)`, v: t, r: R, w: `range(${n}) counts from 0 to ${n - 1}.`}; },
  () => { const a = rnd(1, 4), b = a + rnd(3, 4), R = [['i', 'total']]; let t = 0; for (let i = a; i < b; i++) { t += i; R.push([i, t]); } return {c: `total = 0\nfor i in range(${a}, ${b}):\n    total = total + i\nprint(total)`, v: t, r: R, w: `The loop stops before ${b}.`}; },
  () => { const s = rnd(1, 10), k = rnd(2, 6), n = rnd(3, 6), R = [['Pass', 'score']]; let t = s; for (let i = 1; i <= n; i++) { t += k; R.push([i, t]); } return {c: `score = ${s}\nfor i in range(${n}):\n    score = score + ${k}\nprint(score)`, v: t, r: R}; },
  () => { const s = rnd(1, 5), n = rnd(3, 5), R = [['Pass', 'cells']]; let t = s; for (let i = 1; i <= n; i++) { t *= 2; R.push([i, t]); } return {c: `cells = ${s}\nfor i in range(${n}):\n    cells = cells * 2\nprint(cells)`, v: t, r: R}; },
  () => { const n = rnd(3, 5), k = rnd(2, 5), R = [['i', 'x']]; let x = 0; for (let i = 0; i < n; i++) { x = i * k; R.push([i, x]); } return {c: `x = 0\nfor i in range(${n}):\n    x = i * ${k}\nprint(x)`, v: x, r: R, w: 'x is replaced on every pass. It is not a running total.'}; }
],
[ // arrays
  () => { const a = nums(5, 1, 20), i = rnd(0, 2), j = rnd(i + 1, 4); return {c: `marks = [${a.join(', ')}]\nprint(marks[${i}] + marks[${j}])`, v: a[i] + a[j], r: [['Index', 0, 1, 2, 3, 4], ['Value', ...a]], w: 'The first index is 0.'}; },
  () => { const a = nums(4, 1, 9), R = [['i', 'rain[i]', 'total']]; let t = 0; a.forEach((x, i) => { t += x; R.push([i, x, t]); }); return {c: `rain = [${a.join(', ')}]\ntotal = 0\nfor i in range(4):\n    total = total + rain[i]\nprint(total)`, v: t, r: R}; },
  () => { const a = nums(5, 35, 65), k = pick([a[rnd(0, 4)], 50]), R = [['i', 'marks[i]', 'count']]; let t = 0; a.forEach((x, i) => { if (x >= k) t++; R.push([i, x, t]); }); return {c: `marks = [${a.join(', ')}]\ncount = 0\nfor i in range(5):\n    if marks[i] >= ${k}:\n        count = count + 1\nprint(count)`, v: t, r: R}; },
  () => { const a = nums(3, 2, 9), i = rnd(0, 2), k = rnd(2, 5), b = [...a]; b[i] += k; return {c: `goals = [${a.join(', ')}]\ngoals[${i}] = goals[${i}] + ${k}\nprint(goals[0] + goals[1] + goals[2])`, v: b[0] + b[1] + b[2], r: [['Index', 0, 1, 2], ['Before', ...a], ['After', ...b]]}; },
  () => { const w = shuffle(['Ayr', 'Oban', 'Perth', 'Dundee', 'Stirling']).slice(0, 3), i = rnd(0, 2); return {c: `towns = [${w.map(x => `"${x}"`).join(', ')}]\nword = towns[${i}]\nprint(len(word) + len(towns))`, v: w[i].length + 3, r: [['Part', 'Value'], ['word', w[i]], ['len(word)', w[i].length], ['len(towns)', 3]], w: 'len gives the letters in a string, or the items in an array.'}; }
],
[ // conditional loops
  () => { const s = rnd(1, 6), lim = rnd(20, 60), R = [['Pass', 'n']]; let n = s, p = 0; while (n < lim) { n *= 2; R.push([++p, n]); } return {c: `n = ${s}\nwhile n < ${lim}:\n    n = n * 2\nprint(n)`, v: n, r: R, w: `The loop stops when n is ${lim} or more.`}; },
  () => { const k = rnd(3, 7), m = k * rnd(2, 5) + rnd(0, k - 1), R = [['Pass', 'money', 'count']]; let x = m, t = 0; while (x >= k) { x -= k; t++; R.push([t, x, t]); } return {c: `money = ${m}\ncount = 0\nwhile money >= ${k}:\n    money = money - ${k}\n    count = count + 1\nprint(count)`, v: t, r: R}; },
  () => { const k = rnd(3, 9), lim = k * rnd(2, 5) + pick([0, 0, 1, 2]), R = [['Pass', 'total']]; let t = 0, p = 0; while (t <= lim) { t += k; R.push([++p, t]); } return {c: `total = 0\nwhile total <= ${lim}:\n    total = total + ${k}\nprint(total)`, v: t, r: R, w: `The loop carries on while total is ${lim} or less.`}; },
  () => { const h = rnd(12, 30), k = rnd(3, 6), R = [['Pass', 'lives']]; let x = h, p = 0; while (x > 5) { x -= k; R.push([++p, x]); } return {c: `lives = ${h}\nwhile lives > 5:\n    lives = lives - ${k}\nprint(lives)`, v: x, r: R}; },
  () => { const n = rnd(3, 5), k = rnd(2, 6), R = [['Pass', 'i', 'total']]; let i = 1, t = 0; while (i <= n) { t += i * k; i++; R.push([i - 1, i, t]); } return {c: `i = 1\ntotal = 0\nwhile i <= ${n}:\n    total = total + i * ${k}\n    i = i + 1\nprint(total)`, v: t, r: R}; }
],
[ // mixed
  () => { const n = rnd(4, 6), k = rnd(1, 3), a = rnd(2, 5), R = [['i', 'total']]; let t = 0; for (let i = 0; i < n; i++) { t += i > k ? a : 1; R.push([i, t]); } return {c: `total = 0\nfor i in range(${n}):\n    if i > ${k}:\n        total = total + ${a}\n    else:\n        total = total + 1\nprint(total)`, v: t, r: R}; },
  () => { const a = nums(5, 1, 20), lo = rnd(4, 7), hi = rnd(12, 16), R = [['i', 'temps[i]', 'count']]; let t = 0; a.forEach((x, i) => { if (x > lo && x < hi) t++; R.push([i, x, t]); }); return {c: `temps = [${a.join(', ')}]\ncount = 0\nfor i in range(5):\n    if temps[i] > ${lo} and temps[i] < ${hi}:\n        count = count + 1\nprint(count)`, v: t, r: R}; },
  () => { const a = nums(5, 3, 9), lim = rnd(8, 14), R = [['Pass', 'total', 'i']]; let t = 0, i = 0; while (t < lim) { t += a[i]; i++; R.push([i, t, i]); } return {c: `sizes = [${a.join(', ')}]\ntotal = 0\ni = 0\nwhile total < ${lim}:\n    total = total + sizes[i]\n    i = i + 1\nprint(i)`, v: i, r: R, w: `The program displays i, not the total.`}; },
  () => { const p = nums(3, 1, 6), q = nums(3, 1, 4), R = [['i', 'price[i] * number[i]', 'cost']]; let t = 0; p.forEach((x, i) => { t += x * q[i]; R.push([i, x * q[i], t]); }); return {c: `price = [${p.join(', ')}]\nnumber = [${q.join(', ')}]\ncost = 0\nfor i in range(3):\n    cost = cost + price[i] * number[i]\nprint(cost)`, v: t, r: R}; },
  () => { const a = nums(4, 1, 9), k = rnd(3, 6), R = [['i', 'points[i]', 'total', 'count']]; let t = 0, n = 0; a.forEach((x, i) => { if (x > k) { t += x; n++; } R.push([i, x, t, n]); }); return {c: `points = [${a.join(', ')}]\ntotal = 0\ncount = 0\nfor i in range(4):\n    if points[i] > ${k}:\n        total = total + points[i]\n        count = count + 1\nprint(total + count)`, v: t + n, r: R}; }
]];
const LAPS = 8, PACE = [20, 24, 28, 30, 30, 36];
const tab = r => `<div class="ar-tab"><table><tr>${r[0].map(x => `<th>${esc(x)}</th>`).join('')}</tr>${r.slice(1).map(l => `<tr>${l.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</table></div>`;
const G = {
  id: 'trace-race', learn: 'Need a reminder? Read [Fixed loops](#sdd-fixed-loops), [Conditional loops](#sdd-conditional-loops) or [Arrays](#sdd-arrays).',
  levels: ['Variables', 'Decisions', 'Fixed loops', 'Arrays', 'Conditional loops', 'All mixed up'],
  calmNote: 'Timed: the pacer moves steadily, and waits while you read an explanation. No timer: the pacer moves 2 squares only when you get one wrong.',
  steps: ['Read the program and work out what it displays. Every program is new.', 'Type the answer and press Enter. A correct answer moves you 1 square. A wrong one shows you the trace table.', `Travel ${LAPS} squares before the pacer does.`, 'Correct answers in a row are worth more points.'],
  go(C, o) {
    let me = 0, pace = 0, run = 0, q, bag = [], wrong = 0; const L = MAKE[o.level - 1], hud = C.hud(o);
    const body = el(`<div class="ar-in"><div class="ar-track" role="img"><div class="ar-lane"><i class="ar-you">You</i></div><div class="ar-lane"><i class="ar-pace">Pacer</i></div></div><div class="ar-code ar-prog"></div><form class="ar-ans"><label>What does this program display?<input inputmode="numeric" autocomplete="off" maxlength="6"></label><button class="btn">Answer</button></form><p class="ar-say" role="status"></p><div class="ar-more"></div></div>`);
    const S = C.screen(hud, body), code = body.querySelector('.ar-code'), form = body.querySelector('form'), inp = body.querySelector('input'), say = body.querySelector('.ar-say'), more = body.querySelector('.ar-more'), track = body.querySelector('.ar-track');
    const at = n => `calc(${Math.min(n, LAPS) / LAPS * 100}%)`;
    const draw = () => { track.querySelector('.ar-you').style.left = at(me); track.querySelector('.ar-pace').style.left = at(pace); track.setAttribute('aria-label', `You are on square ${me} of ${LAPS}. The pacer is on square ${Math.floor(pace)}.`); hud.set(); };
    const ask = () => { if (!bag.length) bag = shuffle(L); const old = q?.c; do q = bag.at(-1)(); while (q.c === old); bag.pop(); code.innerHTML = q.c.split('\n').map((s, i) => `<div class="ar-ln"><i>${i + 1}</i><span>${paint(s, 'py')}</span></div>`).join(''); inp.value = ''; inp.focus({preventScroll: true}); };
    const lost = () => C.end(o, 'The pacer got there first', `<p>You travelled ${me} of ${LAPS} squares.</p>${tab(q.r)}<p>The last program displays <b>${q.v}</b>.</p>`);
    form.onsubmit = e => {
      e.preventDefault(); if (S.paused) return; const t = inp.value.trim().replace(/^["']|["']$/g, ''); if (!/^-?\d+(\.\d+)?$/.test(t)) { say.textContent = 'Type a number.'; return; }
      if (+t === q.v) {
        const pts = 10 + 2 * Math.min(run, 5); run++; me++; o.score += pts; say.innerHTML = `<span class="ok">Correct, it displays ${q.v}. ${pts} points.</span>`; draw();
        if (me >= LAPS) { const b = Math.max(0, Math.floor(LAPS - pace)) * 5; o.score += b; return C.levelDone(o, `<p>You finished ${Math.floor(LAPS - pace)} squares ahead of the pacer, worth ${b} extra points.</p>`); }
        return ask();
      }
      run = 0; wrong++; S.paused = true; form.hidden = true; say.textContent = ''; if (!o.timed) pace += 2; draw();
      const p = C.panel(`It displays ${q.v}`, `<p>You typed ${esc(t)}. Follow the values as they change.</p>${tab(q.r)}${q.w ? `<p>${esc(q.w)}</p>` : ''}`, 'Carry on', () => { if (pace >= LAPS) return lost(); p.remove(); form.hidden = false; S.paused = false; ask(); });
      more.append(p); p.querySelector('.btn').focus({preventScroll: true}); p.scrollIntoView({block: 'nearest'});
    };
    if (o.timed) S.clock(dt => { pace += dt / PACE[o.level - 1]; track.querySelector('.ar-pace').style.left = at(pace); if (pace >= LAPS) lost(); });
    draw(); ask();
  }
};
GAMES.push({id: G.id, name: 'Trace Race', sum: 'Work out what each program displays and stay ahead of the pacer.', how: 'Trace the code in your head. The programs never run out.', topics: ['sdd'], icon: icon('<path d="M8 43V6M8 8c6-4 11 4 17 0s9-2 15 0v17c-6-2-9-4-15 0s-11-4-17 0M25 8v17M8 16.500c6-4 11 4 17 0s9-2 15 0"/>'), play: playWith(G), make: MAKE});
}
}
