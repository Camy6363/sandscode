// Lesson text. See HOW-TO-EDIT.txt for the markup.
const SDD = String.raw`
@The development process
# How software gets made | process | The six stages, and why teams go round them more than once
Nobody writes a big program in one go. Developers work through **six stages**, and each one has its own job.
:::fig cycle
The process is iterative: you can go back to an earlier stage at any time.
:::
| Stage | What happens |
| Analysis | Work out exactly what the program must do. |
| Design | Plan the solution and the screens before coding. |
| Implementation | Write the code. |
| Testing | Run the program with chosen data to find errors. |
| Documentation | Write guides for the people who use and look after it. |
| Evaluation | Judge how good the finished program is. |
## Iterative means going back
This site starts with implementation, so you can write code straight away. You will meet analysis and design after that, when you have programs of your own to plan.
**Iterative** means that stages are repeated when you learn something new. If testing shows that a total is wrong, you return to implementation to fix it. If the design was the problem, you go back further.
:::sort Which stage is it?
Match each job to its stage.
Drawing a flowchart = Design
Typing the Python code = Implementation
Listing the inputs, processes and outputs = Analysis
Entering 101 when the limit is 100 = Testing
Deciding whether the code is readable = Evaluation
Writing a user guide = Documentation
:::
## Follow one project
A swimming pool wants a program that tells people if they are tall enough for the big slide. Here are the jobs, one for each stage, but jumbled up.
:::sort Put the jobs in order
[order]
Put the jobs in the order that the developer should do them.
Agree that the input is a height in metres
Write the pseudocode
Type the Python code
Enter 1.4 to see if it is allowed
Write a one-page guide for the lifeguards
Judge whether it does everything the pool asked for
:::
**Try it yourself.** Think of a small program that would help you or your family. Say one sentence about it for each of the six stages. You can use it as you work through this topic.
:::exam
During testing, a developer finds that a game awards the wrong number of points. Explain why this shows that the development process is iterative. (2 marks)
===
The developer has to go back to the implementation stage to correct the code (1), and then test the program again (1). Repeating earlier stages like this is what makes the process iterative.
:::
:::quiz
?? What does it mean to say the process is iterative?
+ Earlier stages can be repeated as problems are found
- Every stage is completed once and then closed
- The program contains at least one loop
- Several people work on the program at once
! Iterative means repeating. New information sends you back to improve earlier work.
?? Which stage comes straight after design?
+ Implementation
- Testing
- Analysis
- Evaluation
! Design is the plan. Implementation turns the plan into code.
?? A team is deciding what a new app must do. Which stage are they in?
+ Analysis
- Design
- Documentation
- Evaluation
! Analysis decides what is needed. Design decides how it will work.
?? Which stage produces a user guide?
+ Documentation
- Implementation
- Design
- Analysis
! Documentation is written to help people use and maintain the software.
:::

@Implementation: first steps in Python
# Your first Python | first-python | Make the computer say something with print
Never written code before? Good, this is the place to start. A **program** is a list of instructions. The computer follows them from top to bottom, one at a time.
**Python** is the language we write them in. It is a **high-level language**, which means it uses words close to English.
## Run a program
Here is a whole program. It is one line long. Press **Run** and look at the box underneath.
:::py
print("Hello, Scotland")
:::
You just ran some code. Now look at its parts:
| Part | What it is |
| ~print~ | The instruction. It means "show this on the screen". |
| ~(~ and ~)~ | Brackets. They hold the thing you want to show. |
| ~"~ and ~"~ | Quotation marks. They mark where the text starts and stops. |
| ~Hello, Scotland~ | The text itself. In code, text is called a **string**. |
**Change this and see:** swap ~Scotland~ for your own town and press Run again. Keep the quotation marks where they are.
:::task py
!Say something else
Make the program display ~I can code~
Only change the words between the quotation marks.
===
print("I can not do this")
===
print("I can code")
===
- -> I can code && !not
:::
## More than one line
Each ~print~ starts a new line on the screen. Python does the top one first.
:::py
print("Knock knock")
print("Who is there?")
print("Python")
:::
**Change this and see:** move the last line to the top. What happens to the order on the screen?
:::task py
!Fill the gaps
Each ~____~ is a gap. Replace them so the program displays ~Ready~, then ~Steady~, then ~Go~.
===
print("Ready")
____("Steady")
print(____)
===
print("Ready")
print("Steady")
print("Go")
===
code:^(?![\s\S]*____) => There is still a gap. Swap each ____ for the missing part of the code.
- -> Ready Steady Go
:::
## Text or sum?
Quotation marks change everything. With them, Python shows exactly what you typed. Without them, Python works out the answer first.
:::py
print("5 + 3")
print(5 + 3)
:::
You can show text and an answer together. Put a **comma** between them. Python adds one space for you.
:::py
print("5 + 3 is", 5 + 3)
:::
**Change this and see:** change both 3s to 10. Then take away the comma and run it, to see what an error looks like. Errors are normal, and you cannot break anything.
:::task py
!Fix the bugs
This program has three mistakes, one on each line. Run it, read the message, fix one, and run it again. It should display three lines.
===
Print("Welcome to the ferry")
print("It leaves at noon)
print("Seats left:" 40)
===
print("Welcome to the ferry")
print("It leaves at noon")
print("Seats left:", 40)
===
- -> Welcome to the ferry && It leaves at noon && Seats left: 40
:::
:::mistake
Python cares about capital letters. ~print~ works. ~Print~ gives an error. It also needs both brackets and both quotation marks.
:::
:::task py
!Hours in a year
Display the words ~Hours in a year:~ and then the answer to 365 × 24.
Make Python do the sum. The multiply sign in Python is ~*~
===
# Write your code under this line

===
print("Hours in a year:", 365 * 24)
===
- -> Hours in a year: 8760
code:365\s*\*\s*24|24\s*\*\s*365 => The answer is right. Now let Python work it out, by putting 365 * 24 outside the quotation marks.
:::
:::task py
!Assignment-style problem: cinema sign
A cinema needs a program for the sign at its door. The sign must show the name of the cinema, ~The Lantern~, then the film, ~Night Bus~, then the total number of seats. There are 14 rows with 22 seats in each row, and the program must calculate the total.
Display three lines. The last one should start with ~Seats:~
===

===
print("The Lantern")
print("Night Bus")
print("Seats:", 14 * 22)
===
- -> The Lantern && Night Bus && Seats: 308
code:\* => The sign is right. Now make Python calculate the seats with the * sign.
:::
:::task py
!Extension
Make a sign of your own that is at least five lines long. Use lines of symbols such as ~"**********"~ to draw a border at the top and the bottom, and include at least one sum that Python works out.
===
print("**********")

===
print("**********")
print("Sands Cafe")
print("Soup of the day")
print("Bowls ready:", 6 * 8)
print("**********")
===
code:(print\([\s\S]*){5} => You need at least five print lines.
code:print\([^"\n]*\d|,\s*\d+\s*[-+*/] => Good. Now add a sum outside the quotation marks, such as print("Bowls:", 6 * 8)
- -> ****
:::
:::key What you can do now
- ~print("text")~ shows text exactly as you typed it.
- ~print(4 * 5)~ works out the answer, then shows it.
- A comma joins two things on one line, with a space between them.
:::
:::quiz
?? What does ~print("3 + 4")~ display?
+ 3 + 4
- 7
- "3 + 4"
- An error message
! The quotation marks make it text, so Python shows it without working it out.
?? In what order does Python run the lines of a program?
+ From the top to the bottom
- From the shortest to the longest
- From the bottom to the top
- All at the same moment
! It does one line at a time, starting with the first.
?? What is wrong with ~print("Hello)~?
+ The closing quotation mark is missing
- The word Hello needs a small h
- There should be two pairs of brackets
- Nothing is wrong
! Every opening quotation mark needs a closing one.
?? What does ~print("Total", 9)~ display?
+ Total 9
- Total,9
- Total9
- "Total" 9
! The comma puts one space between the items.
?? What is a string?
+ A piece of text, written inside quotation marks
- A list of instructions for the computer
- A number that Python has worked out
- A mistake that stops the program
! Anything between quotation marks is a string, even "42".
:::

# Comments | comments | Leave notes for people inside your code
A **comment** is a note in your code. Python skips over it. It is there for people, including you when you come back next week.
## The hash sign
Start a comment with ~#~. Everything after it on that line is ignored.
:::py
# This program greets a visitor
print("Good morning")
print("Come on in")   # this one is at the end of a line
:::
Look at what was displayed. The comments are not there.
**Change this and see:** put a ~#~ in front of the second ~print~ and run it. That line has been switched off. Take the ~#~ away to bring it back.
:::task py
!Write a comment
Add a comment as the first line, saying what this program does. Use your own words.
===
print("Bus 38 leaves in 5 minutes")
===
# Shows when the next bus leaves
print("Bus 38 leaves in 5 minutes")
===
code:^\s*#\s*\w => Start the very first line with # and then type your note.
code:#[^\n]{8} => Your comment is very short. Say what the program does.
- -> Bus 38 leaves in 5 minutes
:::
## A header at the top
Good programs begin with a few comments that say what the program is called, who wrote it and what it does.
:::py
# Program: Bus board
# Author: Sam
# Purpose: show the next two buses

# Heading
print("NEXT BUSES")

# The buses
print("38 East Kilbride")
print("75 Castlemilk")
:::
The empty lines are called **white space**. Like comments, they do not change what the program does. They make it easier to read.
**Change this and see:** put your own name in the header and add a third bus.
:::task py
!Fix the bug
The writer forgot what makes a line a comment. Fix it so the program runs and displays only ~Wash your hands~
===
Program: Kitchen sign
Purpose: remind staff about hygiene
print("Wash your hands")
===
# Program: Kitchen sign
# Purpose: remind staff about hygiene
print("Wash your hands")
===
- -> Wash your hands && !Purpose
code:Purpose => Keep the two notes in the program, but turn them into comments.
code:Program => Keep the two notes in the program, but turn them into comments.
:::
:::mistake
A comment should explain **why** or **what for**. ~# print hello~ above ~print("Hello")~ tells the reader nothing new.
:::
## Good comment or not?
:::sort Would this comment help?
Pick whether each comment is useful to another programmer.
# Work out the cost after the 10% discount = Useful
# Ask again until the age makes sense = Useful
# this is a line of code = Not useful
# print = Not useful
# 3.5 is the price of one ticket in pounds = Useful
# stuff = Not useful
:::
:::task py
!Switch a line off
A shop has sold out of pies. Do not delete the pie line, because pies will be back tomorrow. Turn it into a comment so it is not displayed today.
===
print("Soup")
print("Pie")
print("Toastie")
===
print("Soup")
# print("Pie")
print("Toastie")
===
- -> Soup Toastie && !Pie
code:#[^\n]*Pie => You deleted the pie line. Put it back, with # in front of it.
:::
:::task py
!Assignment-style problem: tidy the code
A sports club has a program that nobody can follow. Improve its readability. Add a header with the purpose of the program, and add a comment above each of the two parts. Leave at least one blank line between the parts. The output must stay the same.
===
print("Training: Tuesday")
print("Bring: boots and water")
print("Match: Saturday")
print("Meet at the bus station")
===
# Purpose: tell players about training and the next match

# Training details
print("Training: Tuesday")
print("Bring: boots and water")

# Match details
print("Match: Saturday")
print("Meet at the bus station")
===
- -> Training: Tuesday Bring: boots and water Match: Saturday Meet at the bus station
code:^\s*# => Begin the program with a comment that gives its purpose.
code:#[\s\S]*print[\s\S]*#[\s\S]*print => Add a comment above the second part as well, where the match details start.
code:(#[\s\S]*?){3} => You need three comments: one at the top and one above each part.
code:\n\s*\n => Add a blank line between the parts.
:::
:::task py
!Extension
Write a program that displays a short menu for a place you like to eat. It needs a header with **Program**, **Author** and **Purpose** lines, comments for at least two sections, and white space.
===
# Program:
===
# Program: Chip shop menu
# Author: Sam
# Purpose: show the menu

# Mains
print("Fish supper")
print("Pizza crunch")

# Drinks
print("Cola")
===
code:#\s*Program:\s*\w => Fill in the Program line in your header.
code:#\s*Author:\s*\w => Add a line that starts with # Author: and your name.
code:#\s*Purpose:\s*\w => Add a line that starts with # Purpose: and says what it is for.
code:(#[\s\S]*?){5} => Add a comment above each of your two sections.
code:print[\s\S]*print[\s\S]*print => Display at least three things from the menu.
- -> !Traceback
:::
:::key
- Python ignores everything after ~#~ on a line.
- Comments in code are also called **internal commentary**.
- Comments and white space improve **readability**.
:::
:::quiz
?? What does Python do with a line that starts with #?
+ Ignores it
- Displays it
- Repeats it
- Shows an error
! It is a comment, which is there for people to read.
?? Who are comments written for?
+ People who read the code
- The processor
- People who use the finished program
- The translator
! Users never see comments. Programmers do.
?? Which comment is the most useful?
+ ~# Take 5 pounds off for members~
- ~# A line of code~
- ~# cost = cost - 5~
- ~# Important~
! It explains what the line is for. The others tell you nothing, or repeat the code.
?? What is another name for the comments in a program?
+ Internal commentary
- Internal structure
- Identifiers
- Pseudocode
! Exam questions often use the term internal commentary.
:::

# Variables | variables | Give a value a name so you can use it again
A program often has to remember things: a name, a score, a price. It keeps each one in a **variable**. Think of a box with a label on the outside and one thing inside.
## Make a variable
:::py
team = "Thistle"
print(team)
:::
| Part | What it is |
| ~team~ | The name on the box. Its proper word is the **identifier**. |
| ~=~ | Means "store this in it". Read it as "becomes". |
| ~"Thistle"~ | The value that goes in the box. |
Putting a value in a variable is called **assignment**. Notice that ~print(team)~ has no quotation marks. We want what is in the box, not the word on the label.
**Change this and see:** put a different team in the box. Then try ~print("team")~ and see what is different.
:::task py
!Fill the gaps
Store the name ~Skye~ in the variable ~dog~, then display it.
===
dog ____ "Skye"
print(____)
===
dog = "Skye"
print(dog)
===
code:^(?![\s\S]*____) => There is still a gap. The first gap needs one symbol and the second needs the name of the variable.
- -> Skye
code:print\(\s*dog => Display the variable dog, not the word Skye.
:::
## Numbers too
Numbers do not need quotation marks. You can do sums with them.
:::py
pens = 6
packs = 4
total = pens * packs
print("You have", total, "pens")
:::
Python swaps each name for the value in its box. So ~pens * packs~ becomes ~6 * 4~.
**Change this and see:** change ~packs~ to 10. You only edit one line, and the answer changes by itself.
## A variable can change
That is why it is called a variable. A new value replaces the old one.
:::trace Watch the box change
points = 10
print(points)
points = points + 3
print(points)
points = points * 2
print(points)
:::
Read ~points = points + 3~ from the right. Take what is in the box, add 3, then put the answer back in the same box.
:::task py
!Spend some coins
The variable ~coins~ holds 40. Under it, write a line that takes 15 away from ~coins~, then a line that doubles it. Then display ~coins~.
===
coins = 40

===
coins = 40
coins = coins - 15
coins = coins * 2
print(coins)
===
- -> 50
code:coins\s*=\s*\(?coins => Change the variable with a line that starts coins = coins ...
:::
## Good names
Python has rules for identifiers:
- Letters, digits and underscores only. No spaces and no symbols.
- It cannot start with a digit.
- Capital letters matter. ~Score~ and ~score~ are two different boxes.
- Words that Python already uses, such as ~for~ and ~if~, are not allowed.
A name should also be **meaningful**. ~ticket_price~ tells you what is inside. ~tp~ and ~x~ do not.
:::sort Would you use this name?
Some break the rules, some are allowed but not helpful, and some are good.
bus_number = Good name
high_score = Good name
2nd_place = Breaks a rule
shoe size = Breaks a rule
price£ = Breaks a rule
q = Allowed but unhelpful
thing1 = Allowed but unhelpful
pupils_absent = Good name
:::
:::task py
!Fix the bugs
Three names here cause trouble. Fix them so the program displays ~Tickets left: 85~
===
total tickets = 120
2day_sold = 35
left = total_tickets - today_sold
print("Tickets left:", Left)
===
total_tickets = 120
today_sold = 35
left = total_tickets - today_sold
print("Tickets left:", left)
===
- -> Tickets left: 85
:::
## Types of data
Every value has a **data type**. These are the ones you need.
| Type | What it holds | Example |
| String | Text | ~town = "Ayr"~ |
| Character | One letter, digit or symbol | ~grade = "B"~ |
| Integer | A whole number | ~laps = 8~ |
| Real, called float in Python | A number with a decimal point | ~time = 12.75~ |
| Boolean | Only true or false | ~finished = False~ |
:::task py
!Assignment-style problem: school trip
A teacher needs a program to work out the money for a trip. 28 pupils are going. The coach costs £196 in total, and each museum ticket costs £4.50.
Store the three values in variables with meaningful names. Calculate the total cost of the trip and store it in a variable called ~total_cost~. Display it with a suitable message.
===
# Values we know

# Work out the cost

# Display it

===
# Values we know
pupils = 28
coach_cost = 196
ticket_price = 4.50

# Work out the cost
total_cost = coach_cost + pupils * ticket_price

# Display it
print("Total cost of the trip:", total_cost)
===
code:total_cost\s*=\s*[^=\n]*[a-z_]\w* => Make a variable called total_cost, and work it out using your other variables.
- -> 322
code:print\(\s*" => The answer is right. Add a message in quotation marks so people know what the number is.
code:(\n\s*\w+\s*=[\s\S]*){4} => Store each of the three values in its own variable before you do the sum.
:::
:::task py
!Extension
Swap over the values in two variables, so that ~left~ holds ~"map"~ and ~right~ holds ~"torch"~. You may not type the words map or torch again. Hint: you need a third box to hold something for a moment.
===
left = "torch"
right = "map"

# Swap them here

print("Left pocket:", left)
print("Right pocket:", right)
===
left = "torch"
right = "map"

# Swap them here
spare = left
left = right
right = spare

print("Left pocket:", left)
print("Right pocket:", right)
===
- -> Left pocket: map && Right pocket: torch
code:^(?!([\s\S]*"map"){2}) => It works, but you typed "map" again. Move the values between the boxes instead.
code:^(?!([\s\S]*"torch"){2}) => It works, but you typed "torch" again. Move the values between the boxes instead.
:::
:::quiz
?? What is displayed?
a = 5
a = a + 2
print(a)
+ 7
- 5
- a + 2
- 52
! The right side is worked out first, 5 + 2, then stored in a.
?? Which is the best identifier for a person's age?
+ age
- a
- the age
- 1age
! It has meaning. Names cannot contain spaces or start with a digit.
?? What does ~score = 0~ do?
+ Stores 0 in the variable score
- Checks whether score is equal to 0
- Displays the value 0
- Deletes the variable score
! One equals sign assigns a value.
?? What happens to the old value when a variable is assigned again?
+ It is replaced
- It is kept as a copy
- It is added to the new one
- It is moved to an array
! A variable holds only one value at a time.
?? What is the data type of ~"12"~?
+ String
- Integer
- Real
- Boolean
! The quotation marks make it text, even though it looks like a number.
:::

# How many variables? | how-many-variables | Read a problem and list what the program must remember
Before you type any code, work out which boxes you need. This is a skill you can practise. It also earns marks in the exam and the assignment.
## Hunt for the nouns
Read this problem. Look for every value the program has to **store**.
"A gardener wants to know how many bags of soil to buy. She enters the length and the width of a flower bed. The program calculates the area and displays it."
Three values need a box:
| Value | Name | Data type |
| Length of the bed | ~length~ | Real |
| Width of the bed | ~width~ | Real |
| The answer | ~area~ | Real |
Two are typed in and one is worked out. The **answer** needs a box too. It is the one that people forget.
:::key Three questions to ask
- What does the user type in? Each value needs a variable.
- What does the program work out? Each answer needs a variable.
- Is it text, a whole number, a decimal or true or false? That gives you the data type.
:::
:::sort Does it need a variable?
"A cafe worker types the customer's name and how many scones they want. Scones are £2 each. The program shows the name and the cost."
Customer's name = Needs a variable
Number of scones = Needs a variable
Cost of the order = Needs a variable
Name of the worker = Not needed
Colour of the till = Not needed
:::
The price is a special case. It never changes here, so you could type 2 in the sum. Many programmers still give it a name such as ~scone_price~, because it is easier to read and to update.
## Set them up in code
You can create your variables at the top of a program with a starting value. This is called **initialising** them. Choose the starting value to match the type.
:::py
# Set up the variables
name = ""
scones = 0
cost = 0.0
paid = False

print("Everything is ready")
:::
| Type | Starting value |
| String | ~""~ (quotation marks with nothing between them) |
| Integer | ~0~ |
| Real | ~0.0~ |
| Boolean | ~False~ |
**Change this and see:** add ~print(cost)~ and ~print(paid)~ at the end to look inside the boxes.
:::task py
!Fill the gaps
Set up variables for a taxi trip: the passenger's name (string), the number of bags (integer) and the fare (real).
===
passenger = ____
bags = ____
fare = ____
print("Bags:", bags, "Fare:", fare)
===
passenger = ""
bags = 0
fare = 0.0
print("Bags:", bags, "Fare:", fare)
===
code:^(?![\s\S]*____) => There is still a gap. Give each variable a starting value.
code:passenger\s*=\s*"" => passenger holds text, so start it with two quotation marks and nothing between them.
code:bags\s*=\s*0\s*\n => bags is a whole number, so start it at 0.
code:fare\s*=\s*0\.0 => fare is a real number, so start it at 0.0
- -> Bags: 0
:::
:::task py
!Fix the types
A pet shop program sets up four variables, but some have the wrong type of value. A pet's name is text, its age is a whole number, its weight is a real number, and whether it is sold is true or false. Correct the starting values.
===
pet_name = 0
age = "0"
weight = 0.0
sold = "False"
===
pet_name = ""
age = 0
weight = 0.0
sold = False
===
code:pet_name\s*=\s*"" => pet_name should start as an empty string, ""
code:age\s*=\s*0\s*\n => age should be the number 0. Take away the quotation marks.
code:weight\s*=\s*0\.0 => weight was already right. Set it back to 0.0
code:sold\s*=\s*False => sold should be a Boolean. Write False with no quotation marks.
:::
:::task py
!Set up a scoreboard
A darts scoreboard stores the names of two players, both scores, and whether the game is over. Create the **five** variables with meaningful names and sensible starting values. Both scores begin at 501.
===
# Players

# Scores

# Is the game over?

===
# Players
player1 = ""
player2 = ""

# Scores
score1 = 501
score2 = 501

# Is the game over?
game_over = False
===
code:(\w+\s*=\s*""[\s\S]*){2} => Make two string variables for the names. Start each one as ""
code:(\w+\s*=\s*501[\s\S]*){2} => Make two integer variables that start at 501.
code:\w+\s*=\s*False => Make a Boolean variable that starts as False. Notice the capital F.
code:^(?![\s\S]*\n\w\s*=) => One of your names is a single letter. Give it a name with meaning.
- -> !error
:::
:::task py
!Assignment-style problem: swimming gala
Read the problem, then set up the variables. "At a swimming gala, a judge enters a swimmer's name, their lane number and their time in seconds, such as 34.72. The program works out whether the swimmer qualifies for the final. It stores this as true or false."
Create one variable for each value, each with a meaningful name and the right type of starting value. The name must include the word ~name~, the lane ~lane~, the time ~time~ and the result ~qualif~
===

===
swimmer_name = ""
lane = 0
time_seconds = 0.0
qualified = False
===
code:\w*name\w*\s*=\s*"" => The swimmer's name is text. Start it as ""
code:\w*lane\w*\s*=\s*\d+\s*(\n|$) => The lane is a whole number. Start it at 0.
code:\w*time\w*\s*=\s*\d+\.\d => The time has a decimal part, so it is real. Start it at 0.0
code:\w*qualif\w*\s*=\s*(True|False) => The result is true or false. Start it as False.
:::
:::task py
!Extension
Think of a phone app you use. Choose five things it must store. Create a variable for each one, using at least one string, one integer, one real number and one Boolean. Add a comment beside each to say what it is for.
===
# My app:

===
# My app: a running tracker
runner = ""        # name of the runner
runs = 0           # how many runs so far
distance = 0.0     # total distance in km
best_time = 0.0    # fastest 5 km in minutes
sharing = False    # can friends see the runs?
===
code:\w+\s*=\s*"[^"\n]*" => Add a string variable.
code:\w+\s*=\s*\d+\s*(#|\n|$) => Add an integer variable, such as runs = 0
code:\w+\s*=\s*\d+\.\d => Add a real variable, such as distance = 0.0
code:\w+\s*=\s*(True|False) => Add a Boolean variable, set to True or False.
code:(\n\w+\s*=[^\n#]*#[\s\S]*?){5} => You need five variables, each with a comment beside it on the same line.
:::
:::quiz
?? A program asks for a height and a weight, then works out one health score. How many variables does it need?
+ 3
- 2
- 1
- 4
! Two for the inputs and one for the answer.
?? Which starting value suits a real number?
+ 0.0
- ""
- False
- "0.0"
! 0.0 has a decimal point. The version in quotation marks is a string.
?? What does it mean to initialise a variable?
+ Give it a starting value
- Give it a shorter name
- Display what it holds
- Remove it when the program ends
! Many programs initialise their variables near the top.
?? Which value is most often forgotten when people list the variables?
+ The answer the program works out
- The first value the user enters
- The name of the user
- The name of the program
! A calculated value has to be stored too.
?? A game stores whether the sound is on. Which data type is best?
+ Boolean
- Integer
- String
- Real
! It is either on or off, so true or false fits.
:::

# Input, process, output | user-input | Ask the user a question and use the answer
Most programs follow the same three steps. Something goes **in**, the program does some work, and something comes **out**.
- **Input**: what the user types.
- **Process**: the work the program does.
- **Output**: what the program shows.
## Ask a question
~input~ is the instruction for asking. Run this, then type your answer in the box and press Enter.
:::py
name = input("What is your name? ")
print("Hello", name)
:::
| Part | What it is |
| ~name~ | The variable that catches the answer. |
| ~=~ | Stores the answer in ~name~. |
| ~input(...)~ | Shows the question, then waits for the user. |
| ~"What is your name? "~ | The question, called a **prompt**. |
There is a space after the question mark. It stops the answer from being squashed up against the prompt.
**Change this and see:** ask for a favourite food instead. Change the prompt, and change the name of the variable to match.
:::task py
!Fill the gaps
Ask for a town, store it, then display ~Welcome to~ and the town.
===
town = ____("Which town? ")
print("Welcome to", ____)
===
town = input("Which town? ")
print("Welcome to", town)
===
code:^(?![\s\S]*____) => There is still a gap. The first is the instruction for asking. The second is the variable to show.
Oban -> Welcome to Oban
Wick -> Welcome to Wick
:::
:::mistake
Writing ~input("Which town? ")~ on its own asks the question, then throws the answer away. Always catch it with a variable and ~=~
:::
## Ask more than one
Each answer needs a box of its own.
:::py
animal = input("Name an animal: ")
place = input("Name a place: ")
print("Breaking news:", animal, "seen at", place)
:::
**Change this and see:** add a third question for a time of day, and use it in the news story.
:::task py
!Fix the bugs
This should ask for a first name and a colour, then display something like ~Ava likes green~. Find what is wrong and fix it.
===
first = input("First name: ")
input("Favourite colour: ")
print(first, "likes", "colour")
===
first = input("First name: ")
colour = input("Favourite colour: ")
print(first, "likes", colour)
===
Ava;green -> Ava likes green
Finn;red -> Finn likes red
:::
:::task py
!Film night
Ask for the name of a film, then for a snack. Display one line in the form ~Watching FILM with SNACK~, using what the user typed.
===

===
film = input("Which film? ")
snack = input("Which snack? ")
print("Watching", film, "with", snack)
===
Jaws;popcorn -> Watching Jaws with popcorn
Shrek;crisps -> Watching Shrek with crisps
:::
## Spot the three parts
Look at a program and say which line does which job.
:::py
# INPUT
word = input("Type a word: ")

# PROCESS
shout = word * 3

# OUTPUT
print(shout)
:::
Multiplying a string repeats it. Try the word ~ha~
:::sort Input, process or output?
A program asks for the number of adults and children in a family. It adds them together and shows how many seats they need.
Number of adults = Input
Number of children = Input
Add adults and children = Process
Number of seats needed = Output
:::
:::task py
!Assignment-style problem: name badge
A conference needs a program to make name badges. The user enters the visitor's name, then their job, then their company. The program displays the badge on three lines. The first line is ~VISITOR:~ and the name. The second is the job. The third is ~From~ and the company.
===
# Inputs

# Outputs

===
# Inputs
name = input("Visitor's name: ")
job = input("Job: ")
company = input("Company: ")

# Outputs
print("VISITOR:", name)
print(job)
print("From", company)
===
Isla Reid;Engineer;Tay Bridges -> VISITOR: Isla Reid Engineer From Tay Bridges
Omar Aziz;Vet;Clyde Paws -> VISITOR: Omar Aziz Vet From Clyde Paws
:::
:::task py
!Extension
Write a silly story maker. Ask for at least **four** words, such as a name, a place, an animal and a number, then display a story that uses all of them. Make it your own and try it on a friend.
===
# My story maker

===
# My story maker
hero = input("A name: ")
place = input("A place: ")
animal = input("An animal: ")
number = input("A number: ")
print("One day", hero, "went to", place)
print("and met", number, animal, "in a queue.")
===
code:(=\s*input\([\s\S]*){4} => Ask at least four questions and store each answer in a variable.
Robin;Mull;otter;12;blue;seven;Friday;toast -> Robin && Mull && otter && 12
:::
:::quiz
?? What does the text inside ~input("...")~ do?
+ It is shown to the user as a prompt
- It is stored in the variable
- It is the answer the user must give
- It is ignored by Python
! The prompt tells the user what to type.
?? Which line asks for a city and stores the answer?
+ ~city = input("City: ")~
- ~input("City: ") = city~
- ~input(city)~
- ~print("City: ", city)~
! The variable goes on the left, and input goes on the right.
?? A program asks for a word and shows it backwards. What is the process?
+ Turning the word round
- Typing the word
- Showing the new word
- Pressing Enter
! The process is the work done between the input and the output.
?? Why does a good prompt end with a space?
+ To keep the answer apart from the question
- To tell Python the text has ended
- To make the answer a string
- To give the user more time
! Without it, the user's typing sits right against the prompt.
?? The user types Lee. What is displayed?
n = input("Name: ")
print("n is", n)
+ n is Lee
- Lee is Lee
- n is n
- Name: n
! The n inside quotation marks is just text. The one outside is the variable.
:::

# Changing data types | casting | Turn typed text into numbers you can use
## A surprise
Run this. Type 5.
:::py
number = input("Pick a number: ")
print(number + number)
:::
Did you expect 10? You got 55. ~input~ **always** gives back a string. Python sees the text "5", not the number 5. Adding two strings sticks them together.
## Turn it into an integer
Changing a value from one data type to another is called **type casting**. ~int~ makes an integer.
:::py
text = input("Pick a number: ")
number = int(text)
print(number + number)
:::
You can do both jobs on one line. Python starts with the **inside** brackets.
:::py
number = int(input("Pick a number: "))
print(number + number)
:::
| Order | Part | Job |
| First | ~input("Pick a number: ")~ | Gets the text the user types |
| Second | ~int( )~ | Turns that text into an integer |
| Third | ~number =~ | Stores it |
**Change this and see:** run it again and type ~cat~. You get an error, because "cat" cannot become a number.
:::mistake
Count your brackets. ~int(input("Age: "))~ opens two, so it must close two.
:::
:::task py
!Fill the gaps
Ask for an age, turn it into an integer, and display the age next year.
===
age = ____(input("Your age: ")____
print("Next year you will be", age + 1)
===
age = int(input("Your age: "))
print("Next year you will be", age + 1)
===
code:^(?![\s\S]*____) => There is still a gap. The first needs the word that makes an integer. The second needs a symbol to finish the line.
14 -> Next year you will be 15
39 -> Next year you will be 40
:::
## Decimals need float
~int~ cannot cope with 1.75. For a real number, use ~float~
:::py
height = float(input("Your height in metres: "))
print("That is", height * 100, "cm")
:::
How do you choose? Ask whether half of one makes sense. Half a kilogram does, so use ~float~. Half a pupil does not, so use ~int~.
:::sort int, float or leave it?
What would you do with each input?
Number of goals = int
Weight of a parcel in kg = float
Surname = Leave as a string
Price of a coat = float
Number of pupils on a bus = int
Phone number = Leave as a string
:::
:::task py
!Fix the bugs
A museum counts its visitors. The user enters the morning number, then the afternoon number. It should add them up, but 20 and 30 gives 2030. Fix it.
===
morning = input("Morning visitors: ")
afternoon = input("Afternoon visitors: ")
total = morning + afternoon
print("Visitors today:", total)
===
morning = int(input("Morning visitors: "))
afternoon = int(input("Afternoon visitors: "))
total = morning + afternoon
print("Visitors today:", total)
===
20;30 -> Visitors today: 50 && !2030
105;5 -> Visitors today: 110
:::
:::task py
!Two parcels
Ask for the weight of two parcels in kilograms, one after the other. They can have decimals. Display ~Total weight:~ and the total.
===

===
first = float(input("Weight of parcel 1 in kg: "))
second = float(input("Weight of parcel 2 in kg: "))
total = first + second
print("Total weight:", total)
===
2.5;1.5 -> Total weight: 4
3;0.25 -> Total weight: 3.25
:::
## A number into text
~str~ goes the other way and makes a string. You will need it when you [join strings together](#sdd-concatenation).
:::py
year = 2026
label = str(year)
print(label * 2)
:::
It shows 20262026, because ~label~ is now text.
:::task py
!Assignment-style problem: bike hire
A bike hire shop needs a program. The user enters the customer's name, the number of bikes, and the price for one bike, such as 12.50. The program calculates the total cost. It displays the customer's name and the total cost with suitable messages.
Choose the right data type for each input.
===
# Inputs

# Process

# Outputs

===
# Inputs
name = input("Customer's name: ")
bikes = int(input("Number of bikes: "))
price = float(input("Price for one bike: "))

# Process
cost = bikes * price

# Outputs
print("Customer:", name)
print("Total cost:", cost)
===
Isla;2;12.50 -> Isla && 25
Omar;3;10 -> Omar && 30
Zofia;4;7.25 -> Zofia && 29
code:float\( => A price can have pence, so use float for it.
code:int\( => You cannot hire half a bike, so use int for the number of bikes.
:::
:::task py
!Extension
Ask for a number of minutes as an integer. Display how many **full hours** that is, and how many minutes are left over. For example, 135 gives 2 hours and 15 minutes. Hint: ~int(135 / 60)~ throws away the decimal part and leaves 2.
===

===
minutes = int(input("Minutes: "))
hours = int(minutes / 60)
left_over = minutes - hours * 60
print(hours, "hours and", left_over, "minutes")
===
135 -> 2 hours && 15 minutes
60 -> 1 hour && 0 minutes
45 -> 0 hours && 45 minutes
:::
:::quiz
?? What data type does ~input()~ always give back?
+ String
- Integer
- Real
- Boolean
! Convert it with int() or float() before doing any arithmetic.
?? The user types 5. What does this display?
n = input("Number: ")
print(n + n)
+ 55
- 10
- 5
- An error message
! n holds the text "5", so + joins the two strings together.
?? Which line correctly stores a whole number?
+ ~n = int(input("Number: "))~
- ~n = input(int("Number: "))~
- ~int(n) = input("Number: ")~
- ~n = int(input("Number: ")~
! input runs first, and int converts the result. Both brackets are closed.
?? Which conversion suits a price such as 4.99?
+ float
- int
- str
- bool
! Prices have a decimal part, so they are real numbers.
?? What is type casting?
+ Changing a value from one data type to another
- Checking that a value is in range
- Typing a value in at the keyboard
- Choosing a name for a variable
! int(), float() and str() all do this.
:::

# Arithmetic | arithmetic | Add, subtract, multiply, divide and raise to a power
Computers are very good at sums. You just have to know Python's signs.
## The signs
| Job | Sign | Example | Answer |
| Add | ~+~ | ~7 + 2~ | 9 |
| Subtract | ~-~ | ~7 - 2~ | 5 |
| Multiply | ~*~ | ~7 * 2~ | 14 |
| Divide | ~/~ | ~7 / 2~ | 3.5 |
| Power (exponent) | ~**~ | ~7 ** 2~ | 49 |
A power is a number times itself. The sign is two stars, so ~7 ** 2~ means 7 × 7.
In the same way, ~2 ** 3~ means 2 × 2 × 2.
:::py
print(7 + 2)
print(7 / 2)
print(7 ** 2)
:::
**Change this and see:** try ~8 / 2~. The answer is 4.0, not 4. Dividing always gives a real number.
:::task py
!Fill the gaps
A field is 90 metres long and 45 metres wide. Its area is the length times the width. The distance round it is two lengths plus two widths.
===
length = 90
width = 45
area = length ____ width
distance = 2 * length ____ 2 * width
print("Area:", area)
print("Distance round:", distance)
===
length = 90
width = 45
area = length * width
distance = 2 * length + 2 * width
print("Area:", area)
print("Distance round:", distance)
===
code:^(?![\s\S]*____) => There is still a gap. Put one arithmetic sign in each.
- -> Area: 4050 && Distance round: 270
:::
## Which part goes first?
Python follows the same rules as your maths class: **brackets**, then powers, then × and ÷, then + and -.
:::py
print(10 + 4 * 2)
print((10 + 4) * 2)
:::
The first does 4 × 2 before it adds. The second does the brackets first.
Averages catch a lot of people out. You must add everything **before** you divide.
:::py
first = 8
second = 6
third = 10
print("Wrong:", first + second + third / 3)
print("Right:", (first + second + third) / 3)
:::
**Change this and see:** change all three to 9. The average of three 9s should be 9. Which line is right?
:::task py
!Fix the bug
Two judges each give a score, and the program should show the average. For 6 and 8 it shows 10 instead of 7. Fix one line.
===
judge1 = int(input("Judge 1: "))
judge2 = int(input("Judge 2: "))
average = judge1 + judge2 / 2
print("Average:", average)
===
judge1 = int(input("Judge 1: "))
judge2 = int(input("Judge 2: "))
average = (judge1 + judge2) / 2
print("Average:", average)
===
6;8 -> Average: 7
9;10 -> Average: 9.5
:::
## Turn a formula into code
A formula from another subject becomes one line of code. Put the thing you want on the **left**.
| On paper | In Python |
| cost = 5n + 12 | ~cost = 5 * n + 12~ |
| A = s² | ~area = side ** 2~ |
| m = d ÷ 8 × 5 | ~miles = km / 8 * 5~ |
On paper 5n means 5 times n. Python needs the ~*~ sign every time.
:::py
km = float(input("Kilometres: "))
miles = km / 8 * 5
print("That is about", miles, "miles")
:::
**Change this and see:** turn it round. Ask for miles and work out the kilometres.
:::task py
!Area of a circle
The area of a circle is 3.14 × radius². Ask for the radius as a real number and display the area. Use the ~**~ sign.
===

===
radius = float(input("Radius: "))
area = 3.14 * radius ** 2
print("Area:", area)
===
2 -> 12.56
10 -> 314
1 -> 3.14
code:\*\* => The answers are right. Now use ** for the power.
:::
## Percentages
To find 15% of something, divide by 100 and multiply by 15. Or multiply by 0.15, which is the same thing.
:::py
bill = 40
tip = bill / 100 * 15
print("Tip:", tip)
print("Bill with tip:", bill + tip)
:::
:::task py
!Phone battery
A phone starts at 100%. Watching video uses 12% each hour. Ask for the number of hours as an integer and display ~Battery left:~ and the percentage.
===

===
hours = int(input("Hours of video: "))
left = 100 - 12 * hours
print("Battery left:", left)
===
2 -> Battery left: 76
0 -> Battery left: 100
5 -> Battery left: 40
:::
:::task py
!Assignment-style problem: shop sale
A shoe shop is taking 25% off everything. The user enters the full price of a pair of shoes. The program calculates how much money is saved, then the sale price. It displays both with suitable messages.
===
# Input

# Processes

# Outputs

===
# Input
full_price = float(input("Full price: "))

# Processes
saving = full_price / 100 * 25
sale_price = full_price - saving

# Outputs
print("You save:", saving)
print("Sale price:", sale_price)
===
80 -> 20 && 60
50 -> 12.5 && 37.5
120 -> 30 && 90
:::
:::task py
!Extension
Pick a formula you use in science, maths or another subject and write a calculator for it. It must ask for at least two numbers, use a formula, and display the answer with its unit. This starter has the comments for you.
===
# Formula:

# Inputs

# Process

# Output

===
# Formula: speed = distance / time

# Inputs
distance = float(input("Distance in metres: "))
time = float(input("Time in seconds: "))

# Process
speed = distance / time

# Output
print("Speed:", speed, "metres per second")
===
code:#\s*Formula:\s*\w => Write your formula after the word Formula, in the comment at the top.
code:((int|float)\(\s*input[\s\S]*){2} => Ask for at least two numbers, using int or float.
code:\n\s*\w+\s*=\s*[^"\n]*[-+*/][^"\n]*\n => Add a line that works out the answer and stores it.
code:print\([^\n]*"[^\n]*, => Display the answer with a message or a unit.
12;4;3;5;2;6 -> !error
:::
:::quiz
?? What is ~2 ** 5~?
+ 32
- 10
- 25
- 7
! 2 × 2 × 2 × 2 × 2 = 32.
?? What is ~3 + 4 * 2~?
+ 11
- 14
- 24
- 9
! Multiply first, 4 × 2 = 8, then add 3.
?? What does ~9 / 2~ give in Python?
+ 4.5
- 4
- 5
- 4 remainder 1
! A single slash gives the exact answer as a real number.
?? Which finds the average of a and b?
+ ~(a + b) / 2~
- ~a + b / 2~
- ~a / 2 + b~
- ~(a / b) + 2~
! Add first, using brackets, then divide by how many values there are.
?? Which line works out 10% of price?
+ ~price / 100 * 10~
- ~price / 10 * 100~
- ~price - 10~
- ~price * 10~
! Find 1% by dividing by 100, then multiply by 10.
:::

@Implementation: making choices
# Making decisions with if | selection | Run different code depending on a condition
So far, your programs run every line, every time. Now they can **choose**. In computing this is called **selection**.
## One choice
Run this and type 2. Then run it again and type 20.
:::py
temp = int(input("Temperature: "))
if temp < 4:
    print("Watch for ice")
print("Have a safe journey")
:::
| Part | What it is |
| ~if~ | The word that starts a choice. |
| ~temp < 4~ | The **condition**. It is a question with a true or false answer. This one has a single comparison, so it is a **simple condition**. |
| ~:~ | The colon. It means "here is what to do". |
| Four spaces | The **indent**. It shows which line belongs to the ~if~ |
If the condition is true, Python runs the indented line. If it is false, Python skips it. The last line is not indented, so it always runs.
**Change this and see:** type 4. Is 4 less than 4? Now change the 4 in the code to 10.
:::task py
!Fill the gaps
A lift can carry 8 people. If there are more than 8, display ~Too many people~
===
people = int(input("How many people? "))
____ people > 8____
    print("Too many people")
print("Doors closing")
===
people = int(input("How many people? "))
if people > 8:
    print("Too many people")
print("Doors closing")
===
code:^(?![\s\S]*____) => There is still a gap. The first needs the word that starts a choice. The second needs a punctuation mark.
9 -> Too many people && Doors closing
8 -> Doors closing && !Too many
3 -> Doors closing && !Too many
:::
## This or that
~else~ means "otherwise". It gives Python something to do when the condition is false.
:::py
coins = int(input("How many coins? "))
if coins >= 50:
    print("You can buy the hat")
else:
    print("Keep saving")
:::
Only one of the two messages is ever shown. Notice that ~else~ has no condition of its own. It just catches everything that is left.
**Change this and see:** make the message say how many more coins are needed. The sum is ~50 - coins~
:::trace Follow one path
coins = int(input("How many coins? "))
if coins >= 50:
    print("You can buy the hat")
    coins = coins - 50
else:
    print("Keep saving")
print("Coins:", coins)
===
30
80
:::
## Six ways to compare
| Meaning | Python | Maths |
| Equal to | ~==~ | = |
| Not equal to | ~!=~ | ≠ |
| Less than | ~<~ | < |
| Greater than | ~>~ | > |
| Less than or equal to | ~<=~ | ≤ |
| Greater than or equal to | ~>=~ | ≥ |
:::sort True or false?
The variable x holds 10. What is the answer to each condition?
x == 10 = True
x > 10 = False
x >= 10 = True
x != 10 = False
x < 11 = True
x <= 9 = False
:::
"At least 16" and "16 or over" both mean ~>= 16~. "Over 16" means ~> 16~, so exactly 16 is not included. Read the words slowly.
:::task py
!Pass or not
A test is out of 40. A mark of **20 or more** is a pass. Ask for the mark and display ~Pass~ or ~Try again~
===
mark = int(input("Mark out of 40: "))

===
mark = int(input("Mark out of 40: "))
if mark >= 20:
    print("Pass")
else:
    print("Try again")
===
35 -> Pass && !Try
20 -> Pass && !Try
19 -> Try again && !Pass
:::
## One equals or two?
This is worth learning well.
- ~=~ **stores** a value. ~day = "Monday"~ puts Monday in the box.
- ~==~ **asks** a question. ~day == "Monday"~ asks whether Monday is in the box.
You can compare text as well as numbers. It has to match exactly, including capital letters.
:::py
colour = input("What colour is the light? ")
if colour == "green":
    print("Go")
else:
    print("Stop and look")
:::
**Change this and see:** type ~Green~ with a capital G. Why does it say stop?
:::task py
!Fix the bugs
This program asks for a gate code, which is 2468. It has three mistakes. Fix them so it displays ~Gate open~ for the right code and ~Wrong code~ for anything else.
===
code = int(input("Gate code: "))
if code = 2468:
    print("Gate open")
else
print("Wrong code")
===
code = int(input("Gate code: "))
if code == 2468:
    print("Gate open")
else:
    print("Wrong code")
===
2468 -> Gate open && !Wrong
1111 -> Wrong code && !open
:::
:::task py
!Bus fare
A bus journey is £2.20. The user enters how much money they have. If they have enough, display ~Change:~ and how much is left over. If not, display ~Not enough~
===

===
money = float(input("How much money do you have? "))
if money >= 2.20:
    change = money - 2.20
    print("Change:", change)
else:
    print("Not enough")
===
5.20 -> Change: 3 && !Not
2.20 -> Change: 0 && !Not
2.10 -> Not enough && !Change
:::
:::task py
!Assignment-style problem: museum shop
A museum shop gives £5 off when a customer spends £30 or more. The user enters the price of one mug and the number of mugs. The program calculates the cost, takes off the £5 if it applies, and displays the final cost with a suitable message.
===
# Inputs

# Processes

# Output

===
# Inputs
price = float(input("Price of a mug: "))
mugs = int(input("Number of mugs: "))

# Processes
cost = price * mugs
if cost >= 30:
    cost = cost - 5

# Output
print("Final cost:", cost)
===
10;4 -> 35 && !40
10;3 -> 25 && !30
7.5;2 -> 15
9.5;3 -> 28.5
:::
:::task py
!Extension
Write a three-question quiz about anything you like. Keep a ~score~ that starts at 0 and goes up by 1 for each right answer. Display the score at the end in the form ~Score: 2~. Then add a message for full marks.
For the checker, make the right answers ~a~, then ~b~, then ~c~
===
score = 0

===
score = 0

answer = input("Largest planet? a) Jupiter b) Mars c) Venus: ")
if answer == "a":
    score = score + 1

answer = input("How many bits in a byte? a) 4 b) 8 c) 16: ")
if answer == "b":
    score = score + 1

answer = input("Which is a loch? a) Tay Bridge b) Tiree c) Lomond: ")
if answer == "c":
    score = score + 1

print("Score:", score)
if score == 3:
    print("Full marks!")
===
a;b;c -> Score: 3
a;b;a -> Score: 2
c;a;b -> Score: 0
:::
:::quiz
?? Which condition means "16 or over"?
+ ~age >= 16~
- ~age > 16~
- ~age => 16~
- ~age = 16~
! age > 16 would leave out people who are exactly 16.
?? What is displayed when x is 10?
if x > 10:
    print("High")
else:
    print("Low")
+ Low
- High
- High and Low
- Nothing
! 10 is not greater than 10, so the else part runs.
?? What does ~!=~ mean?
+ Not equal to
- Equal to
- Not allowed
- Less than
! It is true when the two values are different.
?? Which line checks whether day holds "Friday"?
+ ~if day == "Friday":~
- ~if day = "Friday":~
- ~if "day" == Friday:~
- ~if day == "Friday"~
! Two equals signs compare, the string needs quotation marks, and the line ends with a colon.
?? When does the code under else run?
+ When the condition is false
- When the condition is true
- Every time the program runs
- When there is an error
! else catches everything the condition did not.
:::

# Indentation | indentation | Use spaces to show which lines belong together
An **indent** is the gap at the start of a line. In many languages it is only there to look neat. In Python it changes what the program **does**.
## In or out?
Look at how far each line is from the left edge.
:::py
rain = input("Is it raining? (yes/no) ")
if rain == "yes":
    print("Take a coat")
    print("Mind the puddles")
print("Have a good day")
:::
- The two lines with four spaces belong to the ~if~. They run together or not at all.
- The last line starts at the edge. It is outside the ~if~, so it always runs.
**Change this and see:** type ~no~ and count the messages. Then add four spaces in front of the last line and type ~no~ again.
You can press the **Tab** key to put in four spaces. When you press Enter after a colon, the editor indents the next line for you.
:::sort Will it run?
The user types ~no~ in the program above. Which lines are shown?
Take a coat = Skipped
Mind the puddles = Skipped
Have a good day = Shown
:::
:::task py
!Fill in the spaces
If the alarm is on, **both** warning lines should show. If it is off, only ~Goodnight~ should show. Add the missing indents.
===
alarm = input("Is the alarm on? (yes/no) ")
if alarm == "yes":
print("Leave by the front door")
print("You have 30 seconds")
print("Goodnight")
===
alarm = input("Is the alarm on? (yes/no) ")
if alarm == "yes":
    print("Leave by the front door")
    print("You have 30 seconds")
print("Goodnight")
===
yes -> Leave by the front door && You have 30 seconds && Goodnight
no -> Goodnight && !Leave && !seconds
:::
## When it runs but is wrong
A missing indent often gives an error. That is the easy kind to find. A line at the **wrong** level can run and still give the wrong answer.
:::py
age = int(input("Age: "))
price = 10
if age < 16:
    print("Child ticket")
price = price / 2
print("Price:", price)
:::
Type 30. An adult pays half price! The sum should only happen for a child.
:::task py
!Fix the bug
Here is that program again. Fix it so only people under 16 pay half.
===
age = int(input("Age: "))
price = 10
if age < 16:
    print("Child ticket")
price = price / 2
print("Price:", price)
===
age = int(input("Age: "))
price = 10
if age < 16:
    print("Child ticket")
    price = price / 2
print("Price:", price)
===
30 -> Price: 10 && !Child
12 -> Child ticket && Price: 5
16 -> Price: 10 && !Child
:::
:::task py
!Too much indent
In this program, the user only sees ~Thanks for shopping~ when they have a card. Everyone should see it, once. Correct the indentation.
===
card = input("Do you have a points card? (yes/no) ")
if card == "yes":
    print("Points added")
    print("Thanks for shopping")
else:
    print("Ask us for a card")
===
card = input("Do you have a points card? (yes/no) ")
if card == "yes":
    print("Points added")
else:
    print("Ask us for a card")
print("Thanks for shopping")
===
yes -> Points added Thanks for shopping && !Ask
no -> Ask us for a card Thanks for shopping && !Points
code:^(?!([\s\S]*Thanks){2}) => It works, but you wrote the thanks line twice. Put it once, at the left edge, after the if and else.
:::
## A choice inside a choice
Code inside an ~if~ can hold another ~if~. This is called **nesting**. The inner lines are indented twice, so eight spaces.
:::py
member = input("Are you a member? (yes/no) ")
if member == "yes":
    visits = int(input("Visits so far? "))
    if visits >= 10:
        print("Free drink today")
    else:
        print("Stamp added")
else:
    print("Would you like to join?")
:::
The second question is only asked if the first answer was ~yes~. Each ~else~ lines up with its own ~if~.
**Change this and see:** run it three times and get a different message each time.
:::task py
!Assignment-style problem: ice rink
An ice rink needs a program. It asks for the skater's age. If they are under 8, it asks whether an adult is with them (~yes~ or ~no~). With an adult it displays ~Come in~, and without one it displays ~An adult must be with you~. Skaters aged 8 and over see ~Come in~ straight away and are **not** asked the second question. At the end, everyone sees ~Rink closes at 9~
===

===
age = int(input("Age: "))
if age < 8:
    adult = input("Is an adult with you? (yes/no) ")
    if adult == "yes":
        print("Come in")
    else:
        print("An adult must be with you")
else:
    print("Come in")
print("Rink closes at 9")
===
12 -> Come in && Rink closes at 9 && !must be
8 -> Come in && Rink closes at 9 && !must be
7;yes -> Come in && Rink closes at 9 && !must be
5;no -> An adult must be with you && Rink closes at 9 && !Come in
:::
:::task py
!Extension
Write a small text adventure with a choice inside a choice. The player types ~left~ or ~right~. If they go left, they must also choose ~run~ or ~hide~. That gives three different endings. Write your own story for each one, and finish with ~The end~ for everybody.
===
print("You are in a dark wood. The path splits.")

===
print("You are in a dark wood. The path splits.")
path = input("left or right? ")
if path == "left":
    print("You hear a growl.")
    action = input("run or hide? ")
    if action == "run":
        print("You trip over a sleeping badger.")
    else:
        print("The growl is only your stomach.")
else:
    print("You find a cafe and order soup.")
print("The end")
===
right -> The end
left;run -> The end
left;hide -> The end
code:\n {8}\S|\n\t\t\S => One choice should be inside the other, with its lines indented twice.
:::
:::key
- Lines at the same indent belong together.
- Use four spaces for each level.
- A line at the left edge is outside every ~if~.
- Indentation also helps **readability**.
:::
:::quiz
?? In Python, what does an indented line under an if show?
+ It only runs when the condition is true
- It is a comment for the reader
- It runs before the condition is checked
- It is less important than the others
! The indent makes the line part of the if.
?? x is 3. What is displayed?
if x > 5:
    print("A")
    print("B")
print("C")
+ C
- A B C
- B C
- Nothing
! A and B are both inside the if, and 3 is not over 5. C is outside it.
?? How many spaces are normally used for one indent?
+ Four
- One
- Three
- Ten
! The editor puts in four when you press Tab.
?? What happens if the line after an if is not indented?
+ Python shows a syntax error
- Python guesses what you meant
- The line runs twice
- The if is ignored
! Python expects at least one indented line after the colon.
?? What is a nested if?
+ An if inside another if
- An if with no else
- An if that has two lines
- An if at the end of a program
! Its lines are indented twice.
:::

# AND, OR and NOT | logical-operators | Join conditions together
One question is not always enough. "Is it Saturday **and** is it sunny?" is two questions with one answer.
An ~if~ with a single comparison uses a **simple condition**. When you join two or more, you have a **complex condition**. The joining words are called **logical operators**.
## And
With ~and~, **both** sides have to be true.
:::py
day = input("Day: ")
weather = input("Weather: ")
if day == "Saturday" and weather == "sunny":
    print("Beach!")
else:
    print("Not today")
:::
| First side | Second side | Together with and |
| True | True | True |
| True | False | False |
| False | True | False |
| False | False | False |
**Change this and see:** get it to say Beach! Then change just one answer.
:::task py
!Fill the gap
A drone may take off if the battery is over 20 **and** the wind is under 15.
===
battery = int(input("Battery %: "))
wind = int(input("Wind speed: "))
if battery > 20 ____ wind < 15:
    print("Clear to fly")
else:
    print("Stay on the ground")
===
battery = int(input("Battery %: "))
wind = int(input("Wind speed: "))
if battery > 20 and wind < 15:
    print("Clear to fly")
else:
    print("Stay on the ground")
===
code:^(?![\s\S]*____) => There is still a gap. Which word means both must be true?
80;5 -> Clear to fly
80;30 -> Stay on the ground
10;5 -> Stay on the ground
20;5 -> Stay on the ground
:::
## Or
With ~or~, **at least one** side has to be true. Both is fine too.
:::py
age = int(input("Age: "))
adult = input("Is an adult with you? (yes/no) ")
if age >= 12 or adult == "yes":
    print("You can go on the ride")
else:
    print("Sorry, not today")
:::
**Change this and see:** run it with 10 and yes, then 15 and no, then 10 and no.
:::mistake
Write both sides in full. ~if day == "Sat" or "Sun":~ does not work. Use ~if day == "Sat" or day == "Sun":~
:::
:::task py
!Fix the bug
A shop is closed on Sunday and Monday. This program says it is closed every single day. Fix the condition.
===
day = input("Day: ")
if day == "Sunday" or "Monday":
    print("Closed")
else:
    print("Open")
===
day = input("Day: ")
if day == "Sunday" or day == "Monday":
    print("Closed")
else:
    print("Open")
===
Sunday -> Closed
Monday -> Closed
Friday -> Open && !Closed
:::
## Check a range
To check that a mark is from 0 to 50, both ends have to be right, so use ~and~. To check that it is **outside**, use ~or~, because it only has to be wrong at one end.
:::code py
if mark >= 0 and mark <= 50:    # inside the range
if mark < 0 or mark > 50:       # outside the range
:::
:::py
hour = int(input("Hour (0 to 23): "))
if hour >= 9 and hour <= 15:
    print("School is open")
else:
    print("School is closed")
:::
:::sort and or or?
Which word is missing from each condition?
Between 13 and 19: age >= 13 ... age <= 19 = and
Not from 1 to 6: dice < 1 ... dice > 6 = or
A vowel or a Y: letter == "A" ... letter == "Y" = or
Right name with the right PIN: name == "Jo" ... pin == 4321 = and
:::
:::task py
!Lifeguard
A lifeguard must be from 16 to 65 years old, including both ends. Ask for an age and display ~Can apply~ or ~Cannot apply~
===
age = int(input("Age: "))

===
age = int(input("Age: "))
if age >= 16 and age <= 65:
    print("Can apply")
else:
    print("Cannot apply")
===
16 -> Can apply && !Cannot
65 -> Can apply && !Cannot
15 -> Cannot apply
66 -> Cannot apply
:::
## Not
~not~ flips an answer. True becomes false, and false becomes true.
:::py
finished = False
if not finished:
    print("Keep working")
:::
**Change this and see:** set ~finished~ to ~True~
:::task py
!Assignment-style problem: school trip
A pupil can join a trip if they are in year 4 or above **and** have paid. Helpers can go too, whatever year they are in.
Ask **three** questions in this order: the year (integer), whether they have paid (~yes~ or ~no~), and whether they are a helper (~yes~ or ~no~). Display ~Going~ or ~Not going~
Hint: put brackets round the ~and~ part.
===

===
year = int(input("Year: "))
paid = input("Paid? (yes/no) ")
helper = input("Helper? (yes/no) ")
if (year >= 4 and paid == "yes") or helper == "yes":
    print("Going")
else:
    print("Not going")
===
4;yes;no -> Going && !Not
4;no;no -> Not going
3;yes;no -> Not going
6;yes;no -> Going && !Not
2;no;yes -> Going && !Not
:::
:::task py
!Extension
To win a prize at a fair, a player must get **at least two** of three games right. Ask for three answers, each ~win~ or ~lose~, and display ~Prize~ or ~No prize~. There are two good ways to do this. Can you find both?
===
game1 = input("Game 1: ")
game2 = input("Game 2: ")
game3 = input("Game 3: ")

===
game1 = input("Game 1: ")
game2 = input("Game 2: ")
game3 = input("Game 3: ")

wins = 0
if game1 == "win":
    wins = wins + 1
if game2 == "win":
    wins = wins + 1
if game3 == "win":
    wins = wins + 1

if wins >= 2:
    print("Prize")
else:
    print("No prize")
===
win;win;lose -> Prize && !No
win;lose;win -> Prize && !No
lose;win;win -> Prize && !No
win;win;win -> Prize && !No
win;lose;lose -> No prize
lose;lose;lose -> No prize
:::
:::exam
A theme park gives a discount to anyone under 5 or over 65. A developer writes: IF age < 5 AND age > 65 THEN. Explain why nobody gets the discount. (2 marks)
===
With AND, both conditions have to be true at the same time (1). No age is both under 5 and over 65, so the condition is always false (1). The developer should use OR.
:::
:::quiz
?? When is ~a and b~ true?
+ Only when both are true
- When at least one is true
- When both are false
- Always
! and is strict: both sides must be true.
?? x is 7. Which condition is true?
+ ~x < 5 or x > 6~
- ~x < 5 and x > 6~
- ~x > 7 or x < 0~
- ~not (x > 3)~
! x > 6 is true, and or only needs one side to be true.
?? What is ~not (4 > 9)~?
+ True
- False
- 4
- An error
! 4 > 9 is false, and not flips it to true.
?? Which checks that n is between 1 and 10 inclusive?
+ ~n >= 1 and n <= 10~
- ~n >= 1 or n <= 10~
- ~n > 1 and n < 10~
- ~n < 1 or n > 10~
! Both must be true, and inclusive means 1 and 10 count too.
?? What makes a condition complex?
+ It joins two or more conditions with a logical operator
- It compares two real numbers instead of integers
- It has more than one line of code under it
- It is inside a loop or another condition
! and, or and not are the logical operators.
:::

# More than two choices | else-if | Use elif to pick one path from many
~if~ and ~else~ give two paths. What if there are three, or six?
## Meet elif
~elif~ is short for "else if". It asks another question, but only when the ones above it were false.
:::py
speed = int(input("Wind speed in mph: "))
if speed < 10:
    print("Calm")
elif speed < 30:
    print("Breezy")
elif speed < 50:
    print("Strong wind")
else:
    print("Storm")
:::
- You need one ~if~ at the top.
- You can have as many ~elif~ lines as you like, each with its own condition and colon.
- ~else~ comes last and has no condition. You can leave it out.
**Change this and see:** type 5, 25, 45 and 80. Then add another band for hurricanes, at 74 and over. Where does it have to go?
## Only one path runs
Python starts at the top and stops at the **first** true condition. It does not look at the rest.
:::trace Watch it skip
speed = int(input("Wind speed in mph: "))
if speed < 10:
    print("Calm")
elif speed < 30:
    print("Breezy")
elif speed < 50:
    print("Strong wind")
else:
    print("Storm")
print("Done")
===
25
60
:::
25 is also less than 50, but "Strong wind" is not shown, because an earlier path was taken.
:::task py
!Fill the gaps
A water butt has a sensor. Under 20 is ~Low~, under 80 is ~Fine~, and anything else is ~Nearly full~
===
level = int(input("Water level %: "))
if level < 20:
    print("Low")
____ level < 80:
    print("Fine")
____:
    print("Nearly full")
===
level = int(input("Water level %: "))
if level < 20:
    print("Low")
elif level < 80:
    print("Fine")
else:
    print("Nearly full")
===
code:^(?![\s\S]*____) => There is still a gap. One needs the word for "else if". The other needs the word that catches everything left.
10 -> Low && !Fine
20 -> Fine && !Low && !Nearly
79 -> Fine
80 -> Nearly full && !Fine
:::
## Order matters
When bands go downwards, begin with the highest.
:::py
points = int(input("Points: "))
if points >= 100:
    print("Gold")
elif points >= 60:
    print("Silver")
elif points >= 30:
    print("Bronze")
else:
    print("No medal yet")
:::
:::task py
!Fix the bug
Here the same medals are in the wrong order. Someone with 150 points gets Bronze. Put it right.
===
points = int(input("Points: "))
if points >= 30:
    print("Bronze")
elif points >= 60:
    print("Silver")
elif points >= 100:
    print("Gold")
else:
    print("No medal yet")
===
points = int(input("Points: "))
if points >= 100:
    print("Gold")
elif points >= 60:
    print("Silver")
elif points >= 30:
    print("Bronze")
else:
    print("No medal yet")
===
150 -> Gold && !Bronze
100 -> Gold
75 -> Silver && !Bronze
30 -> Bronze
10 -> No medal yet
:::
## Why not lots of ifs?
You could write separate ~if~ statements. Python would then check **every** one, even after it had found the right answer. With ~elif~ it stops early, so the code is more **efficient**. It also avoids showing two messages by accident.
:::task py
!Parcel prices
Parcels up to and including 2 kg cost £3. Heavier parcels up to and including 20 kg cost £8. Anything heavier is refused. Ask for the weight and display ~Cost: 3~, ~Cost: 8~ or ~Too heavy~
===
weight = float(input("Weight in kg: "))

===
weight = float(input("Weight in kg: "))
if weight <= 2:
    print("Cost: 3")
elif weight <= 20:
    print("Cost: 8")
else:
    print("Too heavy")
===
2 -> Cost: 3 && !8
2.1 -> Cost: 8 && !3
20 -> Cost: 8 && !heavy
20.5 -> Too heavy && !Cost
:::
:::task py
!Assignment-style problem: gym plans
A gym charges by age. Under 12s pay £8 a month, ages 12 to 17 pay £15, ages 18 to 64 pay £30, and everyone 65 or over pays £12. The user enters the member's name, their age, and the number of months. The program displays the name and the total cost, with suitable messages.
===
# Inputs

# Processes

# Outputs

===
# Inputs
name = input("Member's name: ")
age = int(input("Age: "))
months = int(input("Number of months: "))

# Processes
if age < 12:
    price = 8
elif age <= 17:
    price = 15
elif age <= 64:
    price = 30
else:
    price = 12
total = price * months

# Outputs
print("Member:", name)
print("Total cost:", total)
===
Ava;11;2 -> Ava && 16
Ben;12;2 -> Ben && 30
Cat;17;1 -> Cat && 15
Dev;18;3 -> Dev && 90
Eve;64;1 -> Eve && 30
Fay;65;4 -> Fay && 48
:::
:::task py
!Extension
Write a "What should I do today?" helper. Ask for at least one thing, such as the weather or how much energy the user has. Give at least **five** different suggestions with ~if~, ~elif~ and ~else~. Make them your own.
===

===
energy = int(input("Energy from 0 to 10: "))
if energy >= 9:
    print("Climb a hill")
elif energy >= 7:
    print("Play football")
elif energy >= 5:
    print("Walk to the shop")
elif energy >= 3:
    print("Listen to music")
else:
    print("Have a nap")
===
code:(\n\s*elif\b[\s\S]*){3} => Use at least three elif lines, so there are five paths altogether.
code:\n\s*else\s*: => Finish with else, to catch anything you did not expect.
5;5;5;5 -> !error
:::
:::quiz
?? In an if, elif, else, how many of the paths run?
+ Only one
- All that are true
- Always two
- None, unless all are true
! Python stops checking once it finds the first true condition.
?? What is elif short for?
+ else if
- else finish
- elseif loop
- equal if
! It asks a new question when the ones above were false.
?? n is 50. What is displayed?
if n > 10:
    print("X")
elif n > 40:
    print("Y")
else:
    print("Z")
+ X
- Y
- X and Y
- Z
! 50 is over 10, so the first path is taken and the rest are skipped.
?? Why is elif more efficient than several separate ifs?
+ Python stops checking after the first true condition
- Python checks every condition at the same time
- The conditions do not need to be typed in full
- The code no longer needs to be indented
! Separate ifs are all checked, even when the answer has been found.
?? Which part has no condition?
+ else
- if
- elif
- while
! else catches everything the others did not.
:::

@Implementation: repeating code
# Fixed loops | fixed-loops | Repeat code a set number of times
How would you print something 100 times? Not with 100 lines. You use a **loop**. Repeating code is also called **iteration**.
A **fixed loop** repeats a set number of times. You know how many before it starts.
## Your first loop
:::py
for turn in range(4):
    print("Row!")
print("Stop")
:::
| Part | What it is |
| ~for~ | The word that starts a fixed loop. |
| ~turn~ | The **loop variable**. It counts the turns. You choose its name. |
| ~in range(4)~ | How many times to repeat. |
| ~:~ | The colon, just like the one after ~if~ |
| The indented line | The code that repeats. |
~print("Stop")~ is not indented, so it runs once, after the loop.
**Change this and see:** make it row 10 times. Then indent the last line. What changes?
:::task py
!Fill the gaps
Make the program display ~Knock~ 3 times, then ~Who is there?~ once.
===
____ i in range(____):
    print("Knock")
print("Who is there?")
===
for i in range(3):
    print("Knock")
print("Who is there?")
===
code:^(?![\s\S]*____) => There is still a gap. The first needs the word that starts a fixed loop. The second needs a number.
- -> Knock Knock Knock Who is there? && !Knock Knock Knock Knock
:::
## The loop variable counts
You can use the loop variable inside the loop. Look closely at the first number.
:::py
for turn in range(5):
    print("turn is", turn)
:::
It starts at **0**, not 1. So ~range(5)~ gives 0, 1, 2, 3, 4. That is still five numbers.
:::trace Watch the counter
for i in range(3):
    print("Lap", i + 1)
print("Finished")
:::
Adding 1 is a simple way to show people normal numbers.
## Choose where to start
Give ~range~ two numbers. The first is where it starts. The second is where it stops, and it is **not included**.
:::py
for number in range(1, 6):
    print(number)
:::
Read ~range(1, 6)~ as "from 1, up to but not including 6".
**Change this and see:** make it count from 5 to 12.
:::task py
!Fix the bug
This should show the 7 times table from 1 × 7 to 10 × 7. It starts and ends in the wrong place. Change only the ~range~
===
for n in range(10):
    print(n, "x 7 =", n * 7)
===
for n in range(1, 11):
    print(n, "x 7 =", n * 7)
===
- -> 1 x 7 = 7 && 10 x 7 = 70 && !0 x 7 = 0 && !11 x 7
:::
:::task py
!Any times table
Ask the user which times table they want. Then display 1 to 12 times that number, in the form ~3 x 8 = 24~
===
table = int(input("Which times table? "))

===
table = int(input("Which times table? "))
for n in range(1, 13):
    print(n, "x", table, "=", n * table)
===
8 -> 1 x 8 = 8 && 3 x 8 = 24 && 12 x 8 = 96 && !13 x
5 -> 1 x 5 = 5 && 12 x 5 = 60 && !13 x
code:for\s+\w+\s+in\s+range => Use one fixed loop, not twelve print lines.
:::
## More inside the loop
You can put any code inside: inputs, sums, even an ~if~. Just indent all of it.
:::py
for player in range(3):
    score = int(input("Score: "))
    if score >= 50:
        print("Level up")
    else:
        print("Same level")
print("All players done")
:::
The ~if~ is inside the loop, so its own lines are indented twice.
**Change this and see:** show the player number in the prompt line, by adding ~print("Player", player + 1)~ at the start of the loop.
:::task py
!Countdown
Display a countdown from 5 to 1, then ~Lift off~ once. Use a fixed loop. Hint: the loop variable goes up, so what sum with it goes down?
===

===
for i in range(5):
    print(5 - i)
print("Lift off")
===
- -> 5 4 3 2 1 Lift off
code:for\s+\w+\s+in\s+range => The output is right. Now do it with a fixed loop.
:::
:::task py
!Assignment-style problem: parcel check
A sorting office weighs **6** parcels. For each one, the user enters the weight in kilograms, such as 12.5. If the weight is over 20, the program displays ~Two people needed~. If not, it displays ~Safe to lift~. When all 6 are done, it displays ~Van is ready~
===

===
for parcel in range(6):
    weight = float(input("Weight in kg: "))
    if weight > 20:
        print("Two people needed")
    else:
        print("Safe to lift")
print("Van is ready")
===
1;2;3;4;5;6 -> Safe to lift && Van is ready && !Two people
25;20;5;5;5;20.5 -> Two people needed Safe to lift && Two people needed Van is ready
21;22;23;24;25;26 -> Two people needed && !Safe to lift
code:for\s+\w+\s+in\s+range => It works. Now replace the repeated lines with a fixed loop.
:::
:::task py
!Extension
Write the words of a counting song for any number of verses. Ask how many ducks go swimming. For 3 ducks, the program displays ~3 ducks went swimming~, ~2 ducks went swimming~, ~1 ducks went swimming~, then ~No ducks came back~. Then make it say 1 duck, not 1 ducks.
===
ducks = int(input("How many ducks? "))

===
ducks = int(input("How many ducks? "))
for i in range(ducks):
    left = ducks - i
    if left == 1:
        print("1 duck went swimming")
    else:
        print(left, "ducks went swimming")
print("No ducks came back")
===
3 -> 3 ducks went swimming 2 ducks went swimming 1 duck went swimming No ducks came back
1 -> 1 duck went swimming No ducks came back
5 -> 5 ducks went swimming 4 ducks && !0 ducks && !6 ducks
:::
:::quiz
?? How many times does ~for i in range(8):~ repeat?
+ 8
- 7
- 9
- 0
! It uses the values 0 to 7, which is 8 values.
?? What is the last number displayed?
for i in range(1, 6):
    print(i)
+ 5
- 6
- 1
- 4
! The stop value, 6, is not included.
?? When should you use a fixed loop?
+ When you know how many times to repeat
- When you repeat until the user gets it right
- When there are two possible choices
- When you need to store a list
! "For each of the 20 pupils" is a fixed loop.
?? What is displayed?
for i in range(3):
    print("A")
print("B")
+ A A A B
- A B A B A B
- A A A B B B
- A B
! Only the indented line is inside the loop.
?? What is the first value of i in ~for i in range(5):~
+ 0
- 1
- 5
- 4
! range starts at 0 unless you give it a different start.
:::

# Conditional loops | conditional-loops | Repeat until something changes
Sometimes you cannot know how many repeats you need. How many tries will someone take to get a password right? One? Ten? A **conditional loop** keeps going **while** a condition is true.
## Meet while
Type a few wrong answers first. The password is ~haggis~
:::py
password = input("Password: ")
while password != "haggis":
    print("Wrong, try again")
    password = input("Password: ")
print("You are in")
:::
| Part | What it is |
| ~while~ | The word that starts a conditional loop. |
| ~password != "haggis"~ | The condition. The loop repeats while this is true. |
| The indented lines | The code that repeats. |
1. Python checks the condition.
2. If it is true, the indented code runs, then Python goes back to the check.
3. If it is false, the loop ends and Python moves on.
If you type haggis first time, the loop does not run at all.
**Change this and see:** choose a new password, and change it in the right place.
## Do not get stuck
Something inside the loop must be able to make the condition false. If not, it never ends. That is an **infinite loop**. Here is one. Run it, then press **Stop**.
:::py
lives = 3
while lives > 0:
    print("Lives left:", lives)
:::
~lives~ is always 3, so it is always over 0.
:::task py
!Fix the bug
Fix the loop so it displays 3, then 2, then 1, then ~Game over~. Add one line inside the loop.
===
lives = 3
while lives > 0:
    print("Lives left:", lives)
print("Game over")
===
lives = 3
while lives > 0:
    print("Lives left:", lives)
    lives = lives - 1
print("Game over")
===
- -> Lives left: 3 Lives left: 2 Lives left: 1 Game over && !Lives left: 0
:::
:::trace Watch it end
fuel = 3
while fuel > 0:
    print("Fuel:", fuel)
    fuel = fuel - 1
print("Empty")
:::
:::task py
!Fill the gaps
A toddler keeps asking "Are we there yet?" until you answer ~yes~. Complete the program.
===
answer = input("Are we there yet? ")
____ answer ____ "yes":
    print("Oh.")
    answer = ____("Are we there yet? ")
print("Hooray!")
===
answer = input("Are we there yet? ")
while answer != "yes":
    print("Oh.")
    answer = input("Are we there yet? ")
print("Hooray!")
===
code:^(?![\s\S]*____) => There is still a gap. You need the word for a conditional loop, the sign for "not equal to" and the instruction for asking.
no;no;yes -> Oh. Oh. Hooray!
yes -> Hooray! && !Oh
:::
## Fixed or conditional?
:::sort Fixed or conditional?
Which type of loop suits each job?
Ask for the names of 11 players = Fixed
Keep rolling a dice until you get a 6 = Conditional
Ask again until the PIN is correct = Conditional
Display the 12 times table up to 12 = Fixed
Take orders until the user types "done" = Conditional
Print 30 raffle tickets = Fixed
:::
Look for the word **until**. It often means a conditional loop. Remember that Python says **while**, so you write the opposite. "Until it is correct" becomes "while it is **not** correct".
## Count the repeats
A counter tells you how many times the loop went round. Set it to 0 first, then add 1 inside the loop.
:::py
tries = 0
answer = input("What is 8 x 7? ")
while answer != "56":
    tries = tries + 1
    answer = input("No. What is 8 x 7? ")
print("Yes. Wrong tries:", tries)
:::
**Change this and see:** make it show the total number of tries, including the right one.
:::task py
!Count until zero
Keep asking for a number until the user enters 0. Then display how many numbers they entered, not counting the 0.
===
count = 0

===
count = 0
number = int(input("Number: "))
while number != 0:
    count = count + 1
    number = int(input("Number: "))
print("You entered", count, "numbers")
===
5;8;2;0 -> 3
0 -> 0
7;0 -> 1
:::
:::task py
!Assignment-style problem: savings
A pupil is saving for a bike that costs £150. The program asks how much they save each week. It starts with £0, and adds each amount to the savings until there is at least £150. It then displays ~You can buy the bike~ and the number of weeks it took.
===

===
savings = 0
weeks = 0
while savings < 150:
    amount = float(input("Saved this week: "))
    savings = savings + amount
    weeks = weeks + 1
print("You can buy the bike")
print("Weeks:", weeks)
===
50;50;50 -> You can buy the bike && 3
150 -> You can buy the bike && 1
40;60.5;20;10;30 -> You can buy the bike && 5
:::
:::task py
!Extension
Write a guessing game. The secret number is 37. After each wrong guess, display ~Too high~ or ~Too low~. When the user is right, display ~Correct~ and the number of guesses. Later, you can use [random numbers](#sdd-functions) to make a new secret every time.
===
secret = 37

===
secret = 37
guesses = 1
guess = int(input("Your guess: "))
while guess != secret:
    if guess > secret:
        print("Too high")
    else:
        print("Too low")
    guess = int(input("Your guess: "))
    guesses = guesses + 1
print("Correct")
print("Guesses:", guesses)
===
50;20;37 -> Too high Too low Correct && 3
37 -> Correct && 1 && !Too
38;36;35;37 -> Too high Too low Too low Correct && 4
:::
:::quiz
?? What is the main difference between the two types of loop?
+ A fixed loop has a known number of repeats
- A fixed loop runs faster than a conditional loop
- A conditional loop always runs forever
- A conditional loop can only use numbers
! A conditional loop depends on a condition that may change at any time.
?? How many times does the loop run?
n = 1
while n < 4:
    n = n + 1
+ 3
- 4
- 1
- It never ends
! n is 1, then 2, then 3 inside the loop. When n is 4, the loop ends.
?? What causes an infinite loop?
+ The condition never becomes false
- The loop contains more than one line
- The condition is false at the start
- The loop is inside an if statement
! Check that the code inside the loop changes the value in the condition.
?? What happens if a while condition is false at the start?
+ The loop code never runs
- The loop code runs once
- The program shows an error
- The loop runs forever
! Python checks the condition before each repeat, including the first.
?? "Ask until the user types stop." Which line starts the loop?
+ ~while word != "stop":~
- ~while word == "stop":~
- ~for word in range("stop"):~
- ~if word != "stop":~
! Repeat while the word is not stop.
:::

# Standard algorithm: input validation | input-validation | Keep asking until the input makes sense
People make typing mistakes. If someone enters an age of 1500, every result after it is nonsense.
**Input validation** checks a value and asks again until it is acceptable. It makes your program **robust**. It is one of three **standard algorithms** you must know for National 5. A standard algorithm is a pattern that turns up in many programs.
## Why if is not enough
Type 200, then type 300.
:::py
age = int(input("Age (0 to 120): "))
if age < 0 or age > 120:
    print("Not possible")
    age = int(input("Age (0 to 120): "))
print("Saved:", age)
:::
The second mistake got through. An ~if~ only checks once.
## Use a loop
Swap ~if~ for ~while~, and it keeps checking.
:::py
age = int(input("Age (0 to 120): "))
while age < 0 or age > 120:
    print("Not possible")
    age = int(input("Age (0 to 120): "))
print("Saved:", age)
:::
There are four parts, always in this order:
1. **Ask** for the value.
2. **While** it is wrong, repeat steps 3 and 4.
3. **Tell** the user it is wrong.
4. **Ask again**.
:::trace Watch the loop catch mistakes
day = int(input("Day (1 to 31): "))
while day < 1 or day > 31:
    print("Not a real day")
    day = int(input("Day (1 to 31): "))
print("Saved:", day)
===
12
0; 45; 31
:::
The condition describes what is **wrong**, not what is right. It is wrong if it is too low **or** too high.
**Change this and see:** make it accept a shoe size from 1 to 13.
:::task py
!Fill the gaps
A raffle sells tickets numbered 1 to 200. Complete the validation.
===
ticket = int(input("Ticket number: "))
____ ticket < ____ or ticket > ____:
    print("Tickets are 1 to 200")
    ____ = int(input("Ticket number: "))
print("Good luck with", ticket)
===
ticket = int(input("Ticket number: "))
while ticket < 1 or ticket > 200:
    print("Tickets are 1 to 200")
    ticket = int(input("Ticket number: "))
print("Good luck with", ticket)
===
code:^(?![\s\S]*____) => There is still a gap. You need a loop word, the two limits, and the variable to store the new value.
50 -> Good luck with 50 && !Tickets are
1 -> Good luck with 1 && !Tickets are
200 -> Good luck with 200 && !Tickets are
0;201;7 -> Tickets are 1 to 200 && Good luck with 7
:::
:::task py
!Fix the bugs
This should accept a rating from 1 to 5. It has two mistakes. One is in the condition, and the other would make it loop forever.
===
rating = int(input("Rating (1 to 5): "))
while rating < 1 and rating > 5:
    print("Please enter 1 to 5")
print("Thanks for rating it", rating)
===
rating = int(input("Rating (1 to 5): "))
while rating < 1 or rating > 5:
    print("Please enter 1 to 5")
    rating = int(input("Rating (1 to 5): "))
print("Thanks for rating it", rating)
===
3 -> Thanks for rating it 3 && !Please
0;5 -> Please enter 1 to 5 && Thanks for rating it 5
9;-2;1 -> Please enter 1 to 5 && Thanks for rating it 1
:::
:::task py
!Percentage
Ask for a percentage from 0 to 100. While it is out of range, display ~Invalid~ and ask again. When it is fine, display ~Saved~ and the value.
===

===
percent = int(input("Percentage: "))
while percent < 0 or percent > 100:
    print("Invalid")
    percent = int(input("Percentage: "))
print("Saved", percent)
===
50 -> Saved 50 && !Invalid
101;-1;100 -> Invalid && Saved 100
0 -> Saved 0 && !Invalid
:::
## Checking text
Sometimes only a few words are allowed.
:::py
size = input("S, M or L: ")
while size != "S" and size != "M" and size != "L":
    print("Please enter S, M or L")
    size = input("S, M or L: ")
print("Size", size, "chosen")
:::
This one uses ~and~. The value is only wrong if it is not S **and** not M **and** not L.
:::task py
!Yes or no
Ask ~Do you want to play again?~ and only accept ~yes~ or ~no~. Display ~Type yes or no~ after each wrong answer. At the end, display ~You chose~ and the answer.
===

===
answer = input("Do you want to play again? ")
while answer != "yes" and answer != "no":
    print("Type yes or no")
    answer = input("Do you want to play again? ")
print("You chose", answer)
===
yes -> You chose yes && !Type
no -> You chose no && !Type
maybe;YES;no -> Type yes or no && You chose no
:::
:::task py
!Assignment-style problem: pizza orders
A takeaway sells pizzas for £9 each and delivers up to 12 at a time. The user enters the customer's name and the number of pizzas. The number must be from 1 to 12, and the program should display ~Enter 1 to 12~ and ask again if it is not. The program then calculates the cost and displays the name and the cost with suitable messages.
===
# Inputs

# Process

# Outputs

===
# Inputs
name = input("Customer's name: ")
pizzas = int(input("How many pizzas? "))
while pizzas < 1 or pizzas > 12:
    print("Enter 1 to 12")
    pizzas = int(input("How many pizzas? "))

# Process
cost = pizzas * 9

# Outputs
print("Customer:", name)
print("Cost:", cost)
===
Lewis;3 -> Lewis && 27 && !Enter 1 to 12
Mia;12 -> Mia && 108 && !Enter 1 to 12
Noor;0;13;1 -> Enter 1 to 12 && Noor && 9
:::
:::task py
!Extension
Ask for a new password. It must be typed twice. Keep asking for **both** until the two match, showing ~They do not match~ each time. Then display ~Password set after~ and the number of attempts.
===

===
attempts = 1
first = input("New password: ")
second = input("Type it again: ")
while first != second:
    print("They do not match")
    first = input("New password: ")
    second = input("Type it again: ")
    attempts = attempts + 1
print("Password set after", attempts)
===
otter;otter -> Password set after 1 && !not match
otter;oter;otter;otter -> They do not match && Password set after 2
a;b;c;d;e;e -> Password set after 3
:::
:::exam
Users must enter a number of tickets from 1 to 8. Using a programming language of your choice, write code to validate the input. (3 marks)
===
tickets = int(input("How many tickets? "))
while tickets < 1 or tickets > 8:
    print("Enter 1 to 8")
    tickets = int(input("How many tickets? "))

Marks: a conditional loop (1), correct conditions joined with OR (1), an error message and asking again inside the loop (1).
:::
:::quiz
?? Which construct does input validation need?
+ A conditional loop
- A fixed loop
- An array
- Concatenation
! Nobody knows how many times the user will get it wrong.
?? Marks must be 0 to 60. Which loop condition is right?
+ ~while mark < 0 or mark > 60:~
- ~while mark < 0 and mark > 60:~
- ~while mark >= 0 and mark <= 60:~
- ~while mark > 0 or mark < 60:~
! Repeat while the value is wrong: below 0 or above 60.
?? Why is an input line also needed inside the loop?
+ So the user can enter a new value
- So the first value is saved
- So the error message is shown
- So the loop has two lines
! Without it, the wrong value never changes and the loop is infinite.
?? What quality does validation improve?
+ Robustness
- Readability
- Efficiency
- Portability
! A robust program copes with unexpected input.
?? Why is a single if not good enough?
+ A second wrong value would be accepted
- An if cannot compare two numbers
- An if cannot show an error message
- The program would never end
! if checks once. while checks every time.
:::

# Standard algorithm: running total | running-total | Add up values inside a loop
A shop till adds each item to the total as it is scanned. That is a **running total**, the second standard algorithm.
## The pattern
:::py
total = 0
for item in range(3):
    price = float(input("Price: "))
    total = total + price
print("Total:", total)
:::
There are three parts. **Where** each one goes matters.
1. **Before** the loop, set the total to 0.
2. **Inside** the loop, add the new value to the total.
3. **After** the loop, use the total.
**Change this and see:** print the total inside the loop as well, and watch it grow.
## Follow it by hand
:::trace Watch the total grow
total = 0
for number in range(1, 5):
    total = total + number
    print("Added", number, "total is now", total)
print("Final total:", total)
:::
| Loop | number | total |
| Before | | 0 |
| 1 | 1 | 1 |
| 2 | 2 | 3 |
| 3 | 3 | 6 |
| 4 | 4 | 10 |
Exam questions may ask you to fill in a table like this. Do it one row at a time.
:::task py
!Fill the gaps
Add up the goals scored in 4 matches.
===
total = ____
for match in range(4):
    goals = int(input("Goals: "))
    total = ____ + ____
print("Goals this month:", total)
===
total = 0
for match in range(4):
    goals = int(input("Goals: "))
    total = total + goals
print("Goals this month:", total)
===
code:^(?![\s\S]*____) => There is still a gap. The total needs a starting value. Then the new total is the old total plus the goals.
2;0;3;1 -> Goals this month: 6
0;0;0;0 -> Goals this month: 0
:::
:::mistake
If ~total = 0~ is inside the loop, the total is wiped each time. You end up with only the last value.
:::
:::task py
!Fix the bugs
Someone put two lines in the wrong place. The program should add up 3 numbers and show the total **once**.
===
for i in range(3):
    total = 0
    number = int(input("Number: "))
    total = total + number
    print("Total:", total)
===
total = 0
for i in range(3):
    number = int(input("Number: "))
    total = total + number
print("Total:", total)
===
5;6;7 -> Total: 18 && !Total: 5 && !Total: 7
1;1;1 -> Total: 3 && !Total: 1 && !Total: 2
:::
## Work out an average
Once the total is ready, divide it by how many values there were. Do this **after** the loop.
:::py
total = 0
for day in range(5):
    hours = float(input("Hours of sleep: "))
    total = total + hours
average = total / 5
print("Average sleep:", average)
:::
**Change this and see:** change it to 7 days. You need to edit two numbers. A variable such as ~days = 7~ would mean you only edit one.
:::task py
!Sponsored walk
A walker records the distance for 5 days as real numbers. Display the total, then display ~Goal reached~ if it is 40 or more.
===

===
total = 0
for day in range(5):
    distance = float(input("Distance in km: "))
    total = total + distance
print("Total:", total)
if total >= 40:
    print("Goal reached")
===
10;10;10;5;5 -> 40 && Goal reached
1;2;3;4;5 -> 15 && !Goal
8.5;8.5;8.5;8.5;8.5 -> 42.5 && Goal reached
:::
## With a conditional loop
The pattern works with ~while~ too. Here, 0 means "finished".
:::py
total = 0
price = float(input("Price (0 to finish): "))
while price != 0:
    total = total + price
    price = float(input("Price (0 to finish): "))
print("To pay:", total)
:::
:::task py
!Assignment-style problem: food bank
A food bank records the weight of 4 donations in kilograms. Each weight must be more than 0 and no more than 50. If it is not, the program displays ~Check the weight~ and asks again. When all 4 are in, the program displays the total weight and the average weight, with suitable messages.
===
# Set up

# Inputs and running total

# Outputs

===
# Set up
total = 0

# Inputs and running total
for donation in range(4):
    weight = float(input("Weight in kg: "))
    while weight <= 0 or weight > 50:
        print("Check the weight")
        weight = float(input("Weight in kg: "))
    total = total + weight

# Outputs
average = total / 4
print("Total weight:", total)
print("Average weight:", average)
===
10;20;30;40 -> 100 && 25 && !Check
50;0;10;51;20;20 -> Check the weight && 100 && 25
1.5;2.5;3;3 -> 10 && 2.5
:::
:::task py
!Extension
Ask how many people are in a team. Then ask for each person's points. Display the total, the average, and ~Above target~ if the average is over 25. Your program should work for a team of any size.
===

===
people = int(input("How many people? "))
total = 0
for person in range(people):
    points = int(input("Points: "))
    total = total + points
average = total / people
print("Total:", total)
print("Average:", average)
if average > 25:
    print("Above target")
===
2;30;40 -> 70 && 35 && Above target
4;25;25;25;25 -> 100 && 25 && !Above
1;9 -> 9 && !Above
:::
:::quiz
?? Where should ~total = 0~ go?
+ Before the loop
- Inside the loop
- After the loop
- It is not needed
! The total needs a starting value, and it must only be set once.
?? What is displayed?
t = 0
for i in range(1, 4):
    t = t + i
print(t)
+ 6
- 3
- 10
- 4
! i is 1, 2 and 3, and 1 + 2 + 3 = 6.
?? Which line keeps a running total of price?
+ ~total = total + price~
- ~total = price~
- ~price = total + price~
- ~total = price + price~
! It takes the old total, adds the new price and stores the result.
?? How do you find an average using a running total?
+ Divide the total by the number of values, after the loop
- Divide each value by 2, inside the loop
- Add 1 to the total, before the loop
- Divide the total by the last value, after the loop
! The total is only complete once the loop has ended.
?? A total is always equal to the last number entered. What is the likely mistake?
+ The total is set to 0 inside the loop
- The total is displayed after the loop
- The loop repeats once too often
- The numbers were stored as integers
! It is wiped on every turn, so only the last value is left.
:::

@Implementation: functions, arrays and text
# Random, round and length | functions | Use code that is already written for you
You have been using ready-made code since your first lesson. ~print~, ~input~ and ~int~ were all written by somebody else.
A **predefined function** is ready-made code with a name. You do not need to know how it works inside. You give it something, and it gives you back an answer.
National 5 asks for three: **random**, **round** and **length**.
## Round a number
:::py
price = 10 / 3
print(price)
print(round(price, 2))
:::
| Part | What it is |
| ~round~ | The name of the function. |
| ~price~ | The number to round. |
| ~2~ | How many decimal places to keep. |
The values in the brackets are called **parameters**. A comma separates them.
**Change this and see:** round to 1 place, then to 0 places.
:::task py
!Fill the gaps
Three friends split a bill. Display what each pays, rounded to 2 decimal places.
===
total = float(input("Total bill: "))
share = ____(total / 3, ____)
print("Each pays", share)
===
total = float(input("Total bill: "))
share = round(total / 3, 2)
print("Each pays", share)
===
code:^(?![\s\S]*____) => There is still a gap. You need the name of the function, then the number of decimal places.
20 -> Each pays 6.67
50 -> Each pays 16.67
9.99 -> Each pays 3.33
:::
## Count with len
~len~ is short for length. It counts the characters in a string. Spaces count too.
:::py
word = input("Type a word: ")
print("That has", len(word), "characters")
:::
~len~ gives back an integer, so you can store it, compare it or do sums with it.
**Change this and see:** type your full name, with a space in the middle.
:::task py
!Fix the bugs
A game only allows names of up to 8 characters. This program has two mistakes. Fix it so it displays ~Name saved~ or ~Too long~
===
name = input("Player name: ")
if length(name) < 8:
    print("Name saved")
else:
    print("Too long")
===
name = input("Player name: ")
if len(name) <= 8:
    print("Name saved")
else:
    print("Too long")
===
Morag -> Name saved
Hamilton -> Name saved && !Too
Alexandra -> Too long && !saved
:::
## Optional: capital letters
This part is not on the National 5 list, but it is handy. ~.lower()~ turns a string into small letters, so ~YES~, ~Yes~ and ~yes~ all match.
:::py
answer = input("Play again? ").lower()
if answer == "yes":
    print("Here we go")
else:
    print("Bye")
:::
## Random numbers
Random numbers make games interesting. This function lives in an extra set of code called a **module**, so you have to fetch it first.
:::py
import random
dice = random.randint(1, 6)
print("You rolled a", dice)
:::
| Part | What it is |
| ~import random~ | Fetches the module. It goes at the top, once. |
| ~random.~ | "Look in the random module." |
| ~randint~ | Short for random integer. |
| ~(1, 6)~ | The lowest and highest numbers. **Both** can come up. |
**Change this and see:** press Run several times. Then turn it into a 20-sided dice.
:::mistake
~random.randint(1, 6)~ includes the 6, but ~range(1, 6)~ stops at 5. They work differently, so take care.
:::
:::task py
!Roll two dice
Store two random dice rolls, each from 1 to 6, in ~dice1~ and ~dice2~. Display both, then display ~Total:~ and their sum.
===
import random

===
import random
dice1 = random.randint(1, 6)
dice2 = random.randint(1, 6)
print("Dice 1:", dice1)
print("Dice 2:", dice2)
print("Total:", dice1 + dice2)
===
code:dice1\s*=\s*random\.randint\(\s*1\s*,\s*6\s*\) => Store the first roll with dice1 = random.randint(1, 6)
code:dice2\s*=\s*random\.randint\(\s*1\s*,\s*6\s*\) => Now do the same for dice2.
code:dice1\s*\+\s*dice2|dice2\s*\+\s*dice1 => Add dice1 and dice2 for the total.
- -> Total:
:::
:::task py
!Password check
A good password has at least 10 characters. Keep asking until the user enters one that is long enough, displaying ~Too short~ each time. Then display ~Length:~ and how many characters it has.
===

===
password = input("New password: ")
while len(password) < 10:
    print("Too short")
    password = input("New password: ")
print("Length:", len(password))
===
purpleotter -> Length: 11 && !Too short
cat;dog;bluebanana -> Too short && Length: 10
:::
:::task py
!Assignment-style problem: fuel cost
A driver wants to know the cost of a journey. The user enters the distance in miles, the miles the car does on one litre, and the price of a litre in pounds. The program calculates the litres needed and then the cost. It displays the litres to **1** decimal place and the cost to **2** decimal places, with suitable messages.
===
# Inputs

# Processes

# Outputs

===
# Inputs
distance = float(input("Distance in miles: "))
miles_per_litre = float(input("Miles for one litre: "))
price = float(input("Price of a litre: "))

# Processes
litres = distance / miles_per_litre
cost = litres * price

# Outputs
print("Litres needed:", round(litres, 1))
print("Cost:", round(cost, 2))
===
100;9;1.40 -> 11.1 && 15.56
50;11;1.35 -> 4.5 && 6.14
200;8;1.50 -> 25 && 37.5
:::
:::task py
!Extension
Write a times table test. Pick two random numbers from 2 to 12, ask the user to multiply them, and say whether they are right. Then put it in a loop so it asks **5** questions and shows a score at the end.
===
import random

===
import random
score = 0
for question in range(5):
    a = random.randint(2, 12)
    b = random.randint(2, 12)
    print("What is", a, "x", b)
    answer = int(input("Answer: "))
    if answer == a * b:
        print("Correct")
        score = score + 1
    else:
        print("No, it is", a * b)
print("Score:", score, "out of 5")
===
code:(random\.randint\(\s*2\s*,\s*12\s*\)[\s\S]*){2} => Make two random numbers from 2 to 12.
code:for\s+\w+\s+in\s+range\(|while\s => Put the question in a loop.
code:(\n[ \t]+\S[^\n]*randint[\s\S]*){2} => Move the random lines inside the loop, so every question is different.
0;0;0;0;0 -> 0
:::
:::quiz
?? What is ~len("Fort William")~?
+ 12
- 11
- 2
- 10
! The space counts: 4 + 1 + 7 = 12.
?? Which values can ~random.randint(1, 4)~ give?
+ 1, 2, 3 or 4
- 1, 2 or 3
- 2 or 3
- 0, 1, 2, 3 or 4
! randint includes both of its parameters.
?? What is ~round(7.846, 1)~?
+ 7.8
- 7.85
- 8
- 7.9
! One decimal place. The next digit is 4, so it rounds down.
?? What are the values in a function's brackets called?
+ Parameters
- Constants
- Identifiers
- Operators
! round(7.846, 1) has two parameters.
?? What is a predefined function?
+ Code that is already written and ready to use
- Code that you write once and copy each time
- A variable that never changes its value
- A loop with a set number of repeats
! print, len, round and randint are all examples.
:::

# Arrays | arrays | Store a list of values under one name
To store 30 scores you could make 30 variables: ~score1~, ~score2~, ~score3~... That is a lot of typing. An **array** holds them all under one name.
Think of a row of lockers. The row has one name, and each locker has a number.
## Make one and look inside
Python writes an array with square brackets. Commas go between the values.
:::py
scores = [12, 7, 15, 9, 20]
print(scores)
print(scores[0])
print(scores[2])
:::
:::fig array
Each value has a position number, called its **index**. The first index is 0.
:::
| Part | What it is |
| ~scores~ | The name of the whole array. |
| ~[12, 7, 15, 9, 20]~ | The values, in order. |
| ~scores[2]~ | "The value at index 2." That is the **third** one. |
**Change this and see:** show the last value, 20. Which index is it?
:::sort Which value?
For ~towns = ["Oban", "Ayr", "Wick", "Perth"]~, what does each one give?
towns[0] = Oban
towns[1] = Ayr
towns[3] = Perth
towns[2] = Wick
towns[1 + 1] = Wick
:::
:::task py
!Fill the gaps
Display the first and last snack in this array.
===
snacks = ["apple", "crisps", "banana", "nuts"]
print("First:", snacks[____])
print("Last:", snacks[____])
===
snacks = ["apple", "crisps", "banana", "nuts"]
print("First:", snacks[0])
print("Last:", snacks[3])
===
code:^(?![\s\S]*____) => There is still a gap. Put an index number in each pair of square brackets.
- -> First: apple && Last: nuts
:::
:::mistake
An array of 5 values has indexes 0 to 4. Asking for ~scores[5]~ crashes the program with an index error.
:::
:::task py
!Fix the bugs
This should display ~Mon: 4~ and ~Fri: 9~, using the array of five temperatures. It crashes. Fix it.
===
temps = [4, 6, 5, 7, 9]
print("Mon:", temps[1])
print("Fri:", temps[5])
===
temps = [4, 6, 5, 7, 9]
print("Mon:", temps[0])
print("Fri:", temps[4])
===
- -> Mon: 4 && Fri: 9
code:temps\[ => Use temps with an index, not the number itself.
:::
## Change a value
One place in an array works just like a variable.
:::py
lunch = ["soup", "salad", "pasta"]
lunch[1] = "curry"
print(lunch)
print("Tomorrow:", lunch[1])
:::
**Change this and see:** change index 0 to your favourite lunch.
:::task py
!Update the scores
Jo is at index 2. Add 5 to Jo's score, then set the score at index 0 to 0. Display the whole array.
===
scores = [30, 25, 40, 10]

print(scores)
===
scores = [30, 25, 40, 10]
scores[2] = scores[2] + 5
scores[0] = 0
print(scores)
===
- -> [0, 25, 45, 10]
code:scores\[\s*2\s*\]\s*= => Change the value with scores[2] = ...
code:scores\[\s*0\s*\]\s*= => Change the first value with scores[0] = ...
:::
## Start with an empty one
Often you do not know the values yet. Make an array of the right size, then fill it in.
:::py
names = [""] * 3
goals = [0] * 3
prices = [0.0] * 3
print(names)
print(goals)
print(prices)

names[0] = "Eilidh"
names[1] = "Omar"
print(names)
:::
~[""] * 3~ means "three empty strings". Pick the starting value to match the data type.
**All the values in an array have the same data type.** You would not mix names and scores in one array.
:::task py
!Set up three arrays
A class of **20** pupils sits a test. Create ~pupils~ for their names, ~marks~ for their marks (integers) and ~passed~ for true or false. Give each the right size and starting value.
===

===
pupils = [""] * 20
marks = [0] * 20
passed = [False] * 20
===
code:pupils\s*=\s*\[\s*""\s*\]\s*\*\s*20 => Names are strings. Start with pupils = [""] * 20
code:marks\s*=\s*\[\s*0\s*\]\s*\*\s*20 => Marks are integers. Use [0] and the size of the class.
code:passed\s*=\s*\[\s*False\s*\]\s*\*\s*20 => True or false is a Boolean. Use [False] and the size of the class.
- -> !error
:::
:::task py
!Assignment-style problem: weekend football
A coach records the number of goals in 3 matches. The program has an array of integers called ~goals~ with 3 places. The user enters each match, and the program stores it in the array. It then displays the goals from the **first** match, the goals from the **last** match, and the total for all three.
Use one line for each input for now. In the next lesson, a loop will do it for you.
===
# Set up the array

# Inputs

# Outputs

===
# Set up the array
goals = [0] * 3

# Inputs
goals[0] = int(input("Goals in match 1: "))
goals[1] = int(input("Goals in match 2: "))
goals[2] = int(input("Goals in match 3: "))

# Outputs
print("First match:", goals[0])
print("Last match:", goals[2])
print("Total:", goals[0] + goals[1] + goals[2])
===
code:goals\s*=\s*\[ => Begin by creating an array called goals.
2;0;5 -> 2 && 5 && 7
1;3;4 -> 1 && 4 && 8
:::
:::task py
!Extension
Make a fortune teller. Put at least **five** fortunes in an array. Pick a random index and display that fortune. Remember that five values have indexes 0 to 4.
===
import random

===
import random
fortunes = ["You will find a pound.", "Beware of seagulls.", "A nap is coming.", "Your bus will be on time.", "Someone will share crisps."]
pick = random.randint(0, 4)
print(fortunes[pick])
===
code:\[\s*"[^"]*"(\s*,\s*"[^"]*"){4} => Make an array with at least five strings in it.
code:random\.randint\(\s*0\s*, => Pick a random index. The lowest one is 0.
code:\w+\[[^\]"]+\] => Use the random number as the index, such as fortunes[pick]
- -> !error
:::
:::quiz
?? towns = ["Oban", "Ayr", "Wick"]. What is ~towns[1]~?
+ Ayr
- Oban
- Wick
- An error
! Index 0 is Oban, so index 1 is the second value.
?? What is the last index in an array of 20 values?
+ 19
- 20
- 21
- 18
! Counting starts at 0, so the last index is one less than the length.
?? Why use an array for 30 test marks?
+ One name and one loop can handle all of them
- It stores numbers more accurately
- It sorts the marks into order for you
- It can mix strings and real numbers
! With 30 separate variables, you would need 30 lines to do each job.
?? What does ~[0] * 5~ make?
+ An array of five zeros
- The number 0
- An array holding only 5
- An error
! It creates an array with 5 places, ready to be filled.
?? What is an index?
+ The position number of a value in an array
- The number of values in an array
- The largest value in an array
- The data type of an array
! It goes in the square brackets.
:::

# Arrays with fixed loops | array-loops | Fill and display a whole array with a few lines
An array has indexes 0, 1, 2, 3... A fixed loop counts 0, 1, 2, 3... They fit together perfectly.
## Show every value
Here is the long way, then the short way. They do the same job.
:::py
pets = ["cat", "dog", "newt"]

# The long way
print(pets[0])
print(pets[1])
print(pets[2])

# The short way
for i in range(3):
    print(pets[i])
:::
The first time round, ~i~ is 0, so ~pets[i]~ means ~pets[0]~. Then ~i~ is 1, and so on.
:::trace Watch i pick each value
pets = ["cat", "dog", "newt"]
for i in range(3):
    print(i, pets[i])
:::
**Change this and see:** add two more pets to the first program. The long way needs two new lines. The short way needs one number changed.
:::task py
!Fill the gaps
Display all 4 rivers, each on its own line.
===
rivers = ["Tay", "Clyde", "Forth", "Spey"]
for i in range(____):
    print(rivers[____])
===
rivers = ["Tay", "Clyde", "Forth", "Spey"]
for i in range(4):
    print(rivers[i])
===
code:^(?![\s\S]*____) => There is still a gap. The first is how many values there are. The second is the loop variable.
- -> Tay Clyde Forth Spey
:::
## Fill an array from the user
Make the array first. Then let the loop ask for each value and put it in the next place.
:::py
names = [""] * 3
for i in range(3):
    names[i] = input("Name: ")
print(names)
:::
Filling an array is called **populating** it.
It is kinder to tell the user which one you want. Show ~i + 1~, because people count from 1.
:::py
names = [""] * 3
for i in range(3):
    print("Player", i + 1)
    names[i] = input("Name: ")
print("First player:", names[0])
:::
**Change this and see:** make it work for 5 players. How many numbers did you have to change?
:::task py
!Lap times
Store 4 lap times (real numbers) from the user in an array called ~laps~. Then display the last one, using its index.
===
laps = [0.0] * 4

===
laps = [0.0] * 4
for i in range(4):
    laps[i] = float(input("Lap time: "))
print("Last lap:", laps[3])
===
61.2;59.8;60.4;58.9 -> 58.9
50;51;52;53.5 -> 53.5
code:laps\[\s*\w+\s*\]\s*= => Store each time in the array, with laps[i] = ...
:::
:::task py
!Fix the bugs
This should store 3 songs, then list them all. It has two mistakes, and only the last song is ever shown properly.
===
songs = [""] * 3
for i in range(3):
    songs[0] = input("Song: ")
for i in range(3):
    print("Playing", songs[2])
===
songs = [""] * 3
for i in range(3):
    songs[i] = input("Song: ")
for i in range(3):
    print("Playing", songs[i])
===
Sunrise;Tides;Echo -> Playing Sunrise Playing Tides Playing Echo
A1;B2;C3 -> Playing A1 Playing B2 Playing C3
:::
## Two arrays side by side
Use one array for names and another for scores. The same index goes with the same person. These are called **parallel arrays**.
:::py
names = ["Ava", "Ben", "Cat"]
scores = [14, 9, 17]
for i in range(3):
    print(names[i], "scored", scores[i])
:::
Ben is at index 1, and so is his score.
:::task py
!Who and how old?
Ask for the name and then the age of 3 people. Store them in two arrays. When **all** of them have been entered, display a line for each person such as ~Ava is 14~
===
names = [""] * 3
ages = [0] * 3

===
names = [""] * 3
ages = [0] * 3
for i in range(3):
    names[i] = input("Name: ")
    ages[i] = int(input("Age: "))
for i in range(3):
    print(names[i], "is", ages[i])
===
Ava;14;Ben;15;Cat;16 -> Ava is 14 Ben is 15 Cat is 16
Di;40;Ed;50;Flo;60 -> Di is 40 Ed is 50 Flo is 60
code:(for\s+\w+\s+in\s+range[\s\S]*){2} => Use two loops: one to fill the arrays, then one to display them.
:::
:::task py
!Assignment-style problem: bake sale
Five stalls take part in a bake sale. For each stall, the user enters its name and the money it raised, such as 24.50. The money must not be less than 0, and the program displays ~Cannot be negative~ and asks again if it is. Store the names and amounts in two arrays. Then display every stall with its amount, followed by the total raised.
===
# Set up

# Inputs

# Outputs

===
# Set up
stalls = [""] * 5
money = [0.0] * 5
total = 0

# Inputs
for i in range(5):
    stalls[i] = input("Name of stall: ")
    money[i] = float(input("Money raised: "))
    while money[i] < 0:
        print("Cannot be negative")
        money[i] = float(input("Money raised: "))
    total = total + money[i]

# Outputs
for i in range(5):
    print(stalls[i], money[i])
print("Total raised:", total)
===
Pies;10;Buns;20;Tea;5.5;Jam;4.5;Cake;30 -> Pies 10 && Jam 4.5 && Cake 30 && 70 && !negative
Pies;-5;1;Buns;2;Tea;3;Jam;4;Cake;-1;5 -> Cannot be negative && Pies 1 && Cake 5 && 15
code:(=\s*\[[^\]]*\]\s*\*\s*5[\s\S]*){2} => Set up two arrays with 5 places each.
:::
:::task py
!Extension
Store the questions and answers for a quiz in two parallel arrays, then use **one** loop to ask every question and count the score. Your quiz needs at least 4 questions. See how easy it is to add a fifth?
===
questions = [""]
answers = [""]

===
questions = ["What is 6 x 7? ", "Capital of Wales? ", "How many bits in a byte? ", "Opposite of true? "]
answers = ["42", "Cardiff", "8", "false"]
score = 0
for i in range(4):
    answer = input(questions[i])
    if answer == answers[i]:
        print("Correct")
        score = score + 1
    else:
        print("No, it was", answers[i])
print("Score:", score, "out of 4")
===
code:questions\s*=\s*\[\s*"[^"]*"(\s*,\s*"[^"]*"){3} => Put at least four questions in the array.
code:answers\s*=\s*\[\s*"[^"]*"(\s*,\s*"[^"]*"){3} => Put at least four answers in the other array.
code:questions\[\s*[a-z]\w*\s*\] => Use the loop variable to pick each question, such as questions[i]
code:answers\[\s*[a-z]\w*\s*\] => Use the same loop variable to pick the matching answer.
zz;zz;zz;zz;zz;zz;zz;zz;zz;zz;zz;zz -> 0
:::
:::quiz
?? Why do fixed loops and arrays work well together?
+ The loop variable can be used as the index
- Both can only hold whole numbers
- An array can only be used inside a loop
- The loop sorts the array as it goes
! The counter moves from 0 upwards, just like the indexes.
?? What does it mean to populate an array?
+ Put values into it
- Take values out of it
- Count the values in it
- Give it a new name
! A fixed loop with an input line is the usual way.
?? names[2] is "Finn". Where is Finn's mark in the parallel array marks?
+ marks[2]
- marks[3]
- marks["Finn"]
- marks[1]
! In parallel arrays, matching values share an index.
?? What is displayed?
n = [5, 6, 7]
for i in range(2):
    print(n[i])
+ 5 then 6
- 5 then 6 then 7
- 6 then 7
- 0 then 1
! i is 0 and then 1, so the last value is not reached.
?? Which line stores an input in the next place in the array?
+ ~names[i] = input("Name: ")~
- ~names = input("Name: ")~
- ~names[0] = input("Name: ")~
- ~i[names] = input("Name: ")~
! i changes on each turn, so each name goes in a new place.
:::

# Joining strings | concatenation | Build new text from smaller pieces
**Concatenation** means joining strings end to end. It is a long word for a simple idea, and you should use it in the exam.
## Join with +
With numbers, ~+~ adds. With strings, ~+~ joins.
:::py
first = "Isla"
last = "Reid"
full = first + last
print(full)
:::
The names are squashed together. Python joins exactly what you give it, and nothing more. If you want a space, join one in.
:::py
first = "Isla"
last = "Reid"
full = first + " " + last
print(full)
:::
~" "~ is a string with one space in it.
**Change this and see:** make it show ~Reid, Isla~ with a comma in the middle.
:::task py
!Fill the gaps
Make a web address from the name of a shop. For ~clydepaws~ it should be ~www.clydepaws.scot~
===
shop = input("Name of shop: ")
address = "www." ____ shop ____ ".scot"
print(address)
===
shop = input("Name of shop: ")
address = "www." + shop + ".scot"
print(address)
===
code:^(?![\s\S]*____) => There is still a gap. Which sign joins strings?
clydepaws -> www.clydepaws.scot
taytails -> www.taytails.scot
:::
## Comma or plus?
You have used commas in ~print~. What is the difference?
| | Comma | Plus |
| Where | Only inside ~print~ | Anywhere |
| Spaces | Adds one for you | Adds none |
| Numbers | Works with any type | Strings only |
| Result | Shown, then gone | Can be stored in a variable |
## Joining a number
You cannot join a number to a string. Turn it into text first with ~str~
:::py
level = 7
message = "You are on level " + str(level)
print(message)
:::
**Change this and see:** take out ~str~ and its brackets, and run it to see the error. It is worth knowing what it looks like.
:::task py
!Fix the bugs
This should display ~Seat: B12~. One line crashes, and there is a space missing after the colon.
===
row = "B"
number = 12
seat = row + number
label = "Seat:" + seat
print(label)
===
row = "B"
number = 12
seat = row + str(number)
label = "Seat: " + seat
print(label)
===
- -> Seat: B12
code:\+ => Join the parts with + and do not type the answer yourself.
code:number\s*=\s*12 => Leave number as an integer, and convert it when you join it.
:::
:::task py
!School username
A school username is the first name, then a full stop, then the year of entry. Ask for the first name (a string) and the year (an integer), then display the username. For example: ~ross.2026~
===
name = input("First name: ")
year = int(input("Year: "))

===
name = input("First name: ")
year = int(input("Year: "))
username = name + "." + str(year)
print(username)
===
ross;2026 -> ross.2026
amy;2024 -> amy.2024
:::
## Build a string in a loop
Start with an empty string, ~""~, and join a bit more on each turn. It is like a running total, but for text.
:::py
line = ""
for i in range(10):
    line = line + "=-"
print(line)
:::
:::trace Watch it grow
word = ""
for i in range(4):
    word = word + "ha"
print(word)
:::
:::task py
!Stars for a review
Ask for a rating from 1 to 5. Build a string with that many ~*~ symbols using a loop. Display it after the word ~Rating:~ so that 4 gives ~Rating: ****~
===
rating = int(input("Rating (1 to 5): "))
stars = ""

===
rating = int(input("Rating (1 to 5): "))
stars = ""
for i in range(rating):
    stars = stars + "*"
print("Rating:", stars)
===
4 -> Rating: **** && !*****
1 -> Rating: * && !**
5 -> Rating: *****
code:stars\s*=\s*stars\s*\+ => Build the string by joining one star at a time to stars.
:::
:::task py
!Assignment-style problem: library codes
A library gives every book a code. It is made from the first word of the title, a hyphen, the number of pages, another hyphen, and the shelf letter. For example: ~Kidnapped-288-C~. The user enters the word, the number of pages (an integer from 1 to 2000, which must be validated with the message ~Enter 1 to 2000~) and the shelf letter. The program creates the code, stores it in a variable called ~code~, and displays it.
===

===
word = input("First word of the title: ")
pages = int(input("Number of pages: "))
while pages < 1 or pages > 2000:
    print("Enter 1 to 2000")
    pages = int(input("Number of pages: "))
shelf = input("Shelf letter: ")

code = word + "-" + str(pages) + "-" + shelf
print("Code:", code)
===
Kidnapped;288;C -> Kidnapped-288-C && !Enter 1 to 2000
Emma;0;2001;474;A -> Enter 1 to 2000 && Emma-474-A
code:code\s*=\s*[^\n]*\+ => Use + to join the parts, and store the result in a variable called code.
:::
:::task py
!Extension
Write a program that makes up a gamer tag. Ask for a favourite animal and a favourite colour. Join them with a random number from 10 to 99, for example ~TealOtter47~. Then display **three** different tags for the user to choose from.
===
import random

===
import random
animal = input("Favourite animal: ")
colour = input("Favourite colour: ")
print("Here are three tags:")
for i in range(3):
    tag = colour + animal + str(random.randint(10, 99))
    print(tag)
===
code:random\.randint\(\s*10\s*,\s*99\s*\) => Make a random number from 10 to 99.
code:str\( => Turn the number into a string with str before you join it.
code:for\s+\w+\s+in\s+range|(randint[\s\S]*){3} => Make three tags. A fixed loop is the short way.
Otter;Teal -> Otter && Teal
:::
:::quiz
?? What does ~"sun" + "set"~ give?
+ sunset
- sun set
- sun+set
- An error message
! Concatenation joins them with nothing in between.
?? What is the term for joining two strings?
+ Concatenation
- Assignment
- Iteration
- Validation
! Use this exact word in the exam.
?? Why does ~"Age: " + 15~ cause an error?
+ A string cannot be joined to an integer
- There is a space after the colon
- The number is too small
- The word Age has a capital letter
! Use str(15) to turn the number into a string.
?? What does this display?
a = "4"
b = "2"
print(a + b)
+ 42
- 6
- 4 2
- a + b
! Both are strings, so + joins them.
?? first is "Ann" and last is "Lee". Which gives Ann Lee?
+ ~first + " " + last~
- ~first + last~
- ~"first" + "last"~
- ~first " " last~
! You have to join in the space yourself.
:::

# Standard algorithm: traversing an array | traversing | Visit every value in an array and do something with it
To **traverse** an array is to visit each value in turn, from first to last. This is the third standard algorithm.
## Let len do the counting
:::py
goals = [2, 0, 3, 1, 4]
for i in range(len(goals)):
    print("Match", i + 1, "goals:", goals[i])
:::
Read ~range(len(goals))~ from the inside out. ~len(goals)~ is 5, so it becomes ~range(5)~, and ~i~ goes from 0 to 4. That is every index.
Using ~len~ means the loop still works when the array grows.
**Change this and see:** add three more matches to the array. You do not need to touch the loop.
:::task py
!Fill the gaps
Display every price in the array with a pound sign in front, such as ~£ 5~
===
prices = [5, 12, 8, 3]
for i in range(____(prices)):
    print("£", ____[i])
===
prices = [5, 12, 8, 3]
for i in range(len(prices)):
    print("£", prices[i])
===
code:^(?![\s\S]*____) => There is still a gap. The first is the function that counts. The second is the name of the array.
- -> £ 5 £ 12 £ 8 £ 3
:::
:::mistake
~i~ is the **position**. ~goals[i]~ is the **value** at that position. Mixing them up is very common, so read each line slowly.
:::
## Add them all up
Put the running total and the traversal together.
:::py
rain = [4, 0, 7, 2, 9, 1, 5]
total = 0
for i in range(len(rain)):
    total = total + rain[i]
print("Total rain:", total)
print("Average:", total / len(rain))
:::
:::task py
!Fix the bug
This should show the total of the array, which is 50. It shows 6. What is being added up?
===
points = [20, 5, 15, 10]
total = 0
for i in range(len(points)):
    total = total + i
print("Total:", total)
===
points = [20, 5, 15, 10]
total = 0
for i in range(len(points)):
    total = total + points[i]
print("Total:", total)
===
- -> Total: 50
code:total\s*=\s*total\s*\+\s*points\[ => Add each value from the array to the total.
:::
## Pick some out
Put an ~if~ inside the loop to act on only the values you want. Here are two parallel arrays.
:::py
names = ["Eilidh", "Omar", "Finn", "Zofia"]
marks = [34, 48, 29, 41]
for i in range(len(marks)):
    if marks[i] >= 40:
        print(names[i], "scored", marks[i])
:::
:::trace Follow the if
marks = [34, 48, 41]
count = 0
for i in range(len(marks)):
    if marks[i] >= 40:
        count = count + 1
print("Passed:", count)
:::
**Change this and see:** in the first program, list the people who scored **under** 40 instead.
:::task py
!Cold days
The array holds the temperature at noon each day. Traverse it, count the days below 5 degrees, and display how many cold days there were.
===
temps = [7, 3, 5, 1, 9, 4, 12]
cold = 0

===
temps = [7, 3, 5, 1, 9, 4, 12]
cold = 0
for i in range(len(temps)):
    if temps[i] < 5:
        cold = cold + 1
print("Cold days:", cold)
===
- -> 3
code:temps\[\s*\w+\s*\]\s*< => Compare each value in the array with 5, using temps[i] < 5
:::
:::task py
!Who gets a letter?
Pupils with more than 3 late marks get a letter. Display the **name** of each one, and nobody else.
===
names = ["Ava", "Ben", "Cat", "Dev", "Eve"]
lates = [0, 5, 3, 4, 1]

===
names = ["Ava", "Ben", "Cat", "Dev", "Eve"]
lates = [0, 5, 3, 4, 1]
for i in range(len(names)):
    if lates[i] > 3:
        print(names[i])
===
- -> Ben Dev && !Ava && !Cat && !Eve
code:lates\[\s*\w+\s*\]\s*> => Use an if inside a loop to compare lates[i] with 3.
:::
:::task py
!Assignment-style problem: reading challenge
A librarian runs a reading challenge for 6 pupils. The user enters the number of pages each pupil read, and the program stores them in an array of integers. The program then traverses the array to find how many pupils read 100 pages or more, and the total number of pages. It displays both. If the total is over 500, it also displays ~Class prize~
===
# Set up

# Inputs

# Processes

# Outputs

===
# Set up
pages = [0] * 6
over_100 = 0
total = 0

# Inputs
for i in range(6):
    pages[i] = int(input("Pages read: "))

# Processes
for i in range(len(pages)):
    total = total + pages[i]
    if pages[i] >= 100:
        over_100 = over_100 + 1

# Outputs
print("Pupils with 100 pages or more:", over_100)
print("Total pages:", total)
if total > 500:
    print("Class prize")
===
code:=\s*\[\s*0\s*\]\s*\*\s*6 => Create an array of 6 integers, with [0] * 6
100;99;150;20;200;5 -> 3 && 574 && Class prize
10;10;10;10;10;10 -> 0 && 60 && !prize
100;100;100;100;100;0 -> 5 && 500 && !prize
:::
:::task py
!Extension
A phone shows a chart of daily steps. For each day, display its name and one ~#~ for every 1000 steps, such as ~Tue ####~. Build each bar with a loop or by multiplying a string. Then change the data and make it your own.
===
days = ["Mon", "Tue", "Wed", "Thu", "Fri"]
steps = [2000, 4000, 7000, 3000, 9000]

===
days = ["Mon", "Tue", "Wed", "Thu", "Fri"]
steps = [2000, 4000, 7000, 3000, 9000]
for i in range(len(days)):
    bar = "#" * int(steps[i] / 1000)
    print(days[i], bar)
===
- -> ##
code:for\s+\w+\s+in\s+range\(\s*len\( => Traverse the arrays with a loop that uses len.
code:steps\[\s*\w+\s*\] => Work out the length of each bar from steps[i]
code:days\[\s*\w+\s*\] => Show the name of each day with days[i]
:::
:::quiz
?? What does it mean to traverse an array?
+ Visit each value in turn
- Sort the values into order
- Delete the last value
- Copy the array to a file
! A fixed loop moves through every index.
?? Which loop visits every value in an array called ages?
+ ~for i in range(len(ages)):~
- ~for i in range(ages):~
- ~for i in range(1, len(ages)):~
- ~while ages:~
! It covers index 0 up to the last one. Starting at 1 misses the first value.
?? What does this display?
n = [4, 9, 6]
for i in range(3):
    if n[i] > 5:
        print(n[i])
+ 9 then 6
- 4 then 9 then 6
- 1 then 2
- 9 only
! It displays the values greater than 5, not their index numbers.
?? Inside the loop, what is the difference between i and marks[i]?
+ i is the position and marks[i] is the value there
- i is the value and marks[i] is the position
- They are always the same
- i is a string and marks[i] is a number
! Mixing these up is a very common error.
?? Why use ~len(marks)~ in place of the number 30?
+ The loop still works if the array changes size
- The loop runs a lot faster
- The marks are converted to integers
- The array cannot be changed by mistake
! len counts the values for you every time.
:::

@Analysis
# Purpose and functional requirements | requirements | Pin down what a program is for and what it must do
You can write programs now. Bigger ones need some thinking first. Before you design anything, you need two things: the **purpose** and the **functional requirements**.
- The **purpose** is a short description of what the program is for.
- The **functional requirements** list what the program must do, split into **inputs**, **processes** and **outputs**. You met those three in [input, process, output](#sdd-user-input).
## A worked example
A cinema wants a program. Staff enter the number of adult and child tickets. Adults pay £9 and children pay £6. The program shows the total cost.
| | Requirement |
| Purpose | To calculate and show the total cost of a group's cinema tickets. |
| Inputs | Number of adult tickets, number of child tickets |
| Processes | Calculate the total cost: adults × 9 + children × 6 |
| Outputs | The total cost |
:::key How to find them
- **Inputs** are values the user types in. Look for "enter" or "asks for".
- **Processes** are jobs done with the data. Look for "calculate", "check", "count" and "select".
- **Outputs** are what the user sees. Look for "display" or "show".
:::
:::mistake
The ticket prices are not inputs here. The user never types them in, because they are fixed inside the program.
:::
:::sort Input, process or output?
A gym program asks for a member's age and their minutes on each of 5 machines. It works out the total and shows a message if the total is over 60.
Member's age = Input
Add up the five times = Process
Minutes on each machine = Input
Check whether the total is over 60 = Process
Message on screen = Output
:::
:::exam
A program stores the heights of 20 pupils in metres. It finds the average height and displays it to two decimal places. State one input, one process and one output. (3 marks)
===
Input: the height of each of the 20 pupils (1)
Process: calculate the average height, or round the average to two decimal places (1)
Output: the average height (1)
:::
## Be a detective
You can work out the requirements of a program by running it. Try this one, and watch what goes in and what comes out.
:::py
shirts = int(input("How many shirts? "))
minutes = shirts * 4
print("Ironing time in minutes:", minutes)
:::
What did you type? That is the input. What did it show? That is the output. What happened in between? That is the process.
:::task py
!Write the requirements
Write the purpose and requirements of the ironing program. Type your answers between the quotation marks. You do not need to change anything else.
===
purpose = ""
input_1 = ""
process_1 = ""
output_1 = ""
===
purpose = "To work out how long it takes to iron some shirts"
input_1 = "Number of shirts"
process_1 = "Multiply the number of shirts by 4"
output_1 = "The ironing time in minutes"
===
code:purpose\s*=\s*"[^"\n]{15} => Write a full sentence for the purpose. What is the program for?
code:purpose\s*=\s*"[^"\n]*([Tt]ime|[Ll]ong|[Mm]inute|[Ii]ron) => The purpose should say that it finds out how long the ironing takes.
code:input_1\s*=\s*"[^"\n]*([Ss]hirt|[Tt]op|[Cc]lothes|[Ii]tem|[Hh]ow many|[Nn]umber|[Aa]mount) => The input is what the user types in. Look at the prompt in the first line.
code:process_1\s*=\s*"[^"\n]*([Mm]ultipl|[Tt]imes|[Cc]alculate|[Ww]ork|[Ff]ind|\*|4|[Ff]our) => The process is the sum in the middle. Say what is done with the number of shirts.
code:output_1\s*=\s*"[^"\n]*([Tt]ime|[Mm]inute|[Ll]ong|[Ii]ron) => The output is what appears on the screen at the end.
:::
:::task py
!Extension
This time there is no program to run, only a description. Read it once for each gap.
Speed is the distance divided by the time. "A runner enters the distance of a race and the time they took. The program calculates their speed and displays it." Fill in the requirements. There are **two** inputs.
===
purpose = ""
input_1 = ""
input_2 = ""
process_1 = ""
output_1 = ""
===
purpose = "To calculate a runner's average speed in a race"
input_1 = "Distance of the race"
input_2 = "Time taken"
process_1 = "Calculate speed: distance divided by time"
output_1 = "The speed"
===
code:purpose\s*=\s*"[^"\n]{15} => Write a full sentence for the purpose.
code:input_[12]\s*=\s*"[^"\n]*[Dd]istance => One input is missing. How far was the race?
code:input_[12]\s*=\s*"[^"\n]*[Tt]ime => One input is missing. What else does the runner enter?
code:process_1\s*=\s*"[^"\n]*([Dd]ivid|/|÷|[Cc]alculat|[Ww]ork|[Ff]ind) => The process is the sum that gives the speed.
code:output_1\s*=\s*"[^"\n]*[Ss]peed => What does the program show at the end?
:::
:::quiz
?? What do functional requirements describe?
+ What the program must do: its inputs, processes and outputs
- Who will use the program and what they already know
- How long the program will take to write and test
- Which programming language will be used to write it
! At National 5, functional requirements are defined in terms of inputs, processes and outputs.
?? A program asks for a distance in miles and shows it in kilometres. What is the process?
+ Convert miles to kilometres
- Enter the distance in miles
- Show the distance in kilometres
- Store the user's name
! The conversion is the work done between the input and the output.
?? "To help a coach pick the fastest runner from a set of race times." What is this?
+ The purpose
- An input
- A process
- A test plan
! It says what the whole program is for, not one single step.
?? VAT is always 20% in a program. Is the VAT rate an input?
+ No, because the user does not enter it
- Yes, because the program uses it
- Yes, because it is a number
- No, because it is an output
! Inputs are entered while the program runs. A fixed value is part of the process.
:::

@Design
# Data types and structures | data-types | Choose the right kind of storage for each piece of data
You have used these in your programs already. In the exam, you must name the best one for each piece of data.
Every value in a program has a **data type**. Picking the right one tells the computer how to store the value and what it can do with it.
| Data type | Holds | Example |
| Character | One letter, digit or symbol | ~"B"~ |
| String | A list of characters | ~"Oban"~ |
| Integer | A whole number | ~42~ |
| Real | A number with a decimal point | ~3.75~ |
| Boolean | One of two values, true or false | ~True~ |
## One structure: the 1-D array
A **1-D array** holds a list of values under one name, as you saw in [arrays](#sdd-arrays). All of the values have the **same data type**. A week of temperatures could be an array of 7 real numbers.
:::sort Pick the data type
Choose the best type for each value.
A shoe size such as 5.5 = Real
Number of pupils in a class = Integer
A phone number = String
Whether a light is on = Boolean
A surname = String
The price of a sandwich = Real
:::
:::mistake
Store phone numbers as **strings**, not integers. An integer loses the 0 at the start, and you never do sums with a phone number.
:::
:::exam
A program stores whether each of 30 pupils has paid for a trip. State the most suitable data structure and data type. (2 marks)
===
An array (1) of Boolean (1).
:::
## Ask Python
Python can tell you the type of a value. It uses short names: ~str~ for string, ~int~ for integer, ~float~ for real and ~bool~ for Boolean.
:::py
print(type("Oban"))
print(type(42))
print(type(3.75))
print(type(True))
print(type("42"))
:::
**Change this and see:** put your own values in the brackets. Guess the type before you press Run.
:::task py
!Data for a phone contact
A phone stores details for each contact. Give each variable a sensible value of the right **type**.
~birthday_day~ is the day of the month, such as 14. ~favourite~ records whether this person is one of your favourite contacts, so it is either true or false.
===
full_name = 0
phone_number = 0
birthday_day = ""
favourite = ""
===
full_name = "Isla Reid"
phone_number = "07700 900123"
birthday_day = 14
favourite = True
===
code:full_name\s*=\s*" => A name is a string, so it needs quotation marks.
code:phone_number\s*=\s*" => Store a phone number as a string, or the 0 at the start will be lost.
code:birthday_day\s*=\s*\d+\s*(\n|$) => The day of the month is an integer, with no quotation marks.
code:favourite\s*=\s*(True|False) => A favourite is either True or False. Use a capital letter and no quotation marks.
- -> !error
:::
:::task py
!Extension
A weather app stores 7 noon temperatures for one town. Create a variable called ~town~, and an array called ~temps~ with 7 real numbers in it, such as 11.5. Separate them with commas inside square brackets.
===
town = ""
temps = []
===
town = "Oban"
temps = [11.5, 12.0, 9.8, 10.1, 13.4, 14.0, 12.2]
===
code:town\s*=\s*"[^"]+" => Put the name of a town between the quotation marks.
code:temps\s*=\s*\[ => An array starts with a square bracket.
code:temps\s*=\s*\[\s*-?\d+\.\d+(\s*,\s*-?\d+\.\d+){6}\s*\] => The array needs exactly 7 real numbers with commas between them. Give each one a decimal point, such as 12.0
- -> !error
:::
:::quiz
?? Which data type is best for the number of goals in a match?
+ Integer
- Real
- String
- Boolean
! Goals are whole numbers and you may want to add them up.
?? Which data type is best for a weight in kilograms, such as 61.4?
+ Real
- Integer
- Character
- Boolean
! Numbers with a decimal point are real numbers.
?? What is true of every value in a 1-D array?
+ They all have the same data type
- They are all whole numbers
- They are all different
- They are sorted in order
! An array holds many values of one type under one name.
?? Which data type stores only two possible values?
+ Boolean
- Character
- Integer
- String
! A Boolean is either true or false.
:::

# Structure diagrams | structure-diagrams | Break a problem into smaller boxes
A **structure diagram** shows a program as a tree. The whole problem is at the top. Each level below splits it into smaller steps.
:::fig structshapes
The shapes in a structure diagram
:::
A **process** is a job, such as a sum. A **predefined process** is code that is already written, such as the function ~round~ or ~len~.
## How to read one
Start at the top, then follow the boxes from **left to right**. When a box has others under it, finish those before you move right.
:::fig structure
This program adds up 7 days of rainfall, then finds the average.
:::
The same design in Python:
:::py
total = 0
for day in range(7):
    rainfall = float(input("Rainfall in mm: "))
    total = total + rainfall
average = total / 7
print("Average rainfall:", average)
:::
:::key
- Read from the top down, and from left to right.
- A rounded box is a loop, and a hexagon is a selection.
- Steps inside a loop are drawn **below** the loop.
:::
## Build your own
Get some paper. A program asks for the length of 4 songs, adds them up, then shows the total. Draw its structure diagram, with the whole problem at the top. Then use this to check it.
:::sort Where does each box go?
Choose the level for each box in your diagram.
Playlist length = Top
Add up the 4 songs = Middle
Display the total = Middle
Get the length of a song = Under the loop
Add the length to the total = Under the loop
:::
:::task py
!From diagram to code
Turn your diagram into Python. Ask for 4 lengths in minutes (real numbers) and display the total.
===
total = 0

===
total = 0
for song in range(4):
    length = float(input("Length in minutes: "))
    total = total + length
print("Total length:", total)
===
3;4;2.5;3.5 -> 13
1;1;1;1 -> 4
code:for\s+\w+\s+in\s+range => Your diagram has a loop box, so the code needs a fixed loop.
:::
:::exam
A program gets the ages of 8 people, finds the average age and displays it. Name the steps that belong on the second level of its structure diagram, and explain which one needs a loop. (3 marks)
===
Get the ages and add them up (1), and then calculate the average and display it (1).
Getting the ages needs a loop, because it is repeated for each of the 8 people (1).
:::
:::quiz
?? In what order do you follow the boxes on one level?
+ Left to right
- Right to left
- Largest first
- Any order you like
! A structure diagram is read from the top down and left to right.
?? What shape shows a loop?
+ A box with rounded ends
- A diamond
- A hexagon
- A box with double sides
! The rounded box is a loop. The hexagon is a selection.
?? In the rainfall diagram, how many times is "Add to total" carried out?
+ 7
- 1
- 2
- 8
! It is under the loop, so it repeats once for each of the 7 days.
?? What is the main benefit of a structure diagram?
+ It breaks a large problem into smaller ones
- It finds the errors in finished code
- It shows how the screen will look
- It makes the program run faster
! Smaller steps are easier to understand and to code.
:::

# Flowcharts | flowcharts | Show the path through a program with arrows
A **flowchart** uses shapes joined by arrows. The arrows show the exact order of the steps, so it is easy to see where a program makes decisions and repeats.
:::fig flowshapes
Flowchart shapes
:::
**Initialisation** means giving variables their starting values, such as ~total = 0~. A **predefined process** is code that is already written, such as the function ~round~.
The small circle is a **connector**. Use a matching pair, both marked A, when a line would be too long to draw.
## Decisions and loops
A decision has **two ways out**, marked Yes and No. If one of the arrows goes back up to an earlier step, you have a **loop**.
:::fig flow
Checking an age. The No path goes round again, so this is a loop.
:::
Follow the flowchart with the ages 150, then 34. The first goes down the No path and the user is asked again. The second goes down the Yes path to "Accepted".
:::py
age = int(input("Age: "))
while age < 0 or age > 120:
    print("Try again")
    age = int(input("Age: "))
print("Accepted")
:::
## Draw one yourself
A cash machine asks for a PIN. If it is right, it shows "Take your cash". If it is wrong, it shows "Wrong PIN" and asks again. Draw the flowchart on paper, then check your shapes.
:::sort Which shape?
Pick the shape for each step.
Start = Rounded box
Get PIN = Slanted box
Is the PIN right? = Diamond
Display "Wrong PIN" = Slanted box
Take the cash from the balance = Rectangle
End = Rounded box
:::
Now trace it with your finger for the PINs 1111, 2222, 1234, where 1234 is right. Did you go round twice?
:::task py
!From flowchart to code
Turn your flowchart into Python. The right PIN is 1234. An arrow that goes back up becomes a ~while~ loop.
===
pin = int(input("PIN: "))

===
pin = int(input("PIN: "))
while pin != 1234:
    print("Wrong PIN")
    pin = int(input("PIN: "))
print("Take your cash")
===
1234 -> Take your cash && !Wrong PIN
1111;2222;1234 -> Wrong PIN Wrong PIN Take your cash
:::
:::quiz
?? Which shape is used for a decision?
+ Diamond
- Rectangle
- Hexagon
- Slanted box
! A diamond holds a question, with a Yes path and a No path.
?? How can you spot a loop in a flowchart?
+ An arrow goes back to an earlier step
- There are two diamonds in a row
- A box has rounded ends
- The arrows only point down
! Going back means that the steps in between are repeated.
?? Which shape is used for "Display total"?
+ Slanted box (parallelogram)
- Rectangle
- Diamond
- Hexagon
! Input and output share the slanted box.
?? How many arrows should leave a decision?
+ Two
- One
- Three
- None
! One is for Yes and one is for No.
:::

# Pseudocode | pseudocode | Write the plan in plain, code-like English
**Pseudocode** is a numbered list of steps written in a mix of English and code. It has no strict rules, so anyone can read it, whichever programming language they use.
## Main steps, then refinements
Start with the main steps:
:::code
1. Get the scores for 5 rounds and add them up
2. Calculate the average
3. Display the average
:::
Then break down any step that is still too big. This is called a **refinement**. Refinements of step 1 are numbered 1.1, 1.2 and so on.
:::code
1.1 Set total to 0
1.2 Start fixed loop for 5 rounds
1.3     Get score from user
1.4     Add score to total
1.5 End fixed loop
:::
Each line now turns into one line of code, or close to it.
:::task py
!From pseudocode to code
Turn this pseudocode into Python.
1. Get the price and the number of items. 2. Set cost to price × items. 3. If cost is more than 50, take 5 off the cost. 4. Display the cost.
===
price = float(input("Price: "))
items = int(input("Number of items: "))

===
price = float(input("Price: "))
items = int(input("Number of items: "))
cost = price * items
if cost > 50:
    cost = cost - 5
print("Cost:", cost)
===
10;6 -> 55
10;5 -> 50
2.5;4 -> 10
:::
:::key
- Give one instruction on each line.
- Indent the steps inside a loop or a selection.
- Say where a loop or a selection ends.
:::
## Put a plan in order
:::sort Build the plan
[order]
A program asks for 3 times and shows the average. Put the steps in order.
Set total to 0
Start fixed loop for 3 times
Get time from user
Add time to total
End fixed loop
Set average to total divided by 3
Display average
:::
:::task py
!Write your own plan
Write pseudocode as **comments**, with one step on each line and a ~#~ in front. The program asks for a person's age. If they are 60 or over, it displays "Free travel". If not, it displays "Please pay". You do not need any code yet.
===
# 1.
===
# 1. Get age from user
# 2. If age is 60 or more then
#        Display "Free travel"
#    Else
#        Display "Please pay"
#    End if
===
code:#[^\n]*([Gg]et|GET|[Aa]sk|[Ii]nput|INPUT|[Rr]eceive|RECEIVE)[^\n]*[Aa]ge => Begin with a step that gets the age from the user.
code:#[^\n]*(IF|[Ii]f)\b[^\n]*60 => Add a step that starts with If and checks the age against 60.
code:#[^\n]*[Ff]ree => Say what is displayed when the condition is true.
code:#[^\n]*(ELSE|[Ee]lse|[Oo]therwise|[Ii]f not) => Use Else for people who are under 60.
code:#[^\n]*[Pp]ay => Say what is displayed for everyone else.
:::
:::task py
!Extension
Keep the plan you just wrote and add the real Python under each step. Your pseudocode now does the job of comments, also called internal commentary.
===
# 1. Get age from user

# 2. If age is 60 or more, display Free travel. Else, display Please pay.

===
# 1. Get age from user
age = int(input("Age: "))

# 2. If age is 60 or more, display Free travel. Else, display Please pay.
if age >= 60:
    print("Free travel")
else:
    print("Please pay")
===
60 -> Free travel && !Please pay
75 -> Free travel && !Please pay
59 -> Please pay && !Free travel
:::
:::quiz
?? What is a refinement?
+ A step broken down into smaller steps
- A test that finds errors
- A comment inside the code
- A final version of the program
! Step 2 might be refined into steps 2.1, 2.2 and 2.3.
?? Which is a good reason to use pseudocode?
+ It can be turned into any programming language
- It can be run to check for errors
- It uses strict rules that never change
- It shows the layout of the screen
! Pseudocode is not tied to one language, and it cannot be run.
?? Why are steps inside a loop indented?
+ To show which steps are repeated
- To make the program run faster
- To show that they are optional
- To save space on the page
! Indentation makes the structure easy to see.
?? Pseudocode says "Repeat until password is correct". Which construct is this?
+ A conditional loop
- A fixed loop
- An array
- A predefined function
! You cannot know how many tries it will take, so the loop depends on a condition.
:::

# Wireframes for programs | wireframes | Sketch the screen before you code it
A **wireframe** is a simple sketch of the user interface. It shows where things go. It does not show finished colours or pictures.
:::fig progwire
A wireframe for a quiz results program
:::
## What to include
- A label or prompt for **every input**, with a box for the user's answer.
- The **layout of the output**, including the message that goes with each value.
- Any helpful limits, such as "0 to 20".
Check your wireframe against the functional requirements. Every input and every output needs a place on the screen.
## Draw, then build
Sketch a wireframe on paper for a program that works out the area of a garden. It needs a place for the length, a place for the width and a place for the area. Label each one.
:::sort Is it on the wireframe?
Which of these belong on your sketch?
A box for the length = Yes
A label that says "Width in metres" = Yes
A place to show the area = Yes
The sum length × width = No
The names of the variables = No
:::
Here is a program with a poor screen. Run it. Would a visitor know what to type?
:::py
a = float(input())
b = float(input())
print(a * b)
:::
:::task py
!Make the screen match the wireframe
Give the garden program clear prompts and a clear result. The first prompt must include the word ~length~, the second ~width~, and the output ~area~
===
a = float(input())
b = float(input())
print(a * b)
===
length = float(input("Length of garden in metres: "))
width = float(input("Width of garden in metres: "))
print("The area is", length * width, "square metres")
===
code:input\([^\n]*[Ll]ength => Put a prompt with the word length inside the first input brackets.
code:input\([^\n]*[Ww]idth => Put a prompt with the word width inside the second input brackets.
4;2.5 -> area && 10
3;3 -> area && 9
:::
:::exam
A program asks for a customer's name and the number of nights they are staying. It displays the name and the total cost. Describe what a wireframe for this program should show. (3 marks)
===
A labelled input area for the name (1), a labelled input area for the number of nights (1), and an output area showing the name and total cost with suitable text (1).
:::
:::quiz
?? What does a wireframe show?
+ The layout of the inputs and outputs on screen
- The order in which the code runs
- The data type of every variable
- The errors that were found in testing
! A wireframe is a design for the user interface.
?? When is a wireframe drawn?
+ In the design stage, before coding
- In the testing stage, after coding
- In the analysis stage, before the purpose is known
- In the evaluation stage, at the very end
! It is a plan, so it comes before implementation.
?? A program has 3 inputs and 2 outputs. What must the wireframe show?
+ All five, each with a label
- Only the three inputs
- Only the two outputs
- The code for all five
! Every input and output needs a place, or the design is incomplete.
?? Why put "0 to 20" next to an input box?
+ To tell the user which values are allowed
- To set the size of the array
- To make the computer reject other values
- To show how many boxes there are
! It is guidance for the user. The program still needs code to check the value.
:::

@Implementation: mini projects
# Project: quiz game | project-quiz | Build a full quiz in six stages
Real programs are not written in one go. You build a small part, test it, then add the next part. You will do that here.
**What it must do:** ask the player's name, ask three questions, keep score, and give a grade at the end.
| Part | In this program |
| Inputs | Player's name, an answer to each question |
| Processes | Check each answer, add to the score, choose a grade |
| Outputs | Right or wrong, the score, the grade |
**How to use this page:** when a stage passes, copy your code and paste it into the next one. Each stage also has starter code, in case you get lost.
The checker needs fixed answers. Write any questions you like, but make the right answers ~a~, ~b~ and ~c~ in that order.
## Stage 1: welcome the player
:::task py
!Stage 1: the welcome
Display a title of your choice. Ask for the player's name, then display ~Good luck~ and their name.
===
# Quiz game
# Author:

===
# Quiz game
# Author: Sam

print("*** THE BIG QUIZ ***")
name = input("Your name: ")
print("Good luck", name)
===
Isla -> Good luck Isla
Omar -> Good luck Omar
code:print\([\s\S]*input => Display a title before you ask for the name.
:::
## Stage 2: one question
Get one question right before you write three. You need a score that starts at 0, an input, and an ~if~ with an ~else~.
:::task py
!Stage 2: the first question
Ask a question with choices a, b and c. If the answer is ~a~, display ~Correct~ and add 1 to ~score~. If not, display ~Wrong~. Then display ~Score:~ and the score.
===
# Quiz game
print("*** THE BIG QUIZ ***")
name = input("Your name: ")
print("Good luck", name)
score = 0

# Question 1

===
# Quiz game
print("*** THE BIG QUIZ ***")
name = input("Your name: ")
print("Good luck", name)
score = 0

# Question 1
print("Which part of a computer does the calculations?")
print("a) processor  b) monitor  c) keyboard")
answer = input("Your answer: ")
if answer == "a":
    print("Correct")
    score = score + 1
else:
    print("Wrong")

print("Score:", score)
===
Isla;a -> Correct && Score: 1 && !Wrong
Isla;b -> Wrong && Score: 0 && !Correct
:::
## Stage 3: stop silly answers
What if someone types ~z~? Use input validation. The answer is wrong if it is not a **and** not b **and** not c.
:::task py
!Stage 3: validation
While the answer is not ~a~, ~b~ or ~c~, display ~Type a, b or c~ and ask again.
===
# Quiz game
name = input("Your name: ")
score = 0

# Question 1
print("Which part of a computer does the calculations?")
print("a) processor  b) monitor  c) keyboard")
answer = input("Your answer: ")

if answer == "a":
    print("Correct")
    score = score + 1
else:
    print("Wrong")

print("Score:", score)
===
# Quiz game
name = input("Your name: ")
score = 0

# Question 1
print("Which part of a computer does the calculations?")
print("a) processor  b) monitor  c) keyboard")
answer = input("Your answer: ")
while answer != "a" and answer != "b" and answer != "c":
    print("Type a, b or c")
    answer = input("Your answer: ")

if answer == "a":
    print("Correct")
    score = score + 1
else:
    print("Wrong")

print("Score:", score)
===
Isla;a -> Correct && Score: 1 && !Type a, b or c
Isla;c -> Wrong && Score: 0 && !Type a, b or c
Isla;z;hello;a -> Type a, b or c && Correct && Score: 1
:::
## Stage 4: more questions, less code
You could copy that block twice. That is not efficient. Put the questions, choices and answers in three arrays, and use one loop.
:::task py
!Stage 4: arrays and a loop
Fill in your own questions, then finish the loop. For each question, display the question and its choices, get an answer, and check it against ~answers[i]~
===
name = input("Your name: ")
score = 0

questions = ["Question 1?", "Question 2?", "Question 3?"]
choices = ["a) ...  b) ...  c) ...", "a) ...  b) ...  c) ...", "a) ...  b) ...  c) ..."]
answers = ["a", "b", "c"]

for i in range(len(questions)):
    print(questions[i])

print("Score:", score)
===
name = input("Your name: ")
score = 0

questions = ["Which part does the calculations?", "How many bits in a byte?", "Which loop has a set number of repeats?"]
choices = ["a) processor  b) monitor  c) keyboard", "a) 4  b) 8  c) 16", "a) conditional  b) infinite  c) fixed"]
answers = ["a", "b", "c"]

for i in range(len(questions)):
    print(questions[i])
    print(choices[i])
    answer = input("Your answer: ")
    if answer == answers[i]:
        print("Correct")
        score = score + 1
    else:
        print("Wrong")

print("Score:", score)
===
Isla;a;b;c -> Score: 3 && Correct && !Wrong
Isla;a;a;a -> Score: 1 && Wrong
Isla;a;b;b -> Score: 2 && Wrong
code:answers\[\s*\w+\s*\] => Compare the answer with answers[i], so one if works for every question.
:::
## Stage 5: put the validation back
:::task py
!Stage 5: check every answer
Add the validation loop from stage 3 inside the ~for~ loop, straight after the answer is typed. Indent it to match. It should display ~Type a, b or c~ and ask again.
===
name = input("Your name: ")
score = 0

questions = ["Which part does the calculations?", "How many bits in a byte?", "Which loop has a set number of repeats?"]
choices = ["a) processor  b) monitor  c) keyboard", "a) 4  b) 8  c) 16", "a) conditional  b) infinite  c) fixed"]
answers = ["a", "b", "c"]

for i in range(len(questions)):
    print(questions[i])
    print(choices[i])
    answer = input("Your answer: ")
    if answer == answers[i]:
        print("Correct")
        score = score + 1
    else:
        print("Wrong")

print("Score:", score)
===
name = input("Your name: ")
score = 0

questions = ["Which part does the calculations?", "How many bits in a byte?", "Which loop has a set number of repeats?"]
choices = ["a) processor  b) monitor  c) keyboard", "a) 4  b) 8  c) 16", "a) conditional  b) infinite  c) fixed"]
answers = ["a", "b", "c"]

for i in range(len(questions)):
    print(questions[i])
    print(choices[i])
    answer = input("Your answer: ")
    while answer != "a" and answer != "b" and answer != "c":
        print("Type a, b or c")
        answer = input("Your answer: ")
    if answer == answers[i]:
        print("Correct")
        score = score + 1
    else:
        print("Wrong")

print("Score:", score)
===
Isla;a;b;c -> Score: 3 && !Type a, b or c
Isla;x;a;b;9;b -> Type a, b or c && Score: 2
:::
## Stage 6: a grade
:::task py
!Stage 6: the ending
After the loop, display the name and the score. Then display a grade: ~Genius~ for 3, ~Good effort~ for 1 or 2, and ~Try again~ for 0.
===
name = input("Your name: ")
score = 0
answers = ["a", "b", "c"]

for i in range(len(answers)):
    print("Question", i + 1)
    answer = input("a, b or c: ")
    if answer == answers[i]:
        score = score + 1

# Display the result and the grade

===
name = input("Your name: ")
score = 0
answers = ["a", "b", "c"]

for i in range(len(answers)):
    print("Question", i + 1)
    answer = input("a, b or c: ")
    if answer == answers[i]:
        score = score + 1

# Display the result and the grade
print(name, "scored", score)
if score == 3:
    print("Genius")
elif score >= 1:
    print("Good effort")
else:
    print("Try again")
===
Isla;a;b;c -> Isla && 3 && Genius && !Good effort
Omar;a;b;a -> Omar && 2 && Good effort && !Genius
Zofia;c;b;a -> Zofia && 1 && Good effort && !Try again
Finn;b;a;a -> Finn && 0 && Try again && !Good effort
:::
:::task py
!Extension
Add **lives**. The player starts with 2 and loses one for each wrong answer. When there are none left, the quiz ends early with ~Game over~. If they finish all three questions, display ~You survived~. Hint: use a ~while~ loop with two conditions, and move ~i~ on by yourself.
===
answers = ["a", "b", "c"]
score = 0
lives = 2
i = 0

===
answers = ["a", "b", "c"]
score = 0
lives = 2
i = 0

while i < len(answers) and lives > 0:
    print("Question", i + 1)
    answer = input("a, b or c: ")
    if answer == answers[i]:
        print("Correct")
        score = score + 1
    else:
        print("Wrong")
        lives = lives - 1
    i = i + 1

if lives > 0:
    print("You survived")
else:
    print("Game over")
print("Score:", score)
===
a;b;c -> You survived && !Game over
a;b;a -> You survived && !Game over
c;a -> Game over && !survived
a;a;a -> Game over && !survived
:::
## Make it yours
Open the [playground](#play-py) and build your finished quiz from stages 1 to 6. Pick a theme, add more questions, and ask a friend to test it. Watch where they get stuck, then fix it.
:::quiz
?? Why build a program in stages?
+ Mistakes are easier to find in a small new part
- The finished program will use less memory
- Python can only run short programs
- It means that no testing is needed
! If stage 2 worked and stage 3 does not, the problem is in what you just added.
?? What is the benefit of storing the questions in an array?
+ One loop can ask all of them
- The answers can never be wrong
- The questions are shown in a random order
- No variables are needed
! Adding a question means adding to the arrays. The loop stays the same.
?? Where should ~score = 0~ go?
+ Before the loop
- Inside the loop
- After the loop
- Inside the if
! It must be set once. Inside the loop, it would be wiped for every question.
?? Which standard algorithm stops the player typing z?
+ Input validation
- Running total
- Traversing an array
- Concatenation
! It repeats the input until the value is allowed.
:::

# Project: shop till | project-till | Build a till with a total, a discount and change
**What it must do:** a cafe worker types in the price of each item. The till adds them up, takes off a discount, takes the money and works out the change.
| Part | In this program |
| Inputs | Number of items, price of each item, member or not, cash given |
| Processes | Add up the prices, work out the discount, work out the change |
| Outputs | Total, discount, amount to pay, change |
Copy your code from one stage to the next, or use the starter each time. Choose your own cafe name.
:::sort Plan it first
Which stage of the program does each job belong to?
Ask how many items there are = Inputs
Ask for each price = Inputs
Add each price to the total = Processes
Take off 10% for members = Processes
Show the change = Outputs
Show the amount to pay = Outputs
:::
## Stage 1: add up the items
This is a running total. The user tells you how many items there are, so a fixed loop fits.
:::task py
!Stage 1: the total
Display the name of your cafe. Ask how many items there are, then ask for each price. Display ~Total:~ and the total.
===
# Cafe till
print("SANDS CAFE")

===
# Cafe till
print("SANDS CAFE")
items = int(input("How many items? "))
total = 0
for i in range(items):
    price = float(input("Price: "))
    total = total + price
print("Total:", total)
===
3;2.50;1.50;4 -> Total: 8
1;3.20 -> Total: 3.2
2;10;0.5 -> Total: 10.5
:::
## Stage 2: check the inputs
Nobody buys 0 items, and no price is below zero.
:::task py
!Stage 2: validation
The number of items must be from 1 to 20. If not, display ~Enter 1 to 20~ and ask again. Every price must be more than 0. If not, display ~Price must be over 0~ and ask again.
===
# Cafe till
items = int(input("How many items? "))
total = 0
for i in range(items):
    price = float(input("Price: "))
    total = total + price
print("Total:", total)
===
# Cafe till
items = int(input("How many items? "))
while items < 1 or items > 20:
    print("Enter 1 to 20")
    items = int(input("How many items? "))
total = 0
for i in range(items):
    price = float(input("Price: "))
    while price <= 0:
        print("Price must be over 0")
        price = float(input("Price: "))
    total = total + price
print("Total:", total)
===
2;3;4 -> Total: 7 && !Enter 1 && !must be
0;21;1;5 -> Enter 1 to 20 && Total: 5
2;0;3;-1;4 -> Price must be over 0 && Total: 7
:::
## Stage 3: a discount
:::task py
!Stage 3: members save 10%
Ask ~Member? (yes/no)~. A member gets 10% off, but **only** when the total is £10 or more. Display ~Discount:~ and the amount, which is 0 if they do not get it. Then display ~To pay:~ and the new amount. Round both to 2 decimal places.
For this stage, the total is typed in to save time.
===
total = float(input("Total so far: "))
member = input("Member? (yes/no) ")
discount = 0

===
total = float(input("Total so far: "))
member = input("Member? (yes/no) ")
discount = 0
if member == "yes" and total >= 10:
    discount = total / 100 * 10
to_pay = total - discount
print("Discount:", round(discount, 2))
print("To pay:", round(to_pay, 2))
===
20;yes -> Discount: 2 && To pay: 18
10;yes -> Discount: 1 && To pay: 9
9.50;yes -> Discount: 0 && To pay: 9.5
20;no -> Discount: 0 && To pay: 20
:::
## Stage 4: take the money
The customer may not hand over enough. Keep asking until they do.
:::task py
!Stage 4: cash and change
Ask how much cash was given. While it is less than the amount to pay, display ~Not enough~ and ask again. Then display ~Change:~ and the change, rounded to 2 decimal places.
===
to_pay = float(input("To pay: "))

===
to_pay = float(input("To pay: "))
cash = float(input("Cash given: "))
while cash < to_pay:
    print("Not enough")
    cash = float(input("Cash given: "))
change = cash - to_pay
print("Change:", round(change, 2))
===
7.35;10 -> Change: 2.65 && !Not enough
5;5 -> Change: 0 && !Not enough
12;10;11;20 -> Not enough && Change: 8
:::
## Stage 5: put it together
:::task py
!Stage 5: the whole till
The starter already holds stages 1 and 2. Add your discount from stage 3, then the cash and change from stage 4. Take the inputs in this order: number of items, each price, member, cash. Display the total, the discount, the amount to pay and the change. Use comments to mark each section.
===
# Cafe till
print("SANDS CAFE")

# Get the items
items = int(input("How many items? "))
while items < 1 or items > 20:
    print("Enter 1 to 20")
    items = int(input("How many items? "))
total = 0
for i in range(items):
    price = float(input("Price: "))
    while price <= 0:
        print("Price must be over 0")
        price = float(input("Price: "))
    total = total + price
print("Total:", round(total, 2))

# Work out the discount

# Take the money

===
# Cafe till
print("SANDS CAFE")

# Get the items
items = int(input("How many items? "))
while items < 1 or items > 20:
    print("Enter 1 to 20")
    items = int(input("How many items? "))
total = 0
for i in range(items):
    price = float(input("Price: "))
    while price <= 0:
        print("Price must be over 0")
        price = float(input("Price: "))
    total = total + price
print("Total:", round(total, 2))

# Work out the discount
member = input("Member? (yes/no) ")
discount = 0
if member == "yes" and total >= 10:
    discount = total / 100 * 10
to_pay = round(total - discount, 2)
print("Discount:", round(discount, 2))
print("To pay:", to_pay)

# Take the money
cash = float(input("Cash given: "))
while cash < to_pay:
    print("Not enough")
    cash = float(input("Cash given: "))
print("Change:", round(cash - to_pay, 2))
===
2;8;12;yes;20 -> Total: 20 && Discount: 2 && To pay: 18 && Change: 2
1;4.50;no;5 -> Total: 4.5 && Discount: 0 && To pay: 4.5 && Change: 0.5
0;1;-2;6;yes;5;10 -> Enter 1 to 20 && Price must be over 0 && To pay: 6 && Not enough && Change: 4
:::
:::task py
!Extension
Print a proper receipt. Store the name and the price of each item in two arrays, then display them as a list with a border, followed by the total. Ask for the number of items first, then a name and a price for each. Design it any way you like.
===

===
items = int(input("How many items? "))
names = [""] * items
prices = [0.0] * items
total = 0
for i in range(items):
    names[i] = input("Item: ")
    prices[i] = float(input("Price: "))
    total = total + prices[i]

print("====================")
print("     SANDS CAFE     ")
print("====================")
for i in range(items):
    print(names[i] + ": £" + str(prices[i]))
print("--------------------")
print("TOTAL: £" + str(round(total, 2)))
===
2;Tea;2;Scone;3 -> Tea && Scone && 5
1;Soup;4.5 -> Soup && 4.5
code:(\w+\s*=\s*\[[\s\S]*){2} => Store the names and the prices in two arrays.
:::
:::quiz
?? Which type of loop suits "ask for each price" when the number of items is known?
+ A fixed loop
- A conditional loop
- A nested loop
- An infinite loop
! The number of repeats is known before the loop starts.
?? A discount needs a member **and** a total of £10 or more. Which condition is right?
+ ~member == "yes" and total >= 10~
- ~member == "yes" or total >= 10~
- ~member == "yes" and total > 10~
- ~member = "yes" and total >= 10~
! Both must be true, and exactly £10 counts.
?? The number of items must be from 1 to 20. Which loop condition is right?
+ ~while items < 1 or items > 20:~
- ~while items < 1 and items > 20:~
- ~while items > 1 or items < 20:~
- ~if items < 1 or items > 20:~
! It is wrong if it is too low or too high, and an if would only check once.
?? Why round the change to 2 decimal places?
+ Money is shown in pounds and pence
- Python cannot store longer numbers
- It makes the program run faster
- It turns the number into a string
! Two decimal places gives you the pence.
:::

# Project: sports analyser | project-scores | Store results in arrays and find facts in them
**What it must do:** a coach enters the names and points of 5 players. The program checks the data, then shows the total, the average, who did well, and a chart.
| Part | In this program |
| Inputs | 5 names, 5 points scores (0 to 100) |
| Processes | Validate the points, find the total and average, count high scores |
| Outputs | A table of results, the total and average, a list of stars, a chart |
This project uses all three standard algorithms. Choose your own sport and change the messages to match.
## Stage 1: get the data
Two parallel arrays, one fixed loop.
:::task py
!Stage 1: fill the arrays
Ask for the name and then the points for each of 5 players. Store them in ~names~ and ~points~. Then display each player on a line, such as ~Ava 40~
===
# Sports analyser
names = [""] * 5
points = [0] * 5

===
# Sports analyser
names = [""] * 5
points = [0] * 5

for i in range(5):
    names[i] = input("Player's name: ")
    points[i] = int(input("Points: "))

for i in range(5):
    print(names[i], points[i])
===
Ava;40;Ben;55;Cat;10;Dev;80;Eve;65 -> Ava 40 && Ben 55 && Cat 10 && Dev 80 && Eve 65
Al;1;Bo;2;Cy;3;Di;4;Ed;5 -> Al 1 && Cy 3 && Ed 5
code:points\[\s*\w+\s*\]\s*= => Store each score in the array, with points[i] = ...
:::
## Stage 2: validate the points
:::task py
!Stage 2: only 0 to 100
Points must be from 0 to 100. If not, display ~Enter 0 to 100~ and ask again. The name should not be asked for again.
===
names = [""] * 5
points = [0] * 5

for i in range(5):
    names[i] = input("Player's name: ")
    points[i] = int(input("Points: "))

print(points)
===
names = [""] * 5
points = [0] * 5

for i in range(5):
    names[i] = input("Player's name: ")
    points[i] = int(input("Points: "))
    while points[i] < 0 or points[i] > 100:
        print("Enter 0 to 100")
        points[i] = int(input("Points: "))

print(points)
===
Ava;0;Ben;100;Cat;10;Dev;80;Eve;65 -> [0, 100, 10, 80, 65] && !Enter 0
Ava;-1;101;7;Ben;55;Cat;10;Dev;80;Eve;999;1 -> Enter 0 to 100 && [7, 55, 10, 80, 1]
:::
## Stage 3: total and average
From here, the starter has the data in it already, so you do not have to type it every time. Programmers often do this while they test.
:::task py
!Stage 3: a running total
Traverse ~points~ to find the total. Display ~Total:~ and the total, then ~Average:~ and the average, rounded to 1 decimal place.
===
names = ["Ava", "Ben", "Cat", "Dev", "Eve"]
points = [40, 55, 10, 80, 66]

===
names = ["Ava", "Ben", "Cat", "Dev", "Eve"]
points = [40, 55, 10, 80, 66]

total = 0
for i in range(len(points)):
    total = total + points[i]
average = total / len(points)

print("Total:", total)
print("Average:", round(average, 1))
===
- -> Total: 251 && Average: 50.2
code:for\s+\w+\s+in\s+range => Use a loop to add up the values in the array.
code:round\( => Round the average to 1 decimal place.
:::
## Stage 4: find the stars
:::task py
!Stage 4: who beat the average?
The average is 50.2. Display the name of every player who scored **more** than the average. Count them, and display ~Stars:~ and how many there are.
===
names = ["Ava", "Ben", "Cat", "Dev", "Eve"]
points = [40, 55, 10, 80, 66]
average = 50.2

===
names = ["Ava", "Ben", "Cat", "Dev", "Eve"]
points = [40, 55, 10, 80, 66]
average = 50.2

stars = 0
for i in range(len(points)):
    if points[i] > average:
        print(names[i])
        stars = stars + 1
print("Stars:", stars)
===
- -> Ben Dev Eve && Stars: 3 && !Ava && !Cat
code:points\[\s*\w+\s*\]\s*> => Compare each points[i] with the average, inside a loop.
:::
## Stage 5: draw a chart
:::task py
!Stage 5: the bar chart
For each player, display the name and a bar with one ~=~ for every 10 points. Ava has 40, so her line is ~Ava ====~. Hint: ~"=" * 4~ gives four of them, and ~int(points[i] / 10)~ gives a whole number.
===
names = ["Ava", "Ben", "Cat", "Dev", "Eve"]
points = [40, 55, 10, 80, 66]

===
names = ["Ava", "Ben", "Cat", "Dev", "Eve"]
points = [40, 55, 10, 80, 66]

for i in range(len(points)):
    bar = "=" * int(points[i] / 10)
    print(names[i], bar)
===
- -> Ava ==== Ben ===== Cat = Dev ======== Eve ======
code:points\[\s*\w+\s*\] => Work out each bar from points[i], so it still works when the scores change.
:::
:::task py
!Extension
Join every stage into one program that takes its data from the user, in the same order as stage 1. Then add one more fact of your own, such as how many players scored under 20 or whether the team won. Give each section a comment.
===
# Sports analyser

===
# Sports analyser
names = [""] * 5
points = [0] * 5
total = 0
stars = 0
low = 0

# Get valid data
for i in range(5):
    names[i] = input("Player's name: ")
    points[i] = int(input("Points: "))
    while points[i] < 0 or points[i] > 100:
        print("Enter 0 to 100")
        points[i] = int(input("Points: "))
    total = total + points[i]

# Total and average
average = total / 5
print("Total:", total)
print("Average:", round(average, 1))

# Stars and low scores
for i in range(5):
    if points[i] > average:
        print("Star player:", names[i])
        stars = stars + 1
    if points[i] < 20:
        low = low + 1
print("Stars:", stars)
print("Needs more practice:", low)

# Chart
for i in range(5):
    print(names[i], "=" * int(points[i] / 10))
===
Ava;40;Ben;55;Cat;10;Dev;80;Eve;65 -> Total: 250 && Average: 50 && Stars: 3 && Dev ======== 
Al;0;Bo;100;Cy;101;50;Di;50;Ed;50 -> Enter 0 to 100 && Total: 250 && Stars: 1
code:(#[\s\S]*?){4} => Add a comment above each section.
:::
## What next?
You have now used everything in the National 5 programming list. Look at [test data](#sdd-test-data) and make a test table for one of your projects. Then [evaluate it](#sdd-evaluation).
:::quiz
?? Which standard algorithms does the analyser use?
+ Input validation, running total and traversing an array
- Only input validation and running total
- Concatenation, assignment and selection
- Sorting, searching and counting
! These are the three standard algorithms at National 5.
?? Why are names and points kept in two arrays, not one?
+ An array holds values of a single data type
- An array can only hold five values
- Names cannot be stored in an array
- The program needs two loops
! Names are strings and points are integers. The index links them.
?? The average is worked out before the loop that finds the stars. Why?
+ Each score has to be compared with it
- The loop would change the array
- Python runs loops last
- The average is needed for the running total
! You cannot tell who is above average until you know the average.
?? Why put test data in the code while you build a program?
+ It saves typing the same inputs every time
- It makes the finished program robust
- It stops the user making mistakes
- It removes the need for variables
! Swap it for real inputs once each part works.
:::

@Testing
# Test data and test tables | test-data | Prove your program works with well-chosen values
Testing with one value is not enough. Choose three kinds of **test data**. Take a program that accepts a mark from 0 to 50:
| Type | What it is | Examples |
| Normal | Sensible values within the range | 23, 41 |
| Extreme | Values on the **edge** of what is allowed | 0, 50 |
| Exceptional | Values that should be **rejected** | -1, 51, "ten" |
:::sort Classify the test data
A lift accepts a load from 1 to 600 kg, inclusive.
350 = Normal
600 = Extreme
1 = Extreme
601 = Exceptional
0 = Exceptional
75 = Normal
:::
:::mistake
Extreme values are still **accepted**. For a range of 1 to 600, 601 is exceptional, not extreme.
:::
## Test tables
A **test table** lists each test, what you expect, and what really happened.
| Type | Input | Expected result | Actual result |
| Normal | 23 | Mark accepted | Mark accepted |
| Extreme | 50 | Mark accepted | "Invalid" shown |
| Exceptional | 51 | "Invalid" shown | "Invalid" shown |
The second row does not match, so there is an error. The program probably uses ~<~ where it needs ~<=~.
## Be the tester
This program should accept a mark from 0 to 50. Run it once for each value in the table above: 23, 41, 0, 50, -1 and 51. Write down what happens each time.
:::py
mark = int(input("Mark (0 to 50): "))
if mark > 0 and mark < 50:
    print("Mark accepted")
else:
    print("Invalid")
:::
The normal data works. The extreme data does not. That is why you test the edges.
:::task py
!Fix what you found
Correct the condition so that all six tests give the expected result.
===
mark = int(input("Mark (0 to 50): "))
if mark > 0 and mark < 50:
    print("Mark accepted")
else:
    print("Invalid")
===
mark = int(input("Mark (0 to 50): "))
if mark >= 0 and mark <= 50:
    print("Mark accepted")
else:
    print("Invalid")
===
23 -> Mark accepted && !Invalid
0 -> Mark accepted && !Invalid
50 -> Mark accepted && !Invalid
-1 -> Invalid && !accepted
51 -> Invalid && !accepted
:::
:::task py
!Choose the test data
A lift allows from 1 to 8 people. Fill in test data: two normal values, both extreme values and two exceptional values.
===
normal = [0, 0]
extreme = [0, 0]
exceptional = [4, 5]
===
normal = [3, 6]
extreme = [1, 8]
exceptional = [0, 9]
===
code:normal\s*=\s*\[\s*[2-7]\s*,\s*[2-7]\s*\] => Normal values are well inside the range. Pick two from 2 to 7.
code:extreme\s*=\s*\[\s*(1\s*,\s*8|8\s*,\s*1)\s*\] => Extreme values are the lowest and highest that are still allowed.
code:exceptional\s*=\s*\[\s*(-\d+|0|9|[1-9]\d+|"[^"]*")\s*,\s*(-\d+|0|9|[1-9]\d+|"[^"]*")\s*\] => Exceptional values should be rejected. Pick two that are outside 1 to 8.
:::
:::task py
!Extension
This ticket program says it gives a group discount for **10 or more** people and charges £5 each. It has two logic errors. Plan your own tests, find both errors and fix them. The discount is £8 off the total.
===
people = int(input("How many people? "))
cost = people * 5
if people > 10:
    cost = cost + 8
print("Cost:", cost)
===
people = int(input("How many people? "))
cost = people * 5
if people >= 10:
    cost = cost - 8
print("Cost:", cost)
===
4 -> Cost: 20
9 -> Cost: 45
10 -> Cost: 42
12 -> Cost: 52
:::
:::exam
A quiz app accepts ages from 12 to 18 inclusive. Give one example of extreme test data and one example of exceptional test data. (2 marks)
===
Extreme: 12 or 18 (1)
Exceptional: any value that should be rejected, such as 11, 19 or "abc" (1)
:::
:::quiz
?? A field accepts 1 to 10. What kind of test data is 10?
+ Extreme
- Normal
- Exceptional
- Invalid
! It is on the edge of the range and is still accepted.
?? A field accepts 1 to 10. What kind of test data is "seven"?
+ Exceptional
- Normal
- Extreme
- Boolean
! Text should be rejected when a number is expected.
?? When is the expected result written?
+ Before the test is run
- After the test is run
- Only if the test fails
- At the evaluation stage
! You decide what should happen first, then compare it with what did.
?? What does it mean if the actual and expected results differ?
+ There is an error to find
- The test data was normal
- The program is finished
- The test should be deleted
! A mismatch shows that the program does not do what was planned.
:::

# Types of error | errors | Tell syntax, execution and logic errors apart
| Error | What happens | Example |
| Syntax error | The code breaks the rules of the language, so it will not run. | A missing colon or bracket |
| Execution error | The program starts, then crashes while running. | Dividing by zero |
| Logic error | The program runs, but gives the wrong answer. | Using ~+~ instead of ~-~ |
## Find and fix all three
Each program below has a different type of error. Run it first and see what happens. The message is a clue, not a telling-off.
:::task py
!Fix the syntax error
Python will not even start this one. It should display ~Go~ three times.
===
for i in range(3)
    print("Go")
===
for i in range(3):
    print("Go")
===
- -> Go Go Go
:::
:::task py
!Fix the execution error
This one starts, then crashes. It should display each of the three marks.
===
marks = [5, 7, 6]
for i in range(4):
    print("Mark:", marks[i])
===
marks = [5, 7, 6]
for i in range(3):
    print("Mark:", marks[i])
===
- -> Mark: 5 Mark: 7 Mark: 6
:::
:::task py
!Fix the logic error
No message at all this time. The average of 5, 7 and 6 is 6, but the program says 9.
===
marks = [5, 7, 6]
total = 0
for i in range(3):
    total = total + marks[i]
average = total / 2
print("Average:", average)
===
marks = [5, 7, 6]
total = 0
for i in range(3):
    total = total + marks[i]
average = total / 3
print("Average:", average)
===
- -> Average: 6
code:/ => Work out the average by dividing the total.
:::
:::task py
!Extension
This program has one of each. Fix them one at a time. It should ask for 3 prices and display the total, then the average. For 2, 4 and 6, the total is 12 and the average is 4.
===
prices = [0.0] * 3
total = 0
for i in range(3):
    prices[i] = float(input("Price: ")
for i in range(1, 4):
    total = total + prices[i]
average = total / 2
print("Total:", total)
print("Average:", average)
===
prices = [0.0] * 3
total = 0
for i in range(3):
    prices[i] = float(input("Price: "))
for i in range(3):
    total = total + prices[i]
average = total / 3
print("Total:", total)
print("Average:", average)
===
2;4;6 -> Total: 12 && Average: 4
1;1;1 -> Total: 3 && Average: 1
:::
:::key Finding them
- **Syntax**: the translator tells you, usually with a line number.
- **Execution**: you find out when the program crashes.
- **Logic**: no message at all. Only testing with known answers will find it.
:::
:::sort Name that error
Which type of error is each one?
print("Hello" with no closing bracket = Syntax
A discount is added instead of taken off = Logic
Reading index 10 of a 10-value array = Execution
Whlie is typed instead of while = Syntax
An average is divided by the wrong number = Logic
Turning the text "cat" into an integer = Execution
:::
:::quiz
?? A program runs, but the total is always 1 too high. What type of error is it?
+ Logic
- Syntax
- Execution
- Exceptional
! It ran without crashing, but the result is wrong.
?? Which error stops a program from running at all?
+ Syntax
- Logic
- Execution
- Extreme
! The code breaks the rules of the language, so it cannot be translated.
?? A program crashes when the user enters 0 for the number of people. Which error is likely?
+ Execution
- Syntax
- Logic
- Design
! It probably divides by the number of people, and dividing by zero crashes.
?? Which type of error is hardest to spot?
+ Logic, because there is no error message
- Syntax, because it has no line number
- Execution, because the program keeps going
- None, because they all show a message
! Compare expected results with actual results to find logic errors.
:::

@Evaluation
# Evaluating a program | evaluation | Judge it on four points
When a program works, ask how good it is. At National 5 you judge **four** things.
| | Question to ask |
| Fitness for purpose | Does it meet every functional requirement? |
| Efficient use of coding constructs | Does it use loops and arrays, not repeated lines? |
| Robustness | Does it cope with unexpected input, without crashing? |
| Readability | Can another programmer understand it? |
## Efficient constructs
Both of these do the same job. The second is shorter to write and easy to change to 100 numbers.
:::code py
# Not efficient
a = int(input("Number: "))
b = int(input("Number: "))
c = int(input("Number: "))
total = a + b + c

# Efficient
total = 0
for i in range(3):
    total = total + int(input("Number: "))
:::
## Readability
Four things make code readable:
- **Internal commentary**: comments that explain the code
- **Meaningful identifiers**: names such as ~total_cost~
- **Indentation**: it shows what is inside a loop or selection
- **White space**: blank lines between sections
:::task py
!Make it efficient and readable
This program works, but it is hard to read and repeats itself. Rewrite it with a fixed loop, a good name for the total and a comment. It should still display the total of 4 numbers.
===
x = int(input())
y = int(input())
z = int(input())
w = int(input())
print(x+y+z+w)
===
# Add up four numbers from the user
total = 0

for count in range(4):
    number = int(input("Number: "))
    total = total + number

print("Total:", total)
===
1;2;3;4 -> 10
5;5;5;5 -> 20
code:for\s+\w+\s+in\s+range => It gives the right total. Now use a fixed loop in place of the four repeated lines.
code:#\s*\w => Good, it uses a loop. Now add a comment that starts with #.
:::
## Judge it, then improve it
Run this program. Type 4, then run it again and type 0.
:::py
people = int(input("How many people are sharing? "))
print("Each person gets", 24 / people, "sweets")
:::
With 0 it crashes, so it is not **robust**. The fix is input validation.
:::task py
!Make it robust
Do not let the user enter less than 1. Display ~Must be at least 1~ and ask again until the number is fine.
===
people = int(input("How many people are sharing? "))
print("Each person gets", 24 / people, "sweets")
===
people = int(input("How many people are sharing? "))
while people < 1:
    print("Must be at least 1")
    people = int(input("How many people are sharing? "))
print("Each person gets", 24 / people, "sweets")
===
4 -> gets 6 && !Must
0;-3;8 -> Must be at least 1 && gets 3
1 -> gets 24 && !Must
:::
:::task py
!Make it fit for purpose
A hotel asked for a program that takes in the number of nights **and** the number of guests, then displays the cost at £30 for each guest each night. This one misses out a requirement. Finish it.
===
nights = int(input("Nights: "))
cost = nights * 30
print("Cost:", cost)
===
nights = int(input("Nights: "))
guests = int(input("Guests: "))
cost = nights * guests * 30
print("Cost:", cost)
===
2;3 -> Cost: 180
1;1 -> Cost: 30
5;2 -> Cost: 300
:::
:::task py
!Extension
Evaluate one of your own programs, such as a [mini project](#sdd-project-quiz). Write a sentence for each of the four points, and use the word **because** in every one.
The checker only sees that you gave a reason. Compare your sentences with the solution to judge how good they are.
===
fitness = ""
efficiency = ""
robustness = ""
readability = ""
===
fitness = "It is fit for purpose because it asks three questions and shows a score, as planned."
efficiency = "It is efficient because it uses arrays and one loop, not three copies of the code."
robustness = "It is robust because it asks again when the answer is not a, b or c."
readability = "It is readable because the names have meaning and each part has a comment."
===
code:fitness\s*=\s*"[^"\n]*because[^"\n]{8} => Say whether it meets its requirements, and give a reason after the word because.
code:efficiency\s*=\s*"[^"\n]*because[^"\n]{8} => Say whether it uses loops and arrays well, and give a reason after the word because.
code:robustness\s*=\s*"[^"\n]*because[^"\n]{8} => Say how it copes with unexpected input, and give a reason after the word because.
code:readability\s*=\s*"[^"\n]*because[^"\n]{8} => Say how easy the code is to read, and give a reason after the word because.
:::
:::exam
A program asks for the ages of 50 members using 50 separate input lines. Evaluate the program's efficient use of coding constructs. (2 marks)
===
It is not efficient (1), because it repeats the same line 50 times instead of using a fixed loop, or an array with a loop (1).
:::
:::quiz
?? What does fit for purpose mean?
+ The program meets all of its requirements
- The program never needs to be tested
- The program is easy to read
- The program uses very little memory
! Compare what it does with the functional requirements from the analysis stage.
?? A program crashes if a user types a letter instead of a number. Which quality is poor?
+ Robustness
- Readability
- Efficient use of constructs
- Fitness for purpose of the design
! A robust program handles unexpected input.
?? Which of these improves readability?
+ Meaningful variable names
- Using fewer comments
- Putting all code on one line
- Removing blank lines
! Comments, clear names, indentation and white space all help.
?? What would make 20 almost identical lines more efficient?
+ Replacing them with a loop
- Adding a comment to each
- Leaving a blank line between them
- Putting them in capital letters
! A loop needs only a few lines and is simple to change.
:::

@Optional extra: beyond National 5
# Nested loops | nested-loops | Optional extra: put one loop inside another
**This lesson goes beyond National 5.** You will not be asked for it in the exam. Skip it if you like, or try it for a challenge.
## A loop in a loop
A clock has hours, and every hour has minutes. The minutes go all the way round before the hour moves on once. A **nested loop** works like that.
:::py
for hour in range(3):
    for minute in range(4):
        print("hour", hour, "minute", minute)
:::
- ~for hour~ is the **outer** loop. It turns slowly.
- ~for minute~ is the **inner** loop. It runs from start to finish for every turn of the outer one.
The inner line runs 3 × 4 = 12 times.
**Change this and see:** make it 2 hours with 3 minutes each. How many lines do you expect?
:::trace Slow and fast
for row in range(2):
    for seat in range(3):
        print("row", row, "seat", seat)
:::
:::task py
!Fill the gaps
A hall has 4 rows, and each row has 5 seats. Label every seat, starting from row 1 seat 1.
===
for row in range(1, ____):
    for seat in range(1, ____):
        print("Row", ____, "Seat", ____)
===
for row in range(1, 5):
    for seat in range(1, 6):
        print("Row", row, "Seat", seat)
===
code:^(?![\s\S]*____) => There is still a gap. Remember that range stops before its second number.
- -> Row 1 Seat 1 Row 1 Seat 2 && Row 1 Seat 5 Row 2 Seat 1 && Row 4 Seat 5 && !Seat 6 && !Row 5
:::
:::mistake
Give each loop variable its own name. If both are called ~i~, the inner loop changes the value that the outer loop is using.
:::
:::task py
!Fix the bugs
For each of 2 days, this should ask for 3 step counts, then show the total for that day. Both totals should be separate, and each should appear once a day.
===
total = 0
for day in range(2):
    for walk in range(3):
        steps = int(input("Steps: "))
        total = total + steps
        print("Day total:", total)
===
for day in range(2):
    total = 0
    for walk in range(3):
        steps = int(input("Steps: "))
        total = total + steps
    print("Day total:", total)
===
100;200;300;10;20;30 -> Day total: 600 Day total: 60 && !Day total: 100
1;1;1;1;1;1 -> Day total: 3 Day total: 3 && !Day total: 6
:::
:::task py
!A staircase
Use a loop to display a staircase of stars with 5 steps. Step 1 has one star and step 5 has five. Build each row with an inner loop: start with ~row = ""~ and add one ~"*"~ at a time.
===

===
for step in range(1, 6):
    row = ""
    for star in range(step):
        row = row + "*"
    print(row)
===
- -> * ** *** **** ***** && !******
code:for[\s\S]*\n\s+for => The stairs look right. Now build them with one loop inside another.
:::
:::task py
!Assignment-style problem: judging
Three dancers each get a score from 4 judges. For every dancer, the program asks for the dancer's name and then the 4 scores (integers). It displays the name and the average score before it moves to the next dancer.
===

===
for dancer in range(3):
    name = input("Dancer's name: ")
    total = 0
    for judge in range(4):
        score = int(input("Score: "))
        total = total + score
    print(name, "average:", total / 4)
===
Ada;8;8;8;8;Bo;5;6;7;8;Cy;10;9;10;9 -> Ada && Bo && Cy && 8 && 6.5 && 9.5
Di;1;1;1;1;Ed;2;2;2;2;Flo;4;4;4;4 -> Di && 1 && Ed && 2 && Flo && 4
code:for[\s\S]*\n\s+for => It works. Now put a loop for the judges inside the loop for the dancers.
:::
:::task py
!Extension
Draw a pattern of your own with nested loops, such as a chessboard, a flag or a wave. It should have at least 5 rows.
===

===
for row in range(8):
    line = ""
    for square in range(4):
        if row == 0 or row == 2 or row == 4 or row == 6:
            line = line + "# "
        else:
            line = line + " #"
    print(line)
===
code:for[\s\S]*\n\s+for => Put one for loop inside another.
code:print => Display each row with print.
- -> !error
:::
:::quiz
?? What is a nested loop?
+ A loop inside another loop
- A loop that never ends
- Two loops, one after the other
- A loop with a condition
! The inner loop finishes completely for each turn of the outer loop.
?? How many times is A displayed?
for x in range(5):
    for y in range(2):
        print("A")
+ 10
- 7
- 5
- 2
! 5 turns of the outer loop with 2 of the inner loop each time.
?? Which loop finishes first?
+ The inner loop
- The outer loop
- They finish together
- The one with more repeats
! It completes all its turns before the outer loop moves on.
?? Why should the two loop variables have different names?
+ So one loop does not change the other's counter
- So the program uses less memory
- So the loops can run at the same time
- So the code can be translated
! Each loop needs to keep its own count.
:::
`;
