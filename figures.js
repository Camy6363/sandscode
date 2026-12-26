// Drawings used in lessons. Each returns an SVG string.
const lines = (x, y, t, a = '') => { const L = t.split('/'); return L.map((s, i) => `<text x="${x}" y="${y + (i - (L.length - 1) / 2) * 19 + 5}" text-anchor="middle" font-size="15" ${a}>${s}</text>`).join(''); };
const box = (x, y, w, h, t, shape = 'rect') => { // x,y is the centre
  const l = x - w / 2, r = x + w / 2, a = y - h / 2, b = y + h / 2, st = 'fill="var(--bg)" stroke="var(--blue)" stroke-width="2"';
  const s = {
    rect: `<rect x="${l}" y="${a}" width="${w}" height="${h}" ${st}/>`,
    oval: `<rect x="${l}" y="${a}" width="${w}" height="${h}" rx="${h / 2}" ${st}/>`,
    io: `<path d="M${l + 16} ${a}H${r}L${r - 16} ${b}H${l}z" ${st}/>`,
    diamond: `<path d="M${x} ${a}L${r} ${y}L${x} ${b}L${l} ${y}z" ${st}/>`,
    hex: `<path d="M${l + 18} ${a}H${r - 18}L${r} ${y}L${r - 18} ${b}H${l + 18}L${l} ${y}z" ${st}/>`,
    sub: `<rect x="${l}" y="${a}" width="${w}" height="${h}" ${st}/><path d="M${l + 9} ${a}V${b}M${r - 9} ${a}V${b}" ${st}/>`
  }[shape];
  return s + lines(x, y, t);
};
const path = (d, arrow = 'e', c = 'var(--ink)') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="2" ${arrow.includes('e') ? 'marker-end="url(#ah)"' : ''} ${arrow.includes('s') ? 'marker-start="url(#ah)"' : ''}/>`;
const svg = (w, h, alt, body) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt}"><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="var(--ink)"/></marker></defs>${body}</svg>`;
const note = (x, y, t, a = 'start', s = 14) => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${s}">${t}</text>`;

const FIGS = {
  cycle() {
    const n = ['Analysis', 'Design', 'Implementation', 'Testing', 'Documentation', 'Evaluation'], p = [[120, 45], [350, 45], [580, 45], [580, 165], [350, 165], [120, 165]];
    return svg(700, 215, 'Six stages in order: analysis, design, implementation, testing, documentation, evaluation. A dashed arrow goes from testing back to implementation, and from evaluation back to analysis.',
      p.map((q, i) => box(...q, 160, 50, n[i])).join('') + path('M200 45H268') + path('M430 45H498') + path('M600 70V138') + path('M500 165H432') + path('M270 165H202') + path('M120 140V72') + path('M555 140V72') + note(545, 110, 'fix errors', 'end') + note(135, 110, 'improve and repeat'));
  },
  structure() {
    return svg(700, 270, 'Structure diagram. Top box: Average rainfall. Below, left to right: Get rainfall for 7 days, Calculate average, Display average. Under the first is a loop, repeat 7 times, with two steps under it: get rainfall, add to total.',
      box(350, 35, 180, 44, 'Average rainfall') + path('M350 57V80M120 100V80H580V100M350 80V100', '') + box(120, 125, 190, 50, 'Add up rainfall/for the week') + box(350, 125, 180, 50, 'Calculate average') + box(580, 125, 180, 50, 'Display average') + path('M120 150V170', '') + box(120, 190, 160, 40, 'Repeat 7 times', 'oval') + path('M120 210V220M60 230V220H190V230', '') + box(60, 248, 110, 36, 'Get rainfall') + box(190, 248, 130, 36, 'Add to total'));
  },
  structshapes() {
    return svg(700, 90, 'Structure diagram shapes: rectangle for a process, rounded box for a loop, hexagon for a selection, double-sided rectangle for a predefined process.',
      box(90, 35, 140, 46, 'Process') + box(265, 35, 140, 46, 'Loop', 'oval') + box(440, 35, 150, 46, 'Selection', 'hex') + box(615, 35, 150, 46, 'Predefined/process', 'sub'));
  },
  flowshapes() {
    return svg(700, 310, 'Flowchart shapes: rounded box for start and end, slanted box for input and output, rectangle for a process, diamond for a decision, hexagon for initialisation, double-sided rectangle for a predefined process, an arrow for a flow line and a small circle for a connector on the same page.',
      box(115, 45, 160, 50, 'Start or end', 'oval') + box(350, 45, 180, 50, 'Input or output', 'io') + box(585, 45, 160, 50, 'Process') + box(115, 155, 170, 86, 'Decision?', 'diamond') + box(350, 155, 180, 50, 'Initialisation', 'hex') + box(585, 155, 160, 50, 'Predefined/process', 'sub') + path('M130 255H280') + note(205, 292, 'Flow line', 'middle', 15) + box(490, 255, 40, 40, 'A', 'oval') + note(490, 300, 'Connector', 'middle', 15));
  },
  flow() {
    return svg(560, 530, 'Flowchart: start, get age, is age 0 to 120? If no, display error, get age again and go back to the decision. If yes, display accepted, then end.',
      box(200, 30, 120, 40, 'Start', 'oval') + path('M200 50V78') + box(200, 102, 180, 46, 'Get age', 'io') + path('M200 125V163') + box(200, 230, 220, 130, 'Is age from/0 to 120?', 'diamond') + path('M200 295V363') + note(212, 325, 'Yes') + box(200, 390, 190, 50, 'Display/“Accepted”', 'io') + path('M200 415V463') + box(200, 485, 120, 40, 'End', 'oval') + path('M310 230H358') + note(322, 222, 'No') + box(450, 230, 180, 50, 'Display/“Try again”', 'io') + path('M450 205V127') + box(450, 102, 170, 46, 'Get age', 'io') + path('M450 79V60H330V145H206'));
  },
  progwire() {
    return svg(560, 250, 'Wireframe of a program screen: a title, a labelled input box for name, a labelled input box for score, and an output area showing the result message.',
      `<rect x="90" y="8" width="380" height="234" rx="6" fill="var(--bg)" stroke="var(--blue)" stroke-width="2"/><path d="M90 48H470" stroke="var(--blue)" stroke-width="2"/>` + note(280, 34, 'Quiz results', 'middle', 17) + note(110, 82, 'Enter your name:') + box(355, 77, 190, 30, '') + note(110, 126, 'Enter your score (0 to 20):') + box(385, 121, 130, 30, '') + `<path d="M90 150H470" stroke="var(--blue)" stroke-width="2" stroke-dasharray="6 5"/>` + note(110, 182, '[name], you scored [score] out of 20.') + note(110, 212, 'Your result is: [pass or fail]'));
  },
  array() {
    const v = [12, 7, 15, 9, 20];
    return svg(640, 130, 'An array called scores with five boxes holding 12, 7, 15, 9 and 20, at index 0 to 4.', note(20, 58, 'scores', 'start', 17) + v.map((n, i) => box(160 + i * 95, 52, 95, 56, String(n)) + note(160 + i * 95, 104, 'index ' + i, 'middle')).join(''));
  },
  erd() {
    const f = (x, t, a) => `<rect x="${x}" y="20" width="190" height="${44 + a.length * 24}" fill="var(--bg)" stroke="var(--blue)" stroke-width="2"/><path d="M${x} 54h190" stroke="var(--blue)" stroke-width="2"/>` + note(x + 95, 43, t, 'middle', 17) + a.map((s, i) => `<text x="${x + 14}" y="${78 + i * 24}" font-size="15" ${i === 0 ? 'text-decoration="underline"' : ''}>${s}</text>`).join('');
    return svg(660, 285, 'Entity-relationship diagram. Centre has centreID, centreName, town and phone. Dog has dogID, name, breed, size, age, fee, goodWithKids, arrived and centreID as a foreign key. One centre has many dogs.', f(30, 'Centre', ['centreID', 'centreName', 'town', 'phone']) + f(440, 'Dog', ['dogID', 'name', 'breed', 'size', 'age', 'fee', 'goodWithKids', 'arrived', 'centreID *']) + path('M220 95H440M418 95 440 80M418 95 440 110', '') + note(330, 84, 'looks after', 'middle') + note(330, 118, 'one to many', 'middle'));
  },
  site() {
    return svg(640, 230, 'Navigation structure. Home is at the top with two-way arrows to Trails, Hire and Contact. Trails has a one-way arrow to an external weather website.', box(320, 32, 130, 44, 'Home') + [120, 320, 520].map((x, i) => box(x, 125, 140, 44, ['Trails', 'Bike hire', 'Contact'][i])).join('') + path('M262 54 140 101', 'se') + path('M320 54V101', 'se') + path('M378 54 500 101', 'se') + path('M120 147V180') + box(120, 203, 200, 44, 'Weather site (external)'));
  },
  pagewire() {
    const L = (x, y, t, d = '') => note(x, y, t, 'start', 14);
    return svg(660, 330, 'Wireframe for a web page: logo and heading at the top, a row of navigation links, a photo, a paragraph and an audio player, each labelled with its file format.', `<rect x="20" y="10" width="400" height="310" fill="var(--bg)" stroke="var(--blue)" stroke-width="2"/>` + box(75, 45, 80, 46, 'Logo') + box(265, 45, 280, 46, 'Heading: Forest Trails') + [80, 190, 300].map((x, i) => box(x, 96, 100, 32, ['Home', 'Trails', 'Bike hire'][i])).join('') + box(220, 170, 370, 90, 'Photo of the forest') + box(220, 248, 370, 46, 'Paragraph about the trails') + box(220, 296, 370, 34, 'Birdsong audio with controls') + L(440, 50, 'logo.png') + L(440, 101, 'Internal links, on every page') + L(440, 175, 'forest.jpg, 600 px wide') + L(440, 253, 'Text, Arial, dark green') + L(440, 301, 'birds.mp3'));
  }
};
