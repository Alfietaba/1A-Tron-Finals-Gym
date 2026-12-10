/* What each final gives you and what you may bring, from the course's own LEARN announcements and exam files.
   EXAMDAY(courseId, ou, info): info.when, give, bring, no, format, tips are lists of short lines (HTML allowed);
   links are [label, topicId] pairs for LEARN files; src says where it came from. Exams that are over drop off. */
function EXAMDAY(courseId, ou, d) {
  var c = COURSES.filter(function (x) { return x.id === courseId; })[0];
  if (!c) return;
  d.links = (d.links || []).map(function (l) { return { label: l[0], url: l[1] ? 'https://learn.uwaterloo.ca/d2l/le/content/' + ou + '/viewContent/' + l[1] + '/View' : 'https://learn.uwaterloo.ca/d2l/home/' + ou }; });
  c.examDay = d;
}

EXAMDAY('math115', 1288843, {
  when: '9:00 to 11:30 AM', mins: 150,
  give: ['The MATH 115 formula sheet, printed with the exam', 'The exam paper, with your name already on it'],
  bring: ['Your WatCard', 'Pens or pencils, and an eraser'],
  no: ['A calculator: the formula sheet is the only aid', 'Notes or your own sheet', 'Your phone or a smartwatch'],
  format: ['About 15 multiple choice and about 9 long answer questions', 'Sections 1.1 to 8.5, but not the optional 1.8, 6.4 and 6.5', 'Heavily weighted to after the midterm: 4.1 onwards'],
  tips: ['Assigned seating: look up your seat on Odyssey and sit exactly there, because the papers are printed with names', 'Write a sample final under exam conditions before opening its solutions'],
  formula: true,
  links: [['Formula sheet', 6789928], ['Sample Final 1', 6789930], ['Sample Final 2', 6789933], ['Announcement: MATH 115 Final Exam (Nov 27)', 0]],
  src: 'MATH 115 Final Exam announcement, Nov 27'
});

EXAMDAY('mte121', 1303186, {
  when: '9:00 AM',
  give: ['A VEX reference sheet (the VEX functions), included with the exam'],
  bring: ['Your own reference sheet: one 8.5 × 11" page, both sides', 'Your WatCard', 'Pens and pencils'],
  no: ['The VEX functions on your sheet: they\'re already given, so use the space for C++', 'Any other notes or aids (only the sheet was announced)', 'Your phone or a smartwatch'],
  format: ['Written code, like the past finals in Old Exams: short answers, output traces, then full programs (functions, files, arrays, classes, pointers, VEX)'],
  tips: ['Look up your seat on Odyssey (linked in the Final Exam folder)', 'Final exam help session: Fri Dec 11, 1 to 4 PM, WEEF Lab'],
  links: [['VEX functions (given on the exam)', 6782687], ['Your seat on Odyssey', 6800568], ['Fall 2018 final, worked in class', 6806722], ['Announcement: Final Exam Reference Sheet (Nov 20)', 0]],
  src: 'MTE 121 Final Exam Reference Sheet announcement, Nov 20, and the Final Exam folder'
});

EXAMDAY('math116', 1288801, {
  when: '9:00 to 11:30 AM', mins: 150,
  give: ['The MATH 116 formula sheet (don\'t bring your own)'],
  bring: ['Your WatCard', 'Something to write with, and an eraser'],
  no: ['Calculators: the exam is built without one', 'Your own formula sheet', 'Writing on the formula sheet or exam before it starts (they\'ll take it away)', 'Your phone or a smartwatch'],
  format: ['Multiple choice and long answer, like the practice finals', 'Any part of the course, but very heavily weighted to after the midterm', 'Includes average value, areas between curves, volumes of revolution and work, which have no tutorial: see Practice Set 11'],
  tips: ['Check your room and seat on Odyssey', 'TA review session: Fri Dec 11, 11 AM to 1 PM, RCH 101', 'Write a practice final in 2 h 30 min before opening its solutions'],
  formula: true,
  links: [['Final exam formula sheet', 6611648], ['Final exam information', 6611649], ['Practice Final 1', 6611784], ['Announcement: MATH 116 Final Exam Information (Nov 24)', 0]],
  src: 'MATH 116 Final Exam Information announcement, Nov 24, and the midterm checklist'
});

EXAMDAY('che102', 1293016, {
  when: '9:00 to 11:30 AM', mins: 150,
  give: ['Data pages: conversion factors, constants (R, F, Avogadro, Boltzmann) and an equation sheet covering gases, kinetics, vapour pressure, solutions and colligative properties, equilibrium, and electrochemistry (Nernst)', 'A periodic table', 'Three things at your seat: Parts A and B (multiple choice), the Part C answer booklet, and a multiple choice answer sheet'],
  bring: ['Any calculator that can\'t communicate with other devices', 'One 8.5 × 11" sheet, handwritten or typed on both sides', 'Your WatCard', 'Pens or pencils: fill the answer sheet circles in completely'],
  no: ['A calculator that can connect to anything, or your phone', 'More than one sheet of notes'],
  format: ['Part A: 20 concept questions, 2 points each (40)', 'Part B: 7 numerical multiple choice, 5 points each (35)', 'Part C: 3 free response problems (25)', 'No penalty for wrong answers, so answer everything', 'Focused on after the midterm. Not tested: osmotic pressure and K<sub>sp</sub>'],
  tips: ['Seats go up on Odyssey on Dec 9; most of you write in the PAC (seat numbers are on signs at the front)', 'On the answer sheet: fill in your exam version (A to D), name and student ID', 'Hand in only the answer sheet and Part C: put every Part A and B answer on the answer sheet', 'Final exam review session with the first-year tutors: Mon Dec 14, 1:00 to 2:50 PM, RCH 101'],
  aid: true,
  links: [['Fall 2026 exam format', 6793587], ['Fall 2026 exam cover pages (the data pages)', 6793588], ['Fall 2025 final', 6793595], ['Announcement: Final Exam Information (Nov 30)', 0]],
  src: 'CHE 102 Final Exam Information announcement, Nov 30, and the Fall 2026 exam cover pages'
});
