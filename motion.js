// Movement: page changes, the home scene, the topic demos and the celebrations.
// MOTION.page() runs after each page is drawn. Nothing here is needed for the site to work.
const MOTION = (() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), still = () => calm.matches || store.get('still', false);
  let jobs = []; const every = (ms, f) => { const t = setInterval(() => { if (!document.hidden) f(); }, ms); jobs.push(() => clearInterval(t)); };

  // ---------- home scene: layered hills, soft light and code drifting like snow ----------
  function scene(hero) {
    const c = el('<canvas class="scene" aria-hidden="true"></canvas>'), x = c.getContext('2d'); hero.prepend(c);
    let gap = 32, lag = 32, ran = 0, light = false, W, H, seen = true, raf = 0, last = 0, mx = 0, tx = 0, page = ''; const G = '01{}<>=;+01'.split('');
    const bits = Array.from({length: 46}, () => ({g: G[Math.random() * G.length | 0], x: Math.random(), y: Math.random(), z: .4 + Math.random() * .9, w: Math.random() * 6.3}));
    // far hills are pale and slow, near ones are dark and quick; the last one matches the page behind it
    const range = [['#4d50b4', '#5d5fc6', .7, 96, .0040, 5, 6], ['#383f9e', '#474eb4', .79, 74, .0056, 11, 14], ['#262d7c', '#323a94', .87, 52, .0078, 20, 26], ['', '', .945, 16, .0072, 32, 42]];
    // a mountain: sharp tops, soft valleys, with smaller ridges on top
    const peak = q => 1 - Math.abs(Math.sin(q)), ridge = (q, i) => i > 2 ? Math.sin(q * .7) * .6 + Math.sin(q * .31) * .4 : peak(q) * .62 + peak(q * 1.9 + 1.3 + i) * .3 + peak(q * 4.3 + i * 2) * .09 + Math.sin(q * .37 + i) * .22;
    const size = () => { const r = hero.getBoundingClientRect(), d = light ? .75 : Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); page = getComputedStyle(document.body).backgroundColor; draw(last || 4000); };
    function draw(t) {
      const s = t / 1000; x.clearRect(0, 0, W, H); mx += (tx - mx) * .06;
      const sx = W * .76 + mx * 14, sy = H * .58, g = x.createRadialGradient(sx, sy, 0, sx, sy, Math.max(W * .42, 280)); g.addColorStop(0, '#ff9fd08c'); g.addColorStop(.35, '#a678ff55'); g.addColorStop(1, '#7a5cff00'); x.fillStyle = g; x.fillRect(0, 0, W, H);
      x.textAlign = 'center';
      for (const b of bits) { const y = ((b.y + s * .012 * b.z) % 1) * H * .84, X = b.x * W + Math.sin(s * .5 + b.w) * 16 * b.z + mx * 26 * b.z; x.globalAlpha = (W > 860 && X < W * .52 || W <= 860 ? .5 : 1) * (.1 + .2 * b.z) * Math.min(1, y / 60) * (.7 + .3 * Math.sin(s + b.w)); x.fillStyle = '#dfe6ff'; x.font = `500 ${11 + b.z * 11 | 0}px "Fira Code",monospace`; x.fillText(b.g, X, y); } x.globalAlpha = 1;
      range.forEach(([col, tip, y, a, f, v, p], i) => {
        const o = s * v + mx * p + i * 900, k = Math.min(1.2, .55 + W / 2000); x.beginPath(); x.moveTo(0, H);
        for (let X = 0; X <= W + 12; X += light ? 12 : 5) x.lineTo(X, H * y - ridge((X + o) * f, i) * a * k);
        x.lineTo(W, H); x.closePath(); if (col) { const g = x.createLinearGradient(0, H * y - a * k, 0, H * y + 70); g.addColorStop(0, tip); g.addColorStop(1, col); x.fillStyle = g; } else x.fillStyle = page; x.fill();
      });
    }
    const loop = t => { raf = requestAnimationFrame(loop); if (t - last < gap || !seen || document.hidden) return; const late = t - last; last = t; draw(t);
      // slow computer: draw less detail, less often. Still slow: stop, and leave the picture as it is
      if (late < 600) { lag = lag * .9 + late * .1; if (++ran > 40 && lag > gap * 1.7) { ran = 0; if (light) { cancelAnimationFrame(raf); return; } light = true; gap = 90; lag = 90; size(); } } };
    const io = new IntersectionObserver(e => { seen = e[0].isIntersecting; }), ro = new ResizeObserver(size), mo = new MutationObserver(size), dark = matchMedia('(prefers-color-scheme: dark)'), move = e => { tx = (e.clientX / innerWidth - .5) * -2; };
    ro.observe(hero); io.observe(hero); mo.observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']}); dark.addEventListener('change', size); size();
    if (!still()) { hero.addEventListener('pointermove', move); raf = requestAnimationFrame(loop); }
    jobs.push(() => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); mo.disconnect(); dark.removeEventListener('change', size); });
  }

  // ---------- topic demos ----------
  const DEMO = {
    sdd(d) { // a loop running three times
      d.innerHTML = '<div><p>for i in range(3):</p><p>    print("Go!")</p><p>print("Done")</p></div><div></div>'; const L = d.querySelectorAll('p'), out = d.lastChild, S = [0, 1, 0, 1, 0, 1, 2, 3]; let n = 0;
      const at = k => { const s = S[k]; L.forEach((p, i) => p.classList.toggle('on', i === s)); if (k === 0) out.textContent = ''; if (s === 1) out.append(el('<span>Go!</span>')); if (s === 2) out.append(el('<span>Done</span>')); };
      if (still()) { S.forEach((_, k) => at(k)); return; } at(0); every(750, () => at(n = (n + 1) % S.length));
    },
    cs(d) { // binary numbers and their value
      d.innerHTML = `<div>${'<i>0</i>'.repeat(8)}</div><b></b>`; const I = d.querySelectorAll('i'), N = [42, 170, 85, 7, 129, 64, 255, 26]; let n = 0;
      const at = v => { I.forEach((e, i) => { const y = v >> (7 - i) & 1; e.textContent = y; e.classList.toggle('on', !!y); }); d.lastChild.textContent = '= ' + v; }; at(N[0]); if (!still()) every(1700, () => at(N[n = (n + 1) % N.length]));
    },
    ddd(d) { // a query picking out rows
      const R = [['Haggis', 'Terrier', 2], ['Skye', 'Collie', 6], ['Moss', 'Collie', 1]], Q = [['breed = "Collie"', r => r[1] === 'Collie'], ['age < 5', r => r[2] < 5], ['name = "Skye"', r => r[0] === 'Skye']]; d.innerHTML = '<p></p>' + R.map(r => `<div>${r.map(v => `<span>${v}</span>`).join('')}</div>`).join(''); let n = 0;
      const at = k => { d.firstChild.textContent = 'WHERE ' + Q[k][0]; d.querySelectorAll('div').forEach((e, i) => { const y = Q[k][1](R[i]); e.className = y ? 'yes' : 'off'; }); }; at(0); if (!still()) every(2300, () => at(n = (n + 1) % Q.length));
    },
    wdd(d) { // a page being built one tag at a time
      d.innerHTML = '<div class="src"><span>&lt;h1&gt;</span><span>&lt;img&gt;</span><span>&lt;p&gt;</span><span>color: purple;</span></div><div class="pg"><i></i><i></i><i></i></div>'; const s = d.querySelectorAll('span'), p = d.querySelectorAll('i'); let n = 0;
      const at = k => { s.forEach((e, i) => e.classList.toggle('on', i < k)); p.forEach((e, i) => e.classList.toggle('on', i < k)); d.classList.toggle('css', k > 3); }; if (still()) { at(4); return; } at(1); n = 1; every(1000, () => { n = (n + 1) % 7; at(Math.min(n, 4)); });
    }
  };

  // ---------- celebration ----------
  function burst(from, big) {
    if (still()) return; const c = el('<canvas class="burst" aria-hidden="true"></canvas>'), x = c.getContext('2d'), r = from.getBoundingClientRect(), C = ['#4c5fe0', '#8f6bff', '#e07b39', '#ffd166', '#3fbf86', '#8ec5fa']; c.width = innerWidth; c.height = innerHeight; document.body.append(c);
    const ox = r.left + r.width / 2, oy = Math.min(innerHeight - 40, Math.max(60, r.top + Math.min(r.height / 2, 60))), P = Array.from({length: big ? 130 : 60}, (_, i) => { const a = -Math.PI / 2 + (Math.random() - .5) * 2.2, v = (big ? 9 : 6) + Math.random() * 7; return {x: ox, y: oy, a: Math.cos(a) * v, b: Math.sin(a) * v, r: Math.random() * 6, s: (Math.random() - .5) * .4, c: C[i % 6], g: i % 5 === 0 ? '01{}<>'[i % 6] : 0}; }); let n = 0;
    const step = () => { x.clearRect(0, 0, c.width, c.height); for (const p of P) { p.x += p.a; p.y += p.b; p.b += .3; p.a *= .985; p.r += p.s; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.globalAlpha = Math.max(0, 1 - n / 95); x.fillStyle = p.c; if (p.g) { x.font = '700 18px monospace'; x.fillText(p.g, 0, 0); } else x.fillRect(-5, -3, 10, 6); x.restore(); } if (++n < 95) requestAnimationFrame(step); else c.remove(); }; step();
  }
  new MutationObserver(M => { for (const m of M) {
    if (m.type === 'attributes') { const t = m.target; if (t.matches('.task .fb.ok') && !m.oldValue?.includes('ok')) { const k = t.closest('.task'); k.classList.add('won'); setTimeout(() => k.classList.remove('won'), 1200); burst(t); } }
    else for (const n of m.addedNodes) { const b = n.nodeType === 1 && m.target.classList?.contains('quiz') && n.querySelector?.('.big'), v = b && b.textContent.match(/^(\d+) out of (\d+)/); if (v && v[1] / v[2] >= .7) burst(b, v[1] === v[2]); }
  } }).observe(document.getElementById('main'), {subtree: true, childList: true, attributes: true, attributeFilter: ['class'], attributeOldValue: true});

  // ---------- small things ----------
  addEventListener('pointermove', e => { const c = e.target.closest?.('.tcard,.gcard'); if (c) { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px'); } }, {passive: true});
  const nav = document.querySelector('header nav'), pill = el('<span class="pill" aria-hidden="true"></span>'); nav.append(pill);
  const slide = () => { const a = nav.querySelector('a.on'); pill.style.opacity = a ? 1 : 0; if (a) { pill.style.width = a.offsetWidth + 'px'; pill.style.transform = `translateX(${a.offsetLeft}px)`; } }; addEventListener('resize', slide); document.fonts?.ready.then(slide);
  const sw = el('<button class="motion" type="button"></button>'), label = () => { const s = still(); document.documentElement.classList.toggle('still', s); sw.textContent = s ? 'Turn movement on' : 'Turn movement off'; sw.hidden = calm.matches; };
  sw.onclick = () => { store.set('still', !store.get('still', false)); label(); page(); }; document.querySelector('footer>div').append(sw); calm.addEventListener('change', () => { label(); page(); }); label();

  function page() {
    jobs.forEach(f => f()); jobs = []; document.querySelectorAll('.scene').forEach(e => e.remove());
    const hero = document.querySelector('.hero'); if (hero) scene(hero);
    document.querySelectorAll('.demo').forEach(d => { d.className = 'demo d-' + d.dataset.d; DEMO[d.dataset.d](d); }); slide();
  }
  // draws the next page inside a smooth change, where the browser can
  let first = true;
  const go = draw => { const run = () => { draw(); page(); }; if (first || still() || !document.startViewTransition || document.hidden) { first = false; run(); return; } const v = document.startViewTransition(run); v.ready.catch(() => {}); v.finished.catch(() => {}); };
  return {go, page, burst};
})();
