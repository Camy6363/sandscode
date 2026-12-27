// Exam-style questions that pupils mark themselves, a set of original questions, and links to official past papers.
// EXAM(question, answer, id) returns an element. Code goes between two lines of ~~~ in a question or answer.
// In an answer, put (1) or (2) after each thing that earns marks. For code, list them on a line that starts "Marks:".
{
  document.head.append(el(`<style>
.ex-head{display:flex;flex-wrap:wrap;gap:4px 14px;align-items:baseline;justify-content:space-between}
.exam .ex-t{margin:10px 0;white-space:pre-wrap;overflow-wrap:anywhere}
.exam .stat{max-width:100%}
.ex-lab{display:block;font-weight:500;margin:14px 0 6px}
.ex-in{display:block;width:100%;min-height:118px;resize:vertical;padding:12px 14px;border:1px solid var(--soft);border-radius:10px;background:var(--bg);color:var(--ink);line-height:1.6}
.ex-in.ex-code{font-family:"Fira Code",Consolas,monospace;font-size:15px}
.ex-tip{margin:8px 0 0;color:var(--soft);font-size:15px}
.ex-show{margin-top:12px}
.ex-scheme{margin-top:18px;padding-top:14px;border-top:1px solid var(--line)}
.ex-scheme h4{margin:0;font-size:18px}
.ex-mark{display:flex;gap:12px;align-items:flex-start;min-height:44px;padding:9px 12px;margin:8px 0;border:1px solid var(--line);border-radius:10px;cursor:pointer}
.ex-mark:hover{border-color:var(--blue)}
.ex-mark:has(:checked){border-color:var(--good);background:var(--panel)}
.ex-mark input{flex:none;width:22px;height:22px;margin:2px 0 0;accent-color:var(--blue)}
.ex-mark span{white-space:pre-wrap;overflow-wrap:anywhere}
.ex-pair{border:0;margin:12px 0;padding:0}.ex-pair legend{padding:0;white-space:pre-wrap}
.ex-total{font-size:22px;font-weight:600;margin:14px 0 0}
.ex-past{border:1px solid var(--line);border-radius:14px;padding:16px 20px;margin:26px 0}
.ex-past h2,.ex-past h3{margin:0;font-size:20px}.ex-past p{margin:8px 0}
.ex-past ul{list-style:none;margin:10px 0;padding:0;display:flex;flex-wrap:wrap;gap:8px}
.ex-past li{background:var(--panel);border-radius:8px;padding:5px 11px;font-size:15px}
.ex-past summary{padding:10px 0;cursor:pointer;color:var(--link)}
.ex-past a{display:inline-flex;align-items:center;min-height:44px}
</style>`));

  // Text with fenced code turned into HTML
  const rich = t => t.split(/^~~~$/m).map((s, i) => { s = s.replace(/^\n+|\s+$/g, ''); return !s ? '' : i % 2 ? `<pre class="stat" tabindex="0">${esc(s)}</pre>` : `<p class="ex-t">${inline(s)}</p>`; }).join('');
  // Splits an answer into what comes first, each thing worth marks, and what comes after
  const scheme = a => {
    let lead = '', rest = a, m = a.match(/^Marks:\s*/m), code = !!m;
    if (m) { lead = a.slice(0, m.index).trimEnd(); rest = a.slice(m.index + m[0].length); if (lead && !/^~~~$/m.test(lead)) lead = `~~~\n${lead}\n~~~`; }
    else if (a.includes('~~~')) { code = true; const i = a.lastIndexOf('~~~') + 3; lead = a.slice(0, i); rest = a.slice(i).trimStart(); }
    const items = []; let at = 0;
    for (const x of rest.matchAll(/\((\d+)(?: marks?)?\)/g)) {
      const t = rest.slice(at, x.index).replace(/^[\s.,;]+(?:(?:and|then)\s)?/, '').trimEnd(); at = x.index + x[0].length;
      if (+x[1] > 0 && +x[1] < 13) items.push({t: t || 'This part of the answer', n: +x[1]});
    }
    if (!items.length) return {lead: a, items, note: '', code};
    const any = items[0].t.match(/^(Any [^:]{1,60}:)\s*/); if (any) { lead += (lead ? '\n' : '') + any[1]; items[0].t = items[0].t.slice(any[0].length); }
    return {lead, items, note: rest.slice(at).replace(/^[\s.,;]+/, '').trim(), code};
  };
  const cap = s => s.replace(/^[a-z](?=[a-z]* )/, c => c.toUpperCase());
  let made = 0;

  window.EXAM = (q, a = '', id, lesson) => {
    const key = id == null ? '' : 'exam-' + id, n = 'ex' + ++made, saved = (key && store.get(key)) || {}, s = scheme(String(a).trim());
    const sum = s.items.reduce((t, x) => t + x.n, 0), found = [...String(q).matchAll(/\((\d+) marks?\)/g)].at(-1), max = found ? +found[1] : sum;
    if (!s.items.length && max) s.items = Array.from({length: Math.min(max, 20)}, (_, i) => ({t: `Mark ${i + 1}`, n: 1}));
    const box = el(`<section class="exam" aria-labelledby="${n}-h"><div class="ex-head"><h3 id="${n}-h">Exam-style question</h3>${max ? `<span>${max} mark${max === 1 ? '' : 's'}</span>` : ''}</div>${rich(String(q).trim())}
      <label class="ex-lab" for="${n}-a">Your answer</label><textarea class="ex-in ${s.code ? 'ex-code' : ''}" id="${n}-a" autocomplete="off" ${s.code ? 'spellcheck="false" autocapitalize="off" autocorrect="off"' : ''}></textarea>
      <button class="btn alt ex-show" type="button" aria-expanded="false" aria-controls="${n}-s"></button><p class="ex-tip" role="status"></p><div class="ex-scheme" id="${n}-s" hidden></div></section>`);
    const ta = box.querySelector('textarea'), show = box.querySelector('.ex-show'), tip = box.querySelector('.ex-tip'), out = box.querySelector('.ex-scheme');
    const learn = lesson && LESSONS.find(l => l.id === lesson); let k = 0; const tick = t => `<label class="ex-mark"><input type="checkbox" data-k="${k++}"><span>${t}</span></label>`;
    out.innerHTML = `<h4>Marking scheme</h4>${rich(s.lead)}${s.items.length ? `<p class="ex-tip">You are the marker. Compare your answer with each point, and tick a mark only if you earned it. Different words can still be right.</p>` : ''}
      ${s.items.map(x => x.n === 1 ? tick(inline(cap(x.t))) : `<fieldset class="ex-pair"><legend>${inline(cap(x.t))}</legend>${Array.from({length: x.n}, (_, i) => tick(`Mark ${i + 1} of ${x.n}`)).join('')}</fieldset>`).join('')}
      ${s.note ? `<p class="ex-t">${inline(cap(s.note))}</p>` : ''}${s.items.length ? '<p class="ex-total" role="status"></p>' : ''}${learn ? `<p><a style="display:inline-flex;align-items:center;min-height:44px" href="#${learn.id}">Open the lesson: ${esc(learn.title)}</a></p>` : ''}`;
    const ticks = [...out.querySelectorAll('input')], total = out.querySelector('.ex-total');
    const keep = () => key && store.set(key, {t: ta.value, m: ticks.map(x => +x.checked), o: +!out.hidden});
    const add = () => { if (!total) return; const c = ticks.filter(x => x.checked).length; total.textContent = `You gave yourself ${Math.min(c, max)} out of ${max}.${c > max ? ` This question is worth ${max}, so extra points do not count.` : ''}`; };
    const face = () => { show.textContent = out.hidden ? 'Show the marking scheme' : 'Hide the marking scheme'; show.setAttribute('aria-expanded', !out.hidden); };
    ta.value = saved.t || ''; ticks.forEach((x, i) => { x.checked = !!saved.m?.[i]; x.onchange = () => { add(); keep(); }; });
    out.hidden = !saved.o; ta.oninput = () => { tip.textContent = ''; keep(); };
    show.onclick = () => { out.hidden = !out.hidden; tip.textContent = !out.hidden && !ta.value.trim() ? 'You will learn more if you write your own answer first.' : ''; face(); keep(); };
    add(); face(); return box;
  };
}

// ---------- official past paper questions ----------
// Copied from SQA's "Resources to support the N5 Computing Science course". SQP is the specimen question paper.
// References that are printed unclearly there are left out. Each group below is one row of that document.
const PASTROWS = [
  ['How software is developed', ['sdd-process'], '2025 Q2; 2024 Q3; SQP Q5; 2022 Q9(a)(ii)'],
  ['Purpose, inputs, processes and outputs', ['sdd-requirements'], '2025 Q10(a); 2024 Q9(a); SQP Q11(a); 2023 Q9(a); 2023 Q11(a); 2022 Q8(a); 2019 Q13(a); 2018 Q19(a)'],
  ['Choosing data types and structures at the design stage', ['sdd-data-types'], '2025 Q8(c); 2023 Q11(b)(i)'],
  ['Structure diagrams, flowcharts and pseudocode', ['sdd-structure-diagrams', 'sdd-flowcharts', 'sdd-pseudocode'], '2025 Q8(a)(b)(c); 2024 Q10(a)(b); SQP Q10(b)(c); SQP Q12(a); 2023 Q5; 2022 Q4(a); 2022 Q9(a)(i); 2019 Q5; 2019 Q16(a)(b)'],
  ['Wireframes for programs', ['sdd-wireframes'], '2025 Q11(g); SQP Q10(a); 2023 Q9(b); 2022 Q10(a); 2019 Q3; 2018 Q19(b)'],
  ['Data types and arrays in code', ['sdd-variables', 'sdd-arrays', 'sdd-array-loops'], '2025 Q7(a); 2025 Q12(b); 2024 Q1; 2024 Q5(a); 2024 Q7(b); SQP Q1; SQP Q11(b)(i); SQP Q12(b); 2023 Q9(d); 2022 Q2; 2022 Q3; 2022 Q8(c)(i); 2019 Q13(c); 2019 Q19(c)(ii); 2018 Q17(a)(i)'],
  ['Programming constructs, from sums and decisions to loops and functions', ['sdd-arithmetic', 'sdd-concatenation', 'sdd-selection', 'sdd-else-if', 'sdd-logical-operators', 'sdd-fixed-loops', 'sdd-conditional-loops', 'sdd-functions'], '2025 Q3(a); 2025 Q6; 2025 Q7(b); 2025 Q9(b); 2025 Q10(b); 2025 Q11(b)(c)(i); 2025 Q12(a)(c); 2024 Q5(b); 2024 Q7(a); 2024 Q9(b); 2024 Q11(b)(c)(ii)(e); SQP Q4; SQP Q11(c)(i)(ii); SQP Q13(a)(b)(c); 2023 Q6(b); 2023 Q8(a)(b); 2023 Q9(c); 2023 Q10(c)(d)(i); 2023 Q11(d); 2022 Q6(a)(b); 2022 Q8(c)(ii); 2019 Q13(f); 2019 Q19(a); 2019 Q19(c)(iii); 2018 Q4(a); 2018 Q7; 2018 Q11; 2018 Q14(c); 2018 Q15; 2018 Q19(c)(i)(ii); 2018 Q21(b)(i)'],
  ['The three standard algorithms', ['sdd-input-validation', 'sdd-running-total', 'sdd-traversing'], '2025 Q10(b); 2024 Q9(d); SQP Q12(c); 2023 Q8(a); 2022 Q8(c)(ii); 2022 Q10(c); 2019 Q7(b); 2019 Q13(e); 2019 Q19(c)(i); 2018 Q17(a)(ii); 2018 Q21(b)(ii)'],
  ['Normal, extreme and exceptional test data', ['sdd-test-data'], '2025 Q10(c); 2024 Q10(c)(i)(ii); 2024 Q11(a)(ii); SQP Q7(b); 2023 Q4; 2022 Q9(b)(ii); 2019 Q7(a); 2018 Q19(e)'],
  ['Syntax, execution and logic errors', ['sdd-errors'], '2025 Q11(c)(ii); 2024 Q11(c)(i); SQP Q2; 2023 Q7(a); 2023 Q10(d)(ii); 2022 Q9(c)(iv); 2019 Q19(b)(i); 2018 Q14(a); 2018 Q14(b)'],
  ['Evaluating a program', ['sdd-evaluation'], '2025 Q3(b); 2025 Q11(e); 2022 Q8(c)(iii); 2022 Q9(c)(i)(ii)'],
  ['Converting between binary and denary', ['cs-binary-to-denary', 'cs-denary-to-binary'], '2025 Q1(a); 2024 Q2; SQP Q3; 2023 Q8(c); 2022 Q1; 2019 Q1; 2018 Q22(a)(i)'],
  ['Floating-point numbers', ['cs-floating-point'], '2025 Q4; 2024 Q6(a); 2023 Q10(a); 2022 Q5; 2019 Q13(d); 2018 Q4(b)'],
  ['Extended ASCII', ['cs-ascii'], '2025 Q1(b); 2024 Q8; SQP Q11(d); 2023 Q6(a)(i); 2022 Q9(c)(iii); 2019 Q13(b)(ii); 2018 Q22(a)(ii)'],
  ['Vector graphics', ['cs-vectors'], '2025 Q9(a); 2024 Q10(d)(ii); SQP Q9(a)(b); 2023 Q1(a)(b); 2022 Q7; 2019 Q12; 2018 Q22(b)'],
  ['Bit-mapped graphics', ['cs-bitmaps'], '2025 Q5; 2024 Q9(e); SQP Q12(d); 2023 Q9(e); 2022 Q10(d)(i); 2019 Q13(b)(i)'],
  ['Processor, memory and buses', ['cs-architecture'], '2025 Q9(c)(i)(ii); 2024 Q10(e); SQP Q11(b)(ii)(iii); 2023 Q6(a)(ii); 2023 Q7(b); 2022 Q10(b)(i)(ii); 2019 Q10(b); 2019 Q16(d)(i)(ii); 2018 Q21(b)(iii)(iv)'],
  ['Interpreters and compilers', ['cs-translators'], '2025 Q11(d); 2024 Q11(d); 2023 Q11(c); 2022 Q9(d); 2019 Q16(e); 2018 Q17(b)'],
  ['Saving energy', ['cs-environment'], '2024 Q6(b); SQP Q8; 2023 Q3; 2022 Q10(d)(ii); 2018 Q22(c)'],
  ['Firewalls', ['cs-firewalls'], '2019 Q15(d)'],
  ['Encryption', ['cs-encryption'], '2025 Q11(f); 2024 Q9(c); 2023 Q2; SQP Q6; 2022 Q8(d); 2019 Q15(d); 2018 Q6'],
  ['Database requirements', ['ddd-requirements'], 'SQP Q16(a); 2019 Q14(a)'],
  ['UK GDPR', ['ddd-gdpr'], '2025 Q15(c); 2024 Q13; 2022 Q14(b); 2019 Q14(d)'],
  ['Entity-relationship diagrams', ['ddd-erd'], '2025 Q15(a); 2024 Q15(a)(i); SQP Q16(b)(c); 2023 Q14(a); 2022 Q13(a); 2022 Q14(a)(i)(ii); 2019 Q10(a); 2019 Q14(b); 2018 Q23(a)'],
  ['Data dictionaries', ['ddd-data-dictionary'], '2025 Q14(a)(b); 2024 Q12; 2024 Q15(a)(ii); SQP Q15; 2023 Q12(a)(b); 2022 Q11; 2019 Q8(a); 2019 Q14(c); 2019 Q17(a); 2018 Q5; 2018 Q20(a)(b); 2018 Q23(b)'],
  ['Query design', ['ddd-query-design'], '2025 Q16(a)(i); 2024 Q16(b); SQP Q17(a); 2023 Q15(a); 2022 Q13(b)(i); 2019 Q17(b); 2018 Q20(c)'],
  ['SQL, all commands together', ['ddd-select', 'ddd-where', 'ddd-order-by', 'ddd-joins', 'ddd-insert', 'ddd-update-delete', 'ddd-sql-challenges'], '2025 Q13; 2025 Q15(b); 2025 Q16(b)(c); 2024 Q14(a)(b); 2024 Q15(c); 2024 Q16(c)(i); SQP Q14(a)(b); SQP Q17(b); 2023 Q13; 2023 Q14(b); 2023 Q15(b); 2023 Q15(c)(ii); 2022 Q12(a); 2022 Q13(b)(ii); 2022 Q14(c)(d); 2019 Q4; 2019 Q17(c)(ii)(d)(i); 2018 Q10(a)(b); 2018 Q16'],
  ['Testing and evaluating a database', ['ddd-testing'], '2025 Q16(a)(ii); 2024 Q16(c)(ii); 2024 Q15(b); SQP Q17(c); 2023 Q14(c); 2023 Q15(c)(i); 2022 Q12(b); 2019 Q8(b); 2019 Q17(c)(i); 2019 Q17(d)(ii); 2018 Q20(d)(i); 2018 Q20(d)(ii)'],
  ['Website requirements', ['wdd-requirements'], '2025 Q19; 2024 Q19(d); 2023 Q19(a); 2022 Q19(e); 2019 Q15(a)'],
  ['Website structure', ['wdd-structure'], '2025 Q21(a); 2024 Q17; SQP Q19; 2023 Q20(b); 2019 Q18(a); 2018 Q18(a)'],
  ['Wireframes and low-fidelity prototypes', ['wdd-wireframes'], '2024 Q18; SQP Q18(a); SQP Q18(b); 2023 Q20(a); 2022 Q17; 2022 Q18(a)(i)(ii); 2018 Q12'],
  ['Copyright', ['wdd-copyright'], '2025 Q21(d)(ii); 2024 Q20(d); SQP Q20(a)(ii); 2023 Q17(b); 2022 Q19(d); 2019 Q15(b)(i); 2018 Q13'],
  ['File formats', ['wdd-file-formats'], '2025 Q20(a); 2024 Q19(a); SQP Q20(a)(i); 2023 Q17(a); 2022 Q18(d)(i); 2019 Q15(b)(ii); 2019 Q18(d)(i); 2018 Q1; 2018 Q3; 2018 Q18(c)'],
  ['File size, quality and compression', ['wdd-file-size'], '2025 Q21(c)(i); SQP Q21(d)(i); SQP Q21(d)(ii); 2023 Q19(b)(ii); 2022 Q18(d)(ii)'],
  ['HTML, all tags together', ['wdd-first-page', 'wdd-first-body', 'wdd-text', 'wdd-divs', 'wdd-media', 'wdd-audio-video', 'wdd-lists'], '2025 Q20(b)(i)(ii); 2025 Q21(e); 2024 Q19(c); 2024 Q20(b); SQP Q20(b); SQP Q21(a); 2023 Q19(b)(i); 2023 Q19(d); 2023 Q20(c); 2022 Q18(c); 2022 Q19(a); 2019 Q2; 2019 Q9; 2019 Q15(c)(ii); 2019 Q18(d)(ii); 2018 Q18(b); 2018 Q23(c)(i)(ii)'],
  ['Hyperlinks', ['wdd-links'], '2025 Q18; SQP Q21(b)(ii); 2023 Q16(b); 2022 Q16; 2022 Q19(b); 2018 Q18(f)(i)(ii)'],
  ['CSS, all skills together', ['wdd-css-intro', 'wdd-css-properties', 'wdd-css-selectors', 'wdd-css-external'], '2025 Q21(c); 2025 Q21(e); 2024 Q19(b)(i); 2024 Q20(a); SQP Q21(a); SQP Q21(b)(i); 2023 Q18; 2023 Q19(d); 2023 Q20(c); 2022 Q15; 2022 Q18(b)(i)(ii); 2022 Q19(a); 2019 Q15(c)(iii); 2019 Q18(b)'],
  ['JavaScript mouse events', ['wdd-mouse-events', 'wdd-mouse-style'], '2025 Q17; 2024 Q20(c)(i)(ii); SQP Q21(c)(i)(ii); 2023 Q19(c); 2022 Q19(c); 2019 Q15(c)(i); 2018 Q9'],
  ['Testing a website', ['wdd-testing'], '2025 Q21(c)(ii); 2024 Q20(e); SQP Q20(c)(i)(ii); 2018 Q8; 2018 Q18(g)'],
  ['Evaluating a website', ['wdd-evaluation'], '2025 Q21(d)(i); 2023 Q16(a); 2019 Q6; 2019 Q18(c); 2018 Q2']
];
const PASTPAPERS = {};
for (const [, ids, refs] of PASTROWS) for (const id of ids) PASTPAPERS[id] = refs.split('; ');
// Returns a box that lists the official questions for a lesson, or null
const PASTLINKS = id => {
  const row = PASTROWS.find(r => r[1].includes(id)); if (!row) return null;
  const list = PASTPAPERS[id].map(r => `<li>${esc(r.replace('SQP', 'Specimen'))}</li>`), shared = row[1].length > 1;
  return el(`<section class="ex-past"><h2>Try a real exam question</h2><p>${esc(row[0])} came up in these official papers.${shared ? ' SQA lists several lessons together here, so a question may need something you have not reached yet.' : ''}</p><ul>${list.slice(0, 8).join('')}</ul>${list.length > 8 ? `<details><summary>Show ${list.length - 8} more</summary><ul>${list.slice(8).join('')}</ul></details>` : ''}<p>Open the paper for that year, find the question, then mark it with the official marking instructions.</p><a href="https://www.sqa.org.uk/sqa/56919.html">Official past papers and marking instructions</a></section>`);
};

// ---------- original exam-style questions ----------
// {id, topic, lesson, q, a}: show one with EXAM(x.q, x.a, x.id, x.lesson). Answers are saved under the id, so never change or reuse one. The marks in a add up to the marks in q, except for "Any two".
const EXAMSET = [
  {id: 'set-sdd-requirements-1', topic: 'sdd', lesson: 'sdd-requirements', q: String.raw`A ski centre in Glenshee wants a program for its ticket desk. Staff enter the visitor's age and the number of hours they want to ski. The program works out the price and displays it with the visitor's finish time. Identify two inputs and one output for this program. (3 marks)`, a: String.raw`Input: the visitor's age (1)
Input: the number of hours (1)
Output: the price, or the finish time (1)`},
  {id: 'set-sdd-process-1', topic: 'sdd', lesson: 'sdd-process', q: String.raw`A developer shows a recipe app to a café owner. The owner says that the app should also list allergens. The developer had not been told this before. Explain why the developer has to return to the analysis stage. (2 marks)`, a: String.raw`The functional requirements have changed, or a requirement was missed (1), so they must be updated before the design and code can be changed to match (1).`},
  {id: 'set-sdd-data-types-1', topic: 'sdd', lesson: 'sdd-data-types', q: String.raw`A cinema program stores the title of a film, its length in whole minutes, and whether it is suitable for under 12s. State the most suitable data type for each item. (3 marks)`, a: String.raw`Title: string (1)
Length in minutes: integer (1)
Suitable for under 12s: Boolean (1)`},
  {id: 'set-sdd-data-types-2', topic: 'sdd', lesson: 'sdd-data-types', q: String.raw`A weather station records the wind speed, in metres per second, once every hour for a day. Each reading has one decimal place. State the data structure and data type that should be used, and explain your choice of data structure. (3 marks)`, a: String.raw`A 1-D array (1) of real numbers (1). There are 24 values of the same type, so they can be stored together under one name (1).`},
  {id: 'set-sdd-structure-diagrams-1', topic: 'sdd', lesson: 'sdd-structure-diagrams', q: String.raw`Part of a structure diagram has a rounded box labelled "Repeat 12 times". Under it are two boxes: "Get rainfall" on the left and "Add rainfall to total" on the right. To the right of the rounded box is a plain box labelled "Display total".
(a) State what the rounded box represents.
(b) Explain why "Display total" is not drawn under the rounded box.
(3 marks)`, a: String.raw`(a) A loop, or a fixed loop (1).
(b) Anything under the rounded box is repeated 12 times (1), but the total should be displayed only once, after the loop has ended (1).`},
  {id: 'set-sdd-flowcharts-1', topic: 'sdd', lesson: 'sdd-flowcharts', q: String.raw`A flowchart has a diamond that asks "Is temperature below 0?" The Yes arrow goes to a slanted box, "Display 'Ice warning'". The No arrow goes to a slanted box, "Display 'No warning'". Both then go to End. State what this program displays when the temperature is 0, and explain why. (2 marks)`, a: String.raw`It displays "No warning" (1), because 0 is not below 0, so the No path is followed (1).`},
  {id: 'set-sdd-pseudocode-1', topic: 'sdd', lesson: 'sdd-pseudocode', q: String.raw`A karaoke app needs to ask 5 judges for a score and find the average. The main steps are:
~~~
1. Get 5 scores and add them up
2. Calculate the average
3. Display the average
~~~
Using a design technique of your choice, refine step 1. (4 marks)`, a: String.raw`~~~
1.1 Set total to 0
1.2 Start fixed loop for 5 judges
1.3     Get score from user
1.4     Add score to total
1.5 End fixed loop
~~~
Set the total to 0 before the loop (1), use a fixed loop that repeats 5 times (1), get a score inside the loop (1), add the score to the total inside the loop (1). A structure diagram or flowchart with the same steps is also right.`},
  {id: 'set-sdd-wireframes-1', topic: 'sdd', lesson: 'sdd-wireframes', q: String.raw`A program for a campsite asks for the name of the camper, the number of nights and the number of people. It then displays the total cost. Describe how the user interface should be laid out in a wireframe. (3 marks)`, a: String.raw`A title or instruction, with a labelled input for each of the three values (1), space beside each label for the camper's answer (1), and a labelled area for the total cost (1).`},
  {id: 'set-sdd-arithmetic-1', topic: 'sdd', lesson: 'sdd-arithmetic', q: String.raw`A minibus holds 16 people. A program stores the number of people on a trip in ~people~ and the cost of hiring the minibus in ~hire~. The cost is shared equally, and then £2 is added to each person's share for parking. Using a programming language of your choice, write one line of code that stores what each person pays in ~share~. (2 marks)`, a: String.raw`~~~
share = hire / people + 2
~~~
Divide the hire cost by the number of people (1), add 2 and store the result in share (1).`},
  {id: 'set-sdd-concatenation-1', topic: 'sdd', lesson: 'sdd-concatenation', q: String.raw`A library makes a code for each member from their surname and their membership number. The surname Orr and the number 482 give the code Orr482.
~~~
surname = input("Surname: ")
number = int(input("Number: "))
code = surname + number
~~~
Line 3 causes an error. Explain why, and write a corrected version of the line. (2 marks)`, a: String.raw`~~~
code = surname + str(number)
~~~
The number is an integer, and an integer cannot be joined to a string (1). The corrected line changes the number to a string first (1).`},
  {id: 'set-sdd-selection-1', topic: 'sdd', lesson: 'sdd-selection', q: String.raw`A ferry charges by the length of a vehicle. Vehicles under 5 metres cost £20. Vehicles from 5 metres up to and including 8 metres cost £35. Longer vehicles cost £60. The length is already stored in ~length~. Using a programming language of your choice, write code to store the correct price in ~price~. (4 marks)`, a: String.raw`~~~
if length < 5:
    price = 20
elif length <= 8:
    price = 35
else:
    price = 60
~~~
Correct condition for under 5 metres (1), correct condition for 5 to 8 metres (1), all other lengths covered (1), correct price stored in each branch (1).`},
  {id: 'set-sdd-logical-operators-1', topic: 'sdd', lesson: 'sdd-logical-operators', q: String.raw`A bike hire shop lets a customer hire an electric bike if they are 14 or over and are at least 150 centimetres tall. Using a programming language of your choice, write the condition for the selection statement. The values are stored in ~age~ and ~height~. (3 marks)`, a: String.raw`~~~
if age >= 14 and height >= 150:
~~~
Correct condition for age (1), correct condition for height (1), joined with AND (1).`},
  {id: 'set-sdd-fixed-loops-1', topic: 'sdd', lesson: 'sdd-fixed-loops', q: String.raw`Here is part of a program.
~~~
for week in range(1, 5):
    print("Week", week, "save", week * 3)
~~~
State the number of times the loop repeats, and state exactly what is displayed the last time. (2 marks)`, a: String.raw`The loop repeats 4 times (1). The last line is: Week 4 save 12 (1)`},
  {id: 'set-sdd-conditional-loops-1', topic: 'sdd', lesson: 'sdd-conditional-loops', q: String.raw`A game keeps rolling a six-sided dice until the player rolls a 6. It then displays how many rolls it took. Using a programming language of your choice, write code for this. (5 marks)`, a: String.raw`~~~
import random
rolls = 1
dice = random.randint(1, 6)
while dice != 6:
    dice = random.randint(1, 6)
    rolls = rolls + 1
print("Rolls:", rolls)
~~~
Random whole number from 1 to 6 (1), conditional loop with a correct condition (1), new roll inside the loop (1), number of rolls counted correctly (1), count displayed after the loop (1).`},
  {id: 'set-sdd-functions-1', topic: 'sdd', lesson: 'sdd-functions', q: String.raw`A pottery class costs £50, and the cost is split between a number of friends.
~~~
friends = int(input("How many friends? "))
share = round(50 / friends, 2)
print("Each pays", share)
~~~
(a) Identify a predefined function in line 2.
(b) State the output when the user enters 6.
(2 marks)`, a: String.raw`(a) round (1)
(b) Each pays 8.33 (1)`},
  {id: 'set-sdd-arrays-1', topic: 'sdd', lesson: 'sdd-arrays', q: String.raw`The heights in metres of 8 climbing walls are stored in an array called ~walls~.
(a) State the index of the last value in the array.
(b) Explain why an array is a better choice than 8 separate variables.
(3 marks)`, a: String.raw`(a) 7 (1)
(b) All of the values are stored under one name (1), so a loop can be used to work through them with only a few lines of code (1).`},
  {id: 'set-sdd-input-validation-1', topic: 'sdd', lesson: 'sdd-input-validation', q: String.raw`A program for an escape room asks for the number of players. There must be from 2 to 6 players. If the number is not allowed, an error message is shown and the user is asked again. Using a programming language of your choice, write code to do this. (4 marks)`, a: String.raw`~~~
players = int(input("How many players? "))
while players < 2 or players > 6:
    print("There must be 2 to 6 players")
    players = int(input("How many players? "))
~~~
Get the number of players before the loop (1), conditional loop (1), both conditions correct and joined with OR (1), error message and new input inside the loop (1).`},
  {id: 'set-sdd-running-total-1', topic: 'sdd', lesson: 'sdd-running-total', q: String.raw`A delivery driver enters the distance in kilometres of each of 10 trips. The program displays the total distance and the average distance. Using a programming language of your choice, write code to do this. (5 marks)`, a: String.raw`~~~
total = 0
for trip in range(10):
    distance = float(input("Distance in km: "))
    total = total + distance
average = total / 10
print("Total:", total)
print("Average:", average)
~~~
Total set to 0 before the loop (1), fixed loop that repeats 10 times (1), distance entered inside the loop (1), distance added to the total inside the loop (1), average calculated and both results displayed after the loop (1).`},
  {id: 'set-sdd-traversing-1', topic: 'sdd', lesson: 'sdd-traversing', q: String.raw`The number of steps walked on each day of April is stored in an array of 30 integers called ~steps~. Using a programming language of your choice, write code to count and display the number of days with more than 8000 steps. (4 marks)`, a: String.raw`~~~
days = 0
for i in range(30):
    if steps[i] > 8000:
        days = days + 1
print("Days over 8000:", days)
~~~
Counter set to 0 before the loop (1), loop that visits all 30 values (1), selection that compares steps[i] with 8000 (1), 1 added to the counter and the result displayed after the loop (1).`},
  {id: 'set-sdd-traversing-2', topic: 'sdd', lesson: 'sdd-traversing', q: String.raw`An array called ~depths~ holds [4, 11, 7, 15].
~~~
for i in range(len(depths)):
    if depths[i] > 10:
        print(i)
~~~
(a) State what is displayed.
(b) The programmer wanted to display the depths that are over 10. Write a corrected version of line 3.
(2 marks)`, a: String.raw`(a) 1 and then 3 (1)
(b) ~print(depths[i])~ (1)`},
  {id: 'set-sdd-test-data-1', topic: 'sdd', lesson: 'sdd-test-data', q: String.raw`A bowling alley program accepts a lane number from 1 to 24. Copy and complete a test table with one example of normal, one of extreme and one of exceptional test data, and give the expected result for each. (3 marks)`, a: String.raw`Normal: any whole number from 2 to 23, such as 12. Expected result: accepted (1)
Extreme: 1 or 24. Expected result: accepted (1)
Exceptional: any value that is not allowed, such as 0, 25 or "ten". Expected result: rejected (1)`},
  {id: 'set-sdd-errors-1', topic: 'sdd', lesson: 'sdd-errors', q: String.raw`This program should display the area of a triangle, which is half of the base multiplied by the height.
~~~
base = float(input("Base: "))
height = float(input("Height: "))
area = base + height / 2
print("Area:", area
~~~
(a) Identify the line that contains a syntax error, and describe the error.
(b) Identify the line that contains a logic error, and write a corrected version.
(4 marks)`, a: String.raw`(a) Line 4 (1). The closing bracket is missing (1).
(b) Line 3 (1). ~area = base * height / 2~ (1)`},
  {id: 'set-sdd-evaluation-1', topic: 'sdd', lesson: 'sdd-evaluation', q: String.raw`A program works out the cost of a phone contract.
~~~
a = float(input())
b = int(input())
c = a * b
print(c)
~~~
Describe two ways that the readability of this program could be improved. (2 marks)`, a: String.raw`Any two: use meaningful variable names, such as monthly_cost (1), add internal commentary to explain the code (1), add white space between the sections (1).`},
  {id: 'set-cs-denary-to-binary-1', topic: 'cs', lesson: 'cs-denary-to-binary', q: String.raw`A lighthouse computer stores the number 77 as an 8-bit binary number. Write the binary number that is stored. (1 mark)`, a: String.raw`01001101 (1)`},
  {id: 'set-cs-binary-to-denary-1', topic: 'cs', lesson: 'cs-binary-to-denary', q: String.raw`A sensor sends the 8-bit binary number 10010110. Convert this number to denary. (1 mark)`, a: String.raw`150 (1), because 128 + 16 + 4 + 2 = 150.`},
  {id: 'set-cs-floating-point-1', topic: 'cs', lesson: 'cs-floating-point', q: String.raw`The binary number 1001.101 is stored using floating-point representation. State the mantissa and the exponent. (2 marks)`, a: String.raw`Mantissa: 1001101 (1)
Exponent: 100 (1), because the point moves 4 places and 4 is 100 in binary.`},
  {id: 'set-cs-ascii-1', topic: 'cs', lesson: 'cs-ascii', q: String.raw`The text "Ben Nevis" is stored using extended ASCII. Calculate the number of bytes needed. Show your working. (2 marks)`, a: String.raw`There are 9 characters, including the space, and each one uses 8 bits (1). 9 × 8 = 72 bits, which is 9 bytes (1).`},
  {id: 'set-cs-vectors-1', topic: 'cs', lesson: 'cs-vectors', q: String.raw`A child draws a red rectangle with a black outline in a vector graphics program. State four attributes that are stored for the rectangle. (4 marks)`, a: String.raw`Any four: x co-ordinate (1), y co-ordinate (1), width (1), height (1), fill colour (1), line colour (1).`},
  {id: 'set-cs-bitmaps-1', topic: 'cs', lesson: 'cs-bitmaps', q: String.raw`A photographer prints a small bit-mapped image on a large poster, and the edges look jagged. Explain why this happens. (2 marks)`, a: String.raw`A bit-mapped image is made of a fixed number of pixels (1). When it is enlarged, each pixel is drawn bigger, so the separate squares can be seen (1).`},
  {id: 'set-cs-architecture-1', topic: 'cs', lesson: 'cs-architecture', q: String.raw`Describe the purpose of the control unit and of the arithmetic and logic unit in a processor. (2 marks)`, a: String.raw`The control unit makes sure that instructions are carried out in the correct order (1). The arithmetic and logic unit carries out calculations and comparisons (1).`},
  {id: 'set-cs-translators-1', topic: 'cs', lesson: 'cs-translators', q: String.raw`A pupil is writing her first program and runs it after every few lines. State which type of translator would suit her best, and explain why. (2 marks)`, a: String.raw`An interpreter (1), because it translates one line at a time and stops at the first error, so mistakes are easier to find (1).`},
  {id: 'set-cs-environment-1', topic: 'cs', lesson: 'cs-environment', q: String.raw`An office leaves 60 computers on standby every night. Explain one change that would reduce the amount of energy used at night. (2 marks)`, a: String.raw`Set the computers to shut down fully at the end of the day (1), because a computer on standby still uses some electricity (1).`},
  {id: 'set-cs-firewalls-1', topic: 'cs', lesson: 'cs-firewalls', q: String.raw`A vet's surgery connects its computers to the internet and installs a firewall. Describe how the firewall helps to protect the surgery. (2 marks)`, a: String.raw`It checks the data coming in and going out against a set of rules (1), and it blocks any connection that is not authorised (1).`},
  {id: 'set-ddd-requirements-1', topic: 'ddd', lesson: 'ddd-requirements', q: String.raw`A climbing club wants a database of its routes. Members say that they would like to find easy routes near their home town. Write one end-user requirement and one functional requirement for this database. (2 marks)`, a: String.raw`End-user: members want to be able to find easy routes near their town (1).
Functional: a query that selects routes by difficulty and by town (1).`},
  {id: 'set-ddd-gdpr-1', topic: 'ddd', lesson: 'ddd-gdpr', q: String.raw`A dance school asks parents for a phone number to use in an emergency. It then gives the numbers to a shop that sells dance shoes. The numbers are kept for 10 years after a pupil has left. Describe two ways that the school has broken UK GDPR. (2 marks)`, a: String.raw`The numbers were used for something other than the declared purpose (1).
The numbers were kept for longer than necessary (1).`},
  {id: 'set-ddd-erd-1', topic: 'ddd', lesson: 'ddd-erd', q: String.raw`A music festival stores details of its stages and its bands. Each stage has a stage name and a capacity. Each band plays on one stage, and has a band name and a start time. Each stage and each band has its own ID. Describe an entity-relationship diagram for this database. (4 marks)`, a: String.raw`Two entities, Stage and Band (1). Correct attributes for each entity, with stageID and bandID as the primary keys (1). A one-to-many relationship from Stage to Band (1). stageID is a foreign key in Band (1).`},
  {id: 'set-ddd-data-dictionary-1', topic: 'ddd', lesson: 'ddd-data-dictionary', q: String.raw`A table in a ferry database stores bookings. The passengers field holds the number of people in the booking, from 1 to 9. The ticketType field must be Single, Return or Explorer. State the attribute type and the validation for each field. (4 marks)`, a: String.raw`passengers: number (1), range from 1 to 9 (1)
ticketType: text (1), restricted choice of Single, Return and Explorer (1)`},
  {id: 'set-ddd-query-design-1', topic: 'ddd', lesson: 'ddd-query-design', q: String.raw`Two tables are used to store details of plants in a garden centre.
Plant (plantID, plantName, height, price, supplierID*)
Supplier (supplierID, supplierName, town)
Design a query to display the name and price of plants from suppliers in Perth, with the cheapest first. (4 marks)`, a: String.raw`Fields: plantName, price (1)
Tables: Plant, Supplier (1)
Search criteria: town = "Perth" (1)
Sort order: price ascending (1)`},
  {id: 'set-ddd-order-by-1', topic: 'ddd', lesson: 'ddd-order-by', q: String.raw`A table called Boat has the fields boatID, boatName, length, seats and yearBuilt. Write an SQL statement to display the name and number of seats of boats with more than 20 seats. The boats with the most seats should be first. (4 marks)`, a: String.raw`~~~
SELECT boatName, seats
FROM Boat
WHERE seats > 20
ORDER BY seats DESC;
~~~
Correct fields in SELECT (1), correct table in FROM (1), correct condition in WHERE (1), correct field and DESC in ORDER BY (1).`},
  {id: 'set-ddd-joins-1', topic: 'ddd', lesson: 'ddd-joins', q: String.raw`A quiz league uses these two tables.
Team (teamID, teamName, venue)
Player (playerID, playerName, points, teamID*)
Write an SQL statement to display the name, points and venue of every player with more than 50 points. (4 marks)`, a: String.raw`~~~
SELECT playerName, points, venue
FROM Player, Team
WHERE Player.teamID = Team.teamID
AND points > 50;
~~~
Correct fields in SELECT (1), both tables in FROM (1), tables joined on teamID (1), correct condition for points (1).`},
  {id: 'set-ddd-update-delete-1', topic: 'ddd', lesson: 'ddd-update-delete', q: String.raw`A table called Tree has the fields treeID, species, height and street. A tree surgeon runs this SQL statement after measuring the tree with the ID 208.
~~~
UPDATE Tree
SET height = 14;
~~~
Explain the problem with this statement, and describe how to correct it. (3 marks)`, a: String.raw`There is no WHERE line (1), so the height of every tree is changed to 14 (1). Add the line WHERE treeID = 208 (1).`},
  {id: 'set-ddd-testing-1', topic: 'ddd', lesson: 'ddd-testing', q: String.raw`A query should list the names of cafés in Oban from A to Z. The answer table shows the right cafés, but in the order Tide, Pier, Anchor.
(a) State whether the output is accurate, and give a reason.
(b) Describe how to correct the SQL.
(2 marks)`, a: String.raw`(a) It is not accurate, because the names are in descending order (1).
(b) Change DESC to ASC in the ORDER BY line (1).`},
  {id: 'set-wdd-structure-1', topic: 'wdd', lesson: 'wdd-structure', q: String.raw`A dog groomer's website has a Home page with links to Prices, Gallery and Contact. Each of those pages links back to Home. The Contact page also links to an external map website. Draw or describe the navigation structure. (3 marks)`, a: String.raw`Home at the top, with Prices, Gallery and Contact below it (1). Two-way arrows between Home and each of the three pages (1). A one-way arrow from Contact to the external map website (1).`},
  {id: 'set-wdd-wireframes-1', topic: 'wdd', lesson: 'wdd-wireframes', q: String.raw`A designer makes a low-fidelity prototype of a website for a community garden. Describe what a low-fidelity prototype is, and explain one benefit of testing it with users. (2 marks)`, a: String.raw`It is a simple version of the site, often on paper, that is made from the wireframes (1). Problems can be found before any code is written, when changes are quick and cheap (1).`},
  {id: 'set-wdd-file-formats-1', topic: 'wdd', lesson: 'wdd-file-formats', q: String.raw`A bakery wants its round logo to appear on a striped background, with the stripes showing around it. The logo has thousands of colours. State the most suitable file format, and give two reasons for your choice. (3 marks)`, a: String.raw`PNG (1), because it allows transparent areas (1) and it can store millions of colours (1).`},
  {id: 'set-wdd-file-size-1', topic: 'wdd', lesson: 'wdd-file-size', q: String.raw`A podcast is recorded at a high sampling rate. Its file is too large for listeners who use mobile data. State the effect that lowering the sampling rate has on the file size and on the quality of the sound. (2 marks)`, a: String.raw`The file size gets smaller (1). The quality of the sound gets poorer (1).`},
  {id: 'set-wdd-links-1', topic: 'wdd', lesson: 'wdd-links', q: String.raw`This line of HTML is on a page called index.html.
~~~
<a href="tours.html">Book a tour</a>
~~~
(a) State what a visitor sees on the page.
(b) State whether the address is relative or absolute, and give a reason.
(2 marks)`, a: String.raw`(a) The words "Book a tour", as a link (1).
(b) It is relative, because it has only the file name and not the full web address (1).`},
  {id: 'set-wdd-css-selectors-1', topic: 'wdd', lesson: 'wdd-css-selectors', q: String.raw`Some paragraphs on a page of a travel website contain warnings. The text of these paragraphs should be red and 20 pixels high. The other paragraphs should not change. Write a CSS rule for the warnings, and write the opening tag of a paragraph that uses it. (4 marks)`, a: String.raw`~~~
.warning {
    color: red;
    font-size: 20px;
}

<p class="warning">
~~~
A class selector that starts with a full stop (1), color set to red (1), font-size set to 20px (1), the same class name used in the paragraph tag (1).`},
  {id: 'set-wdd-css-external-1', topic: 'wdd', lesson: 'wdd-css-external', q: String.raw`A developer moves the styles for a 12-page website out of the pages and into a file called style.css. State the HTML tag that each page needs to use this file, and explain one benefit of this change. (3 marks)`, a: String.raw`A link tag in the head of each page (1). The styles are stored in one place (1), so one change updates all 12 pages (1).`},
  {id: 'set-wdd-mouse-events-1', topic: 'wdd', lesson: 'wdd-mouse-events', q: String.raw`A page shows the image lamp-off.png. When the pointer moves over it, the image should change to lamp-on.png. When the pointer moves away, it should change back. Write the HTML and JavaScript for this image. (3 marks)`, a: String.raw`~~~
<img src="lamp-off.png"
     onmouseover="this.src='lamp-on.png'"
     onmouseout="this.src='lamp-off.png'">
~~~
Image tag that shows lamp-off.png at the start (1), onmouseover event that changes the source to lamp-on.png (1), onmouseout event that changes the source back to lamp-off.png (1).`},
  {id: 'set-wdd-evaluation-1', topic: 'wdd', lesson: 'wdd-evaluation', q: String.raw`A requirement for a theatre website is: "Visitors must be able to watch a clip of each show." The site lists four shows. Three have a video with controls, and the fourth has only a photo. Evaluate whether the website is fit for purpose. (2 marks)`, a: String.raw`It is not fit for purpose (1), because one show has no video, so the requirement for a clip of each show is not met (1).`}
];
