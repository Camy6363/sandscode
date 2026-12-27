// Course checklist: every term in the National 5 course, a definition to learn and the lesson that teaches it.
// Group lines start with @topic|heading. Term lines are  term | definition | lesson.
// The term names are the ones the course uses. The definitions are written for SandsCode.
const CHECKLIST = (() => { const out = []; `
@sdd|Development process
Iterative | An iterative process is one where earlier stages can be repeated. If a problem is found later on, the team goes back, fixes it and carries on. | process
Analysis | Analysis is the stage where the purpose and functional requirements of the program are worked out. | process
Design | Design is the stage where the solution is planned before any code is written. | process
Implementation | Implementation is the stage where the design is turned into working code. | process
Testing | Testing is the stage where the program is run with chosen data to find errors. | process
Documentation | Documentation is the stage where guides are written to explain how to use the program and how it works. | process
Evaluation | Evaluation is the stage where the finished program is judged on its fitness for purpose, efficiency, robustness and readability. | process
@sdd|Analysis
Purpose | The purpose is a short description of what the program is for. | requirements
Functional requirements | Functional requirements state what the program must do. They are listed as inputs, processes and outputs. | requirements
Inputs | Inputs are the data that goes into the program. | requirements
Processes | Processes are what the program does with the data. | requirements
Outputs | Outputs are the results that the program displays. | requirements
@sdd|Design
Structure diagram | A structure diagram uses a tree of boxes to break a problem into smaller steps. | structure-diagrams
Flowchart | A flowchart uses shapes joined by arrows to show the order of the steps in a program. | flowcharts
Pseudocode | Pseudocode is a design written in plain, code-like English. It does not have to follow the rules of a programming language. | pseudocode
Wireframe | A wireframe is a sketch of the user interface. It shows where the inputs and outputs will go. | wireframes
@sdd|Data types and structures
Character | A character is a single letter, digit or symbol. | data-types
String | A string is a list of characters, such as a word or a sentence. | data-types
Integer | An integer is a positive or negative whole number, or zero. | data-types
Real | A real number is a number with a decimal point. | data-types
Boolean | A Boolean is a value that can only be true or false. | data-types
1-D array | A 1-D array is a data structure that stores a list of values of the same data type under one name. Each value has an index. | arrays
@sdd|Computational constructs
Assignment | Assignment means giving a value to a variable. | variables
Arithmetic operations | Arithmetic operations are add, subtract, multiply, divide and raise to a power. | arithmetic
Concatenation | Concatenation means joining strings together. | concatenation
Selection | Selection means choosing which code to run, depending on whether a condition is true or false. | selection
Simple condition | A simple condition makes only one comparison, such as age > 12. | selection
Complex condition | A complex condition is two or more simple conditions joined by AND or OR. | logical-operators
Logical operators | The logical operators are AND, OR and NOT. AND needs both conditions to be true. OR needs at least one to be true. NOT swaps true and false. | logical-operators
Fixed loop | A fixed loop repeats code a set number of times. The number of repeats is known before the loop starts. | fixed-loops
Conditional loop | A conditional loop repeats code while a condition is true, or until a condition becomes true. The number of repeats is not known at the start. | conditional-loops
Predefined function | A predefined function is code that has already been written and is built into the programming language. | functions
Random | The random function creates a random number between two limits. | functions
Round | The round function rounds a real number to a chosen number of decimal places. | functions
Length | The length function counts the characters in a string or the values in an array. | functions
@sdd|Standard algorithms
Input validation | Input validation is a standard algorithm that keeps asking the user for a value until it is acceptable. | input-validation
Running total within a loop | A running total within a loop is a standard algorithm that starts a total at 0, then adds a value to it each time the loop repeats. | running-total
Traversing a 1-D array | Traversing a 1-D array is a standard algorithm that uses a loop to visit every value in the array, from first to last. | traversing
@sdd|Testing
Test table | A test table lists the test data with the expected result and the actual result of each test. | test-data
Normal test data | Normal test data is sensible data inside the limits. The program should accept it. | test-data
Extreme test data | Extreme test data is the lowest and highest values that are allowed. The program should accept it. | test-data
Exceptional test data | Exceptional test data is data that is not allowed, such as a number that is too big or text instead of a number. The program should reject it. | test-data
Syntax error | A syntax error is a mistake in the rules of the programming language, such as a missing bracket. The program will not run. | errors
Execution error | An execution error is a mistake that makes the program crash while it is running, such as dividing by zero. | errors
Logic error | A logic error is a mistake in the thinking behind the code. The program runs but gives the wrong result. | errors
@sdd|Evaluation
Fitness for purpose | A program is fit for purpose if it meets all of its functional requirements. | evaluation
Efficient use of coding constructs | Efficient code uses suitable constructs, such as loops and arrays, so that code is not repeated and the computer does no unnecessary work. | evaluation
Robustness | A robust program copes with unexpected input without crashing. | evaluation
Readability | A readable program is easy for another programmer to understand. | evaluation
Internal commentary | Internal commentary is the comments inside the code that explain what it does. | comments
Meaningful identifiers | Meaningful identifiers are names for variables that describe what they store. | evaluation
Indentation | Indentation is the space at the start of a line. It shows which code belongs inside a loop or a selection. | indentation
White space | White space is the blank lines that separate the parts of a program so that it is easier to read. | evaluation
@cs|Data representation
Binary | Binary is a number system that uses only two digits, 0 and 1. | binary-to-denary
Denary | Denary is the everyday number system. It uses the digits 0 to 9. | binary-to-denary
Floating-point representation | Floating-point representation stores a real number in two parts, a mantissa and an exponent. | floating-point
Mantissa | The mantissa holds the digits of a floating-point number. | floating-point
Exponent | The exponent shows how many places the point moves in a floating-point number. | floating-point
Extended ASCII | Extended ASCII gives each character its own 8-bit binary code. It can represent 256 characters. | ascii
Bit-mapped graphics | Bit-mapped graphics store a picture as a grid of pixels. The colour of each pixel is stored as a binary code. | bitmaps
Vector graphics | Vector graphics store a picture as a list of objects. Each object is described by its attributes. | vectors
Vector attributes | Vector attributes are the details stored about an object, such as its co-ordinates, fill colour and line colour. | vectors
@cs|Computer structure
Processor | The processor carries out the instructions in a program. It contains the registers, the ALU and the control unit. | architecture
Registers | Registers are small, fast storage locations inside the processor. They hold the data and instructions being used right now. | architecture
Arithmetic and logic unit (ALU) | The ALU is the part of the processor that does calculations and makes logical decisions, such as comparing two values. | architecture
Control unit | The control unit makes sure that instructions are fetched, decoded and carried out in the correct order. | architecture
Memory | Memory stores programs and data while they are in use. It is split into locations, and each one has its own unique address. | architecture
Address bus | The address bus carries the address of the memory location that the processor wants to use. It goes one way, from the processor to memory. | architecture
Data bus | The data bus carries data between the processor and memory. It goes both ways. | architecture
Machine code | Machine code is instructions written in binary. It is the only language that the processor understands, so high-level code must be translated into it. | translators
Interpreter | An interpreter translates and runs a high-level program one line at a time. It is needed every time the program runs. | translators
Compiler | A compiler translates a whole high-level program into machine code in one go, before it runs. The machine code can then run without the compiler. | translators
@cs|Environment and security
Energy use | Computer systems use electricity. Producing that electricity can release greenhouse gases, which add to climate change. | environment
Reducing energy use | Energy use can be reduced by changing the monitor settings, changing the power-down settings and putting the computer on standby. | environment
Firewall | A firewall checks the data entering and leaving a network. It blocks anything that breaks its rules, which helps to stop unauthorised access. | firewalls
Encryption | Encryption uses a key to scramble data. Anyone who intercepts it cannot understand it without the right key. | encryption
@ddd|Analysis
End-user requirements | End-user requirements are the tasks that the people using the database want to be able to do. | requirements
Functional requirements | Functional requirements are the tasks that the database must carry out and the data that it must store. | requirements
@ddd|UK GDPR
Lawful, fair and transparent | Personal data must be processed lawfully, fairly and transparently. There must be a legal reason to use it, and people must be told how it is used. | gdpr
Declared purpose | Personal data must only be used for the declared purpose. This is the reason that people were given when it was collected. | gdpr
Limited to what is necessary | Personal data must be limited to what is necessary. Do not collect more than you need. | gdpr
Accurate | Personal data must be accurate and kept up to date. | gdpr
Not kept longer than necessary | Personal data must not be kept for longer than necessary. Delete it when it is no longer needed. | gdpr
Held securely | Personal data must be held securely, so that other people cannot see, change or lose it. | gdpr
@ddd|Design
Entity | An entity is something that data is stored about, such as Dog. It becomes a table in the database. | erd
Attribute | An attribute is one detail about an entity, such as breed. It becomes a field in the table. | erd
Entity-relationship diagram | An entity-relationship diagram shows the entities, their attributes and the relationship between them. | erd
One-to-many relationship | In a one-to-many relationship, one record in the first table links to many records in the second table. | erd
Primary key | A primary key is a field with a unique value for every record, so that each record can be identified. | erd
Foreign key | A foreign key is a field that holds the primary key of another table. It links the two tables. | erd
Data dictionary | A data dictionary is a table that describes every attribute, with details such as its key, type, size, whether it is required, and validation. | data-dictionary
Attribute types | The attribute types are text, number, date, time and Boolean. | data-dictionary
Attribute size | The attribute size is the maximum number of characters that a text attribute can hold. | data-dictionary
Presence check | A presence check makes sure that a field is not left empty. | data-dictionary
Restricted choice | Restricted choice makes sure that the value comes from a set list. | data-dictionary
Field length | A field length check makes sure that the right number of characters is entered. | data-dictionary
Range | A range check makes sure that a number is between two limits. | data-dictionary
Query design | A query design is a plan for a query. It lists the fields, tables, search criteria and sort order. | query-design
@ddd|Implementation
Referential integrity | Referential integrity means that every foreign key must match a primary key that exists in the other table. | joins
SELECT | SELECT displays chosen fields from one or more tables. | select
WHERE | WHERE chooses which records a command works on. Only the records that meet the condition are displayed, changed or deleted. | where
ORDER BY | ORDER BY sorts the results of a query. ASC sorts from smallest to largest, or A to Z. DESC does the opposite. | order-by
Equi-join | An equi-join joins two tables where the foreign key in one is equal to the primary key in the other. | joins
INSERT | INSERT adds a new record to a table. | insert
UPDATE | UPDATE changes the data in existing records. | update-delete
DELETE | DELETE removes records from a table. | update-delete
@ddd|Testing and evaluation
Testing SQL | SQL is tested by comparing the actual output of a query with the expected output. | testing
Fitness for purpose | A database is fit for purpose if it meets all of its end-user and functional requirements. | testing
Accuracy of output | The output is accurate if a query gives the correct results, with nothing missing and nothing extra. | testing
@wdd|Analysis
End-user requirements | End-user requirements are the tasks that visitors want to be able to do on the website. | requirements
Functional requirements | Functional requirements state what the website must have, such as its pages, links and media. | requirements
@wdd|Design
Website structure | The website structure shows the home page, the other pages and the links between them. | structure
Internal link | An internal link goes to another page on the same website. | structure
External link | An external link goes to a page on a different website. | structure
Wireframe | A wireframe is a sketch of a web page. It shows where the text, media and links will go. | wireframes
Low-fidelity prototype | A low-fidelity prototype is a simple version of the website, often on paper. It is made from the wireframe so that people can try the design before it is built. | wireframes
Copyright, Designs and Patents Act 1988 | The Copyright, Designs and Patents Act 1988 makes it illegal to copy or share someone else's text, graphics, video or audio without permission. | copyright
@wdd|Media files
WAV | WAV is an uncompressed sound format. The quality is high but the files are large. | file-formats
MP3 | MP3 is a compressed sound format. The files are smaller but some quality is lost. | file-formats
JPEG | JPEG is a compressed image format that can show millions of colours, so it suits photos. It loses some quality and does not allow transparency. | file-formats
GIF | GIF is a compressed image format with up to 256 colours. It allows animation and transparency. | file-formats
PNG | PNG is an image format that is compressed without losing quality. It can show millions of colours. It allows transparency but not animation. | file-formats
Resolution | Resolution is the number of pixels in an image. A higher resolution gives better quality but a larger file. | file-size
Colour depth | Colour depth is the number of bits used to store the colour of each pixel. A higher colour depth gives more colours but a larger file. | file-size
Sampling rate | Sampling rate is the number of times that a sound is measured each second. A higher sampling rate gives better quality but a larger file. | file-size
Compression | Compression makes a file smaller, so that it takes up less storage and loads faster. | file-size
@wdd|HTML
html, head, title and body | Every web page needs the html, head, title and body tags. The title shows on the browser tab. The body holds everything that visitors see on the page. | first-page
Heading and paragraph | The h1 to h6 tags make headings. The p tag makes a paragraph. | text
div | The div tag groups part of a page together so that it can be styled. | divs
Anchor and hyperlink | The a tag, called an anchor, makes a hyperlink. Its href says where the link goes. | links
Relative addressing | A relative address is a path to a file within the same website, such as trails.html. | links
Absolute addressing | An absolute address is the full address of a page or file, such as https://www.example.com. | links
img | The img tag displays an image. Its src says which file to use. | media
audio and video | The audio tag plays sound on a page. The video tag plays video. | audio-video
ol, ul and li | The ol tag makes an ordered list and the ul tag makes an unordered list. Each item goes in an li tag. | lists
@wdd|CSS and JavaScript
CSS | CSS is the language that controls how a web page looks. | css-intro
Selector | A selector says which HTML elements a CSS rule will style. | css-intro
Text properties | The CSS text properties are font-family, font-size, color and text-align. | css-properties
background-color | The background-color property sets the colour behind an element. | css-properties
Class | A class can style any number of elements. Its selector starts with a full stop. | css-selectors
ID | An ID styles one element on a page. Its selector starts with a hash. | css-selectors
Internal stylesheet | An internal stylesheet is CSS written in a style tag inside the head of a page. It only styles that page. | css-external
External stylesheet | An external stylesheet is CSS saved in its own file. One file can style every page that links to it. | css-external
onmouseover | onmouseover runs JavaScript when the pointer moves on to an element. | mouse-events
onmouseout | onmouseout runs JavaScript when the pointer moves off an element. | mouse-events
@wdd|Testing and evaluation
Testing a website | A website is tested by checking that the pages match the design, the links work, the media displays and the pages are consistent. | testing
Fitness for purpose | A website is fit for purpose if it meets all of its end-user and functional requirements. | evaluation
`.trim().split('\n').forEach(l => { if (l[0] === '@') { const [t, h] = l.slice(1).split('|'); out.push({t, h, a: []}); } else { const [n, d, w] = l.split(' | '), g = out.at(-1); g.a.push({n, d, l: `${g.t}-${w}`}); } }); return out; })();

document.head.append(el(`<style>
.ck-bar{display:grid;gap:14px;margin-bottom:18px}.ck-bar p{margin:0}.ck-m{display:flex;height:12px;border-radius:12px;overflow:hidden;background:var(--panel)}.ck-m i{display:block;transition:width .3s}
.ck h2{margin:0;font-size:inherit;border-top:1px solid var(--line)}.ck h2:first-child{border:0}.ck-h{display:grid;grid-template-columns:20px minmax(0,1fr) auto;gap:2px 12px;align-items:center;width:100%;min-height:60px;padding:10px 4px;border:0;background:none;color:inherit;font:inherit;font-weight:600;font-size:19px;line-height:1.3;text-align:left;cursor:pointer}.ck-h:hover{color:var(--link)}.ck-h small{font-weight:400;font-size:15px;color:var(--soft)}.ck-h .ic{width:20px;height:20px;transition:transform .16s}.ck-h[aria-expanded=true] .ic{transform:rotate(90deg)}.ck-all{margin:0 0 6px;border:0;background:none;padding:0 4px;min-height:44px;font:inherit;color:var(--link);text-decoration:underline;cursor:pointer}.ck ul{list-style:none;padding:0;margin:0;max-width:none}.ck li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 24px;align-items:center;padding:16px 4px;border-top:1px solid var(--line);margin:0;max-width:none}.ck li:first-child{border:0}.ck li>div:first-child>b{display:block;font-size:18px}.ck li p{margin:2px 0 0}.ck li a{display:inline-flex;align-items:center;min-height:44px}
.ck-r{display:flex;gap:6px}.ck-r button{min-height:44px;padding:0 14px;border-radius:14px;border:2px solid var(--line);background:none;color:inherit;font:inherit;font-size:15px;cursor:pointer}.ck-r button[aria-pressed=true]{color:#fff;font-weight:500}.ck-r .r1[aria-pressed=true]{background:#b23a3a;border-color:#b23a3a}.ck-r .r2[aria-pressed=true]{background:#a35a12;border-color:#a35a12}.ck-r .r3[aria-pressed=true]{background:#23794a;border-color:#23794a}
.ck-ex{grid-column:1/-1;display:none;gap:14px;background:var(--panel);border-radius:18px;padding:18px 20px;min-width:0}.ck li.eg .ck-ex{display:grid}.ck-ex p{margin:0!important}.ck-ex pre{margin:6px 0 0;padding:14px 16px;border-radius:12px;background:#141a45;color:#eef0ff;overflow-x:auto;font-size:15px}.ck-ex pre code{padding:0;margin:0;background:none;color:inherit;font-size:inherit}.ck-code{min-width:0}.ck-code small{font-weight:500;font-size:15px}.ck-ex table{margin:0}
.ck .egb{border:0;background:none;padding:0;margin-right:22px;min-height:44px;font:inherit;color:var(--link);text-decoration:underline;cursor:pointer}@media(min-width:900px){.ck-ex:has(.ck-code+.ck-code){grid-template-columns:repeat(2,minmax(0,1fr))}.ck-ex:has(.ck-code+.ck-code)>:not(.ck-code){grid-column:1/-1}}
.ck.hide li:not(.open) .def,.ck.hide li:not(.open) .egb,.ck.hide li:not(.open) .ck-ex{display:none}.ck .peek{display:none}.ck.hide .peek{display:inline-flex;align-items:center;min-height:44px;border:0;background:none;padding:0;margin-right:22px;font:inherit;color:var(--link);text-decoration:underline;cursor:pointer}
@media(max-width:560px){.ck-h{grid-template-columns:20px minmax(0,1fr);font-size:18px}.ck-h small{grid-column:2}}@media(max-width:760px){.ck li{grid-template-columns:minmax(0,1fr)}.ck-r button{flex:1;padding:0 6px}}
</style>`));
// The "Take a note" box near the end of each lesson. It uses the definitions above, so there is one place to edit them.
document.head.append(el(`<style>
.jot{position:relative;border-radius:22px;padding:41px 28px 20px 64px;margin:28px 0;background:repeating-linear-gradient(transparent 0 35px,light-dark(#dfe3f7,#2b3268) 35px 36px),light-dark(#fffdf4,#191e46);border:1px solid var(--line)}.jot::before{content:"";position:absolute;inset:0 auto 0 44px;width:2px;background:light-dark(#efb0a4,#8a4a52)}
.jot h2{margin:0;font-size:26px;line-height:36px}.jot p{margin:0 0 36px;line-height:36px;max-width:none}.jot dl{margin:0}.jot dt{font-weight:600;line-height:36px;font-size:18px}.jot dd{margin:0;line-height:36px}.jot label{margin-top:28px;display:flex;gap:12px;align-items:center;min-height:44px;font-weight:500;cursor:pointer}.jot input{width:24px;height:24px;flex:none;accent-color:var(--blue)}
@media(max-width:560px){.jot{padding:41px 16px 18px 40px}.jot::before{left:26px}}
</style>`));
function takeNote(id) {
  const t = CHECKLIST.flatMap(g => g.a).filter(x => x.l === id); if (!t.length) return null;
  const box = el(`<section class="jot"><h2>Take a note</h2><p>Copy ${t.length > 1 ? 'these definitions' : 'this definition'} into your jotter. You need to know ${t.length > 1 ? 'them' : 'it'} for the exam.</p><dl>${t.map(x => `<dt>${esc(x.n)}</dt><dd>${esc(x.d)}</dd>`).join('')}</dl><label><input type="checkbox"> I have written this down</label></section>`), c = box.querySelector('input');
  c.checked = !!store.get('jotter', {})[id]; c.onchange = () => { const j = store.get('jotter', {}); if (c.checked) j[id] = 1; else delete j[id]; store.set('jotter', j); };
  return box;
}
function checklist() {
  const S = {area: 'all', only: false, hide: false, marks: {}, open: {}, ...store.get('check', {})}, save = () => store.set('check', S), key = (g, x) => `${g.t}:${x.n}:${g.h}`;
  main.innerHTML = banner({i: 'exam', h: 'Course checklist', p: 'Every term in the course, with a definition to learn and an example.', back: ['papers', 'Exam and past papers']});
  const w = el('<div class="wrap"></div>'); main.append(w);
  const names = {all: 'All', sdd: 'Software', cs: 'Systems', ddd: 'Databases', wdd: 'Web'};
  const bar = el(`<div class="card ck-bar"><p>Mark how well you know each one. Everyone does Software and Systems. You also do Databases <b>or</b> Web.</p><div class="row" role="group" aria-label="Show">${Object.entries(names).map(([k, n]) => `<button class="chip" type="button" data-a="${k}">${n}</button>`).join('')}</div><div class="row"><button class="chip" type="button" data-s="hide">Hide definitions</button><button class="chip" type="button" data-s="only">Only what I need to learn</button></div><div class="ck-m" aria-hidden="true"><i style="background:#23794a"></i><i style="background:#e07b39"></i><i style="background:#c94b4b"></i></div><p role="status"></p></div>`), list = el('<div class="card ck"></div>'); w.append(bar, list);
  const shown = () => CHECKLIST.filter(g => S.area === 'all' || g.t === S.area);
  const id = g => `${g.t}:${g.h}`, known = g => `${g.a.filter(x => S.marks[key(g, x)] === 3).length} of ${g.a.length} known`;
  const openAll = on => { for (const g of shown()) if (on) S.open[id(g)] = 1; else delete S.open[id(g)]; };
  function count() { const all = shown().flatMap(g => g.a.map(x => S.marks[key(g, x)] || 0)), n = v => all.filter(x => x === v).length; [3, 2, 1].forEach((v, i) => bar.querySelectorAll('.ck-m i')[i].style.width = `${n(v) / all.length * 100}%`); bar.querySelector('[role=status]').innerHTML = `You know <b>${n(3)}</b> of ${all.length} terms.`; }
  function draw() {
    bar.querySelectorAll('[data-a]').forEach(b => { const on = b.dataset.a === S.area; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    bar.querySelectorAll('[data-s]').forEach(b => { const on = S[b.dataset.s]; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    list.classList.toggle('hide', S.hide); list.replaceChildren(); let last = ''; const all = () => shown().every(g => S.open[id(g)]), ab = el('<button class="ck-all" type="button"></button>'), label = () => ab.textContent = `${all() ? 'Close' : 'Open'} all sections`; label(); list.append(ab); ab.onclick = () => { openAll(!all()); save(); draw(); list.querySelector('.ck-all').focus(); };
    for (const g of shown()) { const a = g.a.filter(x => !S.only || S.marks[key(g, x)] !== 3); if (!a.length) continue;
      const nm = `${S.area === 'all' ? names[g.t] + ': ' + (/^[A-Z][a-z]/.test(g.h) ? g.h[0].toLowerCase() + g.h.slice(1) : g.h) : g.h}`, h = el(`<h2><button class="ck-h" type="button" aria-expanded="${!!S.open[id(g)]}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg><span>${nm}</span><small>${known(g)}</small></button></h2>`), hb = h.firstChild, u = el('<ul></ul>'); last = g.t; u.hidden = !S.open[id(g)]; list.append(h, u);
      hb.onclick = () => { const on = u.hidden; u.hidden = !on; hb.setAttribute('aria-expanded', on); if (on) S.open[id(g)] = 1; else delete S.open[id(g)]; save(); label(); };
      for (const x of a) { const k = key(g, x), ex = typeof EXAMPLES === 'undefined' ? '' : EXAMPLES[`${g.t}|${x.n}|${g.h}`] || EXAMPLES[`${g.t}|${x.n}`], li = el(`<li><div><b>${esc(x.n)}</b><p class="def">${esc(x.d)}</p><button class="peek" type="button" aria-expanded="false">Show definition</button>${ex ? '<button class="egb" type="button" aria-expanded="false">Show example</button>' : ''}<a href="#${x.l}" aria-label="Open the lesson: ${esc(x.n)}">Open the lesson</a></div><div class="ck-r" role="group" aria-label="${esc(x.n)}"><button class="r1" type="button">Not yet</button><button class="r2" type="button">Nearly</button><button class="r3" type="button">Know it</button></div>${ex ? `<div class="ck-ex">${exampleHTML(ex)}</div>` : ''}</li>`), B = [...li.querySelectorAll('.ck-r button')], mark = () => B.forEach((b, i) => b.setAttribute('aria-pressed', S.marks[k] === i + 1)); mark();
        B.forEach((b, i) => b.onclick = () => { if (S.marks[k] === i + 1) delete S.marks[k]; else S.marks[k] = i + 1; save(); mark(); count(); hb.lastChild.textContent = known(g); }); const eb = li.querySelector('.egb'); if (eb) eb.onclick = () => { const on = li.classList.toggle('eg'); eb.textContent = on ? 'Hide example' : 'Show example'; eb.setAttribute('aria-expanded', on); }; const pk = li.querySelector('.peek'); pk.onclick = () => { const on = li.classList.toggle('open'); pk.textContent = on ? 'Hide definition' : 'Show definition'; pk.setAttribute('aria-expanded', on); }; u.append(li); } }
    if (!last) list.append(el('<p>You know every term here. Pick another area, or try the <a href="#practice-paper">practice paper</a>.</p>')); count();
  }
  bar.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { S.area = b.dataset.a; if (S.area !== 'all') openAll(true); save(); draw(); }); bar.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { if (S[b.dataset.s] = !S[b.dataset.s]) openAll(true); save(); draw(); }); draw();
}
