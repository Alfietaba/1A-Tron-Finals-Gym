/* ============================================================
   THE BIRD: an original duckling that sits in the corner. Click it and it flutters and quacks.
   Colours, hats and extras unlock as your total XP (all courses) grows. Nothing is spent.
   Settings live in G.bird, with the rest of the saved progress.
   ============================================================ */
var BIRD_COLS = [
  { id: 'sun', name: 'Sunny', xp: 0, body: '#ffc93c', dark: '#f2a516', belly: '#ffe8a3' },
  { id: 'mint', name: 'Mint', xp: 200, body: '#5fd3a4', dark: '#33b383', belly: '#cdf5e3' },
  { id: 'sky', name: 'Sky', xp: 400, body: '#62b6ff', dark: '#3a92e6', belly: '#d3ebff' },
  { id: 'coral', name: 'Coral', xp: 700, body: '#ff7f6e', dark: '#e85d4c', belly: '#ffd6cf' },
  { id: 'lilac', name: 'Lilac', xp: 1000, body: '#b291ff', dark: '#9170ea', belly: '#e9e0ff' },
  { id: 'night', name: 'Night', xp: 1500, body: '#3b4a7a', dark: '#283359', belly: '#8796cc' },
  { id: 'snow', name: 'Snow', xp: 2200, body: '#f3f5fa', dark: '#cfd6e4', belly: '#ffffff' },
  { id: 'peach', name: 'Peach', xp: 2700, body: '#ffb38a', dark: '#f08a5d', belly: '#ffe5d4' },
  { id: 'gold', name: 'Gold', xp: 3200, body: '#f6c33b', dark: '#d99a0b', belly: '#fff0b8', shine: true },
  { id: 'lime', name: 'Lime', xp: 4500, body: '#b5e34b', dark: '#8cc21f', belly: '#effad0' },
  { id: 'ocean', name: 'Ocean', xp: 6000, body: '#1fb5c9', dark: '#0e8fa3', belly: '#c8f3f8' },
  { id: 'bubble', name: 'Bubblegum', xp: 8000, body: '#ff8fd1', dark: '#ee5fb2', belly: '#ffe1f3' },
  { id: 'forest', name: 'Forest', xp: 10000, body: '#3e9b57', dark: '#2b7a41', belly: '#cdeccf' },
  { id: 'storm', name: 'Storm', xp: 13000, body: '#7d8aa0', dark: '#5a6680', belly: '#dfe4ec' },
  { id: 'cherry', name: 'Cherry blossom', xp: 16500, body: '#ffb0cd', dark: '#f088ae', belly: '#ffe6f0' },
  { id: 'plum', name: 'Plum', xp: 20500, body: '#9b4fa3', dark: '#74307d', belly: '#f1d4f3' },
  { id: 'sunset', name: 'Sunset', xp: 25000, body: '#ff9966', dark: '#e2553f', belly: '#fff1dc', grad: ['#ff5e62', '#ff9966', '#ffcc33'] },
  { id: 'aurora', name: 'Aurora', xp: 31000, body: '#3fa9f5', dark: '#2a6fd1', belly: '#dcfff3', grad: ['#2ee6a8', '#3fa9f5', '#a66bff'], shine: true },
  { id: 'galaxy', name: 'Galaxy', xp: 38000, body: '#4b2a8c', dark: '#1d1550', belly: '#b6a8ff', grad: ['#1a1446', '#4b2a8c', '#2b5fbf'], shine: true, ring: true },
  { id: 'ruby', name: 'Ruby', xp: 49000, body: '#e0245e', dark: '#b0123f', belly: '#ffc6d6', shine: true },
  { id: 'diamond', name: 'Diamond', xp: 70000, body: '#d8f2ff', dark: '#8fbfe0', belly: '#ffffff', grad: ['#e0f7ff', '#b8e8ff', '#ffffff', '#c9d8ff'], shine: true, fx: 'Throw it and it shatters into glittering diamonds' },
  { id: 'phoenix', name: 'Phoenix', xp: 90000, body: '#ff7a1a', dark: '#c2410c', belly: '#ffe6a8', grad: ['#ffd23f', '#ff7a1a', '#e0241b'], shine: true, fx: 'Throw it and it bursts into flames, then rises from the embers' },
  { id: 'prism', name: 'Prism', xp: 115000, body: '#c9a0ff', dark: '#8a6ae0', belly: '#f4fbff', grad: ['#ff9ad5', '#ffd59a', '#9af0d0', '#9ad8ff', '#c9a0ff'], shine: true, ring: true, fx: 'Leaves a rainbow behind it when you pick it up or throw it' },
  { id: 'poop', name: 'Poop', secret: 'xmas', body: '#7a4a24', dark: '#5a3215', belly: '#a8703f', fx: 'Stink lines rise off it. Throw it and it splats into a pile of little poops' },
  { id: 'rainbow', name: 'Rainbow', ach: 'all', body: '#ffcc00', dark: '#5856d6', belly: '#fff6fb', grad: ['#ff3b30', '#ff9500', '#ffcc00', '#34c759', '#007aff', '#af52de'] }
];
var BIRD_HATS = [
  { id: 'none', name: 'No hat', xp: 0 },
  { id: 'hard', name: 'Hard hat', xp: 150 },
  { id: 'beanie', name: 'Beanie', xp: 350 },
  { id: 'party', name: 'Party hat', xp: 650 },
  { id: 'prop', name: 'Propeller cap', xp: 950 },
  { id: 'wizard', name: 'Wizard hat', xp: 1300 },
  { id: 'grad', name: 'Graduation cap', xp: 2000 },
  { id: 'bucket', name: 'Bucket hat', xp: 2700 },
  { id: 'crown', name: 'Crown', xp: 4000 },
  { id: 'cowboy', name: 'Cowboy hat', xp: 5500 },
  { id: 'chef', name: 'Chef hat', xp: 7200 },
  { id: 'pirate', name: 'Pirate hat', xp: 9500 },
  { id: 'top', name: 'Top hat', xp: 12000 },
  { id: 'flower', name: 'Flower crown', xp: 15500 },
  { id: 'viking', name: 'Viking helmet', xp: 19000 },
  { id: 'bunny', name: 'Bunny ears', xp: 24000 },
  { id: 'halo', name: 'Halo', xp: 29000 },
  { id: 'santa', name: 'Santa hat', xp: 35000 },
  { id: 'astro', name: 'Space helmet', xp: 43000 },
  { id: 'dcrown', name: 'Diamond crown', xp: 62000, fx: 'Tap it and the crown sparkles' },
  { id: 'alien', name: 'Alien antennae', xp: 80000, fx: 'Drop it and a flying saucer beams it home' },
  { id: 'cloud', name: 'Storm cloud', xp: 100000, fx: 'Rains on it when it\'s sad, shows a rainbow when you tap it' },
  { id: 'magic', name: 'Magician\'s hat', xp: 130000, fx: 'Drop it and it vanishes, then pops up back home. Sometimes it does it when you tap it too' },
  { id: 'poophat', name: 'Poop hat', secret: 'xmas', fx: 'Flies buzz around it. Tap it and it toots' },
  { id: 'sprout', name: 'Sprout', ach: 'q1' },
  { id: 'visor', name: 'Visor', ach: 'mock' },
  { id: 'sweat', name: 'Sweatband', ach: 'st7' },
  { id: 'laurel', name: 'Laurel wreath', ach: 'all' }
];
var BIRD_EXTRAS = [
  { id: 'none', name: 'Nothing', xp: 0 },
  { id: 'glasses', name: 'Glasses', xp: 250 },
  { id: 'goggles', name: 'Safety goggles', xp: 500 },
  { id: 'bow', name: 'Bow tie', xp: 800 },
  { id: 'scarf', name: 'Scarf', xp: 1100 },
  { id: 'phones', name: 'Headphones', xp: 1700 },
  { id: 'shades', name: 'Sunglasses', xp: 2600 },
  { id: 'backpack', name: 'Backpack', xp: 3800 },
  { id: 'calc', name: 'Calculator', xp: 5000 },
  { id: 'book', name: 'Textbook', xp: 6800 },
  { id: 'monocle', name: 'Monocle', xp: 8600 },
  { id: 'coffee', name: 'Coffee', xp: 11000 },
  { id: 'cape', name: 'Cape', xp: 14000 },
  { id: 'muffs', name: 'Earmuffs', xp: 18000 },
  { id: 'chain', name: 'Gold chain', xp: 22000 },
  { id: 'camera', name: 'Camera', xp: 27000 },
  { id: 'jet', name: 'Jetpack', xp: 33000 },
  { id: 'sparkler', name: 'Sparkler', xp: 44000 },
  { id: 'trophy', name: 'Trophy', xp: 55000, fx: 'Tap it and it holds the trophy up high' },
  { id: 'pinata', name: 'Piñata', xp: 65000, fx: 'Throw it and the piñata bursts too, raining candy' },
  { id: 'pogo', name: 'Pogo stick', xp: 85000, fx: 'Drop it and it bounces, then boings home' },
  { id: 'balloon', name: 'Balloon', xp: 105000, fx: 'Drop it and it floats down gently. Throw it and pop!' },
  { id: 'skate', name: 'Skateboard', xp: 135000, fx: 'Rolls home on its skateboard instead of walking' },
  { id: 'tp', name: 'Toilet paper backpack', secret: 'xmas', fx: 'Pick it up and it leaves a trail of toilet paper. Throw it and TP goes everywhere' },
  { id: 'buff', name: 'Buff arms', ach: 'first', fx: 'Pet it and it flexes' },
  { id: 'swim', name: 'Swim ring', ach: 'ring1' },
  { id: 'pencil', name: 'Pencil', ach: 'q50' },
  { id: 'whistle', name: 'Whistle', ach: 'ringall' },
  { id: 'silver', name: 'Silver medal', ach: 'half' },
  { id: 'gold', name: 'Gold medal', ach: 'one' }
];
/* milestones: once earned they stay earned (G.bird.got), even if a question later drops a box. Mastered = the top box, the green state */
function bestProg(s) { return s.bestC ? 'Best so far: ' + s.bestC.code + ', ' + Math.floor(s.best * 100) + '% mastered' : 'Nothing mastered yet'; }
var BIRD_ACH = [
  { id: 'first', label: 'Answer your first question', done: 'You answered your first question.', test: function (s) { return s.answered >= 1; } },
  { id: 'q1', label: 'Master your first question', done: 'You mastered your first question.', test: function (s) { return s.total >= 1; } },
  { id: 'ring1', label: 'Close your first ring', done: 'You closed your first ring.', test: function (s) { return s.ring1; } },
  { id: 'mock', label: 'Finish a mock exam', done: 'You finished a mock exam.', test: function (s) { return s.mock; } },
  { id: 'st7', label: 'Study 7 days in a row', done: 'Seven days in a row.', test: function (s) { return s.streak >= 7; }, prog: function (s) { return 'Streak now ' + s.streak + ' of 7'; } },
  { id: 'q50', label: 'Master 50 questions', done: 'Fifty questions mastered.', test: function (s) { return s.total >= 50; }, prog: function (s) { return s.total + ' of 50 so far'; } },
  { id: 'ringall', label: 'Close every ring in one day', done: 'Every ring closed in one day.', test: function (s) { return s.ringAll; } },
  { id: 'half', label: 'Fully master half of a course', done: 'Half of a course fully mastered.', test: function (s) { return s.best >= 0.5; }, prog: bestProg },
  { id: 'one', label: 'Fully master a whole course', done: 'A whole course fully mastered.', test: function (s) { return s.best >= 1; }, prog: bestProg },
  { id: 'all', label: 'Fully master every course', done: 'Every course fully mastered.', test: function (s) { return s.all; }, prog: function (s) { return s.done + ' of ' + COURSES.length + ' courses fully mastered'; } }
];
function birdCfg() {
  var b = G.bird || (G.bird = {});
  if (!b.name || (b.name === 'Pip' && !b.named)) b.name = 'Moxie';   /* the old default becomes Moxie unless someone typed it */
  if (!b.col) b.col = 'sun';
  if (!b.hat) b.hat = 'none';
  if (!b.acc) b.acc = 'none';
  if (b.q == null) b.q = true;
  if (b.show == null) b.show = true;
  return b;
}
function totalXP() { return COURSES.reduce(function (s, c) { return s + ((c.S && c.S.xp) || 0); }, 0); }
function birdFind(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return list[0]; }
function birdEsc(s) { return String(s).replace(/[&<>"']/g, function (ch) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]; }); }

/* ---------- drawing (viewBox units; the bird faces right) ---------- */
function birdHat(id) {
  switch (id) {
    case 'hard': return '<path d="M45 34C45 18 55 11 66 11S87 18 87 34Z" fill="#f6f6f1" stroke="#c9c9bf" stroke-width="1.2"/><path d="M66 11V33" stroke="#dcdcd3" stroke-width="4"/>' +
      '<rect x="40" y="31" width="52" height="6.5" rx="3.2" fill="#ecece5" stroke="#c9c9bf" stroke-width="1.2"/>';
    case 'beanie': return '<path d="M46 33C46 16 56 10 66 10S86 16 86 33Z" fill="#e5484d"/><path d="M56 14V32M66 11V32M76 14V32" stroke="#c93b40" stroke-width="1.6"/>' +
      '<rect x="43.5" y="29" width="45" height="9" rx="4" fill="#c93b40"/><circle cx="66" cy="8.5" r="5.5" fill="#fff"/>';
    case 'party': return '<g transform="rotate(8 67 28)"><path d="M54 30L67-6L80 30Z" fill="#7c5cff"/><path d="M58.5 18L71.5 17.5L74 24L56.2 24.5Z" fill="#ffd23f"/><path d="M62.6 6.5L69.8 6L71 9.5L61.4 10Z" fill="#ff6b9a"/>' +
      '<circle cx="67" cy="-7" r="4.2" fill="#ffd23f"/></g>';
    case 'prop': return '<path d="M46 32C46 17 56 11 66 11S86 17 86 32Z" fill="#e5484d"/><path d="M66 11C61 17 59 25 59 32H73C73 25 71 17 66 11Z" fill="#ffd23f"/><path d="M46 32C47 22 52 15 58 12C56 18 55 25 55 32Z" fill="#3fa9f5"/>' +
      '<path d="M84 31Q96 30 99 35Q91 37 83 35Z" fill="#c93b40"/><rect x="64.8" y="2" width="2.4" height="9.5" rx="1" fill="#555"/>' +
      '<g class="bd-prop"><ellipse cx="66" cy="2.5" rx="13" ry="2.6" fill="#36b37e"/></g><circle cx="66" cy="2.5" r="2" fill="#444"/>';
    case 'wizard': return '<ellipse cx="66" cy="31.5" rx="26" ry="5.5" fill="#4535b3"/><path d="M50 31Q59 20 61-14Q69 6 83 31Z" fill="#5a48d6"/>' +
      '<path d="M63 10l1.3 2.7 3 .4-2.2 2 .6 3-2.7-1.5-2.7 1.5.6-3-2.2-2 3-.4Z" fill="#ffd23f"/><circle cx="72" cy="22" r="1.6" fill="#ffd23f"/><circle cx="58" cy="25" r="1.2" fill="#ffd23f"/>';
    case 'grad': return '<path d="M50 30Q50 23 66 23T82 30V35Q66 39 50 35Z" fill="#23232b"/><path d="M38 22L66 12L94 22L66 32Z" fill="#30303a"/>' +
      '<path d="M66 22L89 25V37" fill="none" stroke="#ffc83d" stroke-width="1.8"/><path d="M86.6 36h4.8l1 6h-6.8Z" fill="#ffc83d"/><circle cx="66" cy="22" r="2" fill="#ffc83d"/>';
    case 'sprout': return '<path d="M66 25V11" stroke="#2f9e44" stroke-width="2.4" stroke-linecap="round"/><path d="M66 15C58 16 53 11 54 5C61 4 66 9 66 15Z" fill="#34c759"/><path d="M66 13C72 13 78 9 78 3C71 2 66 7 66 13Z" fill="#28a745"/>';
    case 'visor': return '<path d="M46 31Q66 20 86 31L87 36.2Q66 26 45 36.2Z" fill="#007aff"/><path d="M84 31Q100 29 105 35.5Q95 38.5 85.5 36.6Z" fill="#0062cc"/>';
    case 'sweat': return '<path d="M46 30Q66 18 86 30L88 36.2Q66 25 44 36.2Z" fill="#ff3b30"/><path d="M45.2 33.2Q66 21.6 87 33.2" fill="none" stroke="#fff" stroke-width="1.6"/>';
    case 'laurel': return birdLaurel();
    case 'chef': return '<rect x="50" y="22" width="32" height="11" rx="3" fill="#fff" stroke="#d8d8de" stroke-width="1.2"/>' +
      '<path d="M50 24C42 21 42 8 52 8C53 0 63-2 67 4C71-2 81 0 81 8C91 8 91 21 82 24Z" fill="#fff" stroke="#d8d8de" stroke-width="1.2"/><path d="M58 22V13M66 22V10M74 22V13" stroke="#e6e6ec" stroke-width="1.4" stroke-linecap="round"/>';
    case 'top': return '<ellipse cx="66" cy="31.5" rx="25" ry="4.6" fill="#1c1c22"/><path d="M52 31V3Q52 0 55 0H77Q80 0 80 3V31Z" fill="#26262e"/>' +
      '<rect x="52" y="22.5" width="28" height="5.5" fill="#e5484d"/><path d="M56 4V20" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".18"/>';
    case 'viking': return '<path d="M48 22C40 19 34 11 33 2C39 8 45 12 51 15Z" fill="#f3ead7" stroke="#c8bb9f" stroke-width="1.2" stroke-linejoin="round"/><path d="M84 22C92 19 98 11 99 2C93 8 87 12 81 15Z" fill="#f3ead7" stroke="#c8bb9f" stroke-width="1.2" stroke-linejoin="round"/>' +
      '<path d="M46 33C46 16 56 9 66 9S86 16 86 33Z" fill="#a3acba"/><path d="M66 9V31" stroke="#8a93a2" stroke-width="3"/><path d="M53 15Q57 12 60 11" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".45"/>' +
      '<rect x="43.5" y="29" width="45" height="7" rx="3" fill="#7c8596"/><circle cx="51" cy="32.5" r="1.3" fill="#d3d8e0"/><circle cx="61" cy="32.5" r="1.3" fill="#d3d8e0"/><circle cx="71" cy="32.5" r="1.3" fill="#d3d8e0"/><circle cx="81" cy="32.5" r="1.3" fill="#d3d8e0"/>';
    case 'halo': return '<g class="bd-halo"><ellipse cx="66" cy="9" rx="18" ry="4.6" fill="none" stroke="rgba(255,214,10,.35)" stroke-width="7"/><ellipse cx="66" cy="9" rx="18" ry="4.6" fill="none" stroke="#ffd60a" stroke-width="3"/>' +
      '<path d="M52 7.5Q58 5.2 64 5" stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".8"/></g>';
    case 'astro': return '<path d="M42 68Q66 80 90 68L92 75Q66 89 40 75Z" fill="#e4e8ee" stroke="#b9c1cc" stroke-width="1.2"/>' +
      '<circle cx="66" cy="44" r="33.5" fill="rgba(190,230,255,.12)" stroke="#dfe6ef" stroke-width="3.2"/><path d="M42 29Q49 17 61 13.5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>' +
      '<path d="M86 18L93 6" stroke="#b9c1cc" stroke-width="2"/><circle cx="94" cy="4.5" r="3" fill="#ff3b30"/>';
    case 'dcrown': return '<path d="M47 31V13L56.5 22L66 6L75.5 22L85 13V31Z" fill="#e3f6ff" stroke="#7fb2d6" stroke-width="1.4" stroke-linejoin="round"/>' +
      '<rect x="47" y="26.5" width="38" height="5" fill="#bfe3f7"/><path d="M66 13l3.2 4.2L66 21.4l-3.2-4.2Z" fill="#3fa9f5"/><path d="M56.5 25.5l2-2.2 2 2.2-2 2.2Z" fill="#af52de"/><path d="M75.5 25.5l2-2.2 2 2.2-2 2.2Z" fill="#34c759"/>' +
      '<path d="M88 9l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1Z" fill="#fff" stroke="#7fb2d6" stroke-width=".5"/><path d="M44 7l.8 1.8 1.8.8-1.8.8-.8 1.8-.8-1.8-1.8-.8 1.8-.8Z" fill="#fff" stroke="#7fb2d6" stroke-width=".5"/>' +
      '<g class="bd-dspark">' + [[66, -4, 1.3], [50, -1, 1], [83, -1, 1.1], [40, 18, .9], [93, 20, .95], [58, -10, .8], [76, -9, .85]].map(function (p, i) {
        return '<path style="--i:' + i + '" d="M' + p[0] + ' ' + (p[1] - 4 * p[2]) + 'l' + (1.1 * p[2]) + ' ' + (2.9 * p[2]) + ' ' + (2.9 * p[2]) + ' ' + (1.1 * p[2]) + '-' + (2.9 * p[2]) + ' ' + (1.1 * p[2]) + '-' + (1.1 * p[2]) + ' ' + (2.9 * p[2]) + '-' + (1.1 * p[2]) + '-' + (2.9 * p[2]) + '-' + (2.9 * p[2]) + '-' + (1.1 * p[2]) + ' ' + (2.9 * p[2]) + '-' + (1.1 * p[2]) + 'Z" fill="' + (i % 2 ? '#bfe9ff' : '#fff') + '" stroke="#7fb2d6" stroke-width=".4"/>';
      }).join('') + '</g>';
    case 'bucket': return '<path d="M49 31Q48 12 66 11Q84 12 83 31Z" fill="#c9a26a"/><path d="M49 27Q66 22.5 83 27V31.5Q66 27 49 31.5Z" fill="#6f5130"/>' +
      '<path d="M39 32Q66 25 93 32L96.5 39Q66 31 35.5 39Z" fill="#b48c55"/><path d="M56 15Q60 13 64 12.6" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".35"/>';
    case 'cowboy': return '<path d="M50 32Q47 14 56 9.5Q61 13 66 12Q71 13 76 9.5Q85 14 82 32Z" fill="#b8733a"/><path d="M59 11.5Q66 17 73 11.5" fill="none" stroke="#8a4f22" stroke-width="1.5" stroke-linecap="round"/>' +
      '<path d="M50 27.5Q66 24.5 82 27.5V32Q66 29 50 32Z" fill="#5a3416"/>' +
      '<path d="M31 27Q35 36 50 33Q66 30 82 33Q97 36 101 27Q103 38 91 39.5Q66 34 41 39.5Q29 38 31 27Z" fill="#a0612b"/>';
    case 'pirate': return '<path d="M38 31Q42 11 66 9Q90 11 94 31Q81 24.5 66 26.5Q51 24.5 38 31Z" fill="#23232b"/><path d="M38 31Q51 24.5 66 26.5Q81 24.5 94 31" fill="none" stroke="#ffcc00" stroke-width="1.7"/>' +
      '<circle cx="66" cy="16.3" r="3.7" fill="#fff"/><rect x="64" y="18.8" width="4" height="2.6" rx=".7" fill="#fff"/><circle cx="64.6" cy="16" r="1.05" fill="#23232b"/><circle cx="67.4" cy="16" r="1.05" fill="#23232b"/>' +
      '<path d="M60.3 21.4l11.4 3.4M71.7 21.4l-11.4 3.4" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/>';
    case 'flower': return birdFlowers();
    case 'bunny': return '<path d="M47 33Q66 15 85 33" fill="none" stroke="#ff8fab" stroke-width="3.2" stroke-linecap="round"/>' +
      '<path d="M57 26Q47 4 52-12Q61-7 63 24Z" fill="#fff" stroke="#e3d8dc" stroke-width="1.2"/><path d="M57.5 21Q51.5 4 54-6Q59.5-2 60.6 19Z" fill="#ffb3c7"/>' +
      '<path d="M69 24Q70 4 81-6Q86 0 76 15Q74 21 74.5 26Z" fill="#fff" stroke="#e3d8dc" stroke-width="1.2"/><path d="M71.4 19.5Q72.6 6 79.6-2Q82 1 75 12.5Z" fill="#ffb3c7"/>';
    case 'santa': return '<path d="M47 31Q49 11 66 9.5Q82 8.5 92 19L99 30.5Q91 25 85 23Q86.5 28 85.5 31Z" fill="#e5484d"/><path d="M58 13Q63 11 68 10.6" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".3"/>' +
      '<rect x="44" y="27" width="44" height="8.5" rx="4.2" fill="#fff"/><circle cx="99" cy="31" r="5.2" fill="#fff"/><path d="M47 30.5h38" stroke="#eef0f4" stroke-width="2" stroke-dasharray="2 3"/>';
    case 'alien': return '<path d="M46 34Q66 16 86 34" fill="none" stroke="#7c5cff" stroke-width="3.4" stroke-linecap="round"/>' +
      '<g class="bd-ant"><path d="M57.5 22Q53 11 47.5 3" fill="none" stroke="#5b43d6" stroke-width="2.2" stroke-linecap="round"/><circle cx="47" cy="2" r="4.6" fill="#7dff8a" stroke="#2fb344" stroke-width="1.1"/><circle cx="45.6" cy=".6" r="1.4" fill="#fff" opacity=".8"/></g>' +
      '<g class="bd-ant r"><path d="M74.5 22Q79 11 85.5 4" fill="none" stroke="#5b43d6" stroke-width="2.2" stroke-linecap="round"/><circle cx="86" cy="3" r="4.6" fill="#7dff8a" stroke="#2fb344" stroke-width="1.1"/><circle cx="84.6" cy="1.6" r="1.4" fill="#fff" opacity=".8"/></g>';
    case 'cloud': return '<g class="bd-cloud2"><g class="bd-rbow" fill="none" stroke-width="2.2"><path d="M50 4A16 14 0 0 1 82 4" stroke="#ff5e62"/><path d="M52.4 4A13.6 11.6 0 0 1 79.6 4" stroke="#ffcc00"/><path d="M54.8 4A11.2 9.2 0 0 1 77.2 4" stroke="#4cd964"/><path d="M57.2 4A8.8 6.8 0 0 1 74.8 4" stroke="#3fa9f5"/></g>' +
      '<g class="bd-rain" stroke="#5aa9ff" stroke-width="1.8" stroke-linecap="round"><path class="r1" d="M56 6l-1.6 5"/><path class="r2" d="M63 7l-1.6 5"/><path class="r3" d="M70 6l-1.6 5"/><path class="r4" d="M77 7l-1.6 5"/></g>' +
      '<path class="bd-bolt" d="M68 4L64 11.5H67.5L65 18L72 9H68.4L70.5 4Z" fill="#ffd60a"/>' +
      '<path class="bd-cl" d="M51 4Q45.5 4 45.5-1.5Q45.5-7.5 52.5-7.5Q54.5-15 62.5-15Q69.5-17 73.5-11Q81-12.5 83-6Q88-5 87-0.5Q86 4 81.5 4Z" fill="#f6f8fb" stroke="#d5dbe5" stroke-width="1.2"/>' +
      '<path class="bd-cl2" d="M54 -6.5Q57-11.5 63-12" stroke="#fff" stroke-width="1.6" stroke-linecap="round" fill="none"/></g>';
    case 'magic': return '<ellipse cx="66" cy="31.5" rx="24.5" ry="4.6" fill="#1b1430"/><path d="M53 31L51.2 1Q51 -2 54-2H78Q81-2 80.8 1L79 31Z" fill="#251b44"/>' +
      '<rect x="51.7" y="20" width="28.6" height="6" fill="#8b5cf6"/><path d="M57 2V18" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".14"/>' +
      '<path d="M62 7l.9 2 2.1.3-1.5 1.4.4 2.1-1.9-1-1.9 1 .4-2.1-1.5-1.4 2.1-.3Z" fill="#ffd60a"/><path d="M73.5 12.5l.6 1.3 1.4.2-1 .9.3 1.4-1.3-.7-1.3.7.3-1.4-1-.9 1.4-.2Z" fill="#fff"/>' +
      '<g transform="rotate(28 92 12)"><rect x="90.6" y="0" width="3" height="20" rx="1.2" fill="#1b1430"/><rect x="90.6" y="0" width="3" height="4" rx="1" fill="#fff"/></g>';
    case 'poophat': return '<g class="bd-flies"><g class="bd-fly"><ellipse cx="90" cy="2" rx="1.8" ry="1.4" fill="#1f2233"/><ellipse class="bd-wg" cx="89.2" cy=".5" rx="1.5" ry=".9" fill="#d6ecff" opacity=".85"/><ellipse class="bd-wg" cx="91" cy=".6" rx="1.5" ry=".9" fill="#d6ecff" opacity=".85"/></g>' +
      '<g class="bd-fly f2"><ellipse cx="44" cy="8" rx="1.6" ry="1.3" fill="#1f2233"/><ellipse class="bd-wg" cx="43.3" cy="6.6" rx="1.4" ry=".8" fill="#d6ecff" opacity=".85"/><ellipse class="bd-wg" cx="44.9" cy="6.7" rx="1.4" ry=".8" fill="#d6ecff" opacity=".85"/></g></g>' +
      '<path d="M44 33Q41.5 25 51 23.4Q66 21 81 23.4Q90.5 25 88 33Q66 37.5 44 33Z" fill="#7a4a24" stroke="#5a3215" stroke-width="1.2"/>' +
      '<path d="M49 25Q47 16.8 55.5 15.4Q66 13.6 76.5 15.4Q85 16.8 83 25Q66 28.4 49 25Z" fill="#84512a" stroke="#5a3215" stroke-width="1.2"/>' +
      '<path d="M55 17Q53 9.8 59.6 8.4Q61.2 2 67.6-.6Q65.6 4.6 69.6 7.6Q78.6 9 77 17Q66 19.6 55 17Z" fill="#8d5a30" stroke="#5a3215" stroke-width="1.2" stroke-linejoin="round"/>' +
      '<path d="M49 28.6Q54 26.2 60 26.2M53.5 19.6Q57.5 17.6 62 17.6M59 11.6Q61.5 10.2 64 10.2" fill="none" stroke="#c08a55" stroke-width="1.5" stroke-linecap="round" opacity=".8"/>' +
      '<ellipse cx="62" cy="20.6" rx="3" ry="3.3" fill="#fff"/><ellipse cx="71.5" cy="20.6" rx="3" ry="3.3" fill="#fff"/><circle cx="62.8" cy="21.1" r="1.6" fill="#1f2233"/><circle cx="72.3" cy="21.1" r="1.6" fill="#1f2233"/>' +
      '<path d="M60.5 28.4Q66.6 32.6 73 28.4" fill="none" stroke="#2e1708" stroke-width="1.6" stroke-linecap="round"/>';
    case 'crown': return '<path d="M47 31V15L56.5 23L66 9L75.5 23L85 15V31Z" fill="#ffcf33" stroke="#e0a400" stroke-width="1.4" stroke-linejoin="round"/>' +
      '<rect x="47" y="27" width="38" height="5" fill="#f2b705"/><circle cx="56" cy="29.5" r="1.9" fill="#e5484d"/><circle cx="66" cy="29.5" r="2.2" fill="#3fa9f5"/><circle cx="76" cy="29.5" r="1.9" fill="#36b37e"/>';
  }
  return '';
}
function birdExtra(id, c, fill) {
  switch (id) {
    case 'buff': return birdArm(c, fill, false);
    case 'glasses': return '<path d="M62.4 42.5L46 40" stroke="#2a2a35" stroke-width="2.2" stroke-linecap="round"/><circle cx="72" cy="43.5" r="9.8" fill="rgba(255,255,255,.28)" stroke="#2a2a35" stroke-width="2.4"/>';
    case 'goggles': return '<path d="M44 40Q54 33 64 39" fill="none" stroke="#3a4152" stroke-width="5" stroke-linecap="round"/><rect x="62.5" y="35.5" width="19" height="16" rx="6.5" fill="rgba(120,215,255,.45)" stroke="#2f3644" stroke-width="2.5"/>' +
      '<path d="M66 39.5l3-2" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>';
    case 'bow': return '<path d="M79 66L70.5 60.5V71.5ZM79 66L87.5 60.5V71.5Z" fill="#e5484d"/><circle cx="79" cy="66" r="2.8" fill="#b8323a"/>';
    case 'scarf': return '<path d="M52 70L45.5 93L53.5 94.5L59 72Z" fill="#2fa36b"/><path d="M47 87.5l7.2 1.3M48.5 81.5l7 1.2" stroke="#fff" stroke-width="2" opacity=".85"/>' +
      '<path d="M46 63Q66 74 87 62L88 69.5Q66 81.5 45 70.5Z" fill="#36b37e"/><path d="M56 68.2Q58 74 57.6 75M70 70.8V77.6" stroke="#fff" stroke-width="2.2" opacity=".85"/>';
    case 'phones': return '<path d="M50 42C47 20 83 14 85 33" fill="none" stroke="#2a2a35" stroke-width="4.2" stroke-linecap="round"/><ellipse cx="55" cy="46" rx="6.5" ry="8.5" fill="#2a2a35"/><ellipse cx="56" cy="46" rx="3.6" ry="5.5" fill="#ff5a7a"/>';
    case 'swim': return '<path d="M22 95A36 9.5 0 0 0 94 95" fill="none" stroke="#ff3b30" stroke-width="8" stroke-linecap="round"/><path d="M22 95A36 9.5 0 0 0 94 95" fill="none" stroke="#fff" stroke-width="8" stroke-dasharray="9 14"/>';
    case 'pencil': return '<g transform="rotate(-32 50 22)" stroke="#3a3a3c" stroke-width="1" stroke-linejoin="round"><rect x="30" y="18.5" width="6" height="7" rx="2" fill="#ff8fab"/><rect x="36" y="18.5" width="3.4" height="7" fill="#c7ccd6"/>' +
      '<rect x="39.4" y="18.5" width="22" height="7" fill="#007aff"/><path d="M39.4 22h22" stroke="#0062cc" stroke-width="1.4"/><path d="M61.4 18.5L69.5 22L61.4 25.5Z" fill="#f3d29b"/><path d="M66.8 20.8L69.5 22L66.8 23.2Z" fill="#3a3a3c"/></g>';
    case 'whistle': return '<path d="M70 61Q74 69 78.5 72M84 61Q83.5 67 82 71.5" fill="none" stroke="#ff3b30" stroke-width="2" stroke-linecap="round"/><rect x="75.5" y="71" width="12" height="7" rx="3.5" fill="#d1d5dc" stroke="#9aa1ad" stroke-width="1.2"/>' +
      '<rect x="86" y="72.4" width="5.5" height="3" rx="1" fill="#9aa1ad"/><circle cx="79.5" cy="74.5" r="1.4" fill="#9aa1ad"/>';
    case 'silver': return birdMedal('#007aff', '#d1d5dc', '#9aa1ad');
    case 'gold': return birdMedal('#ff3b30', '#ffcc00', '#d4a000');
    case 'backpack': return '<path d="M47 63Q52 76 48.5 93" fill="none" stroke="#0a5cc2" stroke-width="3.2" stroke-linecap="round"/>';
    case 'tp': return '<path d="M47 63Q52 76 48.5 93" fill="none" stroke="#e4e4dc" stroke-width="3.2" stroke-linecap="round"/><path d="M47 63Q52 76 48.5 93" fill="none" stroke="#c9c9bf" stroke-width="1" stroke-dasharray="2 2"/>';
    case 'book': return '<g transform="rotate(-14 77 83)"><rect x="66" y="73" width="23" height="17" rx="1.8" fill="#e5484d"/><rect x="66.6" y="86.6" width="21.8" height="3.2" fill="#f6f1e7"/>' +
      '<rect x="66" y="73" width="3.2" height="17" fill="#b8323a"/><text x="79" y="84" text-anchor="middle" font-size="9" font-weight="700" fill="#fff" font-family="Georgia, serif">∫</text></g>';
    case 'coffee': return '<g transform="rotate(-6 80 81)"><path d="M72.5 72.5H88L86.2 90.5Q86 92.5 84 92.5H76.5Q74.5 92.5 74.3 90.5Z" fill="#fff" stroke="#cfd4dc" stroke-width="1"/>' +
      '<path d="M73.3 78.5H87.2L86.6 85.5H73.9Z" fill="#a0673a"/><rect x="71" y="69.5" width="18.4" height="3.8" rx="1.5" fill="#3a3f4b"/>' +
      '<g class="bd-steam" fill="none" stroke="#c7ccd6" stroke-width="1.5" stroke-linecap="round"><path d="M77.5 66q-2.2-3 0-6t0-6"/><path d="M83 66q-2.2-3 0-6t0-6"/></g></g>';
    case 'muffs': return '<path d="M50 44C46 19 84 13 86.5 33" fill="none" stroke="#e5484d" stroke-width="3.6" stroke-linecap="round"/>' +
      '<circle cx="53.5" cy="46.5" r="9" fill="#fff" stroke="#ece3e6" stroke-width="1.2"/><circle cx="53.5" cy="46.5" r="5.4" fill="#ffb3c7"/><path d="M48 42q2-2 4-2.4" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>';
    case 'camera': return '<path d="M47.5 63Q66 79 86.5 62" fill="none" stroke="#3a3f4b" stroke-width="2" stroke-linecap="round"/>' +
      '<rect x="63" y="72" width="23" height="15" rx="3.2" fill="#2a2d36"/><rect x="65.5" y="69.6" width="6.5" height="3.4" rx="1.2" fill="#2a2d36"/><circle cx="74.5" cy="79.5" r="5.4" fill="#5a6170" stroke="#9aa1ad" stroke-width="1.2"/>' +
      '<circle cx="74.5" cy="79.5" r="2.6" fill="#16181d"/><circle cx="73.4" cy="78.4" r=".9" fill="#fff" opacity=".7"/><circle cx="82.5" cy="75" r="1.2" fill="#ff3b30"/>';
    case 'sparkler': return '<path d="M74 86L91 59" stroke="#8a8f99" stroke-width="1.9" stroke-linecap="round"/><path d="M86 67L91 59" stroke="#4a4f59" stroke-width="2.4" stroke-linecap="round"/>' +
      '<g class="bd-spk"><circle cx="91.5" cy="58" r="3.2" fill="#fff6c2"/><g stroke="#ffd60a" stroke-width="1.3" stroke-linecap="round"><path d="M91.5 52v-4M91.5 64v3M85.5 58h-4M97.5 58h4M87.3 53.8l-2.6-2.6M95.7 53.8l2.6-2.6M87.3 62.2l-2.2 2.2M95.7 62.2l2.4 2.4"/></g>' +
      '<g fill="#fff"><circle cx="99" cy="51" r=".9"/><circle cx="84" cy="50" r=".8"/><circle cx="100" cy="64" r=".8"/></g></g>';
    case 'pinata': return '<g class="bd-pin"><path d="M99.5 57.5Q102 63 98.5 69.5" fill="none" stroke="#8a5a2b" stroke-width="1.1" stroke-linecap="round"/>' +
      '<path d="M98.5 69.5l2.6 6.4 6.9.5-5.3 4.4 1.7 6.7-5.9-3.7-5.9 3.7 1.7-6.7-5.3-4.4 6.9-.5Z" fill="#ff5fa2" stroke="#d63a7f" stroke-width=".9" stroke-linejoin="round"/>' +
      '<path d="M94.4 77.8h8.2M93 80.8h11" stroke="#ffd23f" stroke-width="1.6"/><path d="M94.6 83.8h7.8" stroke="#3fa9f5" stroke-width="1.6"/>' +
      '<g stroke-width="1.1" stroke-linecap="round"><path d="M93 87.5l-1.4 4M104 87.5l1.4 4" stroke="#3fa9f5"/><path d="M98.5 86l0 4.6" stroke="#ffd23f"/></g></g>';
    case 'pogo': return '<g class="bd-pogo"><path d="M57 68V110" stroke="#5a6170" stroke-width="3" stroke-linecap="round"/><path d="M48 69H66" stroke="#3a3f4b" stroke-width="3.4" stroke-linecap="round"/>' +
      '<path d="M48 69h4.5M61.5 69H66" stroke="#ff3b30" stroke-width="4.4" stroke-linecap="round"/><path d="M42 108.5H72" stroke="#3a3f4b" stroke-width="3" stroke-linecap="round"/>' +
      '<g class="bd-spring"><path d="M57 110.5l-3.6 1.4 7.2 1.4-7.2 1.4 7.2 1.4-3.6 1.1" fill="none" stroke="#9aa1ad" stroke-width="1.4" stroke-linejoin="round"/><rect x="54.6" y="116.6" width="4.8" height="2.4" rx="1.1" fill="#2a2d36"/></g></g>';
    case 'calc': return '<g transform="rotate(-8 77 82)"><rect x="69" y="70" width="16" height="22" rx="2.6" fill="#3a3f4b" stroke="#262a33" stroke-width="1"/><rect x="71.2" y="72.4" width="11.6" height="5" rx="1" fill="#b7f0c1"/>' +
      '<g fill="#d7dbe3"><circle cx="73.4" cy="81" r="1.3"/><circle cx="77" cy="81" r="1.3"/><circle cx="80.6" cy="81" r="1.3"/><circle cx="73.4" cy="84.6" r="1.3"/><circle cx="77" cy="84.6" r="1.3"/><circle cx="73.4" cy="88.2" r="1.3"/><circle cx="77" cy="88.2" r="1.3"/></g>' +
      '<rect x="79.4" y="83.4" width="2.4" height="6" rx="1" fill="#ff9500"/></g>';
    case 'monocle': return '<path d="M71 52.3Q66 62 59.5 68" fill="none" stroke="#d4a000" stroke-width="1.3" stroke-dasharray="2.2 1.2"/><circle cx="72" cy="43.5" r="9" fill="rgba(255,255,255,.22)" stroke="#d4a000" stroke-width="2.2"/>' +
      '<path d="M66.5 39.5Q68.5 37 71.5 36.4" stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".8"/>';
    case 'cape': return '<path d="M48 64Q62 71 78 64" fill="none" stroke="#c91f37" stroke-width="3.2" stroke-linecap="round"/><circle cx="78.5" cy="64.5" r="2.6" fill="#ffcc00" stroke="#d4a000" stroke-width=".8"/>';
    case 'chain': return '<path d="M46 63Q66 80 87 62" fill="none" stroke="#d4a000" stroke-width="3.4" stroke-linecap="round"/><path d="M46 63Q66 80 87 62" fill="none" stroke="#ffd23f" stroke-width="2.2" stroke-dasharray="3.4 1.6" stroke-linecap="round"/>' +
      '<circle cx="68" cy="75.5" r="5.2" fill="#ffcf33" stroke="#d4a000" stroke-width="1.2"/><path d="M68 72.3l.9 2 2.2.3-1.6 1.5.4 2.2-1.9-1-1.9 1 .4-2.2-1.6-1.5 2.2-.3Z" fill="#d4a000"/>';
    case 'jet': return '<path d="M42 72Q62 81 85 70" fill="none" stroke="#5a6170" stroke-width="3.4" stroke-linecap="round"/><rect x="60.5" y="73.5" width="7" height="6" rx="1.4" fill="#c7ccd6" stroke="#5a6170" stroke-width="1.2"/>';
    case 'trophy': return '<g class="bd-troph"><g class="bd-tspark" fill="#ffd60a"><path d="M66 60l.8 1.8 1.8.8-1.8.8-.8 1.8-.8-1.8-1.8-.8 1.8-.8Z"/><path d="M88 58l.7 1.5 1.5.7-1.5.7-.7 1.5-.7-1.5-1.5-.7 1.5-.7Z"/><path d="M77 54l.9 2 2 .9-2 .9-.9 2-.9-2-2-.9 2-.9Z" fill="#fff"/></g><g transform="rotate(-6 77 82)"><path d="M70.5 69H83.5V75Q83.5 82 77 82Q70.5 82 70.5 75Z" fill="#ffcf33" stroke="#d4a000" stroke-width="1.2"/>' +
      '<path d="M70.5 71.5Q66 71.5 66.5 75Q67 78 71 78M83.5 71.5Q88 71.5 87.5 75Q87 78 83 78" fill="none" stroke="#d4a000" stroke-width="1.5"/>' +
      '<rect x="75.6" y="81.5" width="2.8" height="5" fill="#d4a000"/><rect x="71.5" y="86" width="11" height="4.2" rx="1" fill="#8a5a2b"/><path d="M73.5 71V77" stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".6"/></g></g>';
    case 'shades': return '<g transform="translate(0 -1.8)"><path d="M63.4 41.5L46 39" stroke="#1d1f2b" stroke-width="2.2" stroke-linecap="round"/><path d="M62.5 38.5H82Q84 38.5 83.5 41L81.5 47.5Q80.5 51 77 51H69Q65.5 51 64.5 47.5L62 41Q61.5 38.5 62.5 38.5Z" fill="#1d1f2b"/>' +
      '<path d="M66.5 41.2l3.6-.1" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".7"/></g>';
  }
  return '';
}
function birdBack(id, c, fill) {   /* things worn on the back sit behind the body */
  switch (id) {
    case 'buff': return birdArm(c, fill, true);
    case 'backpack': return '<rect x="13" y="58" width="27" height="34" rx="8" fill="#1e7ae6"/><rect x="16.5" y="73" width="20" height="14" rx="4.5" fill="#0a5cc2"/><path d="M19 79h15" stroke="#ffcc00" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path d="M19 58Q26 52 33 58" fill="none" stroke="#0a5cc2" stroke-width="2.4" stroke-linecap="round"/>';
    case 'tp': return '<g class="bd-tp"><path d="M9 73H23V103Q19.5 100.6 16 103.2Q12.5 105.8 9 103Z" fill="#fbfbf6" stroke="#d4d4ca" stroke-width="1"/>' +
      '<path d="M9 84.5h14M9 95h14" stroke="#c9c9bf" stroke-width="1" stroke-dasharray="1.6 1.3"/></g>' +
      '<circle cx="23.5" cy="73" r="14.5" fill="#fbfbf6" stroke="#d4d4ca" stroke-width="1.2"/><path d="M23.5 61.5A11.5 11.5 0 0 1 35 73" fill="none" stroke="#e6e6dd" stroke-width="1.2"/>' +
      '<circle cx="23.5" cy="73" r="5.6" fill="#c9a274" stroke="#a37c4f" stroke-width="1"/><circle cx="23.5" cy="73" r="3.2" fill="#7a5a36"/>';
    case 'balloon': return '<g class="bd-bln"><path d="M15 18.5Q10 34 20 46Q28 56 33 70" fill="none" stroke="#9aa1ad" stroke-width="1.1"/><ellipse cx="14" cy="4.5" rx="11.5" ry="13.5" fill="#ff3b30"/>' +
      '<path d="M12 17.6l2 3.2 2-3.2Z" fill="#d42a20"/><ellipse cx="9.6" cy="-1" rx="3" ry="4.6" transform="rotate(-18 9.6 -1)" fill="#fff" opacity=".45"/></g>';
    case 'cape': return '<path d="M52 62Q24 64 6 108Q24 100 38 106Q48 99 56 104Q58 86 62 68Z" fill="#e5484d"/><path d="M47 66Q28 80 18 102M52 70Q42 86 40 102" fill="none" stroke="#c91f37" stroke-width="2" stroke-linecap="round" opacity=".7"/>';
    case 'jet': return '<g><rect x="17" y="58" width="11" height="30" rx="5" fill="#9aa3b2" stroke="#6f7887" stroke-width="1.2"/><rect x="28" y="58" width="11" height="30" rx="5" fill="#b4bcc8" stroke="#6f7887" stroke-width="1.2"/>' +
      '<rect x="17" y="58" width="22" height="6" rx="3" fill="#ff3b30"/><path d="M19 88h7l-1 4h-5ZM30 88h7l-1 4h-5Z" fill="#5a6170"/>' +
      '<g class="bd-flame"><path d="M22.5 92Q19 99 22.5 106Q26 99 22.5 92Z" fill="#ff9500"/><path d="M33.5 92Q30 99 33.5 106Q37 99 33.5 92Z" fill="#ff9500"/><path d="M22.5 93Q21 98 22.5 101.5Q24 98 22.5 93ZM33.5 93Q32 98 33.5 101.5Q35 98 33.5 93Z" fill="#ffd60a"/></g></g>';
  }
  return '';
}
/* a muscly arm. Drawn in its own frame (shoulder at 0,0, upper arm along +x, forearm up from the elbow) so CSS can
   swing the upper arm about the shoulder and the forearm about the elbow: hanging down normally, a double flex when petted.
   The far arm is the same arm mirrored, behind the body, in the darker shade. */
function birdArm(c, fill, far) {
  c = c || BIRD_COLS[0];
  var skin = far ? c.dark : (fill || c.body), edge = far ? 'rgba(0,0,0,.28)' : c.dark;
  var upper = '<path d="M-4.5 -6.5Q2 -8.6 5 -8.6Q12.5 -20.5 20.5 -9Q24.5 -7 26.5 -5L26.5 6Q13 10.5 -4.5 7Z" fill="' + skin + '" stroke="' + edge + '" stroke-width="1.2" stroke-linejoin="round"/>' +
    (far ? '' : '<path d="M8.5 -11Q12.6 -16 17.5 -11" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".55"/><path d="M7 2.6Q13.5 4.8 20 2.6" fill="none" stroke="' + edge + '" stroke-width="1" stroke-linecap="round" opacity=".5"/>');
  var fore = '<path d="M-5 3L-7.4 -10.5Q-7.4 -15 0 -15.4Q7.4 -15 7.4 -10.5L5 3Q0 5.8 -5 3Z" fill="' + skin + '" stroke="' + edge + '" stroke-width="1.2" stroke-linejoin="round"/>' +
    '<circle cx="0" cy="-18" r="7" fill="' + skin + '" stroke="' + edge + '" stroke-width="1.2"/>' +
    (far ? '' : '<path d="M-4 -21h8M-4.6 -18h9.2M-4 -15h8" stroke="' + edge + '" stroke-width=".9" stroke-linecap="round" opacity=".5"/><path d="M-3.2 -8Q0 -6.6 3.2 -8" fill="none" stroke="' + edge + '" stroke-width=".9" stroke-linecap="round" opacity=".45"/>');
  return '<g class="bd-arm' + (far ? ' far' : '') + '" transform="' + (far ? 'translate(48 64) scale(-1 1)' : 'translate(55 83)') + '">' +
    '<g class="bd-up">' + upper + '<g transform="translate(24 0)"><g class="bd-fo">' + fore + '</g></g></g></g>';
}
function birdUnder(id) {   /* things under the feet sit behind them */
  if (id !== 'skate') return '';
  return '<g class="bd-skate"><path d="M27 109.6H87" stroke="#ff7a1a" stroke-width="4.2" stroke-linecap="round"/><path d="M26 111.4Q22.4 111 21.4 106.8M88 111.4Q91.6 111 92.6 106.8" fill="none" stroke="#ff7a1a" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M30 109.4H84" stroke="#ffb067" stroke-width="1.2" stroke-linecap="round" opacity=".8"/><path d="M36 112.6h7M71 112.6h7" stroke="#9aa1ad" stroke-width="1.8" stroke-linecap="round"/>' +
    '<g class="bd-whl"><circle cx="39.5" cy="115.4" r="2.7" fill="#ffe14d" stroke="#3a3f4b" stroke-width="1"/><path d="M39.5 113.2v4.4" stroke="#3a3f4b" stroke-width=".8"/></g>' +
    '<g class="bd-whl"><circle cx="74.5" cy="115.4" r="2.7" fill="#ffe14d" stroke="#3a3f4b" stroke-width="1"/><path d="M74.5 113.2v4.4" stroke="#3a3f4b" stroke-width=".8"/></g></g>';
}
function birdFlowers() {   /* a ring of little flowers and leaves around the top of the head */
  var out = '', n = 7, cols = ['#ff6fa8', '#ffd23f', '#a66bff', '#ff8f5a', '#5ac8fa', '#ff6fa8', '#ffd23f'];
  for (var i = 0; i < n; i++) {
    var a = Math.PI * i / (n - 1), x = 66 - 21.5 * Math.cos(a), y = 28.5 + 4 * Math.sin(a) - 2.2 * Math.sin(a) * Math.sin(a);
    out += '<ellipse cx="' + (x + 3.6).toFixed(1) + '" cy="' + (y + 1.4).toFixed(1) + '" rx="3.4" ry="1.6" transform="rotate(25 ' + (x + 3.6).toFixed(1) + ' ' + (y + 1.4).toFixed(1) + ')" fill="#34c759"/>';
  }
  for (var j = 0; j < n; j++) {
    var b = Math.PI * j / (n - 1), fx = 66 - 21.5 * Math.cos(b), fy = 28.5 + 4 * Math.sin(b) - 2.2 * Math.sin(b) * Math.sin(b), pet = '';
    for (var k = 0; k < 5; k++) { var c = k * 2 * Math.PI / 5; pet += '<circle cx="' + (fx + 2.6 * Math.cos(c)).toFixed(1) + '" cy="' + (fy + 2.6 * Math.sin(c)).toFixed(1) + '" r="2.2"/>'; }
    out += '<g fill="' + cols[j] + '">' + pet + '</g><circle cx="' + fx.toFixed(1) + '" cy="' + fy.toFixed(1) + '" r="1.5" fill="#fff4b8"/>';
  }
  return out;
}
function birdMedal(rib, fill, edge) {
  return '<path d="M70 61L75.5 75.5M82 61L76.5 75.5" stroke="' + rib + '" stroke-width="3.6" stroke-linecap="round"/><circle cx="76" cy="80" r="6.4" fill="' + fill + '" stroke="' + edge + '" stroke-width="1.4"/>' +
    '<path d="M76 76.6l1 2.1 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3Z" fill="' + edge + '"/>';
}
function birdLaurel() {   /* a ring of gold leaves sitting on the crown of the head */
  var out = '', n = 11;
  for (var i = 0; i < n; i++) {
    var deg = 180 * i / (n - 1), a = deg * Math.PI / 180, x = (66 - 21 * Math.cos(a)).toFixed(1), y = (28 + 6.5 * Math.sin(a)).toFixed(1);
    var tan = Math.atan2(6.5 * Math.cos(a), 21 * Math.sin(a)) * 180 / Math.PI, tilt = i % 2 ? 32 : -32;
    out += '<ellipse cx="' + x + '" cy="' + y + '" rx="5" ry="2.3" transform="rotate(' + (tan + tilt).toFixed(0) + ' ' + x + ' ' + y + ')" fill="' + (i % 2 ? '#ffcc00' : '#f2b705') + '" stroke="#c99700" stroke-width=".7"/>';
  }
  return out;
}
var birdUid = 0;
function birdSVG(b, cls) {
  var c = birdFind(BIRD_COLS, b.col), uid = 'bdg' + (++birdUid), fill = c.body, defs = '';
  if (c.grad) { fill = 'url(#' + uid + ')'; defs = '<defs><linearGradient id="' + uid + '" x1="0" y1="0" x2="1" y2="1">' + c.grad.map(function (g, i) { return '<stop offset="' + (i / (c.grad.length - 1)).toFixed(2) + '" stop-color="' + g + '"/>'; }).join('') + '</linearGradient></defs>'; }
  var eyeRing = (c.id === 'night' || c.ring) ? '<circle cx="72" cy="43.5" r="8.3" fill="#fff" opacity=".9"/>' : '';
  return '<svg class="bd ' + (cls || '') + '" viewBox="-4 -18 112 136" aria-hidden="true">' + defs +
    '<ellipse class="bd-sh" cx="58" cy="112" rx="29" ry="4.2" fill="rgba(0,0,0,.13)"/>' +
    '<g class="bd-fx" aria-hidden="true"><g class="bd-boom" stroke="#ff9500" stroke-width="2.2" stroke-linecap="round"><path d="M33 104l-4-7M39 103l1-8M27 107l-8-3M45 106l7-4"/></g>' +
      '<circle class="bd-puff" style="--dx:-7px" cx="27" cy="110" r="4.5" fill="#c9c2b8"/><circle class="bd-puff" style="--dx:6px" cx="44" cy="111" r="4" fill="#d6d0c7"/><circle class="bd-puff" style="--dx:-1px" cx="35" cy="112" r="5" fill="#d0c9bf"/></g>' +
    (b.hat === 'magic' ? '<g class="bd-smoke"><circle cx="46" cy="80" r="14" fill="#e9e4f5"/><circle cx="66" cy="64" r="17" fill="#f3effa"/><circle cx="78" cy="88" r="13" fill="#ddd5ee"/><circle cx="56" cy="96" r="12" fill="#ece7f7"/>' +
      '<path d="M88 40l1.2 2.8 2.8 1.2-2.8 1.2-1.2 2.8-1.2-2.8-2.8-1.2 2.8-1.2Z" fill="#ffd60a"/><path d="M34 52l1 2.2 2.2 1-2.2 1-1 2.2-1-2.2-2.2-1 2.2-1Z" fill="#a66bff"/></g>' : '') +
    (b.hat === 'poophat' ? '<g class="bd-gas"><circle cx="10" cy="76" r="6.5" fill="#b5d36a"/><circle cx="3.5" cy="69" r="4.6" fill="#c9e08a"/><circle cx="4.5" cy="82" r="4.2" fill="#a9c95a"/><circle cx="-1" cy="76" r="3.4" fill="#d3e7a0"/></g>' : '') +
    '<g class="bd-all"><g class="bd-tilt">' + birdUnder(b.acc) +
    '<g class="bd-fl"><path d="M47.5 96V104" stroke="#ff9a1f" stroke-width="2.6" stroke-linecap="round"/><path d="M41 111L47.5 102.5L54 111Q51 109 47.5 111.5Q44 109 41 111Z" fill="#ff9a1f"/></g>' +
    '<g class="bd-fr"><path d="M63.5 96V104" stroke="#f08a10" stroke-width="2.6" stroke-linecap="round"/><path d="M57 111L63.5 102.5L70 111Q67 109 63.5 111.5Q60 109 57 111Z" fill="#f08a10"/></g>' +
    birdBack(b.acc, c, fill) +
    '<path d="M27 78Q12 71 15 59Q24 70 35 71Z" fill="' + c.dark + '"/>' +
    '<ellipse cx="58" cy="82" rx="34" ry="27" fill="' + fill + '"/>' +
    '<ellipse cx="66" cy="89.5" rx="21" ry="15" fill="' + c.belly + '"/>' +
    '<g class="bd-wing"><path d="M59 72C47 67 32 75 30 92C40 97 55 94 62.5 84C64.5 79 63 74 59 72Z" fill="' + c.dark + '"/><path d="M37 88Q46 89 54 82" fill="none" stroke="' + (c.grad ? '#fff' : c.body) + '" stroke-width="1.6" stroke-linecap="round" opacity=".7"/></g>' +
    '<circle cx="66" cy="47" r="23" fill="' + fill + '"/>' +
    '<path d="M62 25.5Q57 14 65.5 11.5Q62.5 18 67 24.5Z" fill="' + c.dark + '"/><path d="M68 25.5Q70 15 78.5 16Q72.5 19.5 71.5 26.5Z" fill="' + c.dark + '"/>' +
    '<ellipse cx="56" cy="34" rx="7.5" ry="4.4" transform="rotate(-25 56 34)" fill="#fff" opacity="' + (c.shine ? '.6' : '.3') + '"/>' +
    (c.shine ? '<path d="M38 74l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5Z" fill="#fff" opacity=".85"/>' : '') +
    '<ellipse cx="77.5" cy="57" rx="4.6" ry="3" fill="#ff6f8e" opacity=".45"/>' +
    eyeRing + '<g class="bd-eye"><circle cx="72" cy="43.5" r="6.7" fill="#1f2233"/><circle cx="74.4" cy="41.2" r="2.4" fill="#fff"/><circle cx="69.6" cy="46.3" r="1" fill="#fff" opacity=".7"/></g>' +
    '<g class="bd-sadf"><path d="M62.6 35.2Q70.5 34.6 78.6 28.4" fill="none" stroke="#1f2233" stroke-width="2" stroke-linecap="round"/><circle cx="69.6" cy="47.6" r="1.9" fill="#fff" opacity=".9"/>' +
      '<path class="bd-tear" d="M68.6 50.4Q65 55.8 68.6 58Q72.2 55.8 68.6 50.4Z" fill="#7cc8ff"/></g>' +
    '<path d="M84 49Q98 46 103 51Q100.5 55.5 85 55Z" fill="#ff9a1f"/>' +
    '<g class="bd-jaw"><path d="M85 55Q98 55.5 101.5 55Q97.5 61 86 59.5Z" fill="#e3700f"/></g>' +
    '<g class="bd-scuff"><path d="M30 93C34 90 41 91 44 95C41 99 34 100 30 97Z" fill="#7a5a3c" opacity=".35"/><path d="M32 94.5l8 1.5M33 97l6 1" stroke="#7a5a3c" stroke-width="1.1" stroke-linecap="round" opacity=".55"/></g>' +
    (c.id === 'poop' ? '<g class="bd-stink" fill="none" stroke="#9bb547" stroke-width="1.7" stroke-linecap="round"><path d="M25 55q-3-4 0-8t0-8"/><path d="M33 49q-3-4 0-8t0-8"/><path d="M40.5 41q-3-4 0-8t0-8"/></g>' : '') +
    birdExtra(b.acc, c, fill) + birdHat(b.hat) +
    '<g class="bd-dizzy"><path d="M52 8l1.2 2.6 2.8.3-2.1 1.9.6 2.8-2.5-1.4-2.5 1.4.6-2.8-2.1-1.9 2.8-.3Z" fill="#ffcc00" stroke="#c99700" stroke-width=".6"/>' +
      '<path d="M80 6l1 2.2 2.4.3-1.8 1.6.5 2.4-2.1-1.2-2.1 1.2.5-2.4-1.8-1.6 2.4-.3Z" fill="#ffcc00" stroke="#c99700" stroke-width=".6"/><circle cx="66" cy="1" r="1.8" fill="#ffcc00"/></g>' +
    '</g></g></svg>';
}

/* ---------- sound and motion ---------- */
function quackSound() {
  Snd.init(); var c = Snd.ctx; if (!c) return;
  var two = Math.random() < 0.35, starts = two ? [0, 0.2] : [0];
  starts.forEach(function (at, k) {
    var t0 = c.currentTime + at + 0.01, d = 0.19, f0 = (k ? 270 : 300) * (0.95 + Math.random() * 0.1);
    var o = c.createOscillator(), am = c.createOscillator(), amg = c.createGain(), g = c.createGain(), out = c.createGain();
    var f1 = c.createBiquadFilter(), f2 = c.createBiquadFilter(), lp = c.createBiquadFilter();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(f0 * 0.9, t0); o.frequency.linearRampToValueAtTime(f0 * 1.08, t0 + 0.035); o.frequency.exponentialRampToValueAtTime(f0 * 0.72, t0 + d);
    f1.type = 'bandpass'; f1.frequency.value = 1150; f1.Q.value = 5;
    f2.type = 'bandpass'; f2.frequency.value = 2500; f2.Q.value = 7;
    lp.type = 'lowpass'; lp.frequency.value = 3600;
    am.type = 'square'; am.frequency.value = 38; amg.gain.value = 0.35;   /* a little rasp */
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.9, t0 + 0.018); g.gain.setValueAtTime(0.9, t0 + 0.08); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
    out.gain.value = 0.42;
    am.connect(amg); amg.connect(g.gain);
    o.connect(f1); o.connect(f2); f1.connect(g); f2.connect(g); g.connect(lp); lp.connect(out); out.connect(c.destination);
    o.start(t0); am.start(t0); o.stop(t0 + d + 0.05); am.stop(t0 + d + 0.05);
  });
  return two;
}
function thudSound(at) {
  Snd.init(); var c = Snd.ctx; if (!c) return;
  var t0 = c.currentTime + at, o = c.createOscillator(), g = c.createGain();
  o.type = 'sine'; o.frequency.setValueAtTime(140, t0); o.frequency.exponentialRampToValueAtTime(48, t0 + 0.16);
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.5, t0 + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.22);
  o.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + 0.25);
}
var BIRD_SAYS = ['Quack!', 'Quack!', 'Quack!', 'Quack quack!', 'Quack! Keep going.', 'Quack! One more question?'];
/* What the duck says about how ready you are, from the course you're in (or your next exam on the main page):
   {c} course code, {p} mastery %, {q} the rest of the way to 100, {d} when the exam is ("in 3 days", "tomorrow", "today"). */
var BIRD_READY = {
  none: ['Ready to start {c} together? I’ll be right here cheering!', 'Every expert started with question one. Let’s do your first {c} question!', 'I saved you a spot by the pond. Want to try some {c}?'],
  panic: ['Every big pond starts with one drop. One {c} question at a time!', 'Starting is the hardest part, and you’re here. I’m proud of you!', '{c} is {d}. That’s plenty of time to grow. Let’s go!',
    'Little steps still get you there. Want to try a few questions?', 'You’ve got this. I believe in you a whole bunch!'],
  low: ['{p}% on {c} and climbing! Every question counts.', 'Look at you go! {p}% already. Keep paddling!', '{c} is {d}. You’re building something great.',
    'Mistakes are just practice in disguise. You’re doing great!', 'Small steps every day add up. I’m cheering for you!'],
  mid: ['{p}% on {c}! You’re making real progress.', 'Look how far you’ve come! Keep that momentum going.', '{p}% ready. Your hard work is really showing!',
    'You’re doing amazing. A few more rounds and you’ll be soaring!', 'Proud of you! Every question makes you stronger.'],
  high: ['{p}% on {c}! You should be so proud of yourself.', 'Wow, {p}%! You’re really getting the hang of this.', '{c} is {d} and you’re ready to shine!',
    'Almost there! A little review and you’ll be unstoppable.', 'Your hard work is paying off. I’m so proud of you!'],
  ready: ['{p}% on {c}! You’re a superstar!', 'You’ve worked so hard. You’re ready for {c}!', 'Look at you, all ready! Remember to rest too.',
    'Certified amazing. You’ve totally got this!', 'You did it! Keep it fresh and get some good sleep.'],
  soonLow: ['{c} is {d}. Focus on your weakest topics, then rest. You can do this!', 'One last push! Try a smart run, then get some sleep.', 'Deep breath. Every question you do now helps. I believe in you!',
    'Remember to drink water and sleep well. A rested brain remembers more!'],
  soonHigh: ['{c} is {d} and you’re {p}% ready. You’ve totally got this!', 'Big day {d}! Eat a good breakfast and trust yourself.', 'You’ve prepared so well. Rest up, superstar!'],
  done: ['{c} is done! I’m so proud of you!', 'You made it through {c}! Time for a little celebration.', 'Whatever happened, you worked hard. I’m proud of you!']
};
function birdReadyLine() {
  var c = CUR || (typeof sortedCourses === 'function' ? sortedCourses() : COURSES).filter(function (x) { var d = daysTo(x); return d != null && d >= 0; })[0];
  if (!c || !c.S) return null;
  var d = daysTo(c), m = mastery(null, c), p = Math.round(m * 100), key;
  var seen = coreQ(c).some(function (q) { return c.S.q[q.id]; });
  if (d != null && d < 0) key = 'done';
  else if (!seen) key = 'none';
  else if (d != null && d <= 1) key = m < 0.5 ? 'soonLow' : 'soonHigh';
  else key = m < 0.15 ? 'panic' : m < 0.4 ? 'low' : m < 0.7 ? 'mid' : m < 0.9 ? 'high' : 'ready';
  var list = BIRD_READY[key];
  return list[Math.floor(Math.random() * list.length)].replace(/\{c\}/g, c.code).replace(/\{p\}/g, p).replace(/\{q\}/g, 100 - p).replace(/\{d\}/g, cdText(d));
}
function birdPoke(wrap, quiet) {
  if (birdSadNow()) { birdSulk(wrap); return; }
  var b = birdCfg(), two = false, oops = !quiet && b.acc !== 'buff' && Math.random() < 0.2;   /* buff ducks never fall over: every pet is a flex */
  if (b.q && !quiet) { two = quackSound(); if (oops) thudSound(0.62); }
  buzz(oops ? [15, 600, 45] : 15);
  wrap.classList.remove('flap', 'oops', 'quack'); void wrap.offsetWidth; wrap.classList.add(oops ? 'oops' : 'flap', 'quack');
  clearTimeout(wrap._t); wrap._t = setTimeout(function () { wrap.classList.remove('flap', 'oops', 'quack'); }, oops ? 1800 : 900);
  if (oops) {   /* the scuff stays a few seconds after it gets up */
    wrap.classList.remove('scuffed'); void wrap.offsetWidth; wrap.classList.add('scuffed');
    clearTimeout(wrap._s); wrap._s = setTimeout(function () { wrap.classList.remove('scuffed'); }, 4300);
  }
  var bub = wrap.querySelector('.bird-bub');
  if (bub) {
    var fxs = oops || typeof fxPoke !== 'function' ? null : fxPoke(wrap, quiet);
    var say = oops ? 'Quack! Ow.' : fxs || (two ? 'Quack quack!' : (Math.random() < 0.75 && birdReadyLine()) || BIRD_SAYS[Math.floor(Math.random() * BIRD_SAYS.length)]);
    bub.textContent = say;
    bub.classList.add('on'); clearTimeout(bub._t); bub._t = setTimeout(function () { bub.classList.remove('on'); }, oops ? 1900 : Math.min(5200, 1300 + 45 * say.length));
  }
}

/* A right answer: the duck hops and flaps. On a phone it hides while you answer, so it pops up
   from the corner for the hop and ducks back down. Silent, so it never talks over the answer sounds. */
function birdCheer() {
  birdFoodAdd();   /* every right answer adds a seed to the duck's pile */
  var w = document.getElementById('bird'); if (!w || w._away || reduced || exam || !(birdCfg().show || songWantsDuck())) return;
  if (birdSadNow()) birdSadTick(w);
  var peek = w.hidden && !document.documentElement.classList.contains('docked');
  if (w.hidden && !peek) return;
  if (peek) { w._peek = true; birdPlace(); w.classList.remove('peek'); void w.offsetWidth; w.classList.add('peek'); }
  w.classList.remove('flap', 'oops'); void w.offsetWidth; w.classList.add('flap');
  clearTimeout(w._t); w._t = setTimeout(function () { w.classList.remove('flap'); }, 900);
  clearTimeout(w._pk);
  if (w._peek) w._pk = setTimeout(function () { w._peek = false; w.classList.remove('peek'); birdPlace(); }, 1250);
}

/* ---------- the bird in the corner ---------- */
function birdBoot() {
  if (document.getElementById('bird')) return;
  var w = h('div', 'bird-dock');
  w.id = 'bird';
  w.innerHTML = '<span class="bird-bub" role="status" aria-live="polite"></span><button type="button" class="bird-btn"></button>';
  document.body.appendChild(w);
  var btn = w.querySelector('.bird-btn');
  btn.addEventListener('click', function () { if (w._dragged || w._away) return; birdPoke(w); });
  birdDragBind(w, btn);
  birdDraw();
  birdSadDraw(w);
  var fresh = [];
  birdCheck().forEach(function (a) { birdItemsFor(a.id).forEach(function (u) { fresh.push({ u: u, why: a.done }); }); });
  if (fresh.length) birdToast(fresh, 1500);
  var place = function () { birdPlace(); };
  new MutationObserver(place).observe(document.body, { childList: true });
  new MutationObserver(place).observe(app, { childList: true });
  new MutationObserver(place).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  window.addEventListener('resize', place);
}
function birdDraw() {
  var w = document.getElementById('bird'); if (!w) return;
  var b = birdCfg();
  var btn = w.querySelector('.bird-btn');
  btn.innerHTML = birdSVG(b, 'flip');
  btn.setAttribute('aria-label', b.name + ' the duck. Click to say hi.');
  birdFoodDraw();
  songNames(b.name);
  var pic = document.getElementById('hb-pic');   /* keep the Summary card in step */
  if (pic) { var sv = pic.querySelector('svg'); if (sv) sv.outerHTML = birdSVG(b); pic.setAttribute('aria-label', 'Say hi to ' + b.name); var nm = document.querySelector('.hb-name'); if (nm) nm.textContent = b.name; }
  birdPlace();
}
/* Stay out of the way: hidden during mock exams, and while answering on a phone or with the formula sheet docked.
   Otherwise bottom right, above the answer bar, and on the left if the study timer sits in the right corner. */
function birdPlace() {
  var w = document.getElementById('bird'); if (!w) return;
  var b = birdCfg(), answering = !!(run && app.querySelector('.qcard')), inExam = !!(exam && document.querySelector('.bar') && !app.querySelector('.sum-top'));
  var hide = !(b.show || songWantsDuck()) || inExam || (answering && !w._peek && (window.innerWidth < 760 || document.documentElement.classList.contains('docked')));
  if (w._away) { if (hide) birdGoHome(w); else birdFurn(w); return; }   /* picked up or walking home: leave it be */
  w.hidden = hide;
  if (hide) return;
  var bar = document.querySelector('.bar'), bottom = (bar ? bar.offsetHeight : 0) + 10;
  var cd = document.querySelector('.candle'), left = false;
  if (cd) { var r = cd.getBoundingClientRect(); left = r.left > window.innerWidth / 2 && r.bottom > window.innerHeight - 200; }
  w.classList.toggle('left', left);
  w.style.bottom = 'calc(' + bottom + 'px + env(safe-area-inset-bottom, 0px))';
}

/* ---------- pick the duck up ----------
   Drag the duck anywhere on the screen. It dangles and kicks while you hold it (swinging the way you move),
   and when you let go it drops, lands on its bum, gets back up and waddles home to its corner.
   A tap without moving still says hi. Its food pile and cookie stay in the corner while it's away. */
var DUCK_G = 2600;   /* gravity, px/s² */
var DUCK_UP = ['Whoa!', 'Wheee!', 'Hey! Put me down!', 'Quack?!', 'Up we go!', 'I can see my house from here!'];
var DUCK_OOF = ['Oof! My bum!', 'Ow! Right on the tail feathers.', 'Oof! I’m okay!', 'Quack! Soft landing… not.', 'Ow ow ow. Walking it off.'];
function birdSay(w, say, ms) {
  var bub = w.querySelector('.bird-bub'); if (!bub) return;
  bub.textContent = say; bub.classList.add('on'); clearTimeout(bub._t); bub._t = setTimeout(function () { bub.classList.remove('on'); }, ms);
}
function birdHome(w) {   /* where the duck stands in its corner, measured with its corner styles */
  var keep = w.style.cssText, bar = document.querySelector('.bar');
  w.style.left = w.style.top = w.style.right = '';
  w.style.bottom = 'calc(' + ((bar ? bar.offsetHeight : 0) + 10) + 'px + env(safe-area-inset-bottom, 0px))';
  var r = w.getBoundingClientRect();
  w.style.cssText = keep;
  return { x: r.left, y: r.top };
}
function birdFurn(w) {   /* hold the pile and the cookie still in the corner while the duck moves */
  var dx = w._away && w._pos ? w._home.x - w._pos.x : 0, dy = w._away && w._pos ? w._home.y - w._pos.y : 0;
  w.querySelectorAll('.bd-food, .sg-cookie').forEach(function (el) { el.style.translate = (dx || dy) ? dx.toFixed(1) + 'px ' + dy.toFixed(1) + 'px' : ''; });
}
function birdAt(w, x, y) {
  w._pos = { x: x, y: y };
  w.style.left = x.toFixed(1) + 'px'; w.style.top = y.toFixed(1) + 'px';
  var r = x < window.innerWidth / 2;   /* keep the speech bubble on screen */
  w.classList.toggle('bub-r', r); w.classList.toggle('bub-l', !r); w.classList.toggle('bub-dn', y < 80);
  birdFurn(w);
  if (w._away && typeof fxTrail === 'function') fxTrail(w, x, y);
}
function birdClear(w) {   /* stop whatever it was doing away from the corner */
  cancelAnimationFrame(w._raf); clearTimeout(w._tm);
  if (w._lay) { w._lay.remove(); w._lay = null; }
  w.classList.remove('held', 'falling', 'bum', 'getup', 'walk', 'walk-l', 'walk-r', 'thrown', 'poofed', 'roll', 'pogo-sq', 'pogo-up', 'beamed', 'floaty');
  if (w._ufo) { w._ufo.remove(); w._ufo = null; }
  w._tl = null;
  var btn = w.querySelector('.bird-btn'); if (btn) btn.style.rotate = '';
}
function birdGoHome(w) {   /* home again: hand the position back to the corner styles */
  birdClear(w);
  w._away = false; w._pos = null;
  w.classList.remove('away', 'bub-r', 'bub-l', 'bub-dn');
  w.style.left = w.style.top = w.style.right = '';
  w.style.removeProperty('--wd');
  birdFurn(w);
  birdPlace();
  void w.offsetWidth;
  w.style.transition = '';
}
function birdGrab(w) {
  birdClear(w);
  w.classList.remove('flap', 'oops', 'quack', 'peek'); clearTimeout(w._t); clearTimeout(w._pk); w._peek = false;
  var r = w.getBoundingClientRect();
  if (!w._away) { w.style.transition = 'none'; w._home = birdHome(w); }
  w._away = true;
  w.classList.add('away', 'held');
  w.style.right = 'auto'; w.style.bottom = 'auto';
  birdAt(w, r.left, r.top);
  if (birdCfg().q) quackSound();
  buzz(10);
  birdSay(w, DUCK_UP[Math.floor(Math.random() * DUCK_UP.length)], 1600);
}
function birdDrop(w, vx, vy) {
  birdClear(w);
  if (reduced || !w._pos) { birdGoHome(w); return; }
  if (Math.sqrt(vx * vx + (vy || 0) * (vy || 0)) > DUCK_FLING) { birdFling(w, vx, vy || 0); return; }
  if (typeof fxDrop === 'function' && fxDrop(w, vx)) return;   /* a special item handles the fall */
  var y0 = w._pos.y, gy = w._home.y, fall = gy - y0;
  if (fall < 14) { birdAt(w, w._pos.x, gy); birdWalk(w); return; }   /* barely off the ground: just walk */
  w.classList.add('falling');
  var t0 = performance.now(), x0 = w._pos.x, v = Math.max(-900, Math.min(900, vx || 0)) * 0.45, maxX = window.innerWidth - w.offsetWidth;
  var step = function (now) {
    var t = (now - t0) / 1000, y = y0 + 0.5 * DUCK_G * t * t, x = Math.max(0, Math.min(maxX, x0 + v * t));
    if (y >= gy) { birdAt(w, x, gy); if (typeof fxLand === 'function' && fxLand(w, fall)) { w.classList.remove('falling'); return; } birdBump(w, fall); return; }
    birdAt(w, x, y); w._raf = requestAnimationFrame(step);
  };
  w._raf = requestAnimationFrame(step);
}
function birdBump(w, fall) {   /* lands on its bum, sits there dazed for a second, gets up */
  w.classList.remove('falling'); void w.offsetWidth; w.classList.add('bum');
  if (birdCfg().q) thudSound(0);
  buzz(fall > 150 ? [35] : [18]);
  birdSay(w, DUCK_OOF[Math.floor(Math.random() * DUCK_OOF.length)], 1900);
  w._tm = setTimeout(function () {
    w.classList.remove('bum'); w.classList.add('getup');
    w._tm = setTimeout(function () { w.classList.remove('getup'); birdWalk(w); }, 400);
  }, 1200);
}
function birdWalk(w) {   /* waddles back along the ground, facing where it's going */
  var x0 = w._pos.x, y = w._home.y, dx = w._home.x - x0, dist = Math.abs(dx);
  if (dist < 3) { birdGoHome(w); return; }
  if (typeof fxWalk === 'function' && fxWalk(w)) return;   /* a special item takes it home */
  var dur = Math.min(3.4, Math.max(0.5, dist / 150)), speed = dist / dur, t0 = performance.now();
  w.style.setProperty('--wd', Math.max(0.17, Math.min(0.34, 0.34 * 150 / speed)).toFixed(3) + 's');
  w.classList.add('walk', dx > 0 ? 'walk-r' : 'walk-l');
  var step = function (now) {
    var k = Math.min(1, (now - t0) / (dur * 1000));
    birdAt(w, x0 + dx * k, y);
    if (k < 1) w._raf = requestAnimationFrame(step); else birdGoHome(w);
  };
  w._raf = requestAnimationFrame(step);
}
function birdDragBind(w, btn) {
  var d = null;
  var swing = function () {   /* it dangles from where you hold it and swings behind the way you move */
    if (!d || !d.on) return;
    d.vx *= 0.86; d.vy *= 0.86;
    var tgt = Math.max(-24, Math.min(24, -d.vx / 55));
    d.rot += (tgt - d.rot) * 0.3;
    btn.style.rotate = d.rot.toFixed(2) + 'deg';
    w._raf = requestAnimationFrame(swing);
  };
  var move = function (ev) {
    if (!d || ev.pointerId !== d.id) return;
    var now = performance.now();
    if (!d.on) {
      if (Math.abs(ev.clientX - d.x0) + Math.abs(ev.clientY - d.y0) < 6) return;
      d.on = true; birdGrab(w);
      d.ox = d.x0 - w._pos.x; d.oy = d.y0 - w._pos.y; d.lx = ev.clientX; d.ly = ev.clientY; d.lt = now; d.vx = 0; d.vy = 0; d.rot = 0;
      w._raf = requestAnimationFrame(swing);
    }
    ev.preventDefault();
    var dt = Math.max(8, now - d.lt);
    d.vx = d.vx * 0.5 + (ev.clientX - d.lx) / dt * 1000 * 0.5; d.vy = d.vy * 0.5 + (ev.clientY - d.ly) / dt * 1000 * 0.5;
    d.lx = ev.clientX; d.ly = ev.clientY; d.lt = now;
    var x = Math.max(0, Math.min(window.innerWidth - w.offsetWidth, ev.clientX - d.ox)), y = Math.max(0, Math.min(w._home.y, ev.clientY - d.oy));
    birdAt(w, x, y);
  };
  var up = function (ev) {
    if (!d || ev.pointerId !== d.id) return;
    var dd = d; d = null; stop();
    if (!dd.on) return;
    w._dragged = true; clearTimeout(w._dg); w._dg = setTimeout(function () { w._dragged = false; }, 400);
    birdDrop(w, dd.vx, dd.vy);
  };
  var cancel = function (ev) { if (d && ev.pointerId === d.id) { var dd = d; d = null; stop(); if (dd.on) birdDrop(w, 0); } };
  var stop = function () { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', cancel); };
  btn.addEventListener('pointerdown', function (ev) {
    if (ev.button > 0 || d || foodBusy || (typeof songBusy !== 'undefined' && songBusy) || w.classList.contains('peek')) return;
    ev.preventDefault();
    d = { id: ev.pointerId, x0: ev.clientX, y0: ev.clientY, on: false };
    try { btn.setPointerCapture(ev.pointerId); } catch (e) { /* not supported */ }
    window.addEventListener('pointermove', move, { passive: false }); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', cancel);
  });
}

/* ---------- throw the duck ----------
   Let go while moving fast and it doesn't drop: it flies, tumbling, until it hits the edge of the screen
   (bouncing along the ground on the way if it has to), bursts into a cloud of feathers that drift down
   to the ground, then the feathers sweep back to its corner and put the duck back together. It's sad
   about it for a while: droopy eyes, a tear, and it turns its back if you tap it. Three right answers
   or a snack cheer it up (or a few minutes). */
var DUCK_FLING = 1600;   /* px/s release speed that counts as a throw */
var DUCK_SAD = ['…why would you do that?', 'That really hurt.', 'I’m back together. Barely.', 'Sniff. I thought we were friends.', 'I’m not talking to you right now.'];
var DUCK_HMPH = ['Hmph.', 'Not talking to you.', 'Sniff.', 'Still sad.'];
var DUCK_OK = ['Okay… I forgive you.', 'Fine. We’re friends again.', 'Feeling better now. No more throwing!'];
function birdFling(w, vx, vy) {
  var btn = w.querySelector('.bird-btn'), maxX = window.innerWidth - w.offsetWidth, gy = w._home.y;
  var x = w._pos.x, y = w._pos.y, last = performance.now(), spin = 0, hops = 0;
  vx = Math.max(-4200, Math.min(4200, vx * 1.15)); vy = Math.max(-4200, Math.min(4200, vy * 1.15));
  w.classList.add('thrown');
  if (typeof songWhoosh === 'function' && birdCfg().q) songWhoosh();
  var step = function (now) {
    var dt = Math.min(0.032, (now - last) / 1000); last = now;
    vy += 900 * dt; x += vx * dt; y += vy * dt; spin += (vx >= 0 ? 1 : -1) * Math.min(1500, 260 + Math.abs(vx) * 0.45) * dt;
    var hit = x <= 0 ? 'l' : x >= maxX ? 'r' : y <= 0 ? 't' : '';
    if (!hit && y >= gy) {   /* the ground: skip along it, or splat if there's no sideways speed left */
      y = gy;
      if (Math.abs(vx) < 350 || hops >= 2) hit = 'b';
      else { vy = -Math.abs(vy) * 0.42; vx *= 0.85; hops++; if (birdCfg().q) thudSound(0); }
    }
    birdAt(w, Math.max(0, Math.min(maxX, x)), Math.max(0, Math.min(gy, y)));
    btn.style.rotate = spin.toFixed(1) + 'deg';
    if (hit) { birdPoof(w, hit); return; }
    w._raf = requestAnimationFrame(step);
  };
  w._raf = requestAnimationFrame(step);
}
function birdFeatherSVG(fill, rib) {
  return '<svg viewBox="0 0 10 24" aria-hidden="true"><path d="M5 .8C9.3 6 9.6 14.5 5.6 22.6 .9 15.2 .8 6.8 5 .8Z" fill="' + fill + '"/>' +
    '<path d="M5.1 2.6V23.4" stroke="' + rib + '" stroke-width=".8" fill="none" stroke-linecap="round" opacity=".6"/></svg>';
}
function birdPoof(w, side) {
  if (typeof fxPhoenix === 'function' && fxPhoenix(w, side)) return;   /* phoenix feathers burn instead */
  var btn = w.querySelector('.bird-btn'), r = btn.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height * 0.58;
  var b = birdCfg(), c = birdFind(BIRD_COLS, b.col), body = c.body || (c.grad && c.grad[0]) || '#ffc93c';
  var cols = (typeof fxPoofCols === 'function' && fxPoofCols(c)) || [body, body, body, c.dark, c.belly], ground = w._home.y + w.offsetHeight * 0.93;
  w.classList.remove('thrown'); w.classList.add('poofed'); btn.style.rotate = '';
  birdSad(w, true);
  if (b.q) { thudSound(0); if (typeof songNoise === 'function') songNoise(0, 0.42, 'lowpass', 2600, 240, 0.45, 0.7); }
  buzz([45, 40, 25]);
  var lay = h('div', 'bd-poof'); w._lay = lay; document.body.appendChild(lay);
  var ring = h('div', 'bd-cloud'); ring.style.left = cx + 'px'; ring.style.top = cy + 'px'; lay.appendChild(ring);
  var base = side === 'r' ? Math.PI : side === 'l' ? 0 : side === 't' ? Math.PI / 2 : -Math.PI / 2, F = [];
  for (var i = 0; i < 28; i++) {
    var el = document.createElement('i'), sz = 0.75 + Math.random() * 0.6, a = base + (Math.random() - 0.5) * 2.7, sp = 200 + Math.random() * 480;
    var bit = typeof fxBit === 'function' && fxBit(i, cols[i % cols.length], c.dark);
    el.className = 'bd-fth' + (bit ? ' ' + bit.cls : ''); el.style.width = ((bit ? bit.w : 10) * sz).toFixed(1) + 'px'; el.style.height = ((bit ? bit.h : 24) * sz).toFixed(1) + 'px';
    el.innerHTML = bit ? bit.svg : birdFeatherSVG(cols[i % cols.length], c.dark);
    lay.appendChild(el);
    var hv = bit && bit.heavy;   /* heavy bits (the gift poops) drop like stones and land upright instead of drifting like feathers */
    F.push({ el: el, x: cx - 5 * sz, y: cy - 12 * sz, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 70, rot: Math.random() * 360, vr: (Math.random() - 0.5) * 1100,
      ph: Math.random() * 6.28, f: 0.9 + Math.random() * 0.9, amp: hv ? 3 : 22 + Math.random() * 30, term: hv ? 360 : 95 + Math.random() * 70,
      gy: ground - (hv ? bit.h * sz * 0.9 : 24 * sz * 0.55) - Math.random() * 7, rest: hv ? (Math.random() - 0.5) * 24 : (Math.random() < 0.5 ? -1 : 1) * (72 + Math.random() * 30), on: false, h: 24 * sz });
  }
  if (typeof fxExtraBits === 'function') fxExtraBits(lay, F, cx, cy, base, ground);
  var t0 = performance.now(), last = t0, settled = 0;
  var step = function (now) {
    var dt = Math.min(0.032, (now - last) / 1000), t = (now - t0) / 1000, left = 0; last = now;
    F.forEach(function (f) {
      if (!f.on) {
        f.vx *= Math.exp(-3.4 * dt); f.vy = f.vy * Math.exp(-2.6 * dt) + 680 * dt;
        if (f.vy > f.term) f.vy += (f.term - f.vy) * Math.min(1, 7 * dt);
        var sw = Math.sin(t * f.f * 6.283 + f.ph), drift = f.vy > 0 ? sw * f.amp : 0;
        f.x = Math.max(2, Math.min(window.innerWidth - 14, f.x + (f.vx + drift) * dt)); f.y += f.vy * dt;
        f.vr *= Math.exp(-2.2 * dt); f.rot += f.vr * dt;
        var show = f.rot + (f.vy > 0 ? sw * 38 : 0);
        if (f.y >= f.gy && f.vy > 0) { f.y = f.gy; f.on = true; f.land = now; f.from = show; }
        else left++;
        f.el.style.transform = 'translate(' + f.x.toFixed(1) + 'px,' + f.y.toFixed(1) + 'px) rotate(' + show.toFixed(1) + 'deg)';
      } else if (now - f.land < 260) {   /* tips over flat as it lands */
        var k = (now - f.land) / 260, from = ((f.from % 360) + 540) % 360 - 180;
        f.el.style.transform = 'translate(' + f.x.toFixed(1) + 'px,' + f.y.toFixed(1) + 'px) rotate(' + (from + (f.rest - from) * k).toFixed(1) + 'deg)';
      }
    });
    if (left && t < 4.6) { w._raf = requestAnimationFrame(step); return; }
    if (!settled) { settled = now; }
    if (now - settled < 650) { w._raf = requestAnimationFrame(step); return; }
    birdGather(w, F);
  };
  w._raf = requestAnimationFrame(step);
}
function birdGather(w, F) {   /* the feathers sweep back to the corner and the duck pops back together */
  var hx = w._home.x + w.offsetWidth / 2 - 5, hy = w._home.y + w.offsetHeight * 0.55 - 12, t0 = performance.now();
  F.forEach(function (f) { f.sx = f.x; f.sy = f.y; f.d = Math.hypot(hx - f.x, hy - f.y); f.r0 = f.rest; });
  var far = Math.max.apply(null, F.map(function (f) { return f.d; })) || 1;
  F.forEach(function (f, i) { f.delay = (1 - f.d / far) * 260 + Math.random() * 120; f.dur = 520 + f.d / far * 420; });
  if (birdCfg().q && typeof songSwish === 'function') songSwish(0);
  var step = function (now) {
    var done = 0;
    F.forEach(function (f) {
      var k = Math.max(0, Math.min(1, (now - t0 - f.delay) / f.dur)), e = k * k * (3 - 2 * k);
      if (k >= 1) { done++; f.el.style.opacity = '0'; return; }
      var x = f.sx + (hx - f.sx) * e, y = f.sy + (hy - f.sy) * e - Math.sin(Math.PI * e) * (40 + f.d * 0.12);
      f.el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) rotate(' + (f.r0 + e * 540).toFixed(1) + 'deg) scale(' + (1 - 0.5 * e).toFixed(2) + ')';
    });
    if (done < F.length) { w._raf = requestAnimationFrame(step); return; }
    birdGoHome(w);
    w.classList.remove('reform'); void w.offsetWidth; w.classList.add('reform');
    clearTimeout(w._rf); w._rf = setTimeout(function () { w.classList.remove('reform'); }, 700);
    if (birdCfg().q) thudSound(0);
    birdSay(w, DUCK_SAD[Math.floor(Math.random() * DUCK_SAD.length)], 2600);
  };
  w._raf = requestAnimationFrame(step);
}
function birdSadNow() { var b = birdCfg(); return !!(b.sadUntil && Date.now() < b.sadUntil); }
function birdSad(w, on) {
  var b = birdCfg();
  if (on) { b.sadUntil = Date.now() + 4 * 60 * 1000; b.sadLeft = 3; } else { b.sadUntil = 0; b.sadLeft = 0; }
  save(); birdSadDraw(w);
}
function birdSadDraw(w) {
  if (!w) return;
  var on = birdSadNow(); w.classList.toggle('sad', on);
  clearTimeout(w._sadT); if (on) w._sadT = setTimeout(function () { birdSadDraw(w); }, birdCfg().sadUntil - Date.now() + 80);
}
function birdSadTick(w) {   /* a right answer while it's sad: three of them and it forgives you */
  var b = birdCfg(); b.sadLeft = (b.sadLeft || 1) - 1;
  if (b.sadLeft <= 0) { birdSad(w, false); birdSay(w, DUCK_OK[Math.floor(Math.random() * DUCK_OK.length)], 2400); }
  else save();
}
function birdCheerUp(w) { if (w && birdSadNow()) { birdSad(w, false); birdSay(w, DUCK_OK[Math.floor(Math.random() * DUCK_OK.length)], 2400); } }
function birdSulk(w) {   /* tapped while sad: it turns its back on you for a moment */
  w.classList.remove('turned'); void w.offsetWidth; w.classList.add('turned');
  clearTimeout(w._tn); w._tn = setTimeout(function () { w.classList.remove('turned'); }, 1600);
  birdSay(w, DUCK_HMPH[Math.floor(Math.random() * DUCK_HMPH.length)], 1500);
}

/* the secret code: it sneezes, keeps its name, and blesses you with 5× XP for the next 24 hours (every time) */
function birdBless(root, input, prev) {
  var b = birdCfg(), again = blessStart();
  b.name = prev || 'Moxie'; input.value = b.name; save(); birdDraw(); input.blur();
  var big = root.querySelector('#bs-big'), bub = big && big.querySelector('.bird-bub'), note = root.querySelector('#bs-lbn');
  [big, document.getElementById('bird')].forEach(function (el) {
    if (!el) return; el.classList.remove('sneeze'); void el.offsetWidth; el.classList.add('sneeze');
    setTimeout(function () { el.classList.remove('sneeze'); }, 1400);
  });
  var say = function (t) { if (!bub) return; bub.textContent = t; bub.classList.add('on'); clearTimeout(bub._t); bub._t = setTimeout(function () { bub.classList.remove('on'); }, 5200); };
  say('Ah… ahh…');
  setTimeout(function () {
    say('ACHOO!');
    if (b.q && typeof songNoise === 'function') songNoise(0, 0.32, 'bandpass', 2400, 700, 0.5, 1.2);
    buzz([30, 40, 70]); Snd.level(); FX.burst(120, 0.5, 0.35);
  }, 700);
  setTimeout(function () { say(again ? 'Bless you again! Back to a full 24 hours.' : 'Bless you too! 5× XP for 24 hours.'); }, 1500);
  if (note) {
    note.textContent = again ? 'Blessed again: 5× XP for a fresh 24 hours.' : 'Blessed: 5× XP on everything for the next 24 hours.';
    note.classList.remove('bad'); note.classList.add('blessed');
  }
}

/* ---------- a little pile of food beside the duck ----------
   Every right answer adds a seed, up to FOOD_MAX (still a small pile). Drag the pile onto the duck to feed it:
   it eats, does a high double backflip and splashes down, and the pile starts again from nothing.
   Kept in G.bird.food. A keyboard press on the pile feeds it too. */
var FOOD_MAX = 14, foodBusy = false;
var FOOD_THX = ['Yum! Thank you!', 'Best snack ever!', 'Nom nom nom! You’re the best!', 'Fuelled up! Let’s keep going!', 'Splash! That was delicious!', 'Thank you! Brain food for both of us!'];
function birdFood() { var b = birdCfg(); if (typeof b.food !== 'number') b.food = 3; return b.food; }
function birdFoodAdd() { var b = birdCfg(), n = birdFood(); if (n >= FOOD_MAX) return; b.food = n + 1; save(); birdFoodDraw(true); }
function birdFoodSVG(n) {
  /* seeds stacked into a little mound: 5 on the bottom row, then 4, 3, 2 */
  var rows = [5, 4, 3, 2], cols = ['#f2c14e', '#e3a33a', '#f7d774', '#d48a2c'], g = '', k = 0, filled = 0;
  for (var r = 0; r < rows.length && filled < n; r++) {
    var cnt = Math.min(rows[r], n - filled), y = 20.5 - r * 3.9;
    for (var i = 0; i < cnt; i++) {
      var x = 20 + (i - (cnt - 1) / 2) * 6.4 + (r % 2 ? .6 : -.4), rot = ((k * 47) % 70) - 35;
      g += '<ellipse class="fd-s" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="3.3" ry="2.4" transform="rotate(' + rot + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')" fill="' + cols[k % cols.length] + '" stroke="#b9792a" stroke-width=".6"/>' +
        '<ellipse cx="' + (x - .9).toFixed(1) + '" cy="' + (y - .8).toFixed(1) + '" rx="1" ry=".55" fill="#fff6d6" opacity=".7"/>';
      k++;
    }
    filled += cnt;
  }
  var wid = Math.min(5, n) * 3.3 + 3, top = 20.5 - (Math.min(rows.length, n > 12 ? 4 : n > 9 ? 3 : n > 5 ? 2 : 1) - 1) * 3.9 - 3;
  return '<svg viewBox="0 0 40 25" aria-hidden="true"><ellipse cx="20" cy="23" rx="' + (wid + 1).toFixed(1) + '" ry="1.7" fill="rgba(0,0,0,.14)"/>' +
    '<rect class="fd-hit" x="' + (20 - wid - 2).toFixed(1) + '" y="' + top.toFixed(1) + '" width="' + (2 * wid + 4).toFixed(1) + '" height="' + (25 - top).toFixed(1) + '" fill="transparent"/>' + g + '</svg>';
}
function birdFoodDraw(grow) {
  var w = document.getElementById('bird'); if (!w) return;
  var n = birdFood(), el = w.querySelector('.bd-food');
  if (!n || foodBusy) { if (el && !foodBusy) el.remove(); return; }
  if (!el) { el = h('button', 'bd-food'); el.type = 'button'; w.appendChild(el); birdFoodBind(el, w); if (w._away) birdFurn(w); }
  el.innerHTML = birdFoodSVG(n);
  el.setAttribute('aria-label', 'Duck food, ' + n + (n === 1 ? ' seed' : ' seeds') + '. Drag it onto ' + birdCfg().name + ' to feed it.');
  if (grow && !reduced) { el.classList.remove('grow'); void el.offsetWidth; el.classList.add('grow'); }
}
function birdFoodBind(el, w) {
  var d = null, btn = w.querySelector('.bird-btn');
  var overDuck = function (x, y) { var r = btn.getBoundingClientRect(); return x > r.left - 14 && x < r.right + 14 && y > r.top - 14 && y < r.bottom + 10; };
  var move = function (ev) {
    if (!d || ev.pointerId !== d.id) return;
    if (!d.on) {
      if (Math.abs(ev.clientX - d.x0) + Math.abs(ev.clientY - d.y0) < 5) return;
      d.on = true; el.classList.add('lift');
      d.g = h('div', 'bd-food-ghost', birdFoodSVG(birdFood())); document.body.appendChild(d.g);
    }
    ev.preventDefault();
    d.x = ev.clientX; d.y = ev.clientY; d.g.style.left = d.x + 'px'; d.g.style.top = d.y + 'px';
    w.classList.toggle('feed-ready', overDuck(d.x, d.y));
  };
  var up = function (ev) {
    if (!d || ev.pointerId !== d.id) return;
    var dd = d; d = null; stop(); w.classList.remove('feed-ready');
    if (!dd.on) return;
    el._dragged = true; setTimeout(function () { el._dragged = false; }, 0);
    if (overDuck(ev.clientX, ev.clientY)) birdFeed(dd.g);
    else { dd.g.remove(); el.classList.remove('lift'); }
  };
  var cancel = function (ev) { if (d && ev.pointerId === d.id) { if (d.g) d.g.remove(); d = null; stop(); el.classList.remove('lift'); w.classList.remove('feed-ready'); } };
  var stop = function () { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', cancel); };
  el.addEventListener('pointerdown', function (ev) {
    if (foodBusy || w._away || (typeof songBusy !== 'undefined' && songBusy) || ev.button > 0) return;
    ev.preventDefault();
    d = { id: ev.pointerId, x0: ev.clientX, y0: ev.clientY, x: ev.clientX, y: ev.clientY, on: false, g: null };
    window.addEventListener('pointermove', move, { passive: false }); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', cancel);
  });
  el.addEventListener('click', function (ev) {
    if (el._dragged) return;
    if (ev.detail === 0) { birdFeed(null); return; }   /* keyboard: feed straight away */
    var bub = w.querySelector('.bird-bub');   /* a tap: the duck says how */
    if (bub) { bub.textContent = 'Drag the food over to me!'; bub.classList.add('on'); clearTimeout(bub._t); bub._t = setTimeout(function () { bub.classList.remove('on'); }, 2600); }
  });
}
function birdFeed(ghost) {
  var w = document.getElementById('bird'), b = birdCfg();
  if (!w || foodBusy || w._away || (typeof songBusy !== 'undefined' && songBusy) || !birdFood()) { if (ghost) ghost.remove(); return; }
  foodBusy = true; b.food = 0; save();
  var pile = w.querySelector('.bd-food'), btn = w.querySelector('.bird-btn'), jaw = w.querySelector('.bd-jaw') || btn, bub = w.querySelector('.bird-bub');
  var thanks = function () {
    if (b.q) quackSound();
    var wasSad = birdSadNow(); if (wasSad) birdSad(w, false);   /* a snack makes up for being thrown */
    if (bub) { var say = wasSad ? DUCK_OK[Math.floor(Math.random() * DUCK_OK.length)] : FOOD_THX[Math.floor(Math.random() * FOOD_THX.length)]; bub.textContent = say; bub.classList.add('on'); clearTimeout(bub._t); bub._t = setTimeout(function () { bub.classList.remove('on'); }, 3600); }
  };
  var done = function () {
    foodBusy = false;
    w.classList.remove('sg-chomp', 'sg-flip', 'sg-land');
    var sp = w.querySelector('.sg-splash'); if (sp) sp.remove();
    birdPlace(); birdFoodDraw();
  };
  if (pile) pile.remove();
  if (reduced) { if (ghost) ghost.remove(); thanks(); setTimeout(done, 400); return; }
  /* 1. the food flies into the beak */
  var jr = jaw.getBoundingClientRect();
  if (!ghost) { var pr = (pile || btn).getBoundingClientRect(); ghost = h('div', 'bd-food-ghost', birdFoodSVG(5)); ghost.style.left = (pr.left + pr.width / 2) + 'px'; ghost.style.top = (pr.top + pr.height / 2) + 'px'; document.body.appendChild(ghost); void ghost.offsetWidth; }
  ghost.classList.add('eat'); ghost.style.left = (jr.left + jr.width / 2) + 'px'; ghost.style.top = (jr.top + jr.height / 2) + 'px';
  /* 2. chomp, with crumbs */
  setTimeout(function () {
    ghost.remove(); w.classList.add('sg-chomp');
    songMunch(); buzz([8, 60, 8, 60, 8]); songCrumbs(jaw);
  }, 330);
  /* 3. a high double backflip, 4. splashdown, then a thank-you */
  setTimeout(function () { w.classList.remove('sg-chomp'); w.classList.add('sg-flip'); songSwish(0.1); buzz(20); }, 1050);
  setTimeout(function () { w.classList.add('sg-land'); songSplash(w); songSploosh(); buzz([30, 30, 50]); }, 1050 + 1360);
  setTimeout(thanks, 1050 + 1650);
  setTimeout(done, 1050 + 1650 + 2600);
}

/* ---------- unlocks ---------- */
function birdAll() {
  return BIRD_COLS.map(function (x) { return { k: 'col', it: x, label: x.name + ' feathers' }; })
    .concat(BIRD_HATS.map(function (x) { return { k: 'hat', it: x, label: x.name }; }))
    .concat(BIRD_EXTRAS.map(function (x) { return { k: 'acc', it: x, label: x.name }; }))
    .filter(function (u) { return u.it.ach || u.it.xp > 0; });
}
/* XP that counts for unlocks: your total, or more if XP was ever taken back (items once unlocked stay unlocked) */
function birdUnlockXP() { return Math.max(totalXP(), birdCfg().keep || 0); }
function birdHas(it) { return it.secret ? !!(birdCfg().gifts || {})[it.secret] : it.ach ? !!(birdCfg().got || {})[it.ach] : it.xp <= birdUnlockXP(); }
function birdNext(t) {
  var xs = birdAll().filter(function (u) { return !u.it.ach && u.it.xp > t; }).sort(function (a, b) { return a.it.xp - b.it.xp; });
  return xs[0] || null;
}
function birdStats() {
  var s = { total: 0, best: 0, bestC: null, done: 0, all: true, ring1: false, ringAll: false, streak: G.streak || 0, mock: !!birdCfg().mock, answered: 0 };
  COURSES.forEach(function (c) {
    Object.keys(c.S.q || {}).forEach(function (id) { if (c.S.q[id].seen > 0) s.answered++; });
    var n = coreQ(c).length, k = solidN(c), f = n ? k / n : 0;
    s.total += k;
    if (f > s.best) { s.best = f; s.bestC = c; }
    if (f >= 1) s.done++; else s.all = false;
  });
  var live = ringCourses();
  Object.keys(G.xd || {}).forEach(function (day) {
    if (COURSES.some(function (c) { return closedOn(day, c.id); })) s.ring1 = true;
    if (live.every(function (c) { return closedOn(day, c.id); })) s.ringAll = true;
  });
  return s;
}
/* award any milestone reached; returns the newly earned ones */
function birdCheck() {
  var b = birdCfg(), got = b.got || (b.got = {}), st = birdStats(), fresh = [];
  BIRD_ACH.forEach(function (a) { if (!got[a.id] && a.test(st)) { got[a.id] = dayKey(); fresh.push(a); } });
  if (fresh.length) save();
  return fresh;
}
function birdFirstAnswer() { var b = birdCfg(); if (!(b.got && b.got.first)) birdAfter(totalXP(), 900); }
function birdItemsFor(achId) { return birdAll().filter(function (u) { return u.it.ach === achId; }); }
/* after XP is earned: one toast for whatever just unlocked, by XP or by milestone */
function birdAfter(before, delay) {
  var after = totalXP(), list = [];
  birdCheck().forEach(function (a) { birdItemsFor(a.id).forEach(function (u) { list.push({ u: u, why: a.done }); }); });
  var keep = birdCfg().keep || 0;   /* items already unlocked before XP was taken back don't announce themselves again */
  birdAll().forEach(function (u) { if (!u.it.ach && u.it.xp > Math.max(before, keep) && u.it.xp <= after) list.push({ u: u, why: u.it.xp.toLocaleString('en-CA') + ' XP earned.' }); });
  if (list.length) birdToast(list, delay);
}
function birdToast(list, delay) {
  setTimeout(function () {
    var b = birdCfg(), u = list[0].u;
    var look = { col: b.col, hat: b.hat, acc: b.acc }; look[u.k] = u.it.id;
    var t = h('div', 'toast bird-toast', '<span class="bt-pic">' + birdSVG(look) + '</span><span><b>New for ' + birdEsc(b.name) + ': ' + u.label + (list.length > 1 ? ' (+' + (list.length - 1) + ' more)' : '') + '</b><small>' + list[0].why + ' Dress up from the Summary page.</small></span>');
    document.body.appendChild(t);
    var w = document.getElementById('bird'); if (w && !w.hidden) birdPoke(w, true);
    setTimeout(function () { t.classList.add('out'); setTimeout(function () { t.remove(); }, 400); }, 3600);
  }, delay || 500);
}

/* ---------- Summary card and the dress-up panel ---------- */
function birdCardHTML() {
  var b = birdCfg(), t = totalXP(), ux = birdUnlockXP(), nx = birdNext(ux), prev = 0;
  birdAll().forEach(function (u) { if (!u.it.ach && u.it.xp <= ux) prev = u.it.xp; });
  var gotN = Object.keys(b.got || {}).length;
  var pct = nx ? Math.max(0, Math.round(100 * (t - prev) / (nx.it.xp - prev))) : 100;
  return '<section class="hl-card hl-bird" aria-label="Your duck">' +
    '<button type="button" class="hb-pic" id="hb-pic" aria-label="Say hi to ' + birdEsc(b.name) + '"><span class="bird-bub" role="status" aria-live="polite"></span>' + birdSVG(b) + '</button>' +
    '<div class="hb-main"><span class="hl-tag bdt">' + duckIcon() + 'Your duck</span><div class="hb-name">' + birdEsc(b.name) + '</div>' +
    '<p class="hl-s">' + t.toLocaleString('en-CA') + ' XP earned in total. ' + (nx ? 'Next: ' + birdNoun(nx.k) + ' at ' + nx.it.xp.toLocaleString('en-CA') + ' XP.' : 'Every XP item is unlocked.') + ' ' + gotN + ' of ' + BIRD_ACH.length + ' milestones reached.</p>' +
    '<span class="mbar hb-bar" aria-hidden="true"><i style="width:' + pct + '%"></i></span>' +
    '<button class="hl-link" type="button" id="hb-dress">Dress up</button></div></section>';
}
function birdCardBind() {
  var pic = document.getElementById('hb-pic'), dr = document.getElementById('hb-dress');
  if (pic) pic.addEventListener('click', function () { birdPoke(pic); });
  if (dr) dr.addEventListener('click', function () { Snd.tap(); showBirdShop(); });
}
function duckIcon() { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9.5 4a4.5 4.5 0 0 1 4.4 5.5l3.6-.6c.5-.1.8.4.5.8l-1.3 1.6c1.6 1 2.5 2.8 2.3 4.7C18.7 19.2 16 21 13 21H9c-3.3 0-6-2.2-6-5 0-1.6.9-3 2.3-3.9A4.5 4.5 0 0 1 9.5 4zm0 2.6a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8z"/></svg>'; }
function lockIcon() { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 10V8a5 5 0 0 1 10 0v2h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2 0h6V8a3 3 0 0 0-6 0z"/></svg>'; }
/* ---------- mystery items ----------
   In each row you see what you've unlocked plus the next item, greyed out with a scrambled name and the XP it needs.
   Everything after that stays hidden until the one before it unlocks. Milestone items show greyed and scrambled too. */
var BIRD_GLYPHS = 'ÆØÐÞŁŊŦƧƩƱɅʘΞΨϞЖЯЩѢ§¤#%@?Ωβ∆◊ẌȜ';
function birdScramble(name) { return String(name).replace(/\S/g, function () { return BIRD_GLYPHS.charAt(Math.floor(Math.random() * BIRD_GLYPHS.length)); }); }
function birdNoun(k) { return k === 'col' ? 'new feathers' : k === 'hat' ? 'a mystery hat' : 'a mystery extra'; }
function birdVisible(list) {   /* unlocked XP items, the next locked one, then milestone items; and how many stay hidden */
  var xs = list.filter(function (it) { return !it.ach && !it.secret; }).sort(function (a, b) { return a.xp - b.xp; }), out = [], hidden = 0, peek = false;
  xs.forEach(function (it) { if (birdHas(it)) out.push(it); else if (!peek) { peek = true; out.push(it); } else hidden++; });
  /* gifts only ever show for the one person who got them: never as a mystery, never counted */
  return { list: out.concat(list.filter(function (it) { return it.ach; }), list.filter(function (it) { return it.secret && birdHas(it); })), hidden: hidden };
}
function birdSeen() {   /* items you've already looked at in Dress up; the first time, everything you already have counts as seen */
  var b = birdCfg();
  if (!b.seen) { b.seen = {}; birdAll().forEach(function (u) { if (birdHas(u.it)) b.seen[u.k + ':' + u.it.id] = 1; }); save(); }
  return b.seen;
}
function birdFxLine(b) {   /* what the special items you're wearing do */
  var fx = [birdFind(BIRD_COLS, b.col), birdFind(BIRD_HATS, b.hat), birdFind(BIRD_EXTRAS, b.acc)].filter(function (it) { return it.fx; });
  return fx.map(function (it) { return '<span><b>✦ ' + birdEsc(it.name) + '</b> ' + birdEsc(it.fx) + '.</span>'; }).join('');
}
function showBirdShop() {
  birdCheck();
  var b = birdCfg(), t = totalXP(), st = birdStats(), got = b.got || {}, seen = birdSeen(), fresh = [];
  var opt = function (k, it) {
    var on = b[k] === it.id, lock = !birdHas(it), look = { col: b.col, hat: b.hat, acc: b.acc }, ach = it.ach && birdFind(BIRD_ACH, it.ach), key = k + ':' + it.id, isNew = !lock && it.xp !== 0 && !seen[key];
    look[k] = it.id;
    if (isNew) { fresh.push(key); }
    var pic = k === 'col' ? (it.grad ? '<span class="sw" style="background:linear-gradient(135deg,' + it.grad.join(',') + ')"></span>' : '<span class="sw" style="--a:' + it.body + ';--b:' + it.dark + '"></span>') : birdSVG(look, 'mini');
    var nm = lock ? '<span class="bs-n scr" aria-hidden="true" data-n="' + birdEsc(it.name) + '">' + birdEsc(birdScramble(it.name)) + '</span>'
      : '<span class="bs-n' + (isNew ? ' dec' : '') + '" data-n="' + birdEsc(it.name) + '">' + birdEsc(it.name) + '</span>';
    return '<button type="button" class="bs-opt' + (on ? ' on' : '') + (lock ? ' locked mystery' : '') + (isNew ? ' fresh' : '') + (it.fx && !lock ? ' fx' : '') + '" data-k="' + k + '" data-id="' + it.id + '" aria-pressed="' + on + '"' +
      (lock ? ' aria-disabled="true" aria-label="Mystery item, unlocks ' + (ach ? 'with a milestone: ' + birdEsc(ach.label) : 'at ' + it.xp.toLocaleString('en-CA') + ' XP') + '"' : '') + (it.fx && !lock ? ' title="' + birdEsc(it.fx) + '"' : '') + '>' +
      (isNew ? '<span class="bs-new">New</span>' : '') + (it.fx && !lock ? '<span class="bs-fxb" aria-hidden="true">✦</span>' : '') +
      pic + nm + (it.secret ? '<span class="bs-x gift">🎁 Christmas gift</span>' : '') + (lock ? (ach ? '<span class="bs-x ach">' + lockIcon() + ach.label + '</span>' : '<span class="bs-x">' + lockIcon() + it.xp.toLocaleString('en-CA') + ' XP</span>') : (ach ? '<span class="bs-x won">Milestone</span>' : '')) + '</button>';
  };
  var grid = function (k, list) {
    var v = birdVisible(list);
    return '<div class="bs-grid' + (k === 'col' ? ' cols' : '') + '">' + v.list.map(function (it) { return opt(k, it); }).join('') + '</div>' +
      (v.hidden ? '<p class="bs-more">' + lockIcon() + v.hidden + ' more ' + (k === 'col' ? 'colour' + (v.hidden === 1 ? '' : 's') : k === 'hat' ? 'hat' + (v.hidden === 1 ? '' : 's') : 'extra' + (v.hidden === 1 ? '' : 's')) + ' to discover. Each one shows up once you unlock the one before it.</p>' : '');
  };
  var m = overlay(
    '<div class="mhead"><div><h3>Dress up ' + birdEsc(b.name) + '</h3><p class="sheet-note">' + t.toLocaleString('en-CA') + ' XP earned in total, across every course. Things unlock as your XP grows and as you reach milestones. Nothing is spent.</p></div><button class="btn ghost" type="button" id="bs-x">Done</button></div>' +
    '<div class="bs-top"><button type="button" class="bs-big" id="bs-big" aria-label="Say hi"><span class="bird-bub" role="status" aria-live="polite"></span><span id="bs-pv">' + birdSVG(b) + '</span></button>' +
      '<div class="bs-side"><label class="bs-lab" for="bs-name">Name</label><input id="bs-name" class="bs-in" type="text" maxlength="16" autocomplete="off" spellcheck="false" aria-describedby="bs-lbn"><p class="bs-lbn" id="bs-lbn"></p>' +
      '<div class="hl-li"><span>Quack sound</span><button class="tgl sw" type="button" id="bs-q" aria-pressed="' + b.q + '" aria-label="Quack sound"><i></i></button></div>' +
      '<div class="hl-li"><span>Show in the corner</span><button class="tgl sw" type="button" id="bs-show" aria-pressed="' + b.show + '" aria-label="Show the duck in the corner"><i></i></button></div></div></div>' +
    '<p class="bs-fx" id="bs-fx">' + birdFxLine(b) + '</p>' +
    '<h4 class="bs-h">Feathers</h4>' + grid('col', BIRD_COLS) + '<h4 class="bs-h">Hat</h4>' + grid('hat', BIRD_HATS) + '<h4 class="bs-h">Extra</h4>' + grid('acc', BIRD_EXTRAS) +
    '<h4 class="bs-h">Milestones <span class="bs-cnt">' + Object.keys(got).length + ' of ' + BIRD_ACH.length + '</span></h4><p class="sheet-note">A question is mastered when it shows green. Fully mastering a course means every question in it is green.</p>' +
    '<div class="bs-ms">' + BIRD_ACH.map(function (a) {
      var ok = !!got[a.id], names = birdItemsFor(a.id).map(function (u) { return ok ? u.label : birdNoun(u.k); }).join(' and ');
      return '<div class="bs-m' + (ok ? ' ok' : '') + '"><span class="bs-mi" aria-hidden="true">' + (ok ? '<svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : '') + '</span>' +
        '<span class="bs-mt"><b>' + a.label + '</b><small>' + (ok ? 'Done. Unlocked ' : (a.prog ? a.prog(st) + '. ' : '') + 'Unlocks ') + names + '.</small></span></div>';
    }).join('') + '</div>', 'wide bird-shop');
  var root = m.m, name = root.querySelector('#bs-name');
  name.value = b.name;
  var redraw = function () {
    root.querySelector('#bs-pv').innerHTML = birdSVG(b);
    root.querySelectorAll('.bs-opt').forEach(function (el) {
      var k = el.getAttribute('data-k'), id = el.getAttribute('data-id'), on = b[k] === id;
      el.classList.toggle('on', on); el.setAttribute('aria-pressed', on);
      if (k !== 'col') { var look = { col: b.col, hat: b.hat, acc: b.acc }; look[k] = id; var sv = el.querySelector('svg'); if (sv) sv.outerHTML = birdSVG(look, 'mini'); }
    });
    root.querySelector('#bs-fx').innerHTML = birdFxLine(b);
    save(); birdDraw(); if (typeof lbSoon === 'function') lbSoon();
  };
  root.querySelectorAll('.bs-opt').forEach(function (el) {
    el.addEventListener('click', function () {
      if (el.classList.contains('locked')) { Snd.half(); el.classList.remove('nope'); void el.offsetWidth; el.classList.add('nope'); return; }
      Snd.tap(); b[el.getAttribute('data-k')] = el.getAttribute('data-id'); redraw();
      birdPoke(root.querySelector('#bs-big'), true);
    });
  });
  var lbn = root.querySelector('#bs-lbn'), lbNote = function () {   /* the name is also your leaderboard name */
    if (typeof lbClean !== 'function') return;
    var ok = lbClean(b.name), dflt = lbIsDefault(b.name);
    lbn.classList.toggle('bad', !ok); lbn.classList.remove('blessed');
    if (dflt) {   /* everyone starts as Moxie, so on the board you get a cute name of your own until you type one */
      lbn.innerHTML = 'Every duck starts as Moxie, so on the leaderboard you\'re <b>' + esc(lbMyCute()) + '</b>. <button class="hl-link" type="button" id="bs-cute">Another name</button>';
      lbn.querySelector('#bs-cute').addEventListener('click', function () { lbMyCute(true); lbNote(); if (typeof lbSoon === 'function') lbSoon(); });
    } else lbn.textContent = ok ? 'This is your name on the leaderboard.' : 'That name can\'t go on the leaderboard, so it will show as a number.';
  };
  lbNote();
  var before = b.name;   /* the name as it was before this round of typing, for the secret code */
  name.addEventListener('focus', function () { before = b.name; });
  name.addEventListener('input', function () {
    if (typeof blessCode === 'function' && blessCode(name.value)) { birdBless(root, name, before); return; }
    var v = name.value.replace(/\s+/g, ' ').trim(); b.name = v || 'Moxie'; b.named = true; save(); birdDraw(); lbNote(); if (typeof lbSoon === 'function') lbSoon(); });
  root.querySelector('#bs-big').addEventListener('click', function (e) { birdPoke(e.currentTarget); });
  [['#bs-q', 'q'], ['#bs-show', 'show']].forEach(function (p) {
    var el = root.querySelector(p[0]);
    el.addEventListener('click', function () { b[p[1]] = !b[p[1]]; el.setAttribute('aria-pressed', b[p[1]]); Snd.tap(); save(); birdDraw(); });
  });
  root.querySelector('#bs-x').addEventListener('click', m.close);
  /* locked names keep scrambling; names that just unlocked decode themselves once */
  if (!reduced) {
    var scr = [].slice.call(root.querySelectorAll('.bs-n.scr')), dec = [].slice.call(root.querySelectorAll('.bs-n.dec')), t0 = performance.now();
    var tick = setInterval(function () {
      if (!document.body.contains(root)) { clearInterval(tick); return; }
      scr.forEach(function (el) { el.textContent = birdScramble(el.getAttribute('data-n')); });
      var k = Math.min(1, (performance.now() - t0 - 350) / 900);
      dec.forEach(function (el) { var n = el.getAttribute('data-n'), c = Math.max(0, Math.floor(k * n.length)); el.textContent = n.slice(0, c) + birdScramble(n.slice(c)); });
      if (k >= 1 && dec.length) { dec.forEach(function (el) { el.textContent = el.getAttribute('data-n'); el.classList.remove('dec'); }); dec = []; }
    }, 90);
  }
  if (fresh.length) { fresh.forEach(function (key) { seen[key] = 1; }); save(); }
}
