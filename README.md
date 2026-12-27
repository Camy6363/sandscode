# SandsCode

Free, interactive National 5 Computing Science lessons for pupils in Scotland. No accounts and no server: everything runs in the browser, and progress is saved only on the pupil's own device.

- 83 step-by-step lessons across software, systems, databases and web
- Python, SQL and HTML that pupils run and check in the page
- Quizzes, exam-style questions, a course checklist, a full 80-mark practice paper and seven games, including a daily climb called Rare Air

## Put it online with GitHub Pages

1. Push these files to a repository, with `index.html` at the top level.
2. On GitHub, open **Settings**, then **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
4. After a minute or two the site is at `https://YOUR-NAME.github.io/REPOSITORY/`.

## Try it on your own computer

Run `python -m http.server` in this folder, then open `http://localhost:8000`.

## Edit a lesson

Lessons are plain text in the `content-*.js` files. See `HOW-TO-EDIT.txt`.

## Credits

- Python runs on Skulpt and SQL runs on sql.js. Their licences are in `lib/licences.txt`.
- The Python lessons were inspired by the Python Programming booklet by Mr Jack, Dalziel High School.
- Lesson voices are AI-made with ElevenLabs.

SandsCode is independent. It is not run or endorsed by Qualifications Scotland.
