/* ================= EXTREME QUESTIONS =================
   One or more very hard questions per unit, written for the gym (not from the course).
   They live in c.XQ, not c.Q, so they never count toward mastery, question totals or mock exams.
   A unit's extreme questions join its runs, drills and Infinite mode once that unit is 50% mastered.
   XT(courseId, questions): each question already names its unit topic. Ids must be unique in the course. */
function XT(courseId, questions) {
  var c = COURSES.filter(function (x) { return x.id === courseId; })[0];
  if (!c) return;
  c.XQ = c.XQ || [];
  questions.forEach(function (q) { q.x = true; q.d = 5; c.XQ.push(q); });
}
