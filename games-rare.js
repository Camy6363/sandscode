// Rare Air: a daily climb. Type an answer. Any right one counts, but the ones people forget take you higher.
// Each prompt: t topic (core, ddd, wdd), q question, l lesson, a answers.
// An answer line is  points | main answer ; other spellings | why it counts.   test(text) is for prompts with too many answers to list.
{
  const A = s => s.trim().split('\n').map(l => { const [p, n, why] = l.split('|').map(x => x.trim()), [m, ...o] = n.split(';').map(x => x.trim()); return {p: +p, n: m, o, why}; });
  const bits = n => n.toString(2).split('1').length - 1, whole = s => /^\d{1,3}$/.test(s) ? +s : NaN;
  const PROMPTS = [
    {t: 'core', q: 'Name a data type used in programs.', l: 'sdd-data-types', near: {array: 'An array is a data structure. We need a data type.', text: 'That is the word in databases. What do programs call it?', 'whole number': 'What is the proper name for a whole number?', number: 'Which kind of number? There are two.', decimal: 'What is the proper name for a number with a decimal point?'}, a: A(`20 | integer ; int | A whole number, such as 7
      20 | string ; str | A list of characters, such as "Oban"
      50 | Boolean ; bool | True or false
      70 | real ; float ; real number ; floating point | A number with a decimal point
      100 | character ; char | One single letter, digit or symbol`)},
    {t: 'core', q: 'Name a stage of the software development process.', l: 'sdd-process', a: A(`20 | testing ; test | Run the program with chosen data
      25 | design ; designing | Plan the solution before coding
      40 | implementation ; coding ; implement ; programming | Write the code
      45 | analysis ; analyse | Work out what is needed
      75 | evaluation ; evaluate ; evaluating | Judge how good it is
      100 | documentation ; documenting | Write the guides`)},
    {t: 'core', q: 'Type a symbol that Python uses to compare two values.', l: 'sdd-selection', near: {'=': 'One = stores a value. It does not compare.'}, a: A(`20 | > | Greater than
      20 | < | Less than
      45 | == | Equal to
      65 | >= | Greater than or equal to
      65 | <= | Less than or equal to
      100 | != | Not equal to`)},
    {t: 'core', q: 'Type a symbol that Python uses for arithmetic.', l: 'sdd-arithmetic', near: {'^': 'Python uses a different symbol for powers.', x: 'Python does not use the letter x to multiply.', '=': 'That stores a value. It does no arithmetic.'}, a: A(`10 | + | Add
      15 | - | Subtract
      35 | * | Multiply
      45 | / | Divide
      100 | ** | Raise to a power
      60 | % | Remainder. It works, but it is beyond National 5
      60 | // | Whole number division. It works, but it is beyond National 5`)},
    {t: 'core', q: 'Name a function that is built into Python, or comes with random.', l: 'sdd-functions', a: A(`10 | print | Displays output
      20 | input | Gets text from the user
      35 | int | Makes an integer
      50 | len ; length | Finds the length of a string or array
      55 | str | Makes a string
      60 | float | Makes a real number
      60 | range | Gives a loop its values
      80 | round | Rounds to a number of decimal places
      100 | randint ; random.randint ; random | Gives a random integer
      60 | type | Tells you the data type of a value
      60 | bool | Makes a Boolean. Beyond National 5
      50 | sum | Adds up a list. Beyond National 5
      50 | max | Finds the largest. Beyond National 5
      50 | min | Finds the smallest. Beyond National 5`)},
    {t: 'core', q: 'Name something that makes code easier to read.', l: 'sdd-evaluation', a: A(`25 | comments ; comment ; internal commentary ; commentary ; notes | They explain the code to people
      45 | indentation ; indents ; indenting ; indent | It shows what is inside a loop or an if
      65 | meaningful identifiers ; meaningful variable names ; good variable names ; variable names ; meaningful names ; sensible variable names ; clear variable names ; identifiers | Names that say what is stored
      100 | white space ; whitespace ; blank lines ; spacing ; spaces ; empty lines ; gaps | Blank lines between sections`)},
    {t: 'core', q: 'Name one of the four things you judge when you evaluate a program.', l: 'sdd-evaluation', a: A(`35 | readability ; readable ; easy to read | Can someone else understand it?
      40 | fitness for purpose ; fit for purpose ; meets the requirements ; does it meet the requirements | Does it meet every requirement?
      70 | robustness ; robust | Does it cope with unexpected input?
      100 | efficient use of coding constructs ; efficiency ; efficient ; efficient code ; efficient use of constructs ; efficient coding constructs | Does it use loops and arrays where it should?`)},
    {t: 'core', q: 'Name something that a flowchart shape can stand for.', l: 'sdd-flowcharts', a: A(`20 | start ; end ; stop ; start or end ; terminal ; start/end | A box with rounded ends
      25 | decision ; if ; selection ; condition ; question | A diamond
      45 | input ; output ; input or output ; input/output | A slanted box
      45 | process ; action ; calculation | A rectangle
      85 | predefined function ; subroutine ; function ; sub program ; predefined process | A rectangle with double sides
      90 | connector ; on page connector | A small circle
      100 | initialisation ; initialization ; initialise ; setup | A hexagon`)},
    {t: 'core', q: 'Name a way of designing a program or its screens before you code.', l: 'sdd-pseudocode', a: A(`25 | flowchart ; flow chart ; flow diagram | Shapes joined by arrows
      45 | pseudocode ; pseudo code ; psuedocode | Steps in plain, code-like English
      70 | wireframe ; wire frame ; wireframes | A sketch of the screen
      100 | structure diagram ; structure chart ; structure diagrams | A tree of smaller and smaller steps`)},
    {t: 'core', q: 'Name a type of programming error, or a type of test data.', l: 'sdd-errors', a: A(`25 | syntax ; syntax error | Breaks the rules of the language
      35 | normal ; normal data | Sensible values inside the range
      50 | logic ; logic error ; logical ; logical error | It runs, but gives the wrong answer
      60 | extreme ; extreme data ; boundary | On the edge of what is allowed
      75 | exceptional ; exceptional data ; invalid | Should be rejected
      100 | execution ; execution error ; runtime ; run time ; runtime error | It crashes while running`)},
    {t: 'core', q: 'A program accepts whole numbers from 1 to 10. Type one piece of exceptional test data.', l: 'sdd-test-data', test: s => {
      if (/^-?\d+$/.test(s)) { const n = +s; if (n >= 1 && n <= 10) return {no: n === 1 || n === 10 ? `${n} is extreme data. It should be accepted.` : `${n} is normal data. It should be accepted.`}; return {p: n === 11 || n === 0 ? 20 : n < 0 ? 55 : 35, n: s, why: 'It is outside the range, so it should be rejected.'}; }
      if (/^-?\d*\.\d+$/.test(s)) return {p: 100, n: s, why: 'It is not a whole number, so it should be rejected.'}; return {p: 75, n: s, why: 'It is text, not a number, so it should be rejected.'}; },
      show: [[20, '0 or 11', 'Just outside the range'], [35, '12, 50, 999', 'Far above the range'], [55, '-1, -20', 'Negative numbers'], [75, 'ten', 'Text'], [100, '4.5', 'Not a whole number']]},
    {t: 'core', q: 'Type a denary number, up to 255, that has exactly three 1s in 8-bit binary.', l: 'cs-binary-to-denary', test: s => {
      const n = whole(s); if (isNaN(n)) return {no: 'Type a denary number, such as 5.'}; if (n > 255) return {no: '255 is the biggest number that 8 bits can hold.'}; const b = n.toString(2).padStart(8, '0'); if (bits(n) !== 3) return {no: `${n} is ${b}. That has ${bits(n)} ${bits(n) === 1 ? '1' : '1s'}.`};
      return {p: n === 7 ? 20 : n < 16 ? 45 : n < 64 ? 65 : n < 128 ? 85 : 100, n: s, why: `${n} is ${b}`}; }, show: [[20, '7', '00000111'], [45, '11, 13, 14', '13 is 00001101'], [65, '19, 42, 56', '42 is 00101010'], [85, '69, 82, 112', '82 is 01010010'], [100, '131, 164, 224', '164 is 10100100']]},
    {t: 'core', q: 'Name a place value in an 8-bit binary number.', l: 'cs-binary-to-denary', a: A(`20 | 1 ; one | 2 to the power 0
      20 | 2 ; two | 2 to the power 1
      25 | 4 ; four | 2 to the power 2
      25 | 8 ; eight | 2 to the power 3
      50 | 128 ; one hundred and twenty eight | The biggest one
      60 | 16 ; sixteen | 2 to the power 4
      80 | 64 ; sixty four | 2 to the power 6
      100 | 32 ; thirty two | 2 to the power 5`)},
    {t: 'core', q: 'Type one character with an ASCII code higher than 65. (65 is A.)', l: 'cs-ascii', raw: true, test: s => {
      if ([...s].length !== 1) return {no: 'Type just one character.'}; const c = s.charCodeAt(0); if (c > 255) return {no: 'That character is not in extended ASCII.'}; if (c <= 65) return {no: `The code for ${s} is ${c}. That is not higher than 65.`};
      return {p: c === 90 ? 35 : c < 91 ? 20 : c >= 97 && c <= 122 ? 60 : 100, n: s, why: `Its code is ${c}`}; }, show: [[20, 'B to Y', 'Codes 66 to 89'], [35, 'Z', 'Code 90, the last capital letter'], [60, 'a to z', 'Lower case letters start at 97'], [100, '[ ] _ { } ~', 'Symbols with codes above 90']]},
    {t: 'core', q: 'Name a part of the processor, or something it works with to fetch data.', l: 'cs-architecture', near: {ram: 'Nearly. We call it something more general.', cpu: 'That is the processor itself. Name a part.'}, a: A(`30 | memory ; main memory | Stores programs and data in use
      35 | control unit ; cu | Keeps instructions in the right order
      50 | arithmetic and logic unit ; alu ; arithmetic logic unit | Does calculations and comparisons
      70 | registers ; register | Small, fast stores in the processor
      80 | data bus | Carries data both ways
      100 | address bus | Carries the address, one way`)},
    {t: 'core', q: 'Name an attribute that a vector graphics file stores about a shape.', l: 'cs-vectors', near: {pixels: 'Pixels belong to bitmaps.', colour: 'Which colour? There are two.', color: 'Which colour? There are two.', size: 'Be more exact. How is the size stored?', position: 'Be more exact. How is the position stored?'}, a: A(`30 | fill colour ; fill color ; fill | The colour inside
      35 | width | How wide it is
      35 | height | How tall it is
      50 | x co-ordinate ; x ; x coordinate ; coordinates ; co-ordinates ; x and y coordinates ; x and y co-ordinates | How far across it starts
      50 | y co-ordinate ; y ; y coordinate | How far down it starts
      75 | line colour ; line color ; outline colour ; border colour ; stroke colour | The colour of the edge
      70 | centre co-ordinates ; centre x ; centre y ; centre x co-ordinate ; centre y co-ordinate ; centre x coordinate ; centre y coordinate ; centre | Used for an ellipse
      80 | start and end co-ordinates ; start x ; start y ; end x ; end y ; start x co-ordinate ; start y co-ordinate ; end x co-ordinate ; end y co-ordinate ; start x coordinate ; start y coordinate ; end x coordinate ; end y coordinate ; start point ; end point | Used for a line
      90 | co-ordinates of each corner ; coordinates of each corner ; corners ; points | Used for a polygon
      100 | radius ; x radius ; y radius ; radius x ; radius y | Used for an ellipse`)},
    {t: 'core', q: 'Name a shape or object that you can store in a vector graphic.', l: 'cs-vectors', near: {square: 'A square is stored as a different, more general shape.', circle: 'A circle is stored as a different, more general shape.', triangle: 'A triangle is stored as a different, more general shape.', oval: 'What is the proper name for an oval?'}, a: A(`20 | rectangle | Stored with x, y, width and height
      50 | line | Stored with its start and end points
      70 | ellipse | Stored with its centre and radii
      100 | polygon | Stored as a list of corners`)},

    {t: 'ddd', q: 'Name a keyword that you use in SQL.', l: 'ddd-select', a: A(`10 | SELECT | Lists the fields to show
      15 | FROM | Names the table
      20 | WHERE | Holds the conditions
      40 | ORDER BY ; order | Sorts the results
      45 | AND | Both conditions must be true
      45 | OR | At least one must be true
      55 | INSERT INTO ; insert | Adds a record
      55 | DELETE ; delete from | Removes records
      60 | UPDATE | Changes records
      75 | DESC ; descending | Largest first
      75 | ASC ; ascending | Smallest first
      85 | SET | Gives the new values in an UPDATE
      100 | VALUES | Comes before the data in an INSERT`)},
    {t: 'ddd', q: 'Name a kind of validation used in a data dictionary.', l: 'ddd-data-dictionary', a: A(`30 | presence check ; presence ; required | The field cannot be empty
      40 | range ; range check | Between two limits
      70 | restricted choice ; restricted | The value must be on a list
      100 | field length ; length check ; length | Limits the number of characters`)},
    {t: 'ddd', q: 'Name an attribute type used in a database.', l: 'ddd-data-dictionary', near: {string: 'That is the word in Python. What do databases call it?', integer: 'That is the word in Python. What do databases call it?', real: 'That is a program data type. What do databases call it?'}, a: A(`20 | text | Letters, digits and symbols
      20 | number | For sums and comparing
      45 | date | A day, month and year
      60 | Boolean | True or false
      100 | time | A time of day`)},
    {t: 'ddd', q: 'UK GDPR: how must personal data be treated? Give one rule.', l: 'ddd-gdpr', hint: 'A few words is enough.', a: A(`30 | held securely ; held secure ; stored safely ; protected ; private ; secure ; securely ; kept secure ; kept safe ; stored securely ; safe ; security | Protect it, for example with passwords
      45 | accurate ; accurately ; kept accurate ; up to date ; kept up to date ; correct | Keep it correct
      60 | not kept longer than necessary ; not longer than necessary ; no longer than necessary ; deleted ; delete it ; not kept for longer than necessary ; deleted when not needed ; not kept too long ; delete it when no longer needed ; deleted when no longer needed | Delete it when you are done
      65 | processed lawfully ; lawfully ; fairly ; transparently ; lawful ; fair ; transparent ; lawfully and fairly ; lawfully, fairly and transparently | Have a legal reason and be open about it
      90 | used for the declared purpose only ; declared purpose ; used only for the declared purpose ; only used for its purpose ; used for its purpose ; purpose | Use it only for what you said
      100 | limited to what is needed ; limited ; only what is needed ; not excessive ; minimum ; only collect what is needed | Do not ask for more than you need`)},
    {t: 'ddd', q: 'Name a field in our Dog table or our Centre table.', l: 'ddd-erd', a: A(`20 | name | The dog's name
      25 | breed | Such as Collie
      25 | age | In years
      40 | size | Small, Medium or Large
      45 | town | Where the centre is
      55 | dogID ; dog id | The primary key of Dog
      60 | centreID ; centre id ; centerid | Links a dog to its centre
      60 | phone ; phone number | The centre's number
      65 | centreName ; centre name | Such as Clyde Paws
      75 | fee | The cost to adopt
      90 | goodWithKids ; good with kids | A Boolean field
      100 | arrived | A date field`)},
    {t: 'ddd', q: 'Name something that a database is made of, or a word used in its design.', l: 'ddd-erd', a: A(`20 | table ; tables | Holds the records
      30 | record ; records ; row | One row of a table
      30 | field ; fields ; column | One column of a table
      40 | primary key | Different for every record
      50 | foreign key | Links one table to another
      55 | entity ; entities | Something you store data about
      60 | attribute ; attributes | A detail of an entity
      65 | query ; queries | A question to the database
      80 | relationship ; relationships ; one to many | How two entities are linked
      90 | data dictionary | The plan for every field
      100 | cardinality ; referential integrity | Harder words that earn exam marks`)},

    {t: 'wdd', q: 'Name an HTML tag.', l: 'wdd-first-page', tag: true, a: A(`10 | p | A paragraph
      15 | h1 ; h2 ; h3 ; h4 ; h5 ; h6 | A heading
      25 | body | Everything the visitor sees
      25 | html | Goes around the whole page
      30 | head | Information about the page
      30 | img | An image
      40 | a | A link
      40 | title | The name on the browser tab
      50 | div | Groups part of a page
      60 | li | An item in a list
      65 | ul | A list with bullet points
      70 | ol | A numbered list
      75 | video | Plays a video
      80 | audio | Plays a sound
      85 | style | Holds an internal stylesheet
      95 | link | Joins a page to an external stylesheet
      100 | source | The file that audio or video plays
      45 | br ; hr ; b ; i ; strong ; em ; span ; table ; form ; button ; script ; nav ; header ; footer ; main ; section | A real tag, but beyond National 5`)},
    {t: 'wdd', q: 'Name a CSS property.', l: 'wdd-css-properties', near: {colour: 'Nearly. CSS uses the American spelling.', font: 'Be more exact. Which part of the font?', align: 'Nearly. What is being aligned?'}, a: A(`20 | color | The colour of text
      35 | font-size ; font size | How big the text is
      50 | background-color ; background color ; background | The colour behind something
      75 | text-align ; text align | left, center or right
      100 | font-family ; font family | The typeface
      55 | width ; height ; margin ; padding ; border ; display ; float ; position ; opacity ; border-radius ; font-weight | A real property, but beyond National 5`)},
    {t: 'wdd', q: 'Name a file format for images or sound on a website.', l: 'wdd-file-formats', a: A(`20 | JPEG ; jpg | Photos
      25 | PNG | See-through backgrounds
      30 | MP3 | Compressed sound
      65 | GIF | Simple animation
      100 | WAV | High-quality sound, big files
      55 | SVG ; webp ; ogg ; bmp ; tiff ; aac ; flac | A real format, but beyond National 5`), near: {mp4: 'That is for video.', html: 'That is a web page.'}},
    {t: 'wdd', q: 'Name something that changes the file size of an image or a sound.', l: 'wdd-file-size', a: A(`35 | resolution ; number of pixels ; pixels ; dimensions | More pixels, bigger file
      45 | compression ; compressing it | Makes a file smaller
      60 | file format ; format ; file type | JPEG is smaller than most
      65 | length ; duration ; time ; length of the sound | A longer sound needs more samples
      75 | colour depth ; color depth ; bit depth ; number of colours | More bits for each pixel
      100 | sampling rate ; sample rate ; samples | More samples each second`)},
    {t: 'wdd', q: 'Name something that copyright law protects.', l: 'wdd-copyright', a: A(`25 | audio ; music ; songs ; sound ; a song | Any recording
      30 | graphics ; images ; photos ; pictures ; image ; photo ; a photo ; art ; artwork ; drawings ; logos | Including photos you find online
      45 | video ; films ; movies ; film ; a film ; tv shows | Including clips from TV
      100 | text ; books ; writing ; articles ; words ; a book ; stories ; poems | Even one paragraph
      55 | software ; code ; games ; programs ; video games ; apps | Programs belong to someone too, but that is beyond National 5`)},
    {t: 'wdd', q: 'Name an attribute that goes inside an HTML tag.', l: 'wdd-links', a: A(`25 | src | The file to show or play
      30 | href | Where a link goes
      45 | width | How wide an image is
      50 | height | How tall an image is
      60 | class | Lets CSS style a group
      65 | id | Names one element
      75 | controls | Gives the visitor a play button
      85 | onmouseover | When the pointer moves on
      90 | onmouseout | When the pointer moves off
      80 | style | CSS inside one tag
      100 | rel ; type | Used when linking files
      55 | alt ; title ; target ; name ; value ; placeholder | A real attribute, but beyond National 5`)},
    {t: 'wdd', q: 'Type the name of a colour that CSS understands.', l: 'wdd-css-properties', test: s => {
      const c = s.replace(/\s/g, ''); if (!/^[a-z]+$/.test(c) || /^(inherit|initial|unset|revert|revertlayer|currentcolor|auto|none|transparent)$/.test(c) || !CSS.supports('color', c)) return {no: 'CSS does not know that name.'}; const e = 'red blue green yellow black white'.split(' '), m = 'orange purple pink brown grey gray gold silver navy lime cyan magenta violet teal maroon'.split(' ');
      return {p: e.includes(c) ? 10 : m.includes(c) ? 35 : /^(light|dark)/.test(c) ? 65 : 100, n: c, why: 'CSS knows about 140 colour names', col: c}; }, show: [[10, 'red, blue, green', 'Everyone thinks of these'], [35, 'navy, teal, gold', 'A bit less common'], [65, 'lightblue, darkgreen', 'Many start with light or dark'], [100, 'tomato, orchid, thistle', 'Yes, really']]}
  ];
  const HILLS = [[0, 'the car park'], [251, "Arthur's Seat"], [418, 'Dumyat'], [610, 'a windy ridge'], [874, 'Goatfell'], [974, 'Ben Lomond'], [1083, 'Schiehallion'], [1245, 'Cairn Gorm'], [1345, 'Ben Nevis']], TOP = 1345, N = 7, SECS = 30;
  const metres = p => Math.round(p / (N * 100) * TOP), reached = m => HILLS.filter(h => m >= h[0]).at(-1)[1], num = n => n.toLocaleString('en-GB');
  // the day number uses the player's own calendar date, so the climb changes at midnight
  // (a device clock set too early gets climb number 1)
  const START = 20813, today = () => { const d = new Date(); return Math.max(START, Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5)); };
  const mixed = (a, seed) => { a = [...a]; let s = seed * 7919 + 13; for (let i = a.length - 1; i > 0; i--) { s = (s * 1103515245 + 12345) % 2147483648; const j = Math.floor(s / 2147483648 * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // work through a shuffled pack before any prompt repeats
  const deal = (pack, n, day) => Array.from({length: n}, (_, k) => { const i = day * n + k, r = Math.floor(i / pack.length); return mixed(pack, r + 1)[i % pack.length]; }).filter((x, i, a) => a.indexOf(x) === i);
  function daily(day, opt) { const c = PROMPTS.filter(p => p.t === 'core'), o = PROMPTS.filter(p => p.t === opt), d = Math.max(0, day - START), x = deal(c, 5, d), y = deal(o, 2, d); for (const p of c) if (x.length < 5 && !x.includes(p)) x.push(p); for (const p of o) if (y.length < 2 && !y.includes(p)) y.push(p); return mixed([...x, ...y], d + 99); }
  const tidy = s => s.toLowerCase().trim().replace(/[“”"'’`]/g, '').replace(/[.!?]+$/, '').replace(/\s+/g, ' ');
  function apart(a, b) { const d = Array.from({length: a.length + 1}, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1])); return d[a.length][b.length]; }
  function check(P, raw) {
    if (P.test) return P.test(P.raw ? raw.trim() : tidy(raw).replace(/^\+/, ''));
    let s = tidy(raw); if (P.tag) s = s.replace(/[<>/\s]/g, '').replace(/tag$/, ''); s = s.replace(/\(.*\)$/, '').trim(); if (/^UK GDPR/.test(P.q)) s = s.replace(/^((it|data) )?((must|should) )?(be |keep |kept |is )?(it |data |the data )?(?=\S)/, '') || s; if (!s) return {no: 'Type an answer first.'};
    const all = P.a.flatMap(x => [x.n, ...x.o].map(n => [tidy(n), x])), hit = all.find(([n]) => n === s || s.replace(/[\s-]/g, "") && n.replace(/[\s-]/g, "") === s.replace(/[\s-]/g, "")); if (hit) return {...hit[1], n: hit[1].n, said: raw.trim()};
    if (P.near?.[s]) return {no: P.near[s]};
    if (!P.tag && /^[a-z ,-]+$/.test(s) && s.length > 4) { const c = all.filter(([n]) => n.length > 4).map(([n, x]) => [apart(n, s), n, x]).sort((a, b) => a[0] - b[0])[0]; if (c && c[0] <= (c[1].length > 8 ? 2 : 1)) return {...c[2], spell: c[2].n}; }
    return {no: 'That is not one of the answers. Try another.'};
  }
  window.RARE = {PROMPTS, check, daily, today};

  document.head.append(el(`<style>
.ra{max-width:860px;margin:auto}.ra .card{margin:0 0 16px}.ra .tag{display:inline-block;padding:4px 14px;border-radius:20px;background:var(--panel);color:var(--link);font-weight:500;font-size:15px}
.ra-hill{display:block;width:100%;height:auto;border-radius:22px;margin:0 0 16px;background:linear-gradient(#141a56,#4b46b0 60%,#a678d8)}.ra-hill text{font:500 15px Lexend,sans-serif;fill:#fff}@media(max-width:600px){.ra-hill text{font-size:32px}}
.ra-top{display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px 16px;font-weight:500;margin-bottom:10px}.ra-time{height:8px;border-radius:8px;background:var(--panel);overflow:hidden;margin-bottom:18px}.ra-time i{display:block;height:100%;width:100%;background:var(--blue);transform-origin:left}.ra-time i.low{background:var(--orange)}
.ra h2.ra-q{font-size:clamp(22px,3.4vw,30px);margin:0 0 18px;line-height:1.3}.ra-in{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px}.ra-in input{height:56px;border:2px solid var(--box);border-radius:16px;background:var(--bg);padding:0 18px;font-size:20px;width:100%}.ra-in input:focus{border-color:var(--blue)}.ra-in .btn{min-width:110px;font-size:17px}
.ra .fb{min-height:28px}.ra-got{font-size:clamp(28px,5vw,42px);font-weight:700;line-height:1.15;margin:4px 0;overflow-wrap:anywhere}.ra-list{list-style:none;padding:0;margin:14px 0 0}.ra-list li{display:grid;grid-template-columns:52px minmax(0,1fr);gap:4px 14px;padding:10px 12px;border-top:1px solid var(--line);max-width:none;margin:0;align-items:baseline}.ra-list li.me{background:var(--panel);border-radius:12px}.ra-list b{color:var(--link)}.ra-list small{color:var(--soft);font-size:15px}.ra-list strong{font-weight:600;overflow-wrap:anywhere}
.ra-sum{display:grid;gap:8px;margin:16px 0}.ra-sum div{display:grid;grid-template-columns:minmax(0,1fr) 44px;gap:2px 12px;align-items:center;font-size:15px}.ra-sum span{grid-column:1}.ra-sum i{grid-column:1;height:10px;border-radius:9px;background:linear-gradient(90deg,var(--blue),#8f6bff);min-width:4px}.ra-sum b{grid-column:2;grid-row:1/3;text-align:right;font-size:18px}
.ra-sw{display:inline-block;width:30px;height:30px;border-radius:9px;vertical-align:middle;margin-left:10px;border:1px solid var(--line)}@media(max-width:460px){.ra-in{grid-template-columns:minmax(0,1fr)}}
</style>`));

  function play(box) {
    let clock = 0, raf = 0, dead = false; const S = {opt: 'wdd', timed: true, days: {}, best: 0, ...store.get('rare', {})}, save = () => store.set('rare', S), still = () => document.documentElement.classList.contains('still');
    const root = el('<div class="ra"></div>'); box.append(root);
    const PATH = 'M30 246C90 240 120 222 170 214S240 190 280 186 330 150 372 146 430 122 462 96 520 60 560 34';
    const hill = () => el(`<svg class="ra-hill" viewBox="0 0 700 270" role="img" aria-label="A hill with a path to the top"><path d="M0 190 110 120l90 50 120-96 130 80 110-70 140 86v110H0z" fill="#5d5fc6" opacity=".6"/><path d="M0 270v-20c70-6 110-26 170-32s70-24 110-28 50-36 92-40 58-24 90-50 58-36 98-62c30 40 60 110 140 160v72z" fill="#262d7c"/><path d="M560 34c30 40 60 110 140 160v76H470z" fill="#1b2163"/><path d="${PATH}" fill="none" stroke="#ffd166" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round" class="ra-p"/><path d="M560 34V8l24 8-24 8" fill="#e07b39" stroke="#fff" stroke-width="2"/><g class="ra-me"><circle r="11" fill="#ffd166" stroke="#141a45" stroke-width="3"/></g><text x="24" y="34" class="ra-m"></text></svg>`);
    let at = 0; const H = hill();
    function climb(points) { const p = H.querySelector('.ra-p'), g = H.querySelector('.ra-me'), t = H.querySelector('.ra-m'), L = p.getTotalLength(), from = at, to = points / (N * 100), s = performance.now(); cancelAnimationFrame(raf); at = to;
      const put = v => { const q = p.getPointAtLength(L * v); g.setAttribute('transform', `translate(${q.x} ${q.y - 8})`); t.textContent = `${num(Math.round(v * TOP))} m`; }; if (still() || from === to) { put(to); return; } const f = now => { const k = Math.min(1, (now - s) / 1100), e = 1 - (1 - k) ** 3; put(from + (to - from) * e); if (k < 1 && !dead) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); }
    const stopClock = () => { clearInterval(clock); clock = 0; };
    // days in a row is kept as S.run {n, day}, because old results are deleted after 60 days. Without it, count the saved days.
    const climbed = d => !!(S.days[d + 'ddd'] || S.days[d + 'wdd']);
    const streak = d => { const r = S.run; if (r) return r.day === d || r.day === d - 1 ? r.n : 0; let n = 0; for (let k = climbed(d) ? d : d - 1; climbed(k); k--) n++; return n; };
    function start() {
      stopClock(); const d = today(), done = S.days[d + S.opt], n = d - START + 1, run = streak(d);
      root.replaceChildren(H, el(`<section class="card"><span class="tag">Climb number ${n}</span><h2 style="margin:12px 0 6px">Today's climb</h2><p>Seven questions. Each one has lots of right answers, and <b>any</b> right answer moves you up. The ones that people forget take you much higher. Can you reach the top of Ben Nevis?</p><p><b>Best once you have done the whole topic.</b></p><p style="margin-bottom:4px">What does your class do?</p><div class="row" role="group" aria-label="What does your class do?"><button class="chip" type="button" data-o="ddd">Databases</button><button class="chip" type="button" data-o="wdd">Web</button></div><label style="display:flex;gap:10px;align-items:center;min-height:48px;margin:8px 0"><input type="checkbox" id="ra-timed" style="width:22px;height:22px;accent-color:var(--blue)" ${S.timed ? 'checked' : ''}> ${SECS} seconds for each question</label><div class="row"><button class="btn ra-go" type="button">${done ? 'See my result' : "Start today's climb"}</button><button class="btn alt ra-pr" type="button">Practice climb</button></div>${run ? `<p style="margin:16px 0 0">Days in a row: <b>${run}</b>. Best climb: <b>${num(metres(S.best))} m</b></p>` : ''}</section>`), el('<p style="color:var(--soft);font-size:15px">Everyone who picks the same option gets the same climb each day. We chose how rare each answer is. It is not based on what other players type.</p>'));
      at = 0; climb(0); root.querySelectorAll('[data-o]').forEach(b => { b.classList.toggle('on', b.dataset.o === S.opt); b.setAttribute('aria-pressed', b.dataset.o === S.opt); b.onclick = () => { S.opt = b.dataset.o; save(); start(); }; });
      root.querySelector('#ra-timed').onchange = e => { S.timed = e.target.checked; save(); };
      root.querySelector('.ra-go').onclick = () => { const D = today(); if (D !== d && (done || S.days[D + S.opt])) { start(); return; } const Q = daily(D, S.opt); if (done) finish(Q, done, D); else run7(Q, D); };
      root.querySelector('.ra-pr').onclick = () => run7(shuffle(PROMPTS.filter(p => p.t === 'core' || p.t === S.opt)).slice(0, N), 0);
    }
    function run7(Q, day) { const got = []; at = 0; climb(0); ask(Q, got, day); }
    function ask(Q, got, day) {
      const i = got.length, P = Q[i]; let left = SECS;
      const c = el(`<section class="card"><div class="ra-top"><span>Question ${i + 1} of ${N}</span><span class="ra-up">${num(metres(got.reduce((n, x) => n + x.p, 0)))} m up</span><span class="ra-s"></span></div>${S.timed ? '<div class="ra-time"><i></i></div>' : ''}<h2 class="ra-q">${esc(P.q)}</h2><form class="ra-in"><input id="ra-ans" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="70" aria-label="Your answer" ${P.hint ? `placeholder="${P.hint}"` : ''}><button class="btn" type="submit">Go</button></form><p class="fb no" role="status"></p><div class="row"><button class="btn alt ra-skip" type="button">Skip this one</button></div></section>`);
      root.replaceChildren(H, c); const inp = c.querySelector('input'), fb = c.querySelector('.fb'); inp.focus({preventScroll: true}); if (H.getBoundingClientRect().top < 66) H.scrollIntoView({block: 'start'}); // keep the height and the question clear of the header
      const end = r => { stopClock(); got.push(r); answer(Q, got, day); };
      if (S.timed) { const b = c.querySelector('.ra-time i'), s = c.querySelector('.ra-s'), show = () => { b.style.transform = `scaleX(${left / SECS})`; b.classList.toggle('low', left <= 8); s.textContent = `${left} s`; }; show(); clock = setInterval(() => { if (document.hidden) return; left--; show(); if (left <= 0) end({p: 0, n: '', late: true}); }, 1000); }
      c.querySelector('form').onsubmit = e => { e.preventDefault(); if (!inp.value.trim()) return; const r = check(P, inp.value); if (r.no) { fb.textContent = ''; void fb.offsetWidth; fb.textContent = r.no; inp.select(); return; } end({p: r.p, n: r.n, why: r.why, spell: r.spell, col: r.col}); };
      c.querySelector('.ra-skip').onclick = () => end({p: 0, n: ''});
    }
    const listed = (P, r) => P.show ? P.show.map(([p, n, w]) => ({p, n, why: w})) : [...P.a].sort((a, b) => a.p - b.p).map(x => ({...x, me: r.n === x.n, n: x.o.length && x.why.includes('beyond') ? [x.n, ...x.o.slice(0, 5)].join(', ') : x.n}));
    function answer(Q, got, day) {
      const P = Q[got.length - 1], r = got.at(-1), sum = got.reduce((n, x) => n + x.p, 0), last = got.length === N;
      const word = r.p >= 100 ? 'As rare as it gets' : r.p >= 70 ? 'A rare one' : r.p >= 40 ? 'A good pick' : r.p ? 'Right, but lots of people say that' : r.late ? 'Out of time' : 'No climb this time';
      const c = el(`<section class="card"><p style="margin:0">${word}</p><p class="ra-got">${r.n ? `${esc(r.n)}${r.col ? `<span class="ra-sw" style="background:${esc(r.col)}"></span>` : ''}` : 'No answer'} <span style="color:var(--link)">+${metres(r.p)} m</span></p>${r.why ? `<p style="margin:0">${esc(r.why)}.</p>` : ''}${r.spell ? `<p style="margin:6px 0 0">Watch the spelling: <b>${esc(r.spell)}</b></p>` : ''}<div class="row" style="margin-top:16px"><button class="btn ra-next" type="button">${last ? 'See my climb' : 'Next question'}</button><a class="btn alt" href="#${P.l}">Open the lesson</a></div><h3 style="margin:24px 0 0">${P.show ? 'Answers that work' : 'All the answers'}</h3><ul class="ra-list">${listed(P, r).map(x => `<li class="${x.me ? 'me' : ''}"><b>${x.p}</b><span><strong>${esc(x.n)}</strong><br><small>${esc(x.why)}</small></span></li>`).join('')}</ul></section>`);
      root.replaceChildren(H, c); climb(sum); c.querySelector('.ra-next').focus({preventScroll: true});
      if (!last) c.querySelector('a').onclick = e => { if (day && !c.dataset.warn) { e.preventDefault(); c.dataset.warn = 1; e.target.textContent = 'This ends your climb. Open it?'; } };
      if (r.p >= 100 && typeof MOTION !== 'undefined') MOTION.burst(c.querySelector('.ra-got'));
      c.querySelector('.ra-next').onclick = () => { if (!last) { ask(Q, got, day); return; } if (day) { S.days[day + S.opt] = got.map(g => ({p: g.p, n: g.n})); for (const k in S.days) if (parseInt(k) < day - 60) delete S.days[k]; } S.best = Math.max(S.best, sum); save(); finish(Q, got, day); };
      // finishing question seven counts straight away, even if the page is closed here
      if (last && day) { if (S.run?.day !== day) S.run = {n: streak(day) + (climbed(day) ? 0 : 1), day}; S.days[day + S.opt] = got.map(g => ({p: g.p, n: g.n})); S.best = Math.max(S.best, sum); save(); }
      c.scrollIntoView({block: 'nearest'});
    }
    function finish(Q, got, day) {
      const sum = got.reduce((n, x) => n + x.p, 0), m = metres(sum), next = HILLS.find(h => h[0] > m), weak = [...new Set(Q.filter((_, i) => got[i].p < 40).map(p => p.l))];
      const c = el(`<section class="card"><span class="tag">${day ? `Climb number ${day - START + 1}` : 'Practice climb'}</span><p class="ra-got" style="margin-top:12px">${num(m)} m</p><p>You made it ${m >= TOP ? 'to the top of' : 'as high as'} <b>${reached(m)}</b>.${next ? ` ${next[1][0].toUpperCase() + next[1].slice(1)} is ${num(next[0] - m)} m higher.` : ''}</p><div class="ra-sum">${Q.map((p, i) => `<div><span>${esc(p.q)} <b style="font-size:15px">${esc(got[i].n || 'No answer')}</b></span><i style="width:${got[i].p}%"></i><b>${got[i].p}</b></div>`).join('')}</div><div class="row"><button class="btn ra-copy" type="button">Copy my result</button><button class="btn alt ra-again" type="button">Practice climb</button><button class="btn alt ra-back" type="button">Back</button></div><p class="fb" role="status"></p>${weak.length ? `<h3>To climb higher</h3><p style="margin:4px 0">Look back at these lessons for the answers people forget:</p><ul>${weak.map(id => `<li><a href="#${id}">${esc(LESSONS.find(l => l.id === id)?.title || id)}</a></li>`).join('')}</ul>` : ''}${day ? '<p style="color:var(--soft);margin-bottom:0">There is a new climb tomorrow.</p>' : ''}</section>`);
      root.replaceChildren(H, c); climb(sum); if (sum >= 500 && typeof MOTION !== 'undefined') MOTION.burst(c.querySelector('.ra-got'), true);
      const text = `SandsCode Rare Air${day ? ` #${day - START + 1}` : ' practice'}\n${num(m)} m of ${num(TOP)} m\n${got.map(g => '▁▂▃▅▆█'[g.p >= 100 ? 5 : g.p >= 80 ? 4 : g.p >= 60 ? 3 : g.p >= 40 ? 2 : g.p ? 1 : 0]).join(' ')}${/github\.io$/.test(location.hostname) ? `\n${location.origin}${location.pathname}#game-rare-air` : ''}`;
      c.querySelector('.ra-copy').onclick = async () => { const f = c.querySelector('.fb'); try { await navigator.clipboard.writeText(text); f.className = 'fb ok'; f.textContent = 'Copied. It shows your height, not your answers.'; } catch { f.className = 'fb'; f.style.whiteSpace = 'pre-line'; f.textContent = text; } };
      c.querySelector('.ra-again').onclick = () => run7(shuffle(PROMPTS.filter(p => p.t === 'core' || p.t === S.opt)).slice(0, N), 0); c.querySelector('.ra-back').onclick = start;
    }
    start(); return () => { dead = true; stopClock(); cancelAnimationFrame(raf); };
  }
  GAMES.unshift({id: 'rare-air', name: 'Rare Air', sum: 'A new climb every day. Rare answers take you higher. Can you reach the top of Ben Nevis?', how: 'Type any right answer. The ones people forget take you higher.', play,
    icon: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 40 18 18l7 10 6-9 13 21z"/><path d="M31 19V7l8 3-8 3"/><path d="m13.500 25 4.500 3 4-4"/></svg>'});
}
