// The full practice paper: choose a section, sit it, mark it, see what to revise.
// Questions come from paper-data.js. Answers are kept on this device only.
{
  const NEW = () => ({opt: 0, timed: false, used: 0, ans: {}, got: {}, stage: 'start'});
  const clock = s => `${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`, LIMIT = 5400;
  // The last fully marked paper: null, or {day, total, of, lost}. day counts days from 1 January 1970, lost lists lessons with the most marks lost first.
  window.lastPaper = () => { const p = store.get('paper-last', null); return p && Number.isFinite(p.total) ? {day: p.day, total: p.total, of: 80, lost: (Array.isArray(p.lost) ? p.lost : []).filter(id => LESSONS.some(l => l.id === id))} : null; };
  window.SITPAPER = main => {
    let S = {...NEW(), ...store.get('paper', {})}, timer = 0; const save = () => store.set('paper', S), wrap = el('<div class="wrap pp"></div>'); main.append(wrap);
    const qs = () => PAPER.filter(q => q.s === 1 || q.s === S.opt), partsOf = () => qs().flatMap(q => q.b.filter(b => b.id));
    const stop = () => { clearInterval(timer); if (S.stage === 'sit') save(); };
    const go = stage => { stop(); S.stage = stage; save(); draw(); scrollTo(0, 0); main.querySelector('h1')?.focus?.(); };
    function start() {
      wrap.innerHTML = `<div class="card"><h2>Before you start</h2><p>Everyone answers Section 1, for 55 marks. Then you answer <b>one</b> more section, for 25 marks. That makes 80, the same as the real exam.</p><div class="row pp-opt" role="group" aria-label="Choose your section"><button class="chip" type="button" data-o="2">Databases</button><button class="chip" type="button" data-o="3">Web</button></div><p>The real exam lasts 1 hour 30 minutes.</p><label class="pp-t"><input type="checkbox" id="pp-timed" ${S.timed ? 'checked' : ''}> Show a 90-minute timer</label><div class="row"><button class="btn pp-go" type="button">Start the paper</button></div><p class="fb" role="status"></p></div><div class="card"><h2>Good to know</h2><ul><li>Your answers are saved on this device as you type, so you can stop and come back.</li><li>For diagrams, use a piece of paper.</li><li>You mark it yourself at the end. Be honest: it is only useful if you are.</li><li>This is our own paper, not an SQA one, and pupils have not tried it yet. So you get a mark, but not a grade.</li></ul></div>`;
      const pick = () => wrap.querySelectorAll('[data-o]').forEach(b => { const y = +b.dataset.o === S.opt; b.classList.toggle('on', y); b.setAttribute('aria-pressed', y); }); pick();
      wrap.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { S.opt = +b.dataset.o; save(); pick(); wrap.querySelector('.fb').textContent = ''; });
      wrap.querySelector('#pp-timed').onchange = e => { S.timed = e.target.checked; save(); };
      wrap.querySelector('.pp-go').onclick = () => { if (!S.opt) { wrap.querySelector('.fb').textContent = 'Choose databases or web first.'; return; } go('sit'); };
    }
    function questions(part) {
      let sec = 0;
      qs().forEach(q => {
        if (q.s !== sec) { sec = q.s; wrap.append(el(`<h2 class="pp-sec">${['', 'Section 1: software and computer systems', 'Section 2: databases', 'Section 3: web'][sec]} <small>${sec === 1 ? 55 : 25} marks</small></h2>`)); }
        const c = el(`<section class="card pp-q"><h3>Question ${q.n} <small>${q.marks} marks</small></h3></section>`);
        q.b.forEach(b => c.append(b.id ? part(b) : el(`<div>${b}</div>`))); wrap.append(c);
      });
    }
    function sit() {
      wrap.innerHTML = '';
      const bar = el('<div class="pp-bar"><span class="pp-n" role="status"></span><span class="pp-clock"></span></div>'), all = partsOf();
      const count = () => { bar.firstChild.textContent = `Answered ${all.filter(p => (S.ans[p.id] || '').trim()).length} of ${all.length}`; };
      wrap.append(bar); count();
      questions(p => { const code = p.m > 2 || /^(12\(d\)|15|17\([efg])/.test(p.id), t = el(`<textarea class="pp-a${code ? ' mono' : ''}" id="pp-${p.id.replace(/[()]/g, '')}" rows="${code ? Math.max(3, p.m * 2) : p.m + 1}" aria-label="Your answer to question ${p.id}" ${code ? 'spellcheck="false" autocapitalize="off"' : ''}></textarea>`); t.value = S.ans[p.id] || ''; t.oninput = () => { S.ans[p.id] = t.value; save(); count(); }; return t; });
      if (S.timed) { const c = bar.lastChild, tick = () => { const left = LIMIT - S.used; c.textContent = left > 0 ? `${clock(left)} left` : 'Time is up. Finish your sentence, then mark it.'; c.classList.toggle('low', left < 600); }; tick(); timer = setInterval(() => { if (document.hidden) return; S.used++; if (S.used % 5 === 0) save(); tick(); }, 1000); }
      const end = el('<div class="card"><h2>Finished?</h2><p class="pp-left"></p><div class="row"><button class="btn" type="button">Mark my paper</button></div></div>'); let sure = false;
      end.querySelector('button').onclick = () => { const n = all.filter(p => !(S.ans[p.id] || '').trim()).length; if (n && !sure) { sure = true; end.querySelector('p').textContent = `You have ${n} blank answer${n > 1 ? 's' : ''}. A guess can still earn a mark. Press again to mark it anyway.`; return; } go('mark'); };
      wrap.append(end);
    }
    function mark() {
      wrap.innerHTML = '';
      const bar = el('<div class="pp-bar"><span role="status"></span><b class="pp-clock"></b></div>'), all = partsOf(), res = el('<section class="card pp-res" tabindex="-1"></section>');
      const total = () => {
        const d = all.filter(p => S.got[p.id] != null), t = d.reduce((n, p) => n + S.got[p.id], 0); bar.firstChild.textContent = `Marked ${d.length} of ${all.length}`; bar.lastChild.textContent = `${t} mark${t === 1 ? '' : 's'}`;
        if (d.length < all.length) { res.innerHTML = '<h2>Your result</h2><p>Give yourself a mark for every question to see your result here.</p>'; return; }
        S.day ??= AGAIN.today(); save(); // the day it was first fully marked
        const lost = {}; all.forEach(p => { const n = p.m - S.got[p.id]; if (n) lost[p.l] = (lost[p.l] || 0) + n; });
        const L = Object.entries(lost).sort((a, b) => b[1] - a[1]), one = all.filter(p => +p.id.match(/\d+/)[0] < 14).reduce((n, p) => n + S.got[p.id], 0);
        store.set('paper-last', {day: S.day, opt: S.opt, total: t, of: 80, lost: L.map(x => x[0])}); // kept when the paper is cleared
        res.innerHTML = `<h2>Your result</h2><p class="big">${t} out of 80</p><p>Section 1: ${one} out of 55. ${S.opt === 2 ? 'Databases' : 'Web'}: ${t - one} out of 25.</p>` + (L.length ? `<h3>Revise these next</h3><p>The lessons where you lost the most marks come first.</p><ul>${L.map(([id, n]) => `<li><a href="#${id}">${esc(LESSONS.find(l => l.id === id)?.title || id)}</a>, ${n} mark${n > 1 ? 's' : ''} lost</li>`).join('')}</ul>` : '<p>Full marks. Try an official past paper next.</p>');
      };
      wrap.append(bar, el('<div class="card"><p>Read the marking scheme under each answer, then choose the mark you earned. If your answer means the same thing, give yourself the mark.</p></div>'));
      questions(p => {
        const a = (S.ans[p.id] || '').trim(), e = el(`<div class="pp-m"><h4>Your answer</h4>${a ? `<pre class="pp-mine">${esc(a)}</pre>` : '<p><i>Left blank</i></p>'}<div class="pp-s"><h4>Marking scheme</h4>${p.a}</div><div class="row" role="group" aria-label="Marks for question ${p.id}"><span>Marks:</span>${Array.from({length: p.m + 1}, (_, n) => `<button class="chip" type="button">${n}</button>`).join('')}</div></div>`), B = e.querySelectorAll('.chip');
        const show = () => B.forEach((b, n) => { b.classList.toggle('on', S.got[p.id] === n); b.setAttribute('aria-pressed', S.got[p.id] === n); }); B.forEach((b, n) => b.onclick = () => { S.got[p.id] = n; save(); show(); total(); }); show(); return e;
      });
      const foot = el('<div class="row"><button class="btn alt" type="button">Go back to my answers</button><button class="btn alt" type="button">Clear it and start again</button></div>'), [back, clear] = foot.children; let sure = false;
      back.onclick = () => go('sit'); clear.onclick = () => { if (!sure) { sure = true; clear.textContent = 'Press again to delete all your answers'; return; } S = NEW(); go('start'); };
      wrap.append(res, foot); total();
    }
    const draw = () => ({start, sit, mark}[S.stage] || start)(); draw(); return stop;
  };
}
