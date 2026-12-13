/* ============================================================
   Leaderboard: every duck in the gym on one board.
   Your duck is your name and picture: the name you gave it in Dress up and the look you put on it.
   Two views, Standings (who's ahead) and Tracker (the graph), over one shared time range:
   All time, This term, This week (since Monday) or Today (since midnight), the last three from each duck's day-by-day history.
   Progress: everyone's total XP day by day, your line bold in your duck's colour, everyone else faint.
   Everyone is on it unless they switch "Show my duck on the leaderboard" off in Settings.
   The rows will live in a shared table; until that is connected, sample ducks fill the board.
   ============================================================ */
var LB = { rows: null, tab: 'rank', sort: 'total', range: 'all', course: 'all', sample: true,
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
  if (i >= 0) {   /* and the day before it starts, so "earned this week / today" has a starting point even for a brand-new duck */
    var pre = { t: 0 }; COURSES.forEach(function (c) { pre[c.id] = Math.max(0, run[c.id]); pre.t += pre[c.id]; }); days[keys[i]] = pre;
  }
  if (G.lbOld) days = lbMaxDays(lbUnpack(G.lbOld), days);   /* a merged old duck's history (see LB_MERGE) */
  return { id: 'me', me: true, name: b.name, look: { col: b.col, hat: b.hat, acc: b.acc }, xp: xp, mastered: m, days: days };
}
function lbMaxDays(a, b) {   /* two day-by-day histories of running totals, course by course: the larger each day */
  var o = {};
  Object.keys(a || {}).concat(Object.keys(b || {})).forEach(function (k) {
    if (o[k]) return;
    var x = (a || {})[k], y = (b || {})[k];
    if (!x || !y) { o[k] = x || y; return; }
    var d = { t: 0 }; LB_CI.forEach(function (c) { d[c] = Math.max(x[c] || 0, y[c] || 0); d.t += d[c]; }); o[k] = d;
  });
  return o;
}
/* sample ducks for the mockup: looks only from what their XP would have unlocked */
var LB_SAMPLE = ['Quackers', 'Sir Waddles', 'duckzilla', 'Professor Quack', 'Bread Bandit', 'Puddles', 'Waffles', 'Captain Quack', 'Nugget', 'Quackintosh', 'Webby', 'Breadcrumb',
  'Mx. Paddles', 'Noodle', 'Tofu', 'Pickles', 'Biscuit', 'Beakon', 'Splash', 'Drizzle', 'Mallard', 'Ducktape', 'Pond Life'];
function lbSample() {
  var R = lbRng(1204), keys = lbDays(LB_TERM0, dayKey()), core = COURSES.reduce(function (s, c) { return s + coreQ(c).length; }, 0);
  var pick = function (list, t) { var ok = list.filter(function (x) { return !x.ach && !x.secret && (x.xp || 0) <= t; }); return ok[Math.floor(R() * ok.length)].id; };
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
      var me = ses && ses.id; LB.rows = (list || []).filter(function (x) { return x.id !== LB_MERGE.from; }).map(function (x) { return lbFromRow(x, me); }); LB.at = Date.now(); LB.sample = false; LB.err = '';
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
/* ---------- farmed XP taken back ----------
   One device farmed tens of thousands of XP on 2026-12-06. The table only lets a device write its own row,
   so the fix runs on that device: the next time it opens the gym, that day's XP comes off its courses
   (and so off the board when it saves), once, with a message it won't forget. */
var LB_PENALTY = { id: 'fbf787d0-4e41-445c-86bb-9a3be2901de1', day: '2026-12-06' };
function lbPenalty() {
  var ses = lbLS(LB_SES);
  if (!ses || ses.id !== LB_PENALTY.id || (G.pen && G.pen[LB_PENALTY.day])) return;
  var d = (G.xd || {})[LB_PENALTY.day] || {}, took = 0, b = birdCfg();
  b.keep = Math.max(b.keep || 0, totalXP());   /* only the XP goes: every duck item already unlocked stays unlocked */
  COURSES.forEach(function (c) {
    var n = Math.max(0, d[c.id] || 0); if (!n) return;
    c.S.xp = Math.max(0, (c.S.xp || 0) - n); took += n; d[c.id] = 0;
    var o = load(c.key) || {}; o.xp = c.S.xp; store(c.key, o);
  });
  G.pen = G.pen || {}; G.pen[LB_PENALTY.day] = took || 1; save();
  setTimeout(function () { lbTakeThat(took); }, 1600);
  return true;
}
/* ---------- two ducks put back together ----------
   On 2026-12-13 cookies were cleared in Alfie's browser. It lost its duck's sign-in and most courses' XP and started a
   second duck (8c9c3332…), while his old duck (49da60e3…) kept the XP. The table only lets a device write its own row,
   so the merge runs on the new duck's device: it reads the old row once and takes back each course's XP where the old
   duck had more (both ducks came from the same browser, so the larger number already counts everything), and keeps
   the old day-by-day history for the graph. The old row then leaves everyone's board. The questions that were
   mastered can't come back: the table only ever kept the count. */
var LB_MERGE = { from: '49da60e3-62b7-40b5-96d6-5180051344c2', to: '8c9c3332-a8e7-433a-95bb-cf1b4a518c1e' };
function lbMerge() {
  var ses = lbLS(LB_SES);
  if (!LB.url || !ses || ses.id !== LB_MERGE.to || (G.merged && G.merged[LB_MERGE.from])) return Promise.resolve(0);
  return lbFetch('/rest/v1/ducks?select=id,name,look,xp,total,mastered,days&id=eq.' + LB_MERGE.from, {}).then(function (list) {
    var x = list && list[0]; if (!x) return 0;
    var old = lbFromRow(x), got = 0, b = birdCfg();
    COURSES.forEach(function (c) {
      var n = old.xp[c.id] || 0, had = c.S.xp || 0; if (n <= had) return;
      got += n - had; c.S.xp = n;
      var o = load(c.key) || {}; o.xp = c.S.xp; store(c.key, o);
    });
    G.lbOld = lbPack(old.days);
    b.keep = Math.max(b.keep || 0, totalXP());
    G.merged = G.merged || {}; G.merged[LB_MERGE.from] = dayKey(); save();
    return got || 1;
  }).catch(function () { return 0; });   /* offline or refused: try again next time */
}
function lbMerged(got) {
  var v = app.getAttribute('data-v');
  if (v === 'home') showGym(); else if (v === 'course' && CUR) showHome(CUR);
  toast('Your two ducks are one again: +' + lbFmt(got) + ' XP back');
}
/* poop splats for the screen: [x%, y%, size, turn] each, staggered */
function lbSmear(blobs, gap) {
  var blob = 'M0-30C14-34 30-24 32-8C46-6 50 10 40 20C44 34 28 44 14 38C6 50-14 48-20 36C-36 40-46 26-38 12C-50 2-44-18-28-20C-24-30-12-32 0-30Z';
  return '<svg class="tt-sm" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' + blobs.map(function (b, i) {
      return '<g transform="translate(' + b[0] + ' ' + b[1] + ') scale(' + (b[2] * 0.42) + ') rotate(' + b[3] + ')"><g class="tt-b" style="--d:' + (i * (gap || 90)) + 'ms">' +
        '<path d="' + blob + '" fill="' + (i % 2 ? '#6b3e1f' : '#7a4724') + '"/>' +
        '<path class="tt-drip" d="M-10 38V' + (70 + i % 7 * 9) + 'M8 40V' + (58 + i % 7 * 6) + 'M22 32V' + (64 + i % 7 * 5) + '" stroke="' + (i % 2 ? '#6b3e1f' : '#7a4724') + '" stroke-width="7" stroke-linecap="round" fill="none"/>' +
        '<path d="M-14-16Q-2-24 12-18" stroke="#a8693a" stroke-width="5" stroke-linecap="round" fill="none" opacity=".7"/></g></g>';
    }).join('') + '<path class="tt-smear" d="M2 44C20 38 34 52 50 46S82 36 98 48" stroke="#6b3e1f" stroke-width="7" stroke-linecap="round" fill="none" opacity=".85"/></svg>';
}
function lbTakeThat(took) {   /* poop smeared across the screen, once; tap to wipe it off */
  var ov = h('div', 'ttp');
  ov.innerHTML = lbSmear([[18, 22, 1.25, -12], [74, 18, 1, 20], [52, 58, 1.5, 4], [12, 72, .9, -28], [86, 68, 1.15, 36], [36, 36, .7, 50], [66, 86, .8, -8]]) +
    '<div class="tt-msg"><b>Take that.</b><span>💩</span><small>' + (took > 1 ? took.toLocaleString('en-CA') + ' XP from Dec 6, flushed.' : 'Flushed.') + ' Tap to wipe it off.</small></div>';
  document.body.appendChild(ov);
  try { if (birdCfg().q) { Snd.init(); Snd.tone(110, 0, 0.35, 'sawtooth', 0.12, 60); Snd.tone(90, 0.15, 0.4, 'square', 0.06, 50); } } catch (e) { /* no sound */ }
  buzz([80, 40, 120]);
  ov.addEventListener('click', function () { ov.classList.add('off'); setTimeout(function () { ov.remove(); }, 700); setTimeout(lbGift, 1600); });
}
/* ---------- a Christmas present, for that same device only ----------
   He said he farmed XP because the ducks with abilities are more fun. So: a present that poops all over his screen,
   then three items nobody else can ever unlock (b.gifts.xmas), each with an ability of its own. Wearing them is up to him. */
var LB_GIFT = { id: LB_PENALTY.id, key: 'xmas' };
var XG_BOX = '<svg viewBox="0 0 120 124" aria-hidden="true">' +
  '<ellipse cx="60" cy="118" rx="44" ry="4.5" fill="rgba(0,0,0,.18)"/>' +
  '<g class="xg-body"><rect x="18" y="52" width="84" height="64" rx="4" fill="#e5484d"/><rect x="18" y="52" width="84" height="6" fill="#000" opacity=".12"/>' +
    '<g fill="#fff" opacity=".85"><circle cx="31" cy="72" r="2"/><circle cx="88" cy="68" r="2"/><circle cx="36" cy="100" r="2"/><circle cx="84" cy="98" r="2"/><circle cx="44" cy="86" r="1.4"/><circle cx="77" cy="84" r="1.4"/></g>' +
    '<rect x="53" y="52" width="14" height="64" fill="#2fa36b"/><rect x="56" y="52" width="2.4" height="64" fill="#fff" opacity=".25"/></g>' +
  '<g class="xg-lid"><rect x="12" y="38" width="96" height="18" rx="3" fill="#f0595e"/><rect x="53" y="38" width="14" height="18" fill="#36b37e"/><rect x="56" y="38" width="2.4" height="18" fill="#fff" opacity=".25"/>' +
    '<path d="M60 38C47 16 30 23 41 34C45 38 54 39 60 38Z" fill="#2fa36b"/><path d="M60 38C73 16 90 23 79 34C75 38 66 39 60 38Z" fill="#36b37e"/>' +
    '<path d="M47 27Q52 29 56 35M73 27Q68 29 64 35" stroke="#1f7a4d" stroke-width="1.4" fill="none" stroke-linecap="round"/><circle cx="60" cy="37" r="4.6" fill="#1f8f57"/>' +
    '<path d="M64 40Q72 48 70 58" fill="none" stroke="#c9a227" stroke-width="1"/><g transform="rotate(14 72 63)"><path d="M64 58H80V70H64L60 64Z" fill="#fff8e1" stroke="#d9c38a" stroke-width=".8"/><circle cx="63.4" cy="64" r="1.2" fill="#d9c38a"/></g></g></svg>';
function lbGiftName() { var b = birdCfg(); return lbIsDefault(b.name) ? lbMyCute() : b.name; }
function lbGift() {
  var ses = lbLS(LB_SES), b = birdCfg();
  if (!ses || ses.id !== LB_GIFT.id || (b.gifts && b.gifts[LB_GIFT.key]) || document.querySelector('.xg, .ttp')) return;
  var snd = !!b.q, look = { col: 'poop', hat: 'poophat', acc: 'tp' }, ov = h('div', 'xg');
  var flakes = ''; for (var i = 0; i < 26; i++) flakes += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;--s:' + (0.5 + Math.random()).toFixed(2) + ';--t:' + (5 + Math.random() * 6).toFixed(1) + 's;--d:-' + (Math.random() * 10).toFixed(1) + 's"></i>';
  ov.innerHTML = '<div class="xg-snow" aria-hidden="true">' + flakes + '</div>' +
    '<button type="button" class="xg-box" aria-label="Open your present">' + XG_BOX + '</button>' +
    '<p class="xg-hint"><b>A present for ' + esc(lbGiftName()) + '</b><small>From Santa 🎅 Tap to open</small></p>';
  document.body.appendChild(ov);
  if (snd) { try { Snd.init(); [1318.5, 1568, 1975.5].forEach(function (f, k) { Snd.tone(f, k * 0.12, 0.5, 'sine', 0.05); }); } catch (e) { /* no sound */ } }
  var box = ov.querySelector('.xg-box'), opened = false;
  box.addEventListener('click', function () {
    if (opened) return; opened = true;
    b.gifts = b.gifts || {}; b.gifts[LB_GIFT.key] = dayKey(); save();   /* opened = his, even if he closes the tab right now */
    box.classList.add('shake'); buzz([20, 40, 20, 40, 20]);
    setTimeout(function () {   /* the lid flies off and it all comes out */
      box.classList.remove('shake'); box.classList.add('open');
      var sm = h('div', 'xg-poo'); sm.innerHTML = lbSmear([[50, 50, 1.7, 0], [16, 18, 1.2, -14], [80, 16, 1.05, 22], [30, 64, 1, 30], [84, 58, 1.3, -20], [10, 46, .8, 40], [62, 84, 1.1, 8],
        [40, 24, .75, -36], [92, 86, .9, 16], [20, 90, 1.05, -6], [68, 34, .7, 54], [6, 8, .7, 12], [94, 36, .65, -42]], 55);
      ov.insertBefore(sm, box);
      if (snd) { try { if (typeof fxTootSound === 'function') fxTootSound(0, 0.75); if (typeof songNoise === 'function') { songNoise(0.15, 0.5, 'lowpass', 1100, 140, 0.55, 2); songNoise(0.5, 0.4, 'lowpass', 900, 120, 0.4, 2); } } catch (e) { /* no sound */ } }
      buzz([60, 40, 120, 40, 60]);
    }, 520);
    setTimeout(function () { lbGiftCard(ov, look, snd); }, 2100);
  });
}
function lbGiftCard(ov, look, snd) {
  var items = [birdFind(BIRD_COLS, look.col), birdFind(BIRD_HATS, look.hat), birdFind(BIRD_EXTRAS, look.acc)];
  var card = h('div', 'xg-card');
  card.innerHTML = '<button type="button" class="xg-duck" aria-label="Tap your duck">' + birdSVG(look) + '</button>' +
    '<b class="xg-h">Merry Christmas! 🎄</b><p class="xg-p">Hope this helps. You\'re the only one who will ever get these.</p>' +
    '<ul class="xg-list">' + items.map(function (it, k) { return '<li><b>✦ ' + esc(k ? it.name : it.name + ' feathers') + '</b><span>' + esc(it.fx) + '.</span></li>'; }).join('') + '</ul>' +
    '<div class="xg-btns"><button type="button" class="btn" id="xg-on">Put them on</button><button type="button" class="btn ghost" id="xg-no">Maybe later</button></div>' +
    '<small class="xg-s">They\'re yours in Dress up, whenever you want them.</small>';
  ov.appendChild(card); ov.classList.add('card');
  if (snd) { try { Snd.init(); [[659.25, 0, .16], [659.25, .18, .16], [659.25, .36, .34], [659.25, .72, .16], [659.25, .9, .16], [659.25, 1.08, .34], [659.25, 1.44, .16], [783.99, 1.62, .16], [523.25, 1.8, .24], [587.33, 2.04, .1], [659.25, 2.16, .5]]
    .forEach(function (n) { Snd.tone(n[0], n[1] + 0.1, n[2] + 0.1, 'triangle', 0.09); }); } catch (e) { /* no sound */ } }
  var duck = card.querySelector('.xg-duck');
  duck.addEventListener('click', function () { if (typeof fxToot === 'function') fxToot(duck); });
  var done = function (wear) {
    var b = birdCfg();
    if (wear) { b.col = look.col; b.hat = look.hat; b.acc = look.acc; save(); birdDraw(); lbSoon(); }
    ov.classList.add('off'); setTimeout(function () { ov.remove(); }, 650);
    var w = document.getElementById('bird');
    if (wear && w && !w.hidden) setTimeout(function () { birdSay(w, 'Merry Christmas! Smell ya later.', 2600); }, 700);
  };
  card.querySelector('#xg-on').addEventListener('click', function () { Snd.tap(); done(true); });
  card.querySelector('#xg-no').addEventListener('click', function () { Snd.tap(); done(false); });
  setTimeout(function () { var on = card.querySelector('#xg-on'); if (on) on.focus(); }, 400);
}
function lbBoot() {
  if (!lbPenalty()) setTimeout(lbGift, 2400);   /* after the take-that, the present comes once that's wiped off */
  if (!LB.url) return;
  setTimeout(function () { lbMerge().then(function (got) { if (got) lbMerged(got); return lbPush(); }).then(function () { return lbLoad(true); }).then(function () { var c = document.getElementById('lb-open'); if (c) { c.outerHTML = lbCardHTML(); lbCardBind(); } }); }, 2500);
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
        '<button type="button" role="tab" data-tab="rank" aria-selected="' + (LB.tab === 'rank') + '">Standings</button>' +
        '<button type="button" role="tab" data-tab="prog" aria-selected="' + (LB.tab === 'prog') + '">Tracker</button></div>' +
      '<div class="lb-rngw"></div>' +
      '<div class="lb-body"></div>' +
      '<p class="lb-foot"><span id="lb-cnt">' + rows.length + ' ducks · ' + lbAgo() + '</span>' +
        ' · Your duck shows as <b>' + esc(lbName(lbMine())) + '</b> · <button class="hl-link" type="button" id="lb-name">Change name or look</button>' +
        (lbOn() ? '' : ' · You are hidden (Settings)') + '</p>' +
    '</div>', 'lb-modal');
  var body = m.m.querySelector('.lb-body'), rng = m.m.querySelector('.lb-rngw');
  var draw = function () {
    if (['all', 'term', 'week', 'day'].indexOf(LB.range) < 0) LB.range = 'all';
    m.m.querySelectorAll('[data-tab]').forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-tab') === LB.tab); });
    rng.innerHTML = lbRngHTML();
    rng.querySelectorAll('[data-range]').forEach(function (b) { b.addEventListener('click', function () { Snd.tap(); LB.range = b.getAttribute('data-range'); draw(); }); });
    if (LB.tab === 'prog') { body.innerHTML = lbProgHTML(rows, body.clientWidth || 600); lbProgBind(body, rows, draw); }
    else { body.innerHTML = lbRankHTML(rows, LB.range === 'all' ? null : lbPeriod(LB.range)); lbRankBind(body, draw); }
  };
  m.m.querySelectorAll('[data-tab]').forEach(function (b) { b.addEventListener('click', function () { Snd.tap(); LB.tab = b.getAttribute('data-tab'); draw(); }); });
  m.m.querySelector('#lb-x').addEventListener('click', m.close);
  m.m.querySelector('#lb-name').addEventListener('click', function () { m.close(); showBirdShop(); });
  draw();
  if (LB.url) lbLoad().then(function (fresh) { if (!document.body.contains(m.m)) return; rows = fresh; draw(); var c = m.m.querySelector('#lb-cnt'); if (c) c.innerHTML = rows.length + ' ducks · ' + lbAgo(); });
  return m;
}
/* ---------- this week and today ---------- */
function lbPeriod(tab) {   /* where the Today or This week board starts, and how to say it */
  var now = new Date(), f = function (d) { return d.toLocaleDateString('en-CA', { weekday: 'short', month: 'short', day: 'numeric' }); };
  if (tab === 'term') return { from: LB_TERM0, word: 'this term', name: 'This term', term: true, note: 'Since ' + f(new Date(LB_TERM0 + 'T12:00:00')) + ', when the term started.' };
  if (tab === 'day') {
    var mid = new Date(now); mid.setHours(24, 0, 0, 0);
    var left = mid - now, hh = Math.floor(left / 3600000), mm = Math.floor(left % 3600000 / 60000);
    return { from: dayKey(now), word: 'today', name: 'Today', note: f(now) + '. Starts fresh at midnight, ' + (hh ? hh + 'h ' : '') + mm + 'm from now.' };
  }
  var mon = new Date(now); mon.setDate(now.getDate() - (now.getDay() + 6) % 7);
  var sun = new Date(mon); sun.setDate(mon.getDate() + 6);
  return { from: dayKey(mon), word: 'this week', name: 'This week', note: f(mon) + ' to ' + f(sun) + '. Starts fresh on Monday.' };
}
/* XP a duck earned from day `from` on: what it has now, less what it had the last day before `from`.
   Its history only says what it had at the end of each day it studied, so with nothing from before `from` it counts as 0
   rather than crediting XP that may be older. */
function lbGains(r, from, term) {   /* term: nobody had XP before the term, so there the start is 0 */
  var ks = Object.keys(r.days || {}).filter(function (d) { return d < from; }).sort(), g = { total: 0 }, base = ks.length ? r.days[ks[ks.length - 1]] : term ? {} : null;
  LB_CI.forEach(function (c) { g[c] = base ? Math.max(0, (r.xp[c] || 0) - (base[c] || 0)) : 0; g.total += g[c]; });
  return g;
}
function lbRankHTML(rows, per) {
  var k = per && LB.sort === 'mastered' ? 'total' : LB.sort, cs = sortedCourses(), unit = k === 'mastered' ? ' mastered' : ' XP';
  if (per) rows.forEach(function (r) { r._g = lbGains(r, per.from, per.term); });
  var val = function (r, key) { return per ? r._g[key] || 0 : lbVal(r, key); };
  var S = rows.slice().sort(function (a, b) { return val(b, k) - val(a, k) || (lbName(a) < lbName(b) ? -1 : 1); }), rest = [];
  if (per) { rest = S.filter(function (r) { return !(val(r, k) > 0); }); S = S.filter(function (r) { return val(r, k) > 0; }); }
  var col = function (c) { return (RINGC[c.hue] || RINGC.c1)[0]; };
  var totN = per ? per.name : 'Total XP', lastN = per ? 'All time' : 'Mastered', last = function (r) { return per ? lbFmt(r.xp.total) : lbFmt(r.mastered); };
  var chips = '<div class="lb-chips" role="group" aria-label="Rank by">' +
    [['total', 'Total XP', '']].concat(cs.map(function (c) { return [c.id, c.code, col(c)]; })).concat(per ? [] : [['mastered', 'Mastered', '']]).map(function (x) {
      return '<button type="button" class="chip" data-sort="' + x[0] + '" aria-pressed="' + (k === x[0]) + '">' + (x[2] ? '<i style="background:' + x[2] + '"></i>' : '') + x[1] + '</button>';
    }).join('') + '</div>';
  var intro = per ? '<p class="lb-per"><b>XP earned ' + per.word + '</b> ' + per.note + '</p>' : '';
  var pod = S.length >= 3 ? '<div class="lb-pod">' + [1, 0, 2].map(function (i) {
    var r = S[i];
    return '<div class="lb-p p' + (i + 1) + (r.me ? ' me' : '') + '"><span class="lb-pav">' + birdSVG(r.look) + '</span><b>' + esc(lbName(r)) + (r.me ? ' <em>you</em>' : '') + '</b>' +
      '<span class="lb-pv">' + (per ? '+' : '') + lbFmt(val(r, k)) + unit + '</span><span class="lb-step">' + (i + 1) + '</span></div>';
  }).join('') + '</div>' : '';
  var head = '<div class="lb-row lb-hd" aria-hidden="true"><span class="lb-rk">#</span><span class="lb-who">Duck</span><span class="lb-n lb-tot' + (k === 'total' ? ' on' : '') + '">' + totN + '</span>' +
    cs.map(function (c) { return '<span class="lb-n lb-c' + (k === c.id ? ' on' : '') + '"><i style="background:' + col(c) + '"></i>' + c.code + '</span>'; }).join('') +
    '<span class="lb-n lb-m' + (k === 'mastered' ? ' on' : '') + '">' + lastN + '</span></div>';
  var list = S.map(function (r, i) {
    return '<button type="button" class="lb-row' + (r.me ? ' me' : '') + '" aria-expanded="false">' +
      '<span class="lb-rk">' + (i < 3 ? '<span class="lb-medal m' + (i + 1) + '">' + (i + 1) + '</span>' : i + 1) + '</span>' +
      '<span class="lb-who">' + lbAv(r.look) + '<span class="lb-nm">' + esc(lbName(r)) + (r.me ? '<em>you</em>' : '') + '</span></span>' +
      '<span class="lb-n lb-tot' + (k === 'total' ? ' on' : '') + '" data-k="' + totN + '">' + lbFmt(val(r, 'total')) + '</span>' +
      cs.map(function (c) { return '<span class="lb-n lb-c' + (k === c.id ? ' on' : '') + '" data-k="' + c.code + '" style="--cc:' + col(c) + '">' + lbFmt(val(r, c.id)) + '</span>'; }).join('') +
      '<span class="lb-n lb-m' + (k === 'mastered' ? ' on' : '') + '" data-k="' + lastN + '">' + last(r) + '</span>' +
      '<span class="lb-big">' + (per ? '+' : '') + lbFmt(val(r, k)) + '<small>' + unit + '</small></span>' +
      '<span class="lb-det">' + [[totN, lbFmt(val(r, 'total')) + ' XP', '']].concat(cs.map(function (c) { return [c.code, lbFmt(val(r, c.id)) + ' XP', col(c)]; })).concat([[lastN, last(r) + (per ? ' XP' : ''), '']]).map(function (x) {
        return '<span>' + (x[2] ? '<i style="background:' + x[2] + '"></i>' : '') + x[0] + ' <b>' + x[1] + '</b></span>'; }).join('') + '</span></button>';
  }).join('');
  var what = k === 'total' ? 'XP' : (cs.filter(function (c) { return c.id === k; })[0] || {}).code + ' XP';
  var idle = rest.some(function (r) { return r.me; });
  var none = per && !S.length ? '<p class="lb-none">No duck has earned ' + what + ' ' + per.word + ' yet. Answer a question and the top spot is yours.</p>' : '';
  var tail = per && rest.length && S.length ? '<p class="lb-rest">' + rest.length + (rest.length === 1 ? ' more duck hasn\'t' : ' more ducks haven\'t') + ' earned ' + what + ' ' + per.word + ' yet' +
    (idle ? ', including yours. Answer a question to get on the board.' : '.') + '</p>' : '';
  return intro + chips + pod + (S.length ? '<div class="lb-tab" style="--nc:' + cs.length + '">' + head + list + '</div>' : none) + tail;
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
function lbAxis(max) {   /* a ceiling just above the top line, in 3 to 5 round steps */
  var best = null;
  [1, 2, 2.5, 5].forEach(function (f) { for (var e = 0; e < 8; e++) { var st = f * Math.pow(10, e), k = Math.ceil(max * 1.03 / st); if (k >= 3 && k <= 5 && (!best || k * st < best.top)) best = { step: st, top: k * st }; } });
  return best || { step: 1, top: Math.max(3, Math.ceil(max)) };
}
function lbK(v) { return v >= 1000 ? (v / 1000).toLocaleString('en-CA', { maximumFractionDigits: 1 }) + 'k' : String(v); }
/* everything the chart and its pointer handling share: days shown, each duck's line, scales */
function lbGeo(rows, W) {
  var all = lbDays(LB_TERM0, dayKey()), ck = LB.course === 'all' ? 't' : LB.course, keys, ser, per = null;
  if (LB.range === 'term') keys = all;   /* from the first day of term */
  else if (LB.range === 'week' || LB.range === 'day') {   /* XP earned since Monday (or midnight): every line starts at 0 the night before */
    per = lbPeriod(LB.range); var i0 = all.indexOf(per.from) - 1;
    keys = all.slice(Math.max(0, i0));
    ser = rows.map(function (r) {   /* same rule as the tabs: no history from before the period, no line */
      var f = lbSeries(r, all, ck), b = i0 >= 0 ? f[i0] : null;
      return keys.map(function (k, j) { return b == null || f[i0 + j] == null ? null : Math.max(0, f[i0 + j] - b); });
    });
  }
  else {   /* the whole term, but starting a few days before anyone had any XP, so the left isn't empty */
    var first = all.length - 1;
    rows.forEach(function (r) { var s = lbSeries(r, all, ck); for (var i = 0; i < s.length; i++) if (s[i] > 0) { if (i < first) first = i; break; } });
    keys = all.slice(Math.max(0, Math.min(first - 3, all.length - 30)));
  }
  ser = ser || rows.map(function (r) { return lbSeries(r, keys, ck); }); var max = 0, me = -1;
  ser.forEach(function (sr) { sr.forEach(function (v) { if (v > max) max = v; }); });
  rows.forEach(function (r, i) { if (r.me) me = i; });
  W = Math.max(300, Math.min(960, W));
  var small = W < 560, ax = lbAxis(Math.max(max, 10)), last = keys.length - 1, n = per && LB.range === 'week' ? 8 : keys.length;   /* the week's axis runs to Sunday */
  var g = { keys: keys, ser: ser, ck: ck, me: me, n: n, last: last, per: per, W: W, small: small, step: ax.step, top: ax.top,
    H: small ? Math.round(Math.max(260, Math.min(340, W * 0.82))) : Math.round(Math.max(300, Math.min(400, W * 0.42))),
    pl: 38, pr: small ? 30 : 150, pt: 16, pb: 30 };
  g.X = function (i) { return g.pl + (n > 1 ? i / (n - 1) : 0) * (g.W - g.pl - g.pr); };
  g.Y = function (v) { return g.pt + (1 - v / g.top) * (g.H - g.pt - g.pb); };
  return g;
}
/* a smooth line that never overshoots (monotone cubic), so a flat day stays flat and XP never seems to drop */
function lbCurve(g, sr) {
  var P = []; sr.forEach(function (v, i) { if (v != null) P.push([g.X(i), g.Y(v)]); });
  if (!P.length) return '';
  if (P.length < 3) return P.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('');
  var m = [], d = [], k;
  for (k = 0; k < P.length - 1; k++) d.push((P[k + 1][1] - P[k][1]) / (P[k + 1][0] - P[k][0]));
  m.push(d[0]); for (k = 1; k < P.length - 1; k++) m.push(d[k - 1] * d[k] <= 0 ? 0 : (d[k - 1] + d[k]) / 2); m.push(d[d.length - 1]);
  for (k = 0; k < d.length; k++) { if (d[k] === 0) { m[k] = m[k + 1] = 0; continue; } var a = m[k] / d[k], b = m[k + 1] / d[k], h = a * a + b * b; if (h > 9) { var t = 3 / Math.sqrt(h); m[k] = t * a * d[k]; m[k + 1] = t * b * d[k]; } }
  var out = 'M' + P[0][0].toFixed(1) + ' ' + P[0][1].toFixed(1);
  for (k = 0; k < P.length - 1; k++) { var dx = (P[k + 1][0] - P[k][0]) / 3;
    out += 'C' + (P[k][0] + dx).toFixed(1) + ' ' + (P[k][1] + m[k] * dx).toFixed(1) + ' ' + (P[k + 1][0] - dx).toFixed(1) + ' ' + (P[k + 1][1] - m[k + 1] * dx).toFixed(1) + ' ' + P[k + 1][0].toFixed(1) + ' ' + P[k + 1][1].toFixed(1); }
  return out;
}
function lbProgHTML(rows, W) {
  if (LB.range === 'day') return lbDayHTML(rows);
  var cs = sortedCourses(), g = lbGeo(rows, W), ser = g.ser, n = g.last + 1, me = g.me, X = g.X, Y = g.Y, W2 = g.W, H = g.H, x0 = g.pl, x1 = g.W - g.pr, yb = g.H - g.pb;
  var f1 = function (v) { return v.toFixed(1); }, grid = '';
  for (var v = 0; v <= g.top + 1e-9; v += g.step) grid += '<line x1="' + x0 + '" x2="' + x1 + '" y1="' + f1(Y(v)) + '" y2="' + f1(Y(v)) + '" class="lb-gl' + (v ? '' : ' base') + '"/><text x="' + (x0 - 8) + '" y="' + f1(Y(v) + 4) + '" class="lb-yt">' + lbK(v) + '</text>';
  var weekly = g.keys.length <= 45, lastLab = -99, wkv = !!g.per, xk = g.keys.slice();
  if (wkv) for (var j = xk.length; j < g.n; j++) { var nd = new Date(xk[j - 1] + 'T12:00:00'); nd.setDate(nd.getDate() + 1); xk.push(dayKey(nd)); }
  xk.forEach(function (k, i) {   /* months, or Mondays when the range is short, or every day of this week */
    var d = new Date(k + 'T12:00:00'), lab = wkv ? (i ? d.toLocaleDateString('en-CA', { weekday: 'short' }) : '') : weekly ? (d.getDay() === 1 ? d.toLocaleDateString('en-CA', { month: 'short', day: 'numeric' }) : '') : (d.getDate() === 1 ? d.toLocaleDateString('en-CA', { month: 'short' }) : '');
    if (!lab || X(i) - lastLab < (wkv ? 20 : g.small ? 46 : 60) || X(i) > x1 - (wkv ? 0 : 14)) return; lastLab = X(i);
    grid += '<line x1="' + f1(X(i)) + '" x2="' + f1(X(i)) + '" y1="' + yb + '" y2="' + (yb + 5) + '" class="lb-tick"/><text x="' + f1(X(i)) + '" y="' + (H - 8) + '" class="lb-xt">' + lab + '</text>';
  });
  /* the top three other ducks get a name at the end of their line (wide screens), the rest stay faint */
  var order = rows.map(function (r, i) { return i; }).filter(function (i) { return i !== me && ser[i][n - 1] != null; }).sort(function (a, b) { return (ser[b][n - 1] || 0) - (ser[a][n - 1] || 0); });
  var tops = g.small ? [] : order.slice(0, 3), lines = '';
  rows.forEach(function (r, i) { if (i === me || tops.indexOf(i) >= 0) return; lines += '<path class="lb-ln" data-i="' + i + '" d="' + lbCurve(g, ser[i]) + '" style="--lc:' + lbDark(r.look) + '"/>'; });
  tops.forEach(function (i) { lines += '<path class="lb-ln top" data-i="' + i + '" d="' + lbCurve(g, ser[i]) + '" style="--lc:' + lbDark(rows[i].look) + '"/>'; });
  var labs = tops.map(function (i, k) { return { i: i, y: Y(ser[i][n - 1]), t: '#' + (k + 1 + (me >= 0 && (ser[me][n - 1] || 0) > (ser[i][n - 1] || 0) ? 1 : 0)) + ' ' + lbName(rows[i]), v: ser[i][n - 1] }; });
  if (me >= 0 && ser[me][n - 1] != null) {
    var col = lbDark(rows[me].look), ms = ser[me], c = lbCurve(g, ms), fi = 0; while (ms[fi] == null) fi++;
    lines += '<defs><linearGradient id="lb-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="' + col + '" stop-opacity=".22"/><stop offset="1" stop-color="' + col + '" stop-opacity="0"/></linearGradient></defs>' +
      '<path class="lb-area" d="' + c + 'L' + f1(X(n - 1)) + ' ' + yb + 'L' + f1(X(fi)) + ' ' + yb + 'Z" fill="url(#lb-fill)"/>' +
      '<path class="lb-ln me" data-i="' + me + '" d="' + c + '" style="--lc:' + col + '"/>' +
      '<circle cx="' + f1(X(n - 1)) + '" cy="' + f1(Y(ms[n - 1])) + '" r="5" class="lb-dot" style="fill:' + col + '"/>';
    labs.push({ i: me, y: Y(ms[n - 1]), t: 'You', v: ms[n - 1], me: true });
  }
  /* end labels: kept 20px apart and inside the plot */
  var tags = '';
  if (!g.small) {
    labs.sort(function (a, b) { return a.y - b.y; });
    labs.forEach(function (l, k) { l.ly = Math.max(l.y, k ? labs[k - 1].ly + (labs[k - 1].me || l.me ? 30 : 20) : g.pt + 6); });
    for (var k = labs.length - 1; k >= 0; k--) { var lim = k === labs.length - 1 ? yb - 4 : labs[k + 1].ly - (labs[k + 1].me || labs[k].me ? 30 : 20); if (labs[k].ly > lim) labs[k].ly = lim; }
    labs.forEach(function (l) {
      var ex = X(n - 1), lx = ex + 12;
      if (Math.abs(l.ly - l.y) > 2) tags += '<path class="lb-lead" d="M' + f1(ex + 4) + ' ' + f1(l.y) + 'L' + f1(lx - 3) + ' ' + f1(l.ly) + '"/>';
      tags += l.me
        ? birdSVG(rows[me].look).replace('<svg ', '<svg x="' + f1(lx - 2) + '" y="' + f1(l.ly - 17) + '" width="26" height="31" ') + '<text class="lb-tag me" x="' + f1(lx + 26) + '" y="' + f1(l.ly - 1) + '">You</text><text class="lb-tag v" x="' + f1(lx + 26) + '" y="' + f1(l.ly + 12) + '">' + lbFmt(l.v) + ' XP</text>'
        : '<circle cx="' + f1(lx + 3) + '" cy="' + f1(l.ly) + '" r="4" style="fill:' + lbDark(rows[l.i].look) + '"/><text class="lb-tag" x="' + f1(lx + 12) + '" y="' + f1(l.ly + 4) + '">' + esc(l.t.length > 18 ? l.t.slice(0, 17) + '…' : l.t) + '</text>';
    });
  } else if (me >= 0 && ser[me][n - 1] != null) {
    var ey = Y(ser[me][n - 1]);
    tags += birdSVG(rows[me].look).replace('<svg ', '<svg x="' + f1(X(n - 1) - 12) + '" y="' + f1(Math.max(0, ey - 36)) + '" width="26" height="31" ');
  }
  var chips = '<div class="lb-chips lb-pc"><div class="lb-cs" role="group" aria-label="Course">' + [['all', 'All courses', '']].concat(cs.map(function (c) { return [c.id, c.code, (RINGC[c.hue] || RINGC.c1)[0]]; })).map(function (x) {
    return '<button type="button" class="chip" data-lbc="' + x[0] + '" aria-pressed="' + (LB.course === x[0]) + '">' + (x[2] ? '<i style="background:' + x[2] + '"></i>' : '') + x[1] + '</button>';
  }).join('') + '</div></div>';
  /* where you stand, and how that changed in a week (or, on the week view, since yesterday) */
  var rankAt = function (j) { if (me < 0) return 0; var mine = ser[me][j] || 0, above = 0; ser.forEach(function (sr, i) { if (i !== me && (sr[j] || 0) > mine) above++; }); return above + 1; };
  var wkI = Math.max(0, n - (g.per ? 2 : 8)), now = rankAt(n - 1), wk = rankAt(wkI), mv = wk - now, gain = me < 0 ? 0 : (ser[me][n - 1] || 0) - (ser[me][wkI] || 0);
  var stats = me < 0 ? '<p class="lb-sum">Your duck is hidden, so it isn\'t on the graph.</p>' :
    '<div class="lb-stats"><div><small>' + (g.per ? 'Your XP this week' : 'Your XP') + '</small><b>' + lbFmt(ser[me][n - 1]) + '</b><span>' + (g.ck === 't' ? 'all courses' : esc(CBY[g.ck].code)) + '</span></div>' +
    '<div><small>' + (g.per ? 'Rank this week' : 'Rank') + '</small><b>#' + now + '</b><span>of ' + rows.length + ' ducks</span></div>' +
    '<div><small>' + (g.per ? 'Today' : 'This week') + '</small><b>' + (gain > 0 ? '+' + lbFmt(gain) : '0') + '</b><span class="' + (g.per && !wkI ? '' : mv > 0 ? 'up' : mv < 0 ? 'down' : '') + '">' + (g.per && !wkI ? 'since midnight' : mv > 0 ? '↑ ' + mv + ' place' + (mv === 1 ? '' : 's') : mv < 0 ? '↓ ' + (-mv) + ' place' + (mv === -1 ? '' : 's') : 'same place') + '</span></div></div>';
  if (g.per) stats = '<p class="lb-per"><b>XP earned this week</b> ' + g.per.note + '</p>' + stats;
  return chips + stats + '<div class="lb-chart"><svg viewBox="0 0 ' + W2 + ' ' + H + '" width="' + W2 + '" height="' + H + '" role="img" aria-label="' + (g.ck === 't' ? 'Total XP' : esc(CBY[g.ck].code) + ' XP') + ' over time for every duck">' + grid + lines + tags +
    '<line class="lb-guide" x1="0" x2="0" y1="' + g.pt + '" y2="' + yb + '"/><circle class="lb-hdot" r="4.5" cx="-9" cy="-9"/><circle class="lb-hdot" r="4.5" cx="-9" cy="-9"/><rect class="lb-hit" x="' + x0 + '" y="0" width="' + (x1 - x0) + '" height="' + H + '"/></svg>' +
    '<div class="lb-tip" hidden></div></div>' +
    '<p class="lb-note">Each line is one duck\'s XP ' + (g.per ? 'earned since Monday, ' : '') + 'day by day. ' + (window.matchMedia && matchMedia('(hover: none)').matches ? 'Tap' : 'Hover over') + ' the graph to see whose line is whose.</p>';
}
function lbRngHTML() {
  return '<div class="lb-rng" role="group" aria-label="Time range">' + [['all', 'All time'], ['term', 'This term'], ['week', 'This week'], ['day', 'Today']].map(function (x) {
    return '<button type="button" data-range="' + x[0] + '" aria-pressed="' + (LB.range === x[0]) + '">' + x[1] + '</button>';
  }).join('') + '</div>';
}
/* Today has no day-by-day to draw (one day so far), so it's bars: what each duck has earned since midnight */
function lbDayHTML(rows) {
  var cs = sortedCourses(), ck = LB.course === 'all' ? 'total' : LB.course, per = lbPeriod('day'), yest = new Date(); yest.setDate(yest.getDate() - 1);
  var chips = '<div class="lb-chips lb-pc"><div class="lb-cs" role="group" aria-label="Course">' + [['all', 'All courses', '']].concat(cs.map(function (c) { return [c.id, c.code, (RINGC[c.hue] || RINGC.c1)[0]]; })).map(function (x) {
    return '<button type="button" class="chip" data-lbc="' + x[0] + '" aria-pressed="' + (LB.course === x[0]) + '">' + (x[2] ? '<i style="background:' + x[2] + '"></i>' : '') + x[1] + '</button>';
  }).join('') + '</div></div>';
  var G2 = rows.map(function (r) { return { r: r, v: lbGains(r, per.from)[ck] || 0, y: (function () { var a = lbGains(r, dayKey(yest)), b = lbGains(r, per.from); return Math.max(0, (a[ck] || 0) - (b[ck] || 0)); })() }; });
  var act = G2.filter(function (x) { return x.v > 0; }).sort(function (a, b) { return b.v - a.v || (lbName(a.r) < lbName(b.r) ? -1 : 1); });
  var mine = G2.filter(function (x) { return x.r.me; })[0], top = act.length ? act[0].v : 1, rank = 0;
  act.forEach(function (x, i) { if (x.r.me) rank = i + 1; });
  var what = ck === 'total' ? '' : ' ' + esc(CBY[ck].code);
  var stats = !mine ? '<p class="lb-sum">Your duck is hidden, so it isn\'t on the board.</p>' :
    '<div class="lb-stats"><div><small>Your XP today</small><b>' + lbFmt(mine.v) + '</b><span>' + (ck === 'total' ? 'all courses' : esc(CBY[ck].code)) + '</span></div>' +
    '<div><small>Rank today</small><b>' + (rank ? '#' + rank : '–') + '</b><span>' + (rank ? 'of ' + act.length + ' with XP today' : 'answer a question to get on') + '</span></div>' +
    '<div><small>Yesterday</small><b>' + lbFmt(mine.y) + '</b><span class="' + (mine.v > mine.y ? 'up' : '') + '">' + (mine.v > mine.y ? '↑ beat it by ' + lbFmt(mine.v - mine.y) : mine.y ? lbFmt(mine.y - mine.v + 1) + ' XP to beat it' : 'XP earned') + '</span></div></div>';
  var bars = act.map(function (x, i) {
    return '<div class="lb-bar' + (x.r.me ? ' me' : '') + '"><span class="lb-brk">' + (i + 1) + '</span>' + lbAv(x.r.look) + '<span class="lb-bnm">' + esc(lbName(x.r)) + (x.r.me ? '<em>you</em>' : '') + '</span>' +
      '<span class="lb-btr"><i style="width:' + Math.max(2, Math.round(100 * x.v / top)) + '%;background:' + lbDark(x.r.look) + '"></i></span><b>+' + lbFmt(x.v) + '</b></div>';
  }).join('');
  var rest = G2.length - act.length;
  return chips + '<p class="lb-per"><b>XP earned today</b> ' + per.note + '</p>' + stats +
    (act.length ? '<div class="lb-bars">' + bars + '</div>' : '<p class="lb-none">No duck has earned' + what + ' XP today yet. Answer a question and the top spot is yours.</p>') +
    (act.length && rest ? '<p class="lb-rest">' + rest + (rest === 1 ? ' more duck hasn\'t' : ' more ducks haven\'t') + ' earned' + what + ' XP today yet' + (mine && !mine.v ? ', including yours.' : '.') + '</p>' : '');
}
function lbProgBind(body, rows, draw) {
  body.querySelectorAll('[data-lbc]').forEach(function (b) { b.addEventListener('click', function () { Snd.tap(); LB.course = b.getAttribute('data-lbc'); draw(); }); });
  var svg = body.querySelector('.lb-chart > svg'), tip = body.querySelector('.lb-tip'), guide = body.querySelector('.lb-guide'), box = body.querySelector('.lb-chart');
  if (!svg) return;
  var g = lbGeo(rows, svg.viewBox.baseVal.width), ser = g.ser, lines = [].slice.call(svg.querySelectorAll('.lb-ln')), dots = svg.querySelectorAll(".lb-hdot"), hi = null;
  var at = function (ev) {   /* the duck whose line is closest to the pointer, on the day under it */
    var r = svg.getBoundingClientRect(), sx = g.W / r.width, x = (ev.clientX - r.left) * sx, y = (ev.clientY - r.top) * sx;
    var i = Math.max(0, Math.min(g.last, Math.round((x - g.pl) / (g.W - g.pl - g.pr) * (g.n - 1)))), best = -1, bd = 1e9;
    lines.forEach(function (ln) { var j = +ln.getAttribute('data-i'); if (ser[j][i] == null) return; var dy = Math.abs(g.Y(ser[j][i]) - y); if (dy < bd) { bd = dy; best = j; } });
    return { i: i, j: best };
  };
  var show = function (ev) {
    var a = at(ev); if (a.j < 0) return;
    if (hi !== a.j) { lines.forEach(function (ln) { ln.classList.toggle('hi', +ln.getAttribute('data-i') === a.j); }); hi = a.j; svg.classList.toggle('hov', a.j !== g.me); }
    var hl = svg.querySelector('.lb-ln.hi'); if (hl && !hl.classList.contains('me')) svg.insertBefore(hl, guide);
    var x = g.X(a.i); guide.setAttribute('x1', x); guide.setAttribute('x2', x); guide.classList.add('on');
    var r = rows[a.j], d = new Date(g.keys[a.i] + 'T12:00:00'), v = ser[a.j][a.i];
    dots[0].setAttribute('cx', x); dots[0].setAttribute('cy', g.Y(v)); dots[0].style.fill = lbDark(r.look);
    var mine = g.me >= 0 && a.j !== g.me ? ser[g.me][a.i] : null;
    dots[1].setAttribute('cx', mine == null ? -9 : x); dots[1].setAttribute('cy', mine == null ? -9 : g.Y(mine)); if (g.me >= 0) dots[1].style.fill = lbDark(rows[g.me].look);
    var rank = 1; ser.forEach(function (sr, k) { if (k !== a.j && (sr[a.i] || 0) > v) rank++; });
    tip.innerHTML = lbAv(r.look) + '<span><b>' + esc(lbName(r)) + (r.me ? ' (you)' : '') + '</b>' + (g.per ? '+' : '') + lbFmt(v) + ' XP · #' + rank + (g.per && !a.i ? ' at the start of the week' : ' on ' + d.toLocaleDateString('en-CA', g.per ? { weekday: 'short' } : { month: 'short', day: 'numeric' })) +
      (mine != null ? '<em>You: ' + lbFmt(mine) + ' XP</em>' : '') + '</span>';
    tip.hidden = false;
    var br = box.getBoundingClientRect(), sr2 = svg.getBoundingClientRect(), px = (x / g.W) * sr2.width + (sr2.left - br.left), py = (g.Y(v) / g.W) * sr2.width + (sr2.top - br.top);
    var left = px + 14 + tip.offsetWidth > br.width - 4 ? px - 14 - tip.offsetWidth : px + 14;
    tip.style.left = Math.max(4, left) + 'px'; tip.style.top = Math.max(4, Math.min(br.height - tip.offsetHeight - 4, py - tip.offsetHeight / 2)) + 'px';
  };
  var hide = function () { tip.hidden = true; guide.classList.remove('on'); svg.classList.remove('hov'); [].forEach.call(dots, function (dt) { dt.setAttribute('cx', -9); dt.setAttribute('cy', -9); }); lines.forEach(function (ln) { ln.classList.remove('hi'); }); hi = null; };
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
