/* ================= TUTORIAL AND PRACTICE-SET PROBLEMS =================
   Problems from the Fall 2026 tutorials and practice sets, added with the instructors' permission
   for this class. Each one sits in the unit topic it practises, with no label saying where it came
   from. Each course's problems switch themselves off when that course's final ends
   (exam start + 3 hours). Delete data/tut/ after the last final.

   TUT(courseId, topics, questions) appends the questions (each already names its unit topic).
   topics is normally null; a non-empty list adds extra topics just before the pre-exam warm-up,
   for problems that fit no existing unit. Question ids must be unique within the course. */
var TUT_GRACE = 3 * 3600 * 1000;
/* timg(name, alt, size): a figure from data/tut/img (inlined by the build as TUTIMG); size is '', 'sm' or 'md' */
function timg(name, alt, size) { return '<img class="qfig' + (size ? ' ' + size : '') + '" src="' + TUTIMG[name] + '" alt="' + String(alt).replace(/"/g, '&quot;') + '" title="Tap to see it bigger">'; }
function tutOpen(c, now) { return (now || Date.now()) < Date.parse(c.exam.at) + TUT_GRACE; }
function TUT(courseId, topics, questions) {
  var c = COURSES.filter(function (x) { return x.id === courseId; })[0];
  if (!c || !tutOpen(c)) return;
  if (topics && topics.length) {
    var at = c.topics.map(function (t) { return t.id; }).indexOf('tw');
    if (at < 0) at = c.topics.length;
    [].splice.apply(c.topics, [at, 0].concat(topics.map(function (t) { t.tut = true; return t; })));
  }
  questions.forEach(function (q) { if (c.offQ && c.offQ[q.id]) return; q.tut = true; c.Q.push(q); });   /* c.offQ: ids the course has switched off */
}

/* TUT_NEXT(courseId, n, topicIds, until): the course page highlights the topics that the next tutorial
   (number n) covers. Move it on after each tutorial; it switches off with the rest after the final,
   or after the day `until` (the tutorial's last session, YYYY-MM-DD) if one is given. */
function TUT_NEXT(courseId, n, topics, until) {
  var c = COURSES.filter(function (x) { return x.id === courseId; })[0];
  if (!c || !tutOpen(c) || (until && Date.now() > new Date(until + 'T23:59:59').getTime())) return;
  c.nextTut = { n: n, topics: topics };
}

/* BANK(courseId, label, questions): real past finals from the EngSoc Exam Bank (exams.engsoc.uwaterloo.ca),
   added for this class with EngSoc's OK. Each question gets q.bank = label (like 'W24 final') and keeps
   its own q.bq (like 'Q14'). They sit in their unit topics like the tutorial problems, and the course
   page's EngSoc button cycles through them in file order. They switch off after the final with the rest. */
function BANK(courseId, label, questions) {
  questions.forEach(function (q) { q.bank = label; });
  TUT(courseId, null, questions);
}
