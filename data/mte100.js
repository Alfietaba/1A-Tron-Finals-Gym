/* ================= MTE 100 ================= */
(function () {
var T = [
  { id: 'd1', name: 'Mechatronics and the design cycle', sec: 'DCAP' },
  { id: 'd2', name: 'Problem definition and selection', sec: 'DCAP' },
  { id: 'd3', name: 'Engineering in Canada and ethics', sec: 'DCAP' },
  { id: 'd4', name: 'Sketching and pictorials', sec: 'EGAD week 1' },
  { id: 'd5', name: 'Orthographic projection', sec: 'EGAD week 2' },
  { id: 'd6', name: 'Drawing standards and linetypes', sec: 'EGAD weeks 1, 3' },
  { id: 'd7', name: 'Dimensioning', sec: 'EGAD week 4' },
  { id: 'd8', name: 'Section views', sec: 'EGAD week 4' },
  { id: 'd9', name: 'Threads, holes and shop tools', sec: 'EGAD weeks 2, 3' },
  { id: 'd11', name: 'Tolerances and fits', sec: 'EGAD · limits, fits, stack-up' },
  { id: 'd12', name: 'GD&T', sec: 'EGAD · datums, frames, MMC' },
  { id: 'd18', name: 'SolidWorks features and mates', sec: 'EGAD · SolidWorks parts and assemblies' },
  { id: 'd19', name: 'Design for X', sec: 'EGAD · universal design, DFM, modular' },
  { id: 'd13', name: 'Fasteners, bearings and shafts', sec: 'DCAP · machine elements' },
  { id: 'd14', name: 'Gears and couplings', sec: 'DCAP · power transmission' },
  { id: 'd15', name: 'Actuators and motor control', sec: 'DCAP · motors, H-bridge, PWM' },
  { id: 'd16', name: 'Sensors', sec: 'DCAP · strain, temperature, position' },
  { id: 'd17', name: 'Project management', sec: 'DCAP · Gantt, critical path' },
  { id: 'tw', name: 'Pre-exam warm-up', sec: 'In your head', extra: 'Quick, easy questions on the basics to settle your nerves before the exam. Not counted in mastery or mock exams.' }
];

/* ---------- drawing helpers ---------- */
var uid = 0;
function iso(x, y, z) { return [(x + y) / Math.SQRT2, (x - y - 2 * z) / Math.sqrt(6)]; }
function isoSVG(faces, extra, label) {
  var S = 26, all = [];
  faces.forEach(function (f) { f.pts.forEach(function (p) { all.push(iso(p[0], p[1], p[2])); }); });
  var xs = all.map(function (p) { return p[0]; }), ys = all.map(function (p) { return p[1]; });
  var x0 = Math.min.apply(null, xs), y0 = Math.min.apply(null, ys), w = Math.max.apply(null, xs) - x0, hh = Math.max.apply(null, ys) - y0;
  function tp(p) { var q = iso(p[0], p[1], p[2]); return ((q[0] - x0) * S + 8).toFixed(1) + ' ' + ((q[1] - y0) * S + 8).toFixed(1); }
  var body = faces.map(function (f) { return '<path class="' + f.cls + '" d="M' + f.pts.map(tp).join(' L') + ' Z"/>'; }).join('');
  if (extra) body += extra(tp);
  return '<svg class="dg iso" viewBox="0 0 ' + (w * S + 16).toFixed(0) + ' ' + (hh * S + 16).toFixed(0) + '" role="img" aria-label="' + label + '">' + body + '</svg>';
}
/* orthographic view: w x h units, y up; items: [kind, ...coords] */
function view(w, h, items, label) {
  var S = 26, m = 10;
  function X(x) { return (x * S + m).toFixed(1); }
  function Y(y) { return ((h - y) * S + m).toFixed(1); }
  var b = '';
  items.forEach(function (it) {
    var k = it[0];
    if (k === 'poly') b += '<path class="dg-l" d="M' + it[1].map(function (p) { return X(p[0]) + ' ' + Y(p[1]); }).join(' L') + ' Z"/>';
    else b += '<path class="' + ({ line: 'dg-l', hid: 'dg-hid', cen: 'dg-cen' })[k] + '" d="M' + X(it[1]) + ' ' + Y(it[2]) + ' L' + X(it[3]) + ' ' + Y(it[4]) + '"/>';
  });
  return '<svg class="dg vw" viewBox="0 0 ' + (w * S + 2 * m) + ' ' + (h * S + 2 * m) + '" role="img" aria-label="' + label + '">' + b + '</svg>';
}
/* L-block: base 4 x 2 x 1, upright 1 x 2 x 2 on its left end */
var LBLOCK = isoSVG([
  { cls: 'f-front', pts: [[0, 0, 0], [4, 0, 0], [4, 0, 1], [1, 0, 1], [1, 0, 3], [0, 0, 3]] },
  { cls: 'f-side', pts: [[4, 0, 0], [4, 2, 0], [4, 2, 1], [4, 0, 1]] },
  { cls: 'f-side', pts: [[1, 0, 1], [1, 2, 1], [1, 2, 3], [1, 0, 3]] },
  { cls: 'f-top', pts: [[1, 0, 1], [4, 0, 1], [4, 2, 1], [1, 2, 1]] },
  { cls: 'f-top', pts: [[0, 0, 3], [1, 0, 3], [1, 2, 3], [0, 2, 3]] }
], null, 'Isometric view of an L-shaped block. A long low base runs to the right, and a tall upright rises at its left end. The front face is shaded blue.');
/* drilled block 4 x 2 x 1.5 with vertical hole d = 1 at (2, 1) */
var DRILL = isoSVG([
  { cls: 'f-front', pts: [[0, 0, 0], [4, 0, 0], [4, 0, 1.5], [0, 0, 1.5]] },
  { cls: 'f-side', pts: [[4, 0, 0], [4, 2, 0], [4, 2, 1.5], [4, 0, 1.5]] },
  { cls: 'f-top', pts: [[0, 0, 1.5], [4, 0, 1.5], [4, 2, 1.5], [0, 2, 1.5]] }
], function (tp) {
  var p = [];
  for (var i = 0; i <= 40; i++) { var a = i / 40 * 2 * Math.PI; p.push(tp([2 + 0.5 * Math.cos(a), 1 + 0.5 * Math.sin(a), 1.5])); }
  return '<path class="f-hole" d="M' + p.join(' L') + ' Z"/>';
}, 'Isometric view of a rectangular block with a round hole drilled straight down through the middle of the top face.');
var LINES = '<svg class="dg" viewBox="0 0 300 150" role="img" aria-label="Four line samples. 1 is a thick solid line. 2 is a medium dashed line. 3 is a thin line with alternating long and short dashes. 4 is an extra-thick line with long dashes and double short dashes, ending in arrows.">' +
  '<text class="dg-t" x="8" y="26">1</text><path class="ls1" d="M30 22 H290"/>' +
  '<text class="dg-t" x="8" y="60">2</text><path class="ls2" d="M30 56 H290"/>' +
  '<text class="dg-t" x="8" y="94">3</text><path class="ls3" d="M30 90 H290"/>' +
  '<text class="dg-t" x="8" y="132">4</text><path class="ls4" d="M40 128 H280"/><path class="ls4a" d="M40 128 V112 M280 128 V112"/><path class="ls4h" d="M34 116 L40 104 L46 116 Z M274 116 L280 104 L286 116 Z"/></svg>';
function hole(kind) {
  var id = 'hx' + (++uid), d;
  /* half-width units: plate 0..100 wide, 0..60 tall; hole centred at 50 */
  if (kind === 'cb') d = 'M10 10 H32 V30 H40 V70 H10 Z M68 10 H90 V70 H60 V30 H68 Z';
  else if (kind === 'cs') d = 'M10 10 H28 L40 26 V70 H10 Z M72 10 H90 V70 H60 V26 Z';
  else if (kind === 'blind') d = 'M10 10 H40 V50 L50 58 L60 50 V10 H90 V70 H10 Z';
  else d = 'M10 10 H40 V70 H10 Z M60 10 H90 V70 H60 Z';
  var names = { cb: 'counterbored', cs: 'countersunk', blind: 'blind', thru: 'through' };
  return '<svg class="dg hole" viewBox="0 0 100 80" role="img" aria-label="Cross-section of a plate with a ' + names[kind] + ' hole"><defs><pattern id="' + id + '" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path class="dg-hatch" d="M0 0 V7"/></pattern></defs>' +
    '<path d="' + d + '" fill="url(#' + id + ')" class="dg-cut"/><path class="dg-cen" d="M50 4 V76"/></svg>';
}
var LAYOUT = '<svg class="dg" viewBox="0 0 240 170" role="img" aria-label="Layout grid. The front view is in the centre. Box A is above it, box B below it, box C to its right and box D to its left.">' +
  '<rect class="dg-box f" x="90" y="62" width="60" height="44"/><text class="dg-s" x="120" y="88" text-anchor="middle">FRONT</text>' +
  '<rect class="dg-box" x="90" y="8" width="60" height="44"/><text class="dg-t" x="120" y="35" text-anchor="middle">A</text>' +
  '<rect class="dg-box" x="90" y="116" width="60" height="44"/><text class="dg-t" x="120" y="143" text-anchor="middle">B</text>' +
  '<rect class="dg-box" x="160" y="62" width="60" height="44"/><text class="dg-t" x="190" y="89" text-anchor="middle">C</text>' +
  '<rect class="dg-box" x="20" y="62" width="60" height="44"/><text class="dg-t" x="50" y="89" text-anchor="middle">D</text></svg>';

/* ---------- drawings for the interactive EGAD questions (type 'draw', see build/draw.js) ---------- */
function dwArrow(x1, y1, x2, y2) {   /* a thin dimension line with an arrowhead at each end */
  var a = Math.atan2(y2 - y1, x2 - x1), L = 7, W = 2.6;
  function head(x, y, ang) { var c = Math.cos(ang), s = Math.sin(ang); return '<polygon stroke="none" fill="currentColor" points="' + x + ',' + y + ' ' + (x - L * c + W * s).toFixed(1) + ',' + (y - L * s - W * c).toFixed(1) + ' ' + (x - L * c - W * s).toFixed(1) + ',' + (y - L * s + W * c).toFixed(1) + '"/>'; }
  return '<line stroke-width="1" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>' + head(x2, y2, a) + head(x1, y1, a + Math.PI);
}
function dwThin(x1, y1, x2, y2, dash) { return '<line stroke-width="1"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>'; }
function dwText(x, y, t, size, anchor) { return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 15) + '" text-anchor="' + (anchor || 'middle') + '" stroke="none">' + t + '</text>'; }
function dwSVG(w, h, label, inner) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>'; }
function dwHatch(id) { return '<defs><pattern id="' + id + '" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" stroke="currentColor" stroke-width="1"/></pattern></defs>'; }
var DW_THREAD = (function () {
  var top = [], bot = [];
  for (var i = 0; i <= 20; i++) { var x = 80 + i * 10; top.push(x + ',' + (i % 2 ? 67.32 : 50)); bot.push(x + ',' + (i % 2 ? 152.68 : 170)); }
  return dwSVG(380, 220, 'Side view of a threaded bolt with six numbered spots',
    '<rect x="4" y="32" width="18" height="156"/>' +
    '<polyline points="22,50 ' + top.join(' ') + ' 290,60 290,160 ' + bot.reverse().join(' ') + ' 22,170"/>' +
    dwThin(80, 67.32, 280, 67.32, '6 4') + dwThin(80, 152.68, 280, 152.68, '6 4') +
    dwThin(296, 50, 368, 50) + dwThin(296, 170, 368, 170) + dwArrow(360, 50, 360, 170) +
    dwThin(296, 67.32, 324, 67.32) + dwThin(296, 152.68, 324, 152.68) + dwArrow(316, 67.32, 316, 152.68) +
    dwThin(120, 46, 120, 16) + dwThin(140, 46, 140, 16) + dwArrow(120, 24, 140, 24) +
    '<path stroke-width="1" d="M184.5 57.79 A11 11 0 0 1 195.5 57.79"/>' + dwThin(190, 55, 190, 30) +
    dwThin(240, 47, 247, 30) + dwThin(230, 70, 230, 95));
})();
var DW_FCF = dwSVG(360, 150, 'A feature control frame with seven numbered parts',
  '<rect x="20" y="55" width="280" height="40"/>' + dwThin(60, 55, 60, 95) + dwThin(180, 55, 180, 95) + dwThin(220, 55, 220, 95) + dwThin(260, 55, 260, 95) +
  '<circle cx="40" cy="75" r="8"/>' + '<line x1="40" y1="63" x2="40" y2="87"/><line x1="28" y1="75" x2="52" y2="75"/>' +
  dwText(82, 83, 'Ø', 22) + dwText(124, 83, '0.25', 22) + '<circle cx="162" cy="75" r="10" stroke-width="1.6"/>' + dwText(162, 80.5, 'M', 14) +
  dwText(200, 83, 'A', 22) + dwText(240, 83, 'B', 22) + dwText(280, 83, 'C', 22) +
  dwThin(40, 55, 40, 36) + dwThin(124, 55, 124, 36) + dwThin(200, 55, 200, 36) + dwThin(280, 55, 280, 36) +
  dwThin(82, 95, 82, 114) + dwThin(162, 95, 162, 114) + dwThin(240, 95, 240, 114));
var DW_HOLES = (function () {   /* 2 by 2: through hole, counterbore, countersink, spotface; each plate is cut through the hole's axis */
  var out = dwHatch('dwh-holes'), cells = [[0, 0], [150, 0], [0, 125], [150, 125]];
  var prof = [   /* left half of each hole, as offsets from the hole axis (x) and the plate top (y); the right half mirrors it */
    [[-12, 0], [-12, 60]],
    [[-26, 0], [-26, 22], [-12, 22], [-12, 60]],
    [[-26, 0], [-12, 14], [-12, 60]],
    [[-26, 0], [-26, 6], [-12, 6], [-12, 60]]];
  cells.forEach(function (c, i) {
    var ax = c[0] + 75, top = c[1] + 22, L = c[0] + 15, Rr = c[0] + 135;
    var left = [[L, top]].concat(prof[i].map(function (p) { return [ax + p[0], top + p[1]]; })).concat([[L, top + 60]]);
    var right = [[Rr, top]].concat(prof[i].map(function (p) { return [ax - p[0], top + p[1]]; })).concat([[Rr, top + 60]]);
    [left, right].forEach(function (pl) { out += '<polygon fill="url(#dwh-holes)" points="' + pl.map(function (p) { return p.join(','); }).join(' ') + '"/>'; });
    out += dwThin(ax, top - 10, ax, top + 70, '10 3 2 3');
  });
  return dwSVG(300, 250, 'Sections through four plates, each with a different hole', out);
})();
var DW_SECTION = dwSVG(400, 210, 'A front view with a cutting plane line and the section view beside it',
  dwHatch('dwh-sec') + '<rect x="30" y="40" width="140" height="120"/><circle cx="100" cy="100" r="20"/>' +
  '<line x1="100" y1="22" x2="100" y2="178" stroke-width="3" stroke-dasharray="16 4 4 4"/>' +
  '<line x1="100" y1="22" x2="80" y2="22" stroke-width="3"/><polygon stroke="none" fill="currentColor" points="72,22 82,17 82,27"/>' +
  '<line x1="100" y1="178" x2="80" y2="178" stroke-width="3"/><polygon stroke="none" fill="currentColor" points="72,178 82,173 82,183"/>' +
  dwText(62, 27, 'A', 16) + dwText(62, 183, 'A', 16) +
  '<rect x="240" y="40" width="60" height="40" fill="url(#dwh-sec)"/><rect x="240" y="120" width="60" height="40" fill="url(#dwh-sec)"/>' +
  '<rect x="240" y="40" width="60" height="120"/>' + dwText(270, 192, 'SECTION A–A', 14) + dwThin(122, 140, 103, 140));
var DW_ZONES = dwSVG(380, 195, 'Two blocks, each with a pair of dashed lines around its top surface; the right block has datum A on its bottom',
  '<path d="M20 150 L20 80 Q45 70 70 80 T120 80 T170 78 L170 150 Z"/>' + dwThin(14, 72, 176, 62, '6 4') + dwThin(14, 90, 176, 80, '6 4') +
  '<path d="M220 150 L220 80 Q245 70 270 80 T320 80 T370 78 L370 150 Z"/>' + dwThin(214, 66, 376, 66, '6 4') + dwThin(214, 89, 376, 89, '6 4') +
  '<polygon fill="currentColor" stroke="none" points="287,150 303,150 295,159"/>' + dwThin(295, 159, 295, 168) + '<rect x="284" y="168" width="22" height="20" stroke-width="1.5"/>' + dwText(295, 183, 'A', 14) +
  dwThin(100, 67, 100, 54) + dwThin(300, 66, 300, 54));
var DW_LINES = dwSVG(360, 210, 'A drawing of a block with a hidden hole and a dimension, with five numbered lines',
  '<rect x="60" y="40" width="240" height="100" stroke-width="2.6"/>' +
  '<line x1="160" y1="40" x2="160" y2="140" stroke-width="1.6" stroke-dasharray="8 5"/><line x1="200" y1="40" x2="200" y2="140" stroke-width="1.6" stroke-dasharray="8 5"/>' +
  dwThin(180, 26, 180, 154, '18 4 3 4') + dwThin(60, 146, 60, 186) + dwThin(300, 146, 300, 186) + dwArrow(60, 176, 300, 176) + dwText(180, 170, '120', 14) +
  dwThin(100, 40, 100, 28) + dwThin(150, 72, 159, 72) + dwThin(182, 30, 194, 24) + dwThin(302, 160, 312, 160) + dwThin(240, 178, 240, 188));
var DW_WHERE = dwSVG(400, 240, 'A plate with one hole, its Ø20 ±0.1 callout, datum features B and C, and basic dimensions 120 and 70',
  '<rect x="50" y="50" width="210" height="140"/><circle cx="170" cy="120" r="22"/>' + dwThin(140, 120, 200, 120, '10 3 2 3') + dwThin(170, 90, 170, 150, '10 3 2 3') +
  '<polygon fill="currentColor" stroke="none" points="50,112 50,128 41,120"/>' + dwThin(41, 120, 28, 120) + '<rect x="6" y="110" width="22" height="20" stroke-width="1.5"/>' + dwText(17, 125, 'B', 14) +
  '<polygon fill="currentColor" stroke="none" points="102,190 118,190 110,199"/>' + dwThin(110, 199, 110, 206) + '<rect x="99" y="206" width="22" height="20" stroke-width="1.5"/>' + dwText(110, 221, 'C', 14) +
  dwThin(50, 46, 50, 18) + dwThin(170, 46, 170, 18) + dwArrow(50, 28, 170, 28) + '<rect x="93" y="19" width="34" height="18" stroke-width="1.5" fill="var(--surface-2)"/>' + dwText(110, 33, '120', 13) +
  dwThin(264, 190, 314, 190) + dwThin(204, 120, 314, 120) + dwArrow(306, 120, 306, 190) + '<rect x="292" y="146" width="28" height="18" stroke-width="1.5" fill="var(--surface-2)"/>' + dwText(306, 160, '70', 13) +
  dwThin(185.6, 104.4, 276, 66) + dwThin(276, 66, 290, 66) + dwText(293, 71, 'Ø20 ±0.1', 15, 'start'));
var DW_RIB = dwSVG(300, 200, 'A section through an L-shaped bracket with a triangular rib, everything hatched, and a hole through the base',
  dwHatch('dwh-rib') +
  '<polygon fill="url(#dwh-rib)" points="30,40 60,40 60,150 30,150"/><polygon fill="url(#dwh-rib)" points="30,150 200,150 200,180 30,180"/><polygon fill="url(#dwh-rib)" points="230,150 270,150 270,180 230,180"/>' +
  '<polygon fill="url(#dwh-rib)" points="60,70 60,150 170,150"/>' +
  '<path d="M30 40 H60 V70 L170 150 H200 V180 H30 Z M230 150 H270 V180 H230 Z"/>' + dwThin(60, 70, 60, 150) + dwThin(200, 150, 230, 150) + dwThin(200, 180, 230, 180) + dwThin(215, 140, 215, 190, '10 3 2 3'));

function isTF(q) { return q.type === 'mc' && q.opts.length === 2 && q.opts[0] === 'True' && q.opts[1] === 'False'; }
var Q = [
/* ---------- Mechatronics and the design cycle ---------- */
order('d1-1', 'd1', 'Put the stages of the design cycle from lecture in order. Some tiles are decoys.',
  ['Need', 'Synthesis', 'Ideation', 'Selection', 'Design', 'Analysis', 'Prototype', 'Validation'],
  ['Marketing', 'Patent filing'],
  'Start from the need (what is the pain, who is the end user), research it in synthesis, brainstorm in ideation, pick a concept in selection, then design, analyze, prototype and validate.',
  { label: 'Your cycle, first to last' }),
mc('d1-2', 'd1', 'Which of these is NOT a mechatronic system, by the definition used in lecture?',
  ['A flyball governor on a steam engine', 'An autofocus camera lens with a motor', 'The LUKE prosthetic arm with its sensors', 'A robot vacuum with bump sensors'], 0,
  'The flyball governor controls speed with springs and masses only. Mechanical control alone is not mechatronics. The control has to be electronic, either digital or analog.'),
mc('d1-3', 'd1', 'What is the major distinguishing feature of a mechatronic system?',
  ['It has moving parts', 'Its control is electronic', 'It is a robot', 'It uses a microcontroller'], 1,
  'Control is electronic. It can be digital (computerized) or purely electronic (analog). A microcontroller is one way to do that, not a requirement.'),
mc('d1-4', 'd1', 'Lecture split a mechatronic system into Move, Interact, Control and Connect. Sensors and actuators belong to…',
  ['Move', 'Interact', 'Control', 'Connect'], 1,
  'Interact: sensors get information from the environment, and actuators cause changes in it. Move is the mechanical side, Control is computers and logic, and Connect is the human and machine interfaces.'),
mc('d1-5', 'd1', 'Which statement about digital versus analog control matches lecture?',
  ['Digital is flexible and reprogrammable, but more complex and expensive', 'Analog is cheap and easy to modify, but less precise than digital', 'Digital is cheaper to build, but harder to reprogram than analog', 'Analog is not electronic at all, so it cannot count as mechatronic control'], 0,
  'Digital control is flexible and reprogrammable, but more complex and expensive. Analog is simple and cheap to build, but not simple to modify. Both count as electronic control.'),
mc('d1-6', 'd1', 'How did the LUKE arm deal with the hard problem of grasping?',
  ['It learns each new grasp from scratch, using EMG signals from the arm muscles', 'The user picks one of 10 common grasps, and sensors let the hand conform to the object', 'It offers one strong power grip and adjusts only the grip force to the object\'s weight', 'It mirrors the user\'s other hand, which wears a glove full of position sensors'], 1,
  'Humans use only a few prototype grasps. LUKE offers 10 of the most common ones through a simple interface, then uses sensors to adapt to the object, which cuts the input needed from the user.'),
mc('d1-7', 'd1', 'At which stage of the design cycle do you ask "Will they buy it? What features will they expect? Have you lived the problem?"',
  ['Need', 'Synthesis', 'Ideation', 'Validation'], 1,
  'Synthesis is where you talk to potential users and experts, look for patents and earlier attempts, set the scope, and sort features into constraints and criteria.'),
mc('d1-8', 'd1', 'According to the prototyping slide, roughly what share of your parts should be bought off the shelf?',
  ['10%', '30%', '50%', '70%'], 3,
  'About 70%. Do not reinvent standard components. Design for manufacture and assembly, and spend your effort on the parts that are actually new.'),
mc('d1-9', 'd1', 'In Test and Validate, what do you test first?',
  ['Reliability over 1000 cycles', 'The Minimum Viable Product', 'Appearance', 'Cost'], 1,
  'First test for the Minimum Viable Product, then test against your pre-designed test cases, then for reliability and robustness, and reflect on the results.'),
mc('d1-10', 'd1', 'In the software branch of Design, what comes right after "feature definition and specification of inputs, outputs and methods"?',
  ['Implement the code for each feature', 'Identify test cases for the features', 'Integrate the software with the hardware', 'Validate each feature against its spec'], 1,
  'The order on the slide is: block diagram, feature definition, identify test cases, implement, validate, integrate, test. You decide how you will test before you write the code.'),

/* ---------- Problem definition ---------- */
mc('d2-1', 'd2', 'In synthesis, what is the difference between constraints and criteria?',
  ['Constraints are must-have features, criteria are nice-to-have features', 'Constraints are nice-to-have features, criteria are must-have features', 'Constraints come from the client, criteria come from the engineering team', 'Constraints limit the cost, criteria set the safety and performance targets'], 0,
  'Constraints are must-haves: a design that misses one is out. Criteria are nice-to-haves that you score designs on in selection.'),
mc('d2-2', 'd2', 'The mousetrap examples (over 4000 patents, and only about 20 made money) were used to show what?',
  ['Most patented ideas never make money, so patents are rarely worth it', 'How you define the problem dictates the solution you end up with', 'Simple, cheap designs beat complex ones in a crowded market', 'Market research matters more than engineering for a new product'], 1,
  'Each trap solves a different perceived problem: kill a mouse, catch and release, catch many, and so on. How you define the problem decides what you build.'),
mc('d2-3', 'd2', 'BufferBox, the Waterloo capstone project that Google bought in 2012, started from which problem?',
  ['Parcels being stolen from doorsteps while people were at work', 'Missed deliveries when the customer was not home to sign', 'Slow shipping times between cities for small online stores', 'The high price of next-day delivery for students on campus'], 1,
  'A student kept missing FedEx deliveries while in class and had to travel 30 km to pick up a parcel. BufferBox built parcel kiosks with unlock codes so you could pick up packages any time.'),
mc('d2-4', 'd2', 'In the quality-manager case study, the marketing manager kept bringing defective parts to meetings. What did the quality manager end up being asked to do?',
  ['Hire more inspectors to sample parts at every station', 'Automate 100% inspection across the whole plant', 'Switch to a supplier with a lower defect rate', 'Retrain the operators on the lines with the most defects'], 1,
  'A consultant showed that without 100% inspection, defective parts cannot be eliminated. Sampling was the real problem, not a symptom to argue about, so the solution was automated inspection everywhere.'),
multi('d2-5', 'd2', 'A team ranks criteria with raw weights: cost 4, mass 3, reliability 2, looks 1. Design A scores 7, 5, 9, 6 on those criteria (out of 10). Design B scores 6, 8, 7, 9.', [
  { ask: 'What is the normalized weight of cost?', ans: '0.4', hint: 'Normalize by dividing each weight by the sum of the weights.', why: '4 / (4 + 3 + 2 + 1) = 0.4.' },
  { ask: 'What is Design A\'s weighted score?', ans: '6.7', hint: 'Normalized weights are 0.4, 0.3, 0.2, 0.1.', why: '0.4(7) + 0.3(5) + 0.2(9) + 0.1(6) = 2.8 + 1.5 + 1.8 + 0.6 = 6.7.' },
  { ask: 'What is Design B\'s weighted score?', ans: '7.1', hint: 'Same weights, B\'s scores.', why: '0.4(6) + 0.3(8) + 0.2(7) + 0.1(9) = 2.4 + 2.4 + 1.4 + 0.9 = 7.1. B wins, and the next step is a sensitivity analysis.' }
], 'num'),
mc('d2-6', 'd2', 'Which of these is NOT part of a good objectives statement, written at the end of problem identification?',
  ['It is a paragraph at most', 'The scope and limits are defined', 'The variables involved are specified', 'A full bill of materials'], 3,
  'The objectives statement is short and clear, maybe with a simple figure, and it defines scope and limits, variables and significance. A bill of materials belongs to a drawing much later on.'),
mc('d2-7', 'd2', 'Which is part of problem identification, according to lecture?',
  ['Isolate and identify the problem, not its symptoms', 'Choose the cheapest solution that meets the constraints', 'Build a quick prototype before defining the problem', 'Skip background research when the problem is obvious'], 0,
  'Ascertain the decision makers\' objectives, understand the background, isolate the problem rather than its symptoms, determine the unit of analysis, and state the objectives clearly.'),
mc('d2-8', 'd2', 'After you pick the design with the highest weighted score, why do a sensitivity analysis?',
  ['To check whether the winner changes when the weights shift a little', 'To measure how sensitive each design\'s sensors are to noise', 'To give the lower-ranked designs a second chance at winning', 'To replace the weighted sum with a more accurate, unweighted final score'], 0,
  'Weights are judgment calls. If a small change in them flips the ranking, the decision is fragile and worth a closer look.'),
mc('d2-9', 'd2', 'Which is NOT one of the brainstorming rules from the ideation slides?',
  ['No criticism of any idea during the session', 'Mix participants from different backgrounds', 'Collect every idea, even the strange ones', 'Cut weak ideas early to keep things focused'], 3,
  'Brainstorming separates generating ideas from judging them: create the environment, no criticism, mix participants, be formal, have food and drinks, and collect every idea. Judging comes later with weighted features.'),

/* ---------- Ethics ---------- */
mc('d3-1', 'd3', 'Under Ontario\'s Professional Engineers Act, an activity is professional engineering if it meets three tests. Which set is right?',
  ['It is paid work; it uses technical or scientific knowledge; and it is signed and sealed by a licensed engineer for a paying client', 'It is planning, designing, evaluating and so on; it needs engineering principles; and it safeguards life, health, property or the environment', 'It is done by an engineering graduate; it takes place in Ontario; and it is delivered to a paying client under a signed, written contract', 'It uses mathematics and computers; it follows recognised standards; and it affects members of the public, their safety or their property in some way'], 1,
  'If what you do meets all three of those tests, you are practising professional engineering and must be licensed.'),
order('d3-2', 'd3', 'Order the hierarchy of obligations under the Code of Ethics, from highest to lowest.',
  ['Public welfare', 'Employer', 'Client', 'Colleagues', 'Subordinates', 'Yourself'],
  [],
  'Public welfare is paramount and sits at the top of the pyramid. Your own interests are at the bottom.',
  { label: 'Highest to lowest' }),
mc('d3-3', 'd3', 'Who accredits Canadian engineering programs?',
  ['Professional Engineers Ontario', 'Engineers Canada', 'The Ontario government', 'Each university'], 1,
  'Engineers Canada handles accreditation and coordination. The provincial regulators, like PEO, license engineers, under legal authority from their provincial governments, to protect the public.'),
mc('d3-4', 'd3', 'Which is NOT currently a requirement for a P.Eng. licence in Ontario?',
  ['An accredited bachelor\'s degree or equivalent', 'At least 24 months of engineering experience after the degree', 'Passing the professional practice exam', '12 months of Canadian experience'], 3,
  'The Canadian experience requirement was removed, and the experience requirement dropped from 4 years to 24 months. The degree, experience with a competency-based assessment, the PPE and good character remain.', { sl: [114] }),
mc('d3-5', 'd3', 'Under the PEO Code of Ethics, which duty must a practitioner regard as paramount?',
  ['Duty to the employer and its clients', 'Duty to the client', 'Duty to public welfare', 'Duty to colleagues and the profession'], 2,
  'Section 77.2.i: regard the practitioner\'s duty to public welfare as paramount.'),
mc('d3-6', 'd3', 'You are reviewing bids from several suppliers. One supplier hears it is your birthday and offers you two hockey tickets. What should you do?',
  ['Accept, since a birthday gift is personal and not related to the bid', 'Accept, but score that supplier slightly lower so you stay impartial', 'Decline, and disclose the offer if company policy requires it', 'Accept, and tell no one, since the tickets have no real influence'], 2,
  'Accepting creates a conflict of interest while you are evaluating that supplier. Avoid or disclose conflicts of interest, and follow your employer\'s gift policy.'),
mc('d3-7', 'd3', 'A P.Eng. colleague who did no work on your report asks you to add their name before their performance review. What should you do?',
  ['Add their name, since it costs nothing and helps a colleague', 'Refuse, because credit goes only to those who did the work', 'Add their name, but list them as a reviewer instead of an author', 'Ask the client to decide whether the name should be added'], 1,
  'Engineers must give due credit and act with personal honour and integrity. Listing someone who did not contribute misrepresents the work to the client.'),
mc('d3-8', 'd3', 'The Québec Bridge (1917) is the world\'s longest cantilever bridge. Why does it come up in a history of Canadian engineering?',
  ['It was the first major bridge in Canada designed entirely by a woman engineer', 'Its collapses during construction are linked to the Iron Ring and regulation', 'It was the first bridge in North America built without any steel', 'It is the oldest bridge in Canada that still carries passenger trains every day'], 1,
  'The bridge collapsed during construction (in 1907 and 1916), killing many workers. Those failures are tied to the Iron Ring tradition and to engineering becoming a regulated profession.'),
mc('d3-9', 'd3', 'Mike, a P.Eng., supervises co-op students and also teaches an evening course. His own co-op student enrolls in Mike\'s course. What should Mike do?',
  ['Nothing, since teaching and supervising are two completely separate jobs', 'Disclose the conflict and have someone else grade that student', 'Grade that student more strictly to avoid any appearance of bias', 'Ask the student to drop the course so the conflict goes away'], 1,
  'This is a moonlighting conflict of interest. Disclose it and remove yourself from decisions where you cannot be impartial.'),
mc('d3-10', 'd3', 'What is the method from lecture for applying the Code of Ethics to a situation?',
  ['List the obligations, rank them by the hierarchy, then decide by that ranking', 'Follow your employer\'s instructions, since the employer carries the liability', 'Choose the option that costs the least, then document your reasoning', 'Ask a lawyer first, then do whatever the law strictly allows'], 0,
  'Obligations, then ranking, then decision. The hierarchy tells you which obligation wins when they conflict.'),

/* ---------- Sketching and pictorials ---------- */
mc('d4-1', 'd4', 'Which pictorial shows one face in its true shape, with the other faces projected back at an angle?',
  ['Isometric', 'Oblique', 'Orthographic', 'Perspective'], 1,
  'Oblique: one true face, the others projected at an angle. Isometric is a kind of axonometric view with equal proportions and true measurements along all three axes.'),
mc('d4-2', 'd4', 'Why is isometric the preferred pictorial in technical drawing?',
  ['True measurements along all three axes, drawn with equal proportions', 'One face is drawn in its true shape, so it is easy to dimension', 'It looks the most realistic, because it uses vanishing points', 'It needs only two axes, so it is the fastest pictorial to sketch by hand'], 0,
  'In isometric the three axes are 120° apart and foreshortened equally, so you can measure along any of them directly.'),
mc('d4-3', 'd4', 'What text height does EGAD use on drawings?',
  ['1/16 in (1.5 mm)', '1/8 in (3 mm)', '1/4 in (6 mm)', '1/2 in (12 mm)'], 1,
  '1/8 in, about 3 mm, in all-caps engineering lettering, always written between light guidelines.'),
mc('d4-4', 'd4', 'Which lines are generally left out of an isometric view?',
  ['Object lines and visible outlines', 'Hidden lines and centerlines', 'Visible edges and corners', 'Outlines and front edges'], 1,
  'Isometric views show the overall look. The orthographic views carry the details like hidden features and centers.'),
mc('d4-5', 'd4', 'Which type of drawing is a fully dimensioned multi-view drawing used for manufacturing and inspection?',
  ['Concept drawing', 'Detail drawing', 'Assembly drawing', 'Isometric sketch'], 1,
  'Detail drawings are fully dimensioned for making and checking a part. Assembly drawings show how parts connect, and concept drawings communicate ideas.'),

/* ---------- Orthographic projection ---------- */
mc('d5-1', 'd5', 'Here is an isometric view of an L-block. The base is 4 wide, 2 deep and 1 tall, and the upright on the left end is 1 wide and 3 tall overall.' + LBLOCK + 'Which is the correct right side view (third angle)?',
  [view(2, 3, [['poly', [[0, 0], [2, 0], [2, 3], [0, 3]]], ['line', 0, 1, 2, 1]], 'A 2 by 3 rectangle with a horizontal line one unit up'),
   view(2, 3, [['poly', [[0, 0], [2, 0], [2, 3], [0, 3]]]], 'A plain 2 by 3 rectangle'),
   view(2, 3, [['poly', [[0, 0], [2, 0], [2, 3], [0, 3]]], ['line', 0, 2, 2, 2]], 'A 2 by 3 rectangle with a horizontal line two units up'),
   view(2, 3, [['poly', [[0, 0], [2, 0], [2, 1], [1, 1], [1, 3], [0, 3]]]], 'An L shape')], 0,
  'From the right you see the end of the base (1 tall) and, set back behind it, the right face of the upright, rising to 3. Both are 2 deep, so the outline is a 2 × 3 rectangle. The edge where the base\'s top meets its end is a hard edge, so it shows as a line 1 unit up.'),
mc('d5-2', 'd5', 'A block has a hole drilled straight down through its top.' + DRILL + 'Which is the correct front view?',
  [view(4, 1.5, [['poly', [[0, 0], [4, 0], [4, 1.5], [0, 1.5]]], ['hid', 1.5, 0, 1.5, 1.5], ['hid', 2.5, 0, 2.5, 1.5], ['cen', 2, -0.3, 2, 1.8]], 'Rectangle with two dashed vertical lines and a centerline between them'),
   view(4, 1.5, [['poly', [[0, 0], [4, 0], [4, 1.5], [0, 1.5]]], ['line', 1.5, 0, 1.5, 1.5], ['line', 2.5, 0, 2.5, 1.5]], 'Rectangle with two solid vertical lines'),
   view(4, 1.5, [['poly', [[0, 0], [4, 0], [4, 1.5], [0, 1.5]]]], 'Plain rectangle'),
   view(4, 1.5, [['poly', [[0, 0], [4, 0], [4, 1.5], [0, 1.5]]], ['hid', 1.5, 0, 1.5, 1.5], ['hid', 2.5, 0, 2.5, 1.5]], 'Rectangle with two dashed vertical lines and no centerline')], 0,
  'The hole is inside the block, so from the front its walls are hidden: two dashed lines. A cylindrical feature also gets a centerline in the view where it appears as a rectangle. Solid lines would mean visible edges.'),
mc('d5-3', 'd5', 'In third-angle projection, where does the right side view go?' + LAYOUT,
  ['A', 'B', 'C', 'D'], 2,
  'Everything is projected off the front view: the top view goes above it (A), and the right side view goes to its right (C).'),
mc('d5-4', 'd5', 'Which projection standard does North America typically use?',
  ['First angle', 'Third angle', 'Isometric', 'Oblique'], 1,
  'Third angle: the picture plane sits between the object and the observer, so each view lands on the side it is seen from. Europe and Asia typically use first angle.'),
mc('d5-5', 'd5', 'How many principal orthographic views does an object have?',
  ['3', '4', '6', '8'], 2,
  'Top, front, right side, left side, rear and bottom: 6 directions, each 90° apart. Most drawings use top, front and right side.'),
mc('d5-6', 'd5', 'Which is a good reason to choose a different set of views than top, front and right side?',
  ['It reduces hidden lines and shows the most relevant features', 'It makes the drawing look more interesting to the client and the machinist', 'It avoids having to draw centerlines through any of the holes', 'It fits more views onto one sheet, which saves paper'], 0,
  'Maximize clarity: match an intuitive orientation, reduce hidden lines, and show the most relevant features.'),
mc('d5-7', 'd5', 'When do you need an auxiliary view?',
  ['When a surface is inclined, so no principal view shows its true shape', 'Whenever a part has more than one hole in the same face', 'When hidden lines would otherwise appear in the front view of the part', 'When the part is too large to fit in the standard three views on one sheet'], 0,
  'An auxiliary view is an orthographic projection at an angle to the principal views, onto a plane parallel to the inclined surface.'),
mc('d5-8', 'd5', 'A flat face blends smoothly into a curved face, with no edge. How is that blend shown in an orthographic view?',
  ['With a thin solid line', 'With a dashed hidden line', 'It is not drawn at all', 'With a thin centerline'], 2,
  'Orthographic views only include hard edges. A tangent change in curvature is not an edge.'),
mc('d5-9', 'd5', 'What is a miter line used for?',
  ['A 45° line used to transfer features between the top and side views', 'A line that marks where two parts are welded together', 'The thick line that separates the title block from the drawing area', 'A line that shows where a cutting plane passes through the part'], 0,
  'Project from the top view to the 45° miter line, then turn down into the side view. Construction lines are the thin temporary lines you use along the way.'),

/* ---------- Standards and linetypes ---------- */
mc('d6-1', 'd6', 'Where is the title block on an engineering drawing?',
  ['Top left', 'Top right', 'Bottom left', 'Bottom right'], 3,
  'Bottom right. It holds the company name, title, date, scale, creator and approvals, and the drawing and revision numbers.'),
mc('d6-2', 'd6', 'Which item does NOT belong in a bill of materials?',
  ['The name of each part', 'The quantity needed of each part', 'The material of each part', 'The tolerances of each part'], 3,
  'A BOM lists each component\'s name, quantity, part number and material. Tolerances go on the detail drawings.'),
mc('d6-3', 'd6', 'What does the revision column record?',
  ['Every change since the drawing was first made, with dates and approvals', 'The scale of each view, and any views that are not drawn to scale', 'The materials list, with the quantity and part number of each item in the assembly', 'The drawing number and the sheet size to use when printing it'], 0,
  'Revisions are numbered and dated, with a brief description and signatures. An ECN (Engineering Change Notice) explains the change in detail.'),
mc('d6-4', 'd6', 'Which line has the heaviest weight?',
  ['Object (visible) line', 'Hidden (dashed) line', 'Center (chain) line', 'Cutting plane line'], 3,
  'From the slides: cutting plane 0.80 mm (extra thick), object 0.60 mm (thick), hidden 0.30 mm (medium), and center and dimension lines 0.05 mm (thin).'),
mc('d6-5', 'd6', 'Which sample is a hidden line?' + LINES,
  ['1', '2', '3', '4'], 1,
  'Hidden lines are medium-weight, evenly dashed lines. Sample 1 is an object line, 3 is a centerline, and 4 is a cutting plane line with arrows.'),
mc('d6-6', 'd6', 'Which sample is a centerline?' + LINES,
  ['1', '2', '3', '4'], 2,
  'A centerline is thin, with alternating long and short dashes. It marks a circular or cylindrical feature.'),
mc('d6-7', 'd6', 'What is the difference between a chamfer and a fillet?',
  ['A chamfer is a bevelled edge at an angle; a fillet is a rounded edge', 'A chamfer is a rounded edge; a fillet is a bevelled edge at an angle', 'A chamfer is on an outside corner; a fillet is on an inside corner', 'A chamfer is cut by hand; a fillet is always machined on a lathe'], 0,
  'Both are usually small (under 1 in). A fillet is always tangent to both faces it joins.'),
mc('d6-8', 'd6', 'Why does a fillet at an inside corner make a part last longer?',
  ['It reduces the stress concentration, so cracks are less likely to start', 'It removes material, which makes the part lighter and less brittle', 'It hides the machining marks, which are where corrosion usually begins', 'It lets paint flow into the corner, which protects that spot from rust'], 0,
  'Sharp inside corners concentrate stress, and cracks start there. Fillets also improve appearance and safety, and leave material where a cutter naturally would.'),
mc('d6-9', 'd6', 'Which describes precision, technically?',
  ['Measurements that are all close to the true, accepted value', 'Repeated measurements that are close to one another', 'The smallest increment a measuring tool is able to display', 'The number of digits on a calculator'], 1,
  'Accuracy is closeness to the true value, and resolution is the smallest displayed increment. In EGAD dimensions, precision means the number of decimal places. Never use 4.'),

/* ---------- Dimensioning ---------- */
mc('d7-1', 'd7', 'What is a main advantage of baseline dimensioning from a datum?',
  ['Tolerance errors do not accumulate from one feature to the next', 'It needs the fewest dimensions of any dimensioning method on a drawing', 'It removes the need for a scale in the title block', 'It lets every dimension on the drawing be written without any units'], 0,
  'Every location is measured from the same datum, so errors do not stack up. It also means fewer calculations at the machine, where the machinist zeroes the readout on the datum.'),
mc('d7-2', 'd7', 'How do you dimension a through hole and a fillet?',
  ['Hole by radius (R), fillet by diameter (Ø)', 'Hole by diameter (Ø), fillet by radius (R)', 'Both by diameter', 'Both by radius'], 1,
  'A closed circular feature gets a diameter. An open curve or arc gets a radius.'),
mc('d7-3', 'd7', 'Which of these breaks a dimensioning rule?',
  ['Two extension lines cross', 'Two dimension lines cross', 'The longer dimension sits outside the shorter one', 'A small gap is left between the part and an extension line'], 1,
  'Extension lines may cross, but dimension lines never should. Placing longer dimensions outside shorter ones, and leaving a gap at the object, are both correct practice.'),
mc('d7-4', 'd7', 'To locate a hole horizontally and vertically, you dimension to…',
  ['its nearest edge', 'its centre', 'its far edge', 'the edge of the part only'], 1,
  'Always locate a hole to its centre mark, and give its size separately as a diameter.'),
mc('d7-5', 'd7', 'Where should the drawing\'s units go?',
  ['After every dimension', 'In the notes', 'In the bill of materials', 'Nowhere, units are assumed'], 1,
  'State the units once in the notes. Only add them to an individual dimension when needed for clarity, like 1" VALVE.'),
mc('d7-6', 'd7', 'What does "TYP" next to a fillet dimension mean?',
  ['The dimension applies to all the identical fillets', 'The dimension is a typical value, so it has no tolerance', 'The fillet is optional and can be left out when machining', 'The dimension is approximate and is checked at assembly'], 0,
  'TYP, or a note like "4 HOLES", means the same feature repeats. Only use it when there is no ambiguity about what it covers.'),
mc('d7-7', 'd7', 'What should you do instead of dimensioning to a hidden line?',
  ['Dimension it anyway, and add a general note saying that line is hidden', 'Dimension the feature in a view where it is visible, or in a section', 'Leave the feature undimensioned and let the machinist decide', 'Redraw the hidden line as a solid object line so it can be dimensioned'], 1,
  'Dimension each feature in the view where its shape is shown best, and avoid hidden lines. A section view often reveals the feature.'),
mc('d7-8', 'd7', 'A counterbored hole callout must include…',
  ['Only the small hole diameter and the depth of the hole', 'Both diameters and the depth of the larger hole', 'Both diameters and the 82° countersink angle of the head', 'The large diameter and the total depth'], 1,
  'Counterbore: both hole diameters and the depth of the larger one. Countersink: both diameters and the taper angle. Through holes say THRU ALL, and blind holes need a depth.'),
mc('d7-9', 'd7', 'Which rule about leaders is correct?',
  ['A leader should be horizontal and touch the dimension text', 'A leader should be vertical and end on the edge of the hole', 'A leader is angled and points to the centre of the hole', 'A leader can be at any angle and point anywhere on the hole'], 2,
  'Leaders are angled, point at the centre of the hole, and their horizontal shoulder comes off the mid-height of the note.'),
mc('d7-10', 'd7', 'What does NTS on a dimension mean?',
  ['Not to scale', 'Nominal thread size', 'No tolerance specified', 'Note to supplier'], 0,
  'A dimension that is not drawn to scale is marked NTS or NOT TO SCALE. Sometimes it is just underlined.'),

/* ---------- Section views ---------- */
mc('d8-1', 'd8', 'In a section view, what gets hatched?',
  ['Every surface you can see anywhere in the section view', 'Only the surfaces the cutting plane passes through', 'Only the surfaces behind the cutting plane, seen through it', 'Only the outline of the part in that view'], 1,
  'Imagine glass along the cutting plane: anything touching the glass is hatched with thin lines, usually at 45°.'),
mc('d8-2', 'd8', 'In a section view, hidden lines beyond the cutting plane are…',
  ['always drawn', 'usually not shown', 'drawn as centerlines', 'drawn extra thick'], 1,
  'The section exists to avoid a mess of hidden lines. Object lines behind the cutting plane are still drawn.'),
mc('d8-3', 'd8', 'In a half section, how are the two halves shown?',
  ['Both halves show hidden lines, split by a thick object line', 'Neither half shows hidden lines, and a centerline splits them', 'Only the sectioned half shows hidden lines, split by a centerline', 'Both halves are hatched, split by a cutting plane line'], 1,
  'The sectioned half already shows the inside, so hidden lines in the other half would repeat it.'),
mc('d8-4', 'd8', 'An aligned cutting plane passes lengthwise through a thin rib (under 1 cm thick). How is the rib drawn?',
  ['Fully hatched', 'Not hatched', 'With hidden lines', 'Left out completely'], 1,
  'Thin ribs and webs cut lengthwise are not hatched, even though the plane passes through them. Hatching them would make the part look solid.'),
mc('d8-5', 'd8', 'In an assembly section view, how should adjacent parts be hatched?',
  ['All at 45° in the same direction, so they look uniform', 'In opposite directions, at 90° to each other if possible', 'Only the largest part is hatched; the rest are left clear', 'With dashed lines for the parts that sit behind the others'], 1,
  'Opposite directions make it obvious where one part ends and the next begins.'),
mc('d8-6', 'd8', 'An offset cutting plane has jogs in it. In the section view, the jogs…',
  ['appear as thin solid lines across the section', 'do not appear, since they are not real edges', 'appear as hidden lines in the section view', 'are hatched twice to show the change in depth'], 1,
  'The jogs are drawn on the cutting plane line, but they are not real edges, so they do not show up in the section. Jogs must be perpendicular to the view.'),
mc('d8-7', 'd8', 'What do the arrows at the ends of a cutting plane line show?',
  ['The direction you look to see the section', 'The direction the saw moves to cut the part', 'Where the dimensions for the section start', 'The side of the part that gets hatched'], 0,
  'The line shows where the cut is, the arrows show the viewing direction, and the letters (A–A) name the section view.'),
mc('d8-8', 'd8', 'Which section type removes only a small local region to show something inside?',
  ['Full section', 'Half section', 'Broken-out section', 'Offset section along a stepped plane'], 2,
  'A broken-out section cuts away just a small area, bounded by a break line. A full section cuts all the way through, and a half section cuts a quarter of a symmetric part.'),

/* ---------- Threads, holes, tools ---------- */
mc('d9-1', 'd9', 'What does M12 × 1.75 mean?',
  ['12 threads per mm, 1.75 mm long', 'Major diameter 12 mm, pitch 1.75 mm', 'Minor diameter 12 mm, 1.75 threads per inch', 'Major diameter 1.75 mm, 12 threads'], 1,
  'Metric threads are named M (major diameter) × (pitch), both in mm. Pitch is the distance between adjacent threads.'),
num('d9-2', 'd9', 'A 3/8-24 UNF screw is turned into a tapped hole. How many full turns move it 0.50 in deeper?', '12',
  'The 24 is threads per inch, and one turn advances one thread.',
  '24 threads per inch means one turn advances 1/24 in. 0.50 in ÷ (1/24 in) = 12 turns.'),
num('d9-3', 'd9', 'How many full turns does an M8 × 1.25 screw need to advance 10 mm?', '8',
  'Pitch is the advance per turn.',
  '10 mm ÷ 1.25 mm per turn = 8 turns.'),
mc('d9-4', 'd9', 'When should you choose fine threads over coarse threads?',
  ['When the screw is wider than the hole is deep, or it may vibrate loose', 'When assembling soft materials like aluminium, brass or plastic parts together', 'When you need fast assembly with as few turns as possible', 'When a large screw must resist stripping and cross-threading'], 0,
  'Fine threads engage more threads per thickness and resist vibration loosening. Coarse threads suit soft materials and rugged use, resist stripping and cross-threading, and are faster. Rule from class: diameter &gt; depth, use fine.'),
mc('d9-5', 'd9', 'What does a tap do, and what does a die do?',
  ['A tap cuts internal threads; a die cuts external threads', 'A tap cuts external threads; a die cuts internal threads', 'Both cut internal threads', 'A tap drills holes; a die polishes them'], 0,
  'Taps thread holes. Dies thread rods and bolts.'),
mc('d9-6', 'd9', 'Why can\'t you tap threads all the way to the bottom of a blind hole?',
  ['The tap has a tapered tip', 'Blind holes are too shallow', 'Taps only work in metal', 'The chips melt'], 0,
  'The tap\'s tapered lead-in means the last few threads at the bottom of a blind hole are never fully formed.'),
mc('d9-7', 'd9', 'Which cross-section shows a counterbored hole?',
  [hole('cs'), hole('cb'), hole('blind'), hole('thru')], 1,
  'A counterbore is a larger flat-bottomed hole with a set depth over a smaller through hole, so a screw head sits flush. The conical recess is a countersink, the hole that stops partway is a blind hole, and the straight hole of one size is a plain through hole.'),
mc('d9-8', 'd9', 'What is a spotface?',
  ['A shallow counterbore that gives the head a flat surface to sit on', 'A conical recess that lets a flat head sit flush with the surface', 'A threaded hole that passes all the way through the part', 'A blind hole with a pointed bottom left by the drill tip'], 0,
  'Spotfaces clean up a rough or uneven surface so the fastener seats squarely.'),
mc('d9-9', 'd9', 'Which part of a vernier caliper measures the depth of a hole?',
  ['The external jaws', 'The internal jaws', 'The depth probe', 'The vernier scale'], 2,
  'External jaws measure outside sizes, internal jaws measure inside sizes, and the depth probe slides out the end to measure depth.'),
mc('d9-10', 'd9', 'On a manual vertical milling machine, how is the cut made?',
  ['The workpiece is clamped to the table and moved against a spinning tool', 'The workpiece spins in a chuck while a fixed tool cuts along its length', 'The tool moves over the part while the table stays clamped in place', 'The workpiece is pushed through a die that shapes it in a single pass'], 0,
  'Cranks move the table in x, y and z under the spinning end mill. Machinists set a datum by zeroing the digital readout, which is why baseline dimensioning suits machining.'),
mc('d9-11', 'd9', 'A tape measure reads in 1/16 in steps. How would you write 23.4375 in on it?',
  ['23 3/8 in', '23 7/16 in', '23 1/2 in', '23 9/16 in'], 1,
  '0.4375 × 16 = 7, so it is 7/16. Context matters: a tape measure is read in powers-of-two fractions, not decimals.'),

mc('d3-11', 'd3', 'Engineering is a self-regulated profession. According to lecture, what does that make engineers responsible for?',
  ['Protecting the profession, governing themselves and making their voices heard', 'Nothing: the provincial government handles all discipline for engineers', 'Setting their own fees by law and limiting how many people can be licensed each year', 'Writing the laws that govern engineering and enforcing them in court'], 0,
  'Self-regulation means the profession polices itself: dealing with problems promptly (reported in the blue pages of Engineering Dimensions), electing its own council and speaking up in public policy.'),
mc('d3-12', 'd3', 'In practice, what does the hierarchy of obligations require of a practitioner?',
  ['Report unsafe work, explain consequences and inform the public objectively', 'Side with the employer, since the employer pays and carries all of the legal risk', 'Keep safety concerns inside the company until a manager approves', 'Refuse any pay for work that is done in the public interest'], 0,
  'Duty to the public comes first, so a practitioner must report unsafe work ("whistleblowing") and explain consequences. Accepting fair compensation is fine.'),
mc('d3-13', 'd3', 'Which of these comes with being a licensed engineer in Ontario, according to the slides?',
  ['A duty to stay current and to practise only within your field', 'The right to sign off on designs in any engineering discipline', 'No responsibility for the work done by your subordinates', 'The right to share client information with other licensed engineers'], 0,
  'A P.Eng. may use the title and stamp designs, but takes responsibility for their own work and their subordinates\', keeps confidences, gives due credit, avoids or discloses conflicts of interest, and must practise only within their competence.'),
mc('d3-14', 'd3', 'Who may use the title "engineer" and stamp engineering designs in Ontario?',
  ['A licensed professional engineer (P.Eng.)', 'Anyone with an accredited engineering degree', 'Anyone working in a technical job', 'Any member of Engineers Canada'], 0,
  'The title and the right to sign and seal designs belong to licence holders. A degree alone is the academic requirement, not the licence.'),
mc('d7-11', 'd7', 'How should dimension figures be lettered on a drawing?',
  ['Horizontally, including angle dimensions', 'Aligned with each dimension line', 'Vertically for vertical dimensions', 'In any direction, as long as they are readable'], 0,
  'Best practice 2 from the week 4 slides: letter dimensions horizontally, so the drawing reads from the bottom without turning the page. That includes angles.'),
mc('d7-12', 'd7', 'Where should the units of a drawing appear?',
  ['Once in the notes, and on a dimension only when needed for clarity', 'After every dimension, so no measurement can be misread', 'In the scale field of the title block, written right next to the scale', 'Nowhere, because drawings are always in millimetres'], 0,
  'Repeating mm on every dimension adds clutter. State the units once in the notes, and add them to a single dimension only when it would otherwise be unclear.'),
mc('d7-13', 'd7', 'Where are the diameter and length of a solid cylinder preferably dimensioned?',
  ['In the rectangular view', 'In the circular view', 'In an isometric view', 'Split between the two views'], 0,
  'Best practice 16: show both in the rectangular (side-on) view. It does not apply to holes, which are called out with a leader to the circular view.'),
mc('d7-14', 'd7', 'Should a dimension that can be worked out from two others also be shown?',
  ['No: show only the dimensions needed to make or inspect the part', 'Yes: extra dimensions make the drawing safer and easier to manufacture', 'Yes, but only if it is placed in a different view', 'Only if it is the overall length or the overall width'], 0,
  'Best practice 9. Redundant dimensions can conflict once tolerances come in, and they clutter the drawing.'),
mc('d7-15', 'd7', 'Which scales does the week 4 lecture suggest for a metric drawing?',
  ['Whole-number scales in steps of 5, like 1:10 or 1:25', 'Fractions of an inch, like 1:4, 1:8 or 1:16', 'Any scale that fills the page best, even one like 1:3.7', 'Always 1:1, so the part is shown at true size'], 0,
  'Use whole-number scales. Metric drawings use steps of 5 (1:10, 1:25), and imperial drawings use inch fractions (1:4, 1:8, 1:16). Whatever you pick, put it in the title block.'),
/* ---------- Tolerances and fits ---------- */
num('d11-1', 'd11', 'A shaft is dimensioned 25.00 <sup>+0.05</sup><sub>−0.02</sub> mm. What is its tolerance, in mm?', '0.07',
  'Tolerance = upper limit − lower limit.',
  'The limits are 25.05 and 24.98 mm, so the tolerance is 25.05 − 24.98 = 0.07 mm. It is the total amount the size may vary, not either deviation alone.', null, null, { tol: 0.001 }),
mc('d11-2', 'd11', 'Which way of writing a tolerance is equal bilateral?',
  ['25.0 ± 0.1', '25.0 +0.1 / −0.0', '25.1 over 24.9 (limit dimensions)', '25.0 +0.2 / −0.1'], 0,
  'Equal bilateral (symmetric) tolerancing allows the same amount each way. +0.1/−0.0 is unilateral, +0.2/−0.1 is unequal bilateral, and writing both limits is limit dimensioning.'),
multi('d11-3', 'd11', 'A hole is 12.00 to 12.05 mm. The shaft that fits in it is 11.90 to 11.97 mm.', [
  { ask: 'What is the minimum clearance (the allowance), in mm?', ans: '0.03', tol: 0.001, hint: 'The tightest fit: smallest hole, largest shaft.', why: '12.00 − 11.97 = 0.03 mm. It is positive, so the parts always clear.' },
  { ask: 'What is the maximum clearance, in mm?', ans: '0.15', tol: 0.001, hint: 'The loosest fit: largest hole, smallest shaft.', why: '12.05 − 11.90 = 0.15 mm.' }
], 'num'),
mc('d11-4', 'd11', 'A hole is 12.00 to 12.05 mm. The shaft that fits in it is 11.90 to 11.97 mm. What kind of fit is it?',
  ['Clearance fit', 'Interference fit', 'Transition fit', 'Line fit'], 0,
  'Even the largest shaft (11.97) is smaller than the smallest hole (12.00), so there is always a gap. That is a clearance fit.'),
mc('d11-5', 'd11', 'A bearing is pressed onto a shaft so it cannot slip. Which fit is that?',
  ['Interference fit: the shaft is always bigger than the hole', 'Clearance fit: the shaft is always smaller than the hole', 'Transition fit: it can be either, depending on the actual sizes', 'Any fit, as long as the tolerances are tight'], 0,
  'A press fit needs the shaft to be larger than the hole at every combination of sizes, so it must be forced on. A transition fit can come out loose or tight, depending on the parts you happen to pick.'),
num('d11-6', 'd11', 'Three blocks, each 20.0 ± 0.1 mm thick, are stacked. What is the largest the stack can be, in mm (worst case)?', '60.3',
  'Worst case: every block at its upper limit.',
  'Each block can be 20.1 mm, so 3 × 20.1 = 60.3 mm. The tolerances add up: 60.0 ± 0.3 mm. That stack-up is why the order of dimensions matters.', null, null, { tol: 0.001 }),
mc('d11-7', 'd11', 'Why does baseline (datum) dimensioning give tighter control of feature positions than chain dimensioning?',
  ['Every feature is measured from one datum, so tolerances do not add up', 'It needs fewer dimensions overall, so there is less to tolerance and inspect', 'Chain dimensions are not allowed to carry their own tolerances', 'Baseline dimensioning only works when every dimension is a limit dimension'], 0,
  'In a chain, each dimension starts where the last one ended, so their tolerances stack up along the part. From a common baseline, each position has only its own tolerance.'),
mc('d11-8', 'd11', 'A dimension on a drawing has no tolerance written next to it. What tolerance applies?',
  ['The general tolerance in the title block', 'Zero: it must be made exactly to size', 'Whatever tolerance the machinist thinks is reasonable', 'None, because untoleranced dimensions are only for reference'], 0,
  'Every dimension needs a tolerance. Ones without their own get the general tolerance on the drawing, often set by the number of decimal places. Reference dimensions are marked in parentheses instead.'),

/* ---------- GD&T ---------- */
mc('d12-1', 'd12', 'A part is located against a primary, a secondary and a tertiary datum. How many degrees of freedom does each one remove?',
  ['3, 2, 1', '2, 2, 2', '1, 2, 3', '6, 0, 0'], 0,
  'The primary datum plane touches at least 3 points and removes 3 degrees of freedom (one translation, two rotations). The secondary touches 2 points and removes 2. The tertiary touches 1 point and removes the last 1. Together: all 6.'),
mc('d12-2', 'd12', 'In what order are the compartments of a feature control frame read?',
  ['Symbol, then tolerance (with Ø and modifier), then datums in order of precedence', 'Datums in order of precedence, then the symbol, then the tolerance zone size and modifier', 'Tolerance first, then the symbol, then the datums from tertiary to primary', 'Symbol, then the datums from primary to tertiary, then the tolerance'], 0,
  'Left to right: what is controlled (for example position), how much (Ø0.1 Ⓜ), and relative to what (A, then B, then C). The datum order matters because it is the order the part is set up in.'),
mc('d12-3', 'd12', 'A hole has a position tolerance of Ø0.2 relative to datums A, B and C. What is the tolerance zone?',
  ['A Ø0.2 cylinder around the true position that the hole\'s axis must stay inside', 'A 0.2 mm square around the true position that the hole\'s centre must stay inside', 'The hole\'s diameter may be up to 0.2 mm bigger or smaller than its nominal size', 'The edge of the hole may sit up to 0.2 mm from where the drawing puts it'], 0,
  'The Ø symbol makes the zone cylindrical. The true position comes from basic (boxed) dimensions from the datums, and the axis of the actual hole has to fall inside the zone. A ± coordinate tolerance would give a square zone instead.'),
mc('d12-4', 'd12', 'What is the maximum material condition (MMC) of a hole and of a shaft?',
  ['Hole: its smallest size. Shaft: its largest size.', 'Hole: its largest size. Shaft: its smallest size.', 'The largest size for both', 'The nominal size for both'], 0,
  'MMC is the size at which the part has the most material. A hole has the most material around it when it is smallest, and a shaft has the most when it is largest. LMC is the opposite.'),
num('d12-5', 'd12', 'A hole is toleranced Ø10.0 to Ø10.2 mm, with a position tolerance of Ø0.1 at MMC. The hole is made at Ø10.15. How big is the position tolerance zone now, in mm?', '0.25',
  'Bonus tolerance = how far the actual size has departed from MMC.',
  'The hole\'s MMC is its smallest size, Ø10.0. It is 0.15 mm larger, so it gets 0.15 mm of bonus: 0.1 + 0.15 = Ø0.25. A bigger hole can be further off position and still fit its mating pin.', null, null, { tol: 0.001 }),
num('d12-6', 'd12', 'A pin is toleranced Ø7.90 to Ø8.00 mm, with axis straightness of Ø0.05 at MMC. The pin measures Ø7.94. How much straightness tolerance is allowed, in mm?', '0.11',
  'For a shaft, MMC is the largest size.',
  'MMC = 8.00. The pin is 0.06 under it, so the bonus is 0.06 and the zone is 0.05 + 0.06 = Ø0.11. Under RFS (no modifier) it would stay Ø0.05 at every size.', null, null, { tol: 0.001 }),
mc('d12-7', 'd12', 'Which geometric control never uses a datum?',
  ['Flatness', 'Perpendicularity', 'Parallelism', 'Position'], 0,
  'Form controls (flatness, straightness, circularity, cylindricity) describe a feature by itself, so they have no datum. Orientation controls (perpendicularity, parallelism, angularity) and position only make sense relative to a datum.'),
mc('d12-8', 'd12', 'A straightness frame is attached to the Ø dimension of a pin, and its tolerance starts with Ø. What does it control?',
  ['The straightness of the pin\'s axis, in a cylindrical zone', 'The straightness of each line element on the pin\'s surface', 'The flatness of the end face of the pin', 'The location of the pin\'s axis relative to the datum reference frame'], 0,
  'Attached to the size dimension, with Ø, straightness applies to the derived axis and may use MMC. Attached to the surface (or to an extension line from it), it controls each line element on the surface, and the zone is two parallel lines.'),
mc('d12-9', 'd12', 'What does RFS (regardless of feature size) mean for a geometric tolerance?',
  ['The tolerance stays the same at every actual size: no bonus', 'The tolerance grows as the feature departs from MMC, giving a bonus', 'The feature itself may be made at any size at all', 'The tolerance only applies when the feature is at its largest size'], 0,
  'RFS is the default when there is no Ⓜ or Ⓛ modifier. The zone is fixed. Bonus tolerance only exists with an MMC or LMC modifier.'),

/* ---------- Fasteners, bearings and shafts ---------- */
mc('d13-1', 'd13', 'What is the difference between a bolt and a screw, as used in the slides?',
  ['A bolt goes through and takes a nut; a screw threads into a tapped hole', 'A bolt always has a hex head, and a screw always has a slotted or Phillips head', 'A bolt has metric threads, and a screw has imperial (inch) threads', 'A bolt is always longer and thicker than a screw of the same material'], 0,
  'The difference is how they are used: a bolt with a nut clamps parts with clearance holes, and a screw is turned into threads in one of the parts. The head and drive can be anything for either.'),
mc('d13-2', 'd13', 'Why put a flat washer under a bolt head?',
  ['To spread the clamping load and protect the surface', 'To make up for a bolt that is a little too long for the joint', 'To stop heat from conducting through the bolt into the part', 'To lock the threads so the nut can never work loose'], 0,
  'A flat washer spreads the load and keeps the head from digging in, which matters on soft materials. Lock washers (split, toothed) are the ones meant to resist loosening from vibration.'),
mc('d13-3', 'd13', 'Which bearing suits a car wheel hub, which carries large radial loads and large axial loads from cornering?',
  ['Tapered roller bearing', 'Deep-groove ball bearing', 'Thrust bearing', 'Linear bearing'], 0,
  'Tapered rollers sit at an angle, so they carry heavy radial and axial loads together. A thrust bearing is mainly for axial load, and a linear bearing guides sliding motion, not rotation.'),
mc('d13-4', 'd13', 'Why do roller bearings carry more load than ball bearings of the same size?',
  ['Rollers touch the races along a line, balls only at a point', 'Rollers are always made from a harder grade of bearing steel', 'Rollers spin faster, so they share the load more evenly between them', 'Ball bearings have no cage, so the balls can bunch up'], 0,
  'Line contact spreads the load over more area. The trade-off is that ball bearings have less friction and run at higher speeds.'),
mc('d13-5', 'd13', 'What is a sleeve bearing (bushing)?',
  ['A plain tube the shaft turns in, with no rolling elements', 'A ball bearing pressed into a protective metal sleeve', 'A bearing that is designed to carry only axial (thrust) load', 'A bearing that guides straight-line sliding along a rail, not rotation'], 0,
  'A bushing is just a sliding surface, often bronze or plastic. It is cheap, compact and quiet, but has more friction and wear than a rolling-element bearing.'),
mc('d13-6', 'd13', 'A motor drives a spur gear mounted on a shaft. Which loads does the shaft carry?',
  ['Torsion from the torque, plus bending from the tooth forces', 'Only torsion, because a spur gear makes no sideways force', 'Only axial load, pushing the shaft along its own length', 'Only bending, since all the torque goes into the gear'], 0,
  'The torque twists the shaft (torsion), and the force on the gear teeth pushes the shaft sideways (transverse load, which bends it). Helical gears add an axial load as well.'),
mc('d13-7', 'd13', 'What does a key in a keyway do?',
  ['Makes a gear or pulley turn with its shaft, so torque gets through', 'Holds a bearing tightly in its housing so the outer race cannot spin', 'Locks a nut onto a bolt so vibration cannot loosen it', 'Lines up two shafts end to end inside a rigid sleeve coupling housing'], 0,
  'The key sits in a slot in both the shaft and the hub, so the two must turn together. A set screw or a shoulder stops axial sliding.'),

/* ---------- Power transmission ---------- */
num('d14-1', 'd14', 'A 12-tooth gear on a 1200 rpm motor drives a 48-tooth gear. What is the output speed, in rpm?', '300',
  'Gear ratio = driven teeth ÷ driver teeth.',
  'The ratio is 48 ÷ 12 = 4, so the output turns 4 times slower: 1200 ÷ 4 = 300 rpm.'),
num('d14-2', 'd14', 'A 12-tooth gear on the motor drives a 48-tooth gear. The motor gives 0.50 N·m. What is the output torque, in N·m, with no losses?', '2',
  'Power stays the same (ideal), so torque goes up by the same factor that speed goes down.',
  '0.50 × 4 = 2.0 N·m. A reduction trades speed for torque. With friction, the output is a little lower.', null, null, { tol: 0.001 }),
num('d14-3', 'd14', 'A two-stage reducer has a 10-tooth gear driving a 40-tooth gear, then a 12-tooth gear on the same shaft as the 40 driving a 36-tooth gear. The input is 1800 rpm. What is the output speed, in rpm?', '150',
  'Multiply the stage ratios.',
  'Stage 1: 40/10 = 4. Stage 2: 36/12 = 3. Total 4 × 3 = 12, so 1800 ÷ 12 = 150 rpm. Two stages give a large ratio without one huge gear.'),
mc('d14-4', 'd14', 'An idler gear is added between a driver and a driven gear. What changes?',
  ['Only the direction the output turns', 'The speed ratio between input and output', 'The output torque, but not the speed', 'Nothing at all: it only adds friction'], 0,
  'The ratio depends only on the first and last gears, because the idler\'s teeth cancel out. Each extra external mesh flips the direction, so the output now turns the same way as the input.'),
mc('d14-5', 'd14', 'Which gear set gives a very large reduction in one stage, with shafts at 90°, and often cannot be back-driven?',
  ['Worm and worm wheel', 'Two spur gears', 'Straight bevel gears', 'Rack and pinion'], 0,
  'A single-start worm advances the wheel one tooth per turn, so a 40-tooth wheel gives 40:1. High friction often makes it self-locking, which suits lifts and hoists. Bevel gears also turn 90°, but with modest ratios.'),
mc('d14-6', 'd14', 'Which converts rotation into straight-line motion?',
  ['Rack and pinion', 'Bevel gears', 'Helical gears', 'Universal joint'], 0,
  'The pinion turns and the flat toothed rack slides. Bevel and helical gears connect rotating shafts, and a universal joint passes rotation between shafts at an angle.'),
mc('d14-7', 'd14', 'Why choose helical gears over spur gears?',
  ['They are quieter and smoother, but push the shaft axially', 'They are cheaper and simpler to cut than spur gears', 'They give a much larger ratio in a single stage', 'They connect shafts that meet at 90° with no extra parts'], 0,
  'Angled teeth engage gradually, so they are quieter and carry more load. The angle also pushes along the shaft, so the bearings have to take thrust.'),
mc('d14-8', 'd14', 'Which coupling should join two shafts that may be slightly misaligned and see shock loads?',
  ['A flexible coupling', 'A rigid coupling', 'A universal joint', 'A keyed rigid sleeve'], 0,
  'A flexible coupling (jaw with an elastomer spider, bellows, beam) takes up small misalignment and damps shocks. A rigid coupling needs near-perfect alignment. A universal joint is for shafts at a large angle.'),

/* ---------- Actuators and control ---------- */
mc('d15-1', 'd15', 'On a DC motor\'s torque–speed curve, where is torque largest?',
  ['At zero speed (the stall torque)', 'At the no-load speed (the top speed)', 'Halfway between', 'Torque is the same at every speed'], 0,
  'For a DC motor the curve is a straight line from the stall torque at zero speed down to zero torque at the no-load speed. Power is zero at both ends.'),
num('d15-2', 'd15', 'A motor gives 0.10 N·m at 3000 rpm. What mechanical power is that, in W? Give 3 significant figures.', '31.4',
  'P = Tω, with ω in rad/s.',
  'ω = 3000 × 2π / 60 = 314.2 rad/s. P = 0.10 × 314.2 = 31.4 W.', null, null, { sf: 3, unit: 'W' }),
num('d15-3', 'd15', 'A DC motor has a stall torque of 0.80 N·m and a no-load speed of 400 rad/s. What is its maximum mechanical power, in W?', '80',
  'On a straight torque–speed line, power peaks at half the stall torque and half the no-load speed.',
  'P = (0.80/2) × (400/2) = 0.40 × 200 = 80 W.'),
num('d15-4', 'd15', 'A stepper motor has 200 steps per revolution. How many steps turn it 90°?', '50',
  'Find the angle of one step first.',
  '360° ÷ 200 = 1.8° per step, and 90 ÷ 1.8 = 50 steps. Counting steps gives the position without a sensor (open loop), as long as no steps are skipped.'),
mc('d15-5', 'd15', 'What makes a servo motor different from a plain DC motor?',
  ['It has built-in position feedback, so it holds a commanded angle', 'It has no brushes, so it lasts much longer than a plain brushed DC motor', 'It moves in fixed angular steps that are counted without a sensor', 'It runs on compressed air instead of electricity'], 0,
  'A hobby servo combines a DC motor, a gearbox, a potentiometer or encoder, and a control circuit. You command an angle and it drives until the feedback matches.'),
mc('d15-6', 'd15', 'Why does a motor need an H-bridge?',
  ['Its four switches can reverse the motor voltage, so it runs both ways', 'It steps the supply voltage up so the motor can reach its full rated speed', 'It measures the motor\'s speed so the controller can correct it', 'It converts the AC from the wall outlet into DC for the motor'], 0,
  'Closing one diagonal pair of switches drives current one way, and the other pair drives it the other way. Combined with PWM, it controls both speed and direction.'),
num('d15-7', 'd15', 'A 12 V PWM signal is on for 2 ms of every 8 ms period. What average voltage does the motor see, in V?', '3',
  'Duty cycle = on time ÷ period.',
  'Duty = 2/8 = 25%, and 0.25 × 12 = 3 V. The motor\'s inertia smooths the pulses, so it runs as if given 3 V.'),
mc('d15-8', 'd15', 'Which statement about pneumatic and hydraulic actuators is true?',
  ['Hydraulics give huge forces; pneumatics are fast but hard to stop mid-stroke', 'Pneumatics give larger forces than hydraulics, because air is lighter than oil', 'Hydraulics run on compressed air, and pneumatics run on pressurized oil', 'Both can be stopped at any exact position as easily as an electric servo motor'], 0,
  'Oil barely compresses and runs at high pressure, so hydraulics are strong and stiff. Air compresses, so pneumatic cylinders are springy and mostly used end to end.'),
mc('d15-9', 'd15', 'What is an advantage of a brushless DC motor over a brushed one?',
  ['No brushes to wear out, and higher efficiency', 'It needs no controller', 'It is always cheaper', 'It can run directly on a battery with no electronics'], 0,
  'Brushless motors switch the coils electronically instead of with brushes and a commutator. They last longer and are more efficient, but they need a driver circuit.'),

/* ---------- Sensors ---------- */
mc('d16-1', 'd16', 'How does a strain gauge work?',
  ['Its resistance changes as it stretches or compresses', 'It makes a small voltage when one end of it is heated', 'Its capacitance changes as an object moves closer to it', 'It counts light pulses through a slotted disc on a shaft'], 0,
  'A thin foil pattern glued to a part stretches with it, so its resistance changes slightly. The change is tiny, so it is measured with a Wheatstone bridge. Load cells use strain gauges.'),
mc('d16-2', 'd16', 'What does a thermocouple measure, and how?',
  ['Temperature, from the voltage where two different metals meet', 'Temperature, from how the resistance of a metal wire changes', 'Displacement, from a core moving inside a set of coils', 'Force, from a thin metal foil that stretches with the part'], 0,
  'Two dissimilar metals joined together produce a voltage that depends on the temperature difference between the hot and reference junctions (the Seebeck effect). The resistance-based sensors are RTDs and thermistors.'),
mc('d16-3', 'd16', 'What does an LVDT measure?',
  ['Linear position, with no contact between core and coils', 'Temperature, from the voltage across two joined metals', 'Rotational speed, by counting pulses from a magnet', 'Light intensity, from a photodiode behind a lens'], 0,
  'A linear variable differential transformer has a moving iron core inside coils. The core\'s position changes how much voltage each secondary coil picks up. There is no rubbing contact, so it lasts and has very fine resolution.'),
mc('d16-4', 'd16', 'A sensor detects an object nearby because the object changes an electric field between two plates. What kind of sensor is it?',
  ['Capacitive', 'Strain gauge', 'Thermocouple', 'LVDT'], 0,
  'An object near the plates changes the capacitance. Capacitive sensors are used for proximity, liquid level and touchscreens.'),
num('d16-5', 'd16', 'A temperature sensor outputs 0.50 V at 0 °C and 4.50 V at 100 °C, in a straight line. What is its sensitivity, in mV/°C?', '40',
  'Sensitivity = change in output ÷ change in input.',
  '(4.50 − 0.50) V ÷ 100 °C = 0.040 V/°C = 40 mV/°C.'),
mc('d16-6', 'd16', 'A scale always reads 2.0 kg too high, but repeats the same reading to ±0.01 kg. How would you describe it?',
  ['Precise (repeatable) but not accurate', 'Accurate (close to true) but not precise', 'Both accurate and precise, since it repeats', 'Neither, because the readings repeat'], 0,
  'Accuracy is closeness to the true value. Precision (repeatability) is how close repeated readings are. A constant offset like this can be calibrated out.'),
mc('d16-7', 'd16', 'What does linearity describe for a sensor?',
  ['How closely its output follows a straight line', 'The smallest change in input it can detect', 'The span from its lowest to its highest reading', 'How quickly the output responds to a sudden change'], 0,
  'Linearity is how far the calibration curve strays from a straight line. The smallest detectable change is resolution, the span is range, and response time is a separate property.'),
mc('d16-8', 'd16', 'A small sensor signal is buried in electrical noise from nearby motors. What helps?',
  ['Shielded cables, filtering and averaging', 'Using a longer unshielded wire to the sensor', 'Reading the sensor less often to save time', 'Raising the motor voltage so it runs smoother'], 0,
  'Improve the signal-to-noise ratio: keep the noise out (shielding, twisted pairs, short wires) and remove what gets in (filtering, averaging several samples).'),

/* ---------- Project management ---------- */
mc('d17-1', 'd17', 'What does a Gantt chart show?',
  ['Tasks as bars on a timeline, with dependencies and milestones', 'The cost of every part and how it adds up over the whole project', 'The weights and scores from the decision matrix for each design', 'Who reports to whom on the team, as an organization chart'], 0,
  'Each row is a task, and its bar spans its scheduled time. Arrows show which tasks must finish first, and diamonds mark milestones such as design reviews.'),
num('d17-2', 'd17', 'Task A takes 3 days. B (4 days) and C (2 days) both need A to finish first. D (3 days) needs both B and C. What is the shortest time to finish the project, in days?', '10',
  'Find the longest path through the dependent tasks.',
  'B and C can run at the same time after A, but D must wait for the longer one, B. A → B → D = 3 + 4 + 3 = 10 days. That is the critical path.'),
mc('d17-3', 'd17', 'Task A takes 3 days. B (4 days) and C (2 days) both need A to finish first. D (3 days) needs both B and C. What happens if task C slips by 1 day?',
  ['Nothing: C has 2 days of slack', 'The project finishes 1 day late', 'The project finishes 2 days late', 'B has to start later'], 0,
  'C takes 2 days but runs alongside B, which takes 4. C can slip up to 2 days before it holds up D. Any delay on the critical path (A, B or D) delays the whole project.'),
mc('d3-x1', 'd3', 'Who holds the duty to consult Indigenous peoples when a project may affect their Aboriginal or treaty rights?',
  ['The Crown (the federal or provincial government)', 'Only the engineer of record', 'The company building the project, and nobody else', 'Professional Engineers Ontario (PEO), the regulator'], 0,
  'The duty comes from section 35 of the Constitution Act, 1982 and belongs to the Crown. Some procedural parts can be delegated to the project proponent, so engineers on such projects need to understand it and plan consultation into the schedule.'),

num('w-1', 'tw', 'A part is dimensioned 10.0 ± 0.1 mm. What is its tolerance, in mm?', '0.2', 'Tolerance = upper limit − lower limit.', '10.1 − 9.9 = 0.2 mm.', null, null, { tol: 0.001 }),
mc('w-2', 'tw', 'In third-angle projection, where is the top view placed?', ['Above the front view', 'Below the front view', 'To the left of the front view', 'Behind the front view'], 0, 'Third-angle projection, the North American standard, puts each view on the side it is seen from: the top view above, the right side view to the right.'),
num('w-3', 'tw', 'A 10-tooth gear turning at 900 rpm drives a 30-tooth gear. What is the output speed, in rpm?', '300', 'Ratio = driven teeth ÷ driver teeth.', '30/10 = 3, so 900 ÷ 3 = 300 rpm (with 3 times the torque).'),
mc('w-4', 'tw', 'How many degrees of freedom does the primary datum remove?', ['3', '2', '1', '6'], 0, 'Primary 3, secondary 2, tertiary 1: six in total.'),
num('w-5', 'tw', 'A 12 V motor is driven with a 50% PWM duty cycle. What is the average voltage, in V?', '6', 'Average = duty × supply.', '0.50 × 12 = 6 V.'),
mc('w-6', 'tw', 'Under the PEO Code of Ethics, what must an engineer treat as paramount?', ['The welfare of the public', 'The client\'s budget and timeline', 'The employer\'s schedule', 'Their own reputation'], 0, 'Duty to public welfare comes first, above clients, employers and colleagues.'),
num('w-8', 'tw', 'A sensor\'s output rises by 2 V over a 100 °C range. What is its sensitivity, in mV/°C?', '20', 'Change in output ÷ change in input.', '2000 mV / 100 °C = 20 mV/°C.'),
mc('w-9', 'tw', 'Which bearing is designed for a purely axial load?', ['Thrust bearing', 'Deep-groove ball bearing', 'Linear bearing', 'Sleeve bearing'], 0, 'Thrust bearings carry load along the shaft. Ball and sleeve bearings mainly carry radial load.'),
mc('w-10', 'tw', 'What usually comes first in an engineering design process?', ['Defining the problem and requirements', 'Building and testing a first prototype', 'Testing the final design with users', 'Choosing the materials and the suppliers'], 0, 'You cannot judge solutions until you know what the design has to do and under which constraints.'),
num('w-11', 'tw', 'A motor gives 2 N·m at 10 rad/s. What mechanical power is that, in W?', '20', 'P = Tω.', '2 × 10 = 20 W.'),
mc('w-12', 'tw', 'How are hidden edges drawn on an engineering drawing?', ['As dashed lines', 'As solid thick lines', 'As thin chain lines (long and short dashes)', 'They are left out'], 0, 'Hidden lines are short dashes. Chain lines are for centre lines, and thick solid lines are visible edges.'),

/* ---------- more practice: tolerancing, GD&T and the later DCAP decks ---------- */
num('d11-9', 'd11', 'A hole is dimensioned 30.00 <sup>+0.04</sup><sub>−0.01</sub> mm. What is its upper limit, in mm?', '30.04',
  'Add the upper deviation to the basic size.',
  '30.00 + 0.04 = 30.04 mm. The lower limit is 29.99 mm, so the tolerance is 0.05 mm.', null, null, { tol: 1e-6 }),
multi('d11-10', 'd11', 'A hole is 20.000 to 20.021 mm. The shaft pressed into it is 20.035 to 20.048 mm.', [
  { ask: 'What is the maximum interference, in mm?', ans: '0.048', tol: 1e-6, hint: 'Largest shaft in the smallest hole.', why: '20.048 − 20.000 = 0.048 mm.' },
  { ask: 'What is the minimum interference, in mm?', ans: '0.014', tol: 1e-6, hint: 'Smallest shaft in the largest hole.', why: '20.035 − 20.021 = 0.014 mm. It is still positive, so every pair is a press fit.' }
], 'num'),
mc('d11-11', 'd11', 'A hole is 10.00 to 10.03 mm and its shaft is 10.01 to 10.04 mm. What kind of fit is it?',
  ['Transition fit', 'Clearance fit', 'Interference fit', 'Line fit'], 0,
  'The clearance ranges from 10.03 − 10.01 = +0.02 mm (loose) down to 10.00 − 10.04 = −0.04 mm (tight), so some pairs slide and some must be pressed.'),
num('d11-12', 'd11', 'Two blocks, each 20.0 ± 0.1 mm long, sit side by side in a slot that is 50.0 ± 0.2 mm long. What is the smallest possible gap left over, in mm (worst case)?', '9.6',
  'Smallest slot, largest blocks.',
  '49.8 − 2(20.1) = 9.6 mm. The nominal gap is 10.0 mm, and the three tolerances add up to ±0.4 mm.', null, null, { tol: 1e-6 }),
mc('d11-13', 'd11', 'Why not give every dimension the tightest tolerance possible?',
  ['Tighter tolerances cost more to make and inspect', 'Tight tolerances make parts weaker', 'Drawings cannot show tolerances smaller than 0.1 mm', 'Loose tolerances always fit better'], 0,
  'Each extra decimal place needs better machines, slower machining and more inspection. Tolerances should be as loose as the function allows.'),

mc('d12-10', 'd12', 'What is a basic dimension, the one drawn in a box?',
  ['A theoretically exact value with no ± of its own', 'A reference dimension that is never inspected', 'A dimension that takes the general tolerance block', 'The single most important dimension on the whole drawing'], 0,
  'Basic dimensions locate the true position or profile exactly. The feature control frame then says how far the real feature may deviate from it.'),
num('d12-11', 'd12', 'A hole is toleranced Ø12.0 to Ø12.3 mm, with a position tolerance of Ø0.2 at MMC. It is made at its largest size, Ø12.3. How big is the position tolerance zone now, in mm?', '0.5',
  'Bonus = departure from MMC, which for a hole is its smallest size.',
  'The hole is 0.3 mm above MMC (Ø12.0), so the zone is 0.2 + 0.3 = Ø0.5. At LMC the hole gets the most bonus.', null, null, { tol: 1e-6 }),
mc('d12-12', 'd12', 'Which of these is an orientation control?',
  ['Parallelism', 'Flatness', 'Circularity', 'Straightness'], 0,
  'Orientation controls (perpendicularity, parallelism, angularity) relate a feature to a datum. The other three are form controls with no datum.'),
mc('d12-13', 'd12', 'A surface has a flatness tolerance of 0.05 mm. What does that require?',
  ['All of it lies between two parallel planes 0.05 mm apart', 'The surface is within 0.05 mm of its nominal height', 'The surface is perpendicular to the datum within 0.05 mm', 'The surface roughness can be at most 0.05 mm'], 0,
  'Flatness only limits the form of the surface itself. The planes can float and tilt; they are not tied to a datum or a height.'),
num('d12-14', 'd12', 'A pin is toleranced Ø7.90 to Ø8.00 mm, with axis straightness of Ø0.05 at MMC. What is its virtual condition, the worst-case envelope a mating hole must clear, in mm?', '8.05',
  'For an external feature, virtual condition = MMC + the geometric tolerance at MMC.',
  '8.00 + 0.05 = Ø8.05. A hole at least this big always accepts the pin, however it is bent within tolerance.', null, null, { tol: 1e-6 }),

mc('d13-8', 'd13', 'What does the thread callout M10 × 1.5 mean?',
  ['Metric thread, 10 mm major diameter, 1.5 mm pitch', 'Metric thread, 10 threads per mm, 1.5 mm long thread', '10 mm long bolt with a 1.5 mm head', 'Metric thread, 10 mm pitch, 1.5 mm diameter'], 0,
  'M is metric, the first number is the nominal major diameter and the second is the pitch: the distance between neighbouring threads.'),
num('d13-9', 'd13', 'A nut sits on a single-start thread with a 1.5 mm pitch. How many full turns move it 12 mm along the bolt?', '8',
  'A single-start thread advances one pitch per turn.',
  '12 ÷ 1.5 = 8 turns.'),
mc('d13-10', 'd13', 'What is a set screw used for?',
  ['Pressing on a shaft to hold a collar or hub', 'Joining two plates together using a nut and washer', 'Adjusting a bearing\'s preload only', 'Locating parts with a precise pin fit'], 0,
  'A set screw threads through the hub and its tip bites the shaft, often on a flat. A key carries more torque; a dowel pin locates precisely.'),
mc('d13-11', 'd13', 'Why is a shoulder (a step in diameter) machined on a shaft?',
  ['To locate a bearing or gear along the shaft', 'To make the shaft lighter and cheaper to machine', 'To transmit torque without needing a key', 'To reduce stress concentration at that point'], 0,
  'The part is pushed up against the shoulder, which sets its axial position. Steps actually raise stress, so they get a fillet radius.'),
mc('d13-12', 'd13', 'A bolted joint on a vibrating machine keeps working loose. Which is a fix?',
  ['A lock nut or thread-locking compound', 'A longer bolt of the same diameter and nut', 'An extra flat washer under the nut and head', 'Loosening the bolt slightly to relieve stress'], 0,
  'Lock nuts, lock washers and threadlocker resist vibration. A flat washer only spreads load.'),

num('d14-9', 'd14', 'A 15-tooth gear at 1200 rpm drives a 30-tooth idler, which drives a 45-tooth gear. What is the output speed, in rpm?', '400',
  'The idler cancels out: only the first and last gears set the ratio.',
  'Ratio = 45/15 = 3, so 1200 ÷ 3 = 400 rpm. The idler only makes the output turn the same way as the input.'),
num('d14-10', 'd14', 'A motor runs at 3000 rpm and the wheel needs 250 rpm. What overall gear ratio (reduction) is needed?', '12',
  'Ratio = input speed ÷ output speed.',
  '3000 ÷ 250 = 12, for example 3 : 1 then 4 : 1 in two stages. The torque also goes up about 12 times.'),
mc('d14-11', 'd14', 'Two external spur gears mesh. How do they turn?',
  ['In opposite directions', 'In the same direction', 'At the same speed, always', 'One of them cannot turn'], 0,
  'Meshing external teeth push each other the opposite way. An internal (ring) gear would turn the same way.'),
num('d14-12', 'd14', 'A single-start worm at 1200 rpm drives a 40-tooth worm wheel. What is the wheel\'s speed, in rpm?', '30',
  'One turn of a single-start worm advances the wheel one tooth.',
  'Ratio = 40 : 1, so 1200 ÷ 40 = 30 rpm.'),
mc('d14-13', 'd14', 'What is a universal joint for?',
  ['Linking shafts that meet at an angle', 'Locking two shafts rigidly in line', 'Reducing speed by a large ratio', 'Turning rotation into straight-line motion'], 0,
  'A U-joint (as in a car\'s drive shaft) bends the line of rotation. It works well up to moderate angles.'),

num('d15-10', 'd15', 'A motor gives 0.50 N·m at 2000 rpm. What mechanical power is that, in W? Give 3 significant figures.', '105',
  'Convert rpm to rad/s first: ω = rpm × 2π/60.',
  'ω = 2000 × 2π/60 = 209.4 rad/s, so P = 0.50 × 209.4 = 105 W.', null, null, { sf: 3, unit: 'W' }),
num('d15-11', 'd15', 'A stepper motor moves 1.8° per step. How many steps make 2 full revolutions?', '400',
  'Steps per revolution = 360° ÷ step angle.',
  '360 ÷ 1.8 = 200 steps per revolution, so 400 for two.'),
mc('d15-12', 'd15', 'What is a DC motor\'s stall torque?',
  ['The torque at zero speed, with the most current', 'The torque when it spins at no-load speed', 'The torque at maximum power output', 'The smallest torque that is able to start it turning'], 0,
  'At stall nothing turns, so there is no back-EMF and the current is limited only by the winding resistance. Holding a motor stalled overheats it.'),
num('d15-13', 'd15', 'What PWM duty cycle, in %, gives a 9 V average from a 12 V supply?', '75',
  'Duty = average ÷ supply.',
  '9 ÷ 12 = 0.75 = 75%.'),

mc('d16-9', 'd16', 'What is a sensor\'s resolution?',
  ['The smallest change in the input it can detect', 'How close its reading is to the true, accepted value', 'The span from its lowest to its highest reading', 'How quickly it responds to a change'], 0,
  'Resolution is the smallest step. Closeness to the truth is accuracy, the span is range, and speed is response time.'),
num('d16-10', 'd16', 'A thermometer reads 102 °C when the true temperature is 100 °C. What is its error as a percentage of the true value?', '2',
  'Error = (reading − true) ÷ true × 100%.',
  '(102 − 100) ÷ 100 × 100% = 2%.'),
mc('d16-11', 'd16', 'Which sensor would you use to measure the force on a robot gripper?',
  ['A strain-gauge load cell', 'A thermocouple on the jaw', 'An LVDT on the gripper', 'A capacitive proximity sensor'], 0,
  'A load cell is a metal element with strain gauges: force bends it slightly and the bridge turns that strain into a voltage.'),
mc('d16-12', 'd16', 'Which of these measures position without any rubbing contact?',
  ['An LVDT', 'A potentiometer', 'A limit switch', 'A wiper on a resistive track'], 0,
  'The LVDT\'s core never touches its coils, so it does not wear. A potentiometer\'s wiper slides along a track and wears over time.'),
num('d16-13', 'd16', 'A thermocouple produces 41 µV per °C of temperature difference. What voltage does a 250 °C difference produce, in mV?', '10.25',
  'Multiply, then convert µV to mV.',
  '41 × 250 = 10 250 µV = 10.25 mV. Signals this small need an amplifier and protection from noise.', null, null, { tol: 1e-6 }),

mc('d17-4', 'd17', 'What is a milestone on a Gantt chart?',
  ['A zero-length marker for a key event', 'The longest task in the whole project', 'A task that has no dependencies at all', 'The total slack in the schedule'], 0,
  'Milestones take no time; they mark checkpoints like "prototype done", usually drawn as diamonds.'),
num('d17-5', 'd17', 'Task A takes 2 days. B (5 days) and C (4 days) both need A. D (2 days) needs C. E (1 day) needs both B and D. What is the shortest time to finish, in days?', '9',
  'Add up each chain from start to finish and take the longest.',
  'A → B → E = 2 + 5 + 1 = 8 days. A → C → D → E = 2 + 4 + 2 + 1 = 9 days. The longest chain, 9 days, is the critical path.'),
num('d17-6', 'd17', 'Task A takes 2 days. B (5 days) and C (4 days) both need A. D (2 days) needs C. E (1 day) needs both B and D. How many days of slack does task B have?', '1',
  'Compare B\'s chain with the critical path.',
  'B\'s chain takes 8 days against the critical path\'s 9, so B can slip 1 day without delaying E.'),
mc('d17-7', 'd17', 'A task on the critical path finishes 2 days late. What happens to the project?',
  ['It ends 2 days late unless later work speeds up', 'Nothing, because the project slack absorbs the delay', 'It finishes 1 day late on average', 'Only the next task in line is affected, not the end'], 0,
  'Critical tasks have zero slack, so any delay pushes back the end date directly.'),
mc('d17-8', 'd17', 'What is a work breakdown structure (WBS)?',
  ['The project split into smaller tasks', 'A chart showing who reports to whom', 'The budget for each part of the work', 'A list of the risks in the project'], 0,
  'Breaking work down until each piece can be estimated and assigned is what makes a Gantt chart possible.'),
mc('d17-9', 'd17', 'What does a finish-to-start dependency from task A to task B mean?',
  ['B cannot start until A has finished', 'A and B must finish at the same time', 'B must finish completely before A starts', 'A and B can run in any order'], 0,
  'It is the usual arrow on a Gantt chart: for example, the prototype must be built before testing can begin.'),

/* ---------- final test additions: threads, kerf and stack-up ---------- */
mc('d9-12', 'd9', 'On an external screw thread, what is the minor diameter?',
  ['The smallest diameter, measured across the roots of the thread', 'The largest diameter, measured across the crests of the thread', 'The distance from one thread to the same point on the next', 'The radial distance from the crest of the thread down to its root'], 0,
  'The major diameter is across the crests (the size in M10), the minor diameter is across the roots, the pitch is crest to crest along the axis, and the thread depth is the radial distance from crest to root.'),
num('d9-13', 'd9', 'An external thread has a major diameter of 10.0 mm and a minor diameter of 8.4 mm. What is the thread depth, in mm?', '0.8',
  'Thread depth is measured on one side only, from crest to root.',
  '(10.0 − 8.4) ÷ 2 = 0.8 mm. The diameters span both sides of the screw, so the depth on one side is half their difference.', null, null, { tol: 1e-6 }),
mc('d11-14', 'd11', 'What is kerf, in laser cutting, waterjet cutting or sawing?',
  ['The width of material the cut itself removes', 'The roughness left on the edge after cutting', 'The tolerance written next to a cut dimension', 'The thickness of the sheet that is being cut'], 0,
  'The beam, jet or blade has a width, and that strip of material turns to dust, vapour or chips. If the tool runs down the middle of a line, half the kerf comes off each side, so parts come out undersized unless the path is offset.'),
num('d11-15', 'd11', 'A laser with a 0.3 mm kerf cuts out a 40.0 mm square, with the beam centred on the drawn outline (no offset). How wide is the finished square, in mm?', '39.7',
  'Half the kerf is lost on each of the two opposite edges.',
  'Each edge loses 0.15 mm, so the width is 40.0 − 2(0.15) = 39.7 mm. Offsetting the toolpath outward by half the kerf would fix it.', null, null, { tol: 1e-6 }),
num('d11-16', 'd11', 'Three plates are stacked: 12.0 ± 0.05 mm, 8.0 ± 0.1 mm and 5.0 ± 0.05 mm. What is the thinnest the stack can be, in mm (worst case)?', '24.8',
  'Worst case: every plate at its lower limit.',
  'The nominal total is 25.0 mm and the tolerances add up to ±(0.05 + 0.1 + 0.05) = ±0.2 mm, so the minimum is 24.8 mm.', null, null, { tol: 1e-6 }),
mc('d11-17', 'd11', 'Four parts are stacked, each with its own tolerance. What does tightening each part\'s tolerance do to the worst-case stack-up?',
  ['It shrinks it, since the worst case is the sum of the tolerances', 'It removes stack-up completely, as long as every part is tightened', 'It has no effect, since stack-up depends only on the number of parts', 'It makes the stack-up larger, because tight parts are harder to make'], 0,
  'Worst case, the stack tolerance is the sum of the individual tolerances, so every part you tighten shrinks it. It never reaches zero, and it costs more to make.'),

/* ---------- final test additions: GD&T ---------- */
mc('d12-15', 'd12', 'The top face of a block passes a 0.1 mm flatness check but fails a 0.1 mm parallelism check to the bottom face (datum A). How is that possible?',
  ['It is flat but tilted, and parallelism ties the zone to datum A', 'It cannot happen, since the two checks are the same when the values match', 'The flatness check must have been measured from the wrong datum', 'Parallelism only checks the edges, so it can fail on a flat face'], 0,
  'Flatness uses two parallel planes that may tilt freely to hug the surface. Parallelism uses the same two planes, but they must be parallel to datum A, so a flat face that slopes fails it. Parallelism therefore also controls flatness, but not the other way round.'),
mc('d12-16', 'd12', 'What is the difference between profile of a surface and profile of a line?',
  ['Surface: the whole surface at once. Line: one cross-section at a time', 'Profile of a surface is only for flat faces; profile of a line is only for curved edges', 'Profile of a line always needs three datums, and profile of a surface never uses any datum', 'Profile of a surface controls the surface finish; profile of a line controls its overall length'], 0,
  'Both put a band around the true shape set by basic dimensions, often relative to datums. Profile of a surface is a 3D zone over the entire surface; profile of a line checks 2D slices one at a time.'),
mc('d12-17', 'd12', 'What does total runout control that circular runout does not?',
  ['The whole surface, as the indicator travels along the spinning part', 'Only a single circular cross-section, read at one spot as the part spins', 'Flat faces that are not meant to rotate at all', 'The pitch and the depth of a threaded section'], 0,
  'Circular runout checks each circular element separately. Total runout sweeps the indicator along the whole surface while the part rotates about its datum axis, so it also catches taper and bends. Runout tells you a part is out, but not why.'),
mc('d12-18', 'd12', 'How is circular runout on a shaft usually inspected?',
  ['Spin it about its datum axis against a dial indicator', 'Measure the diameter at one spot with a digital caliper', 'Set a protractor against the end face of the shaft', 'Check the shaft between a go and a no-go ring gauge'], 0,
  'Runout is for rotating parts, so you rotate them: the total swing of the dial indicator over one turn (full indicator movement) must stay inside the runout tolerance.'),
mc('d12-19', 'd12', 'Where does the feature control frame go when you put a position tolerance on a hole?',
  ['With the hole\'s diameter (size) dimension', 'With the horizontal location dimension', 'With the vertical location dimension', 'On the primary datum feature, using a leader'], 0,
  'Position controls the hole\'s axis, which belongs to the size feature, so the frame sits under the Ø callout. The location dimensions become basic (boxed) dimensions, with no ± of their own.'),
mc('d12-20', 'd12', 'Which of these is a valid way to check that a face meets its flatness tolerance?',
  ['Sweep a dial indicator over it, or use a CMM', 'Measure its thickness at one corner with a caliper', 'Hold it to the light and check for an even shine', 'Measure the length of each edge with a steel rule'], 0,
  'Flatness is about the surface form, so you need many points: a dial indicator swept across it on a surface plate, a coordinate measuring machine, or feeler gauges slid under it while it rests on a surface plate. A thickness reading at one spot says nothing about form.'),
num('d12-21', 'd12', 'A hole is dimensioned Ø8.0 ± 0.1 mm, with a position tolerance of Ø0.15 at MMC. What is the position tolerance when the hole is at LMC, in mm?', '0.35',
  'At LMC the bonus equals the whole size tolerance: LMC − MMC.',
  'For a hole, MMC is the smallest size (7.9) and LMC the largest (8.1). Bonus = 8.1 − 7.9 = 0.2, so the zone is 0.15 + 0.2 = Ø0.35.', null, null, { tol: 1e-6 }),
num('d12-22', 'd12', 'A hole is toleranced Ø6.20 to Ø6.40 mm, with a position tolerance of Ø0.10 at MMC. What is the position tolerance at LMC, in mm?', '0.3',
  'Position at LMC = position at MMC + (LMC − MMC).',
  'MMC = 6.20 and LMC = 6.40, so the bonus is 0.20 and the zone grows to 0.10 + 0.20 = Ø0.30.', null, null, { tol: 1e-6 }),
num('d12-23', 'd12', 'A pin is dimensioned Ø5.00 ± 0.05 mm, with a position tolerance of Ø0.08 at MMC. What is the position tolerance when the pin is at LMC, in mm?', '0.18',
  'For a pin, MMC is the largest size and LMC the smallest.',
  'MMC = 5.05 and LMC = 4.95, so the bonus is 0.10 and the zone is 0.08 + 0.10 = Ø0.18.', null, null, { tol: 1e-6 }),
num('d12-24', 'd12', 'A feature control frame reads | position | Ø0.2 Ⓜ | A | B | C |. How many degrees of freedom does datum C remove?', '1',
  'Primary, secondary, tertiary remove 3, 2 and 1.',
  'A (primary, 3 points) removes 3, B (secondary, 2 points) removes 2, and C (tertiary, 1 point) removes the last 1, for all 6.'),
mc('d12-25', 'd12', 'A single hole is given a position tolerance of Ø0.2 at MMC, but the frame lists no datums. What does that mean?',
  ['It is incomplete: position needs datums to locate the hole', 'The hole may be placed anywhere at all on the part', 'Datum A is assumed, because it is always the default primary datum', 'The centreline of the part becomes the datum by default'], 0,
  'Position says where a feature is, and "where" only means something relative to a datum reference frame. Form controls like flatness are the ones that never take datums.'),
mc('d12-26', 'd12', 'A hole already has a size tolerance of 0.1 mm. If you add a circularity tolerance, how big should it be?',
  ['Smaller than the size tolerance', 'Larger than the size tolerance', 'Exactly equal to the size tolerance', 'It does not matter: they are unrelated'], 0,
  'The size limits already keep the hole roughly round. A circularity tolerance is a refinement, so it is only worth adding if it is tighter than the size tolerance.'),
mc('d12-27', 'd12', 'A face at a basic 30° to datum A has an angularity tolerance of 0.1. What is its tolerance zone?',
  ['Two parallel planes 0.1 mm apart, set at 30° to datum A', 'The angle may be anywhere from 29.9° to 30.1°', 'A Ø0.1 mm cylinder around the true position of the face\'s centre', 'Two concentric circles 0.1 mm apart in each slice'], 0,
  'Like parallelism and perpendicularity, angularity uses a zone of two parallel planes, given in length units, set at the basic angle to the datum. It is not a ± in degrees.'),

/* ---------- SolidWorks features and mates ---------- */
mc('d18-1', 'd18', 'In SolidWorks, what has to exist before you can make an Extruded Boss/Base?',
  ['A sketch profile on a plane or a flat face', 'A drawing sheet with the views already placed', 'An assembly that the part will be mated into', 'A reference axis through the origin of the part'], 0,
  'Part modelling is sketch, then feature: draw a 2D profile on a plane or face, then extrude, revolve, loft or sweep it into a 3D solid.'),
mc('d18-2', 'd18', 'A hole must go all the way through a part, even if the part is made thicker later. Which extruded cut end condition should you use?',
  ['Blind', 'Through All', 'Up to Next', 'Mid Plane'], 1,
  'Through All cuts through everything in its direction, whatever the thickness. Blind is a fixed depth that would stop short if the part grew. Up to Next stops at the first face it meets, and Mid Plane splits the depth evenly on both sides of the sketch plane.'),
mc('d18-3', 'd18', 'A sketch on the Right Plane is extruded 40 mm with the Mid Plane end condition. Where does the solid end up?',
  ['20 mm on each side of the Right Plane', '40 mm on each side of the Right Plane', 'All 40 mm on the positive side only', 'Up to the first face the extrusion hits'], 0,
  'Mid Plane extrudes half the depth each way, so the part is symmetric about its sketch plane. That is handy when the origin should sit in the middle of the part.'),
mc('d18-4', 'd18', 'An extruded cut has to stop at one particular face that you pick, even though other faces come before it. Which end condition do you use?',
  ['Up to Next', 'Up to Surface', 'Blind', 'Through All'], 1,
  'Up to Surface ends the cut at the face you select. Up to Next would stop at the first face it reaches, Blind needs a depth value, and Through All goes right through.'),
mc('d18-5', 'd18', 'Besides a sketch profile, what does a Revolved Boss/Base or Revolved Cut need?',
  ['An axis to spin it about, such as a centreline or edge', 'A second profile drawn on an offset reference plane', 'A path sketch for the profile to follow from start to end', 'A face to remove so the solid becomes hollow'], 0,
  'A revolve spins a profile about an axis (usually 360°). It makes round parts like shafts and pulleys; a revolved cut makes grooves and round holes about that axis. Two profiles are a loft, and a path is a sweep.'),
mc('d18-6', 'd18', 'A part changes from a large rectangle at its base to a smaller rectangle, shifted off centre, 50 mm higher. Which feature builds that solid?',
  ['A loft between the two sketches, the upper one on a reference plane 50 mm up', 'A revolve of the large rectangle about a centreline through one of its sides', 'A sweep of the small rectangle along a straight vertical path', 'A Through All extrusion of the large rectangle, then a shell'], 0,
  'A loft blends between two or more profiles on different planes. The upper rectangle needs its own plane, so you first make a reference plane offset 50 mm from the base plane.'),
mc('d18-7', 'd18', 'A handrail has the same round cross-section all the way along a curved path. Which feature makes it most directly?',
  ['Sweep', 'Loft', 'Revolve', 'Shell'], 0,
  'A sweep moves one profile sketch along a separate path sketch. A loft blends between different profiles, and a revolve only follows a circular path about an axis.'),
mc('d18-8', 'd18', 'You have a solid rectangular block and want an open-topped box with 2 mm walls. Which feature does it in one step?',
  ['Shell, removing the top face', 'Extruded cut with Through All', 'Fillet on all of the edges', 'Loft to a smaller rectangle'], 0,
  'Shell hollows a solid to a set wall thickness, and the faces you pick are removed to leave the opening.'),
mc('d18-10', 'd18', 'Why use the Hole Wizard instead of sketching a circle and cutting it?',
  ['It sizes standard counterbores, countersinks and taps for a fastener', 'It is the only tool that can cut a hole through a curved or angled face', 'It adds the hole to the assembly file instead of to the part file', 'It makes holes without needing any position on the part'], 0,
  'Pick the standard, the fastener (say an M6 socket head cap screw) and the hole type, and it sizes the drill, counterbore or countersink and threads for you. You still place it with a sketch point.'),
mc('d18-11', 'd18', 'A shaft must sit in a hole so they share one axis. Which mate is that?',
  ['Concentric', 'Coincident', 'Parallel', 'Distance'], 0,
  'Concentric lines up two cylindrical faces (or axes) on one axis. The shaft can still slide along and spin about that axis until other mates stop it.'),
mc('d18-12', 'd18', 'What does a Coincident mate do?',
  ['Makes faces, edges or points of two parts touch', 'Keeps two faces a set gap apart from each other at all times', 'Puts two cylindrical faces on the same axis', 'Fixes one component so it cannot move at all'], 0,
  'Coincident puts two faces flush, a point on a face, and so on. A set gap is a Distance mate, a shared axis is Concentric, and fixing all relative motion is Lock.'),
mc('d18-13', 'd18', 'A tab must stay centred between the two inner faces of a slot. Which mate does that?',
  ['Width', 'Symmetric', 'Distance', 'Parallel'], 0,
  'Width centres a component between two planar faces. Symmetric needs a plane of symmetry to mirror two similar entities about, and Distance only fixes one gap.'),
mc('d18-14', 'd18', 'Which mate turns straight-line motion of one component into rotation of another?',
  ['Rack and Pinion', 'Gear', 'Screw', 'Universal Joint'], 0,
  'Rack and Pinion links a rack\'s translation to a pinion\'s rotation. Gear links two rotations by a ratio, Screw links rotation to translation along the same axis with a pitch, and Universal Joint passes rotation between shafts at an angle.'),
mc('d18-15', 'd18', 'Which mate keeps two parts concentric and also makes one part move along the axis by a set pitch as the other turns?',
  ['Screw', 'Gear', 'Concentric', 'Lock'], 0,
  'Screw adds a pitch relationship (distance per revolution) to a concentric constraint, like a nut running along a bolt.'),
mc('d18-16', 'd18', 'Which mate holds the position and orientation of two components fixed relative to each other?',
  ['Lock', 'Path', 'Gear', 'Symmetric'], 0,
  'Lock removes all relative motion, as if the two parts were welded. Path keeps a point on a path, Gear couples rotations, and Symmetric mirrors two entities about a plane.'),
multi('d18-17', 'd18', 'A cylindrical pin is placed in a hole in a fixed plate.', [
  { ask: 'After a Concentric mate between the pin and the hole, how many degrees of freedom does the pin have left?', ans: '2', hint: 'Which motions does a shared axis still allow?', why: 'It can slide along the axis and spin about it, so 2 of the 6 remain.' },
  { ask: 'A Coincident mate then puts the underside of the pin\'s head flat on the plate. How many degrees of freedom are left?', ans: '1', hint: 'The head can no longer move along the axis.', why: 'The slide is gone, but the pin can still spin in the hole: 1 left. A third mate (or Lock) would remove it.' }
], 'num'),
order('d18-18', 'd18', 'Order the steps to model a block that tapers from a large rectangle up to a small one, with a vertical hole through it. Some tiles are decoys.',
  ['Sketch a large rectangle on the Top Plane', 'Create a reference plane offset above the Top Plane', 'Sketch a smaller rectangle on the new reference plane', 'Loft between the two rectangles', 'Sketch a circle on the top face of the solid', 'Extruded cut with the Through All end condition'],
  ['Revolve the circle about the Top Plane', 'Shell the large rectangle'],
  'Both loft profiles must exist before the loft, and the top one needs its plane first. The hole is sketched on the finished top face and cut Through All. Creating the plane before the first sketch also works.',
  { label: 'First to last', alt: [[1, 0, 2, 3, 4, 5]] }),
mc('d18-19', 'd18', 'Build sequence for a V-belt pulley: (1) sketch a circle on the Front Plane, (2) Extruded Boss/Base with Mid Plane, (3) sketch a small V-shaped profile at the rim on the Top Plane, with a centreline along the pulley\'s axis, (4) ______ to cut the groove all the way round. What goes in step 4?',
  ['Revolved Cut about the centreline', 'Extruded Cut with Through All', 'Loft between the circle and the V', 'Sweep the V along the centreline'], 0,
  'The groove is the V profile spun about the pulley\'s axis, which is exactly what a revolved cut does. An extruded cut would make a straight slot across the pulley.'),
mc('d18-20', 'd18', 'Build sequence for a bottle: (1) sketch half of the bottle\'s outline and a vertical centreline on the Front Plane, (2) ______, (3) Shell, removing the top face of the neck. What goes in step 2?',
  ['Revolved Boss/Base about the centreline', 'Extruded Boss/Base with Mid Plane', 'Loft between the outline and the centreline', 'Fillet the edges of the half outline'], 0,
  'A half profile plus a centreline is the setup for a revolve: spinning it 360° makes the round bottle, and the shell then hollows it out to a wall thickness.'),

/* ---------- Design for X ---------- */
mc('d19-1', 'd19', 'What does universal design aim for?',
  ['Spaces and products everyone can use as fully and independently as possible', 'Products made specifically for people with disabilities, separate from the standard versions', 'Products optimized for the median user, which suits the most people at once', 'A single worldwide standard, so the same product can be sold in every country'], 0,
  'Universal design means designing for the widest range of people and situations from the start, so no separate or special version is needed. It is not designing for the average user, and it is not only for people with disabilities.'),
mc('d19-2', 'd19', 'Which of these is an example of universal design?',
  ['Curb cuts at street corners', 'Childproof caps on medicine bottles', 'A chair custom-fitted to one person', 'A separate side entrance with a ramp'], 0,
  'Curb cuts help wheelchair users, but also strollers, carts, bikes and travellers with luggage. A separate ramp entrance is accessible but segregates users, which universal design tries to avoid.'),
mc('d19-3', 'd19', 'Which of these is NOT an example of universal design?',
  ['Automatic sliding doors', 'Closed captions on videos', 'Lever-style door handles', 'Childproof medicine caps'], 3,
  'Childproof caps are deliberately hard to open, which also locks out many older adults and people with weak or painful hands. Automatic doors, captions and lever handles work for almost everyone.'),
mc('d19-4', 'd19', 'Which statement about universal design is true?',
  ['Planned from the start, it need not cost more', 'It is designed around the median user, like most products', 'It is a subset of the MAYA principle of design', 'It is mainly about electronic systems'], 0,
  'Universal design targets the widest range of users, not the median. It is a separate idea from MAYA, it applies to buildings and products of every kind, and planned early it is often no more expensive or less attractive.'),
mc('d19-5', 'd19', 'What is human factors (ergonomics) design about?',
  ['Fitting the product to people so it is safe, comfortable and efficient', 'Making sure every part can be made with the machines in the shop', 'Splitting a product into modules that can be swapped or upgraded', 'Making the product appeal to as many buyers as possible in every market'], 0,
  'Human factors uses body measurements (anthropometrics), strength, reach, perception and mental workload to shape the design, like the height of a desk or the layout of controls.'),
mc('d19-6', 'd19', 'An ergonomic mouse is sculpted to fit a right hand. Which design idea is it the best example of?',
  ['Human factors design', 'Universal design', 'Design for manufacturing', 'Modular design'], 0,
  'It is shaped around the hand for comfort, which is human factors. It is not universal design, since it suits right-handers and excludes left-handed users.'),
mc('d19-7', 'd19', 'What does the MAYA principle say?',
  ['Make it as advanced as users will still accept', 'Make every product accessible to all users in every situation', 'Design the parts so they are as cheap as possible to make', 'Make the assembly with as few parts and fasteners as possible'], 0,
  'MAYA (Most Advanced Yet Acceptable, from industrial designer Raymond Loewy): people like new things, but only up to a point. Push the design forward while keeping enough familiar to be accepted.'),
mc('d19-8', 'd19', 'What is the main focus of design for manufacturing (DFM)?',
  ['Making parts easy and cheap to produce', 'Making the product look as attractive as possible to buyers', 'Making sure the product can be used by every possible user', 'Adding features so the product beats its competitors'], 0,
  'DFM picks shapes, materials, tolerances and processes that the shop can make quickly and cheaply: standard hole sizes, no tighter tolerances than needed, and features the available machines can reach.'),
mc('d19-9', 'd19', 'A student team wants a rocket fin can with flowing spline curves made in the machine shop, on a tight budget. Why is that a problem?',
  ['Free-form curves need slow, costly multi-axis CNC machining', 'Spline shapes cannot be modelled in SolidWorks, so no drawing is possible', 'Curved parts cannot be toleranced on a drawing, so they fail inspection', 'Aluminium cannot be cut into curved shapes without cracking'], 0,
  'Straight cuts, flat faces and simple arcs are quick on a mill or lathe. Complex splines need CAM toolpaths, multi-axis machines, special fixtures and long run times, so they cost far more. A DFM redesign would simplify the shape.'),
mc('d19-10', 'd19', 'What is the main benefit of modular design?',
  ['Modules can be built, tested and replaced on their own', 'The product looks better, because modules hide all of the joints', 'The assembly is always stronger, because each module carries its own load', 'Every module can be made from the same material, which lowers the cost'], 0,
  'Modules with clear interfaces simplify manufacturing and testing, let a team work in parallel, and let one module be repaired or upgraded without redesigning the rest.'),
mc('d19-11', 'd19', 'Which change most improves design for assembly (DFA)?',
  ['Combining parts and using snap fits instead of screws', 'Adding extra screws at every joint, so the product is stronger', 'Using a different screw size at each joint, to avoid mix-ups', 'Making parts that must be fitted from several directions'], 0,
  'Fewer parts, fewer fasteners, self-locating features and assembly from one direction (usually top-down) all cut assembly time and mistakes.'),

/* ---------- interactive EGAD questions: draw the view, label the drawing, build the frame, tap the spot ---------- */
draw('d5-g1', 'd5', 'grid', 'Draw the <b>front view</b> of this bracket. Each cube in the pictorial is one grid square.',
  { vox: [['###', '###'], ['#..', '#..']], view: 'front', show: ['iso'], hint: 'Look straight at the front face. The tall part is on the left.' },
  'From the front you see the full-width base and the raised part on the left, so the view is an L. No edges are behind anything, so there are no hidden lines.'),
draw('d5-g2', 'd5', 'grid', 'This block has a square hole straight down through it. Draw the <b>front view</b>, using hidden lines for edges you cannot see.',
  { vox: [['###', '#.#', '###'], ['###', '#.#', '###']], view: 'front', show: ['iso'], hint: 'The hole runs top to bottom, behind the front face. Its two side walls show as dashed lines.' },
  'The front face is a plain rectangle. The hole\'s side walls are behind it and run the full height, so they show as two vertical hidden lines, one unit apart.'),
draw('d5-g3', 'd5', 'grid', 'The pictorial and front view show a block with a tunnel through the bottom. Draw the <b>top view</b>, with hidden lines.',
  { vox: [['#.#', '#.#'], ['###', '###']], view: 'top', show: ['iso', 'front'], hint: 'From above, the top is one flat rectangle. The tunnel is underneath it, front to back.' },
  'From above you only see the flat top, so the outline is a rectangle. The tunnel\'s walls run front to back underneath, so they show as two hidden lines from the front edge to the back edge.'),
draw('d5-g4', 'd5', 'grid', 'This block has a slot cut into its back face. Using the pictorial, front and top views, draw the <b>right side view</b> with hidden lines.',
  { vox: [['#.#', '###', '###'], ['#.#', '###', '###']], view: 'right', show: ['iso', 'front', 'top'], hint: 'In the right side view the front of the part is on the left. The slot is at the back, behind the solid right-hand side.' },
  'From the right you see a plain rectangle, three units deep and two high. The slot is at the back, behind the solid right side, so its front wall shows as one vertical hidden line one unit in from the back edge.'),
draw('d5-g5', 'd5', 'grid', 'Draw the <b>right side view</b> of this stepped block, with any hidden lines.',
  { vox: [['####', '####', '####'], ['####', '###.', '##..'], ['##..', '#...', '....']], view: 'right', show: ['iso'], hint: 'Front is on the left of a right side view. Count the height of each row of cubes from front to back.' },
  'The profile steps up from the front (on the left) to the back. Every change of height you can see from the right is a visible line. Nothing is hidden here, because every step faces you.'),
draw('d5-g6', 'd5', 'grid', 'This corner block has a back wall and a left wall standing on a base. Draw the <b>top view</b>.',
  { vox: [['###', '###', '###'], ['###', '#..', '#..'], ['###', '#..', '#..']], view: 'top', show: ['iso'], hint: 'From above you see the tops of the two walls and the floor between them. Back is at the top of a top view.' },
  'The outline is a 3 by 3 square. The back wall runs along the top edge and the left wall down the left side; the lines where the walls meet the lower floor are visible from above.'),

draw('d9-l1', 'd9', 'label', 'Label the parts of this screw thread.',
  { svg: DW_THREAD, box: [380, 220], targets: [[250, 18, 'Crest'], [230, 108, 'Root'], [130, 10, 'Pitch'], [190, 18, 'Thread angle'], [360, 92, 'Major diameter'], [316, 124, 'Minor diameter']], extra: ['Thread length', 'Chamfer'],
    hint: 'The crest is the outermost tip of a thread and the root is the bottom of the groove. Diameters are measured across the part.' },
  'The crest is the tip of each thread and the root the bottom of the groove. Pitch is the distance from one crest to the next, the thread angle is between the two flanks (60° for metric and unified threads), the major diameter is across the crests and the minor diameter across the roots.'),
draw('d12-l1', 'd12', 'label', 'Label each part of this feature control frame.',
  { svg: DW_FCF, box: [360, 150], targets: [[40, 22, 'Geometric characteristic symbol'], [82, 128, 'Tolerance zone shape (diameter)'], [124, 22, 'Tolerance value'], [162, 128, 'Material condition modifier'], [200, 22, 'Primary datum'], [240, 128, 'Secondary datum'], [280, 22, 'Tertiary datum']],
    extra: ['Basic dimension', 'Datum feature symbol'], hint: 'A frame reads left to right: what is controlled, how much, then which datums, in order of importance.' },
  'Left to right: the symbol (here position), then the tolerance compartment with the zone shape (Ø means a cylindrical zone), the tolerance value and the material condition modifier (M for MMC), then the datum references in order: primary, secondary, tertiary.'),
draw('d9-l2', 'd9', 'label', 'Each plate is cut through the middle of its hole. Label the type of hole.',
  { svg: DW_HOLES, box: [300, 250], targets: [[75, 108, 'Through hole'], [225, 108, 'Counterbore'], [75, 233, 'Countersink'], [225, 233, 'Spotface']], extra: ['Blind hole', 'Tapped hole'],
    hint: 'A counterbore is a deep flat-bottomed step, a countersink is a cone, and a spotface is a very shallow counterbore that just cleans up the surface.' },
  'A plain hole straight through is a through hole. A deep, flat-bottomed step for a bolt head is a counterbore; a cone for a flat-head screw is a countersink; a very shallow flat recess that just gives a seat for a washer or nut is a spotface.'),
draw('d8-l1', 'd8', 'label', 'Label the section view conventions in this drawing.',
  { svg: DW_SECTION, box: [400, 210], targets: [[118, 140, 'Cutting plane line'], [88, 8, 'Viewing direction arrow'], [270, 60, 'Section lining'], [200, 188, 'Section label']], extra: ['Hidden line', 'Centre line'],
    hint: 'The thick chain line shows where the part is cut, and its arrows show which way you look.' },
  'The thick long-short-short chain is the cutting plane line, and the arrows at its ends show the viewing direction. Cut material in the section view gets section lining (hatching), and the view is named with the cutting plane\'s letters, here SECTION A–A.'),
draw('d12-l2', 'd12', 'label', 'Each pair of dashed lines is a tolerance zone that the top surface must stay inside. Label each zone.',
  { svg: DW_ZONES, box: [380, 195], targets: [[100, 46, 'Flatness tolerance zone'], [300, 46, 'Parallelism tolerance zone']], extra: ['Perpendicularity tolerance zone', 'Circularity tolerance zone'],
    hint: 'One zone can tilt freely. The other has to stay parallel to a datum.' },
  'Flatness needs no datum: its two parallel planes can sit at any angle, as long as the whole surface fits between them. Parallelism uses the same kind of zone, but it must be parallel to datum A, so it also controls the surface\'s orientation.'),
draw('d6-l1', 'd6', 'label', 'Label the five line types in this drawing.',
  { svg: DW_LINES, box: [360, 210], targets: [[100, 18, 'Visible (object) line'], [138, 72, 'Hidden line'], [205, 20, 'Centre line'], [324, 160, 'Extension line'], [240, 199, 'Dimension line']], extra: ['Phantom line', 'Cutting plane line'],
    hint: 'Thick and continuous: edges you see. Dashed: edges you cannot. Long-short dashes: axes of holes.' },
  'The thick outline is a visible line and the dashes are hidden edges of the hole. The long-short line through the hole is its centre line. Extension lines run out from the part, and the dimension line with arrows sits between them.'),
draw('d18-l1', 'd18', 'label', 'Match each SolidWorks mate to what it does.',
  { targets: [['Makes two faces, edges or points touch.', 'Coincident'], ['Lines up the axes of two cylindrical faces.', 'Concentric'], ['Keeps two faces facing the same way, at any distance apart.', 'Parallel'],
    ['Centres a part between two faces.', 'Width'], ['Turning one part turns another at a set ratio.', 'Gear'], ['Sliding one part in a straight line turns another.', 'Rack and pinion']], extra: ['Lock', 'Tangent'],
    hint: 'Width and symmetric both centre things; width centres a part between two faces.' },
  'Coincident makes geometry touch, concentric shares an axis and parallel keeps faces aligned without fixing the gap. Width centres a part between two faces. Gear links two rotations at a ratio, and rack and pinion turns a straight-line motion into rotation.'),

draw('d12-f1', 'd12', 'fcf', 'The four mounting holes must sit within a <b>cylindrical zone of 0.15</b> at <b>maximum material condition</b>, located from datums <b>A</b>, then <b>B</b>, then <b>C</b>. Build the feature control frame.',
  { ans: { sym: 'pos', dia: true, tol: '0.15', mod: 'M', dat: ['A', 'B', 'C'] }, hint: 'Locating holes is position. A cylindrical zone gets Ø.' },
  'Locating a hole is position. The zone is cylindrical, so Ø goes before 0.15, and M after it gives bonus tolerance as the hole gets bigger than its smallest size. The datums go in the order given.'),
draw('d12-f2', 'd12', 'fcf', 'The top face must be <b>flat within 0.05 mm</b>. Build the feature control frame.',
  { ans: { sym: 'flat', dia: false, tol: '0.05', mod: '', dat: [] }, hint: 'Flatness is a form control: it compares a surface only with itself.' },
  'Flatness is a form control, so it never takes a datum. The zone is the gap between two parallel planes, so there is no Ø, and a plain surface has no size, so no material condition modifier.'),
draw('d12-f3', 'd12', 'fcf', 'The side face must be <b>perpendicular to datum A within 0.1 mm</b>. Build the feature control frame.',
  { ans: { sym: 'perp', dia: false, tol: '0.1', mod: '', dat: ['A'] }, hint: 'Orientation controls always need a datum to be perpendicular to.' },
  'Perpendicularity is an orientation control, so it needs a datum: A. The zone for a face is two parallel planes 0.1 apart, perpendicular to A, so there is no Ø.'),
draw('d12-f4', 'd12', 'fcf', 'The shaft\'s axis must be <b>straight</b> within a <b>cylindrical zone of 0.02</b> at <b>maximum material condition</b>. Build the frame.',
  { ans: { sym: 'straight', dia: true, tol: '0.02', mod: 'M', dat: [] }, hint: 'An axis is controlled with a cylindrical zone, so Ø. Straightness is a form control.' },
  'Straightness of an axis uses a cylindrical zone, so Ø0.02. The shaft is a feature of size, so MMC is allowed. Straightness is a form control, so there are no datums.'),
draw('d12-f5', 'd12', 'fcf', 'The top surface must be <b>parallel to datum A within 0.08 mm</b>. Build the feature control frame.',
  { ans: { sym: 'par', dia: false, tol: '0.08', mod: '', dat: ['A'] }, hint: 'Parallel to a datum is an orientation control.' },
  'Parallelism is an orientation control referenced to datum A. The zone is two planes 0.08 apart, parallel to A, so there is no Ø and no modifier.'),
draw('d12-f6', 'd12', 'fcf', 'Locate the pin hole within a <b>cylindrical zone of 0.3</b> at <b>least material condition</b>, from datum <b>A</b> and then datum <b>B</b>. Build the frame.',
  { ans: { sym: 'pos', dia: true, tol: '0.3', mod: 'L', dat: ['A', 'B'] }, hint: 'LMC is the circled L. Only two datums this time.' },
  'Position with a Ø0.3 cylindrical zone, modified at LMC (the circled L), then the two datums in order: A primary, B secondary, and no tertiary.'),

draw('d12-s1', 'd12', 'spot', 'You need to add a position tolerance of Ø0.2 to this hole. Tap where its feature control frame belongs.',
  { svg: DW_WHERE, box: [400, 240], spots: [[286, 76, 96, 30, 'under the Ø20 ±0.1 callout'], [144, 94, 52, 52, 'on the hole\'s centre mark'], [132, 14, 64, 28, 'next to the 120 basic dimension'], [126, 196, 92, 34, 'under the bottom edge, next to datum C']], a: 0,
    hint: 'A position tolerance controls a feature of size, and goes with that feature\'s size dimension.' },
  'Position controls the hole\'s axis, and the hole is a feature of size, so the frame goes with its size: right under the Ø20 ±0.1 callout. The boxed 120 and 70 are basic dimensions that locate the true position; they never carry a frame, and neither does a centre mark or a datum edge.'),
draw('d8-s1', 'd8', 'spot', 'This section cuts lengthwise through the bracket\'s rib, but everything was hatched. Tap the part that should <b>not</b> be hatched.',
  { svg: DW_RIB, box: [300, 200], spots: [[34, 152, 160, 26, 'the base'], [32, 42, 26, 104, 'the wall'], [64, 96, 66, 50, 'the rib'], [200, 151, 30, 28, 'the hole']], a: 2,
    hint: 'Thin features cut along their length are treated specially, so the view does not look like a solid block.' },
  'When the cutting plane runs along a thin feature such as a rib, web or spoke, that feature is outlined but not hatched, so the view does not suggest a solid block. The base and wall are hatched as usual, and the hole is empty space.')

];

/* The final follows the Fall 2026 final review session. Topics from before the midterm that the review did not cover
   are switched off here; their questions stay in the file, so deleting an id brings a topic back. Threads, holes and shop
   tools stay (the review covered thread callouts and the drill press, mill and lathe), and so does Engineering in Canada
   (licensing was on the review, and the duty to consult came after the midterm). The design cycle, dimensioning and section
   views stay too: the Fall 2025 final quiz put marks on all three. */
var OFF = { d2: 1, d4: 1, d5: 1, d6: 1 }, OFF_Q = { 'w-2': 1, 'w-12': 1 };
/* Repeats: these unit questions ask the same thing as a final review session or Fall 2025 quiz question (bonus tolerance
   sums, datum degrees of freedom, flatness/angularity/position zones, thread callouts and labels, mates, rack and pinion,
   gear speed and torque, flexible couplings, universal design, stall torque, critical path), so the review version is kept. */
['d12-1', 'd12-3', 'd12-5', 'd12-6', 'd12-11', 'd12-12', 'd12-13', 'd12-14', 'd12-16', 'd12-17', 'd12-22', 'd12-24', 'd12-27', 'd9-1', 'd9-12', 'd9-l1', 'd13-8',
 'd14-1', 'd14-2', 'd14-6', 'd14-8', 'd15-10', 'd15-12', 'd17-3', 'd17-5', 'd18-l1', 'd18-12', 'd18-14', 'd19-3', 'd1-q1'].forEach(function (id) { OFF_Q[id] = 1; });
T = T.filter(function (t) { return !OFF[t.id]; });
Q = Q.filter(function (q) { return !OFF[q.t] && !OFF_Q[q.id]; });

COURSES.push({
  id: 'mte100', code: 'MTE 100', name: 'Mechatronics Engineering', key: 'mte100-midterm-gym-v1', hue: 'c5',
  exam: { at: '2026-12-03T10:00:00-05:00', label: 'Thu Dec 3, 10:00 AM', name: 'Test' },
  scope: 'Follows the final review session: GD&T, design methods, SolidWorks, IP and machine elements, plus tolerancing, threads, dimensioning, sections, the design cycle, ethics and the later DCAP decks',
  topics: T, Q: Q,
  titles: ['Sketch Rookie', 'Line Weight Lifter', 'Iso Artist', 'View Projector', 'Datum Setter', 'Section Slicer', 'Thread Counter', 'Layer Manager', 'Ethics Steward', 'Design Cycle Pro'],
  formula: null,
  mock: { minutes: 80, blurb: 'Laid out like the Fall 2025 final quiz: 20 multiple choice and 10 true or false (1 point each), then 5 drawing, calculation or ordering questions (2 points each). The real quiz was 80 minutes, 39 questions and 65 marks, and its 9 written short answers (35 marks) are not in the mock, since they need marking: practise them in the Fall 2025 final quiz topic.',
    sections: [
      { label: 'Multiple choice', short: 'multiple choice', n: 20, pts: 1, pick: function (q) { return q.type === 'mc' && !isTF(q); } },
      { label: 'True or false', short: 'true or false', n: 10, pts: 1, pick: function (q) { return isTF(q); } },
      { label: 'Draw, calculate or order', short: 'draw, calculate or order', n: 5, pts: 2, pick: function (q) { return q.type !== 'mc'; } }
    ] },
  how: ['Questions follow the final review session: GD&T, design for X (manufacturing, DFM, sustainability, human factors, universal design), SolidWorks parts and mates, fasteners and threads, bearings, power transmission, shafts and couplings, and licensing, plus everything taught after the midterm (tolerances and fits, actuators and control, sensors, project management). Earlier topics the review did not cover (the design cycle, problem definition, sketching, orthographic views, drawing standards, dimensioning and section views) are left out.',
    'For the Thu Dec 3 test, start with the final review session topic, then GD&T, SolidWorks features and mates, and design for X, then the DCAP machine element, actuator and sensor decks.',
    'Every question from the Fall 2025 final quiz and the practice from this term\'s final review session are in their own two topics (the past quiz keeps all its questions, including a few on earlier topics). Written answers there are self-marked: write your answer, show the model answer, then mark it honestly.',
    'EGAD tests drawing skill too. Practise sketching orthographic views and section views on paper, since tapping an answer is not the same as drawing one.']
});
})();
