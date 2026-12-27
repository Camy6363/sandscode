// Games made for SandsCode. Each game adds itself to GAMES. games-arcade.js adds more.
const GAMES = [];
{
  // ---------- shared by both games ----------
  const gbp = n => '£' + Math.round(n).toLocaleString('en-GB');
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clock = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
  let lessonMap; // question -> its lesson
  const lessonOf = q => (lessonMap ??= new Map(LESSONS.flatMap(l => poolFor(l).map(x => [x, l])))).get(q);

  // Short tones. Off until the player turns them on.
  let audio;
  const beep = (...notes) => {
    if (!store.get('mg-sound', false)) return;
    try {
      audio ??= new AudioContext(); audio.resume();
      notes.forEach((f, i) => {
        const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * .09;
        o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.09, t); g.gain.exponentialRampToValueAtTime(.001, t + .16);
        o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .18);
      });
    } catch {}
  };
  const soundButton = () => {
    const b = el('<button type="button" class="btn alt"></button>'), lab = () => { const on = store.get('mg-sound', false); b.textContent = 'Sound: ' + (on ? 'on' : 'off'); b.setAttribute('aria-pressed', on); };
    b.onclick = () => { store.set('mg-sound', !store.get('mg-sound', false)); lab(); beep(520, 660); }; lab(); return b;
  };

  // Timers and listeners that all stop together when the player leaves.
  const keeper = () => {
    const ts = new Set(), ls = [];
    return {
      after(ms, f) { const t = setTimeout(() => { ts.delete(t); f(); }, ms); ts.add(t); return t; },
      every(ms, f) { const t = setInterval(f, ms); ts.add(t); return t; },
      clear(t) { clearTimeout(t); ts.delete(t); },
      on(o, e, f) { o.addEventListener(e, f); ls.push([o, e, f]); },
      stop() { ts.forEach(clearTimeout); ts.clear(); ls.forEach(([o, e, f]) => o.removeEventListener(e, f)); ls.length = 0; }
    };
  };

  // Topic buttons: one, several or all.
  const topicPicker = topics => {
    const all = topics.map(t => t.id), was = store.get('mg-topics', all).filter(i => all.includes(i)), on = new Set(was.length ? was : all);
    const box = el('<fieldset class="mg-set"><legend>Topics</legend><div class="row"></div></fieldset>'), row = box.querySelector('.row'), bs = [];
    const add = (name, id) => { const b = el(`<button type="button" class="chip">${esc(name)}</button>`); b.onclick = () => { if (!id) all.forEach(i => on.add(i)); else if (on.size === all.length) { on.clear(); on.add(id); } else if (!on.has(id)) on.add(id); else if (on.size > 1) on.delete(id); draw(); }; bs.push([b, id]); row.append(b); };
    const draw = () => { bs.forEach(([b, id]) => { const y = id ? on.size < all.length && on.has(id) : on.size === all.length; b.classList.toggle('on', y); b.setAttribute('aria-pressed', y); }); store.set('mg-topics', [...on]); };
    add('All topics'); topics.forEach(t => add(t.name, t.id)); draw();
    return {box, ids: () => [...on]};
  };
  const choices = (title, name, list, val) => el(`<fieldset class="mg-set"><legend>${title}</legend><div class="mg-opts">${list.map(([v, t, s]) => `<label class="mg-opt"><input type="radio" name="${name}" value="${v}" ${String(v) === String(val) ? 'checked' : ''}><span><b>${t}</b>${s ? `<small>${s}</small>` : ''}</span></label>`).join('')}</div></fieldset>`);
  const chosen = box => box.querySelector('input:checked').value;

  // A question with four shuffled answers. onPick(ok, button) is called once per open answer.
  const askCard = (q, onPick, head = '') => {
    const box = el(`<div class="mg-q">${head}<p class="mg-ask" tabindex="-1">${inline(q.q)}</p><div class="mg-as"></div></div>`), as = box.querySelector('.mg-as');
    const bs = shuffle(q.a).map(([t, ok], i) => { const b = el(`<button type="button" class="mg-a"><i aria-hidden="true">${i + 1}</i><span>${inline(t)}</span></button>`); b.ok = !!ok; b.onclick = () => onPick(b.ok, b); as.append(b); return b; });
    return {
      box, bs,
      lock(on = true) { bs.forEach(b => { b.disabled = on || b.gone; }); },
      wrong(b) { b.gone = true; b.disabled = true; b.classList.add('w'); b.append(el('<em>Not this one</em>')); },
      reveal() { bs.forEach(b => { b.disabled = true; if (b.ok) { b.classList.add('r'); b.append(el('<em>Right answer</em>')); } }); },
      halve() { shuffle(bs.filter(b => !b.ok && !b.gone)).slice(0, 2).forEach(b => { b.gone = true; b.disabled = true; b.classList.add('x'); b.append(el('<em>Ruled out</em>')); }); },
      focus() { box.querySelector('.mg-ask').focus({preventScroll: true}); }
    };
  };
  const numberKeys = (keep, card) => keep.on(document, 'keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    const b = card()?.bs[+e.key - 1]; if (b && !b.disabled && b.offsetParent) { e.preventDefault(); b.click(); }
  });
  const nearby = (n, block = 'nearest') => n.scrollIntoView({block, behavior: calm() ? 'auto' : 'smooth'});
  const confetti = () => calm() ? '' : `<div class="mg-conf" aria-hidden="true">${Array.from({length: 26}, (_, i) => `<i style="left:${(i * 37) % 100}%;animation-delay:${(i % 9) * .13}s;background:${['#4c5fe0', '#e07b39', '#8ec5fa', '#2f9e6b'][i % 4]}"></i>`).join('')}</div>`;
  // Lessons to go back to, most misses first.
  const reviseList = missed => {
    const n = new Map(); missed.forEach(q => { const l = lessonOf(q); if (l) n.set(l, (n.get(l) || 0) + 1); });
    if (!n.size) return '<h3>What to revise</h3><p>No missed questions in this game.</p>';
    return `<h3>What to revise</h3><ul class="mg-rev">${[...n].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([l, c]) => `<li><a href="#${l.id}">${esc(l.title)}</a><small>${esc(l.topic.name)}, ${plural(c, 'miss').replace('misss', 'misses')}</small></li>`).join('')}</ul>`;
  };

  // ---------- 1. Server Shed ----------
  // All the numbers that set the balance. Change them here.
  const ECO = {
    target: 8000, minutes: 6, cap: 8,
    up: {
      cpu: {name: 'Faster processors', vals: [10, 25, 55, 110, 200, 350], costs: [30, 100, 280, 700, 1800], say: v => `${gbp(v)} for each right answer`},
      net: {name: 'Fibre line', vals: [3, 10, 25, 55, 110], costs: [40, 130, 400, 1100], say: v => `Streaks add ${gbp(v)} a step`},
      rack: {name: 'Extra racks', vals: [1, 1.5, 2, 3, 4], costs: [60, 220, 650, 1700], say: v => `All pay times ${v}`},
      safe: {name: 'Backup power', vals: [.6, .4, .2, 0], costs: [30, 120, 400], say: v => v ? `A wrong answer costs ${v * 100}% of basic pay` : 'Wrong answers cost nothing'}
    },
    one: {
      debug: {name: 'Debugger', k: .8, sum: 'Rules out two wrong answers on this question.'},
      clock: {name: 'Overclock', k: 1.5, sum: 'Your next 3 questions pay double.'},
      save: {name: 'Save point', k: 1, sum: 'Your next wrong answer costs nothing and keeps your streak.'},
      deal: {name: 'Big contract', k: 3, sum: 'Get 4 of your next 5 right to be paid back three times the fee.'}
    }
  };
  const val = (s, k) => ECO.up[k].vals[s.lv[k]];
  const basic = s => val(s, 'cpu') * val(s, 'rack');
  const payFor = s => Math.round((val(s, 'cpu') + val(s, 'net') * Math.min(s.streak, ECO.cap)) * val(s, 'rack')) * (s.over ? 2 : 1);
  const lossFor = s => s.save ? 0 : Math.round(basic(s) * val(s, 'safe'));
  const oneCost = (s, k) => Math.round(ECO.one[k].k * (basic(s) + 3 * val(s, 'net') * val(s, 'rack')) / 5) * 5;
  const upCost = (s, k) => ECO.up[k].costs[s.lv[k]];
  const newShed = () => ({cash: 0, streak: 0, best: 0, right: 0, wrong: 0, spent: 0, over: 0, save: false, deal: null, lv: {cpu: 0, net: 0, rack: 0, safe: 0}});
  // Changes the state for one answer and says what happened.
  const settle = (s, ok) => {
    const r = {ok, money: 0, notes: []};
    if (ok) { r.money = payFor(s); s.streak++; s.best = Math.max(s.best, s.streak); s.right++; }
    else {
      s.wrong++; r.money = -Math.min(s.cash, lossFor(s));
      if (s.save) { s.save = false; r.notes.push(`Your save point kept your streak of ${s.streak}.`); } else s.streak = 0;
    }
    s.cash += r.money; if (s.over) s.over--;
    if (s.deal) {
      s.deal.left--; if (ok) s.deal.right++;
      if (s.deal.right >= 4) { s.cash += s.deal.fee * 3; r.deal = s.deal.fee * 3; r.notes.push(`Contract finished. You are paid ${gbp(r.deal)}.`); s.deal = null; }
      else if (s.deal.right + s.deal.left < 4) { s.deal = null; r.notes.push('The contract is lost, so its fee is gone.'); }
    }
    return r;
  };

  const shedArt = (lv, fresh = '') => {
    const racks = lv.rack + 1, w = 60 + racks * 46, x = 300 - w / 2, hall = lv.rack >= 3, mid = lv.rack === 2, top = hall ? 58 : mid ? 68 : 82, n = k => fresh === k ? ' class="mg-new"' : '';
    let o = `<svg viewBox="0 0 600 200" role="img" aria-label="Your ${hall ? 'data centre' : mid ? 'workshop' : 'shed'}: ${plural(racks, 'rack')}, processor level ${lv.cpu + 1}, fibre level ${lv.net + 1}, backup level ${lv.safe + 1}"><circle cx="520" cy="38" r="15" class="s-sun"/>${[-600, 0, 600].map(d => `<path transform="translate(${d})" d="M0 132 70 84l52 34 74-66 88 70 70-46 84 52 62-38 100 40v70H0Z" class="s-hill"/>`).join('')}<path d="M-700 150q300-30 700-6 150-20 300-6t300-6 400 4 300 6v60H-700Z" class="s-hill2"/><rect x="-700" y="164" width="2000" height="36" class="s-land"/>`;
    // backup power, on the left
    o += `<g${n('safe')}>`;
    if (lv.safe >= 1) o += `<rect x="${x - 34}" y="138" width="24" height="26" rx="3" class="s-box"/><path d="m${x - 21} 142-6 10h5l-2 9 7-11h-5Z" fill="#ffc14d"/>`;
    if (lv.safe >= 2) o += [0, 1].map(i => `<g transform="translate(${28 + i * 40} 164)"><path d="M14 0v-12" class="s-pole"/><path d="M0-8 8-28h28l-8 20Z" fill="#2c3aa8" stroke="#8ec5fa"/><path d="M4-18h28M18-28l-8 20" stroke="#8ec5fa"/></g>`).join('');
    if (lv.safe >= 3) o += `<g transform="translate(48 66)"><path d="M0 0v98" class="s-pole" stroke-width="4"/><g class="mg-turn"><path d="M0 0v-34M0 0l29 17M0 0l-29 17" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g><circle r="4" fill="#4c5fe0"/></g>`;
    o += '</g>';
    // fibre, on the right
    const e = x + w;
    o += `<g${n('net')}><path d="M${e} 150C${e + 30} 150 ${e + 20} 176 ${e + 60} 176H1300" class="s-cable" stroke-width="${2 + lv.net * 1.5}"/>`;
    if (lv.net >= 1) o += `<rect x="482" y="140" width="22" height="26" rx="3" class="s-box"/><path d="M487 148h12M487 154h12" stroke="#8ec5fa" stroke-width="2"/>`;
    if (lv.net >= 2) o += '<path d="m540 164 10-84 10 84M543 140h14M546 114h8M543 140l11-26M557 140l-11-26" class="s-mast"/>';
    if (lv.net >= 3) o += '<path d="M541 84a13 13 0 0 1 0-18M559 84a13 13 0 0 0 0-18" class="s-wave"/>';
    if (lv.net >= 4) o += '<path d="M534 91a23 23 0 0 1 0-32M566 91a23 23 0 0 0 0-32" class="s-wave"/><circle cx="550" cy="75" r="5" fill="#e07b39"/>';
    o += `</g><g class="mg-pack"><circle r="5" cx="${e}" cy="150"/><circle r="5" cx="${e}" cy="150"/><circle r="5" cx="${e}" cy="150"/></g>`;
    // the building, cut away to show the racks
    o += `<g${n('rack')}><rect x="${x}" y="${top}" width="${w}" height="${164 - top}" class="${hall ? 's-hall' : mid ? 's-brick' : 's-wood'}"/>`;
    if (!hall && !mid) { for (let i = x + 12; i < x + w; i += 12) o += `<path d="M${i} ${top}V164" class="s-plank"/>`; o += `<path d="M${x - 10} ${top + 2} 300 ${top - 34} ${x + w + 10} ${top + 2}Z" class="s-roof"/>`; }
    else { o += `<rect x="${x - 6}" y="${top - 8}" width="${w + 12}" height="10" rx="2" class="s-roof"/>`; for (let i = 0; i < racks - 1; i++) o += `<rect x="${x + 24 + i * 52}" y="${top - 20}" width="26" height="12" rx="2" class="s-box"/>`; }
    o += `<rect x="${x + 10}" y="${top + 8}" width="${w - 20}" height="${156 - top}" rx="3" fill="#12173c"/>`;
    for (let i = 0; i < racks; i++) {
      const rx = x + 34 + i * 46, h = 148 - top - 4, uh = h / 6;
      o += `<rect x="${rx - 2}" y="${top + 14}" width="38" height="${h + 2}" rx="3" fill="#2a3474"/>`;
      for (let u = 0; u < 6; u++) { const y = top + 16 + (5 - u) * uh, on = u <= lv.cpu; o += `<rect x="${rx + 1}" y="${y}" width="32" height="${uh - 2.5}" rx="1.5" fill="${on ? '#5d70ee' : '#1b2256'}"/>${on ? `<circle class="mg-led" style="animation-delay:${(i * 5 + u * 3) % 7 * .2}s" cx="${rx + 27}" cy="${y + uh / 2 - 1.2}" r="1.9"/><path d="M${rx + 5} ${y + uh / 2 - 1.2}h13" stroke="#c9d3ff" stroke-width="1.6"/>` : ''}`; }
    }
    return o + '</g></svg>';
  };
  const ICON = {
    cpu: '<rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M10 7V3M14 7V3M10 21v-4M14 21v-4M7 10H3M7 14H3M21 10h-4M21 14h-4"/>',
    net: '<path d="M3 17c6 0 4-10 9-10s3 10 9 10"/><circle cx="3" cy="17" r="1.5"/><circle cx="21" cy="17" r="1.5"/>',
    rack: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M5 9h14M5 15h14M9 6h5M9 12h5M9 18h5"/>',
    safe: '<rect x="3" y="7" width="16" height="11" rx="2"/><path d="M22 11v3M12 8l-3 5h4l-2 4"/>',
    debug: '<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6M8 10h4"/>',
    clock: '<path d="M4 17a9 9 0 1 1 16 0M12 14l4-6"/><circle cx="12" cy="14" r="1.5"/>',
    save: '<path d="M6 3v18M6 4h12l-3 4 3 4H6"/>',
    deal: '<path d="M6 3h9l4 4v14H6zM9 9h6M9 13h6M9 17h3"/>'
  };
  const ico = k => `<svg class="mg-ico" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;

  const playShed = (root, ctx) => {
    let keep = keeper();
    const best = () => store.get('mg-shed', {});
    const setup = () => {
      keep.stop(); keep = keeper(); const B = best(), pick = topicPicker(ctx.topics);
      root.innerHTML = `<div class="mg"><div class="mg-scene">${shedArt({cpu: 1, net: 1, rack: 0, safe: 1})}</div><div class="mg-pad"><h2>You own one shed and one server</h2><p>Answer questions to earn money, then spend it on better kit. A run of right answers pays more each time. A wrong answer costs some of your money and ends the run.</p></div></div>`;
      const pad = root.querySelector('.mg-pad'), mode = choices('How to play', 'mg-mode', [['race', `Race to ${gbp(ECO.target)}`, B.race ? `Your best: ${clock(B.race)}` : 'Get there as fast as you can.'], ['timed', `${ECO.minutes} minutes`, B.timed ? `Your best: ${gbp(B.timed)}` : 'Finish with as much in the bank as you can.']], store.get('mg-mode', 'race'));
      const go = el('<button type="button" class="btn">Start</button>'), row = el('<div class="row mg-go"></div>'); row.append(go, soundButton());
      pad.append(pick.box, mode, el('<p class="mg-note">The clock stops while you read why an answer was wrong. Missed questions come back later. Keys 1 to 4 also choose an answer.</p>'), row);
      go.onclick = () => { store.set('mg-mode', chosen(mode)); round(chosen(mode), pick.ids()); };
    };

    const round = (mode, ids) => {
      const s = newShed(), missed = [], seen = []; let deck = ctx.questions(ids), again = [], turn = 0, q, card, secs = 0, reading = false, paused = false, over = false, shown = 0, next, last = Date.now(), warned = false;
      const limit = ECO.minutes * 60;
      root.innerHTML = `<div class="mg mg-play"><div class="mg-hud"><div><small>In the bank</small><b class="cash">£0</b></div><div><small>${mode === 'race' ? 'Time' : 'Time left'}</small><b class="time" role="timer">0:00</b></div><div class="mg-st"><small>Streak <span class="sn">0</span></small><span class="pips" aria-hidden="true">${'<i></i>'.repeat(ECO.cap)}</span></div><div class="pops" aria-hidden="true"></div></div>
        ${mode === 'race' ? `<div class="mg-prog" role="progressbar" aria-label="Progress to ${gbp(ECO.target)}" aria-valuemin="0" aria-valuemax="${ECO.target}"><i></i></div>` : ''}
        <div class="mg-scene"><div class="art">${shedArt(s.lv)}</div></div>
        <div class="mg-cols"><section class="mg-ques" aria-label="Question"><p class="mg-on"></p><div class="slot"></div><div class="fbk" role="status"></div><button type="button" class="btn open"></button></section><section class="mg-shop" aria-label="Shop"><div class="mg-sh"><h2>Shop</h2><button type="button" class="btn alt mg-toq">Back to the question</button></div><h3>Upgrades</h3><div class="ups"></div><h3>One-off helpers</h3><div class="ones"></div><p class="said" role="status"></p></section></div>
        <div class="row mg-foot"><button type="button" class="btn alt pause">Pause</button><button type="button" class="btn alt mg-quit">End this round</button></div><div class="mg-cover" hidden><div><h2>Paused</h2><p>The clock has stopped.</p><button type="button" class="btn res">Carry on</button></div></div></div>`;
      const $ = c => root.querySelector(c), box = $('.mg'), head = document.querySelector('header'), slot = $('.slot'), fbk = $('.fbk'); root.querySelector('.mg-foot').append(soundButton());
      const fit = () => { box.style.setProperty('--hd', (getComputedStyle(head).position === 'sticky' ? head.offsetHeight : 0) + 'px'); }; fit(); keep.on(window, 'resize', fit); // the bank and clock stay under the site header

      const money = () => { // count up to the new figure
        const from = shown, to = s.cash, t0 = performance.now(), n = $('.cash'); shown = to;
        if (calm() || from === to) { n.textContent = gbp(to); return; }
        const step = t => { if (!n.isConnected || shown !== to) return; const k = Math.min(1, (t - t0) / 450); n.textContent = gbp(from + (to - from) * k); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step);
      };
      const time = () => { const left = mode === 'race' ? secs : limit - secs; $('.time').textContent = clock(mode === 'race' ? Math.floor(left) : Math.ceil(left)); };
      const hud = () => {
        money(); time(); $('.sn').textContent = s.streak; root.querySelectorAll('.pips i').forEach((p, i) => p.classList.toggle('y', i < s.streak));
        if (mode === 'race') { $('.mg-prog i').style.width = Math.min(100, s.cash / ECO.target * 100) + '%'; $('.mg-prog').setAttribute('aria-valuenow', Math.min(s.cash, ECO.target)); }
        const l = lossFor(s); $('.mg-on').innerHTML = `Right: <b>+${gbp(payFor(s))}</b> Wrong: <b>${l ? '−' + gbp(l) : 'no cost'}</b>${s.over ? `<span>Overclock: ${s.over} left</span>` : ''}${s.save ? '<span>Save point ready</span>' : ''}${s.deal ? `<span>Contract: ${s.deal.right} of 4 right, ${s.deal.left} to go</span>` : ''}`;
        let can = 0;
        for (const [k, u] of Object.entries(ECO.up)) { const b = $(`[data-k=${k}]`), c = upCost(s, k), full = c === undefined; b.disabled = full || s.cash < c; if (!b.disabled) can++; b.querySelector('small').textContent = full ? 'Now: ' + u.say(val(s, k)) + '.' : 'Next: ' + u.say(u.vals[s.lv[k] + 1]) + '.'; b.querySelector('.pr').textContent = full ? 'Full' : gbp(c); b.querySelector('.lv').innerHTML = u.vals.slice(1).map((_, i) => `<i class="${i < s.lv[k] ? 'y' : ''}"></i>`).join(''); b.querySelector('.lv').setAttribute('aria-label', `level ${s.lv[k]} of ${u.costs.length}`); }
        for (const k in ECO.one) { const b = $(`[data-k=${k}]`), c = oneCost(s, k), busy = k === 'debug' ? reading || !card || card.used : k === 'clock' ? s.over : k === 'save' ? s.save : s.deal; b.disabled = !!busy || s.cash < c; b.querySelector('.pr').textContent = busy && k !== 'debug' ? 'In use' : gbp(c); }
        $('.open').textContent = can ? `Open the shop: ${plural(can, 'upgrade')} you can buy` : 'Open the shop'; $('.open').classList.toggle('alt', !can);
      };
      const pop = (t, bad) => { const p = el(`<span class="${bad ? 'bad' : ''}">${t}</span>`); $('.pops').append(p); keep.after(1300, () => p.remove()); };
      const buy = (k, one) => {
        const c = one ? oneCost(s, k) : upCost(s, k); if (over || s.cash < c) return; s.cash -= c; s.spent += c; let say;
        if (one) { if (k === 'debug') { card.halve(); card.used = true; } if (k === 'clock') s.over = 3; if (k === 'save') s.save = true; if (k === 'deal') s.deal = {left: 5, right: 0, fee: c}; say = ECO.one[k].name + ' is on. ' + ECO.one[k].sum; }
        else { s.lv[k]++; $('.art').innerHTML = shedArt(s.lv, k); say = `${ECO.up[k].name} bought. ${ECO.up[k].say(val(s, k))}.`; }
        beep(330, 440, 660); $('.said').textContent = say; hud(); if (one && k === 'debug') shop(false);
      };
      const shop = on => { box.classList.toggle('shopping', on); if (on) { $('.mg-toq').focus({preventScroll: true}); nearby($('.mg-shop'), 'start'); } else { card?.focus(); nearby($('.mg-ques')); } };
      for (const one of [false, true]) for (const [k, u] of Object.entries(one ? ECO.one : ECO.up)) { const b = el(`<button type="button" class="mg-buy" data-k="${k}">${ico(k)}<span><b>${u.name}</b>${one ? '' : '<span class="lv" role="img"></span>'}<small>${one ? u.sum : ''}</small></span><span class="pr"></span></button>`); b.onclick = () => buy(k, one); $(one ? '.ones' : '.ups').append(b); }

      const ask = () => {
        if (over) return; keep.clear(next); reading = false; turn++; fbk.innerHTML = '';
        const i = again.findIndex(a => a.at <= turn), back = i >= 0;
        if (back) q = again.splice(i, 1)[0].q; else { if (!deck.length) deck = ctx.questions(ids); q = deck.pop(); }
        card = askCard(q, answer, back ? '<p class="mg-back">You missed this one earlier.</p>' : ''); slot.replaceChildren(card.box); hud(); card.focus();
        if (turn > 1 && !box.classList.contains('shopping')) { const r = $('.mg-ques').getBoundingClientRect(); if (r.top < $('.mg-hud').getBoundingClientRect().bottom - 4 || card.bs[3].getBoundingClientRect().bottom > innerHeight) nearby($('.mg-ques'), 'start'); }
      };
      const answer = (ok, b) => {
        if (reading || over) return; reading = true; card.lock(); if (!ok) card.wrong(b); card.reveal(); seen.push(q); if (!ok || !card.used) AGAIN.saw(q, ok); // a miss comes back another day, see next.js
        const r = settle(s, ok);
        if (ok) { pop('+' + gbp(r.money)); beep(520, 660, ...(s.streak > 2 ? [780] : [])); const p = $('.mg-pack'); p.classList.remove('run'); p.getBoundingClientRect(); p.classList.add('run'); }
        else { missed.push(q); again.push({q, at: turn + 4 + (Math.random() * 3 | 0)}); if (r.money) pop('−' + gbp(-r.money), 1); beep(220, 170); box.classList.add('mg-bump'); keep.after(400, () => box.classList.remove('mg-bump')); }
        if (r.deal) pop('+' + gbp(r.deal));
        const extra = r.notes.map(n => `<p>${n}</p>`).join('');
        fbk.innerHTML = ok ? `<p><b class="ok">Correct, +${gbp(r.money)}.</b> ${s.streak >= 3 ? `${s.streak} in a row.` : ''}</p>${extra}` : `<div class="mg-why"><p><b class="no">Not this time${r.money ? `, −${gbp(-r.money)}` : ''}.</b> ${inline(q.why)}</p>${extra}<button type="button" class="btn">Next question</button></div>`;
        hud();
        if (mode === 'race' && s.cash >= ECO.target) { over = true; next = keep.after(900, () => finish(true)); return; }
        if (ok) next = keep.after(r.notes.length ? 2200 : 1100, ask); else { const n = fbk.querySelector('button'); n.onclick = ask; n.focus({preventScroll: true}); nearby(fbk); }
      };
      const finish = full => {
        over = true; keep.stop(); keep = keeper(); const B = best(), n = s.right + s.wrong, score = mode === 'race' ? Math.floor(secs) : s.cash, rec = full && (B[mode] === undefined || (mode === 'race' ? score < B[mode] : score > B[mode])), had = B[mode] !== undefined;
        if (rec) store.set('mg-shed', {...B, [mode]: score}); if (full) beep(440, 550, 660, 880);
        root.innerHTML = `<div class="mg">${rec ? confetti() : ''}<div class="mg-scene">${shedArt(s.lv)}</div><div class="mg-pad"><h2 tabindex="-1">${!full ? 'Round ended early' : mode === 'race' ? `You reached ${gbp(ECO.target)} in ${clock(score)}` : `You finished with ${gbp(score)}`}</h2><p>${!full ? `You had ${gbp(s.cash)} in the bank. Rounds you end early are not saved as a best.` : rec ? (had ? 'That is a new best.' : 'That is your first result. Try to beat it.') : `Your best is ${mode === 'race' ? clock(B[mode]) : gbp(B[mode])}.`}</p>
          <dl class="mg-nums"><div><dt>Right answers</dt><dd>${s.right} of ${n}</dd></div><div><dt>Longest streak</dt><dd>${s.best}</dd></div><div><dt>Spent in the shop</dt><dd>${gbp(s.spent)}</dd></div></dl>${n ? reviseList(missed) : ''}<div class="row mg-go"><button type="button" class="btn re">Play again</button><button type="button" class="btn alt ch">Change topics or mode</button></div></div></div>`;
        $('.re').onclick = () => round(mode, ids); $('.ch').onclick = setup; $('h2').focus({preventScroll: true}); nearby($('.mg'), 'start');
      };
      const pause = on => { if (over) return; paused = on; $('.mg-cover').hidden = !on; for (const c of ['.mg-cols', '.mg-foot']) $(c).inert = on; if (on) { nearby($('.res')); $('.res').focus({preventScroll: true}); } else { last = Date.now(); card?.focus(); } };
      $('.open').onclick = () => shop(true); $('.mg-toq').onclick = () => shop(false); $('.pause').onclick = () => pause(true); $('.res').onclick = () => pause(false); $('.mg-quit').onclick = () => finish(false);
      keep.on(document, 'visibilitychange', () => { if (document.hidden) pause(true); });
      numberKeys(keep, () => paused || box.classList.contains('shopping') && getComputedStyle($('.open')).display !== 'none' ? null : card);
      keep.every(200, () => {
        const now = Date.now(), d = (now - last) / 1000; last = now; if (paused || over || reading) return; secs += Math.min(d, 1); time();
        if (mode === 'timed') { $('.time').classList.toggle('low', limit - secs <= 30); if (!warned && limit - secs <= 60) { warned = true; $('.said').textContent = 'One minute left. Only money in the bank counts.'; pop('1 minute left'); } if (secs >= limit) finish(true); }
      });
      ask(); nearby(box, 'start');
    };
    setup(); return () => keep.stop();
  };
  GAMES.push({
    id: 'server-shed', name: 'Server Shed', sum: 'Earn money for right answers and turn one shed into a data centre. For one player.', how: 'Answer, earn, upgrade. One player, about 5 to 8 minutes.',
    icon: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20 24 7l19 13M9 18v23h30V18"/><rect x="16" y="22" width="16" height="19" rx="2"/><path d="M16 28h16M16 34.5h16M21 25h3M21 31h3M21 38h3"/></svg>',
    play: playShed, rules: {ECO, newShed, settle, payFor, upCost, oneCost, basic}
  });

  // ---------- 2. Connect the Glens ----------
  // A map of 20 glens. Teams answer to connect, boost or take over. Most homes at the end wins.
  const ROWS = 4, COLS = 5, HEX = 34, HW = HEX * Math.sqrt(3), START = [0, 19, 4, 15], WORD = 10, STEAL = 10, CPU_SKILL = .65;
  const TEAMS = [{c: '#3447c4', n: 'Team Kestrel'}, {c: '#a8480f', n: 'Team Otter'}, {c: '#17703f', n: 'Team Puffin'}, {c: '#7b37a8', n: 'Team Badger'}];
  const MARK = ['<circle r="6"/>', '<rect x="-5.5" y="-5.5" width="11" height="11"/>', '<path d="M0-7 7 5H-7Z"/>', '<path d="M0-7.5 7 0 0 7.5-7 0Z"/>'];
  const badge = i => `<svg class="mg-mark" viewBox="-10 -10 20 20" width="22" height="22" aria-hidden="true"><circle r="10" fill="${TEAMS[i].c}"/><g fill="#fff">${MARK[i]}</g></svg>`;
  const near = i => { const r = i / COLS | 0, c = i % COLS, d = r % 2 ? [[0, -1], [0, 1], [-1, 0], [-1, 1], [1, 0], [1, 1]] : [[0, -1], [0, 1], [-1, -1], [-1, 0], [1, -1], [1, 0]]; return d.map(([a, b]) => [r + a, c + b]).filter(([a, b]) => a >= 0 && a < ROWS && b >= 0 && b < COLS).map(([a, b]) => a * COLS + b); };
  const newMap = teams => { // the same values from both ends, so the start is fair
    const half = shuffle([10, 10, 20, 20, 20, 30, 30, 40, 50]), cells = Array(20);
    for (let i = 0; i < 20; i++) cells[i] = {homes: 20, own: -1, boost: false};
    let k = 0; for (let i = 0; i < 10; i++) { const v = START.includes(i) ? 20 : half[k++]; cells[i].homes = cells[19 - i].homes = v; }
    for (let t = 0; t < teams; t++) cells[START[t]].own = t; return cells;
  };
  const homesOf = (g, t) => g.cells.reduce((n, c) => n + (c.own === t ? c.homes * (c.boost ? 2 : 1) : 0), g.bonus[t]);
  const moveAt = (g, t, i) => { const c = g.cells[i], by = near(i).some(j => g.cells[j].own === t); return c.own === t ? (c.boost ? null : 'boost') : !by || c.boost ? null : c.own < 0 ? 'connect' : 'take'; };
  const doMove = (g, t, m, ok) => {
    const c = g.cells[m.i];
    if (m.k === 'word') { if (ok) g.bonus[t] += WORD; } else if (m.k === 'boost') { if (ok) c.boost = true; } else if (m.k === 'connect') { if (ok) c.own = t; } else if (ok) c.own = t; else c.boost = true;
  };
  const cpuMove = (g, t) => { let b = {k: 'word'}, s = WORD; g.cells.forEach((c, i) => { const k = moveAt(g, t, i), v = c.homes * (k === 'take' ? 1.1 : 1) + Math.random() * 8; if (k && v > s) { s = v; b = {k, i}; } }); return b; };

  const playGlens = (root, ctx) => {
    let keep = keeper(), S = store.get('mg-glens', null) || {n: 2, names: TEAMS.map(t => t.n), cpu: [false, false, false, false], rounds: 6, timer: 0};
    const setup = () => {
      keep.stop(); keep = keeper(); const pick = topicPicker(ctx.topics);
      root.innerHTML = `<div class="mg"><div class="mg-pad"><h2>Rival networks, one map</h2><p>Each team runs a broadband company. On your turn, choose a glen and answer a question to win it. The team with the most homes connected at the end wins.</p>
        <ul class="mg-rules"><li><b>Connect</b> an empty glen next to your network to gain its homes.</li><li><b>Boost</b> a glen you own to double its homes. Nobody can take it after that.</li><li><b>Take over</b> a rival’s glen next to yours. If you are wrong, it is boosted for them.</li><li><b>Steal</b> another team’s missed question for ${STEAL} homes and a hint. You cannot steal a takeover.</li></ul></div></div>`;
      const pad = root.querySelector('.mg-pad'), num = choices('Teams', 'mg-n', [[2, '2'], [3, '3'], [4, '4']], S.n), who = el('<fieldset class="mg-set"><legend>Names</legend><div class="mg-names"></div></fieldset>'), rounds = choices('Length', 'mg-r', [[4, '4 rounds'], [6, '6 rounds'], [8, '8 rounds']], S.rounds), timer = choices('Time to answer', 'mg-t', [[0, 'No limit'], [30, '30 seconds'], [60, '60 seconds']], S.timer), est = el('<p class="mg-note"></p>');
      num.classList.add('mg-small'); rounds.classList.add('mg-small'); timer.classList.add('mg-small');
      const go = el('<button type="button" class="btn">Start</button>'), row = el('<div class="row mg-go"></div>'); row.append(go, soundButton());
      const names = () => {
        S.n = +chosen(num); S.rounds = +chosen(rounds); S.timer = +chosen(timer); est.textContent = `${S.n * S.rounds} turns, about ${Math.round(S.n * S.rounds * .75)} minutes. Everyone shares this screen.`;
        const w = who.querySelector('.mg-names'); if (w.children.length === S.n) return; w.replaceChildren();
        for (let i = 0; i < S.n; i++) { const r = el(`<div>${badge(i)}<input type="text" maxlength="18" aria-label="Name for team ${i + 1}" value="${esc(S.names[i])}">${i ? `<label><input type="checkbox" ${S.cpu[i] ? 'checked' : ''}> Computer rival</label>` : ''}</div>`), [t, c] = r.querySelectorAll('input'); t.oninput = () => { S.names[i] = t.value; }; if (c) c.onchange = () => { S.cpu[i] = c.checked; }; w.append(r); }
      };
      [num, rounds, timer].forEach(f => { f.onchange = names; }); names(); pad.append(num, who, pick.box, rounds, timer, est, row);
      go.onclick = () => { store.set('mg-glens', S); match(pick.ids()); };
    };

    const match = ids => {
      const N = S.n, cpu = S.cpu.map((c, i) => i > 0 && c), name = i => (S.names[i].trim() || TEAMS[i].n) + (cpu[i] ? ' (computer)' : ''), g = {cells: newMap(N), bonus: Array(N).fill(0), hints: Array(N).fill(1)}, missed = [];
      let deck = ctx.questions(ids), turn = 0, team = 0, sel = null, card = null, phase = 'pick', tick;
      const draw1 = () => { if (!deck.length) deck = ctx.questions(ids); return deck.pop(); };
      root.innerHTML = `<div class="mg mg-glens"><div class="mg-turnbar"><p class="rd"></p><h2 class="who" tabindex="-1"></h2></div><div class="mg-board"></div><div class="mg-two"><div class="mg-map"></div><div class="mg-panel" aria-live="polite"></div></div><div class="row mg-foot"><button type="button" class="btn alt mg-quit">Finish now</button></div></div>`;
      const $ = c => root.querySelector(c), panel = $('.mg-panel'); $('.mg-foot').append(soundButton()); $('.mg-quit').onclick = () => finish();
      const board = () => { const h = g.bonus.map((_, t) => homesOf(g, t)), top = Math.max(...h, 1); $('.mg-board').innerHTML = h.map((n, t) => `<div class="${t === team && phase !== 'end' ? 'on' : ''}">${badge(t)}<span class="nm">${esc(name(t))}</span><b>${n}</b><span class="bar"><i style="width:${n / top * 100}%;background:${TEAMS[t].c}"></i></span><small>${plural(g.hints[t], 'hint')}</small></div>`).join(''); };
      const map = fresh => {
        const pts = Array.from({length: 6}, (_, k) => { const a = Math.PI / 3 * k - Math.PI / 2; return `${(HEX - 2) * Math.cos(a)},${(HEX - 2) * Math.sin(a)}`; }).join(' '), pick = phase === 'pick' && !cpu[team], had = document.activeElement?.dataset?.i;
        $('.mg-map').innerHTML = `<svg viewBox="0 0 ${HW * (COLS + .5) + 4} ${HEX * (1.5 * ROWS + .5) + 4}" role="group" aria-label="Map of 20 glens">${g.cells.map((c, i) => {
          const r = i / COLS | 0, x = 2 + HW * (i % COLS + .5 + (r % 2) / 2), y = 2 + HEX * (1 + 1.5 * r), k = moveAt(g, team, i), can = pick && k, n = c.homes * (c.boost ? 2 : 1);
          return `<g transform="translate(${x} ${y})" class="hx ${c.own >= 0 ? 'own' : ''} ${can ? 'can' : ''} ${sel?.i === i ? 'sel' : ''} ${fresh === i ? 'new' : ''}" ${can ? `role="button" tabindex="0" data-i="${i}" aria-pressed="${sel?.i === i}"` : 'role="img"'} aria-label="Row ${r + 1}, glen ${i % COLS + 1}: ${n} homes, ${c.own < 0 ? 'empty' : esc(name(c.own))}${c.boost ? ', boosted' : ''}${can ? '. ' + {boost: 'Boost', connect: 'Connect', take: 'Take over'}[k] : ''}"><g class="in"><polygon points="${pts}" ${c.own >= 0 ? `style="fill:${TEAMS[c.own].c}"` : ''}/>${c.own >= 0 ? `<g transform="translate(0 -13)" fill="#fff">${MARK[c.own]}</g>` : ''}<text y="${c.own >= 0 ? 10 : 6}">${n}</text>${c.boost ? '<path d="M-9 16h18M-6 20h12" stroke="#fff" stroke-width="2"/>' : ''}</g></g>`;
        }).join('')}</svg><p class="mg-note">Numbers are homes. Two lines mean boosted.</p>`;
        root.querySelectorAll('.hx.can').forEach(h => { const f = () => { const i = +h.dataset.i; sel = {i, k: moveAt(g, team, i)}; map(); choose(); }; h.onclick = f; h.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }; });
        if (had) root.querySelector(`[data-i="${had}"]`)?.focus({preventScroll: true});
      };
      const tell = m => { const c = g.cells[m.i]; return {word: ['Word of mouth', `Gain ${WORD} homes. No glen needed.`], connect: ['Connect this glen', `Gain ${c?.homes} homes. If you miss, another team can steal.`], boost: ['Boost this glen', `Gain ${c?.homes} more homes and make it safe. If you miss, another team can steal.`], take: ['Take over this glen', `Gain ${c?.homes} homes and ${esc(c?.own >= 0 ? name(c.own) : '')} loses ${c?.homes}. If you miss, it is boosted for them.`]}[m.k]; };
      const choose = () => {
        panel.innerHTML = sel ? `<h3>${tell(sel)[0]}</h3><p>${tell(sel)[1]}</p><div class="row"><button type="button" class="btn mg-yes">Answer for it</button></div>` : '<h3>Choose a glen</h3><p>Tap one with an orange edge. Talk it over with your team first.</p>';
        if (sel?.k !== 'word') { const w = el(`<button type="button" class="btn alt">Word of mouth: ${WORD} homes</button>`); w.onclick = () => { sel = {k: 'word'}; map(); choose(); }; (panel.querySelector('.row') || panel).append(w); }
        const b = panel.querySelector('.mg-yes'); if (b) { b.onclick = question; if (innerWidth < 760) nearby(panel); }
      };
      const start = () => {
        if (turn >= N * S.rounds) return tie();
        const r = turn / N | 0; team = (turn % N + r) % N; sel = null; card = null; phase = 'pick'; // a different team goes first each round
        $('.rd').textContent = `Round ${r + 1} of ${S.rounds}`; $('.who').innerHTML = `${badge(team)}<span>${esc(name(team))}, your move</span>`; board(); map();
        if (cpu[team]) { panel.innerHTML = '<h3>The computer is choosing</h3>'; keep.after(1300, () => { sel = cpuMove(g, team); map(); panel.innerHTML = `<h3>${tell(sel)[0]}</h3><p>The computer picks this move.</p>`; keep.after(1500, question); }); } else choose();
        if (turn) { $('.who').focus({preventScroll: true}); nearby($('.mg-turnbar'), 'start'); }
      };
      // One go at the open question by one team. then(ok) runs after the pick.
      const attempt = (t, then) => {
        keep.clear(tick); const st = panel.querySelector('.st'), end = (ok, b) => { keep.clear(tick); card.lock(); st.replaceChildren(); if (!ok && b) card.wrong(b); beep(...(ok ? [520, 660, 780] : [220, 170])); then(ok); };
        card.pick = end; st.innerHTML = `<p class="mg-now">${badge(t)}<b>${esc(name(t))}</b> to answer <span class="left"></span></p>`;
        if (cpu[t]) { card.lock(); st.append(el('<p>The computer is thinking.</p>')); keep.after(1700, () => { const ok = Math.random() < CPU_SKILL, b = card.bs.filter(x => !x.gone && x.ok === ok)[0]; end(b.ok, b); }); return; }
        card.lock(false); card.focus();
        if (g.hints[t] && card.bs.filter(b => !b.gone).length === 4) { const h = el(`<button type="button" class="btn alt">Use a hint: rule out two answers</button>`); h.onclick = () => { g.hints[t]--; card.halve(); h.remove(); board(); card.focus(); }; st.append(h); }
        if (S.timer) { let left = S.timer; const show = () => { const n = st.querySelector('.left'); if (n) n.textContent = `${left} seconds left`; }; show(); tick = keep.every(1000, () => { left--; show(); if (left <= 0) end(false); }); }
      };
      const open = (q, head) => { card = askCard(q, (ok, b) => card.pick(ok, b)); panel.innerHTML = `<h3>${head}</h3>`; panel.append(card.box, el('<div class="st"></div>')); if (innerWidth < 760) nearby(panel, 'start'); };
      const question = () => { phase = 'ask'; const q = draw1(); map(); open(q, tell(sel)[0]); attempt(team, ok => { if (!ok) missed.push(q); if (ok || sel.k === 'take') resolve(q, ok); else steal(q); }); };
      const steal = q => {
        const others = [...Array(N).keys()].filter(t => t !== team), people = others.filter(t => !cpu[t]), bot = others.find(t => cpu[t]), st = panel.querySelector('.st'), go = t => attempt(t, ok => { if (ok) { g.bonus[t] += STEAL; g.hints[t]++; } resolve(q, false, t, ok); });
        if (!people.length) return go(bot);
        st.innerHTML = `<h3>Missed. Who wants to steal?</h3><p>First hand up answers. Right wins ${STEAL} homes and a hint. ${bot !== undefined ? 'If nobody wants it, the computer tries.' : ''}</p><div class="row"></div>`; const row = st.querySelector('.row');
        people.forEach(t => { const b = el(`<button type="button" class="btn" style="background:${TEAMS[t].c}">${esc(name(t))}</button>`); b.onclick = () => go(t); row.append(b); });
        const no = el('<button type="button" class="btn alt">Nobody</button>'); no.onclick = () => bot !== undefined ? go(bot) : resolve(q, false); row.append(no); nearby(st);
      };
      const resolve = (q, ok, thief, got) => {
        const c = g.cells[sel.i], was = c ? c.own : -1; doMove(g, team, sel, ok); card.reveal(); phase = 'done'; const m = sel, who = esc(name(team));
        const say = ok ? {word: `${who} gains ${WORD} homes.`, connect: `${who} connects ${c?.homes} homes.`, boost: `${who} doubles this glen and keeps it safe.`, take: `${who} takes the glen from ${esc(was >= 0 ? name(was) : '')}.`}[m.k] : m.k === 'take' ? `The takeover fails. ${esc(name(was))} has a boosted glen.` : thief === undefined ? `${who} gains nothing this turn.` : got ? `${esc(name(thief))} steals ${STEAL} homes and a hint.` : `${esc(name(thief))} misses too. Nobody gains.`;
        sel = null; board(); map(m.i); const st = panel.querySelector('.st'), last = turn + 1 >= N * S.rounds;
        st.innerHTML = `<div class="mg-why"><p><b class="${ok || got ? 'ok' : 'no'}">${say}</b></p><p>${inline(q.why)}</p><button type="button" class="btn">${last ? 'See the result' : 'Next team'}</button></div>`;
        const b = st.querySelector('button'); b.onclick = () => { turn++; start(); }; b.focus({preventScroll: true}); nearby(st);
      };
      const leaders = () => { const h = g.bonus.map((_, t) => homesOf(g, t)), m = Math.max(...h); return h.flatMap((n, t) => n === m ? [t] : []); };
      const tie = (left = leaders()) => { // level at the top: one more question at a time
        if (left.length === 1) return finish(left[0]);
        phase = 'tie'; team = -1; sel = null; board(); map(); $('.rd').textContent = 'Tie-break'; $('.who').innerHTML = `<span>${left.map(t => esc(name(t))).join(' and ')} are level</span>`;
        const q = draw1(); open(q, 'First hand up answers. Right wins the game. Wrong puts your team out.'); card.lock();
        const st = panel.querySelector('.st'), row = el('<div class="row"></div>'), go = t => attempt(t, ok => { if (!ok) missed.push(q); card.reveal(); const rest = left.filter(x => x !== t); st.innerHTML = `<div class="mg-why"><p><b class="${ok ? 'ok' : 'no'}">${esc(name(t))} ${ok ? 'gets it' : 'is out'}.</b> ${inline(q.why)}</p><button type="button" class="btn">Carry on</button></div>`; const b = st.querySelector('button'); b.onclick = () => ok ? finish(t) : tie(rest); b.focus({preventScroll: true}); nearby(st); });
        left.forEach(t => { const b = el(`<button type="button" class="btn" style="background:${TEAMS[t].c}">${esc(name(t))}</button>`); b.onclick = () => go(t); row.append(b); }); st.append(row); nearby($('.mg-turnbar'), 'start');
      };
      const finish = win => {
        keep.stop(); keep = keeper(); card = null; phase = 'end'; const early = win === undefined, L = early ? leaders() : [win], order = [...Array(N).keys()].sort((a, b) => (b === win) - (a === win) || homesOf(g, b) - homesOf(g, a)); team = L[0]; if (!early) beep(440, 550, 660, 880);
        $('.mg-foot').remove(); map(); const svg = $('.mg-map').innerHTML;
        root.innerHTML = `<div class="mg mg-glens">${early ? '' : confetti()}<div class="mg-pad"><h2 tabindex="-1">${L.length > 1 ? `Level: ${L.map(t => esc(name(t))).join(' and ')}` : `${esc(name(L[0]))} ${early ? 'was ahead when you stopped' : 'wins'}`}</h2><div class="mg-two"><div><ol class="mg-place">${order.map(t => `<li>${badge(t)}<span>${esc(name(t))}</span><b>${homesOf(g, t)} homes</b></li>`).join('')}</ol>${reviseList(missed)}</div><div class="mg-map">${svg}</div></div><div class="row mg-go"><button type="button" class="btn re">Play again</button><button type="button" class="btn alt ch">Change teams or topics</button></div></div></div>`;
        $('.re').onclick = () => match(ids); $('.ch').onclick = setup; $('h2').focus({preventScroll: true}); nearby($('.mg'), 'start');
      };
      numberKeys(keep, () => card); start(); nearby($('.mg'), 'start');
    };
    setup(); return () => keep.stop();
  };
  GAMES.push({
    id: 'connect-the-glens', name: 'Connect the Glens', sum: 'Two to four teams race to connect the most homes. For a class or a group on one screen.', how: 'Two to four teams share one screen. Pick your glen, answer together, win the map.',
    icon: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M24 4l9 5v10l-9 5-9-5V9zM14 24l9 5v10l-9 5-9-5V29zM34 24l9 5v10l-9 5-9-5V29z"/><circle cx="24" cy="14" r="2"/><circle cx="14" cy="34" r="2"/><circle cx="34" cy="34" r="2"/></svg>',
    play: playGlens, rules: {newMap, homesOf, moveAt, doMove, cpuMove, STEAL}
  });
}
