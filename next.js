// Two small helpers: AGAIN brings missed quiz questions back later, and NEXT picks the one "Next for you" step.
// Everything is kept on this device. A question is remembered by its lesson and its words, so an edited question is simply skipped.
const AGAIN = (() => {
  const CAP = 60, SESSION = 10; let map;
  // the day number uses the pupil's own calendar date
  const today = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
  // saved as {day, did, q: {'lesson|question': {n: times right, due: day}}}, oldest question first
  const load = () => { const s = store.get('again', {}), o = x => x && typeof x === 'object' && !Array.isArray(x), q = {}; if (o(s) && o(s.q)) for (const k in s.q) q[k] = {n: s.q[k]?.n === 1 ? 1 : 0, due: s.q[k]?.due}; return {day: s?.day, did: s?.day === today() ? +s.did || 0 : 0, q}; };
  // a date further away than we ever set came from a wrong clock, so the question is ready now
  const odd = x => !Number.isFinite(x.due) || x.due - today() > (x.n ? 3 : 1), ready = x => odd(x) || x.due <= today();
  const all = () => map ??= new Map(LESSONS.flatMap(l => poolFor(l).map(q => [l.id + '|' + q.q, {q, l}])));
  let keys; const keyOf = q => (keys ??= new Map([...all()].map(([k, x]) => [x.q, k]))).get(q);
  // call this once each time a question is answered
  function saw(q, ok) {
    const k = keyOf(q); if (!k) return; const s = load(), x = s.q[k], now = today();
    if (!ok) { delete s.q[k]; s.q[k] = {n: 0, due: now + 1}; const K = Object.keys(s.q), gone = K.filter(i => !all().has(i)); for (const i of [...gone, ...K.filter(i => !gone.includes(i))].slice(0, Math.max(0, K.length - CAP))) delete s.q[i]; }
    else if (x && ready(x)) { if (x.n && !odd(x)) delete s.q[k]; else s.q[k] = {n: 1, due: now + 3}; } // a right answer before it is due does not count: it is too soon to tell
    else return;
    store.set('again', s);
  }
  // the questions to try now, at most ten a day. The option the pupil does not take is left out.
  const due = () => { const s = load(), skip = NEXT.other(); return Object.keys(s.q).filter(k => ready(s.q[k]) && all().has(k) && all().get(k).l.topic.id !== skip).slice(0, Math.max(0, SESSION - s.did)).map(k => all().get(k).q); };
  const answered = () => { const s = load(); store.set('again', {...s, day: today(), did: s.did + 1}); };
  const lessonOf = q => all().get(keyOf(q))?.l;
  function page() {
    main.innerHTML = banner({i: 'quiz', h: 'Try these again', p: 'Questions from earlier, back for another go. Trying them after a break helps you remember.', back: ['home', 'Home']}) + '<div class="wrap"></div>';
    const w = main.querySelector('.wrap'), qs = shuffle(due());
    if (!qs.length) { w.append(el(`<div class="card"><h2>Nothing to try again right now</h2><p>If you miss a quiz question, it comes back here the next day.</p>${NEXT.html()}</div>`)); return; }
    const end = () => {}; end.links = end.once = true; end.each = answered; w.append(drawQuiz(qs.length > 1 ? `${qs.length} questions` : 'One question', qs, end));
  }
  return {saw, due, page, today, lessonOf};
})();

const NEXT = (() => {
  const paper = () => { const p = store.get('paper', {}); return p && typeof p === 'object' ? p : {}; };
  // Databases or web: the section chosen in the practice paper, or else the one the pupil has done more of
  function option() {
    const o = paper().opt || store.get('paper-last', {}).opt; if (o === 2 || o === 3) return o === 2 ? 'ddd' : 'wdd';
    const n = id => count(TOPICS.find(t => t.id === id)), a = n('ddd'), b = n('wdd'); if (a !== b) return a > b ? 'ddd' : 'wdd';
    const t = LESSONS.find(l => l.id === store.get('last'))?.topic.id; return t === 'ddd' || t === 'wdd' ? t : '';
  }
  const other = () => ({ddd: 'wdd', wdd: 'ddd'})[option()] || '';
  // Returns [{to, text}]. It is one step, except when the pupil still has to choose databases or web.
  function step(on) {
    const p = paper(), wrote = Object.values(p.ans || {}).some(x => String(x).trim());
    if (wrote && p.stage === 'sit') return [{to: 'practice-paper', text: 'Carry on with your practice paper'}];
    if (wrote && p.stage === 'mark' && typeof PAPER !== 'undefined' && PAPER.some(q => (q.s === 1 || q.s === p.opt) && q.b.some(b => b.id && p.got?.[b.id] == null))) return [{to: 'practice-paper', text: 'Finish marking your practice paper'}];
    const n = AGAIN.due().length; if (n) return [{to: 'again', text: `Try ${n} question${n > 1 ? 's' : ''} again`}];
    const D = done(), last = LESSONS.find(l => l.id === store.get('last')), opt = option(), skip = other(), T = id => TOPICS.find(t => t.id === id);
    const first = [on?.id, last?.topic.id].filter(id => id && id !== skip), order = [...new Set([...first, 'sdd', 'cs', opt].filter(Boolean))];
    for (const t of order.map(T)) {
      const i = last?.topic === t ? t.lessons.indexOf(last) : 0, l = [...t.lessons.slice(i), ...t.lessons.slice(0, i)].find(l => !D[l.id]);
      if (l) return [{to: l.id, text: l === last ? 'Carry on: ' + l.title : last || Object.keys(D).length ? l.title : 'Start: ' + l.title}];
    }
    if (!opt) return [{to: 'ddd', text: 'Databases'}, {to: 'wdd', text: 'Web'}];
    return p.stage === 'mark' ? [{to: 'papers', text: 'Practise exam-style questions'}] : [{to: 'practice-paper', text: 'Sit the practice paper'}];
  }
  const html = (on, look = '') => { const s = step(on); return `<div class="nx"><span>${s.length > 1 ? 'Next for you: pick the one your class does' : 'Next for you'}</span><div class="row">${s.map(x => `<a class="btn ${look}" href="#${x.to}">${esc(x.text)}</a>`).join('')}</div></div>`; };
  document.head.append(el('<style>.nx>span{display:block;font-weight:500;font-size:15px;margin-bottom:6px}.top .nx .row{margin:0}.row:has(>.nx){align-items:flex-end}.nx .btn{max-width:100%}.quiz .nx{margin:18px 0 12px}.quiz .back-to{margin:6px 0;padding:0;list-style:none}.quiz .back-to a{display:inline-flex;align-items:center;min-height:44px}</style>'));
  return {step, html, option, other};
})();
