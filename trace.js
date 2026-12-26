// Step-through Python tracer. TRACE(body, title) returns an element.
// Body: the program, then optionally === and one line of inputs for each run (inputs split by ;).
// This is a small interpreter for the National 5 parts of Python. It never uses eval.
// Supported: = with names and array places, + - * / // % **, comparisons, and or not, if elif else,
// for in range, while, lists, indexes, print, input, int float str len round, comments.
{
const LIMIT = 1500;
class PyFault extends Error {}
const bad = m => { throw new PyFault(m); };
// Values are {t, v} because JavaScript cannot tell 5 from 5.0
const V = (t, v) => ({t, v}), num = x => x.t === 'int' || x.t === 'float' || x.t === 'bool';
const fl = n => Number.isInteger(n) && Math.abs(n) < 1e16 ? n + '.0' : String(n);
const str = x => x.t === 'str' ? x.v : x.t === 'float' ? fl(x.v) : x.t === 'bool' ? (x.v ? 'True' : 'False') : x.t === 'list' ? '[' + x.v.map(repr).join(', ') + ']' : String(x.v);
const repr = x => x.t === 'str' ? (x.v.includes("'") && !x.v.includes('"') ? `"${x.v}"` : `'${x.v.replace(/'/g, "\\'")}'`) : str(x);
const nice = x => x.t === 'str' ? `"${x.v}"` : x.t === 'list' ? '[' + x.v.map(nice).join(', ') + ']' : str(x); // double quotes, as in the lessons
const truth = x => x.t === 'list' ? x.v.length > 0 : !!x.v;
const copy = x => x.t === 'list' ? V('list', x.v.map(copy)) : x;

// ---------- words, then a tree ----------
const TOKEN = /\s*(?:(\d+\.\d*|\.\d+|\d+)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|([A-Za-z_]\w*)|(\*\*|\/\/|==|!=|<=|>=|[-+*/%<>=()[\],:]))/y;
function words(s) {
  const out = []; let i = 0;
  for (;;) {
    const rest = s.slice(i).trim(); if (!rest || rest[0] === '#') return out;
    TOKEN.lastIndex = i; const m = TOKEN.exec(s); if (!m) bad('Cannot read: ' + rest);
    i = TOKEN.lastIndex;
    out.push(m[1] ? {k: 'num', s: m[1]} : m[2] ? {k: 'str', s: m[2]} : m[3] ? {k: 'name', s: m[3]} : {k: 'op', s: m[4]});
  }
}
function parser(T) {
  let i = 0;
  const at = (...s) => T[i] && T[i].k !== 'str' && s.includes(T[i].s), take = s => at(s) ? T[i++] : bad(`Expected ${s}`);
  const left = (sub, ...ops) => () => { let a = sub(); while (at(...ops)) { const o = T[i++].s; a = {k: 'bin', o, a, b: sub()}; } return a; };
  const list = end => { const a = []; while (!at(end)) { a.push(or()); if (!at(end)) take(','); } take(end); return a; };
  const atom = () => {
    const t = T[i++]; if (!t) bad('The line ends too soon');
    let e;
    if (t.k === 'num') e = {k: 'lit', v: V(/\./.test(t.s) ? 'float' : 'int', +t.s)};
    else if (t.k === 'str') e = {k: 'lit', v: V('str', t.s.slice(1, -1).replace(/\\(.)/g, (_, c) => c === 'n' ? '\n' : c === 't' ? '\t' : c))};
    else if (t.s === 'True' || t.s === 'False') e = {k: 'lit', v: V('bool', t.s === 'True')};
    else if (t.s === '(') { e = {k: 'par', a: or()}; take(')'); }
    else if (t.s === '[') e = {k: 'list', a: list(']')};
    else if (t.k === 'name') { if (at('(')) { i++; e = {k: 'call', f: t.s, a: list(')')}; } else e = {k: 'name', n: t.s}; }
    else bad('Unexpected ' + t.s);
    while (at('[')) { i++; e = {k: 'at', a: e, i: or()}; take(']'); }
    return e;
  };
  const pow = () => { const a = atom(); return at('**') ? (i++, {k: 'bin', o: '**', a, b: sign()}) : a; };
  const sign = () => at('-') ? (i++, {k: 'neg', a: sign()}) : pow();
  const mul = left(sign, '*', '/', '//', '%'), add = left(mul, '+', '-');
  const cmp = left(add, '==', '!=', '<', '>', '<=', '>=');
  const not = () => at('not') ? (i++, {k: 'not', a: not()}) : cmp();
  const and = left(not, 'and'), or = left(and, 'or');
  return {or, at, take, end: () => { if (i < T.length) bad('Unexpected ' + T[i].s); }};
}
function build(code) {
  const L = code.split('\n').map((s, n) => ({n, s, d: s.length - s.trimStart().length})).filter(l => l.s.trim() && l.s.trim()[0] !== '#');
  let i = 0;
  const block = d => {
    const out = [];
    while (i < L.length && L[i].d === d) {
      const l = L[i++];
      try {
        const T = words(l.s), h = T[0].k === 'name' ? T[0].s : '';
        const body = () => { if (!L[i] || L[i].d <= d) bad('Indented lines are missing'); return block(L[i].d); };
        if (h === 'if' || h === 'while') {
          const p = parser(T.slice(1)), c = p.or(); p.take(':'); p.end();
          const s = {k: h, n: l.n, c, b: body(), e: null}; out.push(s);
          let last = s;
          while (h === 'if' && L[i]?.d === d && /^\s*(elif\b|else\s*:)/.test(L[i].s)) {
            const m = L[i++], t = words(m.s);
            if (t[0].s === 'else') { last.e = body(); break; }
            const q = parser(t.slice(1)), k = q.or(); q.take(':'); q.end();
            const s2 = {k: 'if', n: m.n, c: k, b: body(), e: null}; last.e = [s2]; last = s2;
          }
        } else if (h === 'for') {
          if (T[1]?.k !== 'name' || T[2]?.s !== 'in') bad('Expected for ... in range');
          const p = parser(T.slice(3)), r = p.or(); p.take(':'); p.end(); if (r.k !== 'call' || r.f !== 'range') bad('Only range loops can be traced');
          out.push({k: 'for', n: l.n, v: T[1].s, r: r.a, b: body()});
        } else {
          const e = T.findIndex(t => t.k === 'op' && t.s === '=');
          if (e > 0) {
            const p = parser(T.slice(0, e)), a = p.or(); p.end(); const q = parser(T.slice(e + 1)), v = q.or(); q.end();
            if (a.k !== 'name' && !(a.k === 'at' && a.a.k === 'name')) bad('Cannot store there'); out.push({k: 'set', n: l.n, a, v});
          } else { const p = parser(T), v = p.or(); p.end(); out.push({k: 'do', n: l.n, v}); }
        }
      } catch (x) { if (x instanceof PyFault && x.line == null) x.line = l.n; throw x; }
    }
    if (i < L.length && L[i].d > d) { const x = new PyFault('This line is indented too far'); x.line = L[i].n; throw x; }
    return out;
  };
  return block(0);
}

// ---------- running it, keeping a picture of every step ----------
function run(code, inputs) {
  const vars = {}, steps = [], q = [...inputs], prompts = []; let out = '', bare = '';
  const get = n => Object.hasOwn(vars, n) ? vars[n] : bad(`NameError: name '${n}' is not defined`);
  const need = (a, b, o) => num(a) && num(b) || bad(`TypeError: these data types do not work together with ${o}`);
  const place = (l, x) => { if (l.t !== 'list' && l.t !== 'str') bad('TypeError: only an array or a string has positions'); if (x.t !== 'int') bad('TypeError: an index must be an integer'); const i = x.v < 0 ? x.v + l.v.length : x.v; return i >= 0 && i < l.v.length ? i : bad(`IndexError: there is no index ${x.v} in this array`); };
  const same = (a, b) => num(a) && num(b) ? +a.v === +b.v : a.t === b.t && (a.t === 'list' ? repr(a) === repr(b) : a.v === b.v);
  const bin = (o, a, b) => {
    if (o === '==') return V('bool', same(a, b)); if (o === '!=') return V('bool', !same(a, b));
    if (['<', '>', '<=', '>='].includes(o)) { if (!(a.t === 'str' && b.t === 'str')) need(a, b, o); const x = a.v, y = b.v; return V('bool', o === '<' ? x < y : o === '>' ? x > y : o === '<=' ? x <= y : x >= y); }
    if (o === '+' && a.t === 'str' && b.t === 'str') return V('str', a.v + b.v);
    if (o === '+' && a.t === 'list' && b.t === 'list') return V('list', [...a.v, ...b.v].map(copy));
    if (o === '*') { const [s, n] = a.t === 'int' ? [b, a] : [a, b], k = Math.max(0, n.v); if (n.t === 'int' && s.t === 'str') return V('str', s.v.repeat(k)); if (n.t === 'int' && s.t === 'list') return V('list', Array.from({length: k}, () => s.v.map(copy)).flat()); }
    need(a, b, o); const x = +a.v, y = +b.v, t = a.t === 'float' || b.t === 'float' ? 'float' : 'int';
    if (['/', '//', '%'].includes(o) && y === 0) bad('ZeroDivisionError: division by zero');
    return o === '+' ? V(t, x + y) : o === '-' ? V(t, x - y) : o === '*' ? V(t, x * y) : o === '/' ? V('float', x / y) : o === '//' ? V(t, Math.floor(x / y)) : o === '%' ? V(t, x - y * Math.floor(x / y)) : V(y < 0 ? 'float' : t, x ** y);
  };
  const F = {
    int: a => a.t === 'str' ? (/^\s*[-+]?\d+\s*$/.test(a.v) ? V('int', +a.v) : bad(`ValueError: "${a.v}" cannot be made into an integer`)) : num(a) ? V('int', Math.trunc(+a.v)) : bad('TypeError: int needs a number or a string'),
    float: a => a.t === 'str' ? (/^\s*[-+]?(\d+\.?\d*|\.\d+)\s*$/.test(a.v) ? V('float', +a.v) : bad(`ValueError: "${a.v}" cannot be made into a real number`)) : num(a) ? V('float', +a.v) : bad('TypeError: float needs a number or a string'),
    str: a => V('str', str(a)), len: a => a.t === 'str' || a.t === 'list' ? V('int', a.v.length) : bad('TypeError: a number has no length'),
    round: (a, n) => { if (!num(a)) bad('TypeError: round needs a number'); if (n) return a.t === 'int' ? a : V('float', +a.v.toFixed(n.v)); const f = Math.floor(a.v), d = a.v - f; return V('int', d < .5 ? f : d > .5 ? f + 1 : f % 2 ? f + 1 : f); },
    input: p => { if (!q.length) bad('This trace has no more inputs. Add another one after the === line.'); const v = q.shift(); if (p) out += str(p); prompts.push([out.length, v]); return V('str', v); },
    print: (...a) => { const t = a.map(str).join(' ') + '\n'; out += t; bare += t; return V('none', 'None'); }
  };
  const ev = e => {
    switch (e.k) {
      case 'lit': return e.v; case 'par': return ev(e.a); case 'name': return get(e.n); case 'list': return V('list', e.a.map(x => copy(ev(x))));
      case 'neg': { const a = ev(e.a); if (!num(a)) bad('TypeError: only a number can be negative'); return V(a.t === 'bool' ? 'int' : a.t, -a.v); }
      case 'not': return V('bool', !truth(ev(e.a)));
      case 'at': { const l = ev(e.a), i = place(l, ev(e.i)); return l.t === 'str' ? V('str', l.v[i]) : l.v[i]; }
      case 'call': if (!Object.hasOwn(F, e.f)) bad(`${e.f} cannot be traced here`); return F[e.f](...e.a.map(ev));
    }
    if (e.o === 'and' || e.o === 'or') { const a = ev(e.a); return truth(a) === (e.o === 'or') ? a : ev(e.b); }
    return bin(e.o, ev(e.a), ev(e.b));
  };
  // The same expression with each name swapped for its value
  const swap = e => {
    switch (e.k) {
      case 'lit': return nice(e.v); case 'par': return `(${swap(e.a)})`; case 'name': case 'at': return nice(ev(e));
      case 'neg': return '-' + swap(e.a); case 'not': return 'not ' + swap(e.a); case 'list': return '[' + e.a.map(swap).join(', ') + ']';
      case 'call': return `${e.f}(${e.a.map(swap).join(', ')})`;
    }
    return `${swap(e.a)} ${e.o} ${swap(e.b)}`;
  };
  const asks = e => !!e && typeof e === 'object' && (e.k === 'call' && e.f === 'input' || [e.a, e.b, e.i].flat().some(asks));
  const snap = (n, say, ch, at) => {
    if (steps.length >= LIMIT) bad('Stopped: this program takes too many steps to trace. Is there a loop that never ends?');
    steps.push({n, say, ch, at, vars: Object.fromEntries(Object.entries(vars).map(([k, v]) => [k, copy(v)])), out, typed: prompts.length});
  };
  const test = (s, yes, no) => { const t = swap(s.c), r = truth(ev(s.c)); snap(s.n, `${t} is ${r ? 'True' : 'False'}, so ${r ? yes : no}`); return r; };
  const go = b => {
    for (const s of b) {
      try {
        if (s.k === 'if') {
          if (test(s, 'the indented lines run.', s.e ? 'Python moves on to the next choice.' : 'the indented lines are skipped.')) go(s.b); else if (s.e) go(s.e);
        } else if (s.k === 'while') {
          while (test(s, 'the indented lines run.', 'the loop is over.')) go(s.b);
        } else if (s.k === 'for') {
          const r = s.r.map(ev); if (!r.length || r.some(x => x.t !== 'int')) bad('TypeError: range needs integers');
          const [a, z, p] = r.length === 1 ? [0, r[0].v, 1] : [r[0].v, r[1].v, r[2]?.v ?? 1]; if (!p) bad('ValueError: the range step cannot be 0');
          for (let i = a, k = 1; p > 0 ? i < z : i > z; i += p, k++) { vars[s.v] = V('int', i); snap(s.n, `Time ${k} round the loop: ${s.v} is now ${i}.`, s.v); go(s.b); }
          snap(s.n, 'There are no values left in the range, so the loop is over.');
        } else if (s.k === 'set') {
          const ask = asks(s.v), was = ask || s.v.k === 'lit' || s.v.k === 'list' ? '' : swap(s.v), v = copy(ev(s.v));
          let to = s.a.n, at;
          if (s.a.k === 'at') { const l = ev(s.a.a); at = place(l, ev(s.a.i)); if (l.t !== 'list') bad('TypeError: a character in a string cannot be changed'); l.v[at] = v; to = s.a.a.n; }
          else vars[to] = v;
          const name = at == null ? to : `${to}[${at}]`, shown = nice(v);
          snap(s.n, ask ? `The user types ${prompts.at(-1)[1]}. The value ${shown} is stored in ${name}.` : !was || was === shown ? `The value ${shown} is stored in ${name}.` : `${was} gives ${shown}, which is stored in ${name}.`, to, at);
        } else { const p = s.v.k === 'call' && s.v.f === 'print'; ev(s.v); snap(s.n, p ? 'This line displays something. Look at the output.' : 'This line runs.'); }
      } catch (x) { if (x instanceof PyFault && x.line == null) x.line = s.n; throw x; }
    }
  };
  let fault = null;
  try { go(build(code)); } catch (x) { if (!(x instanceof PyFault)) throw x; fault = x.message; steps.push({n: x.line ?? 0, say: 'The program stops here. ' + x.message, err: 1, vars: {...vars}, out, typed: prompts.length}); }
  return {steps, prompts, out, bare, fault};
}

// ---------- the panel ----------
const split = body => {
  const [code, runs = ''] = body.split(/^===$/m), r = runs.split('\n').filter(x => x.trim()).map(l => l.trim() === '-' ? [] : l.split(';').map(x => x.trim()));
  return {code: code.replace(/^(\s*\n)+|\s+$/g, ''), runs: r.length ? r : [[]]};
};
window.TRACE = (body, title) => {
  const {code, runs} = split(body);
  const box = el(`<section class="tr"><h3>${esc(title || 'Step through the code')}</h3>
    ${runs.length > 1 ? `<div class="tr-runs"><span>Inputs to try:</span>${runs.map((r, i) => `<button class="chip" type="button" data-run="${i}">${esc(r.join(', '))}</button>`).join('')}</div>` : ''}
    <div class="tr-two"><div class="tr-code" tabindex="0" role="group" aria-label="The program">${code.split('\n').map((l, i) => `<div><i>${i + 1}</i><span>${paint(l, 'py') || ' '}</span></div>`).join('')}</div>
    <div class="tr-state"><table class="tr-vars"><thead><tr><th>Variable</th><th>Value</th></tr></thead><tbody></tbody></table><b class="tr-lab">Output</b><pre class="tr-out" tabindex="0" aria-label="Output"></pre></div></div>
    <p class="tr-say" aria-live="polite"></p>
    <div class="tr-btns"><button class="btn alt" type="button">Restart</button><button class="btn alt" type="button">Back</button><button class="btn alt" type="button">Play</button><button class="btn" type="button">Next</button></div><p class="tr-count"></p></section>`);
  const $ = s => box.querySelector(s), [re, back, play, next] = box.querySelectorAll('.tr-btns button'), rows = [...box.querySelectorAll('.tr-code>div')], pane = $('.tr-code');
  let R, at, names, timer = 0;
  const halt = () => { clearInterval(timer); timer = 0; play.textContent = 'Play'; $('.tr-say').setAttribute('aria-live', 'polite'); };
  const arr = (l, hot) => l.v.length ? `<span class="tr-arr">${l.v.map((x, i) => `<span class="${hot === i ? 'hot' : ''}"><b>${esc(nice(x))}</b><small>${i}</small></span>`).join('')}</span>` : '[ ]';
  const output = s => { let h = '', i = 0; for (const [p, v] of R.prompts.slice(0, s.typed)) { h += esc(s.out.slice(i, p)) + `<b>${esc(v)}</b>\n`; i = p; } return h + esc(s.out.slice(i)); };
  const draw = () => {
    const s = R.steps[at - 1] || {vars: {}, out: '', typed: 0, say: 'Press Next to run the first line.'}, old = R.steps[at - 2]?.vars || {};
    rows.forEach((r, i) => {
      const on = at > 0 && s.n === i; r.classList.toggle('on', on); r.classList.toggle('bad', on && !!s.err); if (!on) return r.removeAttribute('aria-current');
      r.setAttribute('aria-current', 'step'); const y = r.offsetTop - pane.offsetTop; if (y < pane.scrollTop) pane.scrollTop = y; else if (y + r.offsetHeight > pane.scrollTop + pane.clientHeight) pane.scrollTop = y + r.offsetHeight - pane.clientHeight;
    });
    $('.tr-vars tbody').innerHTML = names.map(n => {
      const v = s.vars[n], hot = s.ch === n; if (!v) return `<tr class="un"><td>${esc(n)}</td><td>not set yet</td></tr>`;
      const tag = !hot ? '' : !old[n] ? 'new' : s.at != null ? 'changed' : nice(old[n]) !== nice(v) && v.t !== 'list' ? 'was ' + nice(old[n]) : '';
      return `<tr class="${hot ? 'hot' : ''}"><td>${esc(n)}</td><td>${v.t === 'list' ? arr(v, hot ? s.at : -1) : esc(nice(v))}${tag ? ` <em>${esc(tag)}</em>` : ''}</td></tr>`;
    }).join('');
    $('.tr-out').innerHTML = output(s); $('.tr-out').scrollTop = 1e6;
    $('.tr-say').innerHTML = (at ? `<b>Line ${s.n + 1}.</b> ` : '') + esc(s.say) + (at === R.steps.length && !s.err ? ' The program has finished.' : ''); $('.tr-say').classList.toggle('no', !!s.err);
    $('.tr-count').textContent = `Step ${at} of ${R.steps.length}`; re.disabled = back.disabled = !at; next.disabled = at === R.steps.length;
  };
  const load = i => {
    halt(); R = run(code, runs[i]); at = 0; names = []; for (const s of R.steps) for (const n in s.vars) if (!names.includes(n)) names.push(n);
    $('.tr-vars').hidden = !names.length; const last = R.steps.at(-1); // keep room for all of the output, so the buttons do not move
    $('.tr-out').style.minHeight = Math.min(8, last ? output(last).replace(/\n$/, '').split('\n').length : 1) * 1.6 + 1.4 + 'em';
    box.querySelectorAll('[data-run]').forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-pressed', k === i); }); draw();
  };
  const move = n => { at = Math.max(0, Math.min(R.steps.length, n)); draw(); };
  re.onclick = () => { halt(); move(0); next.focus(); }; back.onclick = () => { halt(); move(at - 1); if (back.disabled) next.focus(); }; next.onclick = () => { halt(); move(at + 1); if (next.disabled) back.focus(); };
  play.onclick = () => {
    if (timer) return halt(); if (at === R.steps.length) move(0);
    play.textContent = 'Pause'; $('.tr-say').setAttribute('aria-live', 'off'); move(at + 1);
    timer = setInterval(() => { if (!box.isConnected || at >= R.steps.length) return halt(); move(at + 1); if (at >= R.steps.length) halt(); }, 1300);
  };
  box.addEventListener('click', e => { const b = e.target.closest('[data-run]'); if (b) load(+b.dataset.run); });
  load(0); return box;
};
// For testing. Gives every run of a trace, with its output (input prompts left out, as in pyWith).
window.traceRuns = body => { const {code, runs} = split(body); return runs.map(inputs => { const r = run(code, inputs); return {code, inputs, out: r.bare, fault: r.fault, steps: r.steps.length}; }); };
}
