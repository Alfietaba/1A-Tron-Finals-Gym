/* ============================================================
   Leaderboard: every duck in the gym on one board.
   Your duck is your name and picture: the name you gave it in Dress up and the look you put on it.
   Rankings: total XP, XP in each course and questions mastered, sortable by any of them.
   Progress: everyone's total XP day by day, your line bold in your duck's colour, everyone else faint.
   Everyone is on it unless they switch "Show my duck on the leaderboard" off in Settings.
   The rows will live in a shared table; until that is connected, sample ducks fill the board.
   ============================================================ */
var LB = { rows: null, tab: 'rank', sort: 'total', range: 'term', course: 'all', sample: true,
  url: 'https://sllvrtmfmbjehdxvdwdh.supabase.co', key: 'sb_publishable_IdWLkrsF3FmiH7Pe7xS66g_lGqBj2nd',   /* the public key: anyone may read the board, and each device may only write its own duck */
  at: 0, busy: null, err: '' };
var LB_TERM0 = '2026-09-08';
function lbOn() { return !G.lbOff; }
function lbRng(seed) { return function () { seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function lbDays(from, to) {
  var out = [], d = new Date(from + 'T12:00:00'), end = new Date(to + 'T12:00:00');
  while (d <= end) { out.push(dayKey(d)); d.setDate(d.getDate() + 1); }
  return out;
}
function lbFmt(n) { return Math.round(n || 0).toLocaleString('en-CA'); }

/* names people type go through a filter before they show: leetspeak folded, then whole words and longer stems checked */
var LB_BAD_W = ['nff', 'phz', 'gvg', 'gvgf', 'snt', 'sntf', 'wvm', 'ubr', 'ubrf', 'fcvp', 'pbba', 'qlxr', 'gjng', 'encr', 'avt', 'xlf', 'xzf', 'xxx', 'frk', 'nany', 'ubzb', 'qvpx', 'pbpx', 'qvpxf', 'pbpxf', 'cbeab', 'anmv', 'fyhg'];
var LB_BAD_S = ['shpx', 'fuvg', 'ovgpu', 'phag', 'chffl', 'juber', 'onfgneq', 'nffubyr', 'snttbg', 'avtt', 'ergneq', 'uvgyre', 'cbea', 'cravf', 'intvan', 'gvggl', 'obbo', 'qvyqb', 'jnax', 'puvax', 'xvxr', 'genaal', 'zbyrfg', 'crqb', 'ahqr', 'fpebghz', 'ohggubyr', 'encvfg', 'oybjwbo', 'unaqwbo', 'wvmm', 'qvpxurnq', 'pbpxfhpx', 'zbgures', 'ubeal', 'betnfz', 'frzra', 'grfgvpyr', 'pyvg', 'arteb', 'ornare', 'jrgonpx', 'tbbx', 'enturnq', 'gbjryurnq', 'fyhggl', 'fyhgf', 'anmvf'];
function lbRot(s) { return s.replace(/[a-z]/g, function (c) { return String.fromCharCode((c.charCodeAt(0) - 84) % 26 + 97); }); }
function lbFold(s) { return String(s).toLowerCase().replace(/[0@4]/g, function (c) { return c === '0' ? 'o' : 'a'; }).replace(/[1!|]/g, 'i').replace(/3/g, 'e').replace(/[5$]/g, 's').replace(/7/g, 't').replace(/8/g, 'b'); }
function lbClean(name) {
  var f = lbFold(name), squash = f.replace(/[^a-z]/g, ''), words = f.split(/[^a-z]+/);
  var bad = LB_BAD_S.some(function (w) { return squash.indexOf(lbRot(w)) >= 0; }) || LB_BAD_W.some(function (w) { return words.indexOf(lbRot(w)) >= 0; });
  return !bad;
}
/* a duck still called Moxie (everyone's default) gets a cute name of its own on the board.
   Other people's are picked from their row's id, so everyone sees the same one; yours is kept in this browser and goes up with your row */
var LB_CUTE = (function () {
  var titles = ['Sir', 'Lady', 'Captain', 'Duchess', 'Baron', 'Admiral', 'Duke', 'Queen', 'King', 'Little', 'Lil', 'Big', 'Tiny', 'Dr.', 'Mx.', 'Major', 'Chef', 'Agent', 'Professor', 'Princess', 'Prince'];
  var names = ['Waddles', 'Puddles', 'Quackers', 'Nugget', 'Biscuit', 'Noodle', 'Pickles', 'Dumpling', 'Muffin', 'Pebble', 'Sprout', 'Mochi', 'Waffles', 'Bubbles', 'Peaches', 'Pretzel',
    'Crumpet', 'Bean', 'Doodle', 'Pudding', 'Maple', 'Clover', 'Honey', 'Button', 'Cocoa', 'Toffee', 'Sunny', 'Juniper', 'Paddles', 'Flapjack', 'Bagel', 'Crouton', 'Sprinkles',
    'Gumdrop', 'Custard', 'Wobble', 'Drizzle', 'Breadcrumb', 'Tofu', 'Nacho', 'Pancake', 'Cupcake', 'Jellybean', 'Tater Tot', 'Bonbon', 'Kiwi', 'Pippin', 'Fluff', 'Quacky', 'Plum',
    'Nutmeg', 'Ginger', 'Pumpkin', 'Bramble', 'Marshmallow', 'Butterscotch', 'Snickerdoodle', 'Wiggles', 'Mango', 'Cinnamon', 'Dewdrop', 'Pistachio', 'Truffle', 'Scone', 'Churro'];
  var adjs = ['Fluffy', 'Sleepy', 'Soggy', 'Bouncy', 'Tiny', 'Wobbly', 'Giggly', 'Cozy', 'Breezy', 'Sparkly', 'Snuggly', 'Zippy', 'Jolly', 'Dizzy', 'Fuzzy', 'Peppy', 'Sunny', 'Misty',
    'Crispy', 'Toasty', 'Squishy', 'Puffy', 'Plucky', 'Waddly', 'Splashy', 'Speedy', 'Brave', 'Sneaky', 'Lucky', 'Mighty', 'Grumpy', 'Cheeky', 'Dapper', 'Chunky', 'Wiggly', 'Humble'];
  var nouns = ['Bean', 'Puddle', 'Waffle', 'Muffin', 'Nugget', 'Noodle', 'Biscuit', 'Pebble', 'Paddle', 'Feather', 'Dumpling', 'Pancake', 'Crumpet', 'Bagel', 'Beak', 'Quack', 'Sprout',
    'Mochi', 'Pretzel', 'Toast', 'Tadpole', 'Lily Pad', 'Raindrop', 'Cloud', 'Bun', 'Duckling', 'Peanut', 'Button', 'Cupcake', 'Sock', 'Pickle', 'Gumdrop', 'Crouton', 'Scone', 'Puffin'];
  var mc = ['Quack', 'Waddle', 'Paddle', 'Feather', 'Puddle', 'Splash', 'Flap', 'Fluff', 'Wing', 'Bread', 'Pond', 'Ripple', 'Webfoot', 'Beakley'];
  var out = [], seen = {};
  function add(s) { if (s.length <= 16 && !seen[s] && lbClean(s)) { seen[s] = 1; out.push(s); } }
  titles.forEach(function (t) { names.forEach(function (n) { add(t + ' ' + n); }); });
  adjs.forEach(function (a) { nouns.forEach(function (n) { if (a.slice(0, 4) !== n.slice(0, 4)) add(a + ' ' + n); }); });
  names.forEach(function (n) { mc.forEach(function (s) { if (n.indexOf(s) < 0) add(n + ' Mc' + s); }); });
  return out;
})();
function lbHash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h; }
function lbCute(seed, taken) {   /* the same seed always gives the same name; with taken, steps past names already on the board */
  var nm = '';
  for (var k = 0; k < 40; k++) { nm = LB_CUTE[lbHash(seed + (k ? '#' + k : '')) % LB_CUTE.length]; if (!taken || !taken[nm.toLowerCase()]) break; }
  return nm;
}
function lbIsDefault(name) { var s = String(name || '').trim().toLowerCase(); return !s || s === 'moxie'; }
function lbMyCute(reroll) {   /* your generated name: from your board id (so it matches what others already saw), or a new one when you ask */
  if (!G.cuteName || reroll) {
    var ses = lbLS(LB_SES), taken = {};
    (LB.rows || []).forEach(function (r) { if (!r.me) taken[lbName(r).toLowerCase()] = 1; });
    if (reroll && G.cuteName) taken[G.cuteName.toLowerCase()] = 1;
    G.cuteName = lbCute(reroll || !(ses && ses.id) ? String(Math.random()) : ses.id, taken); save();
  }
  return G.cuteName;
}
function lbName(r) {
  if (lbIsDefault(r.name)) return r.me ? lbMyCute() : lbCute(r.id);
  return lbClean(r.name) ? r.name : 'Duck ' + String(r.id).slice(-4).toUpperCase();
}

/* your own row, from what this browser has saved */
function lbMine() {
  var b = birdCfg(), xp = { total: 0 }, m = 0, keys = lbDays(LB_TERM0, dayKey()), xd = G.xd || {}, run = {}, days = {};
  COURSES.forEach(function (c) { xp[c.id] = c.S.xp || 0; xp.total += xp[c.id]; m += solidN(c); run[c.id] = xp[c.id]; });
  var first = Object.keys(xd).sort()[0] || dayKey();   /* the graph starts where this browser's day-by-day history starts */
  for (var i = keys.length - 1; i >= 0 && keys[i] >= first; i--) {   /* walk back from today, taking off each day's XP */
    var day = { t: 0 }; COURSES.forEach(function (c) { day[c.id] = Math.max(0, run[c.id]); day.t += day[c.id]; }); days[keys[i]] = day;
    var d = xd[keys[i]]; if (d) COURSES.forEach(function (c) { run[c.id] -= d[c.id] || 0; });
  }
  return { id: 'me', me: true, name: b.name, look: { col: b.col, hat: b.hat, acc: b.acc }, xp: xp, mastered: m, days: days };
}
/* sample ducks for the mockup: looks only from what their XP would have unlocked */
var LB_SAMPLE = ['Quackers', 'Sir Waddles', 'duckzilla', 'Professor Quack', 'Bread Bandit', 'Puddles', 'Waffles', 'Captain Quack', 'Nugget', 'Quackintosh', 'Webby', 'Breadcrumb',
  'Mx. Paddles', 'Noodle', 'Tofu', 'Pickles', 'Biscuit', 'Beakon', 'Splash', 'Drizzle', 'Mallard', 'Ducktape', 'Pond Life'];
function lbSample() {
  var R = lbRng(1204), keys = lbDays(LB_TERM0, dayKey()), core = COURSES.reduce(function (s, c) { return s + coreQ(c).length; }, 0);
  var pick = function (list, t) { var ok = list.filter(function (x) { return !x.ach && (x.xp || 0) <= t; }); return ok[Math.floor(R() * ok.length)].id; };
  return LB_SAMPLE.map(function (name, i) {
    var target = 300 + Math.pow(R(), 1.6) * 9500, w = COURSES.map(function () { return 0.25 + R(); }), ws = w.reduce(function (a, b) { return a + b; }, 0), xp = { total: 0 };
    COURSES.forEach(function (c, j) { xp[c.id] = Math.round(target * w[j] / ws); xp.total += xp[c.id]; });
    var act = keys.map(function (k) {
      var d = new Date(k + 'T12:00:00'), mo = d.getMonth(), da = d.getDate(), busy = (mo === 9 && da >= 8 && da <= 24) || (mo === 10 && da >= 24) || mo === 11;
      return R() < (busy ? 0.8 : 0.25 + R() * 0.3) ? (busy ? 2 : 1) * (0.2 + R()) : 0;
    });
    var as = act.reduce(function (a, b) { return a + b; }, 0) || 1, run = 0, days = {};
    keys.forEach(function (k, j) { run += act[j] / as; var day = { t: 0 }; COURSES.forEach(function (c) { day[c.id] = Math.round(run * xp[c.id]); day.t += day[c.id]; }); days[k] = day; });
    var hat = R() < 0.35 ? 'none' : pick(BIRD_HATS, xp.total), acc = R() < 0.5 ? 'none' : pick(BIRD_EXTRAS, xp.total);
    return { id: 's' + (1000 + i * 37), name: name, look: { col: pick(BIRD_COLS, xp.total), hat: hat, acc: acc }, xp: xp, mastered: Math.min(core, Math.round(xp.total / (20 + R() * 16))), days: days };
  });
}
function lbRows() {   /* the board as last fetched (sample ducks until the shared table is connected), with your row fresh from this browser */
  if (!LB.url) { if (!LB.rows) LB.rows = lbSample(); LB.sample = true; }
  else { LB.sample = false; if (!LB.rows) { var c = lbLS(LB_CACHE); LB.rows = (c && c.rows) || []; LB.at = (c && c.at) || 0; } }
  var rows = (LB.rows || []).filter(function (r) { return !r.me; }), mine = lbMine();
  if (lbOn()) { var srv = (LB.rows || []).filter(function (r) { return r.me; })[0]; if (srv) mine.days = lbMergeDays(srv.days, mine.days); rows.push(mine); }
  return rows;
}

/* ---------- the shared table (Supabase, no library: plain fetch) ----------
   Each device signs in anonymously once, so the table's rules can let it write only its own row.
   Days are stored sparsely as { "2026-12-04": [total, xp in each LB_CI course] }, only on days the numbers moved. */
var LB_CI = ['math115', 'mte121', 'che102', 'math116', 'mte100'];
var LB_SES = 'finals-gym-lb-session', LB_CACHE = 'finals-gym-lb-cache';
function lbLS(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
function lbCacheGet() { var c = lbLS(LB_CACHE); return c && c.rows ? c.rows : []; }
function lbMergeDays(a, b) { var o = {}; Object.keys(a || {}).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { o[k] = b[k]; }); return o; }
function lbFetch(path, opt, tok) {
  opt = opt || {}; var hd = { apikey: LB.key, 'Content-Type': 'application/json' };
  if (tok) hd.Authorization = 'Bearer ' + tok;
  Object.keys(opt.headers || {}).forEach(function (k) { hd[k] = opt.headers[k]; });
  return fetch(LB.url + path, { method: opt.method || 'GET', headers: hd, body: opt.body ? JSON.stringify(opt.body) : undefined, keepalive: !!opt.keepalive })
    .then(function (r) { if (!r.ok) return r.text().then(function (t) { throw new Error(r.status + ' ' + t.slice(0, 200)); }); return r.status === 204 ? null : r.text().then(function (t) { return t ? JSON.parse(t) : null; }); });
}
function lbSession() {   /* an anonymous account for this device, refreshed before it expires; callers at the same moment share one sign-in */
  if (LB.sesP) return LB.sesP;
  LB.sesP = lbSession1().then(function (s) { LB.sesP = null; return s; }, function (e) { LB.sesP = null; throw e; });
  return LB.sesP;
}
function lbSession1() {
  var s = lbLS(LB_SES), now = Date.now() / 1000;
  var keep = function (d) { if (!d || !d.access_token) throw new Error('no session'); s = { t: d.access_token, r: d.refresh_token, exp: d.expires_at || (now + (d.expires_in || 3600)), id: d.user && d.user.id }; lbLS(LB_SES, s); return s; };
  if (s && s.t && s.exp - 90 > now) return Promise.resolve(s);
  if (s && s.r) return lbFetch('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: { refresh_token: s.r } }).then(keep).catch(function (e) {
    if (/^4\d\d /.test(String(e.message))) { lbLS(LB_SES, null); return lbSession1(); }   /* only a refused token starts a new duck, not being offline */
    throw e;
  });
  return lbFetch('/auth/v1/signup', { method: 'POST', body: { data: {} } }).then(keep);
}
function lbPack(days) {   /* {date: {t, course...}} -> sparse {date: [t, ...LB_CI]} */
  var out = {}, prev = '';
  Object.keys(days || {}).sort().forEach(function (k) { var d = days[k], a = [d.t || 0].concat(LB_CI.map(function (c) { return d[c] || 0; })), j = a.join(); if (j !== prev) out[k] = a; prev = j; });
  return out;
}
function lbUnpack(days) {
  var out = {};
  Object.keys(days || {}).forEach(function (k) { var a = days[k]; if (!/^\d{4}-\d\d-\d\d$/.test(k) || !Array.isArray(a)) return; var d = { t: Math.max(0, +a[0] || 0) }; LB_CI.forEach(function (c, i) { d[c] = Math.max(0, +a[i + 1] || 0); }); out[k] = d; });
  return out;
}
function lbFromRow(x, me) {   /* everything from the table is someone else's typing: numbers forced, looks only from known ids */
  var known = function (list, id) { return list.some(function (it) { return it.id === id; }) ? id : list[0].id; }, look = x.look || {}, xp = { total: Math.max(0, +x.total || 0) };
  LB_CI.forEach(function (c) { xp[c] = Math.max(0, +((x.xp || {})[c]) || 0); });
  return { id: String(x.id), me: !!(me && x.id === me), name: String(x.name || '').slice(0, 16), look: { col: known(BIRD_COLS, look.col), hat: known(BIRD_HATS, look.hat), acc: known(BIRD_EXTRAS, look.acc) },
    xp: xp, mastered: Math.max(0, +x.mastered || 0), days: lbUnpack(x.days) };
}
function lbLoad(force) {   /* fetch the board (at most once a minute unless forced) */
  if (!LB.url) return Promise.resolve(lbRows());
  if (!force && LB.rows && Date.now() - LB.at < 60000) return Promise.resolve(lbRows());
  var ses = lbLS(LB_SES);
  return lbFetch('/rest/v1/ducks?select=id,name,look,xp,total,mastered,days&order=total.desc&limit=1000', {}, ses && ses.t && ses.exp > Date.now() / 1000 ? ses.t : null)
    .then(function (list) {
      var me = ses && ses.id; LB.rows = (list || []).map(function (x) { return lbFromRow(x, me); }); LB.at = Date.now(); LB.sample = false; LB.err = '';
      lbLS(LB_CACHE, { at: LB.at, rows: LB.rows }); return lbRows();
    }).catch(function (e) { LB.err = String(e.message || e); return lbRows(); });
}
function lbPush(keepalive) {   /* save your duck's row: look, name, XP, mastered and its day-by-day history */
  if (!LB.url) return Promise.resolve();
  if (LB.busy) { LB.again = true; return LB.busy; }   /* one at a time; a change made meanwhile goes in a second save */
  var m = lbMine(), srv = (LB.rows || []).filter(function (r) { return r.me; })[0];
  LB.busy = lbSession().then(function (s) {
    var xp = {}; LB_CI.forEach(function (c) { xp[c] = m.xp[c] || 0; });
    var row = { id: s.id, name: lbName(m).slice(0, 16), look: m.look, xp: xp, total: m.xp.total, mastered: m.mastered,
      days: lbPack(lbMergeDays(srv && srv.days, m.days)), hidden: !lbOn(), updated_at: new Date().toISOString() };
    return lbFetch('/rest/v1/ducks?on_conflict=id', { method: 'POST', body: row, keepalive: keepalive, headers: { Prefer: 'resolution=merge-duplicates,return=minimal' } }, s.t)
      .then(function () { G.lbPushed = Date.now(); LB.err = ''; });
  }).catch(function (e) { LB.err = String(e.message || e); }).then(function () { LB.busy = null; if (LB.again) { LB.again = false; return lbPush(keepalive); } });
  return LB.busy;
}
var lbPushT = 0;
function lbSoon() { if (!LB.url) return; clearTimeout(lbPushT); lbPushT = setTimeout(function () { lbPush(); }, 15000); }   /* after XP changes, quietly */
function lbBoot() {
  if (!LB.url) return;
  setTimeout(function () { lbPush().then(function () { return lbLoad(true); }).then(function () { var c = document.getElementById('lb-open'); if (c) { c.outerHTML = lbCardHTML(); lbCardBind(); } }); }, 2500);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden' && lbPushT) { clearTimeout(lbPushT); lbPushT = 0; lbPush(true); } });
}
function lbVal(r, k) { return k === 'total' ? r.xp.total : k === 'mastered' ? r.mastered : (r.xp[k] || 0); }
function lbSorted(rows, k) { return rows.slice().sort(function (a, b) { return lbVal(b, k) - lbVal(a, k) || (lbName(a) < lbName(b) ? -1 : 1); }); }
function lbDark(look) { var c = birdFind(BIRD_COLS, look.col); return c.dark || '#888'; }
function lbAv(look) { return '<span class="lb-av" aria-hidden="true">' + birdSVG(look) + '</span>'; }
function trophyIcon() { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 3h10v2h3v3a4 4 0 0 1-4 4h-.3A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 8.3 12H8a4 4 0 0 1-4-4V5h3V3zm10 4v3a2 2 0 0 0 1-1.7V7h-1zM6 7v1.3A2 2 0 0 0 7 10V7H6z"/></svg>'; }

/* ---------- the Summary card ---------- */
function lbCardHTML() {
  var S = lbSorted(lbRows(), 'total'), i = -1;
  S.forEach(function (r, k) { if (r.me) i = k; });
  var top = '<span class="lb-top3">' + S.slice(0, 3).map(function (r) { return lbAv(r.look); }).join('') + '</span>';
  var line = i < 0 ? 'Your duck is hidden. You can still see the board.' : i === 0 ? 'Your duck is on top. Stay there!' :
    lbFmt(lbVal(S[i - 1], 'total') - lbVal(S[i], 'total') + 1) + ' XP to pass ' + esc(lbName(S[i - 1])) + '.';
  return '<button type="button" class="hl-card hl-tap lb-card" id="lb-open" aria-label="Leaderboard' + (i >= 0 ? ': number ' + (i + 1) + ' of ' + S.length : '') + '">' +
    '<span class="hl-tag lbt">' + trophyIcon() + 'Leaderboard<span class="hl-chev" aria-hidden="true">›</span></span>' +
    '<span class="lb-cm"><span class="hl-n">' + (i >= 0 ? '#' + (i + 1) + '<small> of ' + S.length + ' ducks</small>' : S.length + '<small> ducks</small>') + '</span>' + top + '</span>' +
    '<span class="hl-s">' + line + '</span></button>';
}

/* ---------- the board ---------- */
function lbAgo() {
  if (LB.sample) return '<b>sample ducks for now</b>';
  if (LB.err && !LB.at) return 'couldn\'t reach the leaderboard right now';
  var m = Math.round((Date.now() - LB.at) / 60000);
  return (LB.err ? 'offline, ' : '') + 'updated ' + (m < 1 ? 'just now' : m + ' min ago');
}
function showLeaderboard(tab) {
  if (tab) LB.tab = tab;
  var rows = lbRows();
  var m = overlay(
    '<div class="lb">' +
      '<div class="mhead"><div><p class="lt-k lb-k">' + trophyIcon() + 'Leaderboard</p><h3>Every duck in the gym</h3></div><button class="hl-link" type="button" id="lb-x">Done</button></div>' +
      '<div class="lb-seg" role="tablist" aria-label="Leaderboard view">' +
        '<button type="button" role="tab" data-tab="rank" aria-selected="' + (LB.tab === 'rank') + '">Rankings</button>' +
        '<button type="button" role="tab" data-tab="prog" aria-selected="' + (LB.tab === 'prog') + '">Progress</button></div>' +
      '<div class="lb-body"></div>' +
      '<p class="lb-foot"><span id="lb-cnt">' + rows.length + ' ducks · ' + lbAgo() + '</span>' +
        ' · Your duck shows as <b>' + esc(lbName(lbMine())) + '</b> · <button class="hl-link" type="button" id="lb-name">Change name or look</button>' +
        (lbOn() ? '' : ' · You are hidden (Settings)') + '</p>' +
    '</div>', 'lb-modal');
  var body = m.m.querySelector('.lb-body');
  var draw = function () {
    m.m.querySelectorAll('[data-tab]').forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-tab') === LB.tab); });
    if (LB.tab === 'rank') { body.innerHTML = lbRankHTML(rows); lbRankBind(body, draw); }
    else { body.innerHTML = lbProgHTML(rows, body.clientWidth || 600); lbProgBind(body, rows, draw); }
  };
  m.m.querySelectorAll('[data-tab]').forEach(function (b) { b.addEventListener('click', function () { Snd.tap(); LB.tab = b.getAttribute('data-tab'); draw(); }); });
  m.m.querySelector('#lb-x').addEventListener('click', m.close);
  m.m.querySelector('#lb-name').addEventListener('click', function () { m.close(); showBirdShop(); });
  draw();
  if (LB.url) lbLoad().then(function (fresh) { if (!document.body.contains(m.m)) return; rows = fresh; draw(); var c = m.m.querySelector('#lb-cnt'); if (c) c.innerHTML = rows.length + ' ducks · ' + lbAgo(); });
  return m;
}
function lbRankHTML(rows) {
  var k = LB.sort, S = lbSorted(rows, k), cs = sortedCourses(), unit = k === 'mastered' ? ' mastered' : ' XP';
  var col = function (c) { return (RINGC[c.hue] || RINGC.c1)[0]; };
  var chips = '<div class="lb-chips" role="group" aria-label="Rank by">' +
    [['total', 'Total XP', '']].concat(cs.map(function (c) { return [c.id, c.code, col(c)]; })).concat([['mastered', 'Mastered', '']]).map(function (x) {
      return '<button type="button" class="chip" data-sort="' + x[0] + '" aria-pressed="' + (k === x[0]) + '">' + (x[2] ? '<i style="background:' + x[2] + '"></i>' : '') + x[1] + '</button>';
    }).join('') + '</div>';
  var pod = S.length >= 3 ? '<div class="lb-pod">' + [1, 0, 2].map(function (i) {
    var r = S[i];
    return '<div class="lb-p p' + (i + 1) + (r.me ? ' me' : '') + '"><span class="lb-pav">' + birdSVG(r.look) + '</span><b>' + esc(lbName(r)) + (r.me ? ' <em>you</em>' : '') + '</b>' +
      '<span class="lb-pv">' + lbFmt(lbVal(r, k)) + unit + '</span><span class="lb-step">' + (i + 1) + '</span></div>';
  }).join('') + '</div>' : '';
  var head = '<div class="lb-row lb-hd" aria-hidden="true"><span class="lb-rk">#</span><span class="lb-who">Duck</span><span class="lb-n lb-tot' + (k === 'total' ? ' on' : '') + '">Total XP</span>' +
    cs.map(function (c) { return '<span class="lb-n lb-c' + (k === c.id ? ' on' : '') + '"><i style="background:' + col(c) + '"></i>' + c.code + '</span>'; }).join('') +
    '<span class="lb-n lb-m' + (k === 'mastered' ? ' on' : '') + '">Mastered</span></div>';
  var list = S.map(function (r, i) {
    return '<button type="button" class="lb-row' + (r.me ? ' me' : '') + '" aria-expanded="false">' +
      '<span class="lb-rk">' + (i < 3 ? '<span class="lb-medal m' + (i + 1) + '">' + (i + 1) + '</span>' : i + 1) + '</span>' +
      '<span class="lb-who">' + lbAv(r.look) + '<span class="lb-nm">' + esc(lbName(r)) + (r.me ? '<em>you</em>' : '') + '</span></span>' +
      '<span class="lb-n lb-tot' + (k === 'total' ? ' on' : '') + '" data-k="Total">' + lbFmt(r.xp.total) + '</span>' +
      cs.map(function (c) { return '<span class="lb-n lb-c' + (k === c.id ? ' on' : '') + '" data-k="' + c.code + '" style="--cc:' + col(c) + '">' + lbFmt(r.xp[c.id]) + '</span>'; }).join('') +
      '<span class="lb-n lb-m' + (k === 'mastered' ? ' on' : '') + '" data-k="Mastered">' + lbFmt(r.mastered) + '</span>' +
      '<span class="lb-big">' + lbFmt(lbVal(r, k)) + '<small>' + unit + '</small></span>' +
      '<span class="lb-det">' + [['Total', lbFmt(r.xp.total) + ' XP', '']].concat(cs.map(function (c) { return [c.code, lbFmt(r.xp[c.id]) + ' XP', col(c)]; })).concat([['Mastered', lbFmt(r.mastered), '']]).map(function (x) {
        return '<span>' + (x[2] ? '<i style="background:' + x[2] + '"></i>' : '') + x[0] + ' <b>' + x[1] + '</b></span>'; }).join('') + '</span></button>';
  }).join('');
  return chips + pod + '<div class="lb-tab" style="--nc:' + cs.length + '">' + head + list + '</div>';
}
function lbRankBind(body, draw) {
  body.querySelectorAll('[data-sort]').forEach(function (b) { b.addEventListener('click', function () { Snd.tap(); LB.sort = b.getAttribute('data-sort'); draw(); }); });
  body.querySelectorAll('.lb-row:not(.lb-hd)').forEach(function (r) {   /* on a phone, tap a duck for its details */
    r.addEventListener('click', function () { var o = r.getAttribute('aria-expanded') !== 'true'; r.setAttribute('aria-expanded', o); r.classList.toggle('open', o); });
  });
}

/* ---------- progress: total XP over time ---------- */
function lbSeries(r, keys, ck) {   /* carries each duck's last known value forward; null before its history starts */
  var last = null;
  return keys.map(function (k) { var d = r.days && r.days[k]; if (d && d[ck] != null) last = d[ck]; return last; });
}
function lbNice(v) { var p = Math.pow(10, Math.floor(Math.log10(Math.max(1, v)))), f = v / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p; }
function lbProgHTML(rows, W) {
  var cs = sortedCourses(), all = lbDays(LB_TERM0, dayKey()), keys = LB.range === '30' ? all.slice(-30) : all, ck = LB.course === 'all' ? 't' : LB.course;
  var ser = rows.map(function (r) { return lbSeries(r, keys, ck); }), max = 0;
  ser.forEach(function (s) { s.forEach(function (v) { if (v > max) max = v; }); });
  var step = lbNice(max / 4) || 1, top = Math.max(step, Math.ceil(max / step) * step);
  W = Math.max(300, Math.min(900, W)); var H = Math.round(Math.max(230, Math.min(360, W * 0.5))), pl = 46, pr = 40, pt = 12, pb = 28, n = keys.length;
  var X = function (i) { return pl + (n > 1 ? i / (n - 1) : 0) * (W - pl - pr); }, Y = function (v) { return pt + (1 - v / top) * (H - pt - pb); };
  var grid = '';
  for (var v = 0; v <= top + 1e-9; v += step) grid += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + Y(v).toFixed(1) + '" y2="' + Y(v).toFixed(1) + '" class="lb-gl"/><text x="' + (pl - 7) + '" y="' + (Y(v) + 4).toFixed(1) + '" class="lb-yt">' + (v >= 1000 ? (v / 1000).toLocaleString('en-CA', { maximumFractionDigits: 1 }) + 'k' : v) + '</text>';
  keys.forEach(function (k, i) {   /* a date label at the start of each month, or each week in the last 30 days */
    var d = new Date(k + 'T12:00:00'), lab = LB.range === '30' ? (d.getDay() === 1 ? d.toLocaleDateString('en-CA', { month: 'short', day: 'numeric' }) : '') : (d.getDate() === 1 || i === 0 ? d.toLocaleDateString('en-CA', { month: 'short' }) : '');
    if (lab) grid += '<line x1="' + X(i).toFixed(1) + '" x2="' + X(i).toFixed(1) + '" y1="' + pt + '" y2="' + (H - pb) + '" class="lb-gl v"/><text x="' + X(i).toFixed(1) + '" y="' + (H - 9) + '" class="lb-xt">' + lab + '</text>';
  });
  var path = function (s) { var on = false; return s.map(function (v, i) { if (v == null) return ''; var c = on ? 'L' : 'M'; on = true; return c + X(i).toFixed(1) + ' ' + Y(v).toFixed(1); }).join(''); };
  var me = -1, lines = '';
  rows.forEach(function (r, i) { if (r.me) { me = i; return; } lines += '<path class="lb-ln" data-i="' + i + '" d="' + path(ser[i]) + '" style="--lc:' + lbDark(r.look) + '"/>'; });
  if (me >= 0) {
    var ms = ser[me], ex = X(n - 1), ey = Y(ms[n - 1]);
    lines += '<path class="lb-ln me" data-i="' + me + '" d="' + path(ms) + '" style="--lc:' + lbDark(rows[me].look) + '"/>' +
      '<circle cx="' + ex.toFixed(1) + '" cy="' + ey.toFixed(1) + '" r="4.5" class="lb-dot" style="fill:' + lbDark(rows[me].look) + '"/>' +
      birdSVG(rows[me].look).replace('<svg ', '<svg x="' + (ex + 2).toFixed(1) + '" y="' + (ey - 30).toFixed(1) + '" width="30" height="36" ');
  }
  var chips = '<div class="lb-chips" role="group" aria-label="Course">' + [['all', 'All courses', '']].concat(cs.map(function (c) { return [c.id, c.code, (RINGC[c.hue] || RINGC.c1)[0]]; })).map(function (x) {
    return '<button type="button" class="chip" data-lbc="' + x[0] + '" aria-pressed="' + (LB.course === x[0]) + '">' + (x[2] ? '<i style="background:' + x[2] + '"></i>' : '') + x[1] + '</button>';
  }).join('') + '<span class="lb-sp"></span>' + [['30', 'Last 30 days'], ['term', 'Whole term']].map(function (x) {
    return '<button type="button" class="chip" data-range="' + x[0] + '" aria-pressed="' + (LB.range === x[0]) + '">' + x[1] + '</button>';
  }).join('') + '</div>';
  /* where you stand, and how that changed in a week */
  var rankAt = function (j) { if (me < 0) return 0; var mine = ser[me][j] || 0, above = 0; ser.forEach(function (s, i) { if (i !== me && (s[j] || 0) > mine) above++; }); return above + 1; };
  var now = rankAt(n - 1), wk = rankAt(Math.max(0, n - 8)), mv = wk - now;
  var sum = me < 0 ? 'Your duck is hidden, so it isn\'t on the graph.' :
    'You: <b>' + lbFmt(ser[me][n - 1]) + ' XP</b>' + (ck === 't' ? '' : ' in ' + esc(CBY[ck].code)) + ' · <b>#' + now + '</b> of ' + rows.length +
    ' · ' + (mv > 0 ? 'up ' + mv + ' place' + (mv === 1 ? '' : 's') + ' this week' : mv < 0 ? 'down ' + (-mv) + ' place' + (mv === -1 ? '' : 's') + ' this week' : 'same place as a week ago');
  return chips + '<div class="lb-chart"><svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="Total XP over time for every duck">' + grid + lines +
    '<line class="lb-guide" x1="0" x2="0" y1="' + pt + '" y2="' + (H - pb) + '"/><rect class="lb-hit" x="' + pl + '" y="0" width="' + (W - pl - pr) + '" height="' + H + '"/></svg>' +
    '<div class="lb-tip" hidden></div></div><p class="lb-sum">' + sum + '</p>' +
    '<p class="lb-note">Each line is one duck\'s XP at the end of each day. Hover or tap the graph to see whose line is whose.</p>';
}
function lbProgBind(body, rows, draw) {
  body.querySelectorAll('[data-lbc]').forEach(function (b) { b.addEventListener('click', function () { Snd.tap(); LB.course = b.getAttribute('data-lbc'); draw(); }); });
  body.querySelectorAll('[data-range]').forEach(function (b) { b.addEventListener('click', function () { Snd.tap(); LB.range = b.getAttribute('data-range'); draw(); }); });
  var svg = body.querySelector('.lb-chart > svg'), tip = body.querySelector('.lb-tip'), guide = body.querySelector('.lb-guide'), box = body.querySelector('.lb-chart');
  if (!svg) return;
  var all = lbDays(LB_TERM0, dayKey()), keys = LB.range === '30' ? all.slice(-30) : all, ck = LB.course === 'all' ? 't' : LB.course;
  var ser = rows.map(function (r) { return lbSeries(r, keys, ck); }), lines = [].slice.call(svg.querySelectorAll('.lb-ln'));
  var vb = svg.viewBox.baseVal, hi = null;
  var at = function (ev) {   /* the duck whose line is closest to the pointer, on the day under it */
    var r = svg.getBoundingClientRect(), sx = vb.width / r.width, x = (ev.clientX - r.left) * sx, y = (ev.clientY - r.top) * sx;
    var pl = 46, pr = 40, n = keys.length, i = Math.max(0, Math.min(n - 1, Math.round((x - pl) / (vb.width - pl - pr) * (n - 1)))), best = -1, bd = 1e9;
    lines.forEach(function (ln) {
      var j = +ln.getAttribute('data-i'); if (ser[j][i] == null) return;
      var yy = 12 + (1 - ser[j][i] / svg._top) * (vb.height - 12 - 28);
      if (Math.abs(yy - y) < bd) { bd = Math.abs(yy - y); best = j; }
    });
    return { i: i, j: best, x: pl + (n > 1 ? i / (n - 1) : 0) * (vb.width - pl - pr) };
  };
  var mx = 0; ser.forEach(function (s) { s.forEach(function (v) { if (v > mx) mx = v; }); });
  var st = lbNice(mx / 4) || 1; svg._top = Math.max(st, Math.ceil(mx / st) * st);
  var show = function (ev) {
    var a = at(ev); if (a.j < 0) return;
    if (hi !== a.j) { lines.forEach(function (ln) { ln.classList.toggle('hi', +ln.getAttribute('data-i') === a.j); }); hi = a.j; }
    var hl = svg.querySelector('.lb-ln.hi'); if (hl) svg.insertBefore(hl, guide);
    guide.setAttribute('x1', a.x); guide.setAttribute('x2', a.x); guide.classList.add('on');
    var r = rows[a.j], d = new Date(keys[a.i] + 'T12:00:00');
    tip.innerHTML = lbAv(r.look) + '<span><b>' + esc(lbName(r)) + (r.me ? ' (you)' : '') + '</b>' + lbFmt(ser[a.j][a.i]) + ' XP · ' + d.toLocaleDateString('en-CA', { month: 'short', day: 'numeric' }) + '</span>';
    tip.hidden = false;
    var br = box.getBoundingClientRect(), px = ev.clientX - br.left, py = ev.clientY - br.top;
    tip.style.left = Math.max(4, Math.min(br.width - tip.offsetWidth - 4, px + 14)) + 'px'; tip.style.top = Math.max(4, py - tip.offsetHeight - 12) + 'px';
  };
  var hide = function () { tip.hidden = true; guide.classList.remove('on'); lines.forEach(function (ln) { ln.classList.remove('hi'); }); hi = null; };
  svg.addEventListener('pointermove', show); svg.addEventListener('pointerdown', show); svg.addEventListener('pointerleave', hide);
}

/* ---------- Settings ---------- */
function lbSetRowsHTML() {
  return '<div class="hl-li"><span>Show my duck on the leaderboard<small>Shows your duck, its name, your XP and how many questions you\'ve mastered. Nothing else.</small></span>' +
    '<button class="tgl sw" type="button" id="lb-show" aria-pressed="' + lbOn() + '" aria-label="Show my duck on the leaderboard"><i></i></button></div>' +
    '<div class="hl-li"><span>Leaderboard name<small>' + (lbIsDefault(birdCfg().name) ? 'Your duck is still called Moxie, so it goes by <b>' + esc(lbName(lbMine())) + '</b>.'
      : 'Your duck\'s name: <b>' + esc(lbName(lbMine())) + '</b>' + (lbClean(birdCfg().name) ? '' : '. That name can\'t go on the board, so it shows a number.')) + '</small></span>' +
    '<button class="hl-link" type="button" id="lb-ren">Change</button></div>';
}
function lbSetBind() {
  var t = document.getElementById('lb-show');
  if (t) t.addEventListener('click', function () { G.lbOff = lbOn(); save(); Snd.tap(); t.setAttribute('aria-pressed', lbOn()); var c = document.getElementById('lb-open'); if (c) c.outerHTML = lbCardHTML(); lbCardBind(); lbPush(); });
  var r = document.getElementById('lb-ren'); if (r) r.addEventListener('click', function () { Snd.tap(); showBirdShop(); });
}
function lbCardBind() { var c = document.getElementById('lb-open'); if (c) c.addEventListener('click', function () { Snd.tap(); showLeaderboard(); }); }
