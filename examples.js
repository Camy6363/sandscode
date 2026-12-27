// Examples for the course checklist. Each block starts with  == topic|term  (add |heading if a term appears twice).
// Plain lines are text. A line of --py, --sql, --web, --css, --js or --pseudo starts code, and --text goes back to text.
// Table rows start and end with a bar. The first row is the heading.
const EXAMPLES = {}; String.raw`
== sdd|Iterative
A tester finds that a ferry booking program lets someone buy 0 tickets. The team goes back to implementation, fixes the code and tests it again.
== sdd|Analysis
"The program is for a bike hire shop. It must ask for the number of hours and display the cost."
== sdd|Design
Drawing a flowchart of the bike hire program and a wireframe of its screen.
== sdd|Implementation
Writing the bike hire program in Python from the flowchart.
== sdd|Testing
Running the bike hire program with 3 hours, then 24 hours, then -1 hours, and checking each result.
== sdd|Documentation
A guide that tells shop staff how to use the bike hire program.
== sdd|Evaluation|Development process
Checking that the bike hire program meets every requirement, and that its code is efficient, robust and easy to read.
== sdd|Purpose
"The purpose of the program is to work out the cost of hiring a bike."
== sdd|Functional requirements
| Inputs | Processes | Outputs |
| Number of hours | Multiply the hours by £6 | The total cost |
== sdd|Inputs
The user enters the number of hours.
== sdd|Processes
Calculate the cost by multiplying the hours by £6.
== sdd|Outputs
Display the total cost.
== sdd|Structure diagram
The top box says "Bike hire". Under it are three boxes, read from left to right: "Get hours", "Calculate cost" and "Display cost".
== sdd|Flowchart
A diamond holds a decision, such as "Is hours > 8?" One arrow leaves it for Yes and another for No.
== sdd|Pseudocode
--pseudo
1. Get hours from user
2. Set cost to hours * 6
3. Display cost
== sdd|Wireframe
A box labelled "Number of hours", a button that says "Work out cost" and a space for the total.
== sdd|Character
--py
grade = "B"
== sdd|String
--py
island = "Isle of Skye"
== sdd|Integer
--py
passengers = 48
== sdd|Real
--py
temperature = 11.5
== sdd|Boolean
--py
cancelled = False
== sdd|1-D array
--py
islands = ["Mull", "Iona", "Skye"]
print(islands[0])
--text
This displays Mull, because the first index is 0.
== sdd|Assignment
--pseudo
SET fare TO 4.50
--py
fare = 4.50
== sdd|Arithmetic operations
--py
total = 6 * 3
share = total / 4
area = side ** 2
== sdd|Concatenation
--pseudo
SET message TO "Ferry to " & island
--py
message = "Ferry to " + island
== sdd|Selection
--pseudo
IF wind > 50 THEN
    SEND "Ferry cancelled" TO DISPLAY
ELSE
    SEND "Ferry on time" TO DISPLAY
END IF
--py
if wind > 50:
    print("Ferry cancelled")
else:
    print("Ferry on time")
== sdd|Simple condition
--py
if age < 16:
== sdd|Complex condition
--py
if age >= 5 and age <= 15:
--text
This is true for ages 5 to 15.
== sdd|Logical operators
--py
if day == "Saturday" or day == "Sunday":
    print("Weekend timetable")
if not cancelled:
    print("Please board now")
== sdd|Fixed loop
--pseudo
REPEAT 4 TIMES
    SEND "Row!" TO DISPLAY
END REPEAT
--py
for i in range(4):
    print("Row!")
== sdd|Conditional loop
--pseudo
REPEAT
    RECEIVE answer FROM KEYBOARD
UNTIL answer = "stop"
--py
answer = input("Command: ")
while answer != "stop":
    answer = input("Command: ")
--text
Python only has while, so its condition is the opposite: keep going while the answer is not "stop".
== sdd|Predefined function
--py
letters = len("Oban")
--text
You did not write the code that counts the letters. It is already built in.
== sdd|Random
--py
import random
dice = random.randint(1, 6)
== sdd|Round
--py
price = round(4.6789, 2)
--text
price is now 4.68.
== sdd|Length
--py
length = len("Aberdeen")
--text
length is now 8.
== sdd|Input validation
--pseudo
RECEIVE seats FROM KEYBOARD
WHILE seats < 1 OR seats > 9 DO
    SEND "Enter 1 to 9" TO DISPLAY
    RECEIVE seats FROM KEYBOARD
END WHILE
--py
seats = int(input("Seats: "))
while seats < 1 or seats > 9:
    print("Enter 1 to 9")
    seats = int(input("Seats: "))
== sdd|Running total within a loop
--pseudo
SET total TO 0
REPEAT 5 TIMES
    RECEIVE miles FROM KEYBOARD
    SET total TO total + miles
END REPEAT
--py
total = 0
for day in range(5):
    miles = float(input("Miles: "))
    total = total + miles
== sdd|Traversing a 1-D array
--py
islands = ["Mull", "Iona", "Skye"]
for i in range(len(islands)):
    print(islands[i])
== sdd|Test table
Seats must be from 1 to 9.
| Type | Input | Expected | Actual |
| Normal | 4 | Accepted | Accepted |
| Extreme | 9 | Accepted | Rejected |
The last row shows an error to fix.
== sdd|Normal test data
Seats must be from 1 to 9. Normal test data could be 3 or 6.
== sdd|Extreme test data
Seats must be from 1 to 9. The extreme test data is 1 and 9.
== sdd|Exceptional test data
Seats must be from 1 to 9. Exceptional test data could be 0, 25 or "two".
== sdd|Syntax error
--py
print("Next stop: Perth"
--text
The closing bracket is missing.
== sdd|Execution error
--py
people = 0
share = 20 / people
--text
The program starts, then crashes because it cannot divide by zero.
== sdd|Logic error
--py
average = a + b / 2
--text
This runs, but it only halves b. It should be (a + b) / 2.
== sdd|Fitness for purpose
"The program is fit for purpose because it asks for the hours and displays the cost, as the requirements said."
== sdd|Efficient use of coding constructs
"The code is efficient because it uses a loop to ask for 10 scores, instead of 10 separate input lines."
== sdd|Robustness
"The program is robust because it asks again if the user enters -5 seats."
== sdd|Readability
"The code is readable because it has comments, meaningful variable names, indentation and white space."
== sdd|Internal commentary
--py
# Work out the cost with a 10% discount
cost = cost * 0.9
== sdd|Meaningful identifiers
--py
ticketPrice = 12
--text
ticketPrice is much clearer than x.
== sdd|Indentation
--py
for i in range(3):
    print("This line is inside the loop")
print("This line is not")
== sdd|White space
--py
hours = int(input("Hours: "))

cost = hours * 6

print(cost)
== cs|Binary
0000 1101 is 8 + 4 + 1, which is 13 in denary.
== cs|Denary
75 in denary is 64 + 8 + 2 + 1. In 8-bit binary that is 0100 1011.
== cs|Floating-point representation
110.1 in binary is stored as .1101 with an exponent of 11, which is binary for 3.
== cs|Mantissa
In .1101 x 2 to the power 3, the mantissa is 1101.
== cs|Exponent
In .1101 x 2 to the power 3, the exponent is 3. The point moves 3 places to the right, which gives 110.1.
== cs|Extended ASCII
Capital A has the code 65, which is stored as 0100 0001.
== cs|Bit-mapped graphics
A black and white picture needs 1 bit for each pixel. This row of 8 pixels has two black ones in the middle: 0001 1000.
== cs|Vector graphics
A drawing of a flag is stored as a rectangle and two lines, not as pixels. You can make it bigger and it stays sharp.
== cs|Vector attributes
| Object | Attributes |
| Rectangle | x, y, width, height, fill colour, line colour |
| Ellipse | centre x, centre y, x radius, y radius, fill colour, line colour |
| Line | start x, start y, end x, end y, line colour |
| Polygon | x and y of each corner, fill colour, line colour |
== cs|Processor
When you run a program, the processor fetches each instruction from memory and carries it out.
== cs|Registers
While the processor adds two numbers, those numbers are held in registers.
== cs|Arithmetic and logic unit (ALU)
Working out 7 + 5, or checking whether 7 > 5.
== cs|Control unit
Making sure that instruction 1 is finished in time for instruction 2 to start.
== cs|Memory
A bit like numbered lockers. The address is the number on the door. The data is what is inside.
== cs|Address bus
To read location 40, the processor sends the address 40 along the address bus.
== cs|Data bus
The value stored in location 40 travels back to the processor along the data bus.
== cs|Machine code
1011 0000 0110 0001
== cs|Interpreter
A program has an error on line 20. An interpreter runs lines 1 to 19 first, then stops and reports the error.
== cs|Compiler
A finished game is compiled once. Players run the machine code, so it does not need to be translated again.
== cs|Energy use
A computer room that is left on all night uses electricity for nothing. If that power comes from burning gas, it adds to climate change.
== cs|Reducing energy use
Set the monitor to switch off after 5 minutes and the computer to go on standby after 15.
== cs|Firewall
A program on the internet tries to connect to a school computer. The firewall blocks it because no rule allows it.
== cs|Encryption
You send your card details to a shop. If someone intercepts them, they only see scrambled characters.
== ddd|End-user requirements
"Visitors want to search for walks by difficulty."
== ddd|Functional requirements
"The database must store each walk's name, region and length. A query must sort walks by length."
== ddd|Lawful, fair and transparent
A sports club tells new members what it will do with their details before they join.
== ddd|Declared purpose
A dentist cannot use patients' phone numbers to advertise a relative's shop.
== ddd|Limited to what is necessary
A newsletter needs your email address. It does not need your date of birth.
== ddd|Accurate
A customer moves house, so the shop updates the address.
== ddd|Not kept longer than necessary
A gym deletes the details of people who left years ago.
== ddd|Held securely
Using encryption and passwords, and only letting certain staff see the data.
== ddd|Entity
A hillwalking database could have two entities: Region and Walk.
== ddd|Attribute
Walk could have the attributes walkID, name, length and difficulty.
== ddd|Entity-relationship diagram
Two boxes, Region and Walk. A line joins them and splits into a crow's foot at Walk, the "many" end.
== ddd|One-to-many relationship
One region has many walks, but each walk is in one region.
== ddd|Primary key
walkID, because two walks could have the same name but never the same walkID.
== ddd|Foreign key
regionID in the Walk table. It matches the primary key of the Region table.
== ddd|Data dictionary
| Attribute | Key | Type | Size | Required | Validation |
| walkID | PK | text | 5 | Yes | Field length = 5 |
| length | | number | | Yes | Range: 1 to 40 |
| regionID | FK | text | 3 | Yes | Must exist in Region |
== ddd|Attribute types
| Type | Example |
| Text | Ben A'an |
| Number | 3.7 |
| Date | 14/03/2026 |
| Time | 09:30 |
| Boolean | True |
== ddd|Attribute size
A walkID such as GL042 is text with a size of 5.
== ddd|Presence check
A walk cannot be saved without a name.
== ddd|Restricted choice
Difficulty must be Easy, Moderate or Hard.
== ddd|Field length
A walkID must have exactly 5 characters.
== ddd|Range
A walk's length must be from 1 to 40 kilometres.
== ddd|Query design
| Fields | Tables | Search criteria | Sort order |
| name, length | Walk | difficulty = "Easy" | length ascending |
== ddd|Referential integrity
You cannot add a walk with the regionID "ZZZ" if there is no region with that ID.
== ddd|SELECT
--sql
SELECT name, length
FROM Walk;
== ddd|WHERE
--sql
SELECT name
FROM Walk
WHERE difficulty = "Easy" AND length < 5;
== ddd|ORDER BY
--sql
SELECT name, length
FROM Walk
ORDER BY length DESC, name ASC;
== ddd|Equi-join
--sql
SELECT name, regionName
FROM Walk, Region
WHERE Walk.regionID = Region.regionID;
== ddd|INSERT
--sql
INSERT INTO Region (regionID, regionName)
VALUES ("FIF", "Fife");
== ddd|UPDATE
--sql
UPDATE Walk
SET difficulty = "Hard"
WHERE walkID = "GL042";
--text
Without WHERE, every walk would change.
== ddd|DELETE
--sql
DELETE FROM Walk
WHERE walkID = "GL042";
--text
Without WHERE, every walk would be deleted.
== ddd|Testing SQL
You expect 4 easy walks. The query returns 6, so there is a mistake in the query.
== ddd|Fitness for purpose
"The database is not fit for purpose because visitors cannot search for walks by difficulty."
== ddd|Accuracy of output
"The output is accurate because it shows only easy walks, and all of them."
== wdd|End-user requirements
"Visitors want to see photos of the campsite and find out the prices."
== wdd|Functional requirements
"The website must have a home page and three more pages, with a link back to home on each one."
== wdd|Website structure
Home is at the top. Arrows join it to Prices, Photos and Contact below.
== wdd|Internal link
--web
<a href="prices.html">Our prices</a>
== wdd|External link
--web
<a href="https://www.example.com">Weather forecast</a>
== wdd|Wireframe
A heading at the top, a row of links under it, then a box for a photo with a paragraph below.
== wdd|Low-fidelity prototype
Paper drawings of each page. A tester points at a link and you hand them the next page.
== wdd|Copyright, Designs and Patents Act 1988
You find a photo of a loch online. You need the owner's permission before you put it on your website.
== wdd|WAV
A music studio keeps its original recordings as WAV files.
== wdd|MP3
A song that plays on a website, because the smaller file loads faster.
== wdd|JPEG
A photo of a beach.
== wdd|GIF
A small animated picture of a dancing haggis.
== wdd|PNG
A logo with a see-through background.
== wdd|Resolution
A photo of 4000 x 3000 pixels is sharper than the same photo at 400 x 300, but the file is much larger.
== wdd|Colour depth
8 bits for each pixel gives 256 colours. 24 bits gives over 16 million.
== wdd|Sampling rate
CD-quality sound is measured 44,100 times each second.
== wdd|Compression
Saving a large photo as a compressed JPEG so that the page loads quickly on a phone.
== wdd|html, head, title and body
--web
<html>
  <head>
    <title>Loch Camping</title>
  </head>
  <body>
    <p>Welcome!</p>
  </body>
</html>
== wdd|Heading and paragraph
--web
<h1>Loch Camping</h1>
<p>Open from April to October.</p>
== wdd|div
--web
<div id="prices">
  <h2>Prices</h2>
  <p>£12 a night</p>
</div>
== wdd|Anchor and hyperlink
--web
<a href="contact.html">Contact us</a>
== wdd|Relative addressing
--web
<img src="images/tent.jpg">
== wdd|Absolute addressing
--web
<a href="https://www.example.com/map.html">Map</a>
== wdd|img
--web
<img src="tent.jpg" width="300" height="200">
== wdd|audio and video
--web
<audio controls>
  <source src="waves.mp3" type="audio/mpeg">
</audio>
<video controls>
  <source src="tour.mp4" type="video/mp4">
</video>
== wdd|ol, ul and li
--web
<ul>
  <li>Showers</li>
  <li>Shop</li>
</ul>
--text
Use ol instead of ul to number the list.
== wdd|CSS
--css
p { color: navy; }
--text
Every paragraph on the page is now navy.
== wdd|Selector
--css
h1 { color: green; }
--text
The selector is h1.
== wdd|Text properties
--css
h1 { font-family: Arial; font-size: 40px; color: navy; text-align: center; }
== wdd|background-color
--css
body { background-color: lightblue; }
== wdd|Class
--css
.offer { color: red; }
--web
<p class="offer">Half price in May</p>
== wdd|ID
--css
#menu { background-color: navy; }
--web
<div id="menu">Home</div>
== wdd|Internal stylesheet
--web
<head>
  <style>
    h1 { color: green; }
  </style>
</head>
== wdd|External stylesheet
--web
<head>
  <link rel="stylesheet" href="styles.css">
</head>
== wdd|onmouseover
--web
<img src="tent.jpg" onmouseover="this.src='inside.jpg'">
== wdd|onmouseout
--web
<img src="inside.jpg" onmouseout="this.src='tent.jpg'">
== wdd|Testing a website
Click every link on every page and check that it opens the right page.
== wdd|Fitness for purpose
"The website is fit for purpose because it has all four pages, and visitors can find the prices."
`.split('\n== ').slice(1).forEach(b => { const i = b.indexOf('\n'); EXAMPLES[b.slice(0, i).trim()] = b.slice(i + 1).replace(/\s+$/, ''); });

function exampleHTML(src) {
  const NAMES = {py: 'Python', pseudo: 'Pseudocode', sql: 'SQL', web: 'HTML', css: 'CSS'}, parts = []; let kind = 'text';
  for (const l of src.split('\n')) { const m = l.match(/^--(\w+)$/); if (m) { kind = m[1]; parts.push({kind, a: []}); continue; } if (!parts.length || parts.at(-1).kind !== kind) parts.push({kind, a: []}); parts.at(-1).a.push(l); }
  return parts.map(({kind, a}) => {
    if (kind !== 'text') return `<div class="ck-code"><small>${NAMES[kind]}</small><pre tabindex="0"><code>${kind === 'pseudo' || kind === 'css' ? esc(a.join('\n')) : paint(a.join('\n'), kind)}</code></pre></div>`;
    let h = '', rows = []; const flush = () => { if (rows.length) h += `<div class="scroll"><table>${rows.map((r, i) => `<tr>${r.map(c => i ? `<td>${esc(c)}</td>` : `<th>${esc(c)}</th>`).join('')}</tr>`).join('')}</table></div>`; rows = []; };
    for (const l of a) if (l[0] === '|') rows.push(l.slice(1, l.lastIndexOf('|')).split('|').map(x => x.trim())); else { flush(); if (l) h += `<p>${esc(l)}</p>`; } flush(); return h; }).join('');
}
