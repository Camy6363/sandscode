// Lesson text. See HOW-TO-EDIT.txt for the markup.
const CS = String.raw`
@Data representation
# Binary to denary | binary-to-denary | Read the two-digit language of computers
Computers store everything as **binary**, which uses only two digits, 0 and 1. The numbers we use every day are called **denary**, or decimal. In this lesson you will learn to read binary.
## Bits and bytes
One binary digit is a **bit**. 8 bits make a **byte**.
## What each place is worth
In denary, the places are worth 1, 10, 100 and so on. In binary, each place is worth **double** the one to its right. Tap some bits and watch the total.
:::w binary
:::
**Try it:** turn on only the bit worth 8. Then turn on the bit worth 2 as well. You have made 10.
## Convert one by hand
What is 01010011 in denary?
1. Write the place values above the bits: 128, 64, 32, 16, 8, 4, 2, 1.
2. Pick out the place values that have a 1 under them.
3. Add them up.
| 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
| 0 | 1 | 0 | 1 | 0 | 0 | 1 | 1 |
64 + 16 + 2 + 1 = **83**
## On your own
Use paper. Aim for five right in a row.
:::w todenary
:::
## Why do computers use binary?
Electronic parts have two clear states, on and off. It is simpler and more reliable to build a computer that only has to tell two states apart.
:::quiz
?? What is 00010100 in denary?
+ 20
- 24
- 12
- 40
! 16 + 4 = 20.
?? What is the largest number that 8 bits can store?
+ 255
- 256
- 128
- 11111111
! 11111111 = 255. There are 256 different values, but the first is 0.
?? How many bits are in a byte?
+ 8
- 2
- 10
- 16
! A byte is 8 bits.
?? What is the place value to the left of 16?
+ 32
- 8
- 17
- 26
! Each place is double the one on its right.
:::

# Denary to binary | denary-to-binary | Turn any number up to 255 into 8 bits
Now go the other way. You start with a number such as 105 and find its 8 bits.
## Have a go
You still need the place values. Start at the left. Turn a bit on only if its value fits into what is left.
:::w make-number
:::
**Try it:** make 105, then try two new numbers.
## See it written down
Each time, ask: does it fit into what is left? If it does, write 1 and take it away. If not, write 0.
| Place value | Does it fit? | Bit | Left over |
| 128 | No | 0 | 105 |
| 64 | Yes | 1 | 41 |
| 32 | Yes | 1 | 9 |
| 16 | No | 0 | 9 |
| 8 | Yes | 1 | 1 |
| 4 | No | 0 | 1 |
| 2 | No | 0 | 1 |
| 1 | Yes | 1 | 0 |
Read the bits from the top down: 105 = **01101001**
Now check it by adding up: 64 + 32 + 8 + 1 = 105.
## On your own
Use paper this time. Check each answer by turning it back into denary.
:::w tobinary
:::
:::mistake
Give all 8 bits when the question asks for 8-bit binary. 5 is 00000101, not just 101.
:::
:::quiz
?? What is 70 in 8-bit binary?
+ 01000110
- 01000101
- 01100010
- 10000110
! 64 + 4 + 2 = 70.
?? What is 129 in 8-bit binary?
+ 10000001
- 11000000
- 10000010
- 01111111
! 128 + 1 = 129.
?? How can you tell that a binary number is odd?
+ Its last bit is 1
- Its first bit is 1
- It has an odd number of 1s
- It has more 1s than 0s
! Only the last place, worth 1, is odd.
?? What is 32 in 8-bit binary?
+ 00100000
- 00010000
- 00110010
- 01000000
! 32 has its own place value, so there is only one 1.
:::

# Floating-point numbers | floating-point | Store real numbers with a mantissa and an exponent
Positive whole numbers fit neatly into binary. **Real numbers**, such as 6.75, need another method, because the computer has to store where the point goes. It is called **floating-point representation**.
## Two parts
It works like standard form in maths, where 4500 is written as 4.5 × 10³. The number is split into two parts:
- The **mantissa** holds the digits of the number.
- The **exponent** holds how far the point has moved.
## Watch the point move
Here is the method for 1101.011
1. Move the point to the left until it is in front of the first 1: .1101011
2. The digits after the point are the **mantissa**: 1101011
3. Count the places moved, which is 4.
4. Write 4 in binary. This is why you learned to convert numbers. This is the **exponent**: 100
**Try it:** type 11.01 below. How many places does the point move?
:::w float
:::
## On your own
Count the digits in front of the point. That is how many places the point moves. Then write that number in binary.
:::w floatdrill
:::
:::mistake
Do not leave the exponent in denary. If the point moves 4 places, the exponent is stored as 100.
:::
:::exam
The number 10110.11 is stored using floating-point representation. State the mantissa and the exponent. (2 marks)
===
Mantissa: 1011011 (1)
Exponent: 101 (1), because the point moves 5 places and 5 is 101 in binary.
:::
:::quiz
?? What are the two parts of a floating-point number?
+ Mantissa and exponent
- Mantissa and register
- Integer and character
- Exponent and address
! Learn the spelling of both words.
?? What does the exponent store?
+ How many places the point has moved
- The digits of the number
- Whether the number is even
- The number of bits in the mantissa
! It is stored in binary, like everything else.
?? The binary number is 111.01. What is the mantissa?
+ 11101
- 111
- 01
- 11
! The mantissa has all of the digits, from both sides of the point.
?? Which kind of number is stored using floating-point?
+ Real numbers
- Characters
- Boolean values
- Only whole numbers
! Whole numbers can be stored as ordinary binary.
:::

# Text and ASCII | ascii | Give every character its own number
A computer cannot store a letter, only binary. So each character is given a number, and the number is stored.
## See the codes
The best-known list of codes is **ASCII**. Type your name:
:::w ascii
:::
**Try it:** type ~Aa~. A capital letter and a lower case letter have different codes. That is why ~"Yes"~ and ~"yes"~ are not equal in Python.
## Look for patterns
- Capital A is 65, B is 66 and so on, in order.
- Lower case a is 97.
- A space is a character too. Its code is 32.
- The character ~7~ is not stored as the number 7. Its code is 55.
:::sort Work out the code
A is 65. Count along the alphabet.
B = 66
C = 67
E = 69
:::
## How many codes are there?
**Extended ASCII** uses **8 bits** for each character. That gives 2⁸ = **256** different codes: capital letters, lower case letters, digits, punctuation and more.
## How much storage?
1. Count the characters. "Hello Skye" has 10, with the space.
2. Multiply by 8 to get bits: 10 × 8 = 80 bits.
3. Each character is 1 byte, so that is also 10 bytes.
Type "Hello Skye" into the tool above to check.
:::quiz
?? How many bits does extended ASCII use for one character?
+ 8
- 7
- 16
- 256
! 8 bits is one byte for each character.
?? How many different characters can extended ASCII represent?
+ 256
- 255
- 128
- 26
! 8 bits give 2⁸ = 256 different codes.
?? The code for A is 65. What is the code for D?
+ 68
- 67
- 69
- 100
! B is 66, C is 67 and D is 68.
?? How many bytes are needed to store "Loch Ness"?
+ 9
- 8
- 72
- 2
! 8 letters and a space is 9 characters, at 1 byte each.
:::

# Bit-mapped graphics | bitmaps | Build pictures from tiny squares
Zoom in on a photo and you will see that it is made of squares. Each one is a **pixel**.
## Draw one
A **bit-mapped** image is a grid of pixels. The computer stores a binary code for the colour of **every** pixel.
:::w bitmap
:::
**Try it:** clear the grid and draw your first initial. Watch the row of bits change with each tap.
## Count the bits
In black and white, one bit is enough for each pixel. An 8 × 8 picture has 64 pixels, so it needs 64 bits. More colours need more bits for each pixel.
## What bitmaps are good and bad at
:::sort Good or bad?
Is it a strength or a weakness of bitmaps?
They can show lots of detail and shading, so they suit photographs = Strength
They look blocky, or pixelated, when you enlarge them = Weakness
You can edit single pixels = Strength
Every pixel is stored, so files can be large = Weakness
:::
:::mistake
A blank image is not empty. Every white pixel is stored too, so it takes as much space as a detailed one of the same size. (Some file types can shrink it afterwards. That is called compression.)
:::
:::quiz
?? What is a pixel?
+ One tiny square of colour in an image
- A shape with a line colour
- A type of image file
- The size of an image in bytes
! A bitmap is a grid of pixels.
?? What does a computer store for a bit-mapped image?
+ The colour of every pixel
- A list of the shapes
- Only the pixels that are not white
- The x and y co-ordinates of each object
! Lists of shapes belong to vector graphics.
?? What happens when a bitmap is enlarged?
+ It looks pixelated
- It stays perfectly sharp
- It loses its colours
- It becomes a vector
! There are no extra pixels, so each one is drawn bigger.
?? How many bits does a 10 × 10 black and white bitmap need?
+ 100
- 20
- 10
- 800
! There are 100 pixels, at 1 bit each.
:::

# Vector graphics | vectors | Describe pictures as a list of shapes
How would you describe a picture over the phone? "A red circle, near the top, quite big." A **vector** image works like that.
## Objects and attributes
It does not store pixels. It stores a list of **objects** and the **attributes** of each one. The computer draws the picture from the list. Move the sliders and read the list below the shape:
:::w vector
:::
**Try it:** make a wide, flat ellipse in the bottom right corner.
## Learn the attributes
- An **ellipse** is an oval. A circle is one kind of ellipse.
- A **polygon** is a shape with straight sides, such as a triangle.
- The **co-ordinates**, x and y, say how far across and how far down something is.
- The **radius** is the distance from the centre to the edge.
| Object | Attributes that place it |
| Rectangle | x and y co-ordinates, width, height |
| Ellipse | centre x and y co-ordinates, x and y radius |
| Line | start x and y co-ordinates, end x and y co-ordinates |
| Polygon | x and y co-ordinates of each corner |
Every object also has a **line colour**, and closed shapes have a **fill colour**.
## Bitmap or vector?
| | Bitmap | Vector |
| Stores | The colour of every pixel | Attributes of each object |
| Enlarging | Goes blocky | Stays sharp |
| File size | Depends on the number of pixels and colours | Depends on the number of objects |
| Editing | Pixel by pixel | Move or change a whole object |
| Best for | Photos | Logos and diagrams |
:::sort Which type of image?
Use the table to decide.
A photo of a football match = Bitmap
A logo for a van and a business card = Vector
It stores the colour of each pixel = Bitmap
A shape can be moved without changing the rest = Vector
It stays sharp on a huge poster = Vector
:::
:::exam
A designer is making a logo for a sports club. It will be used on pens and on a 10-metre banner. State which type of graphic they should use, and explain why. (2 marks)
===
Vector graphics (1), because the logo can be made any size without losing quality or becoming pixelated (1).
:::
:::quiz
?? How is a vector image stored?
+ As a list of objects and their attributes
- As the colour of every pixel
- As ASCII codes for each colour
- As a mantissa and an exponent
! The picture is redrawn from the list each time.
?? Which of these is an attribute of a rectangle?
+ Fill colour
- Pixel count
- Sampling rate
- Exponent
! Others are its x and y co-ordinates, width, height and line colour.
?? Why do vector images stay sharp when enlarged?
+ The shapes are redrawn at the new size
- More pixels are stored in the file
- They only use two colours
- They are always compressed
! The computer works out the shape again using bigger numbers.
?? Which would be best stored as a bitmap?
+ A photo of a beach
- A company logo
- A road sign
- A bar chart
! Photos have too much detail to describe as simple shapes.
:::

@Computer structure
# Inside the computer | architecture | The processor, memory and the buses between them
Every computer, from a phone to a games console, has the same basic structure. A **processor** does the work, **memory** holds the programs and data, and **buses** join them together.
## Explore the parts
Tap all six parts and read what each one does.
:::w cpu
:::
## Three parts of the processor
- **Registers** hold the data and instructions being used right now.
- The **arithmetic and logic unit** (ALU) does calculations and comparisons.
- The **control unit** makes sure instructions are carried out in the right order.
## Memory
Memory stores programs and data in locations. Each location has a **unique address**, like the houses on a street.
## Two buses
- The **address bus** carries the address of the location that the processor wants to use.
- The **data bus** carries the data between the processor and that location.
Think of posting a parcel. The address bus says **which** house. The data bus carries the **parcel**.
:::sort Match the job to the part
Try it without looking back.
Compares two numbers = ALU
Holds a value that is being used right now = Registers
Makes sure that steps happen in order = Control unit
Works out 7 + 5 = ALU
Carries the number of a memory location = Address bus
Carries the value stored in memory = Data bus
:::
## Read a value from memory
:::sort Put the steps in order
[order]
The processor wants the value stored at address 0100.
The processor puts 0100 on the address bus
Memory finds the location with that address
The value travels to the processor on the data bus
The value is held in a register, ready to use
:::
:::exam
The processor needs to read a value from memory. Describe how the two buses are used. (2 marks)
===
The address bus carries the address of the memory location to be read (1). The data bus carries the value from that location to the processor (1).
:::
:::quiz
?? Which part carries out calculations?
+ Arithmetic and logic unit
- Control unit
- Registers
- Data bus
! It also makes logical decisions, such as comparing two values.
?? What makes each memory location different from the others?
+ Its unique address
- Its colour depth
- The type of data in it
- Its size in bytes
! The processor uses the address to find the right location.
?? Which bus carries a value from memory to the processor?
+ Data bus
- Address bus
- Control unit
- Register bus
! The address bus only says where. The data bus carries the contents.
?? What are registers?
+ Small, fast storage inside the processor
- Large storage for files and photos
- Wires that join the processor to memory
- Programs that translate code
! They hold the data that is being worked on.
:::

# Interpreters and compilers | translators | Turn high-level code into machine code
You write ~print("Hello")~, but the processor cannot understand it. Processors only understand **machine code**, which is binary. Python is a **high-level language**: it uses words close to English, so that people can read it. A program written in one has to be **translated** first.
## Watch two translators
There are two kinds of translator. Press each button until it reaches the end, and compare what happens at line 3.
:::w translate
:::
## Say what you saw
- An **interpreter** translates and runs one line at a time.
- A **compiler** translates the whole program in one go, before it runs.
:::sort Interpreter or compiler?
Which one is it?
Stops at the first error it meets = Interpreter
Gives a list of errors after translating = Compiler
Needed every time the program runs = Interpreter
Makes a machine code file that runs by itself = Compiler
The program runs faster, as it is already translated = Compiler
:::
## Choose the right one
- An **interpreter** is handy while you are writing a program, because you find and fix errors as you go.
- A **compiler** suits a finished program. It runs quickly, and users get machine code rather than your **source code**, which is the program as you typed it.
:::exam
A company has finished a game and wants to sell it. Explain why they should use a compiler. (2 marks)
===
Any one of these, with a reason: the compiled game runs faster (1), because it does not have to be translated each time it is played (1). Or: customers do not need a translator (1), because they are given machine code that runs on its own (1).
:::
:::quiz
?? What does an interpreter do?
+ Translates and runs one line at a time
- Translates the whole program before it runs
- Checks spelling in the comments
- Stores the program in registers
! It translates a line, runs it, then moves on to the next.
?? Why does a compiled program usually run faster?
+ It has already been translated
- It contains fewer lines
- It uses more memory
- It has no loops
! An interpreter has to translate each time the program runs.
?? What is machine code?
+ Binary instructions the processor can run
- Python code with no errors
- A list of steps in English
- A type of flowchart
! Translators turn high-level code into machine code.
?? Which is an advantage of an interpreter for a beginner?
+ Errors are reported as they are reached
- The program runs at top speed
- The source code stays hidden
- It is only needed once
! It stops at the problem line, which makes it easier to fix.
:::

@Environmental impact
# Saving energy | environment | Small settings that cut the power a computer uses
Computers use electricity whenever they are on. A school with hundreds of them can save a lot of energy by changing three things.
## Try the settings
:::w power
:::
**Try it:** first lower only the brightness. Then change only what happens when a computer is not being used. Which saves more here?
## Learn the three settings
| Setting | How it saves energy |
| Monitor settings | Lower the brightness, or turn the screen off after a few minutes. |
| Power-down settings | Shut the computer down after it has not been used for a set time. |
| Standby mode | Put it in a low-power state when it is idle, which means switched on but not being used. It wakes quickly, but still uses a little power. |
:::mistake
Standby is not the same as off. A computer on standby still uses some electricity.
:::
## Write a good answer
Say what you would change **and** how it saves energy. "Turn it down" is not enough. "Lower the monitor brightness so that the screen uses less power" is better.
:::sort Strong or weak answer?
A question asks how an office could use less energy.
Set each computer to go into standby when idle, so it uses less power = Strong
Use less electricity = Weak
Set monitors to turn off after 5 minutes, so the screen is not using power when nobody is there = Strong
Be more careful = Weak
:::
:::exam
A library has 40 computers that are left on all day. Describe two ways the library could reduce their energy use. (2 marks)
===
Any two: set the monitors to switch off after a few minutes without use (1), lower the brightness of the monitors (1), set the computers to go into standby when idle (1), set them to shut down automatically at closing time (1).
:::
:::quiz
?? What does standby mode do?
+ Puts the computer into a low-power state
- Turns the computer off completely
- Makes the monitor brighter
- Deletes files that are not needed
! It uses far less energy, but not zero.
?? How does lowering monitor brightness help?
+ The screen uses less electricity
- The processor runs faster
- The files become smaller
- The computer starts up more quickly
! A brighter screen needs more power.
?? Which setting suits a classroom computer left on overnight?
+ Shut down after a period without use
- Raise the brightness at night
- Turn off the firewall
- Lower the screen resolution
! Power-down settings catch computers that people forget to turn off.
?? Which uses the least energy?
+ Fully shut down
- Standby mode
- Idle with a dim screen
- Idle with a bright screen
! A computer that is off uses little or no power.
:::

@Security precautions
# Firewalls | firewalls | Control what gets in and out of a network
Think of a security guard at the door of a building. The guard has a list of rules about who can go in and out. A **firewall** does that job for a computer or a **network**, which is a group of computers joined together. The data going in and out is called **traffic**.
## Be the firewall
:::w firewall
:::
## What it does
- It **monitors** traffic coming in and going out.
- It **blocks** connections that are not authorised, such as a **hacker**, someone trying to get in without permission.
- It follows a set of **rules** to decide.
- It can be a program on one computer, or a device that protects a whole network.
## What it does not do
A firewall controls **traffic**. It is not the same as these:
:::sort Is it a job for a firewall?
Would a firewall do this?
Block an unknown computer that tries to connect = Firewall
Scramble a message before it is sent = Not a firewall
Stop a hidden program from sending data out = Firewall
Look through saved files for viruses = Not a firewall
:::
:::mistake
A firewall is not the same as anti-virus software. Anti-virus software looks for harmful **files**. Scrambling messages is **encryption**, which is the next lesson.
:::
:::quiz
?? What is the job of a firewall?
+ To check and control data entering and leaving a network
- To scramble messages so they cannot be read
- To make copies of important files
- To make the internet connection faster
! It uses rules to decide what to let through.
?? In which direction does a firewall check traffic?
+ Both in and out
- Only coming in
- Only going out
- Neither, it checks files
! Outgoing checks can stop a hidden program from sending data away.
?? How does a firewall decide what to block?
+ It follows a set of rules
- It checks how large each file is
- It asks the sender for a password
- It lets in anything that is encrypted
! Traffic that does not meet the rules is stopped.
?? Which threat is a firewall best at stopping?
+ An unauthorised connection from the internet
- Someone reading over your shoulder
- A lost USB drive
- A power cut
! It guards the connection between your computer and the network.
:::

# Encryption | encryption | Scramble data so that only the right person can read it
Messages pass through many computers on their way to a friend. Someone could **intercept** them, which means getting hold of them on the way. **Encryption** protects them.
## Scramble something
:::w encrypt
:::
**Try it:** change the key by one. The whole scrambled message changes. You need the right key to turn it back.
## Learn the words
- **Encryption** changes data into a coded form.
- The original message is called **plaintext**.
- The scrambled message is called **ciphertext**.
- The **key** turns one into the other.
## What it does and does not do
Encryption does **not** stop data from being intercepted. It means that anyone who intercepts it **cannot understand it**.
:::sort True or false?
Check that you have the idea.
An encrypted message can still be intercepted = True
Encryption stops hackers from connecting to a network = False
Someone with the key can read the message = True
Encryption makes a file smaller = False
:::
## Where you use it
- Online shopping and banking. Look for ~https~ at the start of the address.
- Messaging apps
- Sending emails that contain private information
:::exam
A hospital emails patient records to a doctor. Explain why the records should be encrypted. (2 marks)
===
The emails could be intercepted while they are being sent (1). If they are encrypted, anyone without the key cannot read the patients' private information (1).
:::
:::quiz
?? What does encryption do?
+ Scrambles data so it cannot be understood without a key
- Stops data from being intercepted
- Makes files smaller so they send faster
- Checks traffic entering a network
! The data can still be taken, but it makes no sense to the thief.
?? What is needed to read an encrypted message?
+ The key
- A firewall
- A compiler
- A faster processor
! The key turns ciphertext back into plaintext.
?? What does https in a web address tell you?
+ Data sent to the site is encrypted
- The site is run by a school
- The site has no viruses
- The site loads faster
! It protects details such as passwords and card numbers as they are sent.
?? A hacker intercepts an encrypted card number. What do they see?
+ Scrambled data they cannot use
- The full card number
- Nothing, as it cannot be intercepted
- A copy of the key
! Without the key, the data is meaningless.
:::
`;
