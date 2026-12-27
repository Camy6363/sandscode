// Lesson text. See HOW-TO-EDIT.txt for the markup.
const DDD = String.raw`
@Analysis
# What does the database need to do? | requirements | End-user and functional requirements
A **database** is an organised collection of data. A phone's contact list is one. So is a shop's list of orders.
Inside a database, data is kept in **tables**. Here is a tiny one:
| name | breed | age |
| Biscuit | Labrador | 4 |
| Haggis | Terrier | 2 |
- Each row is a **record**. It holds everything about one dog.
- Each column is a **field**. It holds one kind of detail, such as age.
Before you build a database, you need to answer two questions. Who will use it? What must it do for them?
## Meet the example
All of these lessons use one database. A charity runs four **dog rehoming centres** in Scotland and wants to keep track of its dogs.
## Ask what people want
**End-user requirements** say what the people using the database want to be able to do. They sound like something a person would say.
- Visitors want to find small dogs that are good with children.
- Staff want to see which dogs have waited longest.
## Say what the database must do
**Functional requirements** say what the database must do to make that possible. They name the queries, the sorting and the changes to data. A **query** is a question that you ask the database, such as "Which dogs are small?"
| End-user requirement | Functional requirement |
| Visitors want to find small dogs that are good with children. | A query that selects dogs by size and by whether they are good with kids. |
| Staff want to see which dogs have waited longest. | A query that sorts dogs by the date they arrived. |
| Staff want to update a dog's details when they change. | A query that updates a record in the Dog table. |
:::sort Your turn: end-user or functional?
Does it say what a person wants, or what the database must do?
Visitors want to know which town a dog is in = End-user
A query to display name, breed and town = Functional
Managers would like to see the cheapest dogs first = End-user
A query to sort fee in ascending order = Functional
:::
:::exam
A cinema is planning a database of films. Write one end-user requirement and one functional requirement for it. (2 marks)
===
End-user requirement: customers want to find films that are suitable for children (1).
Functional requirement: a query to select films by age rating (1).
Your own examples are fine if the first says what a person wants and the second says what the database must do.
:::
:::quiz
?? What does an end-user requirement describe?
+ What the people using the database want to do
- The data type of each field
- The SQL needed for each query
- The number of records in a table
! It is written from the point of view of the user.
?? Which of these is a functional requirement?
+ A query to list all dogs under 3 years old
- Families would like to see young dogs
- The charity was started in Glasgow
- Visitors like using the website
! It says exactly what the database must do.
?? When are the requirements worked out?
+ In the analysis stage
- In the testing stage
- After the tables are filled
- In the evaluation stage
! You cannot design a database until you know what it is for.
?? How are the requirements used at the end of the project?
+ To check whether the database is fit for purpose
- To choose the colours of the tables
- To decide which records to delete
- To translate the SQL
! Evaluation compares the finished database with its requirements.
:::

@Design
# UK GDPR | gdpr | The rules for looking after people's data
**UK GDPR** is the law about personal data, such as names, addresses and dates of birth. If a database holds information about real people, the organisation has to follow it.
## Learn the six rules
Read each rule, then the plain version next to it.
| The data must be | What that means |
| Processed lawfully, fairly and transparently | Have a legal reason (lawfully), do not trick people or misuse their data (fairly), and be open about what you collect and why (transparently). |
| Used for the declared purpose only | Only use it for the reason you told people. Data collected for deliveries cannot be used for something else. |
| Limited to what is needed | Do not ask for more than the job requires. |
| Accurate | Keep it correct and up to date. |
| Not kept for longer than necessary | Delete it when it is no longer needed. |
| Held securely | Stop other people from seeing it. Use passwords, and encryption, which scrambles the data. |
## Spot a broken rule
Each story breaks one rule. Use the table to help you.
:::sort Which rule is broken?
Match each story to the rule.
A gym still has the bank details of someone who left 9 years ago = Kept too long
A list of patients is left on a train = Not secure
A pizza shop asks for your religion = More than needed
A shop has an old address after being told the new one = Not accurate
A dentist passes phone numbers to a car company = Wrong purpose
:::
## Write it for an exam
Do not just name a rule. Say what the organisation must **do**. "Be accurate" is weak. "Check with customers each year that their address is still correct" is strong.
:::exam
The charity stores the names and addresses of people who adopt dogs. Describe two things that the charity must do to comply with UK GDPR. (2 marks)
===
Any two: store the data securely, for example with passwords (1), keep the details accurate and up to date (1), delete the details when they are no longer needed (1), collect only what is needed (1), use the data only for the purpose people were told about (1).
:::
:::quiz
?? What is UK GDPR about?
+ Protecting personal data
- Protecting music and pictures from copying
- Saving energy in offices
- Making websites load quickly
! Copying is covered by a different law, about copyright.
?? A shop collects emails for receipts, then uses them for adverts without asking. Which rule is broken?
+ Data is used for the declared purpose only
- Data is accurate
- Data is not kept too long
- Data is limited to what is needed
! Customers were told that it was for receipts.
?? What should happen to personal data that is no longer needed?
+ It should be deleted
- It should be sold
- It should be printed
- It should be made public
! It must not be kept for longer than necessary.
?? Which action helps to hold data securely?
+ Encrypting the database
- Asking for extra details
- Sorting the records by surname
- Adding a foreign key
! Security means stopping people who should not see the data.
:::

# Entities, attributes and relationships | erd | Draw an entity-relationship diagram
Before you build tables, you draw a plan of them. It is called an **entity-relationship diagram**. We will build one up in four steps.
## Entities and attributes
An **entity** is a thing you store data about, such as a dog or a centre. Its details are **attributes**, such as a dog's name and age.
When you build the database, an entity becomes a **table** and an attribute becomes a **field**.
:::sort Entity or attribute?
A school library database. Is it a thing, or a detail about a thing?
Book = Entity
title = Attribute
Pupil = Entity
surname = Attribute
dateBorrowed = Attribute
:::
## Primary keys
Two dogs may both be called Skye. How does the database tell them apart? Each has its own ~dogID~.
A **primary key** is an attribute that is different for every record. (A record is one row of a table, such as all the details of one dog.) It is underlined in the diagram.
## One to many
**One** centre has **many** dogs, but each dog is at only **one** centre. This is a **one-to-many relationship**. The three-pronged end of the line, called a crow's foot, goes at the "many" side.
The number on each side, one or many, is called the **cardinality** of the relationship. If a question asks for the cardinality of Centre and Dog, answer "one-to-many".
## Foreign keys
How does the database know which centre a dog is at? We put the centre's primary key, ~centreID~, into the Dog table. There it is called a **foreign key**, and it **links** the two tables. It is marked with an asterisk.
:::fig erd
Primary keys are underlined. Foreign keys are marked with an asterisk.
:::
:::mistake
The foreign key always goes in the table on the **many** side. A centre has lots of dogs, so you could not fit all of their IDs in one centre's record.
:::
## Now build one yourself
:::w build-erd
:::
## Why not use one big table?
If every dog had the full address of its centre, the same details would be repeated again and again. To change a phone number, you would have to change it in many places, and it would be easy to miss one.
:::exam
A school stores details of clubs and pupils. Each pupil can join one club. State the relationship between club and pupil, and state where the foreign key should go. (2 marks)
===
One-to-many, from club to pupil (1). The foreign key goes in the pupil table (1).
:::
:::quiz
?? What does a primary key do?
+ Identifies each record uniquely
- Sorts the table into order
- Links to a web page
- Locks the table with a password
! No two records can share the same primary key value.
?? What is a foreign key?
+ A primary key from another table, used to make a link
- A key written in another language
- The first field in every table
- A field that must be a number
! It joins two tables together.
?? One team has many players, and each player has one team. What is the cardinality from Team to Player?
+ One-to-many
- One-to-one
- Many-to-one
- Many-to-many
! Cardinality means how many are on each side: one team, many players.
?? One author writes many books. Where does the foreign key go?
+ In the Book table
- In the Author table
- In both tables
- In neither table
! It goes on the many side.
?? Which would make the best primary key for a pupil?
+ A pupil ID number
- Their surname
- Their date of birth
- Their class
! The others can be the same for more than one pupil.
:::

# The data dictionary | data-dictionary | Plan every field before you build
A **data dictionary** is a table that describes every attribute in detail. A developer could build the database from it without asking any questions. We will fill one in, column by column.
## Choose the type
There are five attribute types.
| Type | Use it for |
| text | Words, codes and phone numbers |
| number | Values you may count or do sums with |
| date | A day, such as 14/03/2026 |
| time | A time of day, such as 09:30 |
| Boolean | True or false |
Only text has an **attribute size**. It is the maximum number of characters.
:::sort Choose the type
Which type suits each attribute?
A pupil's surname = text
The price of a ticket = number
Whether a bill has been paid = Boolean
The day a book is due back = date
When a bus leaves = time
A phone number = text
:::
A phone number is text because a number would lose the 0 at the start.
## Choose the validation
**Validation** stops values that cannot be right. There are four kinds.
| Validation | What it checks | Example |
| Presence check | The field is not left empty | A name must be entered |
| Restricted choice | The value is on a list | Small, Medium or Large |
| Field length | The number of characters | A code of exactly 2 characters |
| Range | A number is between two limits | Age from 0 to 20 |
:::sort Choose the validation
Which kind of validation suits each rule?
A rating must be from 1 to 5 = Range
A surname cannot be left blank = Presence check
A colour must be red, blue or green = Restricted choice
A postcode can have up to 8 characters = Field length
A temperature must be from -30 to 45 = Range
A title must be Mr, Mrs, Ms, Miss or Mx = Restricted choice
:::
## Put it together
Here is part of the data dictionary for the Dog entity. PK means primary key and FK means foreign key.
| Attribute | Key | Type | Size | Required | Validation |
| dogID | PK | number | | Yes | |
| name | | text | 20 | Yes | |
| size | | text | 6 | No | restricted choice: Small, Medium, Large |
| age | | number | | No | range: 0 to 20 |
| goodWithKids | | Boolean | | No | |
| arrived | | date | | No | |
| centreID | FK | text | 2 | Yes | must exist in the Centre table |
**Required** is the presence check. "Yes" means that the field cannot be left empty. If a data dictionary has no Required column, write "presence check" under Validation, as you will do next.
## Now do one yourself
:::w build-dictionary
:::
:::exam
A gym database stores a membership type, which must be Junior, Adult or Senior. State the attribute type and the validation that should be used. (2 marks)
===
Type: text (1). Validation: restricted choice (1).
:::
:::quiz
?? Which type should a phone number have?
+ text
- number
- Boolean
- time
! A number would lose the 0 at the start.
?? Which kind of field needs a size?
+ text
- date
- Boolean
- time
! The size is the maximum number of characters.
?? A field must be "Bronze", "Silver" or "Gold". Which validation is this?
+ Restricted choice
- Range
- Field length
- Presence check
! The user can only pick from the list.
?? What does a presence check do?
+ Makes sure that the field is not empty
- Makes sure that the record is unique
- Makes sure that the value is a number
- Makes sure that the user is logged in
! The user has to enter something.
:::

# Designing a query | query-design | Plan it before you write any SQL
A **query** is a question that you ask a database. Before you write one in code, plan its parts. You only need to answer four questions.
## Learn the four questions
1. Which **fields** will the user see?
2. Which **tables** are they in?
3. What are the **search criteria**? These say which rows to keep.
4. What is the **sort order**?
## Watch one being planned
"Show the name, age and town of dogs that are good with children. Show the youngest first."
| Question | Clue in the sentence | Plan |
| Fields | "name, age and town" | name, age, town |
| Tables | town is in Centre, the rest are in Dog | Dog, Centre |
| Search criteria | "good with children" | goodWithKids = TRUE |
| Sort order | "youngest first" | age, ascending |
## Ascending or descending?
- **Ascending** goes up: small to large, A to Z, oldest date to newest date.
- **Descending** goes down: large to small, Z to A, newest date to oldest date.
:::sort Up or down?
Which sort order gives each result?
Cheapest first = Ascending
Oldest dog first, using age = Descending
Names from A to Z = Ascending
Newest arrival first, using the date = Descending
Highest score first = Descending
:::
## Plan three queries
Choose the parts and watch the answer change. The table of results is called an **answer table**. You do not need to know SQL yet. Just notice that each part of the plan becomes a line of code.
:::w build-query
:::
:::exam
Design a query to display the name, breed and fee of dogs that cost less than £100, with the most expensive first. (4 marks)
===
Fields: name, breed, fee (1)
Table: Dog (1)
Search criteria: fee < 100 (1)
Sort order: fee descending (1)
:::
:::quiz
?? "Show the newest arrivals first." What sort order is needed?
+ arrived, descending
- arrived, ascending
- name, ascending
- No sort is needed
! The newest date is the largest, so go from large to small.
?? Which part of the plan becomes the WHERE line in SQL?
+ Search criteria
- Fields
- Tables
- Sort order
! Fields go in SELECT, tables in FROM and the sort order in ORDER BY.
?? A query shows a dog's name and its centre's phone number. How many tables does it need?
+ 2
- 1
- 3
- 4
! The name is in Dog and the phone number is in Centre.
?? Ages are listed 9, 7, 4, 1. What is the order?
+ Descending
- Ascending
- Random
- Alphabetical
! The values go from large to small.
:::

@Implementation
# SELECT and FROM | select | Ask your first question in SQL
**SQL** is the language that databases understand. You are going to write your first query, one word at a time.
## See a whole query
:::w parts-sql
:::
In this lesson you only need the first two lines.
## FROM says where to look
Data is kept in tables. ~FROM~ names the table. The star, ~*~, means "every field". Press **Run**.
:::sql
SELECT *
FROM Centre;
:::
You asked for every field in the Centre table. The result is called an **answer table**.
**Change it:** swap ~Centre~ for ~Dog~ and run it again. You should see 12 dogs.
## SELECT says what to show
You will not often want every field. Write the names of the fields you want in place of the star.
:::sql
SELECT name
FROM Dog;
:::
**Change it:** swap ~name~ for ~breed~.
:::task sql
Show only the **town** of every centre.
===
SELECT
FROM Centre;
===
SELECT town
FROM Centre;
:::
## More than one field
Put a **comma** between field names. Do not put one after the last name.
:::sql
SELECT name, breed, age
FROM Dog;
:::
**Change it:** put age first. The fields appear in the order that you list them.
:::mistake
~SELECT name, age, FROM Dog;~ does not work. The comma after age tells the database that another field is coming.
:::
:::task sql
Show the name, size and fee of every dog, in that order.
===
SELECT

===
SELECT name, size, fee
FROM Dog;
:::
## On your own
:::task sql
Show the phone number and then the name of every centre. Look back at Step 2 if you need the field names.
===

===
SELECT phone, centreName
FROM Centre;
:::
:::key
- ~SELECT~ lists the fields, with commas between them.
- ~FROM~ names the table.
- End with a semicolon, ~;~
:::
:::quiz
?? What does FROM tell the database?
+ Which table to use
- Which fields to show
- Which order to sort in
- Which rows to delete
! SELECT chooses fields and FROM chooses the table.
?? What does ~SELECT *~ mean?
+ Show every field
- Show every table
- Show the best records
- Multiply the values
! The star stands for all of the fields.
?? What is wrong with ~SELECT name, age, FROM Dog;~?
+ There is a comma after the last field
- There is no star
- FROM should come first
- The semicolon should be a full stop
! Commas only go between the fields.
?? How many fields does ~SELECT town, phone FROM Centre;~ show?
+ 2
- 1
- 4
- It depends on the rows
! It shows the two that are listed, for every row in the table.
:::

# WHERE: choosing rows | where | Keep only the rows you want
So far you have seen every row. ~WHERE~ lets you keep only some of them. It goes after ~FROM~.
## Compare a number
After ~WHERE~, write a **condition**. A row is kept if the condition is true for that row. You can use ~=~, ~<~ and ~>~.
:::sql
SELECT name, age
FROM Dog
WHERE age < 5;
:::
**Change it:** find the dogs that are older than 7.
:::task sql
Show the name and fee of dogs that cost more than 120.
===
SELECT name, fee
FROM Dog
WHERE
===
SELECT name, fee
FROM Dog
WHERE fee > 120;
:::
## Match some text
**Text** and **dates** go inside quotation marks. Without them, the database thinks that Collie is the name of a field.
:::sql
SELECT name, breed
FROM Dog
WHERE breed = "Collie";
:::
**Change it:** take away the quotation marks and run it, so that you know what the error looks like. Then put them back and find the spaniels.
:::task sql
Show the name and age of all the terriers. The breed is stored as ~Terrier~.
===
SELECT name, age
FROM Dog

===
SELECT name, age
FROM Dog
WHERE breed = "Terrier";
:::
## Compare dates
Dates are stored as year, month, day: ~"2026-05-01"~ is 1 May 2026. A **later** date counts as **greater**, so ~>~ means "after" and ~<~ means "before".
:::sql
SELECT name, arrived
FROM Dog
WHERE arrived > "2026-05-01";
:::
**Change it:** find the dogs that arrived before 1 January 2026.
:::task sql
Show the name and arrived date of dogs that arrived after 1 April 2026.
===
SELECT name, arrived
FROM Dog

===
SELECT name, arrived
FROM Dog
WHERE arrived > "2026-04-01";
:::
## True or false
A Boolean field is either ~TRUE~ or ~FALSE~. **Numbers** and **Booleans** do not have quotation marks.
:::sql
SELECT name, goodWithKids
FROM Dog
WHERE goodWithKids = FALSE;
:::
## Two conditions with AND
~AND~ needs **both** conditions to be true. ~OR~ needs **at least one**. See how the database checks each row:
:::w test-rows
:::
Now run one:
:::sql
SELECT name, breed, fee
FROM Dog
WHERE breed = "Terrier" AND fee < 100;
:::
**Change it:** swap ~AND~ for ~OR~. Why do you get more dogs?
:::task sql
Show the name and age of medium dogs that are good with kids.
===
SELECT name, age
FROM Dog
WHERE
===
SELECT name, age
FROM Dog
WHERE size = "Medium" AND goodWithKids = TRUE;
:::
## Two conditions with OR
Write **both** conditions in full. ~WHERE breed = "Collie" OR "Spaniel"~ does not work.
:::mistake
"Show me the collies **and** the spaniels" needs ~OR~ in SQL. No single dog is both, so ~AND~ would find nothing.
:::
:::task sql
Show the name and breed of dogs that are labradors or greyhounds.
===

===
SELECT name, breed
FROM Dog
WHERE breed = "Labrador" OR breed = "Greyhound";
:::
## Extension
:::task sql
Show the name, size and age of large dogs that are over 3 years old and cost less than 100. You can use ~AND~ twice.
===

===
SELECT name, size, age
FROM Dog
WHERE size = "Large" AND age > 3 AND fee < 100;
:::
:::quiz
?? Which line finds dogs older than 7?
+ ~WHERE age > 7~
- ~WHERE age < 7~
- ~WHERE age = "7+"~
- ~FROM age > 7~
! Older means a greater age.
?? Why is Collie in quotation marks in ~breed = "Collie"~?
+ It is text
- It is a field name
- It is a primary key
- It has a capital letter
! Text values need quotation marks. Field names do not.
?? A query should find dogs in centre C1 or C2. Which line is right?
+ ~WHERE centreID = "C1" OR centreID = "C2"~
- ~WHERE centreID = "C1" AND centreID = "C2"~
- ~WHERE centreID = "C1" OR "C2"~
- ~WHERE "C1" OR "C2" = centreID~
! Write both conditions in full.
?? What does WHERE filter?
+ Rows
- Fields
- Tables
- Keys
! SELECT chooses the fields. WHERE chooses the rows.
:::

# ORDER BY: sorting | order-by | Put your results in order, by one or two fields
A database can sort the answer for you. ~ORDER BY~ goes at the **end** of a query.
## Smallest first
~ASC~ is short for ascending. It means going up: small to large, or A to Z.
:::sql
SELECT name, age
FROM Dog
ORDER BY age ASC;
:::
**Change it:** sort by name instead of age. The names go from A to Z.
If you leave out ~ASC~, the database still sorts in ascending order.
## Largest first
~DESC~ is short for descending. It means going down: large to small, or Z to A.
:::task sql
Show the name and age of every dog, with the oldest first.
===
SELECT name, age
FROM Dog
ORDER BY age ASC;
===
SELECT name, age
FROM Dog
ORDER BY age DESC;
:::
## Filter, then sort
~WHERE~ comes before ~ORDER BY~. The database picks the rows first, then sorts them.
:::sort Put the query in order
[order code]
This query shows dogs over 4, with the cheapest first.
SELECT name, fee
FROM Dog
WHERE age > 4
ORDER BY fee ASC;
:::
:::task sql
Show the name and fee of all medium dogs, with the most expensive first.
===
SELECT name, fee
FROM Dog

===
SELECT name, fee
FROM Dog
WHERE size = "Medium"
ORDER BY fee DESC;
:::
## Sort on two fields
What if two dogs have the same breed? You can add a second field. It is only used when there is a **tie** in the first one.
:::sql
SELECT name, breed, age
FROM Dog
ORDER BY breed ASC, age DESC;
:::
Look at the three collies. They are together because of the first sort. The oldest comes first because of the second.
## Extension
:::task sql
Show the name, size and fee of dogs that are good with kids. Put the cheapest first. If two dogs have the same fee, put them in alphabetical order of name.
===

===
SELECT name, size, fee
FROM Dog
WHERE goodWithKids = TRUE
ORDER BY fee ASC, name ASC;
:::
:::quiz
?? Where does ORDER BY go in a query?
+ At the end
- Before SELECT
- Between SELECT and FROM
- Before WHERE
! The order is SELECT, FROM, WHERE, ORDER BY.
?? What does ~ORDER BY fee DESC~ put first?
+ The most expensive
- The cheapest
- The oldest
- The first in the alphabet
! Descending goes from large to small.
?? ~ORDER BY town ASC, name ASC~. When is name used?
+ When two rows have the same town
- Always before town
- Only when town is empty
- Never
! The second sort breaks ties in the first.
?? What happens if you leave out ASC or DESC?
+ It sorts in ascending order
- It sorts in descending order
- It shows an error
- It does not sort
! Ascending is the default.
:::

# Joining two tables | joins | Use an equi-join to answer bigger questions
Which town is Biscuit in? The Dog table does not say. It only has a ~centreID~. The town is in the Centre table, so you need **both** tables.
## See how they match
:::w match-keys
:::
That is all a join does. It is called an **equi-join**, because the two keys must be **equal**.
## Name both tables
Put both tables after ~FROM~, with a comma between them.
:::code sql
FROM Dog, Centre
:::
## Match the keys
Use ~WHERE~ to say that the foreign key must equal the primary key.
~centreID~ is in both tables, so the database needs to know which one you mean. Write the table name, then a full stop, then the field name.
:::sql
SELECT name, breed, town
FROM Dog, Centre
WHERE Dog.centreID = Centre.centreID;
:::
**Change it:** add ~phone~ to the list of fields.
:::mistake
If you forget the join, every dog is matched with **every** centre. Delete the WHERE line in the example, put a semicolon at the end of the FROM line, and count the rows: 12 dogs × 4 centres = 48.
:::
:::task sql
Show each dog's name with the name of its centre. The join line is missing.
===
SELECT name, centreName
FROM Dog, Centre

===
SELECT name, centreName
FROM Dog, Centre
WHERE Dog.centreID = Centre.centreID;
:::
## Add your own condition
Join first, then use ~AND~ to add a condition.
:::sql
SELECT name, breed, town
FROM Dog, Centre
WHERE Dog.centreID = Centre.centreID
AND town = "Glasgow";
:::
:::task sql
Show the name, age and town of the dogs in Inverness.
===
SELECT name, age, town
FROM Dog, Centre
WHERE Dog.centreID = Centre.centreID

===
SELECT name, age, town
FROM Dog, Centre
WHERE Dog.centreID = Centre.centreID
AND town = "Inverness";
:::
## Extension
:::task sql
Show the name, age, centre name and phone number for all dogs under 4 years old. Put the youngest first.
===

===
SELECT name, age, centreName, phone
FROM Dog, Centre
WHERE Dog.centreID = Centre.centreID
AND age < 4
ORDER BY age ASC;
:::
:::exam
Explain why the line Dog.centreID = Centre.centreID is needed in a query that uses both tables. (2 marks)
===
It joins the two tables by matching the foreign key in Dog to the primary key in Centre (1). Without it, every dog would be matched with every centre, so the answer table would be wrong (1).
:::
:::quiz
?? What does an equi-join match?
+ The foreign key in one table with the primary key in the other
- The first field in one table with the last field in the other
- Two tables with the same number of rows
- Two fields with the same data type
! Equi means equal: the two key values must be the same.
?? Why write ~Dog.centreID~ and not just ~centreID~?
+ centreID is in both tables
- centreID is a number
- Dog is the larger table
- All fields need a table name
! The database has to know which of the two you mean.
?? How do you name two tables in FROM?
+ ~FROM Dog, Centre~
- ~FROM Dog AND Centre~
- ~FROM Dog = Centre~
- ~FROM Dog.Centre~
! Separate them with a comma.
?? A query uses fields from one table only. Does it need a join?
+ No
- Yes, always
- Only if it is sorted
- Only if it has a WHERE line
! Join only when you need data from both tables.
:::

# INSERT: adding a record | insert | Put new data into a table
A new centre is opening. You need to add a row to the Centre table. ~SELECT~ only reads data, so this needs a new command.
## Name the table
~INSERT INTO~ says which table gets the new row.
## List the values
~VALUES~ comes next, then the data in brackets. The values must be in the **same order** as the fields in the table.
| centreID | centreName | town | phone |
| "C5" | "Solway Setters" | "Dumfries" | "01387 555 015" |
:::sql
INSERT INTO Centre
VALUES ("C5", "Solway Setters", "Dumfries", "01387 555 015");
:::
Run it and find the new row at the bottom. Now run it a **second** time. The database refuses, because the primary key C5 has been used.
Press **Reset** to put the database back to how it started.
:::task sql
Add a new centre with ID C6, called Borders Barkers, in Hawick, with the phone number 01450 555 016.
===
INSERT INTO Centre

===
INSERT INTO Centre
VALUES ("C6", "Borders Barkers", "Hawick", "01450 555 016");
:::
## Fill in only some fields
You may not have a value for every field. Name the fields that you do have. Any field that you leave out is empty.
:::sql
INSERT INTO Dog (dogID, name, breed, size, age, centreID)
VALUES (13, "Mackie", "Spaniel", "Small", 2, "C2");
:::
Numbers have no quotation marks. Text does.
## Try to break the link
Press **Reset**, change ~"C2"~ to ~"C9"~, then run it. There is no centre C9, so the database refuses.
This is **referential integrity**. It means that every foreign key must match a primary key that **exists**.
## Extension
:::task sql
Add a dog with dogID 14. Her name is Bramble, she is a Small Terrier, aged 1, at centre C4. Name the fields dogID, name, breed, size, age and centreID.
===

===
INSERT INTO Dog (dogID, name, breed, size, age, centreID)
VALUES (14, "Bramble", "Terrier", "Small", 1, "C4");
:::
:::quiz
?? What does INSERT INTO do?
+ Adds a new record
- Changes an existing record
- Adds a new field
- Makes a new table
! To change a record that already exists, use UPDATE.
?? Why might a database refuse a new dog with centreID "C9"?
+ No centre has that primary key
- C9 is not a number
- The table already has 12 dogs
- Dogs cannot be added with SQL
! Referential integrity stops links to records that do not exist.
?? Which word comes before the list of new data?
+ VALUES
- WHERE
- SET
- FROM
! INSERT INTO table VALUES (...).
?? What happens if you insert a dogID that is already used?
+ It is refused, because primary keys must be unique
- It replaces the old dog
- Both dogs share the ID
- The new dog gets the next free ID
! Every primary key value can only be used once.
:::

# UPDATE and DELETE | update-delete | Change or remove records, carefully
Data changes. Dogs get older, prices drop and dogs find homes. ~UPDATE~ changes a record and ~DELETE~ removes one.
## UPDATE and SET
~UPDATE~ names the table. ~SET~ gives a field its new value. ~WHERE~ says which record to change.
:::sql
UPDATE Dog
SET fee = 100
WHERE dogID = 1;
:::
Look at the first row. Biscuit's fee is now 100.
**Change it:** set the fee of dog 3 to 80.
:::task sql
Fern (dogID 11) has moved to the centre with the ID C3. Update her record. Centre IDs are text.
===
UPDATE Dog
SET
WHERE
===
UPDATE Dog
SET centreID = "C3"
WHERE dogID = 11;
:::
## Change two fields at once
Put a comma between them. Write ~SET~ once only.
:::code sql
UPDATE Dog
SET age = 5, fee = 130
WHERE dogID = 1;
:::
:::task sql
Skye (dogID 3) has had a birthday. Set her age to 7 and her fee to 75.
===

===
UPDATE Dog
SET age = 7, fee = 75
WHERE dogID = 3;
:::
## DELETE FROM
~DELETE FROM~ removes whole records. You do not list any fields.
:::sql
DELETE FROM Dog
WHERE dogID = 5;
:::
:::task sql
All dogs aged over 8 have been rehomed. Remove them from the table.
===
DELETE FROM Dog

===
DELETE FROM Dog
WHERE age > 8;
:::
## See why WHERE matters
In the example above, delete the WHERE line and put a semicolon after Dog. Run it, then press **Reset**.
:::mistake
If you leave out ~WHERE~, the command affects **every record**. ~DELETE FROM Dog;~ empties the whole table. ~UPDATE~ without ~WHERE~ changes every row.
:::
## Extension
:::task sql
The Dundee centre has a new phone number, 01382 555 999. Update the right record in the **Centre** table. Its centreID is C2.
===

===
UPDATE Centre
SET phone = "01382 555 999"
WHERE centreID = "C2";
:::
:::quiz
?? Which command changes a phone number that is already stored?
+ UPDATE
- INSERT
- SELECT
- DELETE
! UPDATE changes values in records that already exist.
?? What does ~DELETE FROM Dog WHERE age > 10;~ remove?
+ Every record with an age over 10
- Only the age field
- The first 10 records
- The whole Dog table
! All rows that match the condition are removed.
?? What happens if UPDATE has no WHERE line?
+ Every record is changed
- No records are changed
- Only the first record is changed
- The database asks which one to change
! Always check the WHERE line before you run it.
?? Why is it safer to use dogID than name in the WHERE line?
+ dogID is unique, but two dogs could share a name
- Names cannot be used in SQL
- dogID is shorter to type
- Numbers are quicker to search
! Two dogs called Skye would both be changed.
:::

# SQL challenges | sql-challenges | Mixed tasks, from easy to hard
You know every SQL command in the National 5 course. Here they are mixed up, so you have to choose the right one. Plan each query first: fields, tables, criteria, sort order.
:::sort Which command do you need?
Read the job, then choose.
Show all dogs under 3 = SELECT
A dog's fee has gone down = UPDATE
A new dog has arrived = INSERT
A dog has been rehomed, so its record can go = DELETE
List the centres in order of town = SELECT
:::
## Warm up
:::task sql
Show the name and arrived date of all small dogs.
===

===
SELECT name, arrived
FROM Dog
WHERE size = "Small";
:::
:::task sql
Show the centre name and town of every centre, in alphabetical order of town.
===

===
SELECT centreName, town
FROM Centre
ORDER BY town ASC;
:::
## Getting harder
:::task sql
Show the name, breed and arrived date of dogs that arrived after 1 May 2026. Dates are stored like this: ~"2026-05-01"~. Put the newest first.
===

===
SELECT name, breed, arrived
FROM Dog
WHERE arrived > "2026-05-01"
ORDER BY arrived DESC;
:::
:::task sql
Every greyhound now has a fee of 50. Change them all with one command.
===

===
UPDATE Dog
SET fee = 50
WHERE breed = "Greyhound";
:::
## Exam level
:::task sql
A family in Edinburgh or Glasgow wants a dog. Show the name, fee and town of dogs in either city, with the cheapest first. If two dogs have the same fee, put them in alphabetical order of name. Hint: put brackets around the two conditions that use ~OR~.
===

===
SELECT name, fee, town
FROM Dog, Centre
WHERE Dog.centreID = Centre.centreID
AND (town = "Edinburgh" OR town = "Glasgow")
ORDER BY fee ASC, name ASC;
:::
:::mistake
Without the brackets, the ~OR~ lets in rows where the keys do not match. ~AND~ is worked out before ~OR~, just as × is worked out before +.
:::
Real exam questions on SQL: 2023 questions 13 and 15(b), and 2025 question 16(b) and (c), in the [official past papers](https://www.sqa.org.uk/sqa/56919.html).
:::quiz
?? Which command would you use to correct a misspelled dog's name?
+ UPDATE
- INSERT INTO
- DELETE FROM
- ORDER BY
! The record already exists, so you change it.
?? Which query shows large dogs with the oldest first?
+ ~SELECT name FROM Dog WHERE size = "Large" ORDER BY age DESC;~
- ~SELECT name FROM Dog ORDER BY age DESC WHERE size = "Large";~
- ~SELECT name FROM Dog WHERE size = "Large" ORDER BY age ASC;~
- ~SELECT name FROM Dog WHERE size = Large ORDER BY age DESC;~
! WHERE comes before ORDER BY, and the text value needs quotation marks.
?? A query needs a dog's name and its centre's town. What must it include?
+ A line that matches centreID in both tables
- The word JOINED after the table names
- Two separate FROM lines
- A star in place of the fields
! The equi-join matches the foreign key with the primary key.
?? ~WHERE size = "Small" AND age < 3~. Which dog is kept?
+ A small dog aged 2
- A small dog aged 3
- A large dog aged 2
- A small dog aged 9
! Both conditions must be true. 3 is not less than 3.
:::

@Testing and evaluation
# Testing and evaluating a database | testing | Check the queries, then judge the result
A query can run without any error message and still be wrong. Testing is how you find out.
## Decide what you expect
Look at the tables and work out the **expected answer** yourself. Do this **before** you run the query.
## Run it and compare
| Test | Expected | Actual | Passed? |
| Dogs over 8 | Tattie, Angus | Tattie, Angus | Yes |
| Collies, youngest first | Moss, Fern, Skye | Skye, Fern, Moss | No |
The second query found the right rows in the wrong order. The mistake is probably ~DESC~ where it should be ~ASC~.
## Find the line at fault
Each kind of mistake points to one line of the query.
:::sort Which line should you check?
What is wrong with the answer table?
A column is missing = SELECT
The rows are in the wrong order = ORDER BY
Some rows should not be there = WHERE
The fee is shown but the user asked for age = SELECT
A dog is missing from the answer = WHERE
:::
## Watch out for the edge
Someone asks for dogs aged **8 or over**. This query looks right. Run it, then look for Bruno, who is exactly 8.
:::sql
SELECT name, age
FROM Dog
WHERE age > 8;
:::
Bruno is missing, because 8 is not **greater than** 8. "8 or over" means greater than 8 **or** equal to 8, so write both conditions:
:::code sql
WHERE age > 8 OR age = 8;
:::
**Change it:** put that line into the query above and run it again. Bruno is back.
## Fix two queries
:::task sql
Someone asked for the name and fee of dogs that cost **less than £95 or exactly £95**. Two dogs are missing. Run it, then fix it by adding a second condition with ~OR~ and ~=~.
===
SELECT name, fee
FROM Dog
WHERE fee < 95;
===
SELECT name, fee
FROM Dog
WHERE fee < 95 OR fee = 95;
:::
:::task sql
This should show the name and town of dogs at the Dundee centre. It shows far too many rows. One line is missing.
===
SELECT name, town
FROM Dog, Centre
WHERE town = "Dundee";
===
SELECT name, town
FROM Dog, Centre
WHERE Dog.centreID = Centre.centreID
AND town = "Dundee";
:::
## Evaluate the database
When everything is tested, ask two questions:
- **Fitness for purpose**: does the database do everything in the end-user and functional requirements?
- **Accuracy of output**: do the queries show the correct data, in the right fields and order?
:::exam
A query should show the names of small dogs. Its answer table shows the names of all dogs. Evaluate the accuracy of the output, and suggest a correction. (2 marks)
===
The output is not accurate, because it includes dogs that are not small (1). Add the line WHERE size = "Small" to the query (1).
:::
:::quiz
?? What should you do before running a query as a test?
+ Work out the expected answer
- Delete the old records
- Change the primary keys
- Sort the table by hand
! You need something to compare the result with.
?? A query gives the right rows in the wrong order. Which line should you check?
+ ORDER BY
- FROM
- SELECT
- WHERE
! ORDER BY controls the order of the rows.
?? What does accuracy of output mean?
+ The queries show the correct results
- The queries run quickly
- The tables have few fields
- The SQL has comments
! The right rows, the right fields and the right order.
?? A database cannot show dogs by town, which staff asked for. What is the problem?
+ It is not fit for purpose
- It is not robust
- It has a syntax error
- It breaks UK GDPR
! It does not meet one of the requirements.
:::
`;
