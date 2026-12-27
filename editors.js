// Code editors: Python (Skulpt), SQL (sql.js) and web pages (sandboxed frame).
// Each editor is an element made by makeEditor(kind, starter, options).
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };
// If the browser will not save, the value is kept until the page closes and a message says so.
const store = {
  kept: {},
  get(k, d) { try { return JSON.parse(this.kept[k] ?? localStorage.getItem('sands-' + k)) ?? d; } catch { return d; } },
  set(k, v) { const s = JSON.stringify(v); try { localStorage.setItem('sands-' + k, s); delete this.kept[k]; return true; } catch { this.kept[k] = s; cannotSave(); return false; } },
  del(k) { delete this.kept[k]; try { localStorage.removeItem('sands-' + k); } catch {} }
};
let warned = false;
function cannotSave() {
  if (warned) return; warned = true;
  const b = el('<div class="nosave"><p role="status"></p><button class="btn" type="button">OK</button></div>'); document.body.append(b);
  setTimeout(() => { b.firstChild.textContent = 'This browser cannot save your work. You can carry on, but your work will be gone when you close or reload this page. Copy anything you want to keep.'; }, 50);
  b.lastChild.onclick = () => { b.remove(); document.getElementById('main').focus({preventScroll: true}); };
}

// ---------- highlighting ----------
const RULES = {
  py: /(#.*)|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|\b(and|or|not|if|elif|else|for|while|in|import|from|def|return|True|False|None|break|pass)\b|\b(print|input|int|float|str|len|round|range|random|randint|bool|append)\b|\b(\d+(?:\.\d+)?)\b/g,
  sql: /(--.*)|("[^"\n]*"?|'[^'\n]*'?)|\b(SELECT|FROM|WHERE|AND|OR|ORDER|BY|ASC|DESC|INSERT|INTO|VALUES|UPDATE|SET|DELETE|NOT|NULL)\b|\b(TRUE|FALSE)\b|\b(\d+(?:\.\d+)?)\b/gi,
  web: /(<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/)|("[^"\n]*"?|'[^'\n]*')|(<\/?[a-zA-Z][a-zA-Z0-9]*|\/?>)|([a-z-]+(?=\s*:|=))|(#[0-9a-fA-F]{3,6}\b|\b\d+px\b)/g
};
function paint(code, kind) {
  let out = '', i = 0;
  if (!RULES[kind]) return esc(code);
  for (const m of code.matchAll(RULES[kind])) {
    out += esc(code.slice(i, m.index));
    const c = m[1] != null ? 'c' : m[2] != null ? 's' : m[3] != null ? 'k' : m[4] != null ? 'f' : 'n';
    out += `<span class="${c}">${esc(m[0])}</span>`;
    i = m.index + m[0].length;
  }
  return out + esc(code.slice(i));
}

// ---------- loading the engines only when needed ----------
const loaded = {};
const script = src => loaded[src] ??= new Promise((ok, no) => {
  const s = document.createElement('script'); s.src = src; s.onload = ok;
  s.onerror = () => { delete loaded[src]; no(new Error('Could not load. Check your connection and try again.')); };
  document.head.append(s);
});

// ---------- Python ----------
let stopPy = null;
const HINTS = [
  [/too big for this page/, 'This is an execution error. The program asked for more than this page can do. Use a smaller number.'],
  [/SyntaxError|bad input|bad token|IndentationError|TokenError|EOF/i, 'This is a syntax error: Python could not understand the code, so nothing ran. Check brackets, quotation marks, colons and indentation on that line, and the line above it.'],
  [/NameError/, 'This is an execution error. Python does not know that name. Check the spelling and capital letters, and that the variable was given a value first.'],
  [/IndexError/, 'This is an execution error. The program asked for an array position that does not exist. Remember the first index is 0.'],
  [/ValueError/, 'This is an execution error. A value could not be converted, such as turning the text "ten" into an integer.'],
  [/TypeError/, 'This is an execution error. Two data types do not work together here. You may need int(), float() or str().'],
  [/ZeroDivisionError/, 'This is an execution error. The program tried to divide by zero.'],
  [/./, 'This is an execution error: the program started, then crashed while it was running.']
];
// A huge range() or power is one long step, so Stop could not end it. Refuse those with a message.
function guardPython() {
  if (Sk.guarded) return; Sk.guarded = true;
  const P = Sk.builtin.range_.prototype, make = P.tp$new, bin = Sk.abstr.numberBinOp, inp = Sk.abstr.numberInplaceBinOp;
  const no = m => { throw new Sk.builtin.OverflowError(m + ' is too big for this page'); };
  P.tp$new = function (args, kw) {
    const n = args.map(x => x instanceof Sk.builtin.int_ ? Number(x.v) : NaN), [a, b, c] = n.length > 1 ? [n[0], n[1], n[2] ?? 1] : [0, n[0], 1];
    if ((b - a) / c > 1e6) no(`range(${n.join(', ')})`);
    return make.call(this, args, kw);
  };
  const pow = (a, b, op) => { if (op === 'Pow' && a instanceof Sk.builtin.int_ && b instanceof Sk.builtin.int_ && Number(b.v) * Math.log10(Math.abs(Number(a.v))) > 5e4) no(`${a.v} ** ${b.v}`); };
  Sk.abstr.numberBinOp = (a, b, op) => { pow(a, b, op); return bin(a, b, op); };
  Sk.abstr.numberInplaceBinOp = (a, b, op) => { pow(a, b, op); return inp(a, b, op); };
}
let busy = Promise.resolve(); // Skulpt is shared, so each program waits until the one before it has fully stopped
async function runPython(code, opts) {
  const before = busy; let free; busy = new Promise(ok => { free = ok; });
  try { await before; await runSkulpt(code, opts); } finally { free(); }
}
async function runSkulpt(code, {out, ask, stopped, begin}) {
  const halt = () => { if (stopped()) throw new Error('STOPPED'); };
  await script('lib/skulpt.min.js'); await script('lib/skulpt-stdlib.js'); begin?.(); halt(); guardPython();
  Sk.configure({
    output: out, inputfun: ask, inputfunTakesPrompt: true, __future__: Sk.python3,
    read: f => { if (Sk.builtinFiles?.files[f] === undefined) throw 'File not found: ' + f; return Sk.builtinFiles.files[f]; },
    yieldLimit: 80, execLimit: Number.POSITIVE_INFINITY, killableWhile: true, killableFor: true
  });
  await Sk.misceval.asyncToPromise(() => Sk.importMainWithBody('<stdin>', false, code, true), {'*': halt});
}
// Looks at the line Python could not read, and the one above, for the usual slips.
function syntaxHint(code, msg) {
  const n = +(msg.match(/line (\d+)/) || [])[1], L = code.split('\n'); if (!n) return '';
  const bare = s => s.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, '""').replace(/#.*/, ''), start = /^\s*(if|elif|else|for|while)\b/;
  const from = L.slice(0, n).map((x, k) => k).filter(k => L[k].trim()).slice(-2).reverse(); // this line, then the one before it
  for (const k of from) {
    const t = bare(L[k]).trimEnd(), o = (t.match(/[([]/g) || []).length, c = (t.match(/[)\]]/g) || []).length, w = `Look at line ${k + 1}: `;
    if (!t.trim()) continue;
    const left = t.replace(/""/g, ''), odd = /["']/.test(left);
    if (/[“”„]/.test(left) || !odd && /[‘’]/.test(left)) return w + 'it has a curly quotation mark. Python needs straight ones. Delete it and type " instead.';
    if (odd) return w + 'a quotation mark is missing. Text needs one at each end.';
    if (o > c) return w + 'a bracket is opened but never closed.';
    if (c > o) return w + 'there is one closing bracket too many.';
    if (/^\s*(If|Elif|Else|For|While|IF|ELIF|ELSE|FOR|WHILE)\b/.test(t)) return w + 'words such as if, else, for and while have no capital letters.';
    if (start.test(t) && !/:$/.test(t)) return w + `a line that starts with ${t.trim().match(/^\w+/)[0]} needs a colon at the end.`;
    if (/^\s*print\b\s*[^\s(=]/.test(t)) return w + 'print needs brackets around what it displays.';
    let deep = 0; // two values side by side inside brackets
    const gap = [...t.replace(/\b(and|or|not|in|is|if|else|for|lambda)\b/g, '+')].map(ch => { if (/[)\]]/.test(ch)) deep--; const x = deep > 0 ? ch : ';'; if (/[([]/.test(ch)) deep++; return x; }).join('');
    if (/(""|[\w)\]])\s+(""|\w)|""\w|[)\]]""|\w{2}""/.test(gap)) return w + 'something is missing between two values inside the brackets. Put a comma between them.';
    if (/^\s*(if|elif|while)\b/.test(t) && /[^=!<>]=[^=]/.test(t)) return w + 'use == to compare two values. A single = stores a value.';
    if (/^\s*else\b.*[^\s:].*:$/.test(t.replace(/^\s*else/, 'else').replace('else:', ''))) return w + 'else never has a condition. Use elif if you need one.';
  }
  const pad = x => x.search(/\S/), a = L[n - 1] || '', p = from[1] ?? -1, b = p >= 0 ? L[p] : '';
  if (a.trim() && start.test(b) && pad(a) <= pad(b)) return `Look at line ${n}: the line under ${b.trim().match(/^\w+/)[0]} must be indented by 4 spaces.`;
  if (a.trim() && pad(a) > (b ? pad(b) : 0) && !start.test(b)) return `Look at line ${n}: it is indented when it should not be. Take the spaces away from the start.`;
  if (/indent/i.test(msg)) return `Look at line ${n}: its indentation does not line up with the lines around it.`;
  return '';
}
const pyError = (e, code = '') => {
  const s = String(e?.toString?.() ?? e).replace(/^(ExternalError: )?Error: /, '').replace('<stdin>', 'your code');
  const tip = /bad input|bad token|SyntaxError|Indentation|TokenError|EOF/i.test(s) ? syntaxHint(code, s) : '';
  return {text: s, tip, hint: tip ? 'This is a syntax error, so nothing ran. ' + tip : HINTS.find(h => h[0].test(s))[1]};
};

// Runs code with fixed inputs, for checking tasks. Returns what was printed.
async function pyWith(code, inputs) {
  let text = '', q = [...inputs], end = Infinity, ended = false;
  stopPy?.(); const mine = stopPy = () => { ended = true; }; // only one program at a time, so a check and an editor never mix
  try { await runPython(code, {
    begin: () => { end = Date.now() + 5000; }, // the download does not count
    out: t => { text += t; },
    ask: () => { if (!q.length) throw new Error('Your program asked for more inputs than this task needs.'); return Promise.resolve(q.shift()); },
    stopped: () => ended || Date.now() > end
  }); } catch (e) { throw ended ? new Error('REPLACED') : e; } finally { if (stopPy === mine) stopPy = null; }
  return text;
}

// ---------- SQL ----------
const DB_SETUP = `
CREATE TABLE Centre(centreID TEXT PRIMARY KEY, centreName TEXT NOT NULL, town TEXT NOT NULL, phone TEXT);
CREATE TABLE Dog(dogID INTEGER PRIMARY KEY, name TEXT NOT NULL, breed TEXT, size TEXT CHECK(size IN ('Small','Medium','Large')), age INTEGER CHECK(age BETWEEN 0 AND 20), fee REAL, goodWithKids BOOLEAN, arrived DATE, centreID TEXT NOT NULL REFERENCES Centre(centreID));
INSERT INTO Centre VALUES ('C1','Clyde Paws','Glasgow','0141 555 0101'),('C2','Tay Tails','Dundee','01382 555 012'),('C3','Highland Hounds','Inverness','01463 555 013'),('C4','Forth Friends','Edinburgh','0131 555 0104');
INSERT INTO Dog VALUES
(1,'Biscuit','Labrador','Large',4,150,1,'2026-03-14','C1'),(2,'Haggis','Terrier','Small',2,120,1,'2026-05-02','C2'),
(3,'Skye','Collie','Medium',6,95,0,'2026-01-20','C3'),(4,'Bruno','Greyhound','Large',8,60,1,'2026-02-11','C1'),
(5,'Tattie','Terrier','Small',11,45,0,'2025-11-30','C4'),(6,'Moss','Collie','Medium',1,180,1,'2026-06-09','C3'),
(7,'Pepper','Spaniel','Medium',3,140,1,'2026-04-18','C4'),(8,'Angus','Labrador','Large',9,60,0,'2025-12-05','C2'),
(9,'Dot','Spaniel','Medium',5,110,1,'2026-05-27','C1'),(10,'Rory','Greyhound','Large',4,95,1,'2026-06-21','C4'),
(11,'Fern','Collie','Medium',4,150,1,'2026-03-03','C1'),(12,'Nip','Terrier','Small',7,80,0,'2026-02-24','C3');`;
let SQL;
async function newDB() {
  await script('lib/sql-asm.js');
  SQL ??= await initSqlJs();
  const db = new SQL.Database(); db.run('PRAGMA foreign_keys=ON;' + DB_SETUP); return db;
}
// Editors keep one database each. Free the ones whose editor has left the page.
const openDBs = [];
async function editorDB(box) {
  for (let i = openDBs.length - 1; i >= 0; i--) if (!openDBs[i].box.isConnected) { openDBs[i].db.close(); openDBs.splice(i, 1); }
  const db = await newDB(); openDBs.push({db, box}); return db;
}
function freeDB(db) { const i = openDBs.findIndex(x => x.db === db); if (i >= 0) { openDBs[i].db.close(); openDBs.splice(i, 1); } }
const cell = (v, col) => /goodWithKids$/i.test(col) && (v === 0 || v === 1) ? (v ? 'TRUE' : 'FALSE') : v === null ? '' : v;
const table = r => r ? `<table><thead><tr>${r.columns.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${r.values.map(v => `<tr>${v.map((x, i) => `<td>${esc(cell(x, r.columns[i]))}</td>`).join('')}</tr>`).join('')}</tbody></table>` : '';
function sqlRun(db, code) {
  const changes = /\b(insert\s+into|update|delete\s+from)\s+(\w+)/i.exec(code.replace(/--.*/g, ''));
  const res = db.exec(code);
  if (res.length) return res.map(r => table(r) + `<p>${r.values.length} row${r.values.length === 1 ? '' : 's'}</p>`).join('');
  if (changes) { const n = db.getRowsModified(), t = db.exec(`SELECT * FROM ${changes[2]}`)[0]; return `<p><b>${n} row${n === 1 ? '' : 's'} changed.</b> The ${esc(changes[2])} table is now:</p>` + table(t); }
  return '<p>The query ran, but no rows matched.</p>';
}
const sqlHint = m => /no such column/i.test(m) ? ' Check the spelling of the field name, and put text values inside quotation marks.' : /no such table/i.test(m) ? ' The tables are Dog and Centre.' : /FOREIGN KEY/i.test(m) ? ' Referential integrity stopped this: the foreign key must match a primary key in the other table.' : /syntax/i.test(m) ? ' Check commas, quotation marks and the order of the keywords.' : /CHECK/i.test(m) ? ' A validation rule stopped this value.' : /UNIQUE/i.test(m) ? ' That primary key is already used.' : '';

// ---------- web pages ----------
const pic = (w, h, body) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice">${body}</svg>`);
const MEDIA = {
  'loch.jpg': pic(240, 160, '<rect width="240" height="160" fill="#a9d4f5"/><path d="M0 95 60 40l45 40 40-55 95 70v20H0z" fill="#5b6fa8"/><path d="M0 100h240v60H0z" fill="#2f5f9e"/><path d="M20 120h70M120 135h90M60 148h60" stroke="#9cc7ee" stroke-width="3"/>'),
  'sunset.jpg': pic(240, 160, '<rect width="240" height="160" fill="#f7a35c"/><circle cx="150" cy="80" r="30" fill="#ffe08a"/><path d="M0 95 60 40l45 40 40-55 95 70v20H0z" fill="#5a3a68"/><path d="M0 100h240v60H0z" fill="#8a4a6e"/><path d="M20 120h70M120 135h90" stroke="#ffc58a" stroke-width="3"/>'),
  'dog.png': pic(240, 160, '<rect width="240" height="160" fill="#dfe6ff"/><ellipse cx="120" cy="90" rx="46" ry="42" fill="#c98a4b"/><ellipse cx="74" cy="80" rx="15" ry="34" fill="#7d4f26"/><ellipse cx="166" cy="80" rx="15" ry="34" fill="#7d4f26"/><circle cx="103" cy="82" r="6"/><circle cx="137" cy="82" r="6"/><ellipse cx="120" cy="103" rx="11" ry="8"/>'),
  'logo.png': pic(120, 80, '<rect width="240" height="160" rx="24" fill="#4c5fe0"/><circle cx="120" cy="80" r="42" fill="#fff"/><circle cx="120" cy="80" r="20" fill="#e07b39"/>')
};
let tune;
function tuneURI() { // a one second chime, made here so no file is needed
  if (tune) return tune;
  const n = 8000, b = new Uint8Array(44 + n), d = new DataView(b.buffer), w = (o, s) => [...s].forEach((c, i) => b[o + i] = c.charCodeAt(0));
  w(0, 'RIFF'); d.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true);
  d.setUint32(24, 8000, true); d.setUint32(28, 8000, true); d.setUint16(32, 1, true); d.setUint16(34, 8, true); w(36, 'data'); d.setUint32(40, n, true);
  for (let i = 0; i < n; i++) b[44 + i] = 128 + 60 * Math.sin(i / 8000 * 6.283 * (i < 3000 ? 523 : 784)) * (1 - i / n);
  return tune = 'data:audio/wav;base64,' + btoa(String.fromCharCode(...b));
}
function webDoc(code) {
  let h = code;
  for (const k in MEDIA) h = h.split(k).join(MEDIA[k]);
  h = h.split('tune.mp3').join(tuneURI());
  // links must not leave the preview
  return h + '<script>document.addEventListener("click",function(e){var a=e.target.closest("a");if(a&&!/^#/.test(a.getAttribute("href")||"")){e.preventDefault();var s=document.createElement("div");s.textContent="This link would open: "+a.getAttribute("href");s.style="position:fixed;left:0;right:0;bottom:0;background:#171d4a;color:#fff;padding:10px;font:15px sans-serif";document.body.append(s);setTimeout(function(){s.remove()},2500)}})<\/script>';
}

// ---------- the editor itself ----------
let edN = 0;
function makeEditor(kind, starter, {id, label} = {}) {
  const names = {py: 'Python', sql: 'SQL', web: 'HTML and CSS'};
  const n = ++edN, saved = id ? store.get('code-' + id) : null;
  const box = el(`<div class="ed" data-kind="${kind}"><div class="btns"><span>${label || names[kind]}</span>
    <button class="btn alt reset" type="button">Reset</button>${kind === 'py' ? '<button class="btn alt stop" type="button" hidden>Stop</button>' : ''}
    <button class="btn run" type="button">${kind === 'web' ? 'Show page' : 'Run'}</button></div>
    <div class="code"><pre aria-hidden="true"></pre><textarea id="${id || 'ed' + n}" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="${names[kind]} code editor. Press Escape then Tab to leave."></textarea></div></div>`);
  const ta = box.querySelector('textarea'), pre = box.querySelector('pre');
  const fold = el('<p class="fold">Press <b>Show page</b> to see what this code makes.</p>');
  const out = el(kind === 'py' ? '<div class="out" role="log"></div>' : kind === 'sql' ? '<div class="res"><p>Press Run to see the answer table.</p></div>' : '<iframe class="view" title="Your web page" sandbox="allow-scripts" hidden></iframe>');
  box.append(out); if (kind === 'web') box.append(fold); // the page is never built until it is asked for
  const draw = () => { pre.innerHTML = paint(ta.value, kind) + '\n'; };
  ta.value = saved ?? starter; draw();
  const reset = box.querySelector('.reset'); let old = null; // the code that Reset took away
  const keep = v => { old = v; reset.innerHTML = v === null ? 'Reset' : 'Undo<i>&nbsp;reset</i>'; if (v === null) reset.removeAttribute('aria-label'); else reset.setAttribute('aria-label', 'Undo reset'); };
  ta.addEventListener('input', () => { draw(); keep(null); if (id) store.set('code-' + id, ta.value); });
  let free = false;
  ta.addEventListener('keydown', e => {
    if (e.key === 'Escape') { free = true; return; }
    const s = ta.selectionStart, line = ta.value.slice(ta.value.lastIndexOf('\n', s - 1) + 1, s);
    const put = t => { e.preventDefault(); ta.setRangeText(t, s, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')); };
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); run(); }
    else if (e.key === 'Tab' && !e.shiftKey && !free) put('    ');
    else if (e.key === 'Enter') put('\n' + line.match(/^\s*/)[0] + (kind === 'py' && /:\s*(#.*)?$/.test(line) ? '    ' : ''));
    else if (e.key === 'Backspace' && kind === 'py' && s === ta.selectionEnd && line && /^( {4})+$/.test(line)) { e.preventDefault(); ta.setRangeText('', s - 4, s, 'end'); ta.dispatchEvent(new Event('input')); }
    if (e.key !== 'Tab') free = false;
  });
  let db, runs = 0; const b = box.querySelector('.run'), st = box.querySelector('.stop');
  const idle = () => { if (st.contains(document.activeElement)) b.focus({preventScroll: true}); st.hidden = true; out.querySelectorAll('.ask').forEach(i => i.remove()); };
  async function run() {
    if (kind === 'web') { fold.hidden = true; out.hidden = false; out.srcdoc = webDoc(ta.value); return; }
    if (kind === 'sql') {
      out.innerHTML = '<p>Running…</p>';
      try { db ??= await editorDB(box); out.innerHTML = sqlRun(db, ta.value); }
      catch (e) { const m = String(e.message || e); out.innerHTML = `<p class="no"><b>${esc(m)}.</b>${esc(sqlHint(m))}</p>`; }
      return;
    }
    stopPy?.();
    let dead = false, drop = null, asked = false; const turn = ++runs; // Run again starts afresh, and the old run must leave this one alone
    stopPy = () => { dead = true; drop?.(new Error('STOPPED')); };
    st.onclick = () => stopPy?.(); const mine = stopPy;
    out.textContent = window.Sk ? '' : 'Starting Python…'; st.hidden = false;
    let first = !window.Sk;
    const clear = () => { if (first) { out.textContent = ''; first = false; } };
    let chars = 0;
    try {
      await runPython(ta.value, {
        out: t => { if (dead) return; clear(); chars += t.length; if (chars > 40000) { dead = true; return; } out.append(t); out.scrollTop = 1e9; },
        ask: p => new Promise((ok, no) => {
          clear(); drop = no; out.append(p || '');
          const a = el('<span class="ask"><input aria-label="Type your answer, then press Enter" placeholder="Type here" autocomplete="off" autocapitalize="off"><button class="btn" type="button">Enter</button></span>'), i = a.firstChild;
          out.append(a); out.scrollTop = 1e9; i.focus({preventScroll: true}); asked = true;
          const send = () => { const v = i.value; a.replaceWith(v + '\n'); drop = null; ok(v); };
          a.lastChild.onclick = send; i.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); send(); } };
        }),
        stopped: () => dead
      });
      if (turn !== runs) return; clear(); if (!out.textContent) out.innerHTML = '<span class="hint">The program ran but did not display anything.</span>';
    } catch (e) {
      if (turn !== runs) return; clear(); idle();
      if (dead) out.append(el(`<span class="hint">${chars > 40000 ? 'Stopped: this program printed too much. Is there a loop that never ends?' : 'Program stopped.'}</span>`));
      else { const p = pyError(e, ta.value); out.append(el(`<span class="err">${esc(p.text)}</span>`), el(`<span class="hint">${esc(p.hint)}</span>`)); }
    }
    idle(); if (stopPy === mine) stopPy = null; if (asked && document.activeElement === document.body && box.isConnected) b.focus({preventScroll: true});
  }
  b.onclick = run;
  reset.onclick = () => {
    if (old !== null) { const v = old; ta.value = v; ta.dispatchEvent(new Event('input')); return; }
    if (kind === 'py') { stopPy?.(); runs++; idle(); }
    keep(ta.value === starter ? null : ta.value); ta.value = starter; draw(); if (db) freeDB(db); db = null; if (id) store.del('code-' + id);
    if (kind === 'web') { out.hidden = true; out.removeAttribute('srcdoc'); fold.hidden = false; } else if (kind === 'py') out.textContent = ''; else out.innerHTML = '<p>The database is back to how it started.</p>';
  };
  box.code = () => ta.value; box.set = v => { ta.value = v; ta.dispatchEvent(new Event('input')); };
  return box;
}

// ---------- checking tasks ----------
function compareSQL(a, b, code, solution) {
    let x, y;
    try { x = a.exec(code); } catch (e) { const m = String(e.message || e); return {ok: false, msg: m + '.' + sqlHint(m)}; }
    y = b.exec(solution);
    if (!y.length) {
      const all = d => JSON.stringify(['Dog', 'Centre'].map(t => d.exec(`SELECT * FROM ${t}`)[0]?.values));
      return all(a) === all(b) ? {ok: true} : {ok: false, msg: 'The tables do not have the right contents after your statement. Check which rows and values you changed.'};
    }
    if (!x.length) return {ok: false, msg: 'Your query gives no rows.'};
    const p = x.at(-1), q = y[0], short = c => c.replace(/.*\./, '').toLowerCase();
    if (p.columns.map(short).join() !== q.columns.map(short).join()) return {ok: false, msg: `The answer table should have these fields in this order: ${q.columns.join(', ')}.`};
    if (p.values.length !== q.values.length) return {ok: false, msg: `Your answer has ${p.values.length} rows but it should have ${q.values.length}. Check your WHERE line.`};
    const ord = /order\s+by/i.test(solution), rows = r => r.values.map(v => JSON.stringify(v));
    const P = rows(p), Q = rows(q);
    if (P.join() === Q.join()) return !ord || /order\s+by/i.test(code) ? {ok: true} : {ok: false, msg: 'The rows are right, but you need an ORDER BY line to be sure of the order.'};
    if ([...P].sort().join() === [...Q].sort().join()) return ord ? {ok: false, msg: 'You have the right rows, but they are in the wrong order.'} : {ok: true};
    return {ok: false, msg: 'You have the right number of rows, but not the right ones. Check your conditions.'};
}
const flat = s => s.toLowerCase().replace(/\s+/g, ' ').trim();
async function checkTask(kind, code, solution, tests) {
  if (kind === 'py') {
    for (const t of tests) {
      if (t.startsWith('code:')) { const [r, m] = t.slice(5).split(' => '); if (!new RegExp(r).test(code)) return {ok: false, msg: m}; continue; }
      const [i, want] = t.split('->').map(x => x.trim());
      const inputs = i === '-' ? [] : i.split(';').map(x => x.trim());
      let got;
      try { got = await pyWith(code, inputs); }
      catch (e) {
        const s = String(e), p = pyError(e, code), syn = p.hint.startsWith('This is a syntax');
        return {ok: false, msg: /REPLACED/.test(s) ? 'The check stopped because another program was started. Press Check my answer again.' : /STOPPED/.test(s) ? 'Your program never finished. Check that your loop can end.' : /more inputs than/.test(s) ? 'Your program asked for more inputs than this task needs.' : /Could not load/.test(s) ? p.text : (syn ? 'Your program could not run' : 'Your program stopped with an error' + (inputs.length ? ` when the input was ${inputs.join(', ')}` : '')) + `: ${p.text}. ${p.hint}`};
      }
      for (const w of want.split('&&').map(x => x.trim())) {
        const not = w.startsWith('!'), f = flat(not ? w.slice(1) : w);
        const has = /^[\d.]+$/.test(f) ? new RegExp('(^|[^\\d.])' + f.replace(/\./g, '\\.') + (f.includes('.') ? '' : '(?:\\.0+)?') + '(?![\\d]|\\.\\d)').test(flat(got)) : flat(got).includes(f);
        if (has === not) return {ok: false, msg: `Not quite.${inputs.length ? ` With the input ${inputs.join(', ')}, the` : ' The'} output ${not ? 'should not' : 'should'} include "${not ? w.slice(1) : w}". Your program displayed: ${got.trim() ? `"${got.trim().slice(0, 160)}"` : 'nothing'}`};
      }
    }
    return {ok: true};
  }
  if (kind === 'sql') {
    const a = await newDB(), b = await newDB(); try { return compareSQL(a, b, code, solution); } finally { a.close(); b.close(); }
  }
  const doc = new DOMParser().parseFromString(code, 'text/html');
  for (const t of tests) {
    const [rule, msg] = t.split(' => ');
    const ok = rule.startsWith('re:') ? new RegExp(rule.slice(3), 'i').test(code) : !!doc.querySelector(rule);
    if (!ok) return {ok: false, msg};
  }
  return {ok: true};
}
