// Course checklist: every term in the National 5 course, a definition to learn and the lesson that teaches it.
// Group lines start with @topic|heading. Term lines are  term | definition | lesson.
// The term names are the ones the course uses. The definitions are written for SandsCode.
const CHECKLIST = (() => { const out = []; `
@sdd|Development process
Iterative | Earlier stages can be repeated. If you find a problem later on, you go back, fix it and carry on. | process
Analysis | Work out the purpose and the functional requirements. | process
Design | Plan the solution before writing any code. | process
Implementation | Turn the design into working code. | process
Testing | Run the program with chosen data to find errors. | process
Documentation | Write the guides that explain how to use the program and how it works. | process
Evaluation | Judge how good the finished program is. | process
@sdd|Analysis
Purpose | A short description of what the program is for. | requirements
Functional requirements | What the program must do, listed as inputs, processes and outputs. | requirements
Inputs | The data that goes into the program. | requirements
Processes | What the program does with the data. | requirements
Outputs | The results that the program displays. | requirements
@sdd|Design
Structure diagram | A tree of boxes that breaks a problem into smaller steps. | structure-diagrams
Flowchart | Shapes joined by arrows that show the order of the steps. | flowcharts
Pseudocode | The steps of the program written in plain, code-like English. | pseudocode
Wireframe | A sketch of the screen that shows where the inputs and outputs go. | wireframes
@sdd|Data types and structures
Character | One letter, digit or symbol. | data-types
String | A list of characters. | data-types
Integer | A positive or negative whole number. | data-types
Real | A number with a decimal point. | data-types
Boolean | A value that can only be true or false. | data-types
1-D array | One variable that stores a list of values of the same data type. Each value has an index. | arrays
@sdd|Computational constructs
Assignment | Giving a variable a value. | variables
Arithmetic operations | Add, subtract, multiply, divide and raise to a power. | arithmetic
Concatenation | Joining strings together. | concatenation
Selection | Choosing which code to run, depending on a condition. | selection
Simple condition | A condition with only one comparison, such as age > 12. | selection
Complex condition | Two or more simple conditions joined by a logical operator. | logical-operators
Logical operators | AND, OR and NOT. AND needs both sides to be true. OR needs at least one. NOT swaps true and false. | logical-operators
Fixed loop | Repeats code a set number of times. | fixed-loops
Conditional loop | Repeats code while a condition is true, or until it becomes true. The number of repeats is not known at the start. | conditional-loops
Predefined function | Code that is already written and built into the language, ready for you to use. | functions
Random | A predefined function that gives a random number between two limits. | functions
Round | A predefined function that rounds a real number to a chosen number of decimal places. | functions
Length | A predefined function that counts the characters in a string, or the values in an array. | functions
@sdd|Standard algorithms
Input validation | Keeps asking the user until the input is acceptable. | input-validation
Running total within a loop | Starts a total at 0, then adds a value to it each time the loop repeats. | running-total
Traversing a 1-D array | Uses a loop to visit every value in an array, from first to last. | traversing
@sdd|Testing
Test table | A table of test data with the expected result and the actual result. | test-data
Normal test data | Sensible data inside the limits. It should be accepted. | test-data
Extreme test data | The lowest and highest values that are allowed. It should be accepted. | test-data
Exceptional test data | Data that is not allowed. It should be rejected. | test-data
Syntax error | A mistake in the rules of the language, so the program will not run. | errors
Execution error | A mistake that makes the program crash while it is running. | errors
Logic error | The program runs but gives the wrong result. | errors
@sdd|Evaluation
Fitness for purpose | The program meets all of its functional requirements. | evaluation
Efficient use of coding constructs | The code uses loops, arrays and suitable selection to avoid repeated or wasted code. | evaluation
Robustness | The program copes with unexpected input without crashing. | evaluation
Readability | Another programmer can easily understand the code. | evaluation
Internal commentary | Comments in the code that explain what it does. | comments
Meaningful identifiers | Variable names that describe what they store. | evaluation
Indentation | Spaces at the start of a line that show which code is inside a loop or an if. | indentation
White space | Blank lines that separate the parts of a program. | evaluation
@cs|Data representation
Binary | A number system that uses only 0 and 1. | binary-to-denary
Denary | The everyday number system, which uses the digits 0 to 9. | binary-to-denary
Floating-point representation | Stores a real number as a mantissa and an exponent. | floating-point
Mantissa | The part of a floating-point number that holds its digits. | floating-point
Exponent | The part of a floating-point number that says how far the point moves. | floating-point
Extended ASCII | Gives each character its own 8-bit code, so there are 256 codes. | ascii
Bit-mapped graphics | Stores a picture as a grid of pixels, with a binary code for the colour of each pixel. | bitmaps
Vector graphics | Stores a picture as a list of objects and their attributes. | vectors
Vector attributes | The details stored about an object, such as its co-ordinates, fill colour and line colour. | vectors
@cs|Computer structure
Processor | The part of the computer that carries out instructions. | architecture
Registers | Small, fast storage places inside the processor. They hold the data and instructions in use right now. | architecture
Arithmetic and logic unit (ALU) | Does the calculations and the comparisons. | architecture
Control unit | Makes sure instructions are fetched, decoded and carried out in the right order. | architecture
Memory | Stores programs and data while they are in use. Each location has its own unique address. | architecture
Address bus | Carries the address of the memory location that the processor wants to use. | architecture
Data bus | Carries data between the processor and memory, in both directions. | architecture
Machine code | Instructions in binary, which the processor can run. | translators
Interpreter | Translates and runs a program one line at a time. | translators
Compiler | Translates the whole program into machine code before it runs. | translators
@cs|Environment and security
Energy use | Computers use electricity. Making that electricity can release greenhouse gases. | environment
Reducing energy use | Lower the screen brightness, change the power-down settings, or put the computer on standby. | environment
Firewall | Checks the data going in and out of a network and blocks anything that breaks its rules. | firewalls
Encryption | Scrambles data so that only someone with the right key can read it. | encryption
@ddd|Analysis
End-user requirements | What the people who will use the database want to be able to do. | requirements
Functional requirements | The tasks the database must carry out and the data it must store. | requirements
@ddd|UK GDPR
Lawful, fair and transparent | There must be a legal reason to use personal data, and people must be told how it is used. | gdpr
Declared purpose | Data can only be used for the reason that people were given. | gdpr
Limited to what is necessary | Only collect the data that is needed. | gdpr
Accurate | Data must be correct and kept up to date. | gdpr
Not kept longer than necessary | Delete data when it is no longer needed. | gdpr
Held securely | Protect data so that other people cannot see, change or lose it. | gdpr
@ddd|Design
Entity | Something you store data about, such as Dog. It becomes a table. | erd
Attribute | One detail about an entity, such as breed. It becomes a field. | erd
Entity-relationship diagram | A drawing of the entities, their attributes and the relationship between them. | erd
One-to-many relationship | One record in the first table links to many records in the second. | erd
Primary key | A field with a different value for every record, so that each one can be identified. | erd
Foreign key | A field that holds the primary key of another table, to link the two tables. | erd
Data dictionary | A table that lists every attribute with its type, size, keys and validation. | data-dictionary
Attribute types | Text, number, date, time and Boolean. | data-dictionary
Attribute size | The maximum number of characters that a text attribute can hold. | data-dictionary
Presence check | Makes sure that a field is not left empty. | data-dictionary
Restricted choice | Only allows values from a set list. | data-dictionary
Field length | Checks the number of characters that are entered. | data-dictionary
Range | Checks that a number is between two limits. | data-dictionary
Query design | A plan with the fields, tables, search criteria and sort order. | query-design
@ddd|Implementation
Referential integrity | Every foreign key must match a primary key that exists in the other table. | joins
SELECT | Displays chosen fields from a table. | select
WHERE | Only keeps the records that meet a condition. | where
ORDER BY | Sorts the results by one or two fields. ASC goes up and DESC goes down. | order-by
Equi-join | Joins two tables where the foreign key equals the primary key. | joins
INSERT | Adds a new record. | insert
UPDATE | Changes the data in existing records. | update-delete
DELETE | Removes records from a table. | update-delete
@ddd|Testing and evaluation
Testing SQL | Compare the actual output of a query with the output that you expected. | testing
Fitness for purpose | The database meets all of its end-user and functional requirements. | testing
Accuracy of output | The query gives the correct results, with nothing missing and nothing extra. | testing
@wdd|Analysis
End-user requirements | What the visitors want to be able to do on the website. | requirements
Functional requirements | What the website must have, such as its pages, links and media. | requirements
@wdd|Design
Website structure | A diagram of the home page, the other pages and the links between them. | structure
Internal link | Goes to another page on the same website. | structure
External link | Goes to a page on a different website. | structure
Wireframe | A sketch of a page that shows where the text, media and links go. | wireframes
Low-fidelity prototype | A simple version made from the wireframe, often on paper, so people can try it before it is built. | wireframes
Copyright, Designs and Patents Act 1988 | Makes it illegal to copy or share someone's text, graphics, video or audio without permission. | copyright
@wdd|Media files
WAV | Uncompressed sound. High quality, but a large file. | file-formats
MP3 | Compressed sound. A smaller file, but some quality is lost. | file-formats
JPEG | Compressed images with millions of colours. Good for photos. No transparency. | file-formats
GIF | Up to 256 colours. Allows simple animation and transparency. | file-formats
PNG | Compressed without losing quality. Allows transparency, but not animation. | file-formats
Resolution | The number of pixels. More pixels give better quality and a larger file. | file-size
Colour depth | The number of bits used for the colour of each pixel. More bits give more colours and a larger file. | file-size
Sampling rate | The number of times a sound is measured each second. More samples give better quality and a larger file. | file-size
Compression | Makes a file smaller, so that it takes up less storage and loads faster. | file-size
@wdd|HTML
html, head, title and body | The tags that every page needs. The body holds what visitors see. | first-page
Heading and paragraph | h1 to h6 make headings. p makes a paragraph. | text
div | Groups part of a page so that you can style it. | divs
Anchor and hyperlink | The a tag makes a link. Its href says where the link goes. | links
Relative addressing | A file name or path within the same website, such as trails.html. | links
Absolute addressing | A full web address, such as https://www.example.com. | links
img | Displays an image. | media
audio and video | Play sound and film on the page. | audio-video
ol, ul and li | An ordered list, an unordered list and a list item. | lists
@wdd|CSS and JavaScript
CSS | Controls how a page looks. | css-intro
Selector | Says which elements a CSS rule will style. | css-intro
Text properties | font-family, font-size, color and text-align. | css-properties
background-color | Sets the colour behind an element. | css-properties
Class | Styles any number of elements. Its selector starts with a full stop. | css-selectors
ID | Styles one element on a page. Its selector starts with a hash. | css-selectors
Internal stylesheet | CSS written inside a style tag in the head of one page. | css-external
External stylesheet | CSS in its own file. One file can style every page. | css-external
onmouseover | Runs JavaScript when the pointer moves on to an element. | mouse-events
onmouseout | Runs JavaScript when the pointer moves off an element. | mouse-events
@wdd|Testing and evaluation
Testing a website | Check that the pages match the design, the links work, the media display and the pages are consistent. | testing
Fitness for purpose | The website meets all of its end-user and functional requirements. | evaluation
`.trim().split('\n').forEach(l => { if (l[0] === '@') { const [t, h] = l.slice(1).split('|'); out.push({t, h, a: []}); } else { const [n, d, w] = l.split(' | '), g = out.at(-1); g.a.push({n, d, l: `${g.t}-${w}`}); } }); return out; })();

document.head.append(el(`<style>
.ck-bar{display:grid;gap:14px;margin-bottom:18px}.ck-bar p{margin:0}.ck-m{display:flex;height:12px;border-radius:12px;overflow:hidden;background:var(--panel)}.ck-m i{display:block;transition:width .3s}
.ck h2{margin:30px 0 10px}.ck ul{list-style:none;padding:0;margin:0;max-width:none}.ck li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 24px;align-items:center;padding:16px 4px;border-top:1px solid var(--line);margin:0;max-width:none}.ck li:first-child{border:0}.ck li>div:first-child b{font-size:18px}.ck li p{margin:2px 0 0}.ck li a{display:inline-flex;align-items:center;min-height:44px}
.ck-r{display:flex;gap:6px}.ck-r button{min-height:44px;padding:0 14px;border-radius:14px;border:2px solid var(--line);background:none;color:inherit;font:inherit;font-size:15px;cursor:pointer}.ck-r button[aria-pressed=true]{color:#fff;font-weight:500}.ck-r .r1[aria-pressed=true]{background:#b23a3a;border-color:#b23a3a}.ck-r .r2[aria-pressed=true]{background:#a35a12;border-color:#a35a12}.ck-r .r3[aria-pressed=true]{background:#23794a;border-color:#23794a}
.ck-ex{grid-column:1/-1;display:none;gap:14px;background:var(--panel);border-radius:18px;padding:18px 20px;min-width:0}.ck li.eg .ck-ex{display:grid}.ck-ex p{margin:0!important}.ck-ex pre{margin:6px 0 0;padding:14px 16px;border-radius:12px;background:#141a45;color:#eef0ff;overflow-x:auto;font-size:15px}.ck-ex pre code{padding:0;margin:0;background:none;color:inherit;font-size:inherit}.ck-code{min-width:0}.ck-code small{font-weight:500;font-size:15px}.ck-ex table{margin:0}
.ck .egb{border:0;background:none;padding:0;margin-right:22px;min-height:44px;font:inherit;color:var(--link);text-decoration:underline;cursor:pointer}@media(min-width:900px){.ck-ex:has(.ck-code+.ck-code){grid-template-columns:repeat(2,minmax(0,1fr))}.ck-ex:has(.ck-code+.ck-code)>:not(.ck-code){grid-column:1/-1}}
.ck.hide li:not(.open) .def,.ck.hide li:not(.open) .egb,.ck.hide li:not(.open) .ck-ex{display:none}.ck .peek{display:none}.ck.hide .peek{display:inline-flex;align-items:center;min-height:44px;border:0;background:none;padding:0 16px 0 0;font:inherit;color:var(--link);text-decoration:underline;cursor:pointer}.ck.hide li.open .peek{display:none}
@media(max-width:760px){.ck li{grid-template-columns:minmax(0,1fr)}.ck-r button{flex:1;padding:0 6px}}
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
  const S = {area: 'all', only: false, hide: false, marks: {}, ...store.get('check', {})}, save = () => store.set('check', S), key = (g, x) => `${g.t}:${x.n}:${g.h}`;
  main.innerHTML = banner({i: 'exam', h: 'Course checklist', p: 'Every term in the course, with a definition to learn and an example.', back: ['papers', 'Exam and past papers']});
  const w = el('<div class="wrap"></div>'); main.append(w);
  const names = {all: 'All', sdd: 'Software', cs: 'Systems', ddd: 'Databases', wdd: 'Web'};
  const bar = el(`<div class="card ck-bar"><p>Mark how well you know each one. Everyone does Software and Systems. You also do Databases <b>or</b> Web.</p><div class="row" role="group" aria-label="Show">${Object.entries(names).map(([k, n]) => `<button class="chip" type="button" data-a="${k}">${n}</button>`).join('')}</div><div class="row"><button class="chip" type="button" data-s="hide">Hide definitions</button><button class="chip" type="button" data-s="only">Only what I need to learn</button></div><div class="ck-m" aria-hidden="true"><i style="background:#23794a"></i><i style="background:#e07b39"></i><i style="background:#c94b4b"></i></div><p role="status"></p></div>`), list = el('<div class="card ck"></div>'); w.append(bar, list);
  const shown = () => CHECKLIST.filter(g => S.area === 'all' || g.t === S.area);
  function count() { const all = shown().flatMap(g => g.a.map(x => S.marks[key(g, x)] || 0)), n = v => all.filter(x => x === v).length; [3, 2, 1].forEach((v, i) => bar.querySelectorAll('.ck-m i')[i].style.width = `${n(v) / all.length * 100}%`); bar.querySelector('[role=status]').innerHTML = `You know <b>${n(3)}</b> of ${all.length} terms.`; }
  function draw() {
    bar.querySelectorAll('[data-a]').forEach(b => { const on = b.dataset.a === S.area; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    bar.querySelectorAll('[data-s]').forEach(b => { const on = S[b.dataset.s]; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    list.classList.toggle('hide', S.hide); list.replaceChildren(); let last = '';
    for (const g of shown()) { const a = g.a.filter(x => !S.only || S.marks[key(g, x)] !== 3); if (!a.length) continue;
      list.append(el(`<h2${last ? '' : ' style="margin-top:0"'}>${S.area === 'all' ? names[g.t] + ': ' + (/^[A-Z][a-z]/.test(g.h) ? g.h[0].toLowerCase() + g.h.slice(1) : g.h) : g.h}</h2>`)); last = g.t; const u = el('<ul></ul>'); list.append(u);
      for (const x of a) { const k = key(g, x), ex = typeof EXAMPLES === 'undefined' ? '' : EXAMPLES[`${g.t}|${x.n}|${g.h}`] || EXAMPLES[`${g.t}|${x.n}`], li = el(`<li><div><b>${esc(x.n)}</b><p class="def">${esc(x.d)}</p><button class="peek" type="button">Show definition</button>${ex ? '<button class="egb" type="button" aria-expanded="false">Show example</button>' : ''}<a href="#${x.l}">Open the lesson</a></div><div class="ck-r" role="group" aria-label="${esc(x.n)}"><button class="r1" type="button">Not yet</button><button class="r2" type="button">Nearly</button><button class="r3" type="button">Know it</button></div>${ex ? `<div class="ck-ex">${exampleHTML(ex)}</div>` : ''}</li>`), B = [...li.querySelectorAll('.ck-r button')], mark = () => B.forEach((b, i) => b.setAttribute('aria-pressed', S.marks[k] === i + 1)); mark();
        B.forEach((b, i) => b.onclick = () => { if (S.marks[k] === i + 1) delete S.marks[k]; else S.marks[k] = i + 1; save(); mark(); count(); }); const eb = li.querySelector('.egb'); if (eb) eb.onclick = () => { const on = li.classList.toggle('eg'); eb.textContent = on ? 'Hide example' : 'Show example'; eb.setAttribute('aria-expanded', on); }; li.querySelector('.peek').onclick = () => li.classList.add('open'); u.append(li); } }
    if (!last) list.append(el('<p>You know every term here. Pick another area, or try the <a href="#practice-paper">practice paper</a>.</p>')); count();
  }
  bar.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { S.area = b.dataset.a; save(); draw(); }); bar.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { S[b.dataset.s] = !S[b.dataset.s]; save(); draw(); }); draw();
}
