# 1A-Tron Finals Gym

A study app I built for my first-term Mechatronics Engineering exams at the University of Waterloo. It started as Midterm Gym and became 1A-Tron Finals Gym once midterms were over. It gets new questions as new course material is posted. It's designed around one rule: **the AI helps me practise, but it doesn't do the thinking for me.**

**Try it: [alfietaba.github.io/1A-Tron-Finals-Gym](https://alfietaba.github.io/1A-Tron-Finals-Gym/)**. It runs in any browser, on a phone or a laptop, and saves your progress on your own device.

![A practice question with the progress panel on the left and the formula sheet docked on the right](docs/screenshots/practice.png)

## Why I built it

I had five midterms in about a week (linear algebra, calculus, chemistry, C++ and a design course). The easy way to use AI for that is to paste in a problem and read the answer. It feels productive, but you end up recognising solutions instead of producing them, and that falls apart in an exam hall.

So I built the opposite: a tool that makes me attempt every question first, tells me exactly why I was wrong, and keeps bringing back whatever I haven't mastered.

## The home screen

The home screen is modelled on Apple Health's activity rings. Each course gets its own coloured ring, which closes when you earn that day's XP goal in it (100 XP by default, and you can change it in Settings). Next to each ring is the date of that course's final. Below the rings is a week of past days. Beside them are your study streak, the next exam, your place on the leaderboard and your duck, lined up with the rings card, and under them Infinite mix with a small Focus tile that starts the study timer. Only the look changed: the practice works the same way.

Settings also has **Appearance** (Auto follows your device, or pick Light or Dark) and **Extra colour**, off by default, which fills each course card on the Summary with its class colour.

Tap the Streak tile for a study calendar in the style of GitHub and LeetCode. Each day is coloured by the course you practised most and gets stronger the more XP you earned, exam days are outlined, and tapping a day shows that day's rings. Overfilled rings keep going round with a shadowed leading end, like Apple's.

Moxie, a small duckling named after my first dog, sits in the corner. Click it and it jumps, flaps and quacks, and every so often it lands on its butt, sees stars and gets back up with a scuff. You can also pick it up: drag it anywhere and it dangles and kicks, swinging the way you move it. Let go and it drops, lands on its bum, gets back up and waddles home to its corner. Throw it hard and it flies until it hits the edge of the screen, bursts into feathers that drift down and sweep back together in its corner, and then it's sad for a while. Colours, hats and extras unlock as your total XP grows (the gaps get bigger as you go, from 150 XP up to a Diamond duck at 70,000 XP) and as you reach milestones: your first mastered question, a 7-day streak, a finished mock exam, and fully mastering half a course, a whole course or every course. Nothing is spent, and Moxie hides during mock exams and while you answer on a phone. On a laptop or a big monitor the Summary and course pages spread into columns, so the whole screen gets used.

Send Alfie a song or feedback: in Settings, flip the envelope to Song rec or Feedback, write your letter and send it. It lands in my inbox. A song rec (one per device) and your first feedback each earn a cookie to feed Moxie, who does a double backflip for it, and more feedback is always welcome.

| Summary | On a phone |
| --- | --- |
| ![The home screen with one activity ring per course, final dates and a week of past rings](docs/screenshots/home.png) | ![The same home screen on a phone](docs/screenshots/home-phone.png) |

## How it teaches

- **Answer first, then see why.** Every question has a full explanation, but it only appears after you commit to an answer. Hints are there if you're stuck, and using one halves your XP for that question.
- **Mastery means four in a row.** Questions move through a spaced-repetition schedule (8 hours, 1 day, 2 days, 4 days). A question only turns green after four correct answers in a row, and one miss sends it back to red.
- **Misses come back in the same session,** a few questions later, then again on the schedule.
- **New numbers on repeats:** the first time you see a calculation question you get the original. After that, when it is due again or comes back as a second chance, you get a fresh version from the generator that writes the same kind of problem, and the result counts toward the original. A generator is matched to a question when its output reads like the question with the numbers ignored; about 400 questions have one, and the rest keep their original.
- **Long answers as choices:** an answer box whose answer is 20 or more characters (after tidying, e.g. `(1)*x-(-4)` becomes `x+4`) is shown as four choices when it is an expression, or a symbolic value or vector; number grids stay typed. The three wrong choices come from two near misses A and B (a flipped sign, a changed number, sin for cos, a negated or swapped entry): A, B, and both. Each changed spot then appears in two options and not in the other two, so the answer can't be spotted by matching the others. Every option is checked to have a different value. The order is shuffled each time the question is shown, the choice fills the same response typing would, and grading is unchanged. Typing hints in the question are dropped or reworded when every part is a choice. `tools/check_keys.js` checks that each such part gets four options and only the answer grades right. In questions with several choice lists, the 1 to 5 keys are off.
- **MTE 100 final quiz and review session:** `data/tut/mte100-final.js` has every question from the Fall 2025 final quiz (Quiz 2), made markable, and the Fall 2026 final review session slide by slide, in topics that follow the deck's sections. Every content slide has questions on everything on it, each tagged with its slide number (`sl`), and `tools/check_keys.js` fails if a slide in `reviewSlides` has none. Big matching sets are split into questions of at most four items, but a procedure whose steps depend on each other (making or mating a part, the F25 SolidWorks steps, datum degrees of freedom) and a labelled diagram stay in one question. A supporting claims and presentations topic covers DCAP week 5, which the F25 final also tested. All of it was added with the instructors' permission and switches off when the MTE 100 final ends. Figures are in `data/tut/img`, some with their printed labels blanked out for labelling questions, and the build inlines them (`TUTIMG`, shown with `timg()`). Every question in the gym is marked by the app; `tools/check_keys.js` rejects any type it can't grade. The MTE 100 mock follows the F25 quiz layout: 20 multiple choice, 10 true or false and 5 drawing, calculation or ordering questions in 80 minutes.
- **The duck cheers you on:** poking it usually gets a motivational line based on your mastery of the course you're in, or of your next exam on the main page, and on how soon that exam is (`BIRD_READY` in `build/bird.js`: not started, just starting, low, middle, high, ready, the day before or of, and done). Every line is cute and encouraging.
- **Drag and drop labels:** every labelling question (`draw` kind `label`) takes drags as well as taps. Drag a chip onto a slot or pin, drag a filled slot onto another to swap them, or drag it away to clear it. Near the top or bottom edge the page scrolls, so slots that are off screen can still be reached. A `palette` (with an optional `bank` title) turns the chips into a fixed, reusable toolbar. The review session's make-this-part and mate-this-assembly questions use one, with 18 common SolidWorks features or 20 mates to drag onto each step.
- **Shuffled every time:** the word bank and the rows of a labelling question come in a fresh order each time, so you can't learn positions. Rows stay put when they are numbered (pins on a picture, "1." or "(1)" blanks) or are steps of one procedure (`inOrder: true`, set for making and mating a part and the F25 SolidWorks steps). A True / False pair keeps that order.
- **Two answers, two boxes:** a labelling question with only two possible answers (True / False, Belts / Chains, Flexible / Rigid) becomes a sort: drag each item into the right box, or tap it and then the box. A mouse picks an item up straight away; a finger holds still for a moment first, so swiping over the items still scrolls the page.
- **Enter means "next", until you're done:** pressing Enter before a question is fully answered moves to the next empty box (or the next item to sort, or the unanswered choice list) instead of checking it. Once everything is filled, Enter checks as before, and the Check button still works at any time.
- **Fits on a laptop screen:** on a wide screen (1024 px and up), a practice question that would need scrolling switches to two columns: the question and its picture on the left, the answer area on the right (labels and word bank, tiles, parts, options). Each type tries a few layouts (picture beside the question, parts in two or three columns, a long program in two or three columns, the frame builder's datum pickers side by side) and keeps the shortest; questions that already fit are left alone, and phones keep one column. `fitCard` in `build/app.js` does this. The wider card stays clear of the duck in the corner. At 1440 × 800, 39 of 1750 questions still scroll (from 231), most of them only by the hint link.
- **Feed the duck:** a little pile of seeds sits at the duck's feet. Every right answer adds a seed, up to 14 (still a small pile). Drag the pile onto the duck and it eats, does a high double backflip and splashes down; the pile then starts again from nothing. Tapping the pile shows how; on a keyboard, Enter on the pile feeds it. Kept in `G.bird.food`.
- **Pick up the duck:** drag Moxie anywhere on the screen (mouse or finger; a tap without moving still says hi). It falls with gravity when you let go, carrying a bit of a toss sideways, lands on its bum, sits there dazed for a second, then walks back along the ground facing where it's going. Its food pile and cookie stay in the corner while it's away, and with reduced motion it just pops back.
- **Throw the duck:** let go while it's still moving fast and Moxie flies, tumbling and skipping along the ground, until it hits the edge of the screen. It bursts into a cloud of feathers in its own colours, which drift down, settle, then sweep back to its corner and pop it back together. It's sad afterwards (a worried eyebrow, a tear, and it turns its back if you tap it) until you get three right answers, feed it, or a few minutes pass.
- **Mystery unlocks:** in Dress up each row (feathers, hats, extras) shows what you've unlocked plus the next item, greyed out with a scrambled name and the XP it needs. Everything after it stays hidden until the one before it unlocks, and a newly unlocked name unscrambles itself the first time you open Dress up. Milestone items show greyed and scrambled too.
- **Special items:** the items past 50,000 XP change what the duck does (`build/duckfx.js`): a pogo stick it bounces on when dropped, a balloon it floats down under, a skateboard it rolls home on, alien antennae that get it beamed home by a flying saucer, a magician's hat that makes it vanish and reappear, a piñata that bursts into candy when it explodes, diamond feathers that shatter, phoenix feathers that burn and rise again, prism feathers that leave a rainbow trail, a storm cloud that rains on it while it's sad, and a trophy and diamond crown that show off when tapped. Buff arms, the milestone for answering your very first question, flex every time you pet the duck.
- **Leaderboard:** every duck in the gym on one board, with your duck (its name and look from Dress up) as your name and picture. Standings ranks every duck by total XP, XP in each course or questions mastered, with a podium for the top three and your row pinned while you scroll. Tracker plots everyone's XP day by day: your line in your duck's colour, everyone else's faint, by course; on Today it's bars of what each duck has earned since midnight. Both share one time range: All time, This term, This week (since Monday) or Today (since midnight). Everyone is on it unless they switch it off in Settings, names go through a bad-word filter, and nothing else about you is shared.
- **Tap a picture to see it bigger:** any question picture opens full size in a scrollable view, so the small print in a drawing (the letters in a GD&T frame, say) is readable on a phone. When a big matching set is split into several questions, the items are dealt out so every piece mixes answers, rather than one piece being all "True" or all "Belts".
- **MTE 100 follows the final review session:** `data/mte100.js` switches off the topics from before the midterm that neither the review session nor the Fall 2025 final covered (`OFF`: problem definition, sketching, orthographic projection, drawing standards), plus two warm-up questions on them, and `build/gens.js` drops their generators. The design cycle, dimensioning and section views stay, since the F25 final put marks on them. It also drops 30 unit questions that ask the same thing as a review session or F25 quiz question (`OFF_Q`), keeping the review version, since the final follows that deck. The questions stay in the file, so removing an id from `OFF` or `OFF_Q` brings it back.
- **Look back at the last question:** the Last button at the top of a run or Infinite mode opens the question you just answered, with its answer and explanation, and the arrows step back through every question in that session. The question you're on stays as you left it.
- **Difficulty tags:** every question shows how hard it is: Very easy, Easy, Medium or Hard. Each unit has at least one question at every level. The levels come from how much work a question takes (the kind of question, how many answers it needs, how long the worked solution is, and whether it is an exam-style problem), ranked within its own unit.
- **You can't game the multiple choice.** I noticed the right answer was often just the longest option, so every option set was rewritten and checked by a script. Across the 574 multiple-choice questions with three or more options, the right answer is the longest one 16% of the time, no better than guessing.
- **It only covers what's on the exam.** Anything that didn't fit a category on the course outline was removed. Once a final's coverage is posted, the gym follows it: MATH 115 drops the optional sections 1.8, 6.4 and 6.5, and MTE 100 drops AutoCAD, which isn't on Term Test 2. Courses with no final coverage posted keep everything.
- **MATH 116 trimmed to 350:** 157 questions that repeat a skill another one already covers, or are the easiest drill of their kind, are switched off with `OFF_Q` in `data/math116.js` (which also hides practice-set and tutorial ids). The final is cumulative, so every topic keeps its core; the topics after the midterm keep the most.
- **The real tutorial problems, while they're allowed.** Every MATH 115, MATH 116 and CHE 102 tutorial problem (plus the MATH 116 practice sets and integration practice, the MATH 115 multiple-choice practice, the CHE 102 Unit 6 lecture examples and the MTE 121 Fall 2018 final) is mixed into the unit it practises, so it comes up alongside everything else on that topic. MTE 121's past-exam VEX robot design questions are in Write the code. They turn off automatically after each final.
- **Only the 250 most important questions for MATH 116 and CHE 102.** Cut down for the last days before those finals (the pre-exam warm-up aside). Each course keeps every question from its real past final and its newest tutorials and practice sets, prefers instructor problems and long answers, drops questions that ask the same thing twice, and follows the exam's weighting: most of MATH 116's 250 are from after the midterm, and CHE 102 keeps almost all of Units 3 to 6 with the most useful 33 from Units 1 and 2. Infinite mode's generators still make new versions.
- **Real past finals from the EngSoc Exam Bank.** Next to the pre-exam warm-up, the EngSoc exam bank button goes through a past final in exam order, 10 questions at a time, and picks up after the last one you answered (MATH 115: the Winter 2024 final; MATH 116: the Fall 2019 final; CHE 102: the Fall 2023 final; MTE 121: the C++ short answers from two GENE 121 midterms, whose full programs are in Write the code). Each question is tagged with its exam and number, and they also come up in their units. They turn off after each final, like the tutorial problems.
- **Your next tutorial, highlighted.** On a course page, the topics the next tutorial covers get a yellow box, so you know what to warm up on. The box goes away after that tutorial's last session. Units are labelled Unit 1, Unit 2 and so on in courses that use units.
- **Exam day.** Tap Next exam on the Summary page (or Exam day on a course page) for each final's date and length, what's given to you (formula sheets, data pages, the VEX reference), what you can bring (a calculator? your own sheet?), what's not allowed, the format, and a packing checklist. It comes from each course's own LEARN announcements, and finals drop off once they're over.
- **Past exams, one tap away.** Each course page lists the past and sample exams that course has posted on LEARN, with their solutions. The links open on LEARN after you sign in, so the exams themselves aren't copied into the gym.
- **A pre-exam warm-up in every course.** Easy questions on the basics that you can do in your head, to settle your nerves right before an exam. They don't count toward mastery or mock exams, and they're worth no XP.
- **Mock exams have the same shape as the real ones:** the same sections, point weights and time limit. There's no feedback until you submit, then you get a breakdown by section and a "Fix my mistakes" run. XP comes only from the score (up to 80), and only if you answered at least half the questions, so handing in a blank exam earns nothing.
- **No speed-running for XP:** answer 10 questions inside 25 seconds and the duck says "Hey, slow down there pal" and XP pauses for 30 seconds (it keeps pausing while the pace keeps up).
- **Fresh questions on demand.** 121 generators write new versions with new numbers for infinite mode (endless, or three lives, where 5 right in a row wins back a lost heart). Infinite mode asks questions you haven't done first, then ones you missed, then the ones you know least, and mastered questions last. By default the generators only kick in once everything you picked is mastered, so you work through the written questions first. A setting lets them mix in from the start.
- **Stuck on a whole unit?** Every topic has an "I don't understand this unit" button with a few YouTube videos that explain it (280 in total, each one found by search), then a one-tap drill to practise while it's fresh.
- **The formula sheet sits beside the question,** like it does on the exam.
- **Real working, not just bubbles:**
  - numeric answers with significant-figure checking (the right value with the wrong sig figs earns half credit). CHE 102 answers count within 1% of the key however small they are, or if they round to the key at the sig figs asked, so 0.168 doesn't pass for 0.178 and 1.6E-4 doesn't pass for 2.0E-4
  - vectors and matrices
  - proofs built from tiles, including some wrong tiles
  - tracing C++ output
  - typed C++ for MTE 121: write the code yourself, the way the exam asks. An exact match (spacing ignored) counts straight away. Otherwise, opened inside Claude, Claude checks it like a TA; on GitHub Pages you compare yours with the model answer and say whether it does the same thing. Mock exams match it against the model answer, with part marks for a near miss
  - drawing questions for EGAD, like the drawing parts of the term test: draw the missing orthographic view on a snap grid (visible and hidden lines, marked against the view worked out from a 3D model of the part, wherever you draw it on the grid); label a screw thread, control frame, hole types, section view or line types; build a feature control frame from its symbol, Ø, tolerance, modifier and datums; and tap where something belongs on a drawing. A generator makes endless draw-the-view parts
- **Write the code.** Full C++ programs marked against a 10-mark rubric:
  - Opened inside Claude, the page has Claude mark your program like a TA would: does it compile, what does it print on each test, where does it lose marks, and what to fix first. It never writes the code for you.
  - On GitHub Pages, you mark it yourself against the rubric, with the model solution beside it.
- **Focus tools:**
  - a study-timer candle that burns down while you work
  - a progress panel that animates course mastery, topic mastery and XP after every answer
  - a five-minute warm-up of questions you can do in your head before an exam

| Course page | Write the code | On a phone |
| --- | --- | --- |
| ![Course page with a topic map](docs/screenshots/course.png) | ![Writing a C++ program against a rubric](docs/screenshots/write-the-code.png) | ![A chemistry question on a phone](docs/screenshots/phone.png) |

## How I used AI

I used Claude (Anthropic) as a pair programmer and question writer. I decided what the tool needed to do and why: most of the rules above came from noticing, while studying, what wasn't working. Claude wrote most of the code and drafted questions from my course materials under that direction.

AI-written answers can be wrong, so nothing ships unchecked:

- **Every stored answer is regraded** by the app's own grader (1,478 questions), and every drawing question must mark its own answer right and a blank attempt as zero.
- **Generated math is checked** against an independent solver (12,400 checks), and the generators are sampled 34,800 times for broken or ungradable output. The chemistry and design-course generators were also checked against separate Python recalculations.
- **Every C++ question is compiled with g++ and run.** Code puzzles are compile-checked, VEX robot code is checked against a mock of the VEX API, and the write-the-code model solutions are run against their test files, including a missing file and an empty file.
- **Browser tests** (Playwright) drive the real interface at desktop and phone sizes.

GitHub Actions runs the non-browser checks on every push.

## What's inside

| Course | Topics | Questions (warm-up aside) | Generators |
| --- | --- | --- | --- |
| MATH 115 Linear Algebra | vectors to diagonalization (sections 1.1 to 8.5) | 357 (126 of them from the tutorials, practice and the W24 final, until the final) | 15 |
| MTE 121 Digital Computation (C++) | fundamentals, loops and files, functions, VEX IQ robots, arrays, structs, classes, operator overloading, pointers and dynamic memory | 218, plus 23 full programs (18 of them from past exams, until the final) | 23 |
| CHE 102 Chemistry for Engineers | stoichiometry and gases (Units 1 and 2), kinetics, phase changes and solutions, equilibrium, electrochemistry | 250, the most important (102 of them from the tutorials, lecture examples and the F23 final, until the final) | 42 |
| MATH 116 Calculus 1 | functions to derivatives, applications of derivatives, integrals, integration by parts, areas, volumes, average value and work | 250, the most important (198 of them from the practice sets, tutorials, lecture examples and the F19 final, until the final) | 28 |
| MTE 100 Mechatronics Concepts | design, ethics, drawings, tolerancing and GD&T, SolidWorks features and mates, design for X, machine elements, actuators, sensors, project management | 254 | 13 |

## Tech

- **One self-contained HTML file:** vanilla JavaScript, CSS and inline SVG diagrams. No framework and no server. Progress is stored in the browser's localStorage.
- **Typeset math:** MATH 116 and CHE 102 render their math with [KaTeX](https://katex.org), inlined into the page with its fonts, so it still works offline. The question text stays in plain readable notation (`x²`, `∫₀¹`, `<sub>`), and a small converter in `helpers.js` finds the math runs and writes them as LaTeX when the page draws them. In CHE 102 it also sets formulas, ions and states upright (Fe³⁺(aq), SO₄²⁻) and keeps units upright.
- **Leaderboard storage:** a single Supabase table, reached with plain `fetch` (still no libraries). Each device signs in anonymously once, and row-level security lets anyone read the board but lets each device write only its own duck. Day-by-day history is stored sparsely, only on days the numbers moved.
- `build/build.py` stitches `template.html`, the helpers, the course data and the app together into `docs/index.html`, which GitHub Pages serves.

```
build/     template.html, app.js (the app), helpers.js, gens.js (question generators), build.py
data/      one file per course: topics, questions, explanations, mock layout, formula sheet
tools/     checks, the g++ verifier, browser tests, screenshot script
docs/      the published page and screenshots
skill/     SKILL.md: the learning-first study method as a skill any AI assistant can use
```

## Build and test

```bash
python3 build/build.py                         # writes docs/index.html and out/test.html
node tools/check_keys.js                       # every stored answer grades as correct
node tools/check_gens.js                       # generators make valid, gradable problems
node tools/check_math.js                       # generated math matches an independent solver
node tools/verify_mte121.js data/mte121.js     # compiles and runs every C++ question (needs g++)

pip install playwright && playwright install chromium
python3 tools/e2e.py && python3 tools/code_test.py && python3 tools/side_test.py && python3 tools/inf_test.py
python3 tools/screenshots.py                   # regenerates docs/screenshots
```

## Use the method yourself

[`skill/SKILL.md`](skill/SKILL.md) turns the approach behind this app into instructions an AI assistant can follow: practice before answers, spaced mastery, exam-shaped mocks, verified answers, and reference sheets that teach. Point Claude, or any assistant that reads skills or long instructions, at that file along with your own course outline and notes.

It isn't affiliated with or endorsed by the University of Waterloo.

MIT licensed. KaTeX (in `build/vendor/`) is MIT licensed too; its licence is in `build/vendor/LICENSE-katex.txt`.
