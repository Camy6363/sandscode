// Extra questions, six for each lesson (four for a project): BANK['lesson-id'] = quiz text, in the same markup as :::quiz.
// ?? question, + right answer, - three wrong answers, ! explanation. Do not use backticks.
const BANK = {};

BANK['sdd-process'] = String.raw`
?? What happens in the evaluation stage?
+ The finished program is judged
- The code is typed in
- The screens are sketched on paper
- The inputs and outputs are listed
! Evaluation asks how good the finished program is.
?? A team sketches the screens for a ferry timetable app. Which stage is this?
+ Design
- Analysis
- Implementation
- Documentation
! Screens and solutions are planned in the design stage.
?? Which stage comes between implementation and documentation?
+ Testing
- Design
- Analysis
- Evaluation
! The code is written, then tested, then documented.
?? Testing shows a fault in the design itself. What should the team do?
+ Go back and change the design
- Note it in the user guide
- Start the evaluation early
- Fix only the code and leave the design as it was
! The process is iterative, so the team can return to any earlier stage.
?? Which stage is carried out first?
+ Analysis
- Design
- Testing
- Implementation
! You need to know what the program must do before you can plan it.
?? A programmer types the Python code for a quiz. Which stage is this?
+ Implementation
- Evaluation
- Testing
- Design
! Writing the code is implementation.
`;

BANK['sdd-requirements'] = String.raw`
?? A program asks for a swimmer's time and displays their award. What is the output?
+ The award
- The swimmer's time
- Working out the award
- The name of the programmer
! The output is what the user sees at the end.
?? A bus fare program adds up three fares and shows the total. Which part is a process?
+ Adding up the fares
- Typing in the fares
- Showing the total on screen
- The three fares
! Adding is work done with the data, so it is a process.
?? Which word in a problem often points to an input?
+ Enter
- Display
- Calculate
- Show
! Values the user enters are inputs.
?? A program works out the average of 6 test marks. Which are the inputs?
+ The 6 marks
- The average mark
- The number 6
- The total of the marks
! The user types in the marks. The program works out the rest.
?? Which of these states the purpose of a program?
+ To work out the cost of a taxi journey
- Enter the distance in miles
- Multiply the distance by the price for one mile
- Display the cost
! The purpose says what the whole program is for.
?? A program checks if a password is long enough. What type of requirement is "check the length"?
+ Process
- Input
- Output
- Purpose
! Checking is something the program does with the data.
`;

BANK['sdd-data-types'] = String.raw`
?? Which data type is best for a single grade letter, such as "C"?
+ Character
- Real
- Boolean
- Integer
! A character holds one letter, digit or symbol.
?? Which data type is best for "Has the pupil handed in homework?"
+ Boolean
- Integer
- String
- Real
! There are only two answers, true or false.
?? A program stores 12 monthly rainfall figures, such as 88.5. What is best?
+ An array of real numbers
- An array of strings
- An array of integers
- One real number
! There are 12 values, and each has a decimal point.
?? Why is a phone number stored as a string?
+ It keeps the 0 at the start
- It takes up no space in memory
- It lets you add numbers together
- It is always correct
! An integer would lose the 0 at the start.
?? Which value is an integer?
+ -8
- 8.0
- "8"
- 0.8
! Integers are whole numbers, and they can be negative.
?? What data type is ~"250"~, with the quotation marks?
+ String
- Integer
- Real
- Boolean
! Quotation marks make it text, even if the characters are digits.
`;

BANK['sdd-structure-diagrams'] = String.raw`
?? What does a hexagon show in a structure diagram?
+ A selection
- A loop
- A process
- An array
! A hexagon is a choice. A loop has rounded ends.
?? Where do you find the whole problem in a structure diagram?
+ At the top
- At the bottom
- On the far left side
- On the far right side
! Each level below the top splits the problem into smaller steps.
?? What shape shows a predefined function?
+ A box with double sides
- A box with rounded ends
- A hexagon
- A plain rectangle with one line on each side
! The double-sided box is for code that is already written.
?? A box has two smaller boxes under it. When do you do them?
+ Before moving right
- After every other box is finished
- At the very start
- Only if there is time
! Finish the steps under a box before you go to the next one on its level.
?? "Display total" should happen once, after a loop. Where does it go?
+ To the right of the loop
- Below the loop, as its last step
- To the left of the loop
- Inside the loop box
! Anything drawn below the loop is repeated. This step must run only once.
?? A plain rectangle in a structure diagram shows what?
+ A process
- A loop
- A selection
- An error
! Plain rectangles are ordinary steps.
`;

BANK['sdd-flowcharts'] = String.raw`
?? Which shape is used for "Set total = a + b"?
+ Rectangle
- Diamond
- Slanted box
- Rounded box
! A calculation is a process, so it goes in a rectangle.
?? Which shape shows the start of a flowchart?
+ Rounded box
- Diamond
- Rectangle
- Slanted box
! Start and End both go in rounded boxes.
?? What do the arrows in a flowchart show?
+ The order of the steps
- The size of each step
- The data type of each value
- Which steps have errors
! Follow the arrows to follow the program.
?? Which shape is used for "Is mark > 50?"
+ Diamond
- Hexagon
- Rectangle
- Slanted box
! It is a question with a Yes path and a No path.
?? A decision asks "Is age from 0 to 120?" Which path does 121 take?
+ No
- Yes
- Both
- Neither
! 121 is outside the range, so the answer to the question is No.
?? Which step would go in a slanted box?
+ Get name from user
- Is name empty?
- Add 1 to count
- End
! Input and output go in a slanted box.
`;

BANK['sdd-pseudocode'] = String.raw`
?? What number would the third refinement of step 2 have?
+ 2.3
- 3.2
- 2.2
- 5
! The step number comes first, then the number of the refinement.
?? Which of these is a line of pseudocode?
+ Set total to 0
- ~total = int(0)~
- Total is a really useful number to know
- ~print(total)~
! Pseudocode is plain, code-like English and not a real language.
?? What happens if you try to run pseudocode?
+ It will not run
- It runs slowly
- It runs, but shows no output
- It finds the errors
! Pseudocode is a plan for people to read, so a computer cannot run it.
?? A pseudocode line is "Start fixed loop for 6 players". Which Python line matches?
+ ~for i in range(6):~
- ~while players == 6:~
- ~if players == 6:~
- ~for i in range(7):~
! A fixed loop in Python uses for, and range(6) repeats 6 times.
?? How many instructions should go on each line of pseudocode?
+ One
- Two
- Three
- As many as will fit
! One instruction on each line keeps the plan clear.
?? Which main step most needs a refinement?
+ Get 10 marks and add them up
- Display the total
- Set the total to 0
- Get the user's name
! It holds several smaller jobs, including a loop.
`;

BANK['sdd-wireframes'] = String.raw`
?? Which item belongs on a wireframe for a program?
+ A box for the user's name
- A test table for the user's name
- The code that stores the name
- The data type of the name
! A wireframe shows where each input and output goes.
?? What should you check a program's wireframe against?
+ The functional requirements
- The results of testing
- The finished Python code
- The user guide
! Every input and output in the requirements needs a place on the screen.
?? What does a wireframe leave out?
+ The finished colours
- The labels for each of the inputs
- The place for the output
- The input boxes
! It is a simple sketch of the layout, not a finished picture.
?? A program shows an average. What should the wireframe have for it?
+ A labelled output area
- An input box
- The sum used to find it
- A flowchart of the calculation
! The average is an output, so it needs a place and a message.
?? A wireframe for a program with two inputs shows one input box. What is wrong?
+ An input is missing
- It needs more colour
- It should show the code
- Nothing is wrong
! Every input must have its own labelled place.
?? A wireframe is a design for which part of a program?
+ The user interface
- The main algorithm
- The test data
- The list of variables
! It plans what the user will see.
`;

BANK['sdd-first-python'] = String.raw`
?? What does ~print(10 - 4)~ display?
+ 6
- 10 - 4
- 104
- "6"
! There are no quotation marks, so Python works out the answer.
?? Which line gives an error?
+ ~Print("Hi")~
- ~print("Hi")~
- ~print("PRINT")~
- ~print(5)~
! Python is fussy about capital letters, so Print is not recognised.
?? What does ~print("5", "+", 5)~ display?
+ 5 + 5
- 10
- 5+5
- "5" + 5
! The commas show the items with a space between each.
?? What kind of language is Python?
+ High-level
- Machine code
- Binary
- Mark-up
! High-level languages use words close to English.
?? How many lines does this display?
print("Oats")
print("Milk", 2)
+ 2
- 3
- 1
- 4
! Each print starts one new line.
?? Which sign does Python use to multiply?
+ ~*~
- ~x~
- ~×~
- ~#~
! The multiply sign is a star.
`;

BANK['sdd-variables'] = String.raw`
?? What is displayed?
x = 8
x = 3
print(x)
+ 3
- 8
- 11
- 83
! The second assignment replaces the 8.
?? Which name would Python reject?
+ ~2nd_team~
- ~team_two~
- ~secondTeam~
- ~team2~
! A name cannot start with a digit.
?? What is displayed?
fuel = 50
fuel = fuel - 20
print(fuel)
+ 30
- 50
- 20
- -20
! 50 - 20 is worked out first, then stored in fuel.
?? What data type does ~open = True~ store?
+ Boolean
- String
- Integer
- Real
! True has no quotation marks, so it is a Boolean value.
?? What is displayed?
a = 4
b = a
a = 9
print(b)
+ 4
- 9
- a
- 13
! b was given the value 4. Changing a later does not change b.
?? What is a variable?
+ A named place that holds a value
- A value that can never change
- A line that Python ignores
- A list of steps in English
! You can store a value, use it and replace it.
`;

BANK['sdd-user-input'] = String.raw`
?? The user types Skye. What does this display?
place = input("Where? ")
print("Off to", place)
+ Off to Skye
- Off to place
- Off toSkye
- Where? Skye
! place holds what the user typed, and the comma adds a space.
?? What is the question inside ~input("...")~ called?
+ A prompt
- A variable
- A comment
- An output
! The prompt tells the user what to type.
?? The user types Sam, then chess. What is displayed?
a = input("Name: ")
b = input("Hobby: ")
print(b, a)
+ chess Sam
- Sam chess
- b a
- Name Hobby
! The line shows b first, and b holds the second answer.
?? A program adds up two prices and shows the total. Which part is the output?
+ The total
- The two prices
- Adding the prices
- The prompt for a price
! Prices go in, adding is the process, and the total comes out.
?? What is wrong with ~input("Your team? ")~ on its own?
+ The answer is not stored
- The prompt is not shown
- It needs a second question
- Nothing is wrong
! Use a variable and an equals sign to catch the answer.
?? The user types ho. What is displayed?
w = input("Word: ")
print(w * 2)
+ hoho
- ho ho
- ho2
- w * 2
! Multiplying a string repeats it.
`;

BANK['sdd-arithmetic'] = String.raw`
?? What is ~10 - 2 * 3~?
+ 4
- 24
- 6
- 2
! Multiply first, 2 × 3 = 6, then 10 - 6 = 4.
?? What is ~3 ** 2~?
+ 9
- 6
- 5
- 32
! 3 to the power of 2 is 3 × 3.
?? What is ~(2 + 3) * 4~?
+ 20
- 14
- 24
- 9
! The brackets come first, 5, then 5 × 4 = 20.
?? What does ~8 / 2~ display in Python?
+ 4.0
- 4
- 6
- 16.0
! A single slash always gives a real number.
?? Which line finds the area of a square with side s?
+ ~area = s ** 2~
- ~area = s * 2~
- ~area = s + s~
- ~area = 2 ** s~
! The area is s × s, which is s to the power of 2.
?? What is displayed?
a = 6
b = 2
print(a + b / 2)
+ 7.0
- 4.0
- 8.0
- 5.0
! Division comes first: 2 / 2 is 1.0, then 6 + 1.0 is 7.0.
`;

BANK['sdd-concatenation'] = String.raw`
?? What is displayed?
a = "Loch"
b = "Ness"
print(a + " " + b)
+ Loch Ness
- LochNess
- Loch + Ness
- a b
! The space in quotation marks is joined between the two words.
?? What does ~str(8)~ do?
+ Changes 8 into text
- Repeats a string 8 times
- Counts 8 characters in a string
- Adds 8 to a string
! A number must become a string before you can join it to one.
?? Which line works?
+ ~print("Score: " + str(5))~
- ~print("Score: " + 5)~
- ~print("Score: " str(5))~
- ~print(str("Score: ") + 5)~
! Both sides of + must be strings.
?? What does ~"1" + "2" + "3"~ give?
+ 123
- 6
- 1 2 3
- 1+2+3
! They are strings, so they are joined and not added.
?? What is displayed?
word = "tea"
print(word + word)
+ teatea
- tea tea
- wordword
- tea
! + joins the string to itself with nothing between.
?? n is the integer 4. What makes the text ~Room4~?
+ ~"Room" + str(n)~
- ~"Room" + n~
- ~"Room" + "n"~
- ~str("Room" + n)~
! Turn n into a string first, then join it.
`;

BANK['sdd-selection'] = String.raw`
?? What is displayed when age is 15?
if age >= 15:
    print("Yes")
else:
    print("No")
+ Yes
- No
- Yes and No
- Nothing
! 15 is equal to 15, so the condition with >= is true.
?? Which condition means "less than or equal to 5"?
+ ~n <= 5~
- ~n < 5~
- ~n =< 5~
- ~n >= 5~
! The equals sign always comes second in <=.
?? What does ~if colour == "blue":~ do?
+ Checks if colour is blue
- Stores blue in colour
- Displays the word blue
- Repeats until colour is blue
! Two equals signs compare. One equals sign stores.
?? What is missing from ~if temp < 4~?
+ A colon at the end
- A semicolon at the end
- Brackets round the 4
- A second equals sign
! The if line must end with a colon.
?? Entry is free if you are under 5. Which condition is right?
+ ~age < 5~
- ~age <= 5~
- ~age > 5~
- ~age == 5~
! Under 5 does not include 5 itself.
?? x is 4. What is displayed?
if x == 4:
    print("Four")
print("End")
+ Four then End
- Four
- End
- Nothing
! The condition is true, and the last line always runs.
`;

BANK['sdd-logical-operators'] = String.raw`
?? When is ~a or b~ false?
+ When both are false
- When both are true
- When only one is false
- Never
! or needs just one true side, so it fails only when both are false.
?? age is 10 and paid is True. What is ~age > 12 and paid~?
+ False
- True
- 10
- An error
! 10 > 12 is false, and and needs both sides to be true.
?? Which condition is true when n is outside 1 to 10?
+ ~n < 1 or n > 10~
- ~n < 1 and n > 10~
- ~n > 1 or n < 10~
- ~n >= 1 and n <= 10~
! Outside means too low or too high.
?? A gate opens with a ticket or a pass. Sam has a pass but no ticket. What happens?
+ It opens
- It stays shut
- It opens only if Sam also buys a ticket
- It gives an error
! With OR, one true condition is enough.
?? What is ~not (5 == 5)~?
+ False
- True
- 5
- 0
! 5 == 5 is true, and not flips it.
?? Which line checks for Saturday or Sunday correctly?
+ ~if d == "Sat" or d == "Sun":~
- ~if d == "Sat" or "Sun":~
- ~if d == "Sat" and d == "Sun":~
- ~if d = "Sat" or d = "Sun":~
! Write both sides in full and join them with or.
`;

BANK['sdd-fixed-loops'] = String.raw`
?? What is displayed?
for i in range(2, 5):
    print(i)
+ 2 3 4
- 2 3 4 5
- 3 4 5
- 2 5
! It starts at 2 and stops before 5.
?? Which line repeats exactly 10 times?
+ ~for i in range(10):~
- ~for i in range(1, 10):~
- ~for i in range(11):~
- ~for i in range(0, 9):~
! range(10) gives 0 to 9, which is 10 values.
?? What is displayed?
for i in range(3):
    print(i * 2)
+ 0 2 4
- 2 4 6
- 0 1 2
- 1 2 3
! i is 0, 1 and 2, and each value is doubled.
?? Which job suits a fixed loop?
+ Get the ages of 25 pupils
- Ask until the PIN is right
- Roll a dice until it lands on 6
- Take orders until the shop shuts
! 25 is known before the loop starts.
?? How many lines does this display?
for i in range(4):
    print("Row")
    print("Again")
+ 8
- 4
- 5
- 2
! Two indented lines run 4 times each.
?? What is displayed last?
for i in range(4):
    print(i + 1)
+ 4
- 5
- 3
- 1
! The last value of i is 3, and 3 + 1 is 4.
`;

BANK['sdd-conditional-loops'] = String.raw`
?? What is displayed?
n = 3
while n > 0:
    print(n)
    n = n - 1
+ 3 2 1
- 3 2 1 0
- 2 1 0
- 3 3 3
! When n reaches 0 the condition is false, so 0 is never shown.
?? Which Python word starts a conditional loop?
+ while
- for
- if
- until
! A while loop repeats as long as its condition is true.
?? x starts at 20. How many times does ~while x < 10:~ repeat?
+ 0
- 1
- 10
- 20
! The condition is false straight away, so the loop never starts.
?? Which job needs a conditional loop?
+ Ask again until the password is right
- Display the numbers from 1 to 50
- Get the names of 4 finalists
- Add up 7 days of rainfall
! You cannot know how many tries it will take.
?? Why does this loop never end?
n = 1
while n < 5:
    print(n)
+ n never changes
- n starts at 1
- 5 is too large
- print cannot go in a loop
! Nothing makes n reach 5, so the condition stays true.
?? What is the final value of n?
n = 2
while n < 20:
    n = n * 2
+ 32
- 16
- 20
- 40
! n goes 2, 4, 8, 16, 32. At 32 the condition is false.
`;

BANK['sdd-functions'] = String.raw`
?? What is ~len("Oban")~?
+ 4
- 3
- 5
- "Oban"
! len counts the characters: O, b, a, n.
?? What is ~round(3.14159, 2)~?
+ 3.14
- 3.15
- 3.1
- 3
! The second parameter asks for 2 decimal places.
?? Which line rolls a six-sided dice?
+ ~random.randint(1, 6)~
- ~random.randint(6)~
- ~random.randint(0, 6)~
- ~random.randint(1, 7)~
! Both ends are included, so use 1 and 6.
?? What must a program have before it can use ~random.randint~?
+ ~import random~
- ~print(random)~
- ~random = 0~
- ~input(random)~
! The line goes at the top of the program.
?? How many parameters are in ~round(cost, 2)~?
+ 2
- 1
- 0
- 3
! cost and 2 are the values in the brackets.
?? What does ~len("a b")~ give?
+ 3
- 2
- 1
- "a b"
! The space counts as a character.
`;

BANK['sdd-arrays'] = String.raw`
?? ages = [14, 15, 13, 16]. What is ~ages[3]~?
+ 16
- 13
- 15
- 14
! The indexes are 0, 1, 2, 3, so index 3 is the last value.
?? What is displayed?
n = [5, 6, 7]
n[0] = 9
print(n)
+ [9, 6, 7]
- [5, 9, 7]
- [9, 5, 6, 7]
- [5, 6, 7]
! Index 0 is the first place, so the 5 is replaced.
?? What is the position number in an array called?
+ Its index
- Its value
- Its parameter
- Its length
! The first index is 0.
?? Which line makes an array of 4 empty strings?
+ ~names = [""] * 4~
- ~names = "" * 4~
- ~names = [4]~
- ~names = ["" + 4]~
! The square brackets make an array, and * 4 repeats the empty string.
?? marks has 6 values. Which line causes an error?
+ ~print(marks[6])~
- ~print(marks[5])~
- ~print(marks[0])~
- ~print(marks[1])~
! With 6 values, the last index is 5.
?? towns = ["Ayr", "Oban"]. Which gives Ayr?
+ ~towns[0]~
- ~towns[1]~
- ~towns["Ayr"]~
- ~towns(0)~
! Ayr is first, so its index is 0. Arrays use square brackets.
`;

BANK['sdd-input-validation'] = String.raw`
?? What does input validation do?
+ Checks that a value is acceptable
- Checks that a value is true in real life
- Saves a value to a file
- Changes a wrong value to 0
! It rejects values that break the rules, then asks again.
?? Shoe size must be 3 to 12. Which input makes the loop below repeat?
while size < 3 or size > 12:
+ 13
- 3
- 12
- 7
! 13 is above 12, so the condition is true and the user is asked again.
?? An answer must be Y or N. Which loop condition is right?
+ ~a != "Y" and a != "N"~
- ~a != "Y" or a != "N"~
- ~a == "Y" and a == "N"~
- ~a == "Y" or a == "N"~
! The answer is wrong only if it is not Y and also not N.
?? The inputs are 0, 11 and 4. How many error messages appear?
n = int(input())
while n < 1 or n > 10:
    print("Error")
    n = int(input())
+ 2
- 1
- 3
- 0
! 0 and 11 are out of range. 4 is accepted.
?? What should happen when a valid value is entered first time?
+ The loop is skipped
- The loop runs once
- An error appears
- The value is asked for again to be sure
! The condition is false at the start, so the loop code never runs.
?? Which job comes straight after showing the error message?
+ Ask for the value again
- End the program
- Store the wrong value
- Add 1 to the value
! Without a new value, the loop could never end.
`;

BANK['sdd-running-total'] = String.raw`
?? What is displayed?
total = 0
for i in range(4):
    total = total + 5
print(total)
+ 20
- 5
- 25
- 15
! 5 is added 4 times.
?? What starting value should a running total have?
+ 0
- 1
- 10
- The first value plus 1
! Starting at 0 means that only the values you add are counted.
?? The inputs are 4, 6 and 1. What is the total after the second loop?
+ 10
- 6
- 11
- 4
! 0 + 4 = 4, then 4 + 6 = 10.
?? What is displayed?
t = 10
for i in range(3):
    t = t + i
print(t)
+ 13
- 16
- 3
- 12
! i is 0, 1 and 2, so 3 is added to 10.
?? The average is worked out after a loop of 8 values. Which line is right?
+ ~average = total / 8~
- ~average = total * 8~
- ~average = 8 / total~
- ~average = total - 8~
! Divide the finished total by how many values there were.
?? What is displayed?
total = 0
for i in range(3):
    total = total + 2
    print(total)
+ 2 4 6
- 6
- 2 2 2
- 0 2 4
! The print line is inside the loop, so the total is shown each time.
`;

BANK['sdd-traversing'] = String.raw`
?? What is displayed?
n = [3, 8, 5]
for i in range(len(n)):
    print(i)
+ 0 1 2
- 3 8 5
- 1 2 3
- 3
! It prints i, the position. It does not print the values.
?? How many times does ~for i in range(len(a)):~ repeat if a has 9 values?
+ 9
- 8
- 10
- 1
! len(a) is 9, so i goes from 0 to 8.
?? What is displayed?
m = [2, 7, 4, 9]
c = 0
for i in range(4):
    if m[i] > 3:
        c = c + 1
print(c)
+ 3
- 2
- 4
- 20
! 7, 4 and 9 are greater than 3, so c goes up 3 times.
?? What is displayed?
a = ["Ann", "Raj"]
b = [12, 15]
for i in range(2):
    if b[i] > 13:
        print(a[i])
+ Raj
- Ann
- 15
- Ann then Raj
! 15 is at index 1, and Raj is at index 1 in the other array.
?? Which line displays each value inside a loop over scores?
+ ~print(scores[i])~
- ~print(scores)~
- ~print(i)~
- ~print(scores[0])~
! i changes each time, so scores[i] is a different value each time.
?? What is displayed?
r = [1, 5, 2]
t = 0
for i in range(len(r)):
    t = t + r[i]
print(t)
+ 8
- 3
- 5
- 6
! It adds the values, 1 + 5 + 2, and not the positions.
`;

BANK['sdd-test-data'] = String.raw`
?? A game allows 2 to 6 players. Which is extreme test data?
+ 6
- 4
- 7
- 1
! Extreme values are on the edge but still allowed.
?? A form accepts 1 to 100. Which is exceptional test data?
+ 101
- 100
- 50
- 1
! 101 is just outside the range, so it should be rejected.
?? A pool accepts swimmers aged 8 to 80. What kind of test data is 35?
+ Normal
- Extreme
- Exceptional
- Expected
! 35 is a sensible value well inside the range.
?? What should happen to exceptional test data?
+ It should be rejected
- It should be accepted
- It should be rounded to fit
- It should be stored for later
! The program should show a message and ask again.
?? What goes in the last column of a test table?
+ The actual result
- The next input
- The data type
- The purpose
! It records what the program really did.
?? Which set tests the range 0 to 20 most fully?
+ 11, 0, 20, 25
- 5, 9, 12, 15
- 0, 20, 0, 20
- 21, 30, 40, 50
! It has normal, extreme and exceptional values.
`;

BANK['sdd-errors'] = String.raw`
?? ~for i in range(5)~ has no colon. What type of error is this?
+ Syntax
- Logic
- Execution
- Normal
! It breaks the rules of the language.
?? An array has 5 values. What error does ~a[5]~ cause?
+ Execution
- Syntax
- Logic
- No error
! The program starts, then crashes because index 5 does not exist.
?? This should double n. What type of error is it?
n = n + 2
+ Logic
- Syntax
- Execution
- Exceptional
! The line runs, but adding 2 is not the same as doubling.
?? What type of error does this cause?
a = int("ten")
+ Execution
- Syntax
- Logic
- None
! The code follows the rules, but the text cannot be converted.
?? How do you find a logic error?
+ Test with known answers
- Read the error message
- Wait for the crash
- Count the brackets
! There is no message, so compare the results with what you expect.
?? What does the translator usually give you for a syntax error?
+ A line number
- The fixed code
- The wrong answer
- A test table
! It points to the place where the rules were broken.
`;

BANK['sdd-evaluation'] = String.raw`
?? A program has 6 requirements and meets 5. What can you say?
+ It is not fit for purpose
- It is not readable
- It is robust
- It is efficient
! Fit for purpose means that every requirement is met.
?? What is internal commentary?
+ Comments in the code
- A talk about the code
- Messages for the user
- A guide on paper
! Comments explain the code to other programmers.
?? Which is the most readable name for a bus fare?
+ ~bus_fare~
- ~bf~
- ~x1~
- ~the_number_that_i_use~
! A meaningful identifier says what is stored, without being too long.
?? Using an array and a loop in place of 40 variables improves what?
+ Efficiency
- Robustness
- Commentary
- White space
! This is efficient use of coding constructs.
?? What is white space?
+ Blank lines between sections
- Text in a pale colour
- Empty strings in an array
- Spaces typed by the user
! White space splits the code into parts that are easy to see.
?? A program keeps running when the user types -5 for an age, and asks again. What is it?
+ Robust
- Efficient
- Readable
- Iterative
! It copes with unexpected input without crashing.
`;

BANK['cs-binary-to-denary'] = String.raw`
?? What is 00100101 in denary?
+ 37
- 41
- 35
- 74
! 32 + 4 + 1 = 37.
?? What is 10000001 in denary?
+ 129
- 127
- 130
- 65
! 128 + 1 = 129.
?? What is 00001111 in denary?
+ 15
- 16
- 31
- 4
! 8 + 4 + 2 + 1 = 15.
?? Which digits are used in binary?
+ 0 and 1
- 1 and 2
- 0 to 9
- 0 to 8
! Binary has only two digits.
?? Every bit in 00000110 moves one place left to make 00001100. What happens to the value?
+ It doubles
- It halves
- It goes up by 1
- It stays the same
! 00000110 is 6 and 00001100 is 12. Each bit is now in a place worth double.
?? Why do computers use binary?
+ Parts have two clear states
- Binary numbers are shorter
- People find binary easier to read
- Binary has more digits
! On and off are simple and reliable to tell apart.
`;

BANK['cs-denary-to-binary'] = String.raw`
?? What is 19 in 8-bit binary?
+ 00010011
- 00010101
- 00011001
- 00100011
! 16 + 2 + 1 = 19.
?? What is 200 in 8-bit binary?
+ 11001000
- 11010000
- 11000100
- 10101000
! 128 + 64 + 8 = 200.
?? What is 63 in 8-bit binary?
+ 00111111
- 01111111
- 01000000
- 00011111
! 32 + 16 + 8 + 4 + 2 + 1 = 63.
?? You are converting 90. Which is the first place value that fits?
+ 64
- 128
- 32
- 16
! 128 is too big. 64 fits, and leaves 26.
?? What is 6 in 8-bit binary?
+ 00000110
- 00000101
- 110
- 01100000
! 4 + 2 = 6. Give all 8 bits when the question asks for them.
?? You take 64 away from 100 when converting. What is left to convert?
+ 36
- 46
- 34
- 164
! 100 - 64 = 36. Next, see if 32 fits into 36.
`;

BANK['cs-floating-point'] = String.raw`
?? What does the mantissa hold?
+ The digits of the number
- The number of places moved
- The address of the number
- The number of bits used
! The exponent holds how far the point moves.
?? What is the mantissa of 10.11?
+ 1011
- 10
- 11
- 1101
! Move the point to the front to get .1011, then take the digits after it.
?? In binary, what is the exponent of 101.1?
+ 11
- 101
- 10
- 1
! The point moves 3 places, and 3 is 11 in binary.
?? What is the exponent of 1100.1 in binary?
+ 100
- 11
- 101
- 110
! The point moves 4 places, and 4 is 100 in binary.
?? Where does the point move to in the first step?
+ In front of the first 1
- After the last 1
- To the middle of the number
- After the first 1
! 110.1 becomes .1101 before you read off the mantissa.
?? Which number needs floating-point representation?
+ 12.75
- 1275
- 0
- 255
! It has a decimal part, so it is a real number.
`;

BANK['cs-ascii'] = String.raw`
?? The code for a is 97. What is the code for c?
+ 99
- 98
- 100
- 67
! b is 98 and c is 99, because the codes go in order.
?? How many bits are needed to store "Tay"?
+ 24
- 3
- 8
- 16
! 3 characters at 8 bits each is 24 bits.
?? Why is "SKYE" not equal to "skye" in a program?
+ The letters have different codes
- Capitals use more bits
- One of them is not a string
- The computer cannot store capitals
! Capital and lower case letters have their own ASCII codes.
?? How many bytes does "N5 exam" need?
+ 7
- 6
- 56
- 2
! There are 6 letters and digits plus a space, at 1 byte each.
?? What does ASCII give to every character?
+ Its own number
- Its own colour
- Its own size in pixels
- Its own address in memory
! The number is then stored in binary.
?? The code for 0 is 48. What is the code for 5?
+ 53
- 5
- 52
- 54
! The digits are in order, so 5 is 48 + 5 = 53.
`;

BANK['cs-bitmaps'] = String.raw`
?? How many bytes does an 8 × 4 black and white bitmap need?
+ 4
- 32
- 8
- 12
! 32 pixels at 1 bit each is 32 bits, and 32 ÷ 8 = 4 bytes.
?? Which picture is usually stored as a bitmap?
+ A holiday photo
- A road sign
- A simple company logo
- A pie chart
! Bitmaps suit photos, which have lots of detail and shading.
?? A drawing uses 64 colours in place of 2. What does each pixel need?
+ More bits
- Fewer bits
- A bigger square
- Its own name
! More colours need more codes, so more bits for each pixel.
?? Two bitmaps have the same width, height and colour depth. One is blank. Which needs more storage before compression?
+ They are the same
- The blank one
- The detailed one
- The one saved last
! A bitmap stores every pixel, even plain white ones.
?? What can you edit in a bitmap but not in a vector?
+ A single pixel
- A whole shape
- The line colour of an object
- The radius of a circle
! Bitmaps are made of pixels. Vectors are made of objects.
?? A black and white row is stored as 00011000. How many of its pixels are black if black is 1?
+ 2
- 6
- 8
- 3
! There are two 1s in the row.
`;

BANK['cs-vectors'] = String.raw`
?? Which attributes place an ellipse?
+ Centre x and y, x and y radius
- Start x and y, end x and y
- Width, height and number of pixels
- The x and y co-ordinates of each corner
! An ellipse is described by its centre and its two radii.
?? What decides the size of a vector file?
+ The number of objects
- The number of pixels
- The size it is printed
- The brightness of the screen
! Each object and its attributes must be stored.
?? Which vector object needs the co-ordinates of each corner?
+ Polygon
- Ellipse
- Line
- Pixel
! A polygon can have any number of corners.
?? You move one circle in a picture without changing the background. Which type is it?
+ Vector
- Bitmap
- ASCII
- JPEG
! Each object in a vector image can be changed alone.
?? Which attribute sets the colour inside a shape?
+ Fill colour
- Line colour
- Colour depth
- Pixel colour
! Line colour is for the edge.
?? Which attributes place a line?
+ Its start and end points
- Its centre and radius
- Its width and height only
- Its corners and fill colour
! A line needs x and y for the start and x and y for the end.
`;

BANK['cs-architecture'] = String.raw`
?? Which bus carries the location the processor wants to use?
+ Address bus
- Data bus
- Register bus
- Memory bus
! The address bus says where. The data bus carries what is stored there.
?? What does the control unit do?
+ Keeps instructions in the right order
- Adds and compares numbers
- Stores files when the power is off
- Carries data to memory
! The arithmetic and logic unit does the sums.
?? Which part would work out if 7 > 5?
+ ALU
- Data bus
- Registers
- Control unit
! The arithmetic and logic unit does calculations and comparisons.
?? Where are the registers?
+ In the processor
- In the monitor
- In main memory
- On the address bus
! They hold the data being used right now.
?? What does memory hold?
+ Programs and data
- Only addresses
- Only the results of sums
- Rules that block traffic
! Each item is stored in a location with its own address.
?? The processor saves a score to memory. What does the data bus carry?
+ The score
- The address
- The location's size
- The name of the program
! The data bus carries the value. The address bus carries where it goes.
`;

BANK['cs-translators'] = String.raw`
?? What does a compiler do?
+ Translates the whole program in one go
- Runs each line as soon as it is translated
- Turns machine code into English
- Draws the design for the program
! It makes machine code that can then run by itself.
?? A program has errors on lines 4 and 9. What does an interpreter report first?
+ Only line 4
- Only line 9
- Both lines together
- Neither line
! It stops at the first error it meets.
?? Which is needed every time a program is interpreted?
+ The interpreter
- A compiler
- A flowchart
- An internet connection
! The code is translated again on every run.
?? Why must a high-level program be translated?
+ Processors only run machine code
- It is too long to store
- It has too many comments
- Users cannot read English
! Machine code is binary, which is all the processor understands.
?? What do users get when a program is compiled?
+ Machine code
- The source code
- Pseudocode
- A list of comments
! The original code stays with the developer.
?? A finished game must run as fast as possible. What should be used?
+ A compiler
- An interpreter
- A flowchart
- A firewall
! A compiled program is already translated, so it runs faster.
`;

BANK['cs-environment'] = String.raw`
?? Which setting turns a forgotten computer off?
+ Power-down settings
- Standby mode
- Monitor brightness
- Screen resolution
! They shut it down after it has been unused for a set time.
?? A laptop wakes in two seconds when you touch a key. What was it in?
+ Standby mode
- A full shut down
- Bright screen mode
- An infinite loop
! Standby uses a little power so that the computer can wake quickly.
?? What is a disadvantage of standby?
+ It still uses some power
- It deletes your work
- It uses more power than normal
- It takes hours to wake up
! Standby is low power, but it is not off.
?? Which answer explains best how to save energy?
+ Dim the monitor so it uses less power
- Turn it down
- Use the computer in a more careful way
- Buy a bigger monitor so it is easier to see
! It says what to change and how that saves energy.
?? A monitor turns off after 5 minutes without use. What does this save?
+ Electricity
- Storage space
- Time
- Memory
! A screen that is off needs far less power.
?? Which change uses more energy, not less?
+ Raising the screen brightness
- Using standby at lunch time
- Shutting down at 4 pm
- Turning off a monitor that nobody needs
! A brighter screen needs more electricity.
`;

BANK['cs-firewalls'] = String.raw`
?? What does a firewall check?
+ Network traffic
- The spelling in files
- Screen brightness
- Paper records
! It monitors data going in and out.
?? Which tool looks for harmful files on a computer?
+ Anti-virus software
- A firewall
- Encryption
- An interpreter
! A firewall controls traffic. Anti-virus software searches files.
?? A hidden program tries to send your photos out. What can a firewall do?
+ Block it
- Nothing, as it is going out
- Delete the photos
- Encrypt the photos for you
! Firewalls check traffic in both directions.
?? What can a firewall be?
+ A program or a device
- Only a program
- Only a device
- A law about data
! It can protect one computer or a whole network.
?? A web page that you asked for arrives. What will a firewall usually do?
+ Let it through
- Block it
- Scramble it
- Make a copy of it
! You requested it, so it fits the rules.
?? Which job is not done by a firewall?
+ Scrambling messages
- Checking traffic
- Blocking hackers
- Following rules
! Scrambling data is encryption.
`;

BANK['cs-encryption'] = String.raw`
?? What is the scrambled version of a message called?
+ Ciphertext
- Plaintext
- Hypertext
- Machine code
! Plaintext is the original message.
?? What is plaintext?
+ The original message
- The scrambled message
- The key
- A message with no pictures in it
! Encryption turns plaintext into ciphertext.
?? Which address shows that data is sent encrypted?
+ ~https://shop.example~
- ~http://shop.example~
- ~ftp://shop.example~
- ~http://shop.example/safe~
! The s in https shows that the connection is encrypted.
?? Which statement is true?
+ Encrypted data can still be intercepted
- Encrypted data can never be copied
- Encryption removes viruses from files
- Encryption works with no key
! It can be taken, but not understood without the key.
?? Why should online banking use encryption?
+ To keep account details private
- To make pages load faster
- To stop power being wasted
- To check that all the sums are correct
! Anyone who intercepts the details cannot read them.
?? Each letter in CAB moves 1 place along the alphabet. What is the ciphertext?
+ DBC
- BZA
- CAB
- DAC
! C becomes D, A becomes B and B becomes C.
`;

BANK['ddd-requirements'] = String.raw`
?? "A query to sort dogs by age." What kind of requirement is this?
+ Functional
- End-user
- Legal
- Personal
! It says what the database must do.
?? Which of these did an end user of the database ask for?
+ Staff want to find small dogs quickly
- A query that sorts dogs by the arrived field
- A query that updates the fee field
- A table called Centre with four fields
! It says what people want to be able to do.
?? What is a database?
+ An organised collection of data
- A list of websites
- A program that draws charts
- A law about storing data
! Data is organised so that it is easy to search and sort.
?? "Visitors want to see cheap dogs first." Which functional requirement matches?
+ A query that sorts by fee
- A query that deletes dogs
- A query that sorts by name
- A new table for visitors
! Cheapest first means sorting by fee.
?? Who are the end users of the dog centre database?
+ Staff and visitors
- The dogs
- Only the developers
- The people who made SQL
! End users are the people who will use the finished database.
?? Staff want to correct a dog's age. What must the database be able to do?
+ Update a record
- Sort the records
- Delete the table
- Count the fields
! The functional requirement is a query that updates a record.
`;

BANK['ddd-gdpr'] = String.raw`
?? A club keeps using members' old phone numbers after being told the new ones. Which rule is broken?
+ Data must be accurate
- Data must be held securely
- Data must be limited
- Data must have a declared purpose
! Personal data has to be correct and up to date.
?? A bike shop asks for your religion before it fixes a puncture. Which rule is broken?
+ Limited to what is needed
- Held securely
- Kept accurate and up to date
- Not kept too long
! The shop does not need that detail for the job.
?? A memory stick of patient names is left in a café. Which rule is broken?
+ Held securely
- Kept accurate
- Limited to what is needed
- Used for the declared purpose
! Personal data must be protected from people who should not see it.
?? What is personal data?
+ Data about a real person
- Data in a private folder
- Data that costs money
- Data about a company's products
! UK GDPR protects data about people.
?? What does being transparent mean?
+ Telling people what you collect and why
- Showing everyone's data to the public
- Using a clear font on forms
- Deleting data once a week
! People should know how their data is used.
?? A gym deletes the details of people who left years ago. Which rule is it following?
+ Not kept too long
- Kept accurate
- Held securely
- Used for the declared purpose
! Data should go when it is no longer needed.
`;

BANK['ddd-erd'] = String.raw`
?? What does an entity become when the database is built?
+ A table
- A field
- A record
- A query
! Attributes become the fields.
?? What does an attribute become when the database is built?
+ A field
- A table
- A database
- A record
! The Dog entity has attributes such as name and age.
?? How is a foreign key shown on the diagram?
+ With an asterisk
- With an underline
- In capital letters
- With a circle
! Primary keys are underlined.
?? One school has many pupils. Which end has the crow's foot?
+ Pupil
- School
- Both ends
- Neither end
! The crow's foot goes at the many side.
?? One museum holds many paintings. Where does museumID go as a foreign key?
+ In Painting
- In Museum
- In both tables
- In neither table
! The foreign key goes on the many side.
?? Why split data into two linked tables?
+ To avoid repeating data
- To make more records
- To hide the primary keys
- To remove the need for queries
! Each centre's details are stored once and not in every dog's record.
`;

BANK['ddd-data-dictionary'] = String.raw`
?? Which validation suits "age must be 0 to 20"?
+ Range
- Presence check
- Field length
- Restricted choice
! A range check sets the lowest and highest number.
?? Which type suits a field called hasPassport?
+ Boolean
- text
- number
- date
! There are only two answers, true or false.
?? A name cannot be left blank. Which validation is this?
+ Presence check
- Range
- Restricted choice
- Field length
! It makes sure that something is entered.
?? What does a size of 20 mean for a text field?
+ It holds up to 20 characters
- It holds exactly 20 words
- It holds numbers up to 20
- The table has 20 records in it
! Size is the maximum number of characters.
?? A member code must have exactly 6 characters. Which validation is this?
+ Field length
- Range
- Presence check
- Restricted choice
! It checks how many characters are entered.
?? Which type suits a field that stores 09:30?
+ time
- number
- Boolean
- date
! It is a time of day.
`;

BANK['ddd-query-design'] = String.raw`
?? "Show the oldest dogs first." Which sort is needed?
+ age, descending
- age, ascending
- name, descending
- arrived, descending
! Oldest first means the largest age comes first.
?? "Show the name and fee of large dogs." What is the search criterion?
+ size = "Large"
- name, fee
- Dog
- fee, ascending
! The search criteria choose which records are shown.
?? "Show the name and town of each dog." Which tables are needed?
+ Dog and Centre
- Dog only
- Centre only
- Town and Name
! name is in Dog and town is in Centre.
?? Names are listed Skye, Moss, Dot, Angus. What order is this?
+ Descending
- Ascending
- Random
- Shortest first
! Z to A is descending.
?? "List dogs in order of name." Which part of the plan is this?
+ Sort order
- Fields
- Tables
- Search criteria
! It says how the results are arranged.
?? "Show the phone number of the Dundee centre." Which field does the user see?
+ phone
- town
- centreID
- Dundee
! town is only used to search. phone is the field that is shown.
`;

BANK['ddd-select'] = String.raw`
?? Which query shows every centre's name?
+ ~SELECT centreName FROM Centre;~
- ~SELECT Centre FROM centreName;~
- ~FROM Centre SELECT centreName;~
- ~SELECT centreName, FROM Centre;~
! The field comes after SELECT and the table comes after FROM.
?? What is the result of a query called?
+ An answer table
- A primary key
- A data dictionary
- A record sheet
! It shows the fields and rows that you asked for.
?? What decides the order of the columns in the answer?
+ The order after SELECT
- The alphabet
- The order in the table
- The order of the table names
! Fields appear in the order that you list them.
?? What should a query end with?
+ A semicolon
- A colon
- A comma
- A star
! The semicolon marks the end of the statement.
?? What is missing from ~SELECT name breed FROM Dog;~?
+ A comma
- A star
- A full stop
- A bracket
! Put a comma between field names.
?? Dog has 12 records. How many rows does ~SELECT name FROM Dog;~ give?
+ 12
- 1
- 4
- 9
! With no condition, every record is shown.
`;

BANK['ddd-where'] = String.raw`
?? Which line finds dogs that cost less than £100?
+ ~WHERE fee < 100~
- ~WHERE fee > 100~
- ~WHERE fee < "£100"~
- ~WHERE Dog < 100~
! fee is a number, so it has no quotation marks and no pound sign.
?? You want the collies and the spaniels. Which word joins the conditions?
+ OR
- AND
- BY
- SET
! No dog is both breeds, so AND would find nothing.
?? Which value needs quotation marks in SQL?
+ Glasgow
- 45
- TRUE
- 7
! Text needs quotation marks. Numbers and Booleans do not.
?? Which line finds small dogs over 5?
+ ~WHERE size = "Small" AND age > 5~
- ~WHERE size = "Small" OR age > 5~
- ~WHERE size = Small AND age > 5~
- ~WHERE size > 5 AND age = "Small"~
! Both conditions must be true for the same dog.
?? Three dogs are aged 4, 5 and 6. How many match ~WHERE age > 4~?
+ 2
- 1
- 3
- 0
! 5 and 6 are greater than 4. The dog aged 4 is not.
?? Which line finds dogs that are not good with kids?
+ ~WHERE goodWithKids = FALSE~
- ~WHERE goodWithKids = "No"~
- ~WHERE goodWithKids = "FALSE"~
- ~WHERE FALSE~
! A Boolean field is TRUE or FALSE, with no quotation marks.
`;

BANK['ddd-order-by'] = String.raw`
?? Which line shows names from A to Z?
+ ~ORDER BY name ASC~
- ~ORDER BY name DESC~
- ~SORT BY name ASC~
- ~ORDER name BY ASC~
! ASC is short for ascending.
?? Fees are 60, 150 and 95. What does ~ORDER BY fee DESC~ show?
+ 150, 95, 60
- 60, 95, 150
- 60, 150, 95
- 95, 150, 60
! Descending goes from large to small.
?? Which two words sort the results of a query?
+ ORDER BY
- SORT BY
- WHERE BY
- ARRANGE IN
! ORDER BY goes at the end.
?? Fern and Rory are both 4. Who comes first with ~ORDER BY age ASC, name ASC~?
+ Fern
- Rory
- Whoever was added last
- Whoever has the larger fee
! The ages tie, so the names decide.
?? What does ~ORDER BY arrived ASC~ put first?
+ The earliest arrival
- The latest arrival
- The oldest dog
- The first name in the alphabet
! For dates, ascending means oldest date first.
?? Which line shows the oldest dogs first, then A to Z by name?
+ ~ORDER BY age DESC, name ASC~
- ~ORDER BY age ASC, name DESC~
- ~ORDER BY name ASC, age DESC~
- ~ORDER BY age DESC AND name ASC~
! The main sort comes first, and a comma separates the two.
`;

BANK['ddd-joins'] = String.raw`
?? Which line joins Dog and Centre?
+ ~Dog.centreID = Centre.centreID~
- ~Dog.dogID = Centre.centreID~
- ~Dog.name = Centre.centreName~
- ~Dog = Centre~
! The foreign key in Dog matches the primary key in Centre.
?? 5 dogs and 3 centres are used with no join. How many rows are shown?
+ 15
- 8
- 5
- 3
! Every dog is matched with every centre: 5 × 3 = 15.
?? What is a join that matches equal key values called?
+ An equi-join
- A foreign key
- A sort order
- A presence check
! Equi means equal.
?? A query shows a dog's name and its centre's phone number. Why does it need a join?
+ The fields are in two tables
- phone is a text field
- There are only two fields
- The results must be in name order
! name is in Dog and phone is in Centre.
?? After the join, how do you add another condition?
+ With AND
- With a second WHERE
- With a comma
- With a second FROM
! There is only one WHERE, so add more conditions with AND.
?? What goes between the table name and the field name in ~Dog.centreID~?
+ A full stop
- A comma
- An equals sign
- A space
! It says which table the field comes from.
`;

BANK['ddd-insert'] = String.raw`
?? Which line starts to add a new dog?
+ ~INSERT INTO Dog~
- ~INSERT Dog INTO~
- ~ADD INTO Dog~
- ~UPDATE Dog~
! INSERT INTO is followed by the name of the table.
?? In what order do you list the values?
+ The same order as the fields
- Alphabetical order
- Text first, then all the numbers
- Any order you like
! Each value goes into the matching field.
?? What stops a foreign key pointing to a record that does not exist?
+ Referential integrity
- A presence check
- A sort order
- A restricted choice check
! Every foreign key must match a primary key that exists.
?? Which value in an INSERT for Dog needs quotation marks?
+ Mackie
- 13
- 2
- TRUE
! It is text. Numbers and Booleans are written without them.
?? You name only some of the fields in an INSERT. What happens to the rest?
+ They are left empty
- They are deleted from the table
- They all become 0
- They copy the last record
! Any field that you leave out has no value.
?? The centres are C1 to C4. Which centreID will be accepted for a new dog?
+ C3
- C5
- C0
- 3
! The value must match a primary key in the Centre table.
`;

BANK['ddd-update-delete'] = String.raw`
?? Which word gives the new value in an UPDATE?
+ SET
- VALUES
- INTO
- FROM
! UPDATE names the table, SET gives the value and WHERE picks the records.
?? What does ~DELETE FROM Dog;~ remove?
+ Every record in Dog
- Only the first dog
- The dogID field
- Nothing, as there is no WHERE
! With no WHERE line, all of the records are removed.
?? Which command removes one dog safely?
+ ~DELETE FROM Dog WHERE dogID = 5;~
- ~DELETE FROM Dog;~
- ~DELETE dogID = 5 FROM Dog;~
- ~UPDATE Dog WHERE dogID = 5;~
! The primary key makes sure that only one record matches.
?? How do you change two fields in one UPDATE?
+ Put a comma between them
- Put the word AND between them
- Write SET twice
- Write WHERE twice
! For example, SET age = 5, fee = 130.
?? A dog has turned 6. Which command should staff use?
+ UPDATE
- INSERT
- SELECT
- DELETE
! The record already exists, so its age is changed.
?? What does this do?
UPDATE Dog
SET fee = 50
WHERE age > 8;
+ Sets the fee of dogs over 8 to 50
- Adds 50 to the fee of dogs over 8
- Sets the fee of every dog to 50
- Sets the age of dogs over 8 to 50
! WHERE limits the change to dogs with an age over 8.
`;

BANK['ddd-testing'] = String.raw`
?? The expected and actual answer tables are the same. What does this show?
+ The query passed the test
- The query needs a join
- The query has no WHERE line
- The data is out of date
! A match means that the output is what you planned.
?? A query on one table shows too many rows. Which line should you check first?
+ WHERE
- SELECT
- ORDER BY
- FROM
! WHERE decides which rows are included.
?? A query should show name and age, but shows name and fee. Which line is wrong?
+ SELECT
- WHERE
- ORDER BY
- FROM
! SELECT chooses the fields.
?? "Dogs costing £80 or less" uses ~fee < 80~. Which dog is missed?
+ One costing £80
- One costing £79
- One costing £81
- One costing £45
! < leaves out 80 itself.
?? The database does everything the requirements ask for. What can you say about it?
+ It is fit for purpose
- It needs no primary keys
- It is not accurate
- It is readable
! It meets all of its requirements.
?? A list should go from cheapest to dearest, but it is the wrong way round. What is the fix?
+ Change DESC to ASC
- Change AND to OR
- Add a second table
- Remove the WHERE line
! Cheapest first is ascending order.
`;

BANK['wdd-requirements'] = String.raw`
?? "Every page must link to the home page." What kind of requirement is this?
+ Functional
- End-user
- Legal
- Neither
! It says what the site must have.
?? Which is an end-user requirement for a museum site?
+ Families want to see ticket prices
- The site must have a page of prices
- The site must use PNG images
- Each page must have a title
! It says what visitors want to be able to do.
?? Visitors want to hear a band's songs. Which functional requirement matches?
+ An audio file with controls
- A photo of the band
- A page with the words of each song
- A link to the home page
! Controls let visitors play the audio.
?? Whose needs do end-user requirements describe?
+ Visitors to the site
- The web browser
- The people who code the site
- The search engine
! They say what the people using the site want to do.
?? When should you check the site against its requirements again?
+ At the evaluation stage
- Before the analysis stage
- While choosing a font
- Never
! A site is fit for purpose if it meets all of them.
?? A swimming pool site is for tourists. What would they most likely want?
+ Directions to the pool
- The staff rota
- The HTML code
- The cost of making the site
! Content should match what the users need.
`;

BANK['wdd-structure'] = String.raw`
?? What does each box in a navigation structure show?
+ A page
- A link
- An image
- A visitor
! The arrows between the boxes are the links.
?? What is a link between two pages of the same site called?
+ Internal
- External
- Absolute
- Vertical
! External links go to other websites.
?? A page links to a train company's website. How is it usually drawn?
+ A one-way arrow
- A two-way arrow
- A dotted box
- No arrow
! The other site does not link back.
?? Home links to 4 pages and each links back. How many two-way arrows are there?
+ 4
- 8
- 5
- 1
! Each two-way arrow covers the link there and the link back.
?? Shop has an arrow to Basket, but not the other way. What is true?
+ Basket has no link to Shop
- Shop has no link to Basket
- Basket is an external site
- Both pages link to each other
! The arrow only goes from Shop to Basket.
?? When is the navigation structure drawn?
+ In the design stage
- In the testing stage
- After the site is published
- In the evaluation stage
! It is a plan for how the pages link together.
`;

BANK['wdd-wireframes'] = String.raw`
?? What should a wireframe say about each image?
+ Its file format
- Its price
- Who will look at it
- How many times it is clicked
! Label the media, such as forest.jpg.
?? Who tries out a low-fidelity prototype?
+ Users
- Web browsers
- Search engines
- Nobody
! People test the design before it is built.
?? What is a low-fidelity prototype often made from?
+ Paper
- HTML and CSS
- Finished photos
- JavaScript
! Paper is quick and cheap to change.
?? Every page has the same fonts and colours. What is this called?
+ Consistency
- Compression
- Transparency
- Resolution
! It makes the pages feel like one site.
?? Which belongs on a web page wireframe?
+ The position of the links
- The number of visitors
- The CSS code
- The results of each test
! A wireframe shows where each item goes.
?? Which of these is made first?
+ Wireframe
- Low-fidelity prototype
- HTML code
- External stylesheet
! Prototypes are made from wireframes, and coding comes later.
`;

BANK['wdd-copyright'] = String.raw`
?? When does a photo get copyright protection?
+ As soon as it is taken
- When it is put online
- When it is sold
- After a form is filled in
! Protection is automatic.
?? You find a song online with no name on it. Can you use it on your site?
+ Not without permission
- Yes, as it has no name
- Yes, if you cut it in half
- Yes, if you credit the search engine
! Someone made it, so they own it.
?? Which of these can you always put on your website?
+ A photo you took of a tree
- A photo from a search engine
- A clip you recorded from TV
- A paragraph from another website
! You own the work that you create.
?? What does a licence do?
+ Sets how you may use the work
- Makes you the owner of the work
- Removes the creator's name
- Makes the file smaller
! It gives permission, and you must follow its rules.
?? Which law protects a drawing on a website?
+ Copyright, Designs and Patents Act
- UK GDPR
- Computer Drawings and Pictures Act
- Website Design Law
! It protects text, graphics, video and audio.
?? You draw a cartoon. A shop uses it without asking. What have they done?
+ Broken copyright law
- Broken UK GDPR
- Nothing wrong
- Used a licence
! The cartoon is yours, so they needed permission.
`;

BANK['wdd-file-formats'] = String.raw`
?? Which format suits a full-colour badge with a see-through background?
+ PNG
- GIF
- JPEG
- MP3
! PNG has millions of colours and allows transparency.
?? How many colours can a GIF have?
+ Up to 256
- Only 2
- Up to 16.7 million
- Up to 8
! GIF uses 8 bits for each pixel.
?? Which format is best for recording in a studio before editing?
+ WAV
- MP3
- GIF
- PNG
! WAV is usually uncompressed, so the quality is very high.
?? Which image format cannot be transparent?
+ JPEG
- PNG
- GIF
- They all can
! JPEG has no transparent areas, so a white box may show.
?? What does compression do to a file?
+ Makes it smaller
- Makes it louder
- Makes it brighter
- Makes it safer
! Some types of compression also lose a little quality.
?? Which of these is a sound format?
+ MP3
- PNG
- JPEG
- GIF
! The other three are image formats.
`;

BANK['wdd-file-size'] = String.raw`
?? What is resolution?
+ The number of pixels
- The number of bits for each pixel
- The number of colours
- The number of samples each second
! More pixels show finer detail.
?? What is sampling rate?
+ How often sound is measured each second
- How loud the sound is
- How long the sound lasts in seconds
- How many sounds are saved on the page
! More samples give a more accurate copy.
?? A photo changes from 24-bit to 8-bit colour. What happens?
+ The file gets smaller
- The file gets larger
- It gains more pixels
- Nothing changes
! There are fewer bits for each pixel, and fewer colours.
?? How many colours does 8-bit colour depth allow?
+ 256
- 8
- 16
- 16.7 million
! 8 bits give 2 to the power of 8, which is 256.
?? A song is saved at a lower sampling rate. What happens?
+ Smaller file, poorer quality
- Smaller file, better quality
- Larger file, poorer quality
- Larger file, better quality
! There are fewer samples to store, so it is a less accurate copy.
?? Which change makes a photo load faster?
+ Lower its resolution
- Raise its resolution
- Raise its colour depth
- Rename the file
! Fewer pixels means a smaller file.
`;

BANK['wdd-first-page'] = String.raw`
?? Where does the title tag go?
+ Inside the head
- Inside the body
- After the closing html tag
- Before the opening html tag
! The head holds information about the page.
?? What is put around the name of a tag?
+ Angle brackets
- Round brackets
- Quotation marks
- Curly brackets
! For example, <p>.
?? Which code is an opening tag?
+ ~<head>~
- ~</head>~
- ~(head)~
- ~head>~
! An opening tag has both angle brackets and no slash.
?? What is missing from ~<title>Puffins~?
+ The closing tag
- The opening tag
- An angle bracket
- A full stop
! Add </title> after the word.
?? What does the head hold?
+ Information about the page
- The largest text on the page
- The pictures on the page
- The last line of the page
! Visitors do not see it on the page itself.
?? Why do people indent the lines inside a tag?
+ It shows what is inside what
- The browser needs the spaces
- It makes the text bigger
- It moves the text on the page
! The browser ignores the spaces. They help people to read the code.
`;

BANK['wdd-text'] = String.raw`
?? Which heading is the smallest by default?
+ h6
- h1
- h5
- h3
! Headings go from h1, the largest, to h6.
?? Which tag should "Opening times" use as a section heading under the h1?
+ ~<h2>~
- ~<p>~
- ~<title>~
- ~<head>~
! h2 is one level below the main heading.
?? A page has two paragraphs. How many opening p tags are there?
+ 2
- 1
- 3
- 4
! Each paragraph has its own opening and closing tag.
?? What makes the browser start a new line for text?
+ A new p tag
- Pressing Enter in the code
- A full stop
- Five spaces
! The browser follows the tags and not the line breaks in the code.
?? How many levels of heading are there?
+ 6
- 3
- 2
- 10
! They go from h1 to h6.
?? Which code makes two separate paragraphs?
+ ~<p>Hi</p><p>Bye</p>~
- ~<p>Hi Bye</p>~
- ~<p>Hi</p>Bye<p>~
- ~<p>Hi<p>Bye~
! Each paragraph has its own pair of tags.
`;

BANK['wdd-links'] = String.raw`
?? Which tag makes a hyperlink?
+ ~<a>~
- ~<link>~
- ~<href>~
- ~<url>~
! a is short for anchor.
?? Which is a relative address?
+ ~prices.html~
- ~https://prices.example~
- ~http://www.shop.example~
- ~https://shop.example/a.html~
! It has only the file name, because the page is on the same site.
?? Which link is correct?
+ ~<a href="menu.html">Menu</a>~
- ~<a src="menu.html">Menu</a>~
- ~<a href="Menu">menu.html</a>~
- ~<href a="menu.html">Menu</href>~
! The address goes in href, and the words go between the tags.
?? You link to a bus company's website. Which address do you need?
+ Absolute
- Relative
- Internal
- Nested
! An external link needs the full web address.
?? map.html is in a folder called info. What should href be?
+ ~info/map.html~
- ~map.html/info~
- ~info map.html~
- ~map/info.html~
! Write the folder, then a slash, then the file name.
?? Why use relative addresses for your own pages?
+ They still work if the site moves
- They load the images first
- They make the text blue
- They stop other people from visiting
! The file name stays the same, even if the web address changes.
`;

BANK['wdd-media'] = String.raw`
?? Which tag shows a picture?
+ ~<img>~
- ~<pic>~
- ~<image>~
- ~<photo>~
! It uses src to say which file to show.
?? Why does this picture not show? The file is called dog.png.
<img src="dog.jpg">
+ The file ending is wrong
- img needs a closing tag
- src should be href
- The width has been left out
! The name in src must match the file exactly.
?? What does ~width="200"~ do to an image?
+ Sets how wide it is shown
- Sets how tall it is shown
- Shows it 200 times
- Shows it for 200 seconds
! If you set only the width, the image keeps its shape.
?? What is img short for?
+ Image
- Imagine
- In message
- Important
! It is the tag that shows a picture.
?? Which code makes a picture 90 pixels wide?
+ ~<img src="a.jpg" width="90">~
- ~<img src="a.jpg" wide="90">~
- ~<img src="a.jpg, 90">~
- ~<img width="a.jpg" src="90">~
! width is its own attribute, after a space.
?? You set both the width and the height of a photo. What might happen?
+ It looks squashed
- It is not shown
- It is shown twice
- It loses its colours
! Set only one, and the picture keeps its shape.
`;

BANK['wdd-lists'] = String.raw`
?? Which tag makes a list with bullet points?
+ ul
- ol
- li
- bl
! ul is short for unordered list.
?? What does li stand for?
+ List item
- Line item
- Large image
- Link in
! It goes around each item in the list.
?? Which list should be ordered?
+ The top ten songs
- Types of tree
- Sandwich fillings
- Things to pack for a trip
! A top ten depends on the order.
?? What does the browser show before the second item in an ol?
+ 2.
- A bullet
- 1.
- Nothing
! An ordered list numbers its items for you.
?? Which code makes one bullet point correctly?
+ ~<ul><li>Tea</li></ul>~
- ~<li><ul>Tea</ul></li>~
- ~<ul>Tea</ul>~
- ~<ol><li>Tea</li></ol>~
! The li goes inside the ul. An ol would show a number.
?? You swap ol for ul around a recipe. What changes?
+ Numbers become bullets
- Bullets become numbers
- The items are deleted
- The items go in reverse order
! The items stay the same, but the numbers go.
`;

BANK['wdd-css-intro'] = String.raw`
?? What does CSS control?
+ How a page looks
- What a page is called
- Where a page is stored
- Who can see a page
! HTML gives the content and CSS gives the style.
?? What goes at the end of each property line?
+ A semicolon
- A colon
- A comma
- A hash
! The colon goes in the middle, between property and value.
?? In ~p {color: green;}~, what is green?
+ The value
- The selector
- The property
- The tag
! color is the property, and green is its value.
?? What goes around the instructions in a CSS rule?
+ Curly brackets
- Round brackets
- Angle brackets
- Quotation marks
! For example, h1 { color: green; }
?? Which tags hold an internal stylesheet?
+ ~<style>~ and ~</style>~
- ~<css>~ and ~</css>~
- ~<rule>~ and ~</rule>~
- ~<title>~ and ~</title>~
! They go inside the head.
?? Why does ~h1 {colour: teal;}~ not work?
+ The property is misspelled
- teal is not a colour
- h1 is not a selector
- The brackets are the wrong shape
! CSS uses American spelling, color.
`;

BANK['wdd-css-properties'] = String.raw`
?? Which property makes text larger?
+ font-size
- font-family
- text-size
- text-align
! For example, font-size: 24px.
?? Which property sets the colour behind an element?
+ background-color
- color
- behind-text-color
- fill-color
! color on its own changes the text.
?? Which rule makes paragraphs navy?
+ ~p {color: navy;}~
- ~p {colour: navy;}~
- ~p {navy: color;}~
- ~p = {color navy}~
! Use American spelling, a colon and a semicolon.
?? Which value of ~text-align~ puts text in the middle?
+ ~center~
- ~middle~
- ~centre~
- ~half~
! CSS uses the American spelling, center.
?? What does ~body {background-color: ivory;}~ change?
+ The background of the page
- The colour of the text in every paragraph
- The colour of the first heading
- The typeface of the page
! The body is the whole visible page.
?? Which rule sets both the size and the typeface of h2?
+ ~h2 {font-size: 20px; font-family: Arial;}~
- ~h2 {size: 20px; type: Arial;}~
- ~h2 {font-size: Arial; font-family: 20px;}~
- ~h2 {font-size = 20px; font-family = Arial;}~
! Give each property its own value, and end each with a semicolon.
`;

BANK['wdd-css-selectors'] = String.raw`
?? What does a hash mean in a CSS selector?
+ An ID
- A class
- A comment
- An element
! A full stop means a class.
?? Which HTML matches the selector ~.sale~?
+ ~<p class="sale">~
- ~<p id="sale">~
- ~<sale>~
- ~<p class=".sale">~
! The full stop is only used in the CSS, and not in the HTML.
?? What does ~h2 {color: teal;}~ style?
+ Every h2 on the page
- Only the first h2
- Everything with class="h2"
- The second heading
! An element selector styles all of the elements of that type.
?? One banner on the page needs its own style. Which selector suits it best?
+ ID
- Element
- Class
- Title
! An ID is for one element that appears once.
?? Which CSS rule styles only ~<div id="menu">~?
+ ~#menu { }~
- ~.menu { }~
- ~menu { }~
- ~div.menu { }~
! The hash selects the element with that ID.
?? A page has 6 paragraphs, and 2 have class="new". How many does ~.new { }~ style?
+ 2
- 6
- 1
- 4
! Only the elements with that class are styled.
`;

BANK['wdd-mouse-events'] = String.raw`
?? Which event happens when the pointer leaves an element?
+ onmouseout
- onmouseover
- onmouseoff
- onmouseleft
! onmouseover happens when it moves on.
?? What is wrong with ~onmouseover="this.src="b.png""~?
+ The inside quotes should be single
- The word this should be img
- src should be href
- The image file should be a JPEG file
! With double quotes inside double quotes, the browser stops reading too early.
?? Which code changes a picture to cat.png?
+ ~this.src='cat.png'~
- ~this.href='cat.png'~
- ~src.this='cat.png'~
- ~this.style='cat.png'~
! src holds the file that the image shows.
?? Which language is used for mouse events?
+ JavaScript
- SQL
- CSS
- Python
! JavaScript makes the page interactive.
?? A picture swaps from a.jpg to b.jpg, then back. What does onmouseout set src to?
+ a.jpg
- b.jpg
- ab.jpg
- out.jpg
! onmouseout changes it back to the first picture.
?? What does ~this.src='b.png'~ change?
+ The file that the image shows
- The size of the image
- The address of the page
- The name of the image file on the computer
! src is the source of the picture.
`;

BANK['wdd-testing'] = String.raw`
?? Which is a good test of a link?
+ Click it and see which page opens
- Check the size and font of its text
- Count the links on the page
- Look at its colour
! The page that opens should be the one you expected.
?? A video does not play. What should you check first?
+ The file name in its source
- The title of the page
- The font of the heading
- The links on the home page
! A wrong name, folder or file ending stops media from loading.
?? What is wrong with this?
<h1>Welcome<h1>
+ The closing tag has no slash
- h1 needs a capital letter H
- The text is too short
- h1 cannot be used first
! It should end with </h1>.
?? The design puts the logo top left, but the page shows it top right. Which test finds this?
+ Comparing it with the wireframe
- Clicking every link
- Playing the audio
- Checking the spelling of every word
! The wireframe shows the position of each item.
?? Which problem is about consistency?
+ One page has different colours
- One link opens the wrong page
- One photo is missing
- One video has no sound
! All pages should share the same fonts, colours and layout.
?? A sound is on the page, but there is no play button. What should you check?
+ The word controls
- The href of the link
- The title tag
- The background-color property
! Without controls, visitors cannot play the sound.
`;

BANK['sdd-comments'] = String.raw`
?? What is a comment for?
+ To explain the code to people
- To make the code run faster
- To display a message to the user
- To mark a line that has an error in it
! Python ignores comments. People read them.
?? What is displayed?
# print("One")
print("Two")
+ Two
- One
- One then Two
- Nothing
! The first line starts with #, so it is a comment.
?? Which symbol starts a comment in Python?
+ ~#~
- ~*~
- ~=~
- ~"~
! Python skips everything after the hash on that line.
?? What is displayed?
print("Tea")  # print("Milk")
+ Tea
- Milk
- Tea Milk
- An error
! Python ignores the part of the line after the hash.
?? What does white space do to a program?
+ Makes it easier to read
- Makes it run faster
- Adds blank lines to the output
- Stops it from working
! Blank lines in the code change nothing on the screen.
?? You want to stop one line from running, but keep it for later. What should you do?
+ Put # in front of it
- Put quotation marks round it
- Move it to the end of the program
- Leave a blank line above it
! The hash turns the line into a comment. Take it away to bring the line back.
`;

BANK['sdd-how-many-variables'] = String.raw`
?? A program asks for a pupil's name and 1 test mark, then displays both. How many variables does it need?
+ 2
- 1
- 3
- 0
! One for the name and one for the mark. Nothing is worked out.
?? Which starting value suits a string?
+ ~""~
- ~0~
- ~False~
- ~0.0~
! Two quotation marks with nothing between them make an empty string.
?? A bus driver enters the number of adults and the number of children. The program shows the total. Which value is worked out?
+ The total
- The adults
- The children
- The driver's name
! The other two are typed in. All three need a variable.
?? ~lights_on = False~ sets up which type of variable?
+ Boolean
- String
- Integer
- Real
! False has no quotation marks, so it is a Boolean.
?? A program stores the number of eggs in a box. Which line sets it up best?
+ ~eggs = 0~
- ~eggs = ""~
- ~eggs = 0.0~
- ~eggs = False~
! Eggs are counted in whole numbers, so start with an integer.
?? A price never changes in a program. Why give it a name such as ~ticket_price~?
+ It is easier to read and update
- The program will not run without it
- It lets the user type the price in
- It turns the price into a string
! You could type the number in the sum, but a name says what it is.
`;

BANK['sdd-casting'] = String.raw`
?? What does ~float("2.5")~ give?
+ 2.5
- 2
- 3
- "2.5"
! float turns the text into a real number.
?? Which input should stay as a string?
+ A phone number
- A height in metres
- A number of goals
- A price in pounds
! You never do sums with it, and a number would lose the 0 at the start.
?? Which line stores a real number from the user?
+ ~h = float(input("Height: "))~
- ~h = input("Height: ")~
- ~h = int(input("Height: "))~
- ~h = input(float("Height: "))~
! float changes the text that was typed into a real number.
?? The user types 6. What is displayed?
n = int(input("Number: "))
print(n + 1)
+ 7
- 61
- 6
- n + 1
! int changes the text to a whole number, so 6 + 1 is worked out.
?? What is wrong with ~age = int(input("Age: ")~?
+ A closing bracket is missing
- int should be float
- The prompt needs two colons
- input should come before int
! Two brackets are opened, so two must be closed.
?? The user types 2.5. Which line would cope with it?
+ ~x = float(input())~
- ~x = int(input())~
- ~x = float(int(input()))~
- ~float(x) = input()~
! int cannot convert the text 2.5, but float can.
`;

BANK['sdd-indentation'] = String.raw`
?? x is 9. What is displayed?
if x > 5:
    print("P")
print("Q")
+ P Q
- P
- Q
- Nothing
! P is shown because 9 > 5. Q is outside the if, so it is always shown.
?? Which key puts in an indent of four spaces here?
+ Tab
- Shift
- Escape
- Caps Lock
! Press Tab once for each level.
?? How many spaces come before a line inside an if that is inside another if?
+ 8
- 4
- 2
- 6
! It is two levels in, with four spaces for each.
?? A message should always be shown, but it only shows when an if is true. What is the fix?
+ Move it to the left edge
- Indent it by four more spaces
- Put a colon after it
- Add a second if above it
! At the left edge, the line is outside the if.
?? x is 2. What is displayed?
if x > 5:
    print("Big")
else:
    print("Small")
    print("Tiny")
+ Small Tiny
- Big
- Small
- Big Small Tiny
! Both lines are indented under else, so both run.
?? There are two ifs, one inside the other. How do you show which one an else belongs to?
+ Line it up with that if
- Put the name of the if after it
- Leave a blank line above it
- Always put it at the left edge
! The else has the same indent as its own if.
`;

BANK['sdd-else-if'] = String.raw`
?? t is 15. What is displayed?
if t < 10:
    print("Cold")
elif t < 20:
    print("Mild")
else:
    print("Hot")
+ Mild
- Cold
- Hot
- Mild then Hot
! 15 is not under 10, but it is under 20.
?? How many elif lines can one if have?
+ As many as you like
- Only one
- Exactly two
- None, if there is an else
! Each one has its own condition and colon.
?? Where does else go?
+ After every elif
- Before the first elif
- Between two elif lines
- Above the if
! It comes last and catches everything that is left.
?? Bands are 90 for gold, 50 for silver. Which should be checked first?
+ ~points >= 90~
- ~points >= 50~
- ~points < 50~
- Any of them
! Someone with 95 is also over 50, so check the highest band first.
?? s is 60. What is displayed?
if s >= 50:
    print("Silver")
elif s >= 60:
    print("Gold")
+ Silver
- Gold
- Silver then Gold
- Nothing
! The first condition is true, so Python never reaches the second.
?? Which line asks a second question correctly?
+ ~elif age < 18:~
- ~elif age < 18~
- ~else age < 18:~
- ~elseif age < 18:~
! elif needs a condition and a colon. else has no condition.
`;

BANK['sdd-nested-loops'] = String.raw`
?? What is the outer loop?
+ The one on the outside
- The one that runs fastest
- The one that never ends
- The one with an if in it
! The inner loop sits inside it.
?? How many times is Hi displayed?
for a in range(3):
    for b in range(3):
        print("Hi")
+ 9
- 6
- 3
- 27
! The inner loop runs 3 times for each of 3 outer turns.
?? What is displayed first?
for r in range(2):
    for s in range(2):
        print(r, s)
+ 0 0
- 1 1
- 0 1
- 2 2
! Both loop variables start at 0.
?? A hall has 6 rows of 10 seats. Which loop should be the outer one, to do a row at a time?
+ The loop for rows
- The loop for seats
- Either, it makes no difference
- Neither, use an if
! All the seats in a row are done before the row changes.
?? How many times is B displayed?
for x in range(2):
    for y in range(4):
        print("A")
    print("B")
+ 2
- 8
- 4
- 1
! B is in the outer loop but not the inner one.
?? Do you need nested loops for the National 5 exam?
+ No, they are an extra
- Yes, for every question
- Yes, but only in the web section
- Only for flowcharts
! They go beyond the National 5 course.
`;

BANK['sdd-array-loops'] = String.raw`
?? What is displayed?
a = ["x", "y", "z"]
for i in range(3):
    print(a[i])
+ x y z
- 0 1 2
- a a a
- z y x
! i goes 0, 1, 2 and picks each value in turn.
?? An array has 12 places. Which loop fills all of them?
+ ~for i in range(12):~
- ~for i in range(11):~
- ~for i in range(1, 12):~
- ~for i in range(13):~
! range(12) gives 0 to 11, which are the 12 indexes.
?? What are two arrays that share the same index called?
+ Parallel arrays
- Nested arrays
- Double arrays
- Matching loops
! The same index goes with the same person or thing.
?? Why show ~i + 1~ to the user and not ~i~?
+ People count from 1
- The array starts at 1
- i cannot be displayed
- It makes the loop longer
! i starts at 0, which looks odd to people.
?? What is displayed?
n = ["Al", "Bo"]
g = [7, 9]
for i in range(2):
    print(n[i], g[i])
+ Al 7 Bo 9
- Al Bo 7 9
- Al 9 Bo 7
- 7 9 Al Bo
! Each turn shows the name and number that share an index.
?? The user enters 4, 5 and 6. What is in the array?
a = [0] * 3
for i in range(3):
    a[0] = int(input())
print(a)
+ [6, 0, 0]
- [4, 5, 6]
- [4, 0, 0]
- [6, 6, 6]
! a[0] is replaced each time. It should be a[i].
`;

BANK['sdd-project-quiz'] = String.raw`
?? The score is 2. Which grade is displayed?
if score == 3:
    print("Genius")
elif score >= 1:
    print("Good effort")
else:
    print("Try again")
+ Good effort
- Genius
- Try again
- Genius and Good effort
! 2 is not 3, but it is at least 1.
?? The allowed answers are a, b and c. Which condition finds a wrong key?
+ ~x != "a" and x != "b" and x != "c"~
- ~x != "a" or x != "b" or x != "c"~
- ~x == "a" and x == "b" and x == "c"~
- ~x == "a" or x == "b" or x == "c"~
! It is wrong only if it is none of the three.
?? What are the questions, choices and answers stored in?
+ Three parallel arrays
- One long string
- Three separate programs
- A single Boolean
! The same index gives a question, its choices and its answer.
?? What should you do after you finish each stage?
+ Test it before you go on
- Delete the last stage
- Write the user guide
- Change the player's name
! Then any new problem must be in the next part you add.
`;

BANK['sdd-project-till'] = String.raw`
?? A member's total is £40, with 10% off. What is there to pay?
+ £36
- £30
- £4
- £44
! 10% of 40 is 4, and 40 - 4 = 36.
?? To pay is £7.50 and the customer gives £10. Which line finds the change?
+ ~change = cash - to_pay~
- ~change = to_pay - cash~
- ~change = cash + to_pay~
- ~change = cash / to_pay~
! 10 - 7.50 leaves 2.50.
?? The till asks again until enough cash is given. What does it need?
+ A conditional loop
- A fixed loop
- An array
- A second discount
! Nobody knows how many times it will have to ask.
?? A price must be more than 0. Which condition finds a wrong price?
+ ~price <= 0~
- ~price > 0~
- ~price < 0~
- ~price == 1~
! 0 is not allowed either, so use less than or equal to.
`;

BANK['sdd-project-scores'] = String.raw`
?? What does ~"=" * 5~ make?
+ =====
- =5
- 5
- = = = = =
! Multiplying a string repeats it with no spaces.
?? What does ~int(47 / 10)~ give?
+ 4
- 5
- 4.7
- 7
! 47 / 10 is 4.7, and int throws away the decimal part.
?? names[3] is "Dee". Which line gives Dee's points?
+ ~points[3]~
- ~points[4]~
- ~points["Dee"]~
- ~names[3][3]~
! In parallel arrays, the same index goes with the same person.
?? The scores are 20, 50 and 80. How many are above the average?
+ 1
- 2
- 3
- 0
! The average is 50, and only 80 is more than 50.
`;

BANK['ddd-sql-challenges'] = String.raw`
?? Which command removes the record of a dog that has been rehomed?
+ DELETE
- UPDATE
- SELECT
- INSERT
! DELETE FROM removes a whole record.
?? What is the right order of the lines?
+ SELECT, FROM, WHERE, ORDER BY
- SELECT, WHERE, FROM, ORDER BY
- FROM, SELECT, ORDER BY, WHERE
- SELECT, FROM, ORDER BY, WHERE
! ORDER BY is always last.
?? Which line finds dogs that arrived after 1 May 2026?
+ ~WHERE arrived > "2026-05-01"~
- ~WHERE arrived < "2026-05-01"~
- ~WHERE arrived > 2026-05-01~
- ~WHERE "arrived" > 2026~
! Later dates are greater, and a date goes inside quotation marks.
?? Which command lowers the fee of every terrier to 40?
+ ~UPDATE Dog SET fee = 40 WHERE breed = "Terrier";~
- ~UPDATE Dog SET breed = "Terrier" WHERE fee = 40;~
- ~INSERT INTO Dog VALUES (40, "Terrier");~
- ~UPDATE Dog SET fee = 40;~
! SET gives the new value and WHERE picks the terriers.
?? A join and a choice of two towns are needed. Why put brackets round the two towns?
+ To keep the OR part together
- To sort the towns first
- To make the towns text
- To name the tables
! The join must be true, and one of the two towns must match.
?? You need every field from Centre. Which query is shortest?
+ ~SELECT * FROM Centre;~
- ~SELECT ALL Centre;~
- ~SELECT Centre FROM *;~
- ~SHOW * IN Centre;~
! The star stands for every field.
`;

BANK['wdd-divs'] = String.raw`
?? What is div short for?
+ Division
- Divide by
- Diverse
- Dividend
! It divides a page into parts.
?? A page has two boxes, one after the other. Which order of tags is right?
+ ~<div></div><div></div>~
- ~<div><div></div>~
- ~<div></div></div>~
- ~</div><div></div><div>~
! Close the first box before you open the next.
?? The colour of a box leaks down the whole page. What is missing?
+ A closing div tag
- An opening div tag
- An h2 inside it
- The title tag
! The box never ends, so everything below is inside it.
?? How many closing tags do three divs need?
+ 3
- 1
- 2
- 6
! Every opening div needs its own closing tag.
?? Which tag groups a heading and a paragraph?
+ ~<div>~
- ~<h2>~
- ~<p>~
- ~<group>~
! A div is an invisible box around parts of a page.
?? A div has a yellow background. It holds an h2 and a p. What turns yellow?
+ The area behind both
- Only the heading
- Only the paragraph
- The background of the whole page
! The style covers the whole group.
`;

BANK['wdd-audio-video'] = String.raw`
?? What does ~type="audio/mpeg"~ tell the browser?
+ What kind of file it is
- How loud to play it
- Where the file is stored
- How long the sound lasts
! It is the type for an MP3 file.
?? Where does the source tag go?
+ Between the audio tags
- After the closing audio tag
- Inside the head
- Inside the word controls
! The player needs to know which file to use.
?? A video player should be 400 pixels wide. What do you add?
+ ~width="400"~
- ~size="400"~
- ~controls="400"~
- ~src="400"~
! width works for a video as it does for an image.
?? What is wrong with ~<source href="bell.mp3">~?
+ href should be src
- source needs a closing tag
- bell.mp3 is not a sound
- Nothing is wrong
! Media files are named with src. href is for links.
?? Which file would you use with an audio tag?
+ ~song.mp3~
- ~song.jpg~
- ~song.html~
- ~song.css~
! MP3 is a sound format.
?? Which tag says which file an audio player should use?
+ ~<source>~
- ~<sound>~
- ~<a>~
- ~<filename>~
! source goes inside the audio tag, with src and type.
`;

BANK['wdd-css-external'] = String.raw`
?? A site has 10 pages with internal stylesheets. The heading colour must change. How many pages must be edited?
+ 10
- 1
- 2
- 0
! Each page has its own copy. With an external stylesheet, you would edit one file.
?? What does ~href~ do in a link tag?
+ Gives the name of the CSS file
- Gives the colour of the page
- Makes text for people to click
- Closes the head
! For example, href="styles.css".
?? Which line links a page to ~site.css~?
+ ~<link rel="stylesheet" href="site.css">~
- ~<link rel="stylesheet" src="site.css">~
- ~<a rel="stylesheet" href="site.css">~
- ~<style href="site.css">~
! Use the link tag, with rel and href.
?? A site has 20 pages in one style. Which is best?
+ One external stylesheet
- 20 internal stylesheets
- One internal stylesheet on the home page
- No stylesheet
! One change to the file updates every page.
?? What does an internal stylesheet affect?
+ Only its own page
- Every page on the site
- Only the images
- Only the first heading
! To style more than one page, use an external file.
?? What kind of file is an external stylesheet?
+ ~.css~
- ~.html~
- ~.png~
- ~.style~
! For example, styles.css.
`;

BANK['wdd-mouse-style'] = String.raw`
?? What does this do when the pointer moves over the heading?
<h1 onmouseover="this.style.color='red'">Sale</h1>
+ Turns the heading red
- Turns the page red
- Changes the word to red
- Hides the heading
! this means the heading, and style.color is its text colour.
?? What is ~font-size~ called in JavaScript?
+ ~fontSize~
- ~font-size~
- ~FontSize~
- ~sizeFont~
! Remove the hyphen and give the next letter a capital.
?? Which code makes the background yellow?
+ ~this.style.backgroundColor='yellow'~
- ~this.style.background-color='yellow'~
- ~this.backgroundColor='yellow'~
- ~this.style.color='yellow'~
! Use this.style, then the property with no hyphen.
?? What is missing from ~this.style.fontSize='40'~?
+ px after the number
- A hash before the number
- A hyphen in fontSize
- Nothing is missing
! Sizes need a unit, such as 40px.
?? A heading starts navy and turns red when you point at it. What should onmouseout do?
+ Set the colour to navy
- Set the colour to red
- Set the picture to navy
- Set the size to 0
! It puts the heading back to how it started.
?? Why can you not write ~this.style.font-size~ in JavaScript?
+ The hyphen means take away
- The word font is not allowed
- Sizes cannot be changed
- It needs a full stop at the end
! JavaScript would treat the hyphen as a minus sign.
`;

BANK['wdd-project-skate'] = String.raw`
?? The page needs a photo that is 280 pixels wide. Which tag is right?
+ ~<img src="sunset.jpg" width="280">~
- ~<img src="sunset.jpg" size="280">~
- ~<img href="sunset.jpg" width="280">~
- ~<a href="sunset.jpg" width="280">~
! src names the file and width sets how wide it is.
?? "Parents want to book lessons for their children." What kind of requirement is this?
+ End-user
- Functional
- External
- Technical
! It says what people want to be able to do.
?? Which selector sets the background of the whole skate park page?
+ ~body~
- ~h1~
- ~div~
- ~title~
! Everything that visitors see is inside the body.
?? The audio player shows, but there is no play button. What is missing?
+ The word controls
- The closing body tag
- The width
- The page title
! controls shows the buttons.
`;

BANK['wdd-project-dogs'] = String.raw`
?? Which rule gives the class ~event~ a gold background?
+ ~.event {background-color: gold;}~
- ~#event {background-color: gold;}~
- ~event {background-color: gold;}~
- ~.event {color: gold;}~
! A class starts with a full stop, and background-color is behind the text.
?? Enter links to a map on another website. What type of link is it?
+ External
- Internal
- Relative
- Two-way
! It goes to a different site, so it needs an absolute address.
?? Which rule styles only the shelter note?
+ ~#charity {color: darkred;}~
- ~.charity {color: darkred;}~
- ~p {color: darkred;}~
- ~charity {color: darkred;}~
! The note has an ID, and an ID starts with a hash.
?? Which line in the h1 rule makes the heading 38 pixels?
+ ~font-size: 38px;~
- ~font-size = 38px;~
- ~text-size: 38px;~
- ~font-family: 38px;~
! font-size sets how big the text is, with a colon before the value.
`;

BANK['wdd-first-body'] = String.raw`
?? What does the h in ~<h1>~ stand for?
+ Heading
- HTML
- Head
- Huge
! h1 is the main heading.
?? A page shows its title on the tab, but the page itself is blank. What is likely?
+ The body is empty
- The title is too short
- The head is missing
- The html tag is in the wrong case
! The body holds everything that visitors see.
?? What does ~</h1>~ do?
+ Ends the heading
- Starts the heading
- Makes a smaller heading
- Links to a heading
! The slash shows that it is a closing tag.
?? Which code is nested correctly?
+ ~<body><p>Hi</p></body>~
- ~<body><p>Hi</body></p>~
- ~<p><body>Hi</p></body>~
- ~<body><p>Hi</p><body>~
! Close the inside tag first, then the outside one.
?? A paragraph for visitors to read is missing from the page. Where should it go?
+ Between the body tags
- Between the title tags
- Before the opening html tag
- After the closing html tag
! The body holds everything that the visitor sees.
?? What is the correct order inside html?
+ Head, then body
- Body, then head
- Title, then head
- Body, then title
! The body starts after the head has closed.
`;

BANK['wdd-project-dogs-2'] = String.raw`
?? The list "How to enter" has three steps. How many li tags open?
+ 3
- 1
- 4
- 6
! Each step has its own opening li tag.
?? The link to enter uses ~src="enter.html"~ and does not work. What is the fix?
+ Change src to href
- Change enter.html to a PNG
- Add the word controls
- Close the body tag
! A link holds its address in href.
?? Which file will hold the rules for all eight pages?
+ ~show.css~
- ~index.html~
- ~dog.png~
- ~enter.html~
! An external stylesheet has a name that ends in .css.
?? The picture must react when a visitor points at it. Which language does this?
+ JavaScript
- CSS
- HTML
- SQL
! onmouseover and onmouseout run JavaScript.
`;

BANK['wdd-evaluation'] = String.raw`
?? What does evaluation ask about a website?
+ Does it do the job people asked for?
- Which web browser was used to build it?
- How long did it take to build?
- Who owns its photos?
! You judge the site against its requirements.
?? "The site must link to a bus timetable." The link opens a map. Is this requirement met?
+ No
- Yes, as the link opens a page
- Yes, as a map is useful
- Only if visitors like maps
! The requirement asks for a timetable, and there is not one.
?? A requirement is not met. What should the developer do?
+ Change the page until it is met
- Delete the requirement
- Put the logo in a new place
- Test the other pages again
! Then check the page against the list again.
?? What two things should an evaluation answer have?
+ A decision and a reason
- A title and a heading
- A picture and a link
- A test and a wireframe
! Say if it is fit for purpose, then name the requirement that shows it.
?? "Visitors want to hear the pipe band." Which page meets this?
+ One with an audio player
- One with a photo of the band
- One with a list of songs
- One with the band's name in the title
! Only sound lets visitors hear the band.
?? A site meets 7 of its 8 requirements. Is it fit for purpose?
+ No, one is not met
- Yes, most are met
- Yes, if it looks good
- No, it needs 10 requirements
! It must meet all of its requirements.
`;
