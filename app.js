// Reads the lesson text in content-*.js, builds the pages and moves between them.
const TOPICS = [
  {id: 'sdd', name: 'Software design and development', src: SDD, sum: 'Plan, write, test and evaluate programs in Python.', cert: 'Section 1 of the exam and Task 1 of the assignment. Everyone does this topic.'},
  {id: 'cs', name: 'Computer systems', src: CS, sum: 'Binary, graphics, what is inside a computer, energy use and security.', cert: 'Section 1 of the exam. Everyone does this topic.'},
  {id: 'ddd', name: 'Database design and development', src: DDD, sum: 'Design linked tables and question them with SQL.', cert: 'An option: you answer on databases or on web, not both.'},
  {id: 'wdd', name: 'Web design and development', src: WDD, sum: 'Design and build pages with HTML, CSS and JavaScript.', cert: 'An option: you answer on web or on databases, not both.'}
];
const SPEC = 'https://www.sqa.org.uk/files_ccc/n5-course-spec-computing-science.pdf', N5PAGE = 'https://www.sqa.org.uk/sqa/56919.html';

// ---------- reading the lesson text ----------
const inline = s => { // code is set aside first, so ** inside it is not read as bold
  const keep = [];
  return esc(s).replace(/~([^~]+)~/g, (_, c) => `\u0001${keep.push(c) - 1}\u0001`).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\[([^\]]+)\]\((#[\w-]+|https:[^)]+)\)/g, '<a href="$2">$1</a>').replace(/\u0001(\d+)\u0001/g, (_, n) => `<code>${keep[n]}</code>`);
};
const LESSONS = [];
for (const t of TOPICS) {
  let g = '', cur, inside = false; t.lessons = [];
  for (const line of t.src.split('\n')) {
    if (line.startsWith(':::')) inside = line.trim() !== ':::'; // a # inside code is a comment, not a lesson
    if (inside) cur.lines.push(line);
    else if (line.startsWith('@')) g = line.slice(1).trim();
    else if (line.startsWith('# ')) { const [title, slug, sum] = line.slice(2).split(' | '); cur = {title, id: t.id + '-' + slug, sum, g, topic: t, lines: []}; t.lessons.push(cur); LESSONS.push(cur); }
    else cur?.lines.push(line);
  }
}
function blocks(lines) {
  const out = []; let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (l.startsWith(':::')) {
      const [type, ...rest] = l.slice(3).trim().split(' '), body = []; i++;
      while (i < lines.length && lines[i].trim() !== ':::') body.push(lines[i++]);
      i++; out.push({type, arg: rest.join(' '), body: body.join('\n')});
    } else if (/^## /.test(l)) { out.push({type: 'h2', body: l.slice(3)}); i++; }
    else if (/^### /.test(l)) { out.push({type: 'h3', body: l.slice(4)}); i++; }
    else if (/^- /.test(l) || /^\d+\. /.test(l)) {
      const o = /^\d/.test(l), it = []; while (i < lines.length && /^(- |\d+\. )/.test(lines[i])) it.push(lines[i++].replace(/^(- |\d+\. )/, ''));
      out.push({type: o ? 'ol' : 'ul', items: it});
    } else if (l.startsWith('|')) { const r = []; while (i < lines.length && lines[i].startsWith('|')) r.push(lines[i++].split('|').slice(1, -1).map(x => x.trim())); out.push({type: 'table', rows: r}); }
    else { if (l.trim()) out.push({type: 'p', body: l}); i++; }
  }
  return out;
}
const li = a => a.map(x => `<li>${inline(x)}</li>`).join('');
const parts = b => b.split(/^===$/m).map(x => x.replace(/^\n|\n$/g, ''));
function quizOf(body) {
  return body.split(/^\?\? /m).slice(1).map(q => {
    const L = q.trimEnd().split('\n'), o = {q: '', a: [], why: ''};
    for (const l of L) { if (l.startsWith('+ ')) o.a.push([l.slice(2), 1]); else if (l.startsWith('- ')) o.a.push([l.slice(2), 0]); else if (l.startsWith('! ')) o.why = l.slice(2); else o.q += (o.q ? '\n' : '') + l; }
    return o;
  });
}
const quizFor = l => l.quiz ??= blocks(l.lines).filter(b => b.type === 'quiz').flatMap(b => quizOf(b.body));
// Every question for a lesson: the four in the lesson plus any in bank.js
const poolFor = l => l.pool ??= [...quizFor(l), ...(BANK[l.id] ? quizOf(BANK[l.id]) : [])];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---------- progress ----------
const done = () => store.get('done', {});
const mark = (id, on = true) => { const d = done(); if (on) d[id] = 1; else delete d[id]; store.set('done', d); };
const passed = () => store.get('passed', {}); // tasks that have been checked and were right
const count = t => { const d = done(); return t.lessons.filter(l => d[l.id]).length; };

// ---------- lesson parts ----------
function drawQuiz(title, qs, onEnd) {
  const box = el(`<section class="quiz"><h2>${title}</h2><p>${qs.length} questions. Each answer is explained.</p></section>`); let right = 0, n = 0;
  qs.forEach(q => {
    const d = el(`<div class="q"><p>${inline(q.q)}</p></div>`);
    shuffle(q.a).forEach(([t, ok]) => {
      const b = el(`<button type="button">${inline(t)}</button>`); b.ok = ok;
      b.onclick = () => {
        d.querySelectorAll('button').forEach(x => { x.disabled = true; if (x.ok) x.classList.add('r'); }); if (!ok) b.classList.add('w');
        right += ok; n++;
        d.append(el(`<p class="why" role="status"><b class="${ok ? 'ok' : 'no'}">${ok ? 'Correct.' : 'Not this time.'}</b> ${inline(q.why)}</p>`));
        if (n === qs.length) {
          const e = el(`<div><p class="big">${right} out of ${n}</p><p>${right === n ? 'Full marks.' : right / n >= .7 ? 'Good work. Read over any you missed.' : 'Go back over the lesson, then try again.'}</p><button class="btn" type="button">Try again</button></div>`);
          e.querySelector('button').onclick = () => box.replaceWith(drawQuiz(title, onEnd?.again ? onEnd.again() : qs, onEnd)); box.append(e); onEnd?.(right, n);
        }
      };
      d.append(b);
    }); box.append(d);
  });
  return box;
}
// info: {no, of, key, onPass} numbers the task and remembers when it is passed. A first line starting with ! is the title.
function drawTask(kind, body, id, info) {
  let [prompt, starter, solution, tests = ''] = parts(body), title = 'Your turn';
  if (prompt.trimStart().startsWith('!')) { const L = prompt.trimStart().split('\n'); title = L.shift().slice(1).trim() || title; prompt = L.join('\n'); }
  const box = el(`<section class="task">${info ? `<p class="tno"><span>Task ${info.no} of ${info.of}</span><span class="got">${icon('tick')}Done</span></p>` : ''}<h3>${inline(title)}</h3>${prompt.split('\n').filter(Boolean).map(p => `<p>${inline(p)}</p>`).join('')}</section>`), ed = makeEditor(kind, starter, {id});
  if (info && passed()[info.key]) box.classList.add('passed');
  const row = el('<div class="row" style="margin-top:14px"><button class="btn chk" type="button">Check my answer</button><button class="btn alt sol" type="button">Show a solution</button></div>'), fb = el('<p class="fb" role="status"></p>');
  let tried = false; // the solution asks pupils to have a go first, once
  row.querySelector('.chk').onclick = async e => {
    tried = true;
    const b = e.currentTarget; b.disabled = true; stopPy?.(); fb.className = 'fb'; fb.textContent = 'Checking…';
    let r; try { r = await checkTask(kind, ed.code(), solution, tests.split('\n').filter(x => x.trim())); } catch (x) { r = {ok: false, msg: String(x.message || x)}; }
    fb.className = 'fb ' + (r.ok ? 'ok' : 'no'); fb.textContent = r.ok ? 'Correct, well done.' : r.msg; b.disabled = false;
    if (r.ok && info) { const p = passed(); p[info.key] = 1; store.set('passed', p); box.classList.add('passed'); info.onPass?.(); }
  };
  row.querySelector('.sol').onclick = e => { if (!tried) { tried = true; fb.className = 'fb'; fb.textContent = 'Have a go first, then press Check my answer. Really stuck? Press Show a solution again.'; return; } const s = box.querySelector('.stat'); if (s) { s.remove(); e.target.textContent = 'Show a solution'; } else { box.append(el(`<pre class="stat">${paint(solution, kind)}</pre>`)); e.target.textContent = 'Hide the solution'; } };
  box.append(ed, row, fb); return box;
}
function drawBlock(b, id, info) {
  switch (b.type) {
    case 'h2': case 'h3': case 'p': return el(`<${b.type}>${inline(b.body)}</${b.type}>`);
    case 'ul': return el(`<ul>${li(b.items)}</ul>`);
    case 'ol': return el(`<ol class="steps">${li(b.items)}</ol>`);
    case 'table': return el(`<div class="scroll"><table><thead><tr>${b.rows[0].map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${b.rows.slice(1).map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
    case 'code': return el(`<pre class="stat">${paint(b.body, b.arg)}</pre>`);
    case 'py': case 'sql': case 'web': return makeEditor(b.type, b.body, {id, label: b.arg || undefined});
    case 'task': return drawTask(b.arg, b.body, id, info);
    case 'key': return el(`<div class="key"><b>${b.arg || 'Key points'}</b><ul>${li(b.body.split('\n').filter(Boolean).map(x => x.replace(/^- /, '')))}</ul></div>`);
    case 'mistake': return el(`<div class="mistake"><b>Common mistake</b>${b.body.split('\n').filter(Boolean).map(x => `<p>${inline(x)}</p>`).join('')}</div>`);
    case 'fig': return el(`<figure>${FIGS[b.arg]()}<figcaption>${inline(b.body)}</figcaption></figure>`);
    case 'w': return WIDGETS[b.arg]();
    case 'sort': return WIDGETS.sort(b.arg, b.body);
    case 'trace': return TRACE(b.body, b.arg);
    case 'nav': return WIDGETS.nav(b.body);
    case 'exam': if (window.EXAM) { const [q, a] = parts(b.body); return EXAM(q, a, id); } { const [q, a] = parts(b.body); return el(`<section class="exam"><h3>Exam-style question</h3><p>${inline(q)}</p><details><summary>Show a model answer</summary><p>${inline(a)}</p></details></section>`); }
  }
  throw new Error('Unknown block ' + b.type);
}

// ---------- pages ----------
const main = document.getElementById('main');
// Line icons, drawn on a 24 by 24 grid
const icon = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${{
  sdd: 'M4.5 4h15A1.5 1.5 0 0 1 21 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5v-13A1.5 1.5 0 0 1 4.5 4zM7 9l3 3-3 3M12.5 15.500H17',
  cs: 'M7 7h10v10H7zM10 10.500h4v3h-4zM9.500 7V3.500M14.500 7V3.500M9.500 20.500V17M14.500 20.500V17M7 9.500H3.500M7 14.500H3.500M20.500 9.500H17M20.500 14.500H17',
  ddd: 'M3 4h8v8H3zM3 7h8M13 12h8v8h-8zM13 15h8M7 12v5h6',
  wdd: 'M21 11V5.500A1.500 1.500 0 0 0 19.500 4h-15A1.500 1.500 0 0 0 3 5.500v11A1.500 1.500 0 0 0 4.500 18H11M3 8h18M6 6h.01M13.500 12.500l7 2.800-3 1.400-1.300 3z',
  exam: 'M6 3h8l4 4v14H6zM14 3v4h4M9 13.500l2 2 4-4.500',
  games: 'M8 7h8a5 5 0 0 1 5 5.500c-.2 3-1 5-2.600 5-1.700 0-2.200-2.500-3.900-2.500h-5c-1.700 0-2.200 2.500-3.900 2.500-1.600 0-2.400-2-2.600-5A5 5 0 0 1 8 7zM8 9.500v3M6.500 11h3M15 12h.01M17.500 10h.01',
  play: 'M4 4h16v16H4zM10 8.500v7l5.500-3.500z',
  quiz: 'M4 5h16v11h-8l-4.500 4v-4H4zM9.800 8.800c.3-2.200 4.400-2 4.400.2 0 1.500-2.200 1.500-2.200 2.700M12 13.600h.01',
  read: 'M12 6.500C10 5 7 4.500 3.500 4.500v13c3.500 0 6.500.5 8.500 2 2-1.500 5-2 8.500-2v-13C17 4.500 14 5 12 6.500zM12 6.500v13',
  arrow: 'M5 12h14M13 6l6 6-6 6', back: 'M19 12H5M11 6l-6 6 6 6', tick: 'M5 12.500l4.500 4.500L19 7.500', bolt: 'M13 3 5 13.500h6L10.500 21 19 10h-6.500z'
}[n]}"/></svg>`;
const go = t => `<span class="go">${t} ${icon('arrow')}</span>`;
// The coloured strip at the top of a page. i is an icon name or an SVG string.
const banner = ({i, h, p, back, more = ''}) => `<section class="top"><a class="back" href="#${back[0]}">${icon('back')}${esc(back[1])}</a><div class="head"><span class="tile">${i.startsWith('<') ? i : icon(i)}</span><div><h1>${esc(h)}</h1><p>${esc(p)}</p></div></div>${more ? `<div class="row">${more}</div>` : ''}</section>`;
const link = l => { const d = done()[l.id]; return `<a class="chap" href="#${l.id}"><span class="tick ${d ? 'y' : ''}">${d ? icon('tick') : l.topic.lessons.indexOf(l) + 1}</span><span><b>${esc(l.title)}</b><small>${d ? 'Done. ' : ''}${esc(l.sum)}</small></span>${icon('arrow')}</a>`; };
const HUES = ['sdd', 'wdd', 'ddd', 'cs'];
const gameCard = (g, n) => `<a class="gcard t-${HUES[n % 4]}" href="#game-${g.id}"><span class="art">${g.icon || icon(['bolt', 'games', 'quiz', 'play'][n % 4])}</span><span class="txt"><b>${esc(g.name)}</b><small>${esc(g.sum)}</small>${go('Play')}</span></a>`;
const bar = n => `<div class="bar" aria-hidden="true"><i style="width:${n * 100}%"></i></div>`;
function home() {
  main.innerHTML = `<section class="hero"><div><h1>National 5 Computing Science, <em>free for everyone</em></h1><p>${LESSONS.length} step-by-step lessons with code you can run, games to play and quizzes that explain the answer.</p><div class="row"><a class="btn white" id="go" href="#sdd">Start learning</a><a class="btn glass" href="#games">Play a game</a></div><ul class="facts">${['Nothing to pay', 'No account', 'Works on a phone'].map(x => `<li>${icon('tick')}${x}</li>`).join('')}</ul></div></section>
  <section class="sec"><h2>Pick a topic</h2><p>Everyone does software and systems. Your class then does databases or web.</p><div class="topics">${TOPICS.map(t => `<a class="tcard t-${t.id}" href="#${t.id}"><span class="tile">${icon(t.id)}</span><h2>${t.name}</h2><p>${t.sum}</p><div class="demo" data-d="${t.id}" aria-hidden="true"></div><div class="foot"><span>${count(t)} of ${t.lessons.length} lessons done</span>${bar(count(t) / t.lessons.length)}${go('Explore')}</div></a>`).join('')}
  <a class="tcard wide t-exam" href="#papers"><span class="tile">${icon('exam')}</span><h2>Exam and past papers</h2><p>Tick off every term in the course, sit a practice paper and find the official past papers.</p><div class="foot">${go('Explore')}</div></a></div></section>
  ${GAMES.length ? `<section class="sec"><h2>Learn it by playing it</h2><p>The games ask questions from the lessons, so playing is revision too.</p><div class="games">${GAMES.slice(0, 3).map(gameCard).join('')}</div>${GAMES.length > 3 ? `<div class="end"><a class="btn" href="#games">See all ${GAMES.length} games</a></div>` : ''}</section>` : ''}
  <section class="sec"><h2>How a lesson works</h2><div class="how"><div><span class="tile">${icon('read')}</span><h3>Read a little</h3><p>One small step at a time, in plain language, with an example you can see.</p></div><div><span class="tile">${icon('sdd')}</span><h3>Try it yourself</h3><p>Write Python, SQL and HTML in the page. It checks your answer and tells you what to fix.</p></div><div><span class="tile">${icon('quiz')}</span><h3>See what sticks</h3><p>Take the quiz at the end. Finished lessons get a tick, saved on this device.</p></div></div></section>`;
  main.querySelector('.hero').append(makeEditor('py', 'name = input("What is your name? ")\ngoals = int(input("Goals scored? "))\n\nif goals >= 3:\n    print("Hat-trick for", name)\nelse:\n    print(name, "needs", 3 - goals, "more")', {label: 'Try it: press Run'}));
  const last = LESSONS.find(l => l.id === store.get('last')); if (last) { const g = main.querySelector('#go'); g.href = '#' + last.id; g.textContent = 'Carry on: ' + last.title; }
}
function topic(t) {
  const gs = [...new Set(t.lessons.map(l => l.g))], n = count(t), D = done();
  main.innerHTML = banner({i: t.id, h: t.name, p: t.sum, back: ['home', 'All topics'], more: `<a class="btn white" href="#mix-${t.id}">Mixed quiz</a>${GAMES.length ? '<a class="btn glass" href="#games">Games</a>' : ''}`}) +
  `<div class="wrap"><div class="card meter"><p><b>Where it counts</b><br>${t.cert}</p><div><p><b>Your progress</b><br>${n} of ${t.lessons.length} lessons done</p>${bar(n / t.lessons.length)}</div></div>${gs.map(g => { const L = t.lessons.filter(l => l.g === g); return `<div class="stage"><h2>${g}</h2><span>${L.filter(l => D[l.id]).length} of ${L.length} done</span></div><div class="list">${L.map(link).join('')}</div>`; }).join('')}</div>`;
}
const wide = matchMedia('(min-width:941px)');
wide.onchange = () => { const d = main.querySelector('.side details'); if (d) d.open = wide.matches; };
const jump = e => { e.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'start'}); e.tabIndex = -1; e.focus({preventScroll: true}); };
function lesson(l) {
  const T = l.topic, i = T.lessons.indexOf(l), prev = T.lessons[i - 1], next = T.lessons[i + 1], D = done(); let g = '';
  main.innerHTML = banner({i: T.id, h: l.title, p: l.sum, back: [T.id, T.name]}) + `<div class="lesson"><aside class="side" aria-label="Lessons in this topic"><details ${wide.matches ? 'open' : ''}><summary>All lessons in ${T.name.toLowerCase()}</summary>${T.lessons.map(x => (x.g !== g ? `<b>${g = x.g}</b>` : '') + `<a href="#${x.id}" class="${x === l ? 'on' : ''}" ${x === l ? 'aria-current="page"' : ''}><span>${D[x.id] ? '✓' : ''}</span>${esc(x.title)}</a>`).join('')}</details></aside><article><nav class="crumb" aria-label="Breadcrumb"><a href="#home">National 5</a><span>/</span><a href="#${T.id}">${T.name}</a><span>/</span><span>Lesson ${i + 1} of ${T.lessons.length}</span></nav><div class="acts"><button class="btn" type="button">${icon('bolt')}Practice</button></div></article></div>`;
  const a = main.querySelector('article'), side = main.querySelector('.side'), on = side.querySelector('.on');
  if (wide.matches) side.scrollTop = on.offsetTop - 120;
  // each h2 starts a new numbered step
  const B = blocks(l.lines).filter(b => b.type !== 'quiz'), of = B.filter(b => b.type === 'task').length, tasks = []; let step = null, no = 0, exam = null;
  const track = el(`<div class="track"><span role="status"></span><div aria-hidden="true">${'<i></i>'.repeat(of)}</div></div>`);
  const tally = () => { const p = passed(), y = tasks.map(t => p[t.key]); track.querySelectorAll('i').forEach((x, n) => x.classList.toggle('y', !!y[n])); track.firstChild.textContent = `Tasks done: ${y.filter(Boolean).length} of ${of}`; };
  if (of) a.append(track);
  const teach = typeof TEACHER === 'function' && TEACHER(l.id); if (teach) a.append(teach);
  B.forEach((b, n) => {
    if (b.type === 'h2' || !step) a.append(step = el('<section class="step"></section>'));
    const info = b.type === 'task' ? {no: tasks.length + 1, of, key: `${l.id}:${tasks.length + 1}`, onPass: tally} : null, e = drawBlock(b, l.id + '-' + n, info);
    if (b.type === 'h2') e.prepend(el(`<span class="num">${++no}</span>`));
    if (info) tasks.push({key: info.key, e}); if (b.type === 'exam') exam ??= e;
    step.append(e);
  });
  a.querySelectorAll('.step>h2').forEach(h => { const s = document.createElement('span'); s.append(...[...h.childNodes].slice(1)); h.append(s); });
  tally();
  const mk = el('<button class="btn alt" type="button"></button>'), lab = () => { mk.textContent = done()[l.id] ? '✓ Done (undo)' : 'Mark as done'; };
  mk.onclick = () => { mark(l.id, !done()[l.id]); lab(); }; lab();
  // Practice: the button at the top leads to this chooser
  const pick = el(`<section class="pick"><h2>Practice</h2><p>Choose how you want to practise.</p><div class="opts"></div></section>`), opts = pick.querySelector('.opts');
  const opt = (ic, name, sum, to) => { const f = typeof to === 'function', o = el(`<${f ? 'button type="button"' : `a href="${to}"`}><span class="tile">${icon(ic)}</span><span><b>${name}</b><small>${sum}</small></span></${f ? 'button' : 'a'}>`); if (f) o.onclick = () => jump(to()); opts.append(o); };
  opt('quiz', 'Quick quiz', `${quizFor(l).length} questions`, () => a.querySelector(':scope>.quiz'));
  if (of) opt(T.id, of > 1 ? 'Coding tasks' : 'Coding task', of > 1 ? `Go to the next of ${of} tasks` : 'Write it and check it', () => { const p = passed(); return (tasks.find(t => !p[t.key]) || tasks[0]).e; });
  if (exam) opt('exam', 'Exam question', 'With a model answer', () => exam);
  if (GAMES.length) opt('games', 'Games', 'Pick a game and a topic', '#games');
  const acts = a.querySelector('.acts'); acts.firstChild.onclick = () => jump(pick.querySelector('h2'));
  const ex = el(exam ? `<button class="btn alt" type="button">${icon('exam')}Exam question</button>` : `<a class="btn alt" href="#papers">${icon('exam')}Exam practice</a>`); if (exam) ex.onclick = () => jump(exam); acts.append(ex);
  const jot = typeof takeNote === 'function' && takeNote(l.id); if (jot) a.append(jot);
  a.append(pick, drawQuiz('Quick quiz', quizFor(l), (r, n) => { if (r / n >= .7) { mark(l.id); lab(); } }));
  const past = typeof PASTLINKS === 'function' && PASTLINKS(l.id); if (past) { const s = el('<section class="step"></section>'); s.append(past); a.append(s); }
  const end = el('<div class="end"></div>'); end.append(mk); a.append(end);
  a.append(el(`<nav class="pn" aria-label="Lesson">${prev ? `<a href="#${prev.id}"><small>Back</small>${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a href="#${next.id}"><small>Next</small>${esc(next.title)}</a>` : `<a href="#mix-${T.id}"><small>Next</small>Mixed quiz</a>`}</nav>`)); store.set('last', l.id);
}
function mix(t) {
  const pick = () => shuffle(t.lessons.flatMap(poolFor)).slice(0, 10), end = () => {}; end.again = pick;
  main.innerHTML = banner({i: 'quiz', h: 'Mixed quiz', p: `Ten questions picked at random from ${t.name.toLowerCase()}. You get a different set each time.`, back: [t.id, t.name]}) + '<div class="wrap"></div>';
  main.querySelector('.wrap').append(drawQuiz('Ten questions', pick(), end));
}
const PLAY = {
  py: ['Python', 'import random\n\nsecret = random.randint(1, 20)\nguess = 0\n\nwhile guess != secret:\n    guess = int(input("Guess a number from 1 to 20: "))\n    if guess < secret:\n        print("Too low")\n    elif guess > secret:\n        print("Too high")\n\nprint("Correct!")', 'Write any National 5 Python program. ~random~ is included.'],
  sql: ['SQL', 'SELECT name, breed, age\nFROM Dog\nWHERE size = "Medium"\nORDER BY age ASC;', 'The database has two linked tables, **Dog** (dogID, name, breed, size, age, fee, goodWithKids, arrived, centreID*) and **Centre** (centreID, centreName, town, phone).'],
  web: ['Web page', '<!DOCTYPE html>\n<html>\n<head>\n    <title>My page</title>\n    <style>\n        body { font-family: Arial; background-color: lightcyan; }\n        h1 { color: darkblue; text-align: center; }\n    </style>\n</head>\n<body>\n    <h1>Hello Scotland</h1>\n    <img src="loch.jpg"\n         onmouseover="this.src=\'sunset.jpg\'"\n         onmouseout="this.src=\'loch.jpg\'">\n    <p>Point at the picture.</p>\n</body>\n</html>', 'Pictures you can use: ~loch.jpg~, ~sunset.jpg~, ~dog.png~ and ~logo.png~. Sound: ~tune.mp3~.']
};
function play(k = 'py') {
  main.innerHTML = banner({i: 'play', h: 'Playground', p: 'A blank space to try ideas. Your code is kept on this device.', back: ['home', 'Home'], more: Object.entries(PLAY).map(([i, p]) => `<a class="btn ${i === k ? 'white' : 'glass'}" ${i === k ? 'aria-current="page"' : ''} href="#play-${i}">${p[0]}</a>`).join('')}) + `<div class="wrap"><p>${inline(PLAY[k][2])}</p></div>`;
  main.querySelector('.wrap').append(makeEditor(k, PLAY[k][1], {id: 'play-' + k}));
}
// One exam-style question at a time from EXAMSET (exam.js)
function examPractice() {
  if (typeof EXAMSET === 'undefined' || !window.EXAM || !EXAMSET.length) return null;
  const box = el('<section class="card"><h2>Practise exam-style questions</h2><p>Our own questions, written in the style of the exam. Write your answer, then mark it.</p><div class="row" role="group" aria-label="Topic"></div><div class="slot"></div><div class="row"><button class="btn" type="button">Next question</button><span role="status"></span></div></section>');
  const [chips, foot] = box.querySelectorAll('.row'), slot = box.querySelector('.slot'); let set, n;
  const draw = () => { const x = set[n]; slot.replaceChildren(EXAM(x.q, x.a, x.id)); foot.lastChild.textContent = `Question ${n + 1} of ${set.length}`; };
  const use = id => { set = shuffle(EXAMSET.filter(x => !id || x.topic === id)); n = 0; chips.querySelectorAll('button').forEach(b => { const y = b.dataset.t === id; b.classList.toggle('on', y); b.setAttribute('aria-pressed', y); }); draw(); };
  [['', 'All topics'], ...TOPICS.filter(t => EXAMSET.some(x => x.topic === t.id)).map(t => [t.id, t.name])].forEach(([id, name]) => { const b = el(`<button class="chip" type="button" data-t="${id}">${name}</button>`); b.onclick = () => use(id); chips.append(b); });
  foot.firstChild.onclick = () => { n = (n + 1) % set.length; draw(); jump(slot); };
  use(''); return box;
}
function papers() {
  main.innerHTML = banner({i: 'exam', h: 'Exam and past papers', p: '120 marks decide your grade: 80 from the question paper and 40 from the assignment.', back: ['home', 'Home'], more: `<a class="btn white" href="${N5PAGE}">Official past papers and marking instructions</a>`}) + `<div class="wrap"><div class="card">
  <h2>The question paper: 80 marks, 1 hour 30 minutes</h2><div class="scroll"><table><tr><th>Section</th><th>Topics</th><th>Marks</th></tr><tr><td>1, everyone</td><td>Software design and development, computer systems</td><td>55</td></tr><tr><td>2 or 3, one only</td><td>Database design and development, or web design and development</td><td>25</td></tr></table></div>
  <h2>The assignment: 40 marks, 6 hours in class</h2><div class="scroll"><table><tr><th>Task</th><th>Topic</th><th>Marks</th></tr><tr><td>1, everyone</td><td>Software design and development</td><td>25</td></tr><tr><td>2 or 3, one only</td><td>Database, or web</td><td>15</td></tr></table></div>
  <p>These figures come from the <a href="${SPEC}">National 5 course specification</a>. Arrangements can change, so check with your teacher.</p>
  </div><div class="card"><h2>How to use a past paper</h2><ol class="steps"><li>Try the question without notes, in exam time. 80 marks in 90 minutes is a little over a minute for each mark.</li><li>Mark it with the official marking instructions, not from memory.</li><li>For each mark you lost, open the matching lesson here and do its quiz.</li></ol>
  </div><div class="card"><h2>Command words</h2><div class="scroll"><table><tr><th>Word</th><th>What to write</th></tr><tr><td>State, name, identify</td><td>A short fact. No reason needed.</td></tr><tr><td>Describe</td><td>What something is or does, with detail. More than one word.</td></tr><tr><td>Explain</td><td>Give the reason. Use “because” or “so that”, and link it to the situation in the question.</td></tr></table></div>
  </div><div class="card"><h2>Mixed quizzes</h2><div class="row">${TOPICS.map(t => `<a class="btn alt" href="#mix-${t.id}">${t.name}</a>`).join('')}</div></div></div>`;
  const x = examPractice(); if (x) main.querySelector('.wrap').prepend(x);
  if (typeof checklist === 'function') main.querySelector('.wrap').prepend(el('<section class="card"><h2>Course checklist</h2><p>Every term in the course, with a definition to learn. Mark what you know and find what you still need to learn.</p><a class="btn" href="#checklist">Open the checklist</a></section>'));
  if (window.SITPAPER) main.querySelector('.wrap').prepend(el(`<section class="card"><h2>Sit a full practice paper</h2><p>80 marks, with an optional 90-minute timer. Mark it yourself at the end and get a list of lessons to revise. ${store.get('paper', {}).stage === 'sit' ? '<b>You have one in progress.</b>' : ''}</p><a class="btn" href="#practice-paper">${store.get('paper', {}).stage === 'sit' ? 'Carry on' : 'Open the paper'}</a></section>`));
}
function fullPaper() {
  main.innerHTML = banner({i: 'exam', h: 'Practice paper', p: 'A full National 5 paper, written for SandsCode.', back: ['papers', 'Exam and past papers']});
  leave = SITPAPER(main);
}
function higher() {
  main.innerHTML = banner({i: 'read', h: 'Higher is not here yet', p: 'SandsCode covers all of National 5 first. Higher builds on every National 5 topic, so these lessons are a good warm-up.', back: ['home', 'Home'], more: '<a class="btn white" href="#sdd">Go to National 5</a>'}) + `<div class="wrap"><div class="card"><h2>Official help for Higher</h2><p>Read the <a href="https://sqa.org.uk/files_ccc/h-course-spec-computing-science.pdf">Higher course specification</a> for everything the course includes.</p></div></div>`;
}

// ---------- games ----------
// Each game file adds {id, name, sum, how, icon?, play(box, ctx)} to GAMES. play may return a function that stops the game.
let leave = null;
function games() {
  main.innerHTML = banner({i: 'games', h: 'Games', p: 'Learn it by playing it. Pick a game, then pick a topic.', back: ['home', 'Home']}) + `<div class="wrap">${GAMES.length ? `<div class="games" style="margin:0">${GAMES.map(gameCard).join('')}</div>` : '<div class="card"><p>No games have loaded. Try a mixed quiz from any topic page.</p></div>'}</div>`;
}
function game(g) {
  main.innerHTML = banner({i: g.icon || 'games', h: g.name, p: g.how, back: ['games', 'All games']}) + '<div class="wrap gamebox"></div>';
  leave = g.play(main.querySelector('.gamebox'), {topics: TOPICS, questions: ids => shuffle(TOPICS.filter(t => !ids || ids.includes(t.id)).flatMap(t => t.lessons.flatMap(poolFor)))}) || null;
}

// ---------- moving about ----------
function show() {
  const h = location.hash.slice(1) || 'home'; if (h === "main") return;
  stopPy?.(); if (typeof stopTeacher === 'function') stopTeacher(); leave?.(); leave = null; const l = LESSONS.find(x => x.id === h), t = TOPICS.find(x => x.id === h), m = TOPICS.find(x => 'mix-' + x.id === h), p = h.match(/^play-(py|sql|web)$/);
  if (l) lesson(l); else if (t) topic(t); else if (m) mix(m); else if (p) play(p[1]); else if (h === 'playground') play(); else if (h === 'games') games(); else if (GAMES.some(g => 'game-' + g.id === h)) game(GAMES.find(g => 'game-' + g.id === h)); else if (h === 'papers') papers(); else if (h === 'practice-paper' && window.SITPAPER) fullPaper(); else if (h === 'checklist' && typeof checklist === 'function') checklist(); else if (h === 'higher') higher(); else home();
  main.className = l || t || m ? 't-' + (l?.topic || t || m).id : ['papers', 'practice-paper', 'checklist'].includes(h) ? 't-exam' : h.startsWith('game') ? 't-wdd' : h === 'higher' ? 't-cs' : '';
  const at = l ? l.topic.id : m ? m.id : h.startsWith('game-') ? 'games' : p ? 'playground' : h === 'practice-paper' || h === 'checklist' ? 'papers' : h;
  document.querySelectorAll('header nav a').forEach(a => { const y = a.hash === '#' + at; a.classList.toggle('on', y); if (y) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  document.title = (l?.title || t?.name || (h === 'home' ? '' : main.querySelector('h1')?.textContent)) ? `${l?.title || t?.name || main.querySelector('h1').textContent}, SandsCode` : 'SandsCode';
  scrollTo(0, 0);
}
const turn = () => typeof MOTION === 'undefined' ? show() : MOTION.go(show);
addEventListener('hashchange', turn);
document.getElementById('skip').onclick = e => { e.preventDefault(); main.focus(); };
{
  const s = document.getElementById('search'), hits = document.getElementById('hits');
  const text = l => l.text ??= (l.title + ' ' + l.sum + ' ' + l.lines.join(' ')).toLowerCase();
  s.oninput = () => {
    const w = s.value.toLowerCase().trim().split(/\s+/).filter(Boolean); hits.hidden = !w.length; if (!w.length) return;
    const f = LESSONS.map(l => [l, w.every(x => text(l).includes(x)) ? w.reduce((n, x) => n + (l.title.toLowerCase().includes(x) ? 50 : l.sum.toLowerCase().includes(x) ? 12 : 0) + Math.min(9, text(l).split(x).length), 0) : 0]).filter(x => x[1]).sort((a, b) => b[1] - a[1]).slice(0, 8);
    hits.innerHTML = f.length ? f.map(([l]) => `<a href="#${l.id}">${esc(l.title)}<small>${l.topic.name}</small></a>`).join('') : '<p>No lessons match. Try one word, such as “loop”.</p>';
  };
  s.onkeydown = e => { if (e.key === 'Enter') hits.querySelector('a')?.click(); if (e.key === 'Escape') hits.hidden = true; };
  document.addEventListener('click', e => { if (!e.target.closest('.find') || e.target.closest('#hits a')) hits.hidden = true; if (e.target.closest('#hits a')) s.value = ''; });
}
// The menu and search buttons on small screens
{
  const h = document.querySelector('header'), bs = [...h.querySelectorAll('.tog')];
  const set = c => { for (const b of bs) { const on = b.dataset.for === c && !h.classList.contains(c); h.classList.toggle(b.dataset.for, on); b.setAttribute('aria-expanded', on); } };
  bs.forEach(b => b.onclick = () => { set(b.dataset.for); if (h.classList.contains('seek')) document.getElementById('search').focus(); });
  addEventListener('hashchange', () => set()); h.addEventListener('click', e => { if (e.target.closest('nav a, .logo')) set(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { const b = bs.find(b => h.classList.contains(b.dataset.for)); if (b) { set(); b.focus(); } } });
}
turn();
