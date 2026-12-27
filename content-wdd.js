const WDD = String.raw`
@Analysis
# Who is the website for? | requirements | End-user and functional requirements
In this topic you will plan, build and test one website from start to finish. It is for a made-up campsite called **Otter Bay**. Every good website starts with the same question: who will use it?
## Meet the end users
The **end users** are the people who will visit the website. Different visitors want different things.
Think about Otter Bay. A family might ask "Are there showers?" A dog owner might ask "Can I bring my dog?"
## Write end-user requirements
An **end-user requirement** says what a visitor wants to be able to do. A handy pattern is: **who** wants **what**.
- Families want to see what the pods look like.
- Paddlers want to check the weather before they travel.
Notice that these say nothing about pages, links or files. They are only about people.
## Turn them into functional requirements
A **functional requirement** says what the website must have or do. A handy pattern is: **the site must**...
| End-user requirement | Functional requirement |
| Families want to see what the pods look like. | The site must show a photo of a pod. |
| Paddlers want to check the weather. | The site must link to a weather website. |
| Campers want to know what the dinner bell sounds like. | The site must have a sound that visitors can play and pause. |
| New visitors want to find their way around. | Every page must link back to the home page. |
:::sort End-user or functional?
Is it about what a **person wants**, or what the **site must have**?
Parents want to find out if there is a play park = End-user
The home page must link to every other page = Functional
Campers would like to see the view from the site = End-user
Each activity page must include a video = Functional
Visitors want to know how to get there = End-user
There must be a numbered list of directions = Functional
:::
## Match the pairs
Each end-user requirement needs at least one functional requirement to make it happen.
:::sort Which feature would help?
Choose the feature that meets each visitor's need.
I want to hear the birds I might meet = Audio file
I want to see the campsite from above = Photo
I want to look up train times on another site = External link
I want to follow directions in the right order = Numbered list
I want to see how the tents looked last summer = Photo
:::
:::mistake
"The site must be good" is not a useful requirement. Nobody could test it. "The home page must show a photo of the loch" can be checked with a yes or a no.
:::
## Try an exam-style question
Cover the answer and write yours first.
:::exam
A swimming club wants a website. Parents want to know when lessons are on, and swimmers want to watch how each stroke is done. State one functional requirement for each group of users. (2 marks)
===
Parents: the site must have a page, table or list that shows lesson times (1). Swimmers: the site must include a video of each stroke (1).
:::
:::key
- End-user requirements describe what visitors want to do.
- Functional requirements describe what the site must have or do.
- You will use this list again at the end, to evaluate the site.
:::
:::quiz
?? Which of these is an end-user requirement?
+ Visitors want to find the opening times quickly
- The site must have at least four separate pages
- The logo must be saved as a PNG file
- Each page must have a heading at the top
! It describes what a visitor wants, not how the site will do it.
?? What do functional requirements describe?
+ What the site must have or do
- How old the visitors are
- How much the site costs to run
- Who wrote the code for the site
! They turn the wishes of users into features.
?? "The site must include a link to a map website." What kind of requirement is this?
+ Functional
- End-user
- Neither of them
- Both of them
! It is something that the site has to contain.
?? Why is it useful to know who the users are?
+ The content can match what they want
- The code will always be much shorter
- The site will then need no testing
- The images will load more quickly
! A site for tourists needs different content from a site for staff.
?? Campers want to see the view. Which functional requirement matches best?
+ The home page must show a photo of the loch
- The site must use an external stylesheet
- The home page must have a title
- Campers would like to relax
! A photo lets them see the view. The last answer is still about people.
:::

@Design
# Website structure | structure | Show how the pages link together
Before you build, draw a map of the site. Then you know which pages to make and which links each one needs.
## Boxes and arrows
A **navigation structure** diagram shows every page as a box and every link as an arrow. The **home page** goes at the top, because that is where most visitors start.
:::fig site
A forest park website with a home page and three more pages
:::
Put your finger on Home in the diagram. How many pages can you reach in one tap? There are three: Trails, Bike hire and Contact.
## One head or two?
- An arrow with **two heads** means that each page links to the other. You can go there and back.
- An arrow with **one head** means that the link only goes one way.
:::sort One-way or two-way?
Which arrow would you draw?
Home links to Menu, and Menu links to Home = Two-way
Home links to a news website that does not link back = One-way
Gallery and Shop link to each other = Two-way
Contact links to a map website = One-way
:::
## Internal and external links
Links between pages on your own site are **internal**. A link to somebody else's website is **external**. It is nearly always one-way, because the other site does not link back to you.
:::sort Internal or external?
You are building the Otter Bay website. Sort the links.
Home to Activities = Internal
Activities to a weather website = External
Activities back to Home = Internal
Directions to a train times website = External
:::
## Draw one together
Start small. The Otter Bay site has two pages and one external link.
:::nav
**Otter Bay.** The Home page links to Activities. Activities links back to Home. Home also has a link to an external weather site.
pages: Home, Activities, Weather (external)
links: Home>Activities, Activities>Home, Home>Weather (external)
:::
## Now a bigger one
Read it one sentence at a time. Add the links from each sentence before you read the next.
:::nav
**A café.** The Home page links to Menu, Events and Find us. Menu, Events and Find us each link back to Home. Events also has a link to an external ticket site.
pages: Home, Menu, Events, Find us, Tickets (external)
links: Home>Menu, Menu>Home, Home>Events, Events>Home, Home>Find us, Find us>Home, Events>Tickets (external)
:::
## Challenge
This time, two of the lower pages link to each other as well.
:::nav
**A music school.** Home and Lessons link to each other. Home and Teachers link to each other. Lessons and Teachers also link to each other. Teachers has a link to an external video site.
pages: Home, Lessons, Teachers, Videos (external)
links: Home>Lessons, Lessons>Home, Home>Teachers, Teachers>Home, Lessons>Teachers, Teachers>Lessons, Teachers>Videos (external)
:::
:::exam
A website has a Home page that links to a Gallery page and a Shop page. Both link back to Home. The Shop page also links to an external payment site. Describe how to draw its navigation structure. (3 marks)
===
Home at the top with Gallery and Shop below it (1). Two-way arrows between Home and Gallery, and between Home and Shop (1). A one-way arrow from Shop to the external payment site (1).
:::
:::quiz
?? What goes at the top of a navigation structure?
+ The home page
- The page with the most text
- The external links
- The newest page
! Visitors usually start there, and the other pages branch from it.
?? What does a two-headed arrow mean?
+ Each page has a link to the other
- The page has two links on it
- The link goes to another website
- The link has to be clicked twice
! A visitor can go there and come back.
?? What is an external link?
+ A link to a page on a different website
- A link at the very bottom of a web page
- A link from any page to the home page
- A link that no longer works
! Internal links stay within the same site.
?? Page A links to page B, but B does not link to A. How is it drawn?
+ A one-way arrow from A to B
- A two-way arrow between them
- A one-way arrow from B to A
- With no arrow
! The arrow points in the direction that the link takes you.
:::

# Wireframes and prototypes | wireframes | Plan each page before you code
The navigation structure shows how pages join up. Now plan what goes **on** each page.
## What a wireframe is
A **wireframe** is a labelled sketch of one web page. It is made of simple boxes, and it shows where everything goes.
:::fig pagewire
A wireframe with enough detail to build from
:::
## Read it from top to bottom
Look at the wireframe above. What comes first? What is under the links? Which item is last?
## Add the labels
Boxes alone are not enough. A good wireframe also has:
- the **file name and format** (the kind of file) of each image, video and audio file, such as ~loch.jpg~
- the **navigation links**, and where each one goes
- notes about **colours**, **fonts** and **sizes**. Sizes are in **pixels**, the tiny dots that make up a screen
:::sort Useful label or not?
Would this label help the person who writes the code?
Photo: loch.jpg, 300 pixels wide = Useful
Something nice here = Not useful
Heading: Arial, dark green, centred = Useful
Some words = Not useful
Audio: tune.mp3, with controls = Useful
:::
## Sketch your own
Get a sheet of paper and draw a wireframe for the Otter Bay home page. Put these in order from the top:
1. Logo (~logo.png~, 80 pixels wide)
2. Heading: Otter Bay Campsite
3. Links: Home and Activities
4. Where to stay: a paragraph, a photo (~loch.jpg~) and a bulleted list
5. What to do: a paragraph with a link to the weather
6. Dinner bell: an audio player (~tune.mp3~)
Keep your sketch. You will build this exact page in the lessons that follow.
Practise with another page first, or check that you have the idea:
:::w build-page
:::
## Keep pages consistent
Keep the logo, links, fonts and colours in the **same place and style** on every page. This is **consistency**. Visitors learn how the site works once, and every page feels like part of one site.
:::sort Consistent or not?
Is this good, consistent design?
Links are across the top of every page = Consistent
One page has green links and the next has red = Not consistent
Every heading uses the same font = Consistent
The logo moves to a new corner on each page = Not consistent
:::
## Test it before you build it
A **low-fidelity prototype** is a simple version made from the wireframes, often on paper. A user "taps" a link, and you swap to the sheet for that page.
It lets you test the design with real people **before** writing any code, when changes are quick and cheap.
Try it with a friend. Ask them to find the weather link on your sketch. If they get stuck, change the sketch.
:::exam
A designer shows users a paper prototype of a website. Explain one benefit of doing this before the code is written. (2 marks)
===
Users can point out problems with the layout or navigation early (1), so they can be fixed quickly and cheaply, with no code to rewrite (1).
:::
:::quiz
?? What does a wireframe show?
+ The position of items on a page
- The HTML code for a page
- The order that pages are visited
- The number of visitors
! It is a plan of the layout.
?? Why should every page have its links in the same place?
+ Visitors know where to find them
- The files take up less space
- The images load in order
- Search engines require it
! This is consistency, and it makes a site easier to use.
?? What is a low-fidelity prototype?
+ A simple version of the design, often on paper
- The finished website with all of its pages
- A list of the file formats used by the site
- A version of the site with poor sound
! It is used to try out the design with people.
?? Why test a prototype before coding?
+ Changes are quicker and cheaper to make
- It finds spelling errors in the HTML code
- It makes the image files smaller
- It removes the need for wireframes
! Redrawing a sheet of paper is easier than rewriting pages.
?? Which label is most useful beside an image box?
+ ~pod.jpg~, 300 pixels wide
- A lovely picture goes here
- Image number one of several
- Ask someone for a picture
! The coder needs to know the file and its size.
:::

# Copyright | copyright | Whose picture is it?
Otter Bay needs photos, sounds and text. You cannot just take them from another website, and this lesson explains why.
## What the law protects
The **Copyright, Designs and Patents Act 1988** protects people who create things. On websites, that covers four kinds of work: **text**, **graphics**, **video** and **audio**.
:::sort What kind of work is it?
Every one of these is protected. Match each to its type.
A photo of a kayak = Graphics
The words of a camping guide = Text
A song played on a guitar = Audio
A film of a sunset with waves = Video
A drawing of an otter = Graphics
:::
## Who owns it?
The creator owns the work as soon as it is made. They do not have to fill in a form or add a © symbol. If you take a photo today, you own it today.
:::mistake
Finding a photo with a search engine does not make it free to use. Someone took that photo, and it belongs to them.
:::
## What you are allowed to do
- Make your own photos, music, video and text.
- Get **permission** from the owner, and pay a fee if they ask for one.
- Use work with a **licence**, which is a set of rules from the owner that says how you can use it. You may have to pay, or name the creator.
:::sort OK or not OK?
A pupil is making the Otter Bay website. Is each action allowed?
Using a photo they took themselves = OK
Copying a paragraph from another campsite's website = Not OK
Using a song after buying a licence for websites = OK
Adding a film clip they recorded from TV = Not OK
Using a photo after the owner said yes = OK
Cropping someone's photo so that nobody notices = Not OK
:::
## Fix the problem
For each risky plan, choose the best way to make it legal.
:::sort What should they do?
Pick the fix that suits each case.
I want my friend's photo of the loch on the site = Ask the owner
I want a hit song on the home page = Buy a licence
I want a description, but the one I found belongs to a rival campsite = Write my own
I want a drawing that my cousin made = Ask the owner
:::
## Try an exam-style question
:::exam
A web developer wants to use a video from another website. State what they must do to comply with the Copyright, Designs and Patents Act. (1 mark)
===
Get permission from the copyright owner, or buy a licence to use it (1).
:::
:::quiz
?? What does the Copyright, Designs and Patents Act protect?
+ The work of people who create things
- Personal data stored in a database
- Computers from viruses and hackers
- Children from harmful websites
! Personal data is covered by UK GDPR.
?? You want to use someone's photo on your site. What should you do?
+ Ask the owner for permission
- Make the photo smaller first
- Save it in a different format
- Use it if it has no name on it
! Changing the file does not change who owns it.
?? Which of these can be protected by copyright?
+ Text, graphics, video and audio
- Only music and feature films
- Only things that have been sold
- Only work with a © symbol
! The symbol is not needed. Protection is automatic.
?? Who owns the copyright of a photo that you take?
+ You do
- The company that made the camera
- The website you put it on
- Nobody, until it is sold
! The creator owns the work.
:::

# File formats for media | file-formats | Choose the right format for images and sound
The ending of a file name, such as ~.jpg~ or ~.mp3~, tells you its **format**. Each format is good at different jobs.
## What compression does
Many formats use **compression**, which makes a file smaller so that it loads faster. Some compression throws away a little detail to save space.
You will also see **8-bit** and **24-bit**. A bit is a single 0 or 1. The more bits there are for each dot in a picture, the more colours it can have.
## JPEG for photos
A **JPEG** can show about 16.7 million colours (24-bit). Its compression loses a little quality, but in a photo you will hardly notice. It cannot have see-through areas.
## PNG for logos
A **PNG** also has about 16.7 million colours, but its compression loses no quality. It can have **transparent** areas, so a logo can sit on any background with no white box around it.
## GIF for small animations
A **GIF** can only show up to 256 colours (8-bit), but it can be **animated**. It can have transparent areas too.
| | JPEG | PNG | GIF |
| Compression | Yes, and loses some quality | Yes, with no loss of quality | Yes |
| Colours | 24-bit, about 16.7 million | 24-bit, about 16.7 million | 8-bit, up to 256 |
| Transparent areas? | No | Yes | Yes |
| Animation? | No | No | Yes |
| Best for | Photos | Logos, and images with a clear background | Short, simple animations |
:::sort Pick the image format
Look for the clue in each one: a photo, a clear background, or movement.
A holiday photo = JPEG
A logo with a see-through background = PNG
A small waving hand that moves = GIF
A detailed photo of a loch = JPEG
A full-colour cartoon cut-out to go on any background = PNG
A tiny campfire that flickers = GIF
:::
:::key Three clues
- It is a photo: **JPEG**
- It is see-through, with lots of colours: **PNG**
- It moves: **GIF**
:::
## WAV and MP3 for sound
| | WAV | MP3 |
| Compression | Usually not compressed | Compressed, and loses some quality |
| File size | Large | Much smaller |
| Quality | Very high | Good, and most people cannot tell |
| Best for | Recording and editing | Websites and streaming |
:::sort WAV or MP3?
Which format suits each job?
A song that plays on a web page = MP3
Recording a singer in a studio, ready to edit = WAV
A podcast to stream on a phone = MP3
Keeping a perfect copy of a sound, where size does not matter = WAV
:::
## Choose for Otter Bay
You will use these files in the build. Can you say **why** each one has that format?
| File | Why this format? |
| ~loch.jpg~ | It is a scene with many colours. JPEG keeps the file small. |
| ~logo.png~ | It is a logo that may need a clear background. |
| ~tune.mp3~ | It has to load quickly on a web page. |
:::exam
A band wants visitors to play a song on its website. Explain why MP3 is a better choice than WAV. (2 marks)
===
MP3 files are compressed, so the file is much smaller (1). This means that it loads faster for visitors, or uses less of their mobile data (1).
:::
:::quiz
?? Which image format can be animated?
+ GIF
- JPEG
- PNG
- All of them
! GIF files can hold several frames.
?? Why is JPEG a good choice for photos?
+ It has millions of colours and a small file
- It allows some areas to be transparent
- It never loses any quality when saved
- It can hold a short animation
! It uses compression that loses a little detail, which is hard to notice in a photo.
?? A logo has thousands of colours and must have no white box behind it. Which format is best?
+ PNG
- JPEG
- GIF
- Any of these
! PNG allows transparency with full colour. A GIF can be transparent, but it only has 256 colours.
?? What is the main difference between WAV and MP3?
+ MP3 is compressed, so its files are smaller
- MP3 has much higher quality than WAV
- WAV can only be used to store speech
- WAV files always play for less time
! WAV keeps all of the sound, which takes far more space.
:::

# File size and quality | file-size | Balance how it looks with how fast it loads
Better quality usually means a bigger file, and bigger files take longer to load. A web designer looks for the balance.
## Resolution
An image is made of tiny dots called **pixels**. **Resolution** is the number of pixels in it. More pixels show finer detail, but each one has to be stored.
In the tool below, move only the **Resolution** slider. Watch the picture and the number of bytes.
:::w quality
:::
## Colour depth
**Colour depth** is the number of bits stored for each pixel. More bits give more colours.
Put the resolution back to the top. Now lower the **colour depth** and look at the sky. Can you find the smallest size that still looks good to you?
The tool works out the size like this: multiply the width by the height to get the number of pixels, multiply by the bits for each pixel, then divide by 8 to get bytes. At the top settings that is 320 × 220 × 24 ÷ 8 = 211,200 bytes.
## Sampling rate
Sound has its own version of this. The **sampling rate** is the number of times the sound is measured each second. More samples give a more accurate copy.
Move the slider until the bars follow the line closely.
:::w sampling
:::
## What happens to the file?
Decide without looking back.
:::sort Bigger or smaller file?
What does each change do to the size of the file?
Increase the resolution of a photo = Bigger
Reduce the colour depth of a photo = Smaller
Increase the sampling rate of a sound = Bigger
Save a WAV file as an MP3 = Smaller
Halve the number of pixels = Smaller
:::
:::sort Which one is it?
Match each description to its key term.
The number of pixels in an image = Resolution
Bits stored for each pixel = Colour depth
Measurements of a sound each second = Sampling rate
Changing 24 bits to 8 bits for each pixel = Colour depth
Shrinking an image from 1200 pixels wide to 300 = Resolution
:::
:::key Why compress files?
- Pages load faster.
- They use less storage space.
- Visitors use less of their mobile data.
:::
## Try an exam-style question
:::exam
A photo on a website takes a long time to load. Describe two ways that its file size could be reduced. (2 marks)
===
Any two: reduce the resolution (1), reduce the colour depth (1), save it in a compressed format such as JPEG (1).
:::
:::quiz
?? What happens to an image if its resolution is increased?
+ More detail and a larger file
- More detail and a smaller file
- Less detail and a larger file
- Fewer colours and a smaller file
! More pixels means more to store.
?? What is colour depth?
+ The number of bits used for each pixel
- The number of pixels in the whole image
- How dark or light the image looks
- The number of images on a page
! 8 bits allows 256 colours, and 24 bits allows about 16.7 million.
?? What does a higher sampling rate do to a sound file?
+ Improves quality and makes the file larger
- Improves quality and makes the file smaller
- Makes the sound louder but not clearer
- Makes the sound play faster
! Each extra sample has to be stored.
?? Why are media files on websites compressed?
+ So that pages load faster
- So that they cannot be copied
- So that they have more colours
- So that they work with no internet
! Smaller files take less time to send.
:::

@Implementation: HTML
# Your first web page | first-page | Meet tags, then html, head and title
You are going to write a web page by hand. You need no experience. In this lesson you make the outside of the page. In the next one you fill it in.
In every box, type on the code, then press **Show page** to see it.
## What is a tag?
Web pages are written in **HTML**. HTML uses **tags** to tell the browser what each thing is.
A tag is a word or letter inside **angle brackets**: ~<~ and ~>~. On most keyboards they are on the keys for comma and full stop, with Shift held down.
This is a tag: ~<p>~. It means "a paragraph starts here".
:::web
<p>Hello, I am a paragraph.</p>
:::
**Try it:** change the words between the tags to your own, then press **Show page**. The tags do not appear on the page. Only the words do.
:::task web
!Mend the bracket
The first tag has lost its opening angle bracket. Put it back, so that the page no longer shows ~p>~.
===
p>I can write HTML.</p>
===
<p>I can write HTML.</p>
===
re:<\s*p\s*>\s*I can write => Type the missing < in front of the p, so that the tag is <p>.
re:<p(\s[^>]*)?>[\s\S]*</p\s*> => Keep the closing tag, </p>, at the end.
:::
## Opening and closing tags
Most tags come in pairs. The **opening tag** says "start" and the **closing tag** says "stop". The closing tag has a **forward slash**, ~/~, after the first bracket.
| Opening tag | Content | Closing tag |
| ~<p>~ | Hello | ~</p>~ |
:::task web
!Close the tag
This paragraph starts but never stops. Add the closing tag after the full stop.
===
<p>Camping is fun.
===
<p>Camping is fun.</p>
===
re:</\s*p\s*> => Add the closing tag, </p>. The slash goes straight after the <.
re:<p(\s[^>]*)?>\s*Camping\s+is\s+fun\.\s*</p\s*> => Keep the words between <p> and </p>.
:::
## The html tag wraps the whole page
This is the **html tag**. It goes around **everything**, so ~<html>~ is the first line of the page and ~</html>~ is the last. It says "all of this is a web page".
:::task web
!Start the page
Type the opening html tag on the first line. Type the closing html tag on the last line. Leave a gap between them.
The page will look empty. That is correct, because you have not put anything in it yet.
===

===
<html>

</html>
===
re:<html\s*> => Type the opening tag, <html>, on the first line.
re:</html\s*> => Type the closing tag, </html>, on the last line. Do not forget the slash.
re:<html(\s[^>]*)?>[\s\S]*</html\s*> => The opening tag should come before the closing tag.
:::
## The head holds information
Inside html there are two parts. The first is the **head**. It holds information **about** the page. Visitors do not see it on the page itself.
We push the inside lines over with four spaces or one press of Tab. This is **indentation**. The browser ignores it, but it helps people to see what is inside what.
:::task web
!Add the head
Between the html tags, add an opening head tag and a closing head tag.
===
<html>

</html>
===
<html>
<head>

</head>
</html>
===
re:<head\s*> => Add the opening tag, <head>, under <html>.
re:</head\s*> => Add the closing tag, </head>.
re:<html(\s[^>]*)?>[\s\S]*<head(\s[^>]*)?>[\s\S]*</html\s*> => The head should be inside the html tags.
:::
## The title names the browser tab
The **title** goes inside the head. It is the name on the browser tab at the top of the screen, and the name that is saved if someone bookmarks the page.
It does **not** appear on the page. That surprises many people.
:::code web
<head>
    <title>My first page</title>
</head>
:::
:::task web
!Give it a title
This is the start of your Otter Bay website. Inside the head, add a title that says ~Otter Bay~.
===
<html>
<head>

</head>
</html>
===
<html>
<head>
    <title>Otter Bay</title>
</head>
</html>
===
re:<title(\s[^>]*)?>[\s\S]*</title\s*> => Add a pair of title tags: <title> and </title>.
re:<title(\s[^>]*)?>\s*Otter\s+Bay\s*</title\s*> => The words between the title tags should be Otter Bay.
re:<head(\s[^>]*)?>[\s\S]*<title(\s[^>]*)?>[\s\S]*</head\s*> => Move the title so that it is between <head> and </head>.
:::
:::task web
!Extension
Start from a blank box. Write the html tags, the head tags and a title for a page about your favourite animal. Try to do it without looking back.
===

===
<html>
<head>
    <title>Red pandas</title>
</head>
</html>
===
re:^\s*(<!doctype[^>]*>\s*)?<html[^>]*>[\s\S]*</html\s*>\s*$ => Wrap everything in html tags: <html> first and </html> last.
re:<head(\s[^>]*)?>[\s\S]*</head\s*> => Add a pair of head tags inside html.
re:<title[^>]*>\s*\S[^<]*</title\s*> => Add a title with some words in it, and close it with </title>.
re:<head(\s[^>]*)?>[\s\S]*<title[\s\S]*</title\s*>[\s\S]*</head\s*> => The title should be between <head> and </head>.
:::
:::key What you can do now
- A tag goes inside angle brackets. Most tags have an opening and a closing tag.
- ~<html>~ wraps the whole page.
- ~<head>~ holds information, such as the ~<title>~.
:::
:::quiz
?? Where does the text in the title tag appear?
+ On the browser tab
- At the top of the page
- At the bottom of the page
- Nowhere at all
! For a heading on the page itself, use h1.
?? Which is a correct pair of tags?
+ ~<p>Hello</p>~
- ~<p>Hello<p>~
- ~</p>Hello<p>~
- ~<p>Hello<\p>~
! The closing tag has a forward slash after the first bracket.
?? Which tag wraps the whole page?
+ html
- body
- head
- h1
! The head and the body both go inside it.
?? What makes a closing tag different from an opening tag?
+ It has a forward slash
- It is in capital letters
- It has no angle brackets
- It has a space at the start
! For example, <p> opens and </p> closes.
:::

# The body and your first heading | first-body | Put words on the page that people can see
Your page has a head and a title, but it still looks empty. Now add the part that visitors see.
## The body holds what people see
The second part of the page is the **body**. Everything that visitors see goes in here: headings, text, pictures and links. It starts **after** the head has closed.
:::web
<html>
<head>
    <title>My first page</title>
</head>
<body>
    <p>You can see me.</p>
</body>
</html>
:::
**Try it:** add a second paragraph under the first one.
:::task web
!Add the body
Under the closing head tag, add an opening body tag and a closing body tag. Put a paragraph between them that says ~Coming soon~.
===
<html>
<head>
    <title>Otter Bay</title>
</head>

</html>
===
<html>
<head>
    <title>Otter Bay</title>
</head>
<body>
    <p>Coming soon</p>
</body>
</html>
===
re:</head\s*>\s*<body\s*> => Add <body> on the line after </head>.
re:<body(\s[^>]*)?>[\s\S]*</body\s*> => Add the closing tag, </body>, before </html>.
re:<p(\s[^>]*)?>\s*Coming\s+soon\s*</p\s*> => Add <p>Coming soon</p>.
re:<body(\s[^>]*)?>[\s\S]*<p(\s[^>]*)?>[\s\S]*</body\s*> => Put the paragraph between the body tags.
:::
## Your first heading
This is how you make a **main heading**. The tag is ~<h1>~: the letter h, then the number one. The h is short for heading.
:::web
<h1>This is an h1</h1>
<p>This is a paragraph.</p>
:::
See how much bigger it is? You will meet the smaller headings in the next lesson.
Tap each part to check that you know its name.
:::w parts-tag
:::
:::task web
!Now do it alone
Your page has an empty body. Add a main heading that says ~Otter Bay Campsite~.
===
<html>
<head>
    <title>Otter Bay</title>
</head>
<body>

</body>
</html>
===
<html>
<head>
    <title>Otter Bay</title>
</head>
<body>
    <h1>Otter Bay Campsite</h1>
</body>
</html>
===
re:<h1(\s[^>]*)?>[\s\S]*</h1\s*> => Add a pair of h1 tags. That is the letter h and the number 1.
re:<h1(\s[^>]*)?>\s*Otter\s+Bay\s+Campsite\s*</h1\s*> => The heading should say Otter Bay Campsite, and end with </h1>.
re:<body(\s[^>]*)?>[\s\S]*<h1(\s[^>]*)?>[\s\S]*</body\s*> => The heading should be inside the body.
:::
## Close tags in the right order
Tags sit inside each other like boxes inside boxes. This is called **nesting**. The last box that you opened is the first box that you close.
:::code web
<body>
    <h1>Right</h1>
</body>
:::
:::sort Build the page
[order code]
Put the lines in order to make a complete page.
<html>
<head>
    <title>Otters</title>
</head>
<body>
    <h1>All about otters</h1>
</body>
</html>
:::
:::task web
!Fix the bugs
There are **three** mistakes in this page. Read each line slowly. Is every tag closed? Is every closing tag in the right place?
===
<html>
<head>
    <title>Lost Dog<title>
</head>
<body>
    <h1>Have you seen Biscuit?</h1>
    <p>She is small and brown.
</html>
</body>
===
<html>
<head>
    <title>Lost Dog</title>
</head>
<body>
    <h1>Have you seen Biscuit?</h1>
    <p>She is small and brown.</p>
</body>
</html>
===
re:<title(\s[^>]*)?>\s*Lost\s+Dog\s*</title\s*> => Look at the end of the title line. A closing tag needs a slash.
re:<p(\s[^>]*)?>\s*She\s+is\s+small\s+and\s+brown\.\s*</p\s*> => The paragraph is never closed.
re:</body\s*>\s*</html\s*>\s*$ => Look at the last two lines. The body is inside html, so it should close first.
:::
:::task web
!Extension
Make a whole page from a blank box, about anything you like. It needs all of these: html, head, a title, body, one h1 and **at least two** paragraphs.
Try to do it without looking back.
===

===
<html>
<head>
    <title>Ravens</title>
</head>
<body>
    <h1>Why ravens are clever</h1>
    <p>They can solve puzzles.</p>
    <p>They remember faces.</p>
</body>
</html>
===
re:<html(\s[^>]*)?>[\s\S]*</html\s*> => Wrap the whole page in html tags.
re:<head(\s[^>]*)?>[\s\S]*<title(\s[^>]*)?>[\s\S]*</head\s*> => Add a head with a title inside it.
re:<title[^>]*>\s*\S[^<]*</title\s*> => Put some words in the title.
re:</head\s*>\s*<body[^>]*>[\s\S]*</body\s*> => Add a body after the head, and close it.
re:<h1[^>]*>\s*\S[^<]*</h1\s*> => Add one h1 heading with some words in it.
re:<p>\s*\S[^<]*</p\s*>[\s\S]*<p>\s*\S[^<]*</p\s*> => Add at least two paragraphs, and close each one.
:::
:::key What you can do now
- ~<body>~ holds everything that visitors see.
- ~<h1>~ is the main heading.
:::
:::quiz
?? Which tag holds the content that visitors see?
+ body
- head
- title
- p
! The head holds information about the page.
?? What does HTML do?
+ Describes the content and structure of a page
- Searches a database for matching records
- Translates a program into binary
- Encrypts the data sent to a website
! The styling is done by CSS.
?? Which tag makes the main heading on the page?
+ ~<h1>~
- ~<head>~
- ~<title>~
- ~<p>~
! The head is for information about the page. h1 is a heading that people see.
?? You open html, then body, then h1. Which do you close first?
+ h1
- body
- html
- The order does not matter
! The last tag that you opened is the first that you close.
:::

# Headings and paragraphs | text | Give the text on a page some structure
Your page has one heading. Now fill it with words that are easy to read.
**Warm up:** change the words in this heading to your name, then press **Show page**.
:::web
<h1>My name</h1>
:::
## A paragraph at a time
A **paragraph** of text goes inside ~<p>~ and ~</p>~. Each new paragraph needs its own pair of tags.
:::web
<p>The loch is calm in the morning.</p>
<p>By noon, the wind picks up.</p>
:::
**Try it:** add a third paragraph about the evening.
:::task web
!Two paragraphs
Write two paragraphs. The first says ~Pitch your tent.~ and the second says ~Light the stove.~
===

===
<p>Pitch your tent.</p>
<p>Light the stove.</p>
===
re:<p(\s[^>]*)?>\s*Pitch\s+your\s+tent\.\s*</p\s*> => Add <p>Pitch your tent.</p>
re:<p(\s[^>]*)?>\s*Light\s+the\s+stove\.\s*</p\s*> => Add a second pair of p tags around Light the stove.
:::
## Pressing Enter does nothing
Here is a surprise. The browser ignores new lines and extra spaces in your code. It only starts a new line when a **tag** tells it to.
:::web
<p>One
two

three        four</p>
:::
All four words are on one line. To split them up, use more tags.
:::task web
!Split it up
This looks like three lines in the code, but the page shows one. Give each line its own pair of p tags.
===
<p>
Bring a coat.
Bring a torch.
Bring a friend.
</p>
===
<p>Bring a coat.</p>
<p>Bring a torch.</p>
<p>Bring a friend.</p>
===
re:<p(\s[^>]*)?>\s*Bring\s+a\s+coat\.\s*</p\s*> => Put only Bring a coat. between the first pair of p tags.
re:<p(\s[^>]*)?>\s*Bring\s+a\s+torch\.\s*</p\s*> => Give Bring a torch. its own pair of p tags.
re:<p(\s[^>]*)?>\s*Bring\s+a\s+friend\.\s*</p\s*> => Give Bring a friend. its own pair of p tags.
:::
## Six sizes of heading
You have used ~<h1>~. There are six levels, from ~<h1>~, the biggest and most important, down to ~<h6>~, the smallest.
:::web
<h1>Heading 1</h1>
<h2>Heading 2</h2>
<h3>Heading 3</h3>
<h4>Heading 4</h4>
<h5>Heading 5</h5>
<h6>Heading 6</h6>
:::
A bigger number means a **smaller** heading. Use h1 once for the name of the page, h2 for each section, and h3 for parts of a section.
:::task web
!Pick the level
Make the first line the main heading. Make the second line a level 2 heading. The numbers in the opening and closing tags must match.
===
<p>Wild Swimming</p>
<p>Stay safe</p>
<p>Never swim alone.</p>
===
<h1>Wild Swimming</h1>
<h2>Stay safe</h2>
<p>Never swim alone.</p>
===
re:<h1(\s[^>]*)?>\s*Wild\s+Swimming\s*</h1\s*> => Change the tags around Wild Swimming to h1. Change both of them.
re:<h2(\s[^>]*)?>\s*Stay\s+safe\s*</h2\s*> => Change the tags around Stay safe to h2. Change both of them.
re:<p(\s[^>]*)?>\s*Never\s+swim\s+alone\.\s*</p\s*> => Leave the last line as a paragraph.
:::
## Fix the bug
:::task web
!Why is it all huge?
Press **Show page** and look at the text. The writer wanted a heading and then ordinary text. Find the **two** mistakes.
===
<h1>Kayak hire<h1>
<p>Boats are ready from 10 am.</p>
<h2>Prices</h3>
<p>10 pounds for an hour.</p>
===
<h1>Kayak hire</h1>
<p>Boats are ready from 10 am.</p>
<h2>Prices</h2>
<p>10 pounds for an hour.</p>
===
re:<h1(\s[^>]*)?>\s*Kayak\s+hire\s*</h1\s*> => The first heading is never closed. Look for a missing slash.
re:<h2(\s[^>]*)?>\s*Prices\s*</h2\s*> => The tags around Prices do not match each other. Make them both h2.
:::
## Add it to your website
Here is the Otter Bay page from the last lesson. Time to fill it in.
:::task web
!Your website grows
Under the main heading, add these in order:
A paragraph: ~Wake up beside the loch.~
A level 2 heading: ~Where to stay~, then a paragraph: ~Bring a tent or book a wooden pod.~
A level 2 heading: ~What to do~, then a paragraph: ~Swim, paddle and explore.~
===
<html>
<head>
    <title>Otter Bay</title>
</head>
<body>
    <h1>Otter Bay Campsite</h1>
</body>
</html>
===
<html>
<head>
    <title>Otter Bay</title>
</head>
<body>
    <h1>Otter Bay Campsite</h1>
    <p>Wake up beside the loch.</p>
    <h2>Where to stay</h2>
    <p>Bring a tent or book a wooden pod.</p>
    <h2>What to do</h2>
    <p>Swim, paddle and explore.</p>
</body>
</html>
===
re:<p(\s[^>]*)?>\s*Wake\s+up\s+beside\s+the\s+loch\.\s*</p\s*> => Add the first paragraph: Wake up beside the loch.
re:<h2(\s[^>]*)?>\s*Where\s+to\s+stay\s*</h2\s*> => Add an h2 that says Where to stay.
re:<p(\s[^>]*)?>\s*Bring\s+a\s+tent\s+or\s+book\s+a\s+wooden\s+pod\.\s*</p\s*> => Add the paragraph about tents and pods.
re:<h2(\s[^>]*)?>\s*What\s+to\s+do\s*</h2\s*> => Add an h2 that says What to do.
re:<p(\s[^>]*)?>\s*Swim,\s+paddle\s+and\s+explore\.\s*</p\s*> => Add the paragraph: Swim, paddle and explore.
re:</h1\s*>\s*<p[\s\S]*Where to stay[\s\S]*wooden pod[\s\S]*What to do[\s\S]*Swim, => Everything is there, but it is not in the right order.
re:<body(\s[^>]*)?>[\s\S]*<h2(\s[^>]*)?>[\s\S]*</body\s*> => Keep all of it inside the body.
:::
:::task web
!Extension
Write a page about a hobby, using three levels of heading. It needs one h1, **two** h2 headings and an h3 **after** the first h2. Put at least one paragraph under it.
===
<html>
<head>
    <title>My hobby</title>
</head>
<body>

</body>
</html>
===
<html>
<head>
    <title>My hobby</title>
</head>
<body>
    <h1>Skateboarding</h1>
    <h2>Getting started</h2>
    <h3>Safety gear</h3>
    <p>Wear a helmet.</p>
    <h2>First tricks</h2>
    <p>Learn to push and stop.</p>
</body>
</html>
===
re:<h1[^>]*>\s*\S[^<]*</h1\s*> => Start with one h1.
re:<h2[^>]*>\s*\S[^<]*</h2\s*>[\s\S]*<h2[^>]*>\s*\S[^<]*</h2\s*> => Add two h2 headings.
re:</h2\s*>[\s\S]*<h3[^>]*>\s*\S[^<]*</h3\s*> => Add an h3 after the first h2.
re:</h3\s*>[\s\S]*<p[^>]*>\s*\S[^<]*</p\s*> => Add a paragraph under the h3.
:::
:::quiz
?? Which heading is the largest by default?
+ h1
- h6
- h2
- They are all the same
! h1 is the most important heading.
?? Which tag is for a paragraph?
+ ~<p>~
- ~<para>~
- ~<h1>~
- ~<text>~
! p is short for paragraph.
?? You press Enter five times between words in a paragraph. What does the browser show?
+ One space
- Five blank lines
- Five spaces
- An error
! Browsers treat any amount of white space as a single space.
?? A page is called "Pets". It has a section called "Cats". Which tags suit them?
+ h1 for Pets, h2 for Cats
- h2 for Pets, h1 for Cats
- h6 for Pets, h1 for Cats
- p for Pets, p for Cats
! The name of the page is the main heading, and sections come one level below.
?? What is wrong with ~<h2>Prices</h3>~?
+ The numbers do not match
- The slash is missing
- There is no h2 tag in HTML
- The text is too short
! Open with h2, so close with h2.
:::

# Grouping with div | divs | Put parts of a page into invisible boxes
Your page is getting longer. A div keeps the parts that belong together in one box.
## A div is an invisible box
~<div>~ is short for **division**. It goes around a group of other tags. On its own, it changes almost nothing that you can see.
:::web
<div>
    <h2>Pods</h2>
    <p>Small, wooden and warm.</p>
</div>
:::
**Try it:** take away the two div tags and press **Show page**. It looks the same. So why bother?
## Why we use them
Once things are in a box, you can **style the whole box at once**. In this example each box has a colour, so that you can see it.
The new part is ~style="background-color: lightblue"~. It goes inside the opening tag and says how that one box should look. You do not have to write it yet. For now, leave it as it is.
:::web
<div style="background-color: lightblue">
    <h2>Pods</h2>
    <p>Small, wooden and warm.</p>
</div>
<div style="background-color: lightyellow">
    <h2>Tents</h2>
    <p>Bring your own.</p>
</div>
:::
**Try it:** move the Tents paragraph into the blue box.
:::task web
!Wrap it
Put a div around **both** lines. The opening tag goes above them and the closing tag goes below.
===
<h2>Opening times</h2>
<p>Open every day</p>
===
<div>
    <h2>Opening times</h2>
    <p>Open every day</p>
</div>
===
re:<div[^>]*>[\s\S]*<h2 => Put <div> on a line above the heading.
re:</p\s*>\s*</div\s*> => Put </div> on a line below the paragraph.
div > h2 => The heading should be inside the div.
div > p => The paragraph should be inside the div.
:::
## One box for each part
A page often has several divs, one after another. Close each box before you open the next.
:::task web
!Two boxes
Make **two** divs. The first holds the heading and paragraph about swimming. The second holds the heading and paragraph about walking.
===
<h2>Swimming</h2>
<p>The water is cold.</p>
<h2>Walking</h2>
<p>The hills are steep.</p>
===
<div>
    <h2>Swimming</h2>
    <p>The water is cold.</p>
</div>
<div>
    <h2>Walking</h2>
    <p>The hills are steep.</p>
</div>
===
re:<div[^>]*>\s*<h2[^>]*>\s*Swimming => Open the first div above the Swimming heading.
re:cold\.\s*</p\s*>\s*</div\s*> => Close the first div after the swimming paragraph.
re:<div[^>]*>\s*<h2[^>]*>\s*Walking => Open the second div above the Walking heading.
re:steep\.\s*</p\s*>\s*</div\s*> => Close the second div after the walking paragraph.
:::
## Fix the bug
:::task web
!The leaking box
The blue box should hold only the first paragraph, but the colour leaks down the page. Add the **one** missing tag in the right place.
===
<div style="background-color: lightblue">
    <p>I belong in the box.</p>
<p>I belong outside it.</p>
===
<div style="background-color: lightblue">
    <p>I belong in the box.</p>
</div>
<p>I belong outside it.</p>
===
re:</div\s*> => The div is opened but never closed.
re:in the box\.\s*</p\s*>\s*</div\s*>\s*<p => Close the div straight after the first paragraph.
:::
## Add it to your website
:::task web
!Box up Otter Bay
Put **Where to stay** and its paragraph in one div. Put **What to do** and its paragraph in a second div. Leave the h1 and the first paragraph outside.
===
<html>
<head>
    <title>Otter Bay</title>
</head>
<body>
    <h1>Otter Bay Campsite</h1>
    <p>Wake up beside the loch.</p>
    <h2>Where to stay</h2>
    <p>Bring a tent or book a wooden pod.</p>
    <h2>What to do</h2>
    <p>Swim, paddle and explore.</p>
</body>
</html>
===
<html>
<head>
    <title>Otter Bay</title>
</head>
<body>
    <h1>Otter Bay Campsite</h1>
    <p>Wake up beside the loch.</p>
    <div>
        <h2>Where to stay</h2>
        <p>Bring a tent or book a wooden pod.</p>
    </div>
    <div>
        <h2>What to do</h2>
        <p>Swim, paddle and explore.</p>
    </div>
</body>
</html>
===
re:<div[^>]*>\s*<h2[^>]*>\s*Where to stay => Open a div above the Where to stay heading.
re:wooden pod\.\s*</p\s*>\s*</div\s*> => Close that div after the paragraph about pods.
re:<div[^>]*>\s*<h2[^>]*>\s*What to do => Open a second div above the What to do heading.
re:explore\.\s*</p\s*>\s*</div\s*> => Close the second div after its paragraph.
body > h1 => Leave the h1 outside the boxes.
:::
:::task web
!Extension
Divs can go **inside** other divs. Make one outer div. Inside it, put an h1 and then two smaller divs, each with an h2 and a paragraph. Write your own words.
===
<body>

</body>
===
<body>
    <div>
        <h1>Zoo</h1>
        <div>
            <h2>Penguins</h2>
            <p>Fed at noon.</p>
        </div>
        <div>
            <h2>Lemurs</h2>
            <p>Fed at three.</p>
        </div>
    </div>
</body>
===
div > h1 => Make an outer div with an h1 inside it.
div > div => Put a smaller div inside the outer div.
div > div ~ div => You need two smaller divs, side by side in the outer div.
div > div ~ div > h2 => Give each smaller div an h2.
div > div ~ div > p => Give each smaller div a paragraph.
re:</div\s*>[\s\S]*</div\s*>[\s\S]*</div\s*> => There are three opening div tags, so you need three closing tags.
:::
:::quiz
?? What is a div used for?
+ Grouping parts of a page
- Dividing two numbers
- Drawing a line across a page
- Making text bold
! It is a container that you can style.
?? What do you see when you add a plain div with no styling?
+ Almost no change
- A blue box
- A thick border
- A horizontal line
! It is invisible until you style it.
?? Where does the closing div tag go?
+ After the last thing in the group
- Straight after the opening tag
- On the last line of the page
- It does not need one
! Everything between the two tags is in the box.
?? A heading and a paragraph should share one background colour. What is best?
+ Put both of them in one div
- Put each of them in the head
- Write them both as one long h1
- Leave a blank line between them
! Then you style the box once.
:::

# Links | links | Connect pages with the anchor tag
Links turn single pages into a website. They all use one tag.
## The anchor tag
The tag is ~<a>~, short for **anchor**. It has a new part inside the opening tag, called an **attribute**. An attribute gives extra information.
:::web
<a href="activities.html">See our activities</a>
:::
Read it from left to right:
- ~<a~ starts the anchor tag.
- ~href=~ is the attribute. It says **where the link goes**.
- ~"activities.html"~ is the address, inside quotation marks.
- ~See our activities~ is what visitors **click**.
- ~</a>~ ends the link.
Click the link. This preview tells you where it would take you.
:::w parts-link
:::
**Try it:** change the words that visitors click.
:::task web
!Point the link
This link goes nowhere, because the address is empty. Make it go to the page ~shop.html~.
===
<a href="">Visit the shop</a>
===
<a href="shop.html">Visit the shop</a>
===
a[href="shop.html" i] => Type shop.html between the quotation marks.
re:<a\s[^>]*>\s*Visit the shop\s*</a\s*> => Keep the words Visit the shop between the tags.
:::
## Relative addresses for your own pages
Links to pages on **your own** site are **internal**. You only need the file name, such as ~contact.html~. This is a **relative** address.
The home page of a website is usually called ~index.html~.
If a page is in a folder, put the folder name first, then a slash: ~walks/hill.html~
:::task web
!Write a whole link
Make a link that says ~Home~ and goes to ~index.html~.
===

===
<a href="index.html">Home</a>
===
a => Start with <a and end with </a>.
a[href="index.html" i] => Add href="index.html" inside the opening tag.
re:<a(\s[^>]*)?>\s*Home\s*</a\s*> => The words between the tags should be Home.
:::
## Absolute addresses for other websites
Links to **other** websites are **external**. They need the full address, starting with ~https://~. This is an **absolute** address.
:::web
<a href="https://www.metoffice.gov.uk">Weather forecast</a>
:::
| | Relative | Absolute |
| Example | ~contact.html~ | ~https://www.metoffice.gov.uk~ |
| Contains | The file name, and a folder if needed | The full web address |
| Use it for | Internal links | External links |
:::sort Relative or absolute?
Look for https at the start.
~index.html~ = Relative
~https://www.bbc.co.uk~ = Absolute
~walks/hill.html~ = Relative
~https://www.nhs.scot~ = Absolute
~prices.html~ = Relative
:::
:::task web
!One of each
Make two links. The first says ~Contact us~ and goes to your own page, ~contact.html~. The second says ~BBC~ and goes to ~https://www.bbc.co.uk~
===

===
<a href="contact.html">Contact us</a>
<a href="https://www.bbc.co.uk">BBC</a>
===
a[href="contact.html" i] => Add a link with href="contact.html".
re:<a(\s[^>]*)?>\s*Contact\s+us\s*</a\s*> => The first link should say Contact us.
a[href^="https://www.bbc.co.uk" i] => Add a link with the full address, https://www.bbc.co.uk
re:<a(\s[^>]*)?>\s*BBC\s*</a\s*> => The second link should say BBC.
:::
## A link in a sentence
A link can go around just a few words in the middle of a paragraph.
:::web
<p>Please <a href="booking.html">book a pod</a> before you travel.</p>
:::
:::mistake
Avoid links that only say "click here". Words such as "book a pod" tell people where they are going.
:::
:::task web
!Fix the bugs
Neither link works. There is **one** mistake in each. Compare them with the examples above.
===
<p>See our <a src="walks.html">list of walks</a>.</p>
<p>Look up <a href="www.scotrail.co.uk">train times</a>.</p>
===
<p>See our <a href="walks.html">list of walks</a>.</p>
<p>Look up <a href="https://www.scotrail.co.uk">train times</a>.</p>
===
a[href="walks.html" i] => Look at the first link. Which attribute holds the address of a link?
a[href^="https://www.scotrail.co.uk" i] => The second link goes to another website, so its address must start with https://
:::
## Add it to your website
:::task web
!Give Otter Bay some links
Under the h1, add a div with two links: ~Home~ goes to ~index.html~ and ~Activities~ goes to ~activities.html~.
Then, at the end of the **What to do** div, add this paragraph: ~Check the weather forecast first.~ Make the words ~weather forecast~ a link to ~https://www.metoffice.gov.uk~
===
<html>
<head>
    <title>Otter Bay</title>
</head>
<body>
    <h1>Otter Bay Campsite</h1>
    <p>Wake up beside the loch.</p>
    <div>
        <h2>Where to stay</h2>
        <p>Bring a tent or book a wooden pod.</p>
    </div>
    <div>
        <h2>What to do</h2>
        <p>Swim, paddle and explore.</p>
    </div>
</body>
</html>
===
<html>
<head>
    <title>Otter Bay</title>
</head>
<body>
    <h1>Otter Bay Campsite</h1>
    <div>
        <a href="index.html">Home</a>
        <a href="activities.html">Activities</a>
    </div>
    <p>Wake up beside the loch.</p>
    <div>
        <h2>Where to stay</h2>
        <p>Bring a tent or book a wooden pod.</p>
    </div>
    <div>
        <h2>What to do</h2>
        <p>Swim, paddle and explore.</p>
        <p>Check the <a href="https://www.metoffice.gov.uk">weather forecast</a> first.</p>
    </div>
</body>
</html>
===
div > a[href="index.html" i] => Add a div with a link to index.html inside it.
re:<a(\s[^>]*)?>\s*Home\s*</a\s*> => The first link should say Home.
div > a[href="activities.html" i] => Add a link to activities.html in the same div.
re:<a(\s[^>]*)?>\s*Activities\s*</a\s*> => The second link should say Activities.
p a[href^="https://www.metoffice.gov.uk" i] => Add a paragraph with a link to https://www.metoffice.gov.uk
re:<a(\s[^>]*)?>\s*weather\s+forecast\s*</a\s*> => Only the words weather forecast should be the link.
:::
:::task web
!Extension
A page called ~kayak.html~ is inside a folder called ~sports~. Make a paragraph with **three** links: one to that page, one to ~index.html~ and one to any external website. Choose your own words.
===
<p>

</p>
===
<p>
    Go <a href="index.html">home</a>, read about <a href="sports/kayak.html">kayaking</a>
    or check the <a href="https://www.nhs.scot">health advice</a>.
</p>
===
p a[href="sports/kayak.html" i] => Write the folder, then a slash, then the file: sports/kayak.html
p a[href="index.html" i] => Add a link to index.html.
p a[href^="https://"] => Add an external link. It should start with https://
re:</a\s*>[\s\S]*</a\s*>[\s\S]*</a\s*> => Close every link with </a>.
:::
:::quiz
?? Which attribute holds the address of a link?
+ href
- src
- link
- alt
! src is used for media, such as images.
?? Which is an absolute address?
+ ~https://www.nhs.scot~
- ~contact.html~
- ~images/logo.png~
- ~index.html~
! It is the full address, starting with https.
?? Which kind of address suits a link to another page on your site?
+ Relative
- Absolute
- External
- Encrypted
! contact.html is enough, because it is on the same site.
?? What do visitors click in ~<a href="shop.html">Buy now</a>~?
+ Buy now
- shop.html
- href
- a
! The text between the tags becomes the link.
:::

# Images | media | Show pictures with the img tag
A website for a campsite needs a view. This lesson adds pictures.
In these lessons, four pictures are ready to use: ~loch.jpg~, ~sunset.jpg~, ~dog.png~ and ~logo.png~.
## The img tag
~<img>~ is short for **image**. The ~src~ attribute, short for **source**, says which file to show.
:::web
<img src="loch.jpg">
:::
There is no closing tag. An image has no words to go between two tags, so one is enough.
**Try it:** change ~loch.jpg~ to ~dog.png~.
:::task web
!Show a picture
Show the picture ~sunset.jpg~.
===

===
<img src="sunset.jpg">
===
img => Start with the tag <img ...>
img[src] => Add the src attribute, to say which file to show.
img[src="sunset.jpg"] => The src should be "sunset.jpg". Check the spelling and the ending.
:::
## Change its size
The ~width~ attribute sets how wide the picture is, in pixels. Leave a **space** between attributes.
:::web
<img src="dog.png" width="80">
<img src="dog.png" width="200">
:::
There is also ~height~. Set only **one** of them and the picture keeps its shape. Set both and it may look squashed.
:::task web
!Resize it
Make this picture 250 pixels wide.
===
<img src="loch.jpg">
===
<img src="loch.jpg" width="250">
===
img[width] => Add the width attribute after the src, with a space before it.
img[src="loch.jpg"][width^="250"] => Set the width to 250, and keep the src as loch.jpg.
:::
## Pictures in folders
Many sites keep pictures in a folder. Then ~src~ needs the folder name, a slash and the file name. This is a **relative** address, just as it is for links.
:::code web
<img src="photos/pod.jpg" width="250">
:::
:::sort Will it work?
The file ~pod.jpg~ is in a folder called ~photos~. Which tags show it?
~<img src="photos/pod.jpg">~ = Works
~<img src="pod.jpg">~ = Does not work
~<img href="photos/pod.jpg">~ = Does not work
~<img src="photos pod.jpg">~ = Does not work
:::
## Fix the bug
When a picture is missing, check the ~src~ first. The name and the ending must be **exactly** right.
:::task web
!Where are the pictures?
Neither picture shows. There is **one** mistake in each line.
===
<h2>Our guard dog</h2>
<img src="dog.jpg" width="150">
<h2>The view at night</h2>
<img scr="sunset.jpg" width="150">
===
<h2>Our guard dog</h2>
<img src="dog.png" width="150">
<h2>The view at night</h2>
<img src="sunset.jpg" width="150">
===
img[src="dog.png"] => Check the ending of the dog file. Is it a jpg or a png?
img[src="sunset.jpg"] => Look closely at the attribute in the last line. Its letters are in the wrong order.
:::
## Add it to your website
:::task web
!Give Otter Bay a view
Above the h1, add ~logo.png~ with a width of 80.
In the **Where to stay** div, under the paragraph, add ~loch.jpg~ with a width of 300.
===
<html>
<head>
    <title>Otter Bay</title>
</head>
<body>
    <h1>Otter Bay Campsite</h1>
    <div>
        <a href="index.html">Home</a>
        <a href="activities.html">Activities</a>
    </div>
    <p>Wake up beside the loch.</p>
    <div>
        <h2>Where to stay</h2>
        <p>Bring a tent or book a wooden pod.</p>
    </div>
    <div>
        <h2>What to do</h2>
        <p>Swim, paddle and explore.</p>
        <p>Check the <a href="https://www.metoffice.gov.uk">weather forecast</a> first.</p>
    </div>
</body>
</html>
===
<html>
<head>
    <title>Otter Bay</title>
</head>
<body>
    <img src="logo.png" width="80">
    <h1>Otter Bay Campsite</h1>
    <div>
        <a href="index.html">Home</a>
        <a href="activities.html">Activities</a>
    </div>
    <p>Wake up beside the loch.</p>
    <div>
        <h2>Where to stay</h2>
        <p>Bring a tent or book a wooden pod.</p>
        <img src="loch.jpg" width="300">
    </div>
    <div>
        <h2>What to do</h2>
        <p>Swim, paddle and explore.</p>
        <p>Check the <a href="https://www.metoffice.gov.uk">weather forecast</a> first.</p>
    </div>
</body>
</html>
===
img[src="logo.png"][width^="80"] => Add logo.png with a width of 80.
re:<img[^>]*logo\.png[^>]*>\s*<h1 => Put the logo on the line above the h1.
img[src="loch.jpg"][width^="300"] => Add loch.jpg with a width of 300.
div > img[src="loch.jpg"] => Put the loch picture inside the Where to stay div.
re:wooden pod\.\s*</p\s*>\s*<img => The loch picture goes straight after the paragraph about pods.
:::
:::task web
!Extension
A picture can be a link. Put an ~<img>~ **between** the opening and closing anchor tags, where the words would normally go.
Make ~logo.png~, 100 wide, into a link to ~index.html~.
===

===
<a href="index.html"><img src="logo.png" width="100"></a>
===
a[href="index.html" i] => Start with an anchor tag that goes to index.html.
a img[src="logo.png"] => Put the logo between <a ...> and </a>.
a img[width^="100"] => Set the width of the logo to 100.
re:</a\s*> => Close the anchor tag after the image.
:::
:::quiz
?? Which attribute tells the browser which image to show?
+ src
- href
- width
- title
! src is short for source.
?? Why does img have no closing tag?
+ There is no text to go between two tags
- Images are always the last thing on a page
- The browser closes it when the page shuts
- It does have one, but it is optional
! One tag says everything that the browser needs.
?? You set only the width of a photo. What happens to its height?
+ It changes to keep the same shape
- It stays exactly as it was
- It becomes the same as the width
- It is set to 100 pixels
! The browser keeps the picture in proportion.
?? A picture is in a folder called ~photos~. Which is right?
+ ~<img src="photos/hill.jpg">~
- ~<img src="hill.jpg/photos">~
- ~<img href="photos/hill.jpg">~
- ~<img src="photos hill.jpg">~
! Folder first, then a slash, then the file name.
:::

# Audio and video | audio-video | Add sound and film with controls
Otter Bay rings a bell at dinner time. Let visitors hear it.
## The audio tag
~<audio>~ makes a sound player. Unlike an image, it has a closing tag, because another tag goes inside it.
:::web
<audio controls>
    <source src="tune.mp3" type="audio/mpeg">
</audio>
:::
Press play to hear it. There are three parts:
- ~<audio controls>~ makes the player. The word ~controls~ shows the play button.
- ~<source>~ says which file to play. It has no closing tag.
- ~</audio>~ ends the player.
**Try it:** delete the word ~controls~ and press **Show page**. The player vanishes. Put it back.
:::task web
!Bring back the button
This page has a sound, but visitors cannot play it. Add the missing word.
===
<audio>
    <source src="tune.mp3" type="audio/mpeg">
</audio>
===
<audio controls>
    <source src="tune.mp3" type="audio/mpeg">
</audio>
===
audio[controls] => Add the word controls inside the opening audio tag, after a space.
audio source[src="tune.mp3"], audio[src="tune.mp3"] => Keep tune.mp3 as the source.
:::
## Choose the file
In the source tag, ~src~ is the file name, as it was for images. The ~type~ tells the browser which kind of file it is. For an MP3 file it is ~audio/mpeg~.
:::task web
!Load the sound
The player is ready but it has nothing to play. Add a source tag inside it for ~tune.mp3~.
===
<audio controls>

</audio>
===
<audio controls>
    <source src="tune.mp3" type="audio/mpeg">
</audio>
===
audio source, audio[src] => Add a <source ...> tag between the audio tags.
audio source[src="tune.mp3"], audio[src="tune.mp3"] => Set the src to "tune.mp3".
audio[controls] => Keep the word controls.
:::
:::task web
!All by yourself
Write a level 2 heading that says ~Listen~. Under it, make an audio player with controls for ~tune.mp3~.
===

===
<h2>Listen</h2>
<audio controls>
    <source src="tune.mp3" type="audio/mpeg">
</audio>
===
re:<h2(\s[^>]*)?>\s*Listen\s*</h2\s*> => Add an h2 that says Listen.
audio => Add a pair of audio tags.
audio[controls] => Add the word controls to the opening audio tag.
audio source[src="tune.mp3"], audio[src="tune.mp3"] => Add a source tag for tune.mp3 inside the player.
re:<audio(\s[^>]*)?>[\s\S]*</audio\s*> => Close the player with </audio>.
:::
## The video tag
~<video>~ works in the same way. You can also set its ~width~, as you did for images.
:::code web
<video width="320" controls>
    <source src="otters.mp4" type="video/mp4">
</video>
:::
| | Audio | Video |
| Tag | ~<audio>~ | ~<video>~ |
| Usual file | ~.mp3~ | ~.mp4~ |
| Type | ~audio/mpeg~ | ~video/mp4~ |
:::task web
!Make a video player
Make a video player, 300 wide, with controls. Its source is ~pods.mp4~ and the type is ~video/mp4~.
There is no real film here, so the player will be empty. The check looks at your code.
===

===
<video width="300" controls>
    <source src="pods.mp4" type="video/mp4">
</video>
===
video => Add a pair of video tags.
video[controls] => Add the word controls to the opening video tag.
video[width^="300"] => Set the width of the video to 300.
video source[src="pods.mp4" i], video[src="pods.mp4" i] => Add a source tag for pods.mp4.
re:<video(\s[^>]*)?>[\s\S]*</video\s*> => Close the player with </video>.
:::
## Fix the bugs
:::task web
!Silent page
There are **two** mistakes that stop the sound. Find them both.
===
<p>Ring the bell:</p>
<audio control>
    <source href="tune.mp3" type="audio/mpeg">
</audio>
===
<p>Ring the bell:</p>
<audio controls>
    <source src="tune.mp3" type="audio/mpeg">
</audio>
===
audio[controls] => Check the spelling of the word that shows the play button.
audio source[src="tune.mp3"], audio[src="tune.mp3"] => A source tag does not use href. Which attribute names a media file?
:::
## Add it to your website
:::task web
!Ring the dinner bell
At the bottom of the body, add a new div. Inside it, put a level 2 heading, ~Dinner bell~, and an audio player with controls for ~tune.mp3~.
===
<html>
<head>
    <title>Otter Bay</title>
</head>
<body>
    <img src="logo.png" width="80">
    <h1>Otter Bay Campsite</h1>
    <div>
        <a href="index.html">Home</a>
        <a href="activities.html">Activities</a>
    </div>
    <p>Wake up beside the loch.</p>
    <div>
        <h2>Where to stay</h2>
        <p>Bring a tent or book a wooden pod.</p>
        <img src="loch.jpg" width="300">
    </div>
    <div>
        <h2>What to do</h2>
        <p>Swim, paddle and explore.</p>
        <p>Check the <a href="https://www.metoffice.gov.uk">weather forecast</a> first.</p>
    </div>
</body>
</html>
===
<html>
<head>
    <title>Otter Bay</title>
</head>
<body>
    <img src="logo.png" width="80">
    <h1>Otter Bay Campsite</h1>
    <div>
        <a href="index.html">Home</a>
        <a href="activities.html">Activities</a>
    </div>
    <p>Wake up beside the loch.</p>
    <div>
        <h2>Where to stay</h2>
        <p>Bring a tent or book a wooden pod.</p>
        <img src="loch.jpg" width="300">
    </div>
    <div>
        <h2>What to do</h2>
        <p>Swim, paddle and explore.</p>
        <p>Check the <a href="https://www.metoffice.gov.uk">weather forecast</a> first.</p>
    </div>
    <div>
        <h2>Dinner bell</h2>
        <audio controls>
            <source src="tune.mp3" type="audio/mpeg">
        </audio>
    </div>
</body>
</html>
===
re:<h2(\s[^>]*)?>\s*Dinner\s+bell\s*</h2\s*> => Add an h2 that says Dinner bell.
div > audio[controls] => Add an audio player with controls, inside a div.
div audio source[src="tune.mp3"], div audio[src="tune.mp3"] => The player should use tune.mp3.
re:<div[^>]*>\s*<h2[^>]*>\s*Dinner bell[\s\S]*</audio\s*>\s*</div\s*> => The heading and the player should share one new div.
:::
:::task web
!Extension
Make a "Gallery" page body with an h1, then **two** divs. The first has a picture and a paragraph about it. The second has a sound player and a paragraph about it.
===
<body>

</body>
===
<body>
    <h1>Gallery</h1>
    <div>
        <img src="sunset.jpg" width="250">
        <p>The loch at night.</p>
    </div>
    <div>
        <audio controls>
            <source src="tune.mp3" type="audio/mpeg">
        </audio>
        <p>Our dinner bell.</p>
    </div>
</body>
===
re:<h1(\s[^>]*)?>\s*Gallery\s*</h1\s*> => Add an h1 that says Gallery.
div > img[src] => Put an image in the first div.
div > img ~ p, div > p + img => Add a paragraph to the div with the picture.
div > audio[controls] => Put an audio player with controls in the second div.
div audio source[src="tune.mp3"], div audio[src="tune.mp3"] => Use tune.mp3 for the sound.
div > audio ~ p, div > p + audio => Add a paragraph to the div with the sound.
div ~ div => Use two separate divs.
:::
:::quiz
?? What happens if you leave out ~controls~ on an audio tag?
+ The visitor has no play button
- The sound plays twice
- The sound plays by itself
- The source tag is ignored
! Without controls, there is nothing to click.
?? Which attribute names the sound file?
+ src
- href
- type
- sound
! src is short for source, as it is for images.
?? Which tag would you use for a file called ~tour.mp4~?
+ video
- audio
- img
- film
! MP4 is a video format.
?? Which of these tags needs a closing tag?
+ audio
- img
- source
- link
! Another tag goes between the opening and closing audio tags.
:::

# Lists | lists | Bullet points and numbered steps
Lists are easier to read than long sentences. There are two kinds, and you make them in nearly the same way.
## A list with bullet points
~<ul>~ is short for **unordered list**. It goes around the whole list. Each thing in it goes inside ~<li>~, which is short for **list item**.
:::web
<ul>
    <li>Tent</li>
    <li>Torch</li>
</ul>
:::
**Try it:** add a third item under Torch.
:::task web
!Add an item
Add one more item to the end of this list: ~Kettle~
===
<ul>
    <li>Stove</li>
    <li>Pan</li>
</ul>
===
<ul>
    <li>Stove</li>
    <li>Pan</li>
    <li>Kettle</li>
</ul>
===
re:<li(\s[^>]*)?>\s*Kettle\s*</li\s*> => Add <li>Kettle</li>.
ul > li:nth-of-type(3) => The list should have three items, all between <ul> and </ul>.
re:Pan\s*</li\s*>\s*<li[^>]*>\s*Kettle => Put Kettle after Pan.
:::
:::task web
!Make a bulleted list
Turn these words into an unordered list with three items: ~Showers~, ~Shop~ and ~Slipway~.
===
Showers
Shop
Slipway
===
<ul>
    <li>Showers</li>
    <li>Shop</li>
    <li>Slipway</li>
</ul>
===
ul => Put <ul> above the words and </ul> below them.
re:<li(\s[^>]*)?>\s*Showers\s*</li\s*> => Give Showers its own pair of li tags.
re:<li(\s[^>]*)?>\s*Shop\s*</li\s*> => Give Shop its own pair of li tags.
re:<li(\s[^>]*)?>\s*Slipway\s*</li\s*> => Give Slipway its own pair of li tags.
ul > li:nth-of-type(3) => All three items should be inside the ul tags.
:::
## A list with numbers
~<ol>~ is short for **ordered list**. The browser adds the numbers for you, so do not type them.
:::web
<ol>
    <li>Boil the water</li>
    <li>Add the pasta</li>
    <li>Wait ten minutes</li>
</ol>
:::
**Try it:** add a new first step. All of the numbers change by themselves.
## Which one do I need?
Ask yourself: does the **order matter**? If it does, use ~<ol>~. If not, use ~<ul>~.
:::sort Ordered or unordered?
Does the order matter?
Directions to the campsite = ol
Things to pack = ul
The top three in a race = ol
Animals you might see = ul
How to put up a tent = ol
:::
:::task web
!Steps in order
Make an **ordered** list with three items: ~Mix~, ~Bake~ and ~Eat~.
===

===
<ol>
    <li>Mix</li>
    <li>Bake</li>
    <li>Eat</li>
</ol>
===
ol => Use the tag for an ordered list, ol.
ol > li:nth-of-type(3) => The list needs three items, each in its own li tag.
re:<li[^>]*>\s*Mix\s*</li\s*>\s*<li[^>]*>\s*Bake\s*</li\s*>\s*<li[^>]*>\s*Eat\s*</li\s*> => The items should be Mix, Bake and Eat, in that order.
re:<ol(\s[^>]*)?>[\s\S]*</ol\s*> => Close the list with </ol>.
:::
## Fix the bugs
:::task web
!A muddled list
This should be a **numbered** list of three steps. There are **three** mistakes.
===
<h2>Before you swim</h2>
<ul>
    <li>Check the weather</li>
    <li>Tell someone
    <il>Warm up</il>
</ul>
===
<h2>Before you swim</h2>
<ol>
    <li>Check the weather</li>
    <li>Tell someone</li>
    <li>Warm up</li>
</ol>
===
ol => The steps should be numbered. Which tag makes a numbered list?
re:<li(\s[^>]*)?>\s*Tell\s+someone\s*</li\s*> => The second item is never closed.
re:<li(\s[^>]*)?>\s*Warm\s+up\s*</li\s*> => Look at the letters in the tag around Warm up.
re:<ol(\s[^>]*)?>[\s\S]*</ol\s*> => The closing tag of the list should match the opening tag.
ol > li:nth-of-type(3) => There should be three items in the list.
:::
## Add it to your website
:::task web
!List the facilities
In the **Where to stay** div, under the picture, add an unordered list with three items: ~Hot showers~, ~Small shop~ and ~Dogs welcome~.
===
<html>
<head>
    <title>Otter Bay</title>
</head>
<body>
    <img src="logo.png" width="80">
    <h1>Otter Bay Campsite</h1>
    <div>
        <a href="index.html">Home</a>
        <a href="activities.html">Activities</a>
    </div>
    <p>Wake up beside the loch.</p>
    <div>
        <h2>Where to stay</h2>
        <p>Bring a tent or book a wooden pod.</p>
        <img src="loch.jpg" width="300">
    </div>
    <div>
        <h2>What to do</h2>
        <p>Swim, paddle and explore.</p>
        <p>Check the <a href="https://www.metoffice.gov.uk">weather forecast</a> first.</p>
    </div>
    <div>
        <h2>Dinner bell</h2>
        <audio controls>
            <source src="tune.mp3" type="audio/mpeg">
        </audio>
    </div>
</body>
</html>
===
<html>
<head>
    <title>Otter Bay</title>
</head>
<body>
    <img src="logo.png" width="80">
    <h1>Otter Bay Campsite</h1>
    <div>
        <a href="index.html">Home</a>
        <a href="activities.html">Activities</a>
    </div>
    <p>Wake up beside the loch.</p>
    <div>
        <h2>Where to stay</h2>
        <p>Bring a tent or book a wooden pod.</p>
        <img src="loch.jpg" width="300">
        <ul>
            <li>Hot showers</li>
            <li>Small shop</li>
            <li>Dogs welcome</li>
        </ul>
    </div>
    <div>
        <h2>What to do</h2>
        <p>Swim, paddle and explore.</p>
        <p>Check the <a href="https://www.metoffice.gov.uk">weather forecast</a> first.</p>
    </div>
    <div>
        <h2>Dinner bell</h2>
        <audio controls>
            <source src="tune.mp3" type="audio/mpeg">
        </audio>
    </div>
</body>
</html>
===
div ul => Add an unordered list inside the Where to stay div.
re:<li(\s[^>]*)?>\s*Hot\s+showers\s*</li\s*> => Add an item: Hot showers
re:<li(\s[^>]*)?>\s*Small\s+shop\s*</li\s*> => Add an item: Small shop
re:<li(\s[^>]*)?>\s*Dogs\s+welcome\s*</li\s*> => Add an item: Dogs welcome
re:loch\.jpg[^>]*>\s*<ul => The list should go straight after the picture of the loch.
re:<ul(\s[^>]*)?>[\s\S]*</ul\s*> => Close the list with </ul>.
:::
:::task web
!Extension
Visitors keep getting lost. At the bottom of the page, add a new div with a level 2 heading, ~How to find us~, and a **numbered** list with at least three directions. Make up your own.
===
<html>
<head>
    <title>Otter Bay</title>
</head>
<body>
    <img src="logo.png" width="80">
    <h1>Otter Bay Campsite</h1>
    <div>
        <a href="index.html">Home</a>
        <a href="activities.html">Activities</a>
    </div>
    <p>Wake up beside the loch.</p>
    <div>
        <h2>Where to stay</h2>
        <p>Bring a tent or book a wooden pod.</p>
        <img src="loch.jpg" width="300">
        <ul>
            <li>Hot showers</li>
            <li>Small shop</li>
            <li>Dogs welcome</li>
        </ul>
    </div>
    <div>
        <h2>What to do</h2>
        <p>Swim, paddle and explore.</p>
        <p>Check the <a href="https://www.metoffice.gov.uk">weather forecast</a> first.</p>
    </div>
    <div>
        <h2>Dinner bell</h2>
        <audio controls>
            <source src="tune.mp3" type="audio/mpeg">
        </audio>
    </div>
</body>
</html>
===
<html>
<head>
    <title>Otter Bay</title>
</head>
<body>
    <img src="logo.png" width="80">
    <h1>Otter Bay Campsite</h1>
    <div>
        <a href="index.html">Home</a>
        <a href="activities.html">Activities</a>
    </div>
    <p>Wake up beside the loch.</p>
    <div>
        <h2>Where to stay</h2>
        <p>Bring a tent or book a wooden pod.</p>
        <img src="loch.jpg" width="300">
        <ul>
            <li>Hot showers</li>
            <li>Small shop</li>
            <li>Dogs welcome</li>
        </ul>
    </div>
    <div>
        <h2>What to do</h2>
        <p>Swim, paddle and explore.</p>
        <p>Check the <a href="https://www.metoffice.gov.uk">weather forecast</a> first.</p>
    </div>
    <div>
        <h2>Dinner bell</h2>
        <audio controls>
            <source src="tune.mp3" type="audio/mpeg">
        </audio>
    </div>
    <div>
        <h2>How to find us</h2>
        <ol>
            <li>Take the shore road</li>
            <li>Turn left at the old boat</li>
            <li>Park beside the shop</li>
        </ol>
    </div>
</body>
</html>
===
re:<h2(\s[^>]*)?>\s*How\s+to\s+find\s+us\s*</h2\s*> => Add an h2 that says How to find us.
div > ol => Add an ordered list inside the new div.
div > ol > li:nth-of-type(3) => Give at least three directions, each in its own li tag.
div > ul > li:nth-of-type(3) => Leave the bulleted list as it was.
re:How to find us\s*</h2\s*>\s*<ol => The numbered list should be under the How to find us heading.
:::
:::quiz
?? Which tag makes a numbered list?
+ ol
- ul
- li
- nl
! ol is short for ordered list.
?? What goes around each item in a list?
+ li
- ul
- p
- item
! li is used in both kinds of list.
?? Which would suit an ordered list?
+ Steps in a recipe
- Things in a pencil case
- Colours of a T-shirt
- Names of your pets
! The steps have to be done in order.
?? A list has 4 items. How many ~<li>~ opening tags are there?
+ 4
- 1
- 5
- 8
! There is one for each item, and a closing tag for each.
:::

@Implementation: CSS
# Your first CSS rule | css-intro | Change how a page looks, one rule at a time
Your page works, but it is plain. **CSS** controls how a page looks. HTML says "this is a heading". CSS says "headings are green".
## What is a rule?
CSS is made of **rules**. Here is one.
:::code web
h1 {
    color: green;
}
:::
| Part | Here it is | What it does |
| **Selector** | ~h1~ | Says which tags to style |
| **Curly brackets** | ~{ }~ | Go around the instructions |
| **Property** | ~color~ | Says what to change |
| **Value** | ~green~ | Says what to change it to |
A **colon** goes between the property and the value. A **semicolon** goes at the end of the line.
:::w parts-css
:::
:::sort Name the part
In the rule ~p { font-size: 20px; }~ and the rule ~h2 { color: red; }~, what is each piece?
~p~ = Selector
~font-size~ = Property
~20px~ = Value
~h2~ = Selector
~red~ = Value
~color~ = Property
:::
## Where does it go?
Put your rules between ~<style>~ and ~</style>~ tags, **inside the head**. This is called an **internal stylesheet**, because it is inside the page.
:::web
<html>
<head>
    <style>
        h1 {
            color: green;
        }
    </style>
</head>
<body>
    <h1>Forest Park</h1>
    <p>Fresh air, for free.</p>
</body>
</html>
:::
**Try it:** change ~green~ to ~purple~. Then try ~orange~, ~navy~ or ~crimson~. There are over 100 colour names.
:::task web
!Change the value
Make the heading ~blue~.
===
<html>
<head>
    <style>
        h1 {
            color: black;
        }
    </style>
</head>
<body>
    <h1>Bike Hire</h1>
</body>
</html>
===
<html>
<head>
    <style>
        h1 {
            color: blue;
        }
    </style>
</head>
<body>
    <h1>Bike Hire</h1>
</body>
</html>
===
re:(^|[\s,}>;])h1\s*(,[^{]*)?{[^}]*(?<![\w-])color\s*:\s*blue(?![\w-]) => Change the value from black to blue. Leave the colon and semicolon where they are.
:::
:::task web
!Write the line
The brackets are ready. Add one line between them to make the paragraphs ~red~.
===
<html>
<head>
    <style>
        p {

        }
    </style>
</head>
<body>
    <p>The path is closed today.</p>
</body>
</html>
===
<html>
<head>
    <style>
        p {
            color: red;
        }
    </style>
</head>
<body>
    <p>The path is closed today.</p>
</body>
</html>
===
re:p\s*{[^}]*color => Type the property first: color. It has no letter u.
re:(^|[\s,}>;])p\s*(,[^{]*)?{[^}]*(?<![\w-])color\s*:\s*red(?![\w-]) => Then a colon, and the value: color: red;
:::
## More than one rule
Each kind of tag can have its own rule. Close one rule with ~}~ before you start the next.
:::task web
!Write two rules
Write a rule that makes the h1 ~darkblue~. Under it, write a second rule that makes paragraphs ~green~.
===
<html>
<head>
    <style>

    </style>
</head>
<body>
    <h1>Forest Park</h1>
    <p>Fresh air, for free.</p>
</body>
</html>
===
<html>
<head>
    <style>
        h1 {
            color: darkblue;
        }
        p {
            color: green;
        }
    </style>
</head>
<body>
    <h1>Forest Park</h1>
    <p>Fresh air, for free.</p>
</body>
</html>
===
re:(^|[\s,}>;])h1\s*(,[^{]*)?{[^}]*(?<![\w-])color\s*:\s*darkblue(?![\w-]) => Write a rule for h1 that sets the color to darkblue.
re:(^|[\s,}>;])p\s*(,[^{]*)?{[^}]*(?<![\w-])color\s*:\s*green(?![\w-]) => Write a rule for p that sets the color to green.
re:<style[^>]*>[\s\S]*}[\s\S]*}[\s\S]*</style\s*> => Close each rule with its own curly bracket.
:::
## Fix the bugs
One small slip can stop a rule from working, and the browser will not tell you.
:::mistake
CSS uses American spelling. It is ~color~, not colour.
:::
:::task web
!Three broken rules
The heading should be teal, the h2 brown and the paragraph gray. Each rule has **one** mistake.
===
<html>
<head>
    <style>
        h1 {
            colour: teal;
        }
        h2 {
            color = brown;
        }
        p
            color: gray;
        }
    </style>
</head>
<body>
    <h1>Kayaks</h1>
    <h2>Prices</h2>
    <p>From 10 pounds.</p>
</body>
</html>
===
<html>
<head>
    <style>
        h1 {
            color: teal;
        }
        h2 {
            color: brown;
        }
        p {
            color: gray;
        }
    </style>
</head>
<body>
    <h1>Kayaks</h1>
    <h2>Prices</h2>
    <p>From 10 pounds.</p>
</body>
</html>
===
re:(^|[\s,}>;])h1\s*(,[^{]*)?{[^}]*(?<![\w-])color\s*:\s*teal(?![\w-]) => Check the spelling of the property in the first rule.
re:(^|[\s,}>;])h2\s*(,[^{]*)?{[^}]*(?<![\w-])color\s*:\s*brown(?![\w-]) => CSS does not use an equals sign. What goes between a property and its value?
re:(^|[\s,}>;])p\s*(,[^{]*)?{[^}]*(?<![\w-])color\s*:\s*gr[ae]y(?![\w-]) => The third rule is missing a curly bracket.
:::
## Add it to your website
:::task web
!Colour in Otter Bay
Inside the head, under the title, add a pair of style tags. Write a rule that makes the h1 ~darkgreen~ and a rule that makes every h2 ~teal~.
===
<html>
<head>
    <title>Otter Bay</title>
</head>
<body>
    <img src="logo.png" width="80">
    <h1>Otter Bay Campsite</h1>
    <div>
        <a href="index.html">Home</a>
        <a href="activities.html">Activities</a>
    </div>
    <p>Wake up beside the loch.</p>
    <div>
        <h2>Where to stay</h2>
        <p>Bring a tent or book a wooden pod.</p>
        <img src="loch.jpg" width="300">
        <ul>
            <li>Hot showers</li>
            <li>Small shop</li>
            <li>Dogs welcome</li>
        </ul>
    </div>
    <div>
        <h2>What to do</h2>
        <p>Swim, paddle and explore.</p>
        <p>Check the <a href="https://www.metoffice.gov.uk">weather forecast</a> first.</p>
    </div>
    <div>
        <h2>Dinner bell</h2>
        <audio controls>
            <source src="tune.mp3" type="audio/mpeg">
        </audio>
    </div>
</body>
</html>
===
<html>
<head>
    <title>Otter Bay</title>
    <style>
        h1 {
            color: darkgreen;
        }
        h2 {
            color: teal;
        }
    </style>
</head>
<body>
    <img src="logo.png" width="80">
    <h1>Otter Bay Campsite</h1>
    <div>
        <a href="index.html">Home</a>
        <a href="activities.html">Activities</a>
    </div>
    <p>Wake up beside the loch.</p>
    <div>
        <h2>Where to stay</h2>
        <p>Bring a tent or book a wooden pod.</p>
        <img src="loch.jpg" width="300">
        <ul>
            <li>Hot showers</li>
            <li>Small shop</li>
            <li>Dogs welcome</li>
        </ul>
    </div>
    <div>
        <h2>What to do</h2>
        <p>Swim, paddle and explore.</p>
        <p>Check the <a href="https://www.metoffice.gov.uk">weather forecast</a> first.</p>
    </div>
    <div>
        <h2>Dinner bell</h2>
        <audio controls>
            <source src="tune.mp3" type="audio/mpeg">
        </audio>
    </div>
</body>
</html>
===
re:<head(\s[^>]*)?>[\s\S]*<style(\s[^>]*)?>[\s\S]*</head\s*> => Add <style> and </style> inside the head.
re:(^|[\s,}>;])h1\s*(,[^{]*)?{[^}]*(?<![\w-])color\s*:\s*darkgreen(?![\w-]) => Write a rule for h1 that sets the color to darkgreen.
re:(^|[\s,}>;])h2\s*(,[^{]*)?{[^}]*(?<![\w-])color\s*:\s*teal(?![\w-]) => Write a rule for h2 that sets the color to teal.
:::
:::task web
!Extension
Look at all of the h2 headings on the last page. One rule changed every one of them. You can also style several tags with **one** rule, by putting commas in the selector: ~h1, h2 { }~
Write a **single** rule that makes the h1, the h2 and the list items ~maroon~.
===
<html>
<head>
    <style>

    </style>
</head>
<body>
    <h1>Cafe</h1>
    <h2>Today</h2>
    <ul>
        <li>Soup</li>
        <li>Scones</li>
    </ul>
</body>
</html>
===
<html>
<head>
    <style>
        h1, h2, li {
            color: maroon;
        }
    </style>
</head>
<body>
    <h1>Cafe</h1>
    <h2>Today</h2>
    <ul>
        <li>Soup</li>
        <li>Scones</li>
    </ul>
</body>
</html>
===
re:(h1|h2|li|ul)\s*,\s*(h1|h2|li|ul)\s*,\s*(h1|h2|li|ul)\s*{ => Use one selector with commas: h1, h2, li
re:{[^}]*color\s*:\s*maroon => Set the color to maroon.
:::
:::quiz
?? In ~h1 {color: red;}~, what is the selector?
+ h1
- color
- red
- {}
! The selector chooses which elements to style.
?? In ~p {color: navy;}~, what is ~color~?
+ The property
- The value
- The selector
- The tag
! The property is what you change. The value, navy, is what you change it to.
?? Where does an internal stylesheet go?
+ In style tags inside the head
- In a separate file of its own
- At the bottom of the body
- Inside the title tag
! It only affects the page that it is in.
?? What goes between a property and its value?
+ A colon
- An equals sign
- A comma
- A full stop
! For example, color: red;
:::

# CSS properties | css-properties | Colours, fonts, sizes and alignment, one by one
You know one property. National 5 uses five. Meet the other four, then put them all together.
## background-color
~color~ changes the **text**. ~background-color~ changes what is **behind** it. Use it on ~body~ to colour the whole page.
:::web
<html>
<head>
    <style>
        body {
            background-color: lightblue;
        }
        h1 {
            background-color: white;
        }
    </style>
</head>
<body>
    <h1>Swimming</h1>
    <p>Bring a towel.</p>
</body>
</html>
:::
**Try it:** give the paragraph a background of its own.
:::task web
!Paint the page
Give the **body** a background colour of ~lightyellow~.
===
<html>
<head>
    <style>

    </style>
</head>
<body>
    <h1>Beach Day</h1>
</body>
</html>
===
<html>
<head>
    <style>
        body {
            background-color: lightyellow;
        }
    </style>
</head>
<body>
    <h1>Beach Day</h1>
</body>
</html>
===
re:<style[^>]*>[\s\S]*body\s*{ => Start a rule with the selector body and an opening curly bracket.
re:(^|[\s,}>;])body\s*(,[^{]*)?{[^}]*(?<![\w-])background-color\s*:\s*lightyellow(?![\w-]) => Set the background-color to lightyellow. There is a hyphen in the middle of the property.
:::
## font-family
~font-family~ changes the **typeface**, which is the style of the letters. Good ones to try are ~Arial~, ~Verdana~, ~Georgia~ and ~Courier~.
:::web
<html>
<head>
    <style>
        h1 {
            font-family: Georgia;
        }
        p {
            font-family: Courier;
        }
    </style>
</head>
<body>
    <h1>Letters with feet</h1>
    <p>Letters from a typewriter</p>
</body>
</html>
:::
:::task web
!Change the typeface
Make the whole page use ~Verdana~. A rule for the body reaches everything inside it.
===
<html>
<head>
    <style>

    </style>
</head>
<body>
    <h1>Night Walk</h1>
    <p>Meet at the gate at nine.</p>
</body>
</html>
===
<html>
<head>
    <style>
        body {
            font-family: Verdana;
        }
    </style>
</head>
<body>
    <h1>Night Walk</h1>
    <p>Meet at the gate at nine.</p>
</body>
</html>
===
re:<style[^>]*>[\s\S]*body\s*{ => Write the rule for body.
re:(^|[\s,}>;])body\s*(,[^{]*)?{[^}]*(?<![\w-])font-family\s*:\s*["']?Verdana(?![\w-]) => Set the font-family to Verdana.
:::
## font-size
~font-size~ changes how big the text is. Write a number, then ~px~, which is short for **pixels**. Do not leave a space between them.
:::task web
!Make it bigger
Make paragraphs ~24px~.
===
<html>
<head>
    <style>
        p {
            color: navy;
        }
    </style>
</head>
<body>
    <p>Can you read this from the back of the room?</p>
</body>
</html>
===
<html>
<head>
    <style>
        p {
            color: navy;
            font-size: 24px;
        }
    </style>
</head>
<body>
    <p>Can you read this from the back of the room?</p>
</body>
</html>
===
re:font-size => Add a second line to the rule, with the property font-size.
re:(^|[\s,}>;])p\s*(,[^{]*)?{[^}]*(?<![\w-])font-size\s*:\s*24px(?![\w-]) => Set the font-size to 24px, with no space before the px.
re:(^|[\s,}>;])p\s*(,[^{]*)?{[^}]*(?<![\w-])color\s*:\s*navy(?![\w-]) => Keep the color line, and end it with a semicolon.
:::
## text-align
~text-align~ moves text to the ~left~, ~center~ or ~right~. Notice the American spelling of center.
:::web
<html>
<head>
    <style>
        h1 {
            text-align: center;
        }
        p {
            text-align: right;
        }
    </style>
</head>
<body>
    <h1>In the middle</h1>
    <p>Over here</p>
</body>
</html>
:::
:::task web
!Fix the bugs
The heading should be white, 30 pixels, in Arial and in the middle. Each line in the rule has **one** mistake. There are four.
===
<html>
<head>
    <style>
        body {
            background-color: darkgreen;
        }
        h2 {
            text-color: white;
            font-size: 30;
            font: Arial;
            text-align: centre;
        }
    </style>
</head>
<body>
    <h2>Swimming lessons</h2>
</body>
</html>
===
<html>
<head>
    <style>
        body {
            background-color: darkgreen;
        }
        h2 {
            color: white;
            font-size: 30px;
            font-family: Arial;
            text-align: center;
        }
    </style>
</head>
<body>
    <h2>Swimming lessons</h2>
</body>
</html>
===
re:(^|[\s,}>;])h2\s*(,[^{]*)?{[^}]*(?<![\w-])color\s*:\s*white(?![\w-]) => Text colour is set with the property color, on its own.
re:(^|[\s,}>;])h2\s*(,[^{]*)?{[^}]*(?<![\w-])font-size\s*:\s*30px(?![\w-]) => The size needs a unit after the number.
re:(^|[\s,}>;])h2\s*(,[^{]*)?{[^}]*(?<![\w-])font-family\s*:\s*["']?Arial(?![\w-]) => Which property changes the typeface? It has two words with a hyphen.
re:(^|[\s,}>;])h2\s*(,[^{]*)?{[^}]*(?<![\w-])text-align\s*:\s*center(?![\w-]) => Use the American spelling of centre.
:::
## All five together
| Property | What it changes | Example |
| ~color~ | The colour of text | ~color: navy;~ |
| ~background-color~ | The colour behind it | ~background-color: ivory;~ |
| ~font-family~ | The typeface | ~font-family: Arial;~ |
| ~font-size~ | The size of text | ~font-size: 20px;~ |
| ~text-align~ | The side it lines up with | ~text-align: center;~ |
Use the tool to try them, and watch the rule change.
:::w play-css
:::
:::task web
!Style Otter Bay
Add a rule for the **body**: background colour ~ivory~ and typeface ~Verdana~.
Then add two lines to the **h1** rule: size ~40px~, and in the ~center~.
===
<html>
<head>
    <title>Otter Bay</title>
    <style>
        h1 {
            color: darkgreen;
        }
        h2 {
            color: teal;
        }
    </style>
</head>
<body>
    <img src="logo.png" width="80">
    <h1>Otter Bay Campsite</h1>
    <div>
        <a href="index.html">Home</a>
        <a href="activities.html">Activities</a>
    </div>
    <p>Wake up beside the loch.</p>
    <div>
        <h2>Where to stay</h2>
        <p>Bring a tent or book a wooden pod.</p>
        <img src="loch.jpg" width="300">
        <ul>
            <li>Hot showers</li>
            <li>Small shop</li>
            <li>Dogs welcome</li>
        </ul>
    </div>
    <div>
        <h2>What to do</h2>
        <p>Swim, paddle and explore.</p>
        <p>Check the <a href="https://www.metoffice.gov.uk">weather forecast</a> first.</p>
    </div>
    <div>
        <h2>Dinner bell</h2>
        <audio controls>
            <source src="tune.mp3" type="audio/mpeg">
        </audio>
    </div>
</body>
</html>
===
<html>
<head>
    <title>Otter Bay</title>
    <style>
        body {
            background-color: ivory;
            font-family: Verdana;
        }
        h1 {
            color: darkgreen;
            font-size: 40px;
            text-align: center;
        }
        h2 {
            color: teal;
        }
    </style>
</head>
<body>
    <img src="logo.png" width="80">
    <h1>Otter Bay Campsite</h1>
    <div>
        <a href="index.html">Home</a>
        <a href="activities.html">Activities</a>
    </div>
    <p>Wake up beside the loch.</p>
    <div>
        <h2>Where to stay</h2>
        <p>Bring a tent or book a wooden pod.</p>
        <img src="loch.jpg" width="300">
        <ul>
            <li>Hot showers</li>
            <li>Small shop</li>
            <li>Dogs welcome</li>
        </ul>
    </div>
    <div>
        <h2>What to do</h2>
        <p>Swim, paddle and explore.</p>
        <p>Check the <a href="https://www.metoffice.gov.uk">weather forecast</a> first.</p>
    </div>
    <div>
        <h2>Dinner bell</h2>
        <audio controls>
            <source src="tune.mp3" type="audio/mpeg">
        </audio>
    </div>
</body>
</html>
===
re:(^|[\s,}>;])body\s*(,[^{]*)?{[^}]*(?<![\w-])background-color\s*:\s*ivory(?![\w-]) => Write a rule for body with a background-color of ivory.
re:(^|[\s,}>;])body\s*(,[^{]*)?{[^}]*(?<![\w-])font-family\s*:\s*["']?Verdana(?![\w-]) => Set the font-family of the body to Verdana.
re:(^|[\s,}>;])h1\s*(,[^{]*)?{[^}]*(?<![\w-])font-size\s*:\s*40px(?![\w-]) => Set the font-size of the h1 to 40px.
re:(^|[\s,}>;])h1\s*(,[^{]*)?{[^}]*(?<![\w-])text-align\s*:\s*center(?![\w-]) => Set the text-align of the h1 to center.
re:(^|[\s,}>;])h1\s*(,[^{]*)?{[^}]*(?<![\w-])color\s*:\s*darkgreen(?![\w-]) => Keep the h1 darkgreen.
:::
:::task web
!Extension
A designer sends you these notes. Turn them into CSS.
**Page:** black background, Georgia. **Main heading:** gold, 48 pixels, centred. **Paragraphs:** white, 20 pixels.
===
<html>
<head>
    <title>Star Party</title>

</head>
<body>
    <h1>Star Party</h1>
    <p>Bring a blanket and look up.</p>
</body>
</html>
===
<html>
<head>
    <title>Star Party</title>
    <style>
        body {
            background-color: black;
            font-family: Georgia;
        }
        h1 {
            color: gold;
            font-size: 48px;
            text-align: center;
        }
        p {
            color: white;
            font-size: 20px;
        }
    </style>
</head>
<body>
    <h1>Star Party</h1>
    <p>Bring a blanket and look up.</p>
</body>
</html>
===
re:<head(\s[^>]*)?>[\s\S]*<style(\s[^>]*)?>[\s\S]*</head\s*> => There is no stylesheet yet. Add style tags inside the head.
re:(^|[\s,}>;])body\s*(,[^{]*)?{[^}]*(?<![\w-])background-color\s*:\s*black(?![\w-]) => The page should have a black background.
re:(^|[\s,}>;])body\s*(,[^{]*)?{[^}]*(?<![\w-])font-family\s*:\s*["']?Georgia(?![\w-]) => The page should use Georgia.
re:(^|[\s,}>;])h1\s*(,[^{]*)?{[^}]*(?<![\w-])color\s*:\s*gold(?![\w-]) => The main heading should be gold.
re:(^|[\s,}>;])h1\s*(,[^{]*)?{[^}]*(?<![\w-])font-size\s*:\s*48px(?![\w-]) => The main heading should be 48 pixels.
re:(^|[\s,}>;])h1\s*(,[^{]*)?{[^}]*(?<![\w-])text-align\s*:\s*center(?![\w-]) => The main heading should be centred.
re:(^|[\s,}>;])p\s*(,[^{]*)?{[^}]*(?<![\w-])color\s*:\s*white(?![\w-]) => The paragraphs should be white.
re:(^|[\s,}>;])p\s*(,[^{]*)?{[^}]*(?<![\w-])font-size\s*:\s*20px(?![\w-]) => The paragraphs should be 20 pixels.
:::
:::quiz
?? Which property changes the colour of text?
+ color
- text-color
- font-color
- background-color
! It is simply color, with American spelling.
?? Which rule puts all h1 headings in the middle?
+ ~h1 {text-align: center;}~
- ~h1 {align: middle;}~
- ~h1 {text-align = center;}~
- ~center {h1;}~
! Use a colon between the property and its value.
?? What does ~font-family: Verdana;~ change?
+ The typeface
- The text size
- The text colour
- The page title
! font-size changes the size.
?? What is wrong with ~p {font-size 14px;}~?
+ The colon is missing
- p is not a selector
- The size is too small
- The semicolon is not needed
! It should be font-size: 14px;
?? Which selector should you use to colour the background of the whole page?
+ body
- head
- title
- p
! Everything that visitors see is inside the body.
:::

# Classes and IDs | css-selectors | Choose exactly what to style
So far, a rule for ~p~ changes **every** paragraph. What if you only want to change some of them, or just one?
## Give things a class
A **class** is a label that you add to a tag. You make up the name. Then the CSS can pick out only the tags with that label.
:::web
<html>
<head>
    <style>
        .easy {
            background-color: lightgreen;
        }
    </style>
</head>
<body>
    <p class="easy">Pond walk, 1 km</p>
    <p>Hill walk, 5 km</p>
    <p class="easy">Wood walk, 2 km</p>
</body>
</html>
:::
- In the **HTML**, write ~class="easy"~ in the opening tag.
- In the **CSS**, put a **full stop** before the name: ~.easy~
**Try it:** add the class to the hill walk as well.
:::task web
!Use a class
The rule for ~.sale~ is written, but nothing uses it. Add the class to the **first** paragraph only.
===
<html>
<head>
    <style>
        .sale {
            color: red;
        }
    </style>
</head>
<body>
    <p>Tents half price</p>
    <p>Free parking</p>
</body>
</html>
===
<html>
<head>
    <style>
        .sale {
            color: red;
        }
    </style>
</head>
<body>
    <p class="sale">Tents half price</p>
    <p>Free parking</p>
</body>
</html>
===
p:nth-of-type(1)[class~="sale"] => Add class="sale" inside the opening tag of the first paragraph. There is no full stop in the HTML.
p:nth-of-type(2):not([class~="sale"]) => Leave the second paragraph alone.
:::
## Write the rule for a class
:::task web
!Class from scratch
Write a rule for a class called ~offer~ that turns text ~red~. Then use the class on the **first** and **third** paragraphs.
===
<html>
<head>
    <style>

    </style>
</head>
<body>
    <p>Tents half price</p>
    <p>Free parking</p>
    <p>Boots reduced</p>
</body>
</html>
===
<html>
<head>
    <style>
        .offer {
            color: red;
        }
    </style>
</head>
<body>
    <p class="offer">Tents half price</p>
    <p>Free parking</p>
    <p class="offer">Boots reduced</p>
</body>
</html>
===
re:(^|[\s,}>;])\.offer\s*(,[^{]*)?{[^}]*(?<![\w-])color\s*:\s*red(?![\w-]) => Add a rule for .offer that sets the color to red. Start with a full stop.
p.offer:nth-of-type(1) => Add class="offer" to the first paragraph.
p.offer:nth-of-type(3) => Add class="offer" to the third paragraph.
p:nth-of-type(2):not(.offer) => The second paragraph should not have the class.
:::
## An ID for just one thing
An **ID** is a name for **one** element on the page. No two elements can share it, just as no two pupils share a candidate number.
In the CSS, an ID starts with a **hash**: ~#~
:::web
<html>
<head>
    <style>
        #notice {
            font-size: 28px;
            text-align: center;
        }
    </style>
</head>
<body>
    <p id="notice">Trails open today</p>
    <p>Please keep to the path.</p>
</body>
</html>
:::
:::task web
!Use an ID
Give the **last** paragraph the ID ~warning~. Write a rule for it that makes the background ~yellow~.
===
<html>
<head>
    <style>

    </style>
</head>
<body>
    <p>The loch is 40 metres deep.</p>
    <p>It is home to otters.</p>
    <p>Do not swim alone.</p>
</body>
</html>
===
<html>
<head>
    <style>
        #warning {
            background-color: yellow;
        }
    </style>
</head>
<body>
    <p>The loch is 40 metres deep.</p>
    <p>It is home to otters.</p>
    <p id="warning">Do not swim alone.</p>
</body>
</html>
===
p#warning:nth-of-type(3) => Add id="warning" to the last paragraph. There is no hash in the HTML.
re:(^|[\s,}>;])#warning\s*(,[^{]*)?{[^}]*(?<![\w-])background-color\s*:\s*yellow(?![\w-]) => Write a rule for #warning with a background-color of yellow.
:::
## Pick the right selector
| Selector | In the HTML | In the CSS | Styles |
| Element | ~<p>~ | ~p { }~ | Every paragraph |
| Class | ~<p class="easy">~ | ~.easy { }~ | Everything with that class |
| ID | ~<p id="notice">~ | ~#notice { }~ | The one element with that ID |
:::sort Which selector fits?
How would you style each of these?
Every paragraph on the page = Element
Four of the ten paragraphs = Class
The only copyright notice = ID
All of the h2 headings = Element
Any item that is sold out = Class
:::
:::task web
!Fix the bugs
The heading should be centred and both prices should be green. There are **three** mistakes. Check the symbols.
===
<html>
<head>
    <style>
        .main {
            text-align: center;
        }
        #price {
            color: green;
        }
    </style>
</head>
<body>
    <h1 id="main">Pod prices</h1>
    <p class="price">Small pod: 40 pounds</p>
    <p class=".price">Large pod: 60 pounds</p>
</body>
</html>
===
<html>
<head>
    <style>
        #main {
            text-align: center;
        }
        .price {
            color: green;
        }
    </style>
</head>
<body>
    <h1 id="main">Pod prices</h1>
    <p class="price">Small pod: 40 pounds</p>
    <p class="price">Large pod: 60 pounds</p>
</body>
</html>
===
re:(^|[\s,}>;])#main\s*(,[^{]*)?{[^}]*(?<![\w-])text-align\s*:\s*center(?![\w-]) => The h1 has an ID, so its rule needs the symbol for an ID.
re:(^|[\s,}>;])\.price\s*(,[^{]*)?{[^}]*(?<![\w-])color\s*:\s*green(?![\w-]) => The prices share a class, so their rule needs the symbol for a class.
p.price:nth-of-type(2) => Look at the second price. The full stop belongs in the CSS, not in the HTML.
h1#main => Keep id="main" on the heading.
:::
## Add it to your website
:::task web
!Panels for Otter Bay
Write a rule for a class called ~panel~ with a background colour of ~lightcyan~. Use it on the **three** divs that have an h2 inside.
Write a rule for an ID called ~menu~ that puts text in the ~center~. Use it on the div that holds the links.
===
<html>
<head>
    <title>Otter Bay</title>
    <style>
        body {
            background-color: ivory;
            font-family: Verdana;
        }
        h1 {
            color: darkgreen;
            font-size: 40px;
            text-align: center;
        }
        h2 {
            color: teal;
        }
    </style>
</head>
<body>
    <img src="logo.png" width="80">
    <h1>Otter Bay Campsite</h1>
    <div>
        <a href="index.html">Home</a>
        <a href="activities.html">Activities</a>
    </div>
    <p>Wake up beside the loch.</p>
    <div>
        <h2>Where to stay</h2>
        <p>Bring a tent or book a wooden pod.</p>
        <img src="loch.jpg" width="300">
        <ul>
            <li>Hot showers</li>
            <li>Small shop</li>
            <li>Dogs welcome</li>
        </ul>
    </div>
    <div>
        <h2>What to do</h2>
        <p>Swim, paddle and explore.</p>
        <p>Check the <a href="https://www.metoffice.gov.uk">weather forecast</a> first.</p>
    </div>
    <div>
        <h2>Dinner bell</h2>
        <audio controls>
            <source src="tune.mp3" type="audio/mpeg">
        </audio>
    </div>
</body>
</html>
===
<html>
<head>
    <title>Otter Bay</title>
    <style>
        body {
            background-color: ivory;
            font-family: Verdana;
        }
        h1 {
            color: darkgreen;
            font-size: 40px;
            text-align: center;
        }
        h2 {
            color: teal;
        }
        .panel {
            background-color: lightcyan;
        }
        #menu {
            text-align: center;
        }
    </style>
</head>
<body>
    <img src="logo.png" width="80">
    <h1>Otter Bay Campsite</h1>
    <div id="menu">
        <a href="index.html">Home</a>
        <a href="activities.html">Activities</a>
    </div>
    <p>Wake up beside the loch.</p>
    <div class="panel">
        <h2>Where to stay</h2>
        <p>Bring a tent or book a wooden pod.</p>
        <img src="loch.jpg" width="300">
        <ul>
            <li>Hot showers</li>
            <li>Small shop</li>
            <li>Dogs welcome</li>
        </ul>
    </div>
    <div class="panel">
        <h2>What to do</h2>
        <p>Swim, paddle and explore.</p>
        <p>Check the <a href="https://www.metoffice.gov.uk">weather forecast</a> first.</p>
    </div>
    <div class="panel">
        <h2>Dinner bell</h2>
        <audio controls>
            <source src="tune.mp3" type="audio/mpeg">
        </audio>
    </div>
</body>
</html>
===
re:(^|[\s,}>;])\.panel\s*(,[^{]*)?{[^}]*(?<![\w-])background-color\s*:\s*lightcyan(?![\w-]) => Write a rule for .panel with a background-color of lightcyan.
re:<div[^>]*class\s*=\s*["']?panel[^>]*>\s*<h2[^>]*>\s*Where => Add class="panel" to the Where to stay div.
re:<div[^>]*class\s*=\s*["']?panel[^>]*>\s*<h2[^>]*>\s*What => Add class="panel" to the What to do div.
re:<div[^>]*class\s*=\s*["']?panel[^>]*>\s*<h2[^>]*>\s*Dinner => Add class="panel" to the Dinner bell div.
re:(^|[\s,}>;])#menu\s*(,[^{]*)?{[^}]*(?<![\w-])text-align\s*:\s*center(?![\w-]) => Write a rule for #menu that sets the text-align to center.
div#menu > a => Add id="menu" to the div that holds the links.
:::
:::task web
!Extension
A timetable needs a colour code. Every event is one of two kinds: **sport** or **music**.
Write **two** classes, ~sport~ and ~music~, with different background colours. Give every list item the right class. Then give the h1 an ID and use it to change the heading in any way you like.
===
<html>
<head>
    <style>

    </style>
</head>
<body>
    <h1>Saturday</h1>
    <ul>
        <li>Football</li>
        <li>Pipe band</li>
        <li>Shinty</li>
        <li>Choir</li>
    </ul>
</body>
</html>
===
<html>
<head>
    <style>
        .sport {
            background-color: lightgreen;
        }
        .music {
            background-color: pink;
        }
        #day {
            text-align: center;
        }
    </style>
</head>
<body>
    <h1 id="day">Saturday</h1>
    <ul>
        <li class="sport">Football</li>
        <li class="music">Pipe band</li>
        <li class="sport">Shinty</li>
        <li class="music">Choir</li>
    </ul>
</body>
</html>
===
re:\.sport\s*{[^}]*background-color\s*:\s*\w => Write a rule for .sport with a background-color.
re:\.music\s*{[^}]*background-color\s*:\s*\w => Write a rule for .music with a background-color.
li.sport:nth-of-type(1) => Football is a sport.
li.music:nth-of-type(2) => The pipe band is music.
li.sport:nth-of-type(3) => Shinty is a sport.
li.music:nth-of-type(4) => The choir is music.
h1[id] => Give the h1 an ID.
re:#[a-z][\w-]*\s*{[^}]*:[^}]*} => Write a rule for the ID, starting with a hash.
:::
:::quiz
?? Which selector styles elements with class="box"?
+ ~.box~
- ~#box~
- ~box~
- ~class.box~
! A full stop means class. A hash means ID.
?? How many elements on a page should share one ID?
+ One
- Two
- As many as you like
- None
! An ID is unique. Use a class for a group.
?? Three of ten paragraphs need a yellow background. What should you use?
+ A class
- An ID
- An element selector
- An external link
! An element selector would change all ten.
?? What does ~#logo {text-align: right;}~ affect?
+ The element with id="logo"
- Every element with class="logo"
- Every image on the page
- A file called logo
! The hash selects an ID.
:::

# External stylesheets | css-external | One file to style every page
Otter Bay has two pages, and might have ten. You do not want to copy the same CSS into every one.
## The problem with internal CSS
An **internal** stylesheet only styles the page that it is in. With ten pages you would need ten copies. To change one colour, you would have to edit all ten, and it is easy to miss one.
## Move the rules to their own file
An **external** stylesheet is a separate file with a name that ends in ~.css~. It holds only rules. There are no HTML tags in it, not even ~<style>~.
:::code web
h1 {
    color: darkgreen;
    text-align: center;
}
p {
    font-size: 18px;
}
:::
This could be saved as ~styles.css~.
:::sort Does it belong in a .css file?
Which of these can go in ~styles.css~?
~h1 { color: red; }~ = Yes
~<style>~ = No
~.panel { background-color: pink; }~ = Yes
~<h1>Welcome</h1>~ = No
~<p class="easy">~ = No
~#menu { text-align: center; }~ = Yes
:::
## Link each page to the file
Each page needs one line in its head. This is the **link tag**. It has no closing tag.
:::code web
<link rel="stylesheet" href="styles.css">
:::
- ~rel="stylesheet"~ says what kind of file it is.
- ~href="styles.css"~ says where to find it.
In these boxes there is no second file, so your page will look plain. The check looks at your code.
:::task web
!Finish the link
Fill in the address so that this page uses ~styles.css~.
===
<html>
<head>
    <title>Pods</title>
    <link rel="stylesheet" href="">
</head>
<body>
    <h1>Pods</h1>
</body>
</html>
===
<html>
<head>
    <title>Pods</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <h1>Pods</h1>
</body>
</html>
===
link[rel="stylesheet" i][href="styles.css" i] => Put styles.css between the quotation marks after href.
:::
:::task web
!Write the link
This page has no style. Inside the head, under the title, link it to an external stylesheet called ~camp.css~.
===
<html>
<head>
    <title>Tents</title>

</head>
<body>
    <h1>Tents</h1>
</body>
</html>
===
<html>
<head>
    <title>Tents</title>
    <link rel="stylesheet" href="camp.css">
</head>
<body>
    <h1>Tents</h1>
</body>
</html>
===
link => Add a <link ...> tag. The a tag is for links that people click.
link[href="camp.css" i] => Set the href to "camp.css".
link[rel="stylesheet" i] => Add rel="stylesheet", so that the browser knows what the file is.
re:<head(\s[^>]*)?>[\s\S]*<link(\s[^>]*)?>[\s\S]*</head\s*> => The link tag goes inside the head.
:::
## See what the file would do
This box shows how the Tents page would look with ~camp.css~ in place. We have put the rules inside the page, because there is no second file here.
:::web
<html>
<head>
    <title>Tents</title>
    <style>
        body {
            background-color: honeydew;
            font-family: Verdana;
        }
        h1 {
            color: darkgreen;
            text-align: center;
        }
    </style>
</head>
<body>
    <h1>Tents</h1>
    <p>Pitch beside the loch.</p>
</body>
</html>
:::
## Fix the bugs
:::task web
!It will not load
There are **three** mistakes in how this page links to ~styles.css~.
===
<html>
<head>
    <title>Boats</title>
</head>
<body>
    <a rel="styles" src="styles.css">
    <h1>Boats</h1>
</body>
</html>
===
<html>
<head>
    <title>Boats</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <h1>Boats</h1>
</body>
</html>
===
link => The tag for a stylesheet is link, not a.
link[href="styles.css" i] => Which attribute holds the address of the file?
link[rel="stylesheet" i] => The rel should say stylesheet.
re:<head(\s[^>]*)?>[\s\S]*<link(\s[^>]*)?>[\s\S]*</head\s*> => The link tag should be in the head, not in the body.
:::
## Move Otter Bay to an external stylesheet
:::task web
!One link instead of many rules
Imagine that you have copied all of these rules into ~styles.css~. In this page, delete everything from ~<style>~ to ~</style>~. In its place, link to ~styles.css~.
===
<html>
<head>
    <title>Otter Bay</title>
    <style>
        body {
            background-color: ivory;
            font-family: Verdana;
        }
        h1 {
            color: darkgreen;
            font-size: 40px;
            text-align: center;
        }
        h2 {
            color: teal;
        }
        .panel {
            background-color: lightcyan;
        }
        #menu {
            text-align: center;
        }
    </style>
</head>
<body>
    <img src="logo.png" width="80">
    <h1>Otter Bay Campsite</h1>
    <div id="menu">
        <a href="index.html">Home</a>
        <a href="activities.html">Activities</a>
    </div>
    <p>Wake up beside the loch.</p>
    <div class="panel">
        <h2>Where to stay</h2>
        <p>Bring a tent or book a wooden pod.</p>
        <img src="loch.jpg" width="300">
        <ul>
            <li>Hot showers</li>
            <li>Small shop</li>
            <li>Dogs welcome</li>
        </ul>
    </div>
    <div class="panel">
        <h2>What to do</h2>
        <p>Swim, paddle and explore.</p>
        <p>Check the <a href="https://www.metoffice.gov.uk">weather forecast</a> first.</p>
    </div>
    <div class="panel">
        <h2>Dinner bell</h2>
        <audio controls>
            <source src="tune.mp3" type="audio/mpeg">
        </audio>
    </div>
</body>
</html>
===
<html>
<head>
    <title>Otter Bay</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <img src="logo.png" width="80">
    <h1>Otter Bay Campsite</h1>
    <div id="menu">
        <a href="index.html">Home</a>
        <a href="activities.html">Activities</a>
    </div>
    <p>Wake up beside the loch.</p>
    <div class="panel">
        <h2>Where to stay</h2>
        <p>Bring a tent or book a wooden pod.</p>
        <img src="loch.jpg" width="300">
        <ul>
            <li>Hot showers</li>
            <li>Small shop</li>
            <li>Dogs welcome</li>
        </ul>
    </div>
    <div class="panel">
        <h2>What to do</h2>
        <p>Swim, paddle and explore.</p>
        <p>Check the <a href="https://www.metoffice.gov.uk">weather forecast</a> first.</p>
    </div>
    <div class="panel">
        <h2>Dinner bell</h2>
        <audio controls>
            <source src="tune.mp3" type="audio/mpeg">
        </audio>
    </div>
</body>
</html>
===
re:^(?![\s\S]*<style)[\s\S]*$ => Delete the whole internal stylesheet, including both style tags.
link[rel="stylesheet" i][href="styles.css" i] => Add a link tag for styles.css.
re:<head(\s[^>]*)?>[\s\S]*<link(\s[^>]*)?>[\s\S]*</head\s*> => Put the link tag inside the head.
div.panel => Keep class="panel" on the divs. The rules in styles.css still need it.
:::
:::key Why external is better for a whole site
- Change one file and **every** page changes.
- All of the pages look **consistent**.
- The code is not repeated on each page.
:::
:::task web
!Extension
Make the **Activities** page for Otter Bay from scratch. It should use the same ~styles.css~, have a title, a div with the ID ~menu~ that holds links to ~index.html~ and ~activities.html~, and a div with the class ~panel~ that holds an h2 and a list of three activities.
===

===
<html>
<head>
    <title>Activities at Otter Bay</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <h1>Activities</h1>
    <div id="menu">
        <a href="index.html">Home</a>
        <a href="activities.html">Activities</a>
    </div>
    <div class="panel">
        <h2>On the water</h2>
        <ul>
            <li>Kayaking</li>
            <li>Swimming</li>
            <li>Fishing</li>
        </ul>
    </div>
</body>
</html>
===
re:<head(\s[^>]*)?>[\s\S]*<title(\s[^>]*)?>[\s\S]*</head\s*> => Start with html and a head that has a title.
link[rel="stylesheet" i][href="styles.css" i] => Link the page to styles.css.
div#menu a[href="index.html" i] => Add a div with id="menu" and a link to index.html.
div#menu a[href="activities.html" i] => Add a link to activities.html to the menu.
div.panel h2 => Add a div with class="panel" and an h2 inside it.
div.panel li:nth-of-type(3) => Add a list of three activities to the panel.
:::
:::exam
A website has five pages, and each has the same internal stylesheet. Explain one benefit of using an external stylesheet instead. (2 marks)
===
The styles are stored in one file (1), so a change only has to be made once to update all five pages (1).
:::
:::quiz
?? What is the main benefit of an external stylesheet?
+ One file can style every page
- It checks the spelling of the text
- It works with no HTML at all
- It makes the images smaller
! Edit it once and the whole site is updated.
?? Which tag links to an external stylesheet?
+ link
- a
- style
- css
! The link tag goes in the head, with rel and href attributes.
?? Which of these can go in a file called ~styles.css~?
+ ~h2 { color: teal; }~
- ~<style>~
- ~<h2>Boats</h2>~
- ~<link rel="stylesheet">~
! A CSS file holds only rules, with no HTML tags.
?? Where in the page does the link tag go?
+ In the head
- In the body
- In the title
- After the closing html tag
! The browser needs to know about the styles before it shows the body.
:::

@Implementation: JavaScript
# Mouse events: swap a picture | mouse-events | React when the pointer moves
HTML makes the content and CSS makes it look good. **JavaScript** makes a page **react** to the visitor.
## What is an event?
An **event** is something that happens, such as the mouse pointer moving onto a picture. National 5 uses two:
- ~onmouseover~ happens when the pointer moves **onto** something.
- ~onmouseout~ happens when the pointer moves **off** it.
:::web
<img src="loch.jpg" width="300"
     onmouseover="this.src='sunset.jpg'"
     onmouseout="this.src='loch.jpg'">
:::
Move your pointer on and off the picture. On a touch screen, tap the picture, then tap somewhere else.
:::sort Which event?
What would you use for each of these?
The pointer slides onto a photo = onmouseover
The pointer leaves a photo = onmouseout
Show a clue as someone points at a word = onmouseover
Hide the clue when they move away = onmouseout
:::
## Read the code in pieces
~onmouseover="this.src='sunset.jpg'"~
- ~onmouseover=~ says **when**: as the pointer moves on.
- ~this~ means **this** element, the picture that you are pointing at.
- ~.src~ means its source, the file that it shows.
- ~='sunset.jpg'~ is the new file.
In plain English: "When the pointer moves on, change the source of this picture to sunset.jpg."
**Try it:** in the example above, change ~sunset.jpg~ to ~logo.png~.
:::task web
!Change the picture
When the pointer moves onto the dog, it should change to ~logo.png~. At the moment it changes to itself. Edit one word.
===
<img src="dog.png" width="240"
     onmouseover="this.src='dog.png'">
===
<img src="dog.png" width="240"
     onmouseover="this.src='logo.png'">
===
img[src="dog.png"] => The picture should still start as dog.png.
re:onmouseover\s*=\s*["']\s*this\.src\s*=\s*["']logo\.png["'] => Change the file inside the onmouseover to logo.png.
:::
## Change it back
Move your pointer off the logo in that task. It stays as the logo. Nothing told the browser to change it back, so you need ~onmouseout~.
:::task web
!Put it back
Add an ~onmouseout~ event that changes the picture back to ~dog.png~.
===
<img src="dog.png" width="240"
     onmouseover="this.src='logo.png'">
===
<img src="dog.png" width="240"
     onmouseover="this.src='logo.png'"
     onmouseout="this.src='dog.png'">
===
img[onmouseout] => Add onmouseout= inside the img tag, before the final >.
re:onmouseout\s*=\s*["']\s*this\.src\s*=\s*["']dog\.png["'] => The onmouseout should set this.src to 'dog.png'.
re:onmouseover\s*=\s*["']\s*this\.src\s*=\s*["']logo\.png["'] => Keep the onmouseover event as it was.
:::
## Two kinds of quotation mark
:::mistake
Look at the quotation marks. The outside pair are double and the inside pair are single. If they were all double, the browser would think that the code had ended too early.
:::
:::task web
!Fix the bugs
Nothing happens when you point at this picture, and there are **three** reasons. Check the event names, the quotation marks and the word after ~this~.
===
<img src="loch.jpg" width="240"
     onmouseon="this.src='sunset.jpg'"
     onmouseout="this.scr="loch.jpg"">
===
<img src="loch.jpg" width="240"
     onmouseover="this.src='sunset.jpg'"
     onmouseout="this.src='loch.jpg'">
===
re:onmouseover\s*= => There is no event called onmouseon. What is it called?
re:onmouseover\s*=\s*["']\s*this\.src\s*=\s*["']sunset\.jpg["'] => The onmouseover should set this.src to 'sunset.jpg'.
re:onmouseout\s*=\s*["']\s*this\.src => In the last line, the letters after the dot are in the wrong order.
re:onmouseout\s*=\s*("\s*this\.src\s*=\s*'loch\.jpg'|'\s*this\.src\s*=\s*"loch\.jpg") => In the last line, use single quotation marks around loch.jpg.
:::
## Write both events alone
:::task web
!From a plain picture
Show ~sunset.jpg~. When the pointer moves over it, change it to ~loch.jpg~. When the pointer moves off, change it back.
===
<img src="sunset.jpg" width="240">
===
<img src="sunset.jpg" width="240"
     onmouseover="this.src='loch.jpg'"
     onmouseout="this.src='sunset.jpg'">
===
img[src="sunset.jpg"] => Keep the image, starting with sunset.jpg.
re:onmouseover\s*=\s*["']\s*this\.src\s*=\s*["']loch\.jpg["'] => Add an onmouseover event that sets this.src to 'loch.jpg'.
re:onmouseout\s*=\s*["']\s*this\.src\s*=\s*["']sunset\.jpg["'] => Add an onmouseout event that sets this.src back to 'sunset.jpg'.
:::
## Add it to your website
This page has gone back to its internal stylesheet, so that you can see the colours.
:::task web
!Day and night at Otter Bay
When a visitor points at ~loch.jpg~, show ~sunset.jpg~. When they move away, show ~loch.jpg~ again.
===
<html>
<head>
    <title>Otter Bay</title>
    <style>
        body {
            background-color: ivory;
            font-family: Verdana;
        }
        h1 {
            color: darkgreen;
            font-size: 40px;
            text-align: center;
        }
        h2 {
            color: teal;
        }
        .panel {
            background-color: lightcyan;
        }
        #menu {
            text-align: center;
        }
    </style>
</head>
<body>
    <img src="logo.png" width="80">
    <h1>Otter Bay Campsite</h1>
    <div id="menu">
        <a href="index.html">Home</a>
        <a href="activities.html">Activities</a>
    </div>
    <p>Wake up beside the loch.</p>
    <div class="panel">
        <h2>Where to stay</h2>
        <p>Bring a tent or book a wooden pod.</p>
        <img src="loch.jpg" width="300">
        <ul>
            <li>Hot showers</li>
            <li>Small shop</li>
            <li>Dogs welcome</li>
        </ul>
    </div>
    <div class="panel">
        <h2>What to do</h2>
        <p>Swim, paddle and explore.</p>
        <p>Check the <a href="https://www.metoffice.gov.uk">weather forecast</a> first.</p>
    </div>
    <div class="panel">
        <h2>Dinner bell</h2>
        <audio controls>
            <source src="tune.mp3" type="audio/mpeg">
        </audio>
    </div>
</body>
</html>
===
<html>
<head>
    <title>Otter Bay</title>
    <style>
        body {
            background-color: ivory;
            font-family: Verdana;
        }
        h1 {
            color: darkgreen;
            font-size: 40px;
            text-align: center;
        }
        h2 {
            color: teal;
        }
        .panel {
            background-color: lightcyan;
        }
        #menu {
            text-align: center;
        }
    </style>
</head>
<body>
    <img src="logo.png" width="80">
    <h1>Otter Bay Campsite</h1>
    <div id="menu">
        <a href="index.html">Home</a>
        <a href="activities.html">Activities</a>
    </div>
    <p>Wake up beside the loch.</p>
    <div class="panel">
        <h2>Where to stay</h2>
        <p>Bring a tent or book a wooden pod.</p>
        <img src="loch.jpg" width="300"
             onmouseover="this.src='sunset.jpg'"
             onmouseout="this.src='loch.jpg'">
        <ul>
            <li>Hot showers</li>
            <li>Small shop</li>
            <li>Dogs welcome</li>
        </ul>
    </div>
    <div class="panel">
        <h2>What to do</h2>
        <p>Swim, paddle and explore.</p>
        <p>Check the <a href="https://www.metoffice.gov.uk">weather forecast</a> first.</p>
    </div>
    <div class="panel">
        <h2>Dinner bell</h2>
        <audio controls>
            <source src="tune.mp3" type="audio/mpeg">
        </audio>
    </div>
</body>
</html>
===
img[src="loch.jpg"][onmouseover] => Add an onmouseover event to the picture of the loch.
re:onmouseover\s*=\s*["']\s*this\.src\s*=\s*["']sunset\.jpg["'] => The onmouseover should set this.src to 'sunset.jpg'.
re:onmouseout\s*=\s*["']\s*this\.src\s*=\s*["']loch\.jpg["'] => The onmouseout should set this.src back to 'loch.jpg'.
:::
:::task web
!Extension
Make a "guess the picture" game with **two** pictures. Each one starts as ~logo.png~, which hides the answer. Pointing at the first shows ~dog.png~. Pointing at the second shows ~sunset.jpg~. Both hide again when the pointer leaves. Add a clue above each one.
===
<h1>Guess the picture</h1>

===
<h1>Guess the picture</h1>
<p>It barks.</p>
<img src="logo.png" width="200"
     onmouseover="this.src='dog.png'"
     onmouseout="this.src='logo.png'">
<p>It happens every evening.</p>
<img src="logo.png" width="200"
     onmouseover="this.src='sunset.jpg'"
     onmouseout="this.src='logo.png'">
===
img[src="logo.png"][onmouseover*="dog.png" i] => The first picture starts as logo.png and changes to dog.png.
img[src="logo.png"][onmouseover*="sunset.jpg" i] => The second picture starts as logo.png and changes to sunset.jpg.
img[onmouseover*="dog.png" i][onmouseout*="logo.png" i] => Hide the dog again with an onmouseout event.
img[onmouseover*="sunset.jpg" i][onmouseout*="logo.png" i] => Hide the sunset again with an onmouseout event.
re:<p[^>]*>\s*\S[^<]*</p\s*>[\s\S]*<p[^>]*>\s*\S[^<]*</p\s*> => Write a clue in a paragraph for each picture.
:::
:::quiz
?? When does onmouseover happen?
+ When the pointer moves onto the element
- When the mouse button is clicked twice
- When the page has finished loading
- When the pointer leaves the element
! onmouseout is the opposite.
?? What does ~this~ refer to in ~onmouseover="this.src='b.jpg'"~?
+ The element with the event on it
- The whole of the web page
- The mouse pointer on the screen
- The file called b.jpg
! It changes the source of that same image.
?? What happens if there is an onmouseover but no onmouseout?
+ The change stays after the pointer leaves
- The change never happens in the first place
- The page shows an error message
- The image is deleted
! Nothing tells the browser to change it back.
?? What is JavaScript used for on a web page?
+ Making it interactive
- Storing its images
- Naming the browser tab
- Encrypting its data
! HTML is the content, CSS is the style and JavaScript is the behaviour.
:::

# Mouse events: change the style | mouse-style | Change colours and sizes as people point
Events can do more than swap pictures. They can change how any element looks.
## Change the colour of text
To change how something looks, use ~this.style~, then the property.
:::web
<h1 onmouseover="this.style.color='red'"
    onmouseout="this.style.color='black'">Point at me</h1>
:::
In plain English: "When the pointer moves on, make the text colour of this heading red."
**Try it:** change ~red~ to ~blue~.
:::task web
!Choose the colour
Make this paragraph turn ~green~ when the pointer moves over it. Fill in the empty quotation marks.
===
<p onmouseover="this.style.color=''"
   onmouseout="this.style.color='black'">Is it safe to swim?</p>
===
<p onmouseover="this.style.color='green'"
   onmouseout="this.style.color='black'">Is it safe to swim?</p>
===
re:onmouseover\s*=\s*["']\s*this\.style\.color\s*=\s*["']green["'] => Type green between the single quotation marks after onmouseover.
p[onmouseout*="black" i] => Keep the onmouseout event.
:::
## Set the starting look with style
You have put CSS in ~<style>~ tags. You can also give **one** tag its own look, inside its opening tag, with the ~style~ attribute.
:::web
<p style="color: purple">Only I am purple.</p>
<p>I am not.</p>
:::
Read it from left to right:
- ~style=~ says "here is how this one tag looks".
- ~"color: purple"~ is a property, a colon and a value, just like a CSS rule. It needs no selector and no curly brackets.
It is handy here because an event often needs to know the look that it starts from.
:::task web
!Give it a starting colour
Use the ~style~ attribute to make this paragraph ~gray~.
===
<p>The shop is closed.</p>
===
<p style="color: gray">The shop is closed.</p>
===
p[style] => Add style="" inside the opening p tag, after a space.
re:<p[^>]*style\s*=\s*["']\s*color\s*:\s*gr[ae]y => Between the quotation marks, write the property, a colon and the value: color: gray
:::
## Names change a little
In CSS we write ~background-color~. In JavaScript, a hyphen would mean "take away", so the hyphen goes and the next letter becomes a **capital**.
| CSS | JavaScript |
| ~color~ | ~this.style.color~ |
| ~background-color~ | ~this.style.backgroundColor~ |
| ~font-size~ | ~this.style.fontSize~ |
:::sort CSS or JavaScript?
Where would you find each of these?
~background-color~ = CSS
~backgroundColor~ = JavaScript
~fontSize~ = JavaScript
~font-size~ = CSS
~text-align~ = CSS
:::
:::task web
!Light up the background
When the pointer moves over this paragraph, make its background ~yellow~. When it moves off, make it ~white~.
===
<p>Point here for good luck</p>
===
<p onmouseover="this.style.backgroundColor='yellow'"
   onmouseout="this.style.backgroundColor='white'">Point here for good luck</p>
===
p[onmouseover] => Add onmouseover= inside the opening p tag.
re:onmouseover\s*=\s*["']\s*this\.style\.(backgroundColor|background)\s*=\s*["']yellow["'] => Set this.style.backgroundColor to 'yellow'. There is no hyphen, and the C is a capital.
re:onmouseout\s*=\s*["']\s*this\.style\.(backgroundColor|background)\s*=\s*["']white["'] => Add an onmouseout event that sets it to 'white'.
:::
## Change the size
~fontSize~ needs ~px~ after the number, inside the quotation marks.
:::web
<p onmouseover="this.style.fontSize='32px'"
   onmouseout="this.style.fontSize='16px'">Read the small print</p>
:::
:::task web
!Grow and shrink
This heading starts at 30 pixels. Make it grow to ~50px~ when the pointer moves over it, and go back to ~30px~ when the pointer leaves.
===
<h2 style="font-size: 30px">Big news</h2>
===
<h2 style="font-size: 30px"
    onmouseover="this.style.fontSize='50px'"
    onmouseout="this.style.fontSize='30px'">Big news</h2>
===
re:onmouseover\s*=\s*["']\s*this\.style\.fontSize\s*=\s*["']50px["'] => Add an onmouseover event that sets this.style.fontSize to '50px'.
re:onmouseout\s*=\s*["']\s*this\.style\.fontSize\s*=\s*["']30px["'] => Add an onmouseout event that sets this.style.fontSize to '30px'.
:::
## Fix the bugs
:::task web
!Stuck on red
The heading should be navy, turn red as you point, then go back to navy. There are **two** mistakes.
===
<h1 style="color: navy"
    onmouseover="this.color='red'"
    onmouseover="this.style.color='navy'">Traffic light</h1>
===
<h1 style="color: navy"
    onmouseover="this.style.color='red'"
    onmouseout="this.style.color='navy'">Traffic light</h1>
===
re:onmouseover\s*=\s*["']\s*this\.style\.color\s*=\s*["']red["'] => Colour is part of the style. Look at what comes after this.
re:onmouseout\s*=\s*["']\s*this\.style\.color\s*=\s*["']navy["'] => The same event is used twice. Which event happens when the pointer leaves?
:::
## Finish your website
:::task web
!A lively heading
When the pointer moves over the main heading of Otter Bay, turn it ~orangered~. When it moves off, turn it back to ~darkgreen~.
===
<html>
<head>
    <title>Otter Bay</title>
    <style>
        body {
            background-color: ivory;
            font-family: Verdana;
        }
        h1 {
            color: darkgreen;
            font-size: 40px;
            text-align: center;
        }
        h2 {
            color: teal;
        }
        .panel {
            background-color: lightcyan;
        }
        #menu {
            text-align: center;
        }
    </style>
</head>
<body>
    <img src="logo.png" width="80">
    <h1>Otter Bay Campsite</h1>
    <div id="menu">
        <a href="index.html">Home</a>
        <a href="activities.html">Activities</a>
    </div>
    <p>Wake up beside the loch.</p>
    <div class="panel">
        <h2>Where to stay</h2>
        <p>Bring a tent or book a wooden pod.</p>
        <img src="loch.jpg" width="300"
             onmouseover="this.src='sunset.jpg'"
             onmouseout="this.src='loch.jpg'">
        <ul>
            <li>Hot showers</li>
            <li>Small shop</li>
            <li>Dogs welcome</li>
        </ul>
    </div>
    <div class="panel">
        <h2>What to do</h2>
        <p>Swim, paddle and explore.</p>
        <p>Check the <a href="https://www.metoffice.gov.uk">weather forecast</a> first.</p>
    </div>
    <div class="panel">
        <h2>Dinner bell</h2>
        <audio controls>
            <source src="tune.mp3" type="audio/mpeg">
        </audio>
    </div>
</body>
</html>
===
<html>
<head>
    <title>Otter Bay</title>
    <style>
        body {
            background-color: ivory;
            font-family: Verdana;
        }
        h1 {
            color: darkgreen;
            font-size: 40px;
            text-align: center;
        }
        h2 {
            color: teal;
        }
        .panel {
            background-color: lightcyan;
        }
        #menu {
            text-align: center;
        }
    </style>
</head>
<body>
    <img src="logo.png" width="80">
    <h1 onmouseover="this.style.color='orangered'"
        onmouseout="this.style.color='darkgreen'">Otter Bay Campsite</h1>
    <div id="menu">
        <a href="index.html">Home</a>
        <a href="activities.html">Activities</a>
    </div>
    <p>Wake up beside the loch.</p>
    <div class="panel">
        <h2>Where to stay</h2>
        <p>Bring a tent or book a wooden pod.</p>
        <img src="loch.jpg" width="300"
             onmouseover="this.src='sunset.jpg'"
             onmouseout="this.src='loch.jpg'">
        <ul>
            <li>Hot showers</li>
            <li>Small shop</li>
            <li>Dogs welcome</li>
        </ul>
    </div>
    <div class="panel">
        <h2>What to do</h2>
        <p>Swim, paddle and explore.</p>
        <p>Check the <a href="https://www.metoffice.gov.uk">weather forecast</a> first.</p>
    </div>
    <div class="panel">
        <h2>Dinner bell</h2>
        <audio controls>
            <source src="tune.mp3" type="audio/mpeg">
        </audio>
    </div>
</body>
</html>
===
h1[onmouseover] => Add the events inside the opening h1 tag.
h1[onmouseover*="this.style.color" i][onmouseover*="orangered" i] => The onmouseover should set this.style.color to 'orangered'.
h1[onmouseout*="this.style.color" i][onmouseout*="darkgreen" i] => The onmouseout should set this.style.color back to 'darkgreen'.
re:<a(\s[^>]*)?>\s*Home\s*</a\s*> => Leave the rest of the page as it was.
:::
Well done. You have built a complete web page: content in HTML, style in CSS and behaviour in JavaScript.
:::task web
!Extension
Make a quiz question with a hidden answer. White text on a white background cannot be seen. Write a question in one paragraph. Put the answer in a second paragraph. Use ~style~ to make it start ~white~. Turn it ~black~ when the pointer moves over it, and ~white~ again when the pointer leaves.
===
<p>What is the longest river in Scotland?</p>

===
<p>What is the longest river in Scotland?</p>
<p style="color: white"
   onmouseover="this.style.color='black'"
   onmouseout="this.style.color='white'">The Tay</p>
===
p:nth-of-type(2) => Add a second paragraph for the answer.
re:(style\s*=\s*["'][^"']*|{[^}]*)color\s*:\s*(white|#fff) => Make the answer start white. Add style="color: white" inside its opening p tag.
p[onmouseover*="this.style.color" i][onmouseover*="black" i] => Turn it black with an onmouseover event.
p[onmouseout*="this.style.color" i][onmouseout*="white" i] => Hide it again with an onmouseout event.
:::
:::quiz
?? Which code makes text blue when the pointer moves over it?
+ ~onmouseover="this.style.color='blue'"~
- ~onmouseover="this.src='blue'"~
- ~onmouseout="this.style.color='blue'"~
- ~onmouseover="color: blue;"~
! The style of this element is changed as the pointer moves on.
?? How is ~background-color~ written in JavaScript?
+ ~backgroundColor~
- ~background-color~
- ~background_color~
- ~BackgroundColour~
! The hyphen goes and the next letter is a capital.
?? A heading turns green when you point at it, but it never turns back. What is missing?
+ An onmouseout event
- A second onmouseover event
- A closing h1 tag
- An external stylesheet
! onmouseout happens when the pointer leaves.
?? Which can change when the pointer moves over an element?
+ Its colour, its size or its picture
- Only the picture that it shows
- Only the address of the page
- Nothing, unless it is clicked
! Use this.style for colour and size, and this.src for a picture.
:::

@Mini-projects
# Mini-project: skate park | project-skate | Build a complete page in six checked stages
You have learned every tag you need. This is like the web task in the assignment: you are given a problem and a design, and you build it. Each stage is checked, and you carry on from the last.
## The problem
The village of Kilbrae has a new skate park. The council wants a web page for it.
| End-user requirement | Functional requirement |
| Skaters want to know when it is open. | The page must state the opening times. |
| Parents want to book lessons for their children. | The page must have an internal link to a lessons page. |
| Visitors want to arrive by bike. | The page must have an external link to a cycle routes website. |
| Skaters want to see and hear the park. | The page must have a photo, and an audio file with controls. |
| New skaters want to know what to do first. | The page must have a numbered list of steps. |
## The design
Read it from top to bottom, as you would read a wireframe.
| Order | Item | Notes |
| 1 | Main heading | Kilbrae Skate Park. Purple, centred |
| 2 | Paragraph | Free to use, every day until dusk. |
| 3 | Links | Home, Lessons, Cycle routes |
| 4 | Section: The park at night | Photo ~sunset.jpg~, 280 wide. Audio ~tune.mp3~ |
| 5 | Section: Before you skate | Numbered list of three steps |
| | Whole page | Light yellow background, Arial |
:::sort Check the plan
Before you start, use the tables. Which part of the page meets each need?
A parent wants to book a lesson = Links
A skater wants to know the opening times = Paragraph
A beginner wants to know what to do first = Numbered list
A cyclist wants a route = Links
:::
## The page and its heading
:::task web
!Stage 1 (3 marks)
Add the title ~Kilbrae Skate Park~. In the body, add a main heading with the same words. Under it, add the paragraph: ~Free to use, every day until dusk.~
===
<html>
<head>

</head>
<body>

</body>
</html>
===
<html>
<head>
    <title>Kilbrae Skate Park</title>
</head>
<body>
    <h1>Kilbrae Skate Park</h1>
    <p>Free to use, every day until dusk.</p>
</body>
</html>
===
re:<head(\s[^>]*)?>[\s\S]*<title(\s[^>]*)?>[\s\S]*</head\s*> => Add a title inside the head.
re:<title(\s[^>]*)?>\s*Kilbrae\s+Skate\s+Park\s*</title\s*> => The title should be Kilbrae Skate Park.
re:<h1(\s[^>]*)?>\s*Kilbrae\s+Skate\s+Park\s*</h1\s*> => The main heading, an h1, should be Kilbrae Skate Park.
re:<p(\s[^>]*)?>\s*Free\s+to\s+use,\s+every\s+day\s+until\s+dusk\.\s*</p\s*> => Add the paragraph about opening times, exactly as in the design.
:::
## The links
:::task web
!Stage 2 (3 marks)
Under the paragraph, add a div with three links: ~Home~ to ~index.html~, ~Lessons~ to ~lessons.html~, and ~Cycle routes~ to ~https://www.sustrans.org.uk~
===
<html>
<head>
    <title>Kilbrae Skate Park</title>
</head>
<body>
    <h1>Kilbrae Skate Park</h1>
    <p>Free to use, every day until dusk.</p>
</body>
</html>
===
<html>
<head>
    <title>Kilbrae Skate Park</title>
</head>
<body>
    <h1>Kilbrae Skate Park</h1>
    <p>Free to use, every day until dusk.</p>
    <div>
        <a href="index.html">Home</a>
        <a href="lessons.html">Lessons</a>
        <a href="https://www.sustrans.org.uk">Cycle routes</a>
    </div>
</body>
</html>
===
div > a[href="index.html" i] => Add a div with a link to index.html.
re:<a(\s[^>]*)?>\s*Home\s*</a\s*> => The first link should say Home.
div > a[href="lessons.html" i] => Add a link to lessons.html in the div.
re:<a(\s[^>]*)?>\s*Lessons\s*</a\s*> => The second link should say Lessons.
div > a[href^="https://www.sustrans.org.uk" i] => The external link needs the full address, https://www.sustrans.org.uk
re:<a(\s[^>]*)?>\s*Cycle\s+routes\s*</a\s*> => The third link should say Cycle routes.
:::
## The photo and the sound
:::task web
!Stage 3 (4 marks)
Under the links, add a second div. It has a level 2 heading, ~The park at night~, the photo ~sunset.jpg~ at 280 wide, and an audio player with controls for ~tune.mp3~.
===
<html>
<head>
    <title>Kilbrae Skate Park</title>
</head>
<body>
    <h1>Kilbrae Skate Park</h1>
    <p>Free to use, every day until dusk.</p>
    <div>
        <a href="index.html">Home</a>
        <a href="lessons.html">Lessons</a>
        <a href="https://www.sustrans.org.uk">Cycle routes</a>
    </div>
</body>
</html>
===
<html>
<head>
    <title>Kilbrae Skate Park</title>
</head>
<body>
    <h1>Kilbrae Skate Park</h1>
    <p>Free to use, every day until dusk.</p>
    <div>
        <a href="index.html">Home</a>
        <a href="lessons.html">Lessons</a>
        <a href="https://www.sustrans.org.uk">Cycle routes</a>
    </div>
    <div>
        <h2>The park at night</h2>
        <img src="sunset.jpg" width="280">
        <audio controls>
            <source src="tune.mp3" type="audio/mpeg">
        </audio>
    </div>
</body>
</html>
===
re:<h2(\s[^>]*)?>\s*The\s+park\s+at\s+night\s*</h2\s*> => Add an h2 that says The park at night.
div > img[src="sunset.jpg"] => Add sunset.jpg inside the new div.
img[src="sunset.jpg"][width^="280"] => Set the width of the photo to 280.
div > audio[controls] => Add an audio player with controls.
audio source[src="tune.mp3"], audio[src="tune.mp3"] => The audio should play tune.mp3.
:::
## The steps
:::task web
!Stage 4 (3 marks)
Under that, add a third div. It has a level 2 heading, ~Before you skate~, and a **numbered** list: ~Put on your helmet~, ~Check your wheels~, ~Wait your turn~.
===
<html>
<head>
    <title>Kilbrae Skate Park</title>
</head>
<body>
    <h1>Kilbrae Skate Park</h1>
    <p>Free to use, every day until dusk.</p>
    <div>
        <a href="index.html">Home</a>
        <a href="lessons.html">Lessons</a>
        <a href="https://www.sustrans.org.uk">Cycle routes</a>
    </div>
    <div>
        <h2>The park at night</h2>
        <img src="sunset.jpg" width="280">
        <audio controls>
            <source src="tune.mp3" type="audio/mpeg">
        </audio>
    </div>
</body>
</html>
===
<html>
<head>
    <title>Kilbrae Skate Park</title>
</head>
<body>
    <h1>Kilbrae Skate Park</h1>
    <p>Free to use, every day until dusk.</p>
    <div>
        <a href="index.html">Home</a>
        <a href="lessons.html">Lessons</a>
        <a href="https://www.sustrans.org.uk">Cycle routes</a>
    </div>
    <div>
        <h2>The park at night</h2>
        <img src="sunset.jpg" width="280">
        <audio controls>
            <source src="tune.mp3" type="audio/mpeg">
        </audio>
    </div>
    <div>
        <h2>Before you skate</h2>
        <ol>
            <li>Put on your helmet</li>
            <li>Check your wheels</li>
            <li>Wait your turn</li>
        </ol>
    </div>
</body>
</html>
===
re:<h2(\s[^>]*)?>\s*Before\s+you\s+skate\s*</h2\s*> => Add an h2 that says Before you skate.
div > ol => The steps need numbers, so use the tag for an ordered list.
re:<li[^>]*>\s*Put on your helmet\s*</li\s*>\s*<li[^>]*>\s*Check your wheels\s*</li\s*>\s*<li[^>]*>\s*Wait your turn\s*</li\s*> => Add the three steps in the right order, each in its own li tags.
:::
## The style
:::task web
!Stage 5 (4 marks)
Add an internal stylesheet. The whole page has a ~lightyellow~ background and uses ~Arial~. The main heading is ~purple~ and in the ~center~.
===
<html>
<head>
    <title>Kilbrae Skate Park</title>
</head>
<body>
    <h1>Kilbrae Skate Park</h1>
    <p>Free to use, every day until dusk.</p>
    <div>
        <a href="index.html">Home</a>
        <a href="lessons.html">Lessons</a>
        <a href="https://www.sustrans.org.uk">Cycle routes</a>
    </div>
    <div>
        <h2>The park at night</h2>
        <img src="sunset.jpg" width="280">
        <audio controls>
            <source src="tune.mp3" type="audio/mpeg">
        </audio>
    </div>
    <div>
        <h2>Before you skate</h2>
        <ol>
            <li>Put on your helmet</li>
            <li>Check your wheels</li>
            <li>Wait your turn</li>
        </ol>
    </div>
</body>
</html>
===
<html>
<head>
    <title>Kilbrae Skate Park</title>
    <style>
        body {
            background-color: lightyellow;
            font-family: Arial;
        }
        h1 {
            color: purple;
            text-align: center;
        }
    </style>
</head>
<body>
    <h1>Kilbrae Skate Park</h1>
    <p>Free to use, every day until dusk.</p>
    <div>
        <a href="index.html">Home</a>
        <a href="lessons.html">Lessons</a>
        <a href="https://www.sustrans.org.uk">Cycle routes</a>
    </div>
    <div>
        <h2>The park at night</h2>
        <img src="sunset.jpg" width="280">
        <audio controls>
            <source src="tune.mp3" type="audio/mpeg">
        </audio>
    </div>
    <div>
        <h2>Before you skate</h2>
        <ol>
            <li>Put on your helmet</li>
            <li>Check your wheels</li>
            <li>Wait your turn</li>
        </ol>
    </div>
</body>
</html>
===
re:<head(\s[^>]*)?>[\s\S]*<style(\s[^>]*)?>[\s\S]*</head\s*> => Add style tags inside the head.
re:(^|[\s,}>;])body\s*(,[^{]*)?{[^}]*(?<![\w-])background-color\s*:\s*lightyellow(?![\w-]) => Give the body a background-color of lightyellow.
re:(^|[\s,}>;])body\s*(,[^{]*)?{[^}]*(?<![\w-])font-family\s*:\s*["']?Arial(?![\w-]) => Set the font-family of the body to Arial.
re:(^|[\s,}>;])h1\s*(,[^{]*)?{[^}]*(?<![\w-])color\s*:\s*purple(?![\w-]) => Make the h1 purple.
re:(^|[\s,}>;])h1\s*(,[^{]*)?{[^}]*(?<![\w-])text-align\s*:\s*center(?![\w-]) => Put the h1 in the center.
:::
## Test and evaluate
Look at your finished page and go back to the first table. Is every functional requirement met? Tick them off one at a time.
:::exam
The council adds a requirement: "Skaters must be able to watch a video of a trick." Evaluate whether your page is fit for purpose, now that this has been added. (2 marks)
===
It is not fit for purpose (1), because the page has a photo and an audio file but no video, so this requirement is not met (1).
:::
:::task web
!Extension
Meet the new requirement. In the **The park at night** div, under the audio, add a video player with controls, 280 wide, for ~trick.mp4~.
Then make the photo change to ~loch.jpg~ when the pointer moves over it, and back to ~sunset.jpg~ when it leaves.
===
<html>
<head>
    <title>Kilbrae Skate Park</title>
    <style>
        body {
            background-color: lightyellow;
            font-family: Arial;
        }
        h1 {
            color: purple;
            text-align: center;
        }
    </style>
</head>
<body>
    <h1>Kilbrae Skate Park</h1>
    <p>Free to use, every day until dusk.</p>
    <div>
        <a href="index.html">Home</a>
        <a href="lessons.html">Lessons</a>
        <a href="https://www.sustrans.org.uk">Cycle routes</a>
    </div>
    <div>
        <h2>The park at night</h2>
        <img src="sunset.jpg" width="280">
        <audio controls>
            <source src="tune.mp3" type="audio/mpeg">
        </audio>
    </div>
    <div>
        <h2>Before you skate</h2>
        <ol>
            <li>Put on your helmet</li>
            <li>Check your wheels</li>
            <li>Wait your turn</li>
        </ol>
    </div>
</body>
</html>
===
<html>
<head>
    <title>Kilbrae Skate Park</title>
    <style>
        body {
            background-color: lightyellow;
            font-family: Arial;
        }
        h1 {
            color: purple;
            text-align: center;
        }
    </style>
</head>
<body>
    <h1>Kilbrae Skate Park</h1>
    <p>Free to use, every day until dusk.</p>
    <div>
        <a href="index.html">Home</a>
        <a href="lessons.html">Lessons</a>
        <a href="https://www.sustrans.org.uk">Cycle routes</a>
    </div>
    <div>
        <h2>The park at night</h2>
        <img src="sunset.jpg" width="280"
             onmouseover="this.src='loch.jpg'"
             onmouseout="this.src='sunset.jpg'">
        <audio controls>
            <source src="tune.mp3" type="audio/mpeg">
        </audio>
        <video width="280" controls>
            <source src="trick.mp4" type="video/mp4">
        </video>
    </div>
    <div>
        <h2>Before you skate</h2>
        <ol>
            <li>Put on your helmet</li>
            <li>Check your wheels</li>
            <li>Wait your turn</li>
        </ol>
    </div>
</body>
</html>
===
div > video[controls] => Add a video player with controls.
video[width^="280"] => Set the width of the video to 280.
video source[src="trick.mp4" i], video[src="trick.mp4" i] => The video should play trick.mp4.
img[src="sunset.jpg"][onmouseover*="this.src" i][onmouseover*="loch.jpg" i] => Add an onmouseover event to the photo.
img[src="sunset.jpg"][onmouseout*="this.src" i][onmouseout*="sunset.jpg" i] => Add an onmouseout event that puts the photo back.
:::
:::quiz
?? Which link on this page is external?
+ Cycle routes
- Home
- Lessons
- None of them
! It goes to a different website, so it needs an absolute address.
?? Why is the list on this page an ordered list?
+ The steps are done in order
- There are three items in it
- It is inside a div
- It has a heading above it
! The order matters, so the items need numbers.
?? What should you use to check that the layout is right?
+ The wireframe or design
- The size of the files
- The title of the page
- Another website
! The finished page should match its design.
?? What do you compare with the page to decide if it is fit for purpose?
+ The requirements
- The number of tags
- The file formats
- The indentation
! It is fit for purpose if it meets every requirement.
:::

# Mini-project: dog show, part 1 | project-dogs | Add links and style to a page for a client
In the assignment you are often given a page that is partly made. This client has started, and you have to finish it.
## The problem
**Paws in the Park** is a small dog show. The organiser has written the words, but the page is plain and has no links.
| Requirement | Type |
| Dog owners want to find out how to enter. | End-user |
| The page must link to ~index.html~ and ~enter.html~. | Functional |
| The three events must stand out from the other text. | Functional |
| The note about the shelter must look different from everything else. | Functional |
| The picture must react when a visitor points at it. | Functional |
:::nav
First, the structure. The Home page and the Enter page link to each other. The Enter page also links to an external map site.
pages: Home, Enter, Map (external)
links: Home>Enter, Enter>Home, Enter>Map (external)
:::
## The style guide
| What | Style |
| Whole page | ~honeydew~ background, ~Verdana~ |
| Main heading | ~darkslateblue~, 38 pixels, centred |
| Each event | ~gold~ background |
| Shelter note | ~darkred~, centred |
:::sort Plan the selectors
Which kind of selector does each part of the style guide need?
The whole page = Element
The main heading, the only h1 = Element
The three events, but no other paragraphs = Class
The one note about the shelter = ID
:::
## Add the links
:::task web
!Stage 1 (2 marks)
Under the h1, add a div with two links: ~Home~ to ~index.html~ and ~Enter your dog~ to ~enter.html~.
===
<html>
<head>
    <title>Paws in the Park</title>
    <style>

    </style>
</head>
<body>
    <h1>Paws in the Park</h1>
    <p>The friendliest dog show in town.</p>
    <img src="dog.png" width="240">
    <h2>Classes</h2>
    <p>Waggiest tail, 11 am</p>
    <p>Best trick, 12 noon</p>
    <p>Fastest snack, 1 pm</p>
    <p>All money raised goes to the dog shelter.</p>
</body>
</html>
===
<html>
<head>
    <title>Paws in the Park</title>
    <style>

    </style>
</head>
<body>
    <h1>Paws in the Park</h1>
    <div>
        <a href="index.html">Home</a>
        <a href="enter.html">Enter your dog</a>
    </div>
    <p>The friendliest dog show in town.</p>
    <img src="dog.png" width="240">
    <h2>Classes</h2>
    <p>Waggiest tail, 11 am</p>
    <p>Best trick, 12 noon</p>
    <p>Fastest snack, 1 pm</p>
    <p>All money raised goes to the dog shelter.</p>
</body>
</html>
===
div > a[href="index.html" i] => Add a div with a link to index.html.
re:<a(\s[^>]*)?>\s*Home\s*</a\s*> => The first link should say Home.
div > a[href="enter.html" i] => Add a link to enter.html in the same div.
re:<a(\s[^>]*)?>\s*Enter\s+your\s+dog\s*</a\s*> => The second link should say Enter your dog.
:::
## Style the page and heading
:::task web
!Stage 2 (4 marks)
Write rules for the **whole page** and the **main heading**, using the style guide.
===
<html>
<head>
    <title>Paws in the Park</title>
    <style>

    </style>
</head>
<body>
    <h1>Paws in the Park</h1>
    <div>
        <a href="index.html">Home</a>
        <a href="enter.html">Enter your dog</a>
    </div>
    <p>The friendliest dog show in town.</p>
    <img src="dog.png" width="240">
    <h2>Classes</h2>
    <p>Waggiest tail, 11 am</p>
    <p>Best trick, 12 noon</p>
    <p>Fastest snack, 1 pm</p>
    <p>All money raised goes to the dog shelter.</p>
</body>
</html>
===
<html>
<head>
    <title>Paws in the Park</title>
    <style>
        body {
            background-color: honeydew;
            font-family: Verdana;
        }
        h1 {
            color: darkslateblue;
            font-size: 38px;
            text-align: center;
        }
    </style>
</head>
<body>
    <h1>Paws in the Park</h1>
    <div>
        <a href="index.html">Home</a>
        <a href="enter.html">Enter your dog</a>
    </div>
    <p>The friendliest dog show in town.</p>
    <img src="dog.png" width="240">
    <h2>Classes</h2>
    <p>Waggiest tail, 11 am</p>
    <p>Best trick, 12 noon</p>
    <p>Fastest snack, 1 pm</p>
    <p>All money raised goes to the dog shelter.</p>
</body>
</html>
===
re:(^|[\s,}>;])body\s*(,[^{]*)?{[^}]*(?<![\w-])background-color\s*:\s*honeydew(?![\w-]) => The page needs a honeydew background.
re:(^|[\s,}>;])body\s*(,[^{]*)?{[^}]*(?<![\w-])font-family\s*:\s*["']?Verdana(?![\w-]) => The page should use Verdana.
re:(^|[\s,}>;])h1\s*(,[^{]*)?{[^}]*(?<![\w-])color\s*:\s*darkslateblue(?![\w-]) => The h1 should be darkslateblue.
re:(^|[\s,}>;])h1\s*(,[^{]*)?{[^}]*(?<![\w-])font-size\s*:\s*38px(?![\w-]) => The h1 should be 38 pixels.
re:(^|[\s,}>;])h1\s*(,[^{]*)?{[^}]*(?<![\w-])text-align\s*:\s*center(?![\w-]) => The h1 should be in the center.
:::
## Make the events stand out
:::task web
!Stage 3 (3 marks)
Write a rule for a class called ~event~. Use the class on the three events, and on nothing else.
===
<html>
<head>
    <title>Paws in the Park</title>
    <style>
        body {
            background-color: honeydew;
            font-family: Verdana;
        }
        h1 {
            color: darkslateblue;
            font-size: 38px;
            text-align: center;
        }
    </style>
</head>
<body>
    <h1>Paws in the Park</h1>
    <div>
        <a href="index.html">Home</a>
        <a href="enter.html">Enter your dog</a>
    </div>
    <p>The friendliest dog show in town.</p>
    <img src="dog.png" width="240">
    <h2>Classes</h2>
    <p>Waggiest tail, 11 am</p>
    <p>Best trick, 12 noon</p>
    <p>Fastest snack, 1 pm</p>
    <p>All money raised goes to the dog shelter.</p>
</body>
</html>
===
<html>
<head>
    <title>Paws in the Park</title>
    <style>
        body {
            background-color: honeydew;
            font-family: Verdana;
        }
        h1 {
            color: darkslateblue;
            font-size: 38px;
            text-align: center;
        }
        .event {
            background-color: gold;
        }
    </style>
</head>
<body>
    <h1>Paws in the Park</h1>
    <div>
        <a href="index.html">Home</a>
        <a href="enter.html">Enter your dog</a>
    </div>
    <p>The friendliest dog show in town.</p>
    <img src="dog.png" width="240">
    <h2>Classes</h2>
    <p class="event">Waggiest tail, 11 am</p>
    <p class="event">Best trick, 12 noon</p>
    <p class="event">Fastest snack, 1 pm</p>
    <p>All money raised goes to the dog shelter.</p>
</body>
</html>
===
re:(^|[\s,}>;])\.event\s*(,[^{]*)?{[^}]*(?<![\w-])background-color\s*:\s*gold(?![\w-]) => Write a rule for .event with a gold background-color.
re:<p[^>]*class\s*=\s*["']?event[^>]*>\s*Waggiest => Add the class to the waggiest tail paragraph.
re:<p[^>]*class\s*=\s*["']?event[^>]*>\s*Best => Add the class to the best trick paragraph.
re:<p[^>]*class\s*=\s*["']?event[^>]*>\s*Fastest => Add the class to the fastest snack paragraph.
p:nth-of-type(1):not(.event) => The first paragraph is not an event.
p:last-of-type:not(.event) => The note about the shelter is not an event.
:::
## The one special note
:::task web
!Stage 4 (3 marks)
Give the last paragraph the ID ~charity~, and write its rule from the style guide.
===
<html>
<head>
    <title>Paws in the Park</title>
    <style>
        body {
            background-color: honeydew;
            font-family: Verdana;
        }
        h1 {
            color: darkslateblue;
            font-size: 38px;
            text-align: center;
        }
        .event {
            background-color: gold;
        }
    </style>
</head>
<body>
    <h1>Paws in the Park</h1>
    <div>
        <a href="index.html">Home</a>
        <a href="enter.html">Enter your dog</a>
    </div>
    <p>The friendliest dog show in town.</p>
    <img src="dog.png" width="240">
    <h2>Classes</h2>
    <p class="event">Waggiest tail, 11 am</p>
    <p class="event">Best trick, 12 noon</p>
    <p class="event">Fastest snack, 1 pm</p>
    <p>All money raised goes to the dog shelter.</p>
</body>
</html>
===
<html>
<head>
    <title>Paws in the Park</title>
    <style>
        body {
            background-color: honeydew;
            font-family: Verdana;
        }
        h1 {
            color: darkslateblue;
            font-size: 38px;
            text-align: center;
        }
        .event {
            background-color: gold;
        }
        #charity {
            color: darkred;
            text-align: center;
        }
    </style>
</head>
<body>
    <h1>Paws in the Park</h1>
    <div>
        <a href="index.html">Home</a>
        <a href="enter.html">Enter your dog</a>
    </div>
    <p>The friendliest dog show in town.</p>
    <img src="dog.png" width="240">
    <h2>Classes</h2>
    <p class="event">Waggiest tail, 11 am</p>
    <p class="event">Best trick, 12 noon</p>
    <p class="event">Fastest snack, 1 pm</p>
    <p id="charity">All money raised goes to the dog shelter.</p>
</body>
</html>
===
p#charity:last-of-type => Add id="charity" to the last paragraph.
re:(^|[\s,}>;])#charity\s*(,[^{]*)?{[^}]*(?<![\w-])color\s*:\s*darkred(?![\w-]) => Write a rule for #charity that sets the color to darkred.
re:(^|[\s,}>;])#charity\s*(,[^{]*)?{[^}]*(?<![\w-])text-align\s*:\s*center(?![\w-]) => Put the note in the center.
:::
:::task web
!Extension
The client wants the word **Classes** to match the main heading. Write one more rule that makes every h2 ~darkslateblue~.
===
<html>
<head>
    <title>Paws in the Park</title>
    <style>
        body {
            background-color: honeydew;
            font-family: Verdana;
        }
        h1 {
            color: darkslateblue;
            font-size: 38px;
            text-align: center;
        }
        .event {
            background-color: gold;
        }
        #charity {
            color: darkred;
            text-align: center;
        }
    </style>
</head>
<body>
    <h1>Paws in the Park</h1>
    <div>
        <a href="index.html">Home</a>
        <a href="enter.html">Enter your dog</a>
    </div>
    <p>The friendliest dog show in town.</p>
    <img src="dog.png" width="240">
    <h2>Classes</h2>
    <p class="event">Waggiest tail, 11 am</p>
    <p class="event">Best trick, 12 noon</p>
    <p class="event">Fastest snack, 1 pm</p>
    <p id="charity">All money raised goes to the dog shelter.</p>
</body>
</html>
===
<html>
<head>
    <title>Paws in the Park</title>
    <style>
        body {
            background-color: honeydew;
            font-family: Verdana;
        }
        h1 {
            color: darkslateblue;
            font-size: 38px;
            text-align: center;
        }
        h2 {
            color: darkslateblue;
        }
        .event {
            background-color: gold;
        }
        #charity {
            color: darkred;
            text-align: center;
        }
    </style>
</head>
<body>
    <h1>Paws in the Park</h1>
    <div>
        <a href="index.html">Home</a>
        <a href="enter.html">Enter your dog</a>
    </div>
    <p>The friendliest dog show in town.</p>
    <img src="dog.png" width="240">
    <h2>Classes</h2>
    <p class="event">Waggiest tail, 11 am</p>
    <p class="event">Best trick, 12 noon</p>
    <p class="event">Fastest snack, 1 pm</p>
    <p id="charity">All money raised goes to the dog shelter.</p>
</body>
</html>
===
re:(^|[\s,}>;])h2\s*(,[^{]*)?{[^}]*(?<![\w-])color\s*:\s*darkslateblue => Write a rule with the selector h2 that sets the color to darkslateblue.
p#charity => Keep the rest of the page as it was.
:::
:::quiz
?? Why was a class used for the three events?
+ Several elements share the same style
- Only one element needs the style
- Every paragraph needs the style
- A class works without any CSS
! A class can be used as many times as you like.
?? Why was an ID used for the shelter note?
+ It is the only one of its kind on the page
- It is the last thing on the page
- It has more words than the others
- It is about money
! An ID names one element.
?? The selector ~.charity~ is used, but the HTML says ~id="charity"~. What happens?
+ The rule does not affect the note
- The note is styled twice
- The page does not load
- Every paragraph is styled
! A full stop looks for a class. An ID needs a hash.
?? What does "Enter your dog" need so that it takes visitors to ~enter.html~?
+ An anchor tag with an href
- A link tag with a rel
- An image tag with a src
- A div with an ID
! Links that people click use the a tag.
:::

# Mini-project: dog show, part 2 | project-dogs-2 | Add an event, fix a broken copy and move the style out
The client likes your page. Three requirements are left.
- The picture must react when a visitor points at it.
- Dog owners must be able to see how to enter, step by step.
- The style must be ready for more pages.
## Make the picture react
:::task web
!Stage 1 (2 marks)
When the pointer moves over ~dog.png~, show ~logo.png~. When it moves off, show ~dog.png~ again.
===
<html>
<head>
    <title>Paws in the Park</title>
    <style>
        body {
            background-color: honeydew;
            font-family: Verdana;
        }
        h1 {
            color: darkslateblue;
            font-size: 38px;
            text-align: center;
        }
        .event {
            background-color: gold;
        }
        #charity {
            color: darkred;
            text-align: center;
        }
    </style>
</head>
<body>
    <h1>Paws in the Park</h1>
    <div>
        <a href="index.html">Home</a>
        <a href="enter.html">Enter your dog</a>
    </div>
    <p>The friendliest dog show in town.</p>
    <img src="dog.png" width="240">
    <h2>Classes</h2>
    <p class="event">Waggiest tail, 11 am</p>
    <p class="event">Best trick, 12 noon</p>
    <p class="event">Fastest snack, 1 pm</p>
    <p id="charity">All money raised goes to the dog shelter.</p>
</body>
</html>
===
<html>
<head>
    <title>Paws in the Park</title>
    <style>
        body {
            background-color: honeydew;
            font-family: Verdana;
        }
        h1 {
            color: darkslateblue;
            font-size: 38px;
            text-align: center;
        }
        .event {
            background-color: gold;
        }
        #charity {
            color: darkred;
            text-align: center;
        }
    </style>
</head>
<body>
    <h1>Paws in the Park</h1>
    <div>
        <a href="index.html">Home</a>
        <a href="enter.html">Enter your dog</a>
    </div>
    <p>The friendliest dog show in town.</p>
    <img src="dog.png" width="240"
         onmouseover="this.src='logo.png'"
         onmouseout="this.src='dog.png'">
    <h2>Classes</h2>
    <p class="event">Waggiest tail, 11 am</p>
    <p class="event">Best trick, 12 noon</p>
    <p class="event">Fastest snack, 1 pm</p>
    <p id="charity">All money raised goes to the dog shelter.</p>
</body>
</html>
===
img[src="dog.png"][onmouseover*="this.src" i][onmouseover*="logo.png" i] => Add an onmouseover event that sets this.src to 'logo.png'.
img[src="dog.png"][onmouseout*="this.src" i][onmouseout*="dog.png" i] => Add an onmouseout event that sets this.src back to 'dog.png'.
:::
## Show people how to enter
:::task web
!Stage 2 (3 marks)
Above the note about the shelter, add a level 2 heading, ~How to enter~, and a **numbered** list: ~Fill in the form~, ~Pay two pounds~, ~Brush your dog~.
===
<html>
<head>
    <title>Paws in the Park</title>
    <style>
        body {
            background-color: honeydew;
            font-family: Verdana;
        }
        h1 {
            color: darkslateblue;
            font-size: 38px;
            text-align: center;
        }
        .event {
            background-color: gold;
        }
        #charity {
            color: darkred;
            text-align: center;
        }
    </style>
</head>
<body>
    <h1>Paws in the Park</h1>
    <div>
        <a href="index.html">Home</a>
        <a href="enter.html">Enter your dog</a>
    </div>
    <p>The friendliest dog show in town.</p>
    <img src="dog.png" width="240"
         onmouseover="this.src='logo.png'"
         onmouseout="this.src='dog.png'">
    <h2>Classes</h2>
    <p class="event">Waggiest tail, 11 am</p>
    <p class="event">Best trick, 12 noon</p>
    <p class="event">Fastest snack, 1 pm</p>
    <p id="charity">All money raised goes to the dog shelter.</p>
</body>
</html>
===
<html>
<head>
    <title>Paws in the Park</title>
    <style>
        body {
            background-color: honeydew;
            font-family: Verdana;
        }
        h1 {
            color: darkslateblue;
            font-size: 38px;
            text-align: center;
        }
        .event {
            background-color: gold;
        }
        #charity {
            color: darkred;
            text-align: center;
        }
    </style>
</head>
<body>
    <h1>Paws in the Park</h1>
    <div>
        <a href="index.html">Home</a>
        <a href="enter.html">Enter your dog</a>
    </div>
    <p>The friendliest dog show in town.</p>
    <img src="dog.png" width="240"
         onmouseover="this.src='logo.png'"
         onmouseout="this.src='dog.png'">
    <h2>Classes</h2>
    <p class="event">Waggiest tail, 11 am</p>
    <p class="event">Best trick, 12 noon</p>
    <p class="event">Fastest snack, 1 pm</p>
    <h2>How to enter</h2>
    <ol>
        <li>Fill in the form</li>
        <li>Pay two pounds</li>
        <li>Brush your dog</li>
    </ol>
    <p id="charity">All money raised goes to the dog shelter.</p>
</body>
</html>
===
re:<h2[^>]*>\s*How\s+to\s+enter\s*</h2\s*> => Add an h2 that says How to enter.
ol => The steps need numbers. Which tag makes an ordered list?
re:<li[^>]*>\s*Fill in the form\s*</li\s*>\s*<li[^>]*>\s*Pay two pounds\s*</li\s*>\s*<li[^>]*>\s*Brush your dog\s*</li\s*> => Add the three steps in order, each in its own li tags.
re:</ol\s*>[\s\S]*id\s*=\s*["']?charity => The list goes above the note about the shelter.
:::
## Fix someone else's version
:::task web
!Stage 3 (3 marks)
A helper edited the page and broke it. The heading takes over the page, the link to enter does not work and the shelter note has lost its style. Find the **three** mistakes.
===
<html>
<head>
    <title>Paws in the Park</title>
    <style>
        body {
            background-color: honeydew;
            font-family: Verdana;
        }
        h1 {
            color: darkslateblue;
            font-size: 38px;
            text-align: center;
        }
        .event {
            background-color: gold;
        }
        .charity {
            color: darkred;
            text-align: center;
        }
    </style>
</head>
<body>
    <h1>Paws in the Park<h1>
    <div>
        <a href="index.html">Home</a>
        <a href="entre.html">Enter your dog</a>
    </div>
    <p>The friendliest dog show in town.</p>
    <img src="dog.png" width="240"
         onmouseover="this.src='logo.png'"
         onmouseout="this.src='dog.png'">
    <h2>Classes</h2>
    <p class="event">Waggiest tail, 11 am</p>
    <p class="event">Best trick, 12 noon</p>
    <p class="event">Fastest snack, 1 pm</p>
    <p id="charity">All money raised goes to the dog shelter.</p>
</body>
</html>
===
<html>
<head>
    <title>Paws in the Park</title>
    <style>
        body {
            background-color: honeydew;
            font-family: Verdana;
        }
        h1 {
            color: darkslateblue;
            font-size: 38px;
            text-align: center;
        }
        .event {
            background-color: gold;
        }
        #charity {
            color: darkred;
            text-align: center;
        }
    </style>
</head>
<body>
    <h1>Paws in the Park</h1>
    <div>
        <a href="index.html">Home</a>
        <a href="enter.html">Enter your dog</a>
    </div>
    <p>The friendliest dog show in town.</p>
    <img src="dog.png" width="240"
         onmouseover="this.src='logo.png'"
         onmouseout="this.src='dog.png'">
    <h2>Classes</h2>
    <p class="event">Waggiest tail, 11 am</p>
    <p class="event">Best trick, 12 noon</p>
    <p class="event">Fastest snack, 1 pm</p>
    <p id="charity">All money raised goes to the dog shelter.</p>
</body>
</html>
===
re:<h1(\s[^>]*)?>\s*Paws\s+in\s+the\s+Park\s*</h1\s*> => The h1 is never closed. Look for a missing slash.
a[href="enter.html" i] => Check the spelling of the file name in the second link. It should be enter.html.
re:(^|[\s,}>;])#charity\s*(,[^{]*)?{[^}]*(?<![\w-])color\s*:\s*darkred(?![\w-]) => The note has an ID, so which symbol should its selector start with?
p#charity => Leave the ID on the last paragraph.
:::
## Plan for more pages
:::exam
The dog show site will soon have eight pages. Describe one change to how the CSS is stored that would help to keep the pages consistent, and explain why. (2 marks)
===
Move the rules to an external stylesheet and link every page to it (1). All of the pages then use the same rules, so a change to one file updates them all (1).
:::
:::task web
!Extension
The site is growing, so move the style out. Replace the internal stylesheet with a link to an external one called ~show.css~. The page will look plain here, because that file does not exist.
===
<html>
<head>
    <title>Paws in the Park</title>
    <style>
        body {
            background-color: honeydew;
            font-family: Verdana;
        }
        h1 {
            color: darkslateblue;
            font-size: 38px;
            text-align: center;
        }
        .event {
            background-color: gold;
        }
        #charity {
            color: darkred;
            text-align: center;
        }
    </style>
</head>
<body>
    <h1>Paws in the Park</h1>
    <div>
        <a href="index.html">Home</a>
        <a href="enter.html">Enter your dog</a>
    </div>
    <p>The friendliest dog show in town.</p>
    <img src="dog.png" width="240"
         onmouseover="this.src='logo.png'"
         onmouseout="this.src='dog.png'">
    <h2>Classes</h2>
    <p class="event">Waggiest tail, 11 am</p>
    <p class="event">Best trick, 12 noon</p>
    <p class="event">Fastest snack, 1 pm</p>
    <p id="charity">All money raised goes to the dog shelter.</p>
</body>
</html>
===
<html>
<head>
    <title>Paws in the Park</title>
    <link rel="stylesheet" href="show.css">
</head>
<body>
    <h1>Paws in the Park</h1>
    <div>
        <a href="index.html">Home</a>
        <a href="enter.html">Enter your dog</a>
    </div>
    <p>The friendliest dog show in town.</p>
    <img src="dog.png" width="240"
         onmouseover="this.src='logo.png'"
         onmouseout="this.src='dog.png'">
    <h2>Classes</h2>
    <p class="event">Waggiest tail, 11 am</p>
    <p class="event">Best trick, 12 noon</p>
    <p class="event">Fastest snack, 1 pm</p>
    <p id="charity">All money raised goes to the dog shelter.</p>
</body>
</html>
===
re:^(?![\s\S]*<style)[\s\S]*$ => Delete the whole internal stylesheet, including both style tags.
link[rel="stylesheet" i][href="show.css" i] => Add a link tag for show.css.
re:<head(\s[^>]*)?>[\s\S]*<link(\s[^>]*)?>[\s\S]*</head\s*> => Put the link tag inside the head.
p.event => Keep the classes in the HTML. The rules in show.css need them.
p#charity => Keep the ID in the HTML.
:::
:::quiz
?? The picture changes when you point at it but does not change back. Which part is missing?
+ The onmouseout event
- The onmouseover event
- The src attribute
- The closing img tag
! onmouseout happens when the pointer leaves the picture.
?? Why does "How to enter" use ~<ol>~ and not ~<ul>~?
+ The steps have an order
- There are only three steps
- The items are short
- It is inside the body
! A numbered list shows what to do first.
?? You move the rules to ~show.css~. What must stay in the HTML?
+ The class and ID names
- The style tags
- The curly brackets
- The font-family line
! The rules use those names to find the right elements.
?? A page has an h1 tag with no closing slash: ~<h1>Paws<h1>~. What will you see?
+ The text after it is also very large
- The heading disappears from the page
- The browser shows an error message
- The browser tab has no name
! The browser thinks that the heading carries on.
:::

@Testing and evaluation
# Testing a website | testing | Check every link, picture and style on purpose
Your website is built. Before anyone else sees it, check every part of it on purpose.
## What to test
- Does each page **match the wireframe**?
- Do all of the **links** go to the right place, and does the navigation work?
- Do the **images, audio and video** display and play correctly?
- Is the site **consistent**, with the same fonts, colours and layout on each page?
:::sort What are you testing?
Match each action to the kind of test.
Clicking Activities to see which page opens = Links
Pressing play on the dinner bell = Media
Holding the paper sketch beside the screen = Matches the wireframe
Checking that every page has the same font = Consistency
Seeing whether the logo appears = Media
:::
## Write down what should happen
Decide what you **expect** before you test. Then write what **actually** happened. If they are different, you have found a bug.
| Test | Expected | Actual |
| Click Activities | ~activities.html~ opens | "Page not found" |
| Press play on the dinner bell | The sound plays | The sound plays |
| Point at the loch | The sunset appears | Nothing changes |
:::sort Pass or fail?
Compare the expected and actual results in the table, and in these new tests.
Click Activities = Fail
Press play on the dinner bell = Pass
Point at the loch = Fail
Expected: heading is green. Actual: heading is black = Fail
Expected: three list items. Actual: three list items = Pass
:::
## From symptom to cause
A good tester asks "what do I see?", then "which part of the code does that?"
| What you see | Check this first |
| A link goes to "Page not found" | The spelling of the ~href~ |
| A picture is missing | The ~src~: name, folder and ending |
| There is no play button | The word ~controls~ |
| All of the text is huge | An ~h1~ that is not closed |
| A style does not work | The spelling, the colon, and the ~.~ or ~#~ |
:::task web
!Broken link
Test: click the link. Expected: ~trails.html~ opens. Actual: page not found. Fix it.
===
<h1>Forest Park</h1>
<p>See our <a href="trials.html">trails</a></p>
===
<h1>Forest Park</h1>
<p>See our <a href="trails.html">trails</a></p>
===
a[href="trails.html" i] => Compare the href with the name of the page, letter by letter.
:::
:::task web
!Three bugs
Show ~loch.jpg~, close the ~h1~, and make the link go to ~trails.html~. Fix one bug, press **Show page**, then look for the next.
===
<body>
    <h1>Forest Park<h1>
    <img src="lock.jpg" width="240">
    <p>See our <a src="trails.html">trails</a></p>
</body>
===
<body>
    <h1>Forest Park</h1>
    <img src="loch.jpg" width="240">
    <p>See our <a href="trails.html">trails</a></p>
</body>
===
re:<h1(\s[^>]*)?>\s*Forest\s+Park\s*</h1\s*> => The h1 needs a proper closing tag, with a slash.
img[src="loch.jpg"] => Check the spelling of the image file name.
a[href="trails.html" i] => A link uses href, not src.
:::
:::task web
!Style bugs
The heading should be navy and centred. The notice should have a pink background. There are **three** mistakes in the CSS.
===
<html>
<head>
    <style>
        h1 {
            color: navy
            text-align: center;
        }
        .notice {
            background: color: pink;
        }
    </style>
</head>
<body>
    <h1>Boat trips</h1>
    <p id="notice">No boats on Monday.</p>
</body>
</html>
===
<html>
<head>
    <style>
        h1 {
            color: navy;
            text-align: center;
        }
        #notice {
            background-color: pink;
        }
    </style>
</head>
<body>
    <h1>Boat trips</h1>
    <p id="notice">No boats on Monday.</p>
</body>
</html>
===
re:h1\s*{[^}]*color\s*:\s*navy\s*; => Something is missing from the end of the color line.
re:(^|[\s,}>;])h1\s*(,[^{]*)?{[^}]*(?<![\w-])text-align\s*:\s*center(?![\w-]) => Keep the text-align line.
re:background-color\s*:\s*pink => Look at how background-color is written.
re:(#notice\s*{[\s\S]*id\s*=\s*["']?notice|\.notice\s*{[\s\S]*class\s*=\s*["']?notice) => The notice has an ID. Does its selector start with the right symbol?
:::
:::task web
!Extension
This time you are not told how many bugs there are. The page should have a brown heading, a picture of a dog 200 wide, a sound that visitors can play and a link to ~index.html~.
===
<html>
<head>
    <style>
        h1 {
            color; brown;
        }
    </style>
</head>
<body>
    <h1>Meet Haggis</h1>
    <img src="dog.png" widht="200">
    <audio controls>
        <source src="tune.mp4" type="audio/mpeg">
    </audio>
    <a href="index.htm">Home</a>
</body>
</html>
===
<html>
<head>
    <style>
        h1 {
            color: brown;
        }
    </style>
</head>
<body>
    <h1>Meet Haggis</h1>
    <img src="dog.png" width="200">
    <audio controls>
        <source src="tune.mp3" type="audio/mpeg">
    </audio>
    <a href="index.html">Home</a>
</body>
</html>
===
re:h1\s*{[^}]*(?<![\w-])color\s*:\s*brown => The heading is not brown. Look at the punctuation in its rule.
img[src="dog.png"][width^="200"] => The picture is the wrong size. Read the attribute after src letter by letter.
audio[controls] source[src="tune.mp3"], audio[controls][src="tune.mp3"] => The sound does not play. Look at the ending of its file name.
a[href="index.html" i] => The link opens "Page not found". Look at the ending of its address.
:::
:::quiz
?? What should a finished page be compared with?
+ Its wireframe
- Another website
- Its file size
- The browser
! The page should match the design.
?? A link shows "Page not found". What should you check first?
+ The href of the link
- The background colour
- The size of the image
- The title tag
! The address is probably spelled wrong or points to the wrong folder.
?? One page uses a different font from the rest. What is the problem?
+ The site is not consistent
- The site has a broken link
- The site breaks copyright law
- The site is not encrypted
! An external stylesheet would help to fix this.
?? When should you write down the expected result?
+ Before you do the test
- After you do the test
- Only if the test fails
- Only if the test passes
! Then you are not tempted to change your mind about what should happen.
:::

# Evaluating a website | evaluation | Is it fit for purpose?
Testing asks "does it work?" **Evaluation** asks "does it do the job that people asked for?"
## Go back to the requirements
The exam calls this **fitness for purpose**. A website is **fit for purpose** if it meets **all** of its end-user and functional requirements. Go back to the list from the analysis stage and check each one.
:::sort Is the requirement met?
Think about the Otter Bay page that you built.
The page must show a photo of the loch = Met
Visitors want to hear the dinner bell = Met
The page must have a video of the pods = Not met
The page must link to a weather website = Met
The page must show a map = Not met
:::
## Meet a missing requirement
If a requirement is not met, change the page until it is.
:::task web
!Every page needs a way home
Requirement: "Every page must link to the home page." This page does not. Add a link that says ~Home~ and goes to ~index.html~.
===
<h1>Activities</h1>
<p>Kayaks can be hired from 10 am.</p>
===
<h1>Activities</h1>
<a href="index.html">Home</a>
<p>Kayaks can be hired from 10 am.</p>
===
a[href="index.html" i] => Add an anchor tag with href="index.html".
re:<a\s[^>]*>\s*Home\s*</a\s*> => The words that people click should be Home.
:::
:::task web
!Two requirements at once
Requirements: "The page must show a photo of the loch" and "Visitors must be able to play the dinner bell." The page has neither. Use ~loch.jpg~ and ~tune.mp3~.
===
<h1>Otter Bay Campsite</h1>

===
<h1>Otter Bay Campsite</h1>
<img src="loch.jpg" width="300">
<audio controls>
    <source src="tune.mp3" type="audio/mpeg">
</audio>
===
img[src="loch.jpg"] => The first requirement is not met yet. Add an image with src="loch.jpg".
audio source[src="tune.mp3"], audio[src="tune.mp3"] => The second requirement is not met yet. Add an audio player for tune.mp3.
audio[controls] => Visitors cannot press play. Which word is missing from the audio tag?
:::
## Write an evaluation
In an exam, give a **decision** and a **reason**. The reason should name the requirement.
:::exam
A requirement says "All pages must have a link to the home page." Three of the four pages have one. Evaluate whether the website is fit for purpose. (2 marks)
===
It is not fit for purpose (1), because one page has no link to the home page, so it does not meet the requirement (1).
:::
## Test your whole website
:::task web
!Bug hunt at Otter Bay
Someone has edited your page and added **five** bugs. Test everything: the logo, the links, the panels, the picture and the sound.
===
<html>
<head>
    <title>Otter Bay</title>
    <style>
        body {
            background-color: ivory;
            font-family: Verdana;
        }
        h1 {
            color: darkgreen;
            font-size: 40px;
            text-align: center;
        }
        h2 {
            color: teal;
        }
        .panel {
            background-colour: lightcyan;
        }
        #menu {
            text-align: center;
        }
    </style>
</head>
<body>
    <img scr="logo.png" width="80">
    <h1 onmouseover="this.style.color='orangered'"
        onmouseout="this.style.color='darkgreen'">Otter Bay Campsite</h1>
    <div id="menu">
        <a href="index.html">Home</a>
        <a href="activites.html">Activities</a>
    </div>
    <p>Wake up beside the loch.</p>
    <div class="panel">
        <h2>Where to stay</h2>
        <p>Bring a tent or book a wooden pod.</p>
        <img src="loch.jpg" width="300"
             onmouseover="this.src='sunset.jpg'"
             onmouseout="this.src='sunset.jpg'">
        <ul>
            <li>Hot showers</li>
            <li>Small shop</li>
            <li>Dogs welcome</li>
        </ul>
    </div>
    <div class="panel">
        <h2>What to do</h2>
        <p>Swim, paddle and explore.</p>
        <p>Check the <a href="https://www.metoffice.gov.uk">weather forecast</a> first.</p>
    </div>
    <div class="panel">
        <h2>Dinner bell</h2>
        <audio>
            <source src="tune.mp3" type="audio/mpeg">
        </audio>
    </div>
</body>
</html>
===
<html>
<head>
    <title>Otter Bay</title>
    <style>
        body {
            background-color: ivory;
            font-family: Verdana;
        }
        h1 {
            color: darkgreen;
            font-size: 40px;
            text-align: center;
        }
        h2 {
            color: teal;
        }
        .panel {
            background-color: lightcyan;
        }
        #menu {
            text-align: center;
        }
    </style>
</head>
<body>
    <img src="logo.png" width="80">
    <h1 onmouseover="this.style.color='orangered'"
        onmouseout="this.style.color='darkgreen'">Otter Bay Campsite</h1>
    <div id="menu">
        <a href="index.html">Home</a>
        <a href="activities.html">Activities</a>
    </div>
    <p>Wake up beside the loch.</p>
    <div class="panel">
        <h2>Where to stay</h2>
        <p>Bring a tent or book a wooden pod.</p>
        <img src="loch.jpg" width="300"
             onmouseover="this.src='sunset.jpg'"
             onmouseout="this.src='loch.jpg'">
        <ul>
            <li>Hot showers</li>
            <li>Small shop</li>
            <li>Dogs welcome</li>
        </ul>
    </div>
    <div class="panel">
        <h2>What to do</h2>
        <p>Swim, paddle and explore.</p>
        <p>Check the <a href="https://www.metoffice.gov.uk">weather forecast</a> first.</p>
    </div>
    <div class="panel">
        <h2>Dinner bell</h2>
        <audio controls>
            <source src="tune.mp3" type="audio/mpeg">
        </audio>
    </div>
</body>
</html>
===
img[src="logo.png"] => The logo does not appear. Look at the spelling of its attribute.
a[href="activities.html" i] => Test the Activities link. Is its file name spelled correctly?
re:(^|[\s,}>;])\.panel\s*(,[^{]*)?{[^}]*(?<![\w-])background-color\s*:\s*lightcyan(?![\w-]) => The panels have lost their colour. Check the spelling in that rule.
re:onmouseout\s*=\s*["']\s*this\.src\s*=\s*["']loch\.jpg["'] => Point at the loch, then move away. It should change back to loch.jpg.
audio[controls] => Visitors cannot play the dinner bell. What is missing?
:::
:::task web
!Extension
The owner of Otter Bay adds a requirement: "Visitors must be able to watch a video of the pods." At the bottom of the page, add a div with the class ~panel~, a level 2 heading, and a video player with controls for ~pods.mp4~. Then the page is fit for purpose again.
===
<html>
<head>
    <title>Otter Bay</title>
    <style>
        body {
            background-color: ivory;
            font-family: Verdana;
        }
        h1 {
            color: darkgreen;
            font-size: 40px;
            text-align: center;
        }
        h2 {
            color: teal;
        }
        .panel {
            background-color: lightcyan;
        }
        #menu {
            text-align: center;
        }
    </style>
</head>
<body>
    <img src="logo.png" width="80">
    <h1 onmouseover="this.style.color='orangered'"
        onmouseout="this.style.color='darkgreen'">Otter Bay Campsite</h1>
    <div id="menu">
        <a href="index.html">Home</a>
        <a href="activities.html">Activities</a>
    </div>
    <p>Wake up beside the loch.</p>
    <div class="panel">
        <h2>Where to stay</h2>
        <p>Bring a tent or book a wooden pod.</p>
        <img src="loch.jpg" width="300"
             onmouseover="this.src='sunset.jpg'"
             onmouseout="this.src='loch.jpg'">
        <ul>
            <li>Hot showers</li>
            <li>Small shop</li>
            <li>Dogs welcome</li>
        </ul>
    </div>
    <div class="panel">
        <h2>What to do</h2>
        <p>Swim, paddle and explore.</p>
        <p>Check the <a href="https://www.metoffice.gov.uk">weather forecast</a> first.</p>
    </div>
    <div class="panel">
        <h2>Dinner bell</h2>
        <audio controls>
            <source src="tune.mp3" type="audio/mpeg">
        </audio>
    </div>
</body>
</html>
===
<html>
<head>
    <title>Otter Bay</title>
    <style>
        body {
            background-color: ivory;
            font-family: Verdana;
        }
        h1 {
            color: darkgreen;
            font-size: 40px;
            text-align: center;
        }
        h2 {
            color: teal;
        }
        .panel {
            background-color: lightcyan;
        }
        #menu {
            text-align: center;
        }
    </style>
</head>
<body>
    <img src="logo.png" width="80">
    <h1 onmouseover="this.style.color='orangered'"
        onmouseout="this.style.color='darkgreen'">Otter Bay Campsite</h1>
    <div id="menu">
        <a href="index.html">Home</a>
        <a href="activities.html">Activities</a>
    </div>
    <p>Wake up beside the loch.</p>
    <div class="panel">
        <h2>Where to stay</h2>
        <p>Bring a tent or book a wooden pod.</p>
        <img src="loch.jpg" width="300"
             onmouseover="this.src='sunset.jpg'"
             onmouseout="this.src='loch.jpg'">
        <ul>
            <li>Hot showers</li>
            <li>Small shop</li>
            <li>Dogs welcome</li>
        </ul>
    </div>
    <div class="panel">
        <h2>What to do</h2>
        <p>Swim, paddle and explore.</p>
        <p>Check the <a href="https://www.metoffice.gov.uk">weather forecast</a> first.</p>
    </div>
    <div class="panel">
        <h2>Dinner bell</h2>
        <audio controls>
            <source src="tune.mp3" type="audio/mpeg">
        </audio>
    </div>
    <div class="panel">
        <h2>Inside the pods</h2>
        <video width="300" controls>
            <source src="pods.mp4" type="video/mp4">
        </video>
    </div>
</body>
</html>
===
div.panel > video => Add a div with class="panel" and a video player inside it.
div.panel > video[controls] => Give the video player its controls.
video source[src="pods.mp4" i], video[src="pods.mp4" i] => The video should play pods.mp4.
re:</audio\s*>[\s\S]*<h2[^>]*>\s*\S[^<]*</h2\s*>[\s\S]*<video => Add an h2 above the video, at the bottom of the page.
:::
:::quiz
?? What makes a website fit for purpose?
+ It meets all of its requirements
- It has a large number of pages
- It uses JavaScript on every page
- It has no external links
! Check it against the end-user and functional requirements.
?? A page has no broken links, but it lacks a video that was asked for. Is it fit for purpose?
+ No, because a requirement is not met
- Yes, because all of the links work
- Yes, because a video is a large file
- No, because every site needs a video
! Working properly is not enough. It has to do everything that was asked.
?? What do you need beside you to evaluate a website?
+ The list of requirements
- The file sizes of the images
- A copy of a similar website
- The names of all the tags
! Check each requirement in turn.
?? Which is the best evaluation?
+ Not fit for purpose, because the map is missing
- Not fit for purpose, because I do not like it
- Fit for purpose, because it took a long time
- Fit for purpose, because it has five pages
! It gives a decision and a reason that names a requirement.
:::

`;
