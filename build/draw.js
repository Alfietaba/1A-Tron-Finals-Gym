/* ================= INTERACTIVE DRAWING QUESTIONS (type 'draw') =================
   kind 'grid'  : draw an orthographic view on a snap grid with visible and hidden lines. The
                  answer is computed from a voxel model of the part, so it is always consistent
                  with the pictorial and any given views.
   kind 'label' : tap a label, then the numbered spot it belongs to (with no drawing, it matches
                  terms to descriptions)
   kind 'fcf'   : build a feature control frame: symbol, Ø, tolerance, modifier and datums
   kind 'spot'  : tap the right place on a drawing
   Every response is plain JSON, so reviews and mock exams can replay it. */

/* ---------- voxel parts: vox[z] is a list of rows from the back row to the front row, '#' = solid ---------- */
var VOXC = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
function voxModel(q) {
  var hit = VOXC && VOXC.get(q); if (hit) return hit;
  var L = q.vox, H = L.length, D = L[0].length, W = L[0][0].length;
  var m = { W: W, D: D, H: H, f: function (x, y, z) { return x >= 0 && y >= 0 && z >= 0 && x < W && y < D && z < H && L[z][D - 1 - y].charAt(x) === '#'; } };
  if (VOXC) VOXC.set(q, m);
  return m;
}
var VIEW_NAME = { front: 'front', top: 'top', right: 'right side' };
/* Third-angle views as unit segments in (u, v) with v pointing up.
   front: u = x, v = z, looking toward the back. top: u = x, v = y (back at the top), looking down.
   right: u = y (front on the left), v = z, looking toward the left.
   A projected unit segment is a line if some 3D edge lies behind it; it is visible if the first
   such edge is in front of any solid that the sight line passes through, hidden otherwise. */
function viewSegs(m, view) {
  var U, V, N, occ;
  if (view === 'front') { U = m.W; V = m.H; N = m.D; occ = function (u, v, d) { return m.f(u, d, v); }; }
  else if (view === 'top') { U = m.W; V = m.D; N = m.H; occ = function (u, v, d) { return m.f(u, v, m.H - 1 - d); }; }
  else { U = m.D; V = m.H; N = m.W; occ = function (u, v, d) { return m.f(m.W - 1 - d, u, v); }; }
  var vis = [], hid = [];
  function crease(a, b, c, e) { var n = a + b + c + e; return n === 1 || n === 3 || (n === 2 && ((a && e) || (b && c))); }
  function kind(cell) {
    var fb = N, d, seen = 0;
    for (d = 0; d < N; d++) if (cell(d, 0) && cell(d, 1)) { fb = d; break; }
    for (d = 0; d <= N; d++) if (crease(+cell(d - 1, 0), +cell(d - 1, 1), +cell(d, 0), +cell(d, 1))) { if (d <= fb) return 2; seen = 1; }
    return seen;
  }
  var u, v, k;
  for (v = 0; v <= V; v++) for (u = 0; u < U; u++) {
    k = kind(function (d, s) { return occ(u, v - 1 + s, d); });
    if (k) (k === 2 ? vis : hid).push(u + ',' + v + ',' + (u + 1) + ',' + v);
  }
  for (u = 0; u <= U; u++) for (v = 0; v < V; v++) {
    k = kind(function (d, s) { return occ(u - 1 + s, v, d); });
    if (k) (k === 2 ? vis : hid).push(u + ',' + v + ',' + u + ',' + (v + 1));
  }
  return { vis: vis, hid: hid, U: U, V: V };
}
/* join unit segments that line up into longer lines (so dashes run on evenly) */
function mergeUnits(keys) {
  var hz = {}, vt = {}, out = [];
  keys.forEach(function (k) { var a = k.split(',').map(Number); if (a[1] === a[3]) (hz[a[1]] = hz[a[1]] || []).push(Math.min(a[0], a[2])); else if (a[0] === a[2]) (vt[a[0]] = vt[a[0]] || []).push(Math.min(a[1], a[3])); else out.push(a); });
  Object.keys(hz).forEach(function (y) { var xs = hz[y].sort(function (a, b) { return a - b; }), s = xs[0], e = s + 1; for (var i = 1; i <= xs.length; i++) { if (i < xs.length && xs[i] === e) { e++; continue; } out.push([s, +y, e, +y]); if (i < xs.length) { s = xs[i]; e = s + 1; } } });
  Object.keys(vt).forEach(function (x) { var ys = vt[x].sort(function (a, b) { return a - b; }), s = ys[0], e = s + 1; for (var i = 1; i <= ys.length; i++) { if (i < ys.length && ys[i] === e) { e++; continue; } out.push([+x, s, +x, e]); if (i < ys.length) { s = ys[i]; e = s + 1; } } });
  return out;
}
/* a finished view, as a small drawing */
function viewSVG(vs, title) {
  var S = 22, P = 10, W = vs.U * S + 2 * P, Hh = vs.V * S + 2 * P;
  var L = function (a, cls) { return '<line class="' + cls + '" x1="' + (P + a[0] * S) + '" y1="' + (P + (vs.V - a[1]) * S) + '" x2="' + (P + a[2] * S) + '" y2="' + (P + (vs.V - a[3]) * S) + '"/>'; };
  return '<svg class="dw-view" viewBox="0 0 ' + W + ' ' + Hh + '" role="img" aria-label="' + esc(title) + '">' +
    mergeUnits(vs.hid).map(function (a) { return L(a, 'hd'); }).join('') + mergeUnits(vs.vis).map(function (a) { return L(a, 'vs'); }).join('') + '</svg>';
}
/* the part as a shaded isometric pictorial (seen from the front, right and above); faint seams show the unit cubes */
function isoSVG(m) {
  var s = 22, c = Math.cos(Math.PI / 6) * s, hh = 0.5 * s, pts = [], polys = [];
  var P = function (x, y, z) { var r = [(x + y) * c, (x - y) * hh - z * s]; pts.push(r); return r; };
  var cubes = [];
  for (var z = 0; z < m.H; z++) for (var y = 0; y < m.D; y++) for (var x = 0; x < m.W; x++) if (m.f(x, y, z)) cubes.push([x, y, z]);
  cubes.sort(function (a, b) { return (a[0] - a[1] + a[2]) - (b[0] - b[1] + b[2]); });
  var face = function (q4, cls) { polys.push([cls, q4.map(function (p) { return P(p[0], p[1], p[2]); })]); };
  cubes.forEach(function (b) {
    var x = b[0], y = b[1], z = b[2];
    if (!m.f(x, y - 1, z)) face([[x, y, z], [x + 1, y, z], [x + 1, y, z + 1], [x, y, z + 1]], 'iso-f');
    if (!m.f(x + 1, y, z)) face([[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1]], 'iso-r');
    if (!m.f(x, y, z + 1)) face([[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]], 'iso-t');
  });
  var mx = Math.min.apply(null, pts.map(function (p) { return p[0]; })) - 4, my = Math.min.apply(null, pts.map(function (p) { return p[1]; })) - 4;
  var Mx = Math.max.apply(null, pts.map(function (p) { return p[0]; })) + 4, My = Math.max.apply(null, pts.map(function (p) { return p[1]; })) + 4;
  return '<svg class="dw-iso" viewBox="' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' ' + (Mx - mx).toFixed(1) + ' ' + (My - my).toFixed(1) + '" role="img" aria-label="Pictorial of the part, seen from the front, right and above">' +
    polys.map(function (p) { return '<polygon class="' + p[0] + '" points="' + p[1].map(function (r) { return r[0].toFixed(1) + ',' + r[1].toFixed(1); }).join(' ') + '"/>'; }).join('') + '</svg>';
}
function gridAnswer(q) { return viewSegs(voxModel(q), q.view); }
function gridSize(A) { return { GU: Math.max(6, A.U + 3), GV: Math.max(5, A.V + 3) }; }
/* the user's drawing as unit segments in (u, v), v up; anything not on a grid line or 45° stays whole and never matches */
function userUnits(resp, GV) {
  var vis = {}, hid = {};
  ((resp && resp.segs) || []).forEach(function (s) {
    var x1 = s[0], y1 = GV - s[1], x2 = s[2], y2 = GV - s[3], dx = x2 - x1, dy = y2 - y1, n = Math.max(Math.abs(dx), Math.abs(dy));
    var to = s[4] ? hid : vis;
    if (dx && dy && Math.abs(dx) !== Math.abs(dy)) { to[[x1, y1, x2, y2].join(',') + ',odd'] = 1; return; }
    var sx = Math.sign(dx), sy = Math.sign(dy);
    for (var i = 0; i < n; i++) { var a = [x1 + i * sx, y1 + i * sy], b = [x1 + (i + 1) * sx, y1 + (i + 1) * sy]; if (a[0] > b[0] || (a[0] === b[0] && a[1] > b[1])) { var t = a; a = b; b = t; } to[a.concat(b).join(',')] = 1; }
  });
  Object.keys(vis).forEach(function (k) { delete hid[k]; });
  return { vis: Object.keys(vis), hid: Object.keys(hid) };
}
function shiftKey(k, du, dv) { var a = k.split(','); if (a[4]) return k; return [+a[0] + du, +a[1] + dv, +a[2] + du, +a[3] + dv].join(','); }
/* mark a drawing: it may sit anywhere on the grid, so try every shift and keep the best */
function gradeGrid(q, resp) {
  var A = gridAnswer(q), G = gridSize(A), Uu = userUnits(resp, G.GV);
  var av = {}, ah = {}; A.vis.forEach(function (k) { av[k] = 1; }); A.hid.forEach(function (k) { ah[k] = 1; });
  var total = A.vis.length + A.hid.length, drawn = Uu.vis.length + Uu.hid.length, best = { frac: 0, du: 0, dv: 0, good: 0 };
  if (!drawn) return { ok: false, frac: 0, grid: best };
  for (var du = -G.GU; du <= G.GU; du++) for (var dv = -G.GV; dv <= G.GV; dv++) {
    var good = 0;
    Uu.vis.forEach(function (k) { if (av[shiftKey(k, du, dv)]) good++; });
    Uu.hid.forEach(function (k) { if (ah[shiftKey(k, du, dv)]) good++; });
    var f = good / (total + drawn - good);
    if (f > best.frac) best = { frac: f, du: du, dv: dv, good: good };
  }
  var ok = best.good === total && drawn === total;
  return { ok: ok, frac: ok ? 1 : Math.round(best.frac * 0.9 * 100) / 100, grid: best };
}

/* ---------- GD&T ---------- */
var GDT = [['straight', 'Straightness'], ['flat', 'Flatness'], ['circ', 'Circularity'], ['cyl', 'Cylindricity'], ['profl', 'Profile of a line'], ['profs', 'Profile of a surface'], ['angle', 'Angularity'],
  ['perp', 'Perpendicularity'], ['par', 'Parallelism'], ['pos', 'Position'], ['conc', 'Concentricity'], ['sym', 'Symmetry'], ['runout', 'Circular runout'], ['trunout', 'Total runout']];
var GDT_D = { straight: 'M3 12h18', flat: 'M7.5 17l3-10h10l-3 10z', circ: 'M12 5a7 7 0 1 0 0.01 0z', cyl: 'M12 6.5a5.5 5.5 0 1 0 0.01 0z M3.5 20L9 4 M15 20L20.5 4', profl: 'M3 17a9 9 0 0 1 18 0',
  profs: 'M3 17a9 9 0 0 1 18 0z', angle: 'M3 19h18 M3 19L17 6', perp: 'M3 20h18 M12 20V4', par: 'M6 20L12 4 M12 20L18 4', pos: 'M12 7a5 5 0 1 0 0.01 0z M12 3v18 M3 12h18',
  conc: 'M12 4a8 8 0 1 0 0.01 0z M12 8a4 4 0 1 0 0.01 0z', sym: 'M3 12h18 M6.5 7h11 M6.5 17h11', runout: 'M5 19L17 7 M11 7h6v6', trunout: 'M3 20h18 M5 17L13 9 M8.5 9H13v4.5 M11 17L19 9 M14.5 9H19v4.5' };
function gdtName(k) { for (var i = 0; i < GDT.length; i++) if (GDT[i][0] === k) return GDT[i][1]; return ''; }
function gdtIcon(k) { return '<svg class="gdt" viewBox="0 0 24 24" aria-hidden="true"><path d="' + (GDT_D[k] || '') + '"/></svg>'; }
function fcfHTML(f, cls) {
  var dat = (f.dat || []).filter(Boolean);
  return '<span class="fcf' + (cls ? ' ' + cls : '') + '" role="img" aria-label="' + esc(fcfSay(f)) + '"><span class="c sy">' + (f.sym ? gdtIcon(f.sym) : '<span class="q">?</span>') + '</span>' +
    '<span class="c tl">' + (f.dia ? 'Ø' : '') + (String(f.tol || '').trim() ? esc(String(f.tol).trim()) : '<span class="q">tol</span>') + (f.mod ? '<span class="md">' + f.mod + '</span>' : '') + '</span>' +
    dat.map(function (d) { return '<span class="c dt">' + d + '</span>'; }).join('') + '</span>';
}
function fcfSay(f) {
  var dat = (f.dat || []).filter(Boolean);
  return (f.sym ? gdtName(f.sym) : 'No symbol') + ', ' + (f.dia ? 'diameter ' : '') + (String(f.tol || '').trim() || 'no tolerance') + (f.mod === 'M' ? ' at MMC' : f.mod === 'L' ? ' at LMC' : '') + (dat.length ? ', datums ' + dat.join(', ') : ', no datums');
}
function fcfFields(q, r) {
  r = r || {};
  var a = q.ans, rd = (r.dat || []).filter(Boolean).join(''), ad = (a.dat || []).join('');
  var tn = parseFloat(String(r.tol || '').replace(',', '.'));
  return [r.sym === a.sym, !!r.dia === !!a.dia, !isNaN(tn) && Math.abs(tn - parseFloat(a.tol)) < 1e-9, (r.mod || '') === (a.mod || ''), rd === ad];
}

/* ---------- marking, answers, blanks ---------- */
/* a palette (q.palette) is a fixed set of reusable chips, like a toolbar of every SolidWorks feature or mate; it must contain every answer */
function drawPool(q) { return q.palette ? q.palette.slice() : q.targets.map(function (t) { return t[t.length - 1]; }).concat(q.extra || []); }
function gradeDraw(q, resp) {
  if (q.kind === 'grid') return gradeGrid(q, resp);
  if (q.kind === 'label') {
    var pool = drawPool(q), map = (resp && resp.map) || [], hits = q.targets.map(function (t, i) { return map[i] != null && pool[map[i]] === t[t.length - 1]; });
    var n = hits.filter(Boolean).length;
    return { ok: n === q.targets.length, frac: n / q.targets.length, hits: hits };
  }
  if (q.kind === 'fcf') {
    var F = fcfFields(q, resp), m = F.filter(Boolean).length;
    if (!resp || (!resp.sym && !String(resp.tol || '').trim())) return { ok: false, frac: 0, fields: F.map(function () { return false; }) };   /* an untouched frame earns nothing */
    return { ok: m === F.length, frac: m / F.length, fields: F };
  }
  if (q.kind === 'spot') { var ok = !!resp && resp.pick === q.a; return { ok: ok, frac: ok ? 1 : 0 }; }
  return { ok: false, frac: 0 };
}
function drawEmpty(q) {
  if (q.kind === 'grid') return { segs: [] };
  if (q.kind === 'label') return { map: q.targets.map(function () { return null; }) };
  if (q.kind === 'fcf') return { sym: null, dia: false, tol: '', mod: '', dat: ['', '', ''] };
  return { pick: null };
}
function drawAnswer(q) {
  if (q.kind === 'grid') {
    var A = gridAnswer(q), G = gridSize(A), segs = [];
    A.vis.concat(A.hid).forEach(function (k, i) { var a = k.split(',').map(Number); segs.push([a[0] + 1, G.GV - (a[1] + 1), a[2] + 1, G.GV - (a[3] + 1), i >= A.vis.length ? 1 : 0]); });
    return { segs: segs };
  }
  if (q.kind === 'label') { var pl = drawPool(q); return { map: q.targets.map(function (t) { return pl.indexOf(t[t.length - 1]); }) }; }
  if (q.kind === 'fcf') { var d = (q.ans.dat || []).slice(); while (d.length < 3) d.push(''); return { sym: q.ans.sym, dia: !!q.ans.dia, tol: String(q.ans.tol), mod: q.ans.mod || '', dat: d }; }
  return { pick: q.a };
}
function drawAnswered(q, r) {
  if (!r) return false;
  if (q.kind === 'grid') return !!(r.segs && r.segs.length);
  if (q.kind === 'label') return !!(r.map && r.map.some(function (v) { return v != null; }));
  if (q.kind === 'fcf') return !!(r.sym || String(r.tol || '').trim());
  return r.pick != null;
}
function drawXP(q) { return q.kind === 'grid' ? 30 : q.kind === 'label' ? 10 + 5 * q.targets.length : 20; }

/* ---------- the card ---------- */
function drawCard(q, o, body, api, st, mode) {
  body.appendChild(h('div', 'qtext', fmt(q.q)));
  if (!st.resp) st.resp = drawEmpty(q);
  var R = st.resp, fire = function () { if (api.onChange) api.onChange(); };
  var hintSlot = function () {
    if (mode === 'practice' && q.hint) {
      var hb = h('button', 'link hint-btn', 'Need a hint?'); hb.type = 'button';
      hb.addEventListener('click', function () { api.hinted = true; hb.replaceWith(h('div', 'hint-box', fmt(q.hint))); });
      body.appendChild(hb);
    }
  };
  var feedback = function (res, giveUp, extra) {
    var head = res.ok ? PRAISE[Math.floor(Math.random() * PRAISE.length)] : giveUp ? 'Here is the answer.' : res.frac > 0 ? 'Partly right.' : 'Not quite.';
    body.appendChild(fbBox(res.ok ? 1 : res.frac > 0 && !giveUp ? 0.5 : 0, head, (extra || '') + (q.why ? '<div style="margin-top:.45rem">' + fmt(q.why) + '</div>' : '')));
  };

  if (q.kind === 'grid') {
    var m = voxModel(q), A = gridAnswer(q), G = gridSize(A), CS = 34, PAD = 14;
    var giv = h('div', 'dw-givens');
    (q.show || ['iso']).forEach(function (k) {
      var fig = h('figure', 'dw-given');
      fig.innerHTML = (k === 'iso' ? isoSVG(m) : viewSVG(viewSegs(m, k), VIEW_NAME[k] + ' view')) + '<figcaption>' + (k === 'iso' ? 'Pictorial' : cap(VIEW_NAME[k]) + ' view') + '</figcaption>';
      giv.appendChild(fig);
    });
    body.appendChild(giv);
    var tool = st.tool || 'v', start = null, cur = [1, 1], hover = null, mark = null;
    var tools = h('div', 'dw-tools', '<div class="dw-seg" role="radiogroup" aria-label="Pen">' +
      '<button type="button" data-tool="v" role="radio"><svg viewBox="0 0 24 8" aria-hidden="true"><line x1="1" y1="4" x2="23" y2="4" class="vs"/></svg>Visible</button>' +
      '<button type="button" data-tool="h" role="radio"><svg viewBox="0 0 24 8" aria-hidden="true"><line x1="1" y1="4" x2="23" y2="4" class="hd"/></svg>Hidden</button>' +
      '<button type="button" data-tool="e" role="radio">Erase</button></div>' +
      '<span class="dw-acts"><button type="button" class="link" data-act="undo">Undo</button><button type="button" class="link" data-act="clear">Clear</button></span>');
    body.appendChild(tools);
    var W = (G.GU) * CS + 2 * PAD, Hh = (G.GV) * CS + 2 * PAD;
    var cv = h('div', 'dw-canvas');
    cv.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + Hh + '" tabindex="0" role="application" aria-label="Drawing grid, ' + (G.GU + 1) + ' by ' + (G.GV + 1) + ' dots. Arrow keys move, Enter places a point, Escape ends the line, Backspace undoes."></svg>';
    body.appendChild(cv);
    var svg = cv.firstChild;
    body.appendChild(h('div', 'fmt-hint', 'Tap a dot, then the next corner: each tap carries the line on. Tap the last dot again to stop. One square is one unit; draw it anywhere on the grid.'));
    var X = function (gx) { return PAD + gx * CS; }, Y = function (gy) { return PAD + gy * CS; };
    var paint = function () {
      var s = '';
      for (var gy = 0; gy <= G.GV; gy++) for (var gx = 0; gx <= G.GU; gx++) s += '<circle class="dot" cx="' + X(gx) + '" cy="' + Y(gy) + '" r="2.3"/>';
      if (mark) {   /* after marking: the right view in faint, then the drawing coloured by unit */
        var off = mark.off, toG = function (k) { var a = k.split(',').map(Number); return [a[0] - off[0], G.GV - (a[1] - off[1]), a[2] - off[0], G.GV - (a[3] - off[1])]; };
        mark.miss.forEach(function (it) { var a = toG(it[0]); s += '<line class="ms' + (it[1] ? ' hd' : '') + '" x1="' + X(a[0]) + '" y1="' + Y(a[1]) + '" x2="' + X(a[2]) + '" y2="' + Y(a[3]) + '"/>'; });
        mark.units.forEach(function (it) { var a = it[0].split(',').map(Number); if (a[4] === undefined && it[0].indexOf('odd') < 0) s += '<line class="' + (it[1] ? 'hd ' : 'vs ') + (it[2] ? 'ok' : 'no') + '" x1="' + X(a[0]) + '" y1="' + Y(G.GV - a[1]) + '" x2="' + X(a[2]) + '" y2="' + Y(G.GV - a[3]) + '"/>'; });
        R.segs.forEach(function (sg) { var dx = sg[2] - sg[0], dy = sg[3] - sg[1]; if (dx && dy && Math.abs(dx) !== Math.abs(dy)) s += '<line class="vs no' + (sg[4] ? ' hd' : '') + '" x1="' + X(sg[0]) + '" y1="' + Y(sg[1]) + '" x2="' + X(sg[2]) + '" y2="' + Y(sg[3]) + '"/>'; });
      } else R.segs.forEach(function (sg) { s += '<line class="' + (sg[4] ? 'hd' : 'vs') + '" x1="' + X(sg[0]) + '" y1="' + Y(sg[1]) + '" x2="' + X(sg[2]) + '" y2="' + Y(sg[3]) + '"/>'; });
      if (!api.locked) {
        if (start && hover && (hover[0] !== start[0] || hover[1] !== start[1]) && tool !== 'e') s += '<line class="pv' + (tool === 'h' ? ' hd' : '') + '" x1="' + X(start[0]) + '" y1="' + Y(start[1]) + '" x2="' + X(hover[0]) + '" y2="' + Y(hover[1]) + '"/>';
        if (start) s += '<circle class="st" cx="' + X(start[0]) + '" cy="' + Y(start[1]) + '" r="7"/>';
        if (svg === document.activeElement) s += '<circle class="cur" cx="' + X(cur[0]) + '" cy="' + Y(cur[1]) + '" r="10"/>';
      }
      svg.innerHTML = s;
      tools.querySelectorAll('[data-tool]').forEach(function (b) { var on = b.getAttribute('data-tool') === tool; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); b.disabled = api.locked; });
      tools.querySelectorAll('[data-act]').forEach(function (b) { b.disabled = api.locked || !R.segs.length; });
    };
    var snap = function (ev) {
      var r = svg.getBoundingClientRect(), sx = (ev.clientX - r.left) / r.width * W, sy = (ev.clientY - r.top) / r.height * Hh;
      return { g: [Math.max(0, Math.min(G.GU, Math.round((sx - PAD) / CS))), Math.max(0, Math.min(G.GV, Math.round((sy - PAD) / CS)))], sx: sx, sy: sy };
    };
    var nearSeg = function (sx, sy) {
      var best = -1, bd = CS * 0.42;
      R.segs.forEach(function (sg, i) {
        var ax = X(sg[0]), ay = Y(sg[1]), bx = X(sg[2]), by = Y(sg[3]), dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy, t = L2 ? Math.max(0, Math.min(1, ((sx - ax) * dx + (sy - ay) * dy) / L2)) : 0;
        var d = Math.hypot(sx - (ax + t * dx), sy - (ay + t * dy)); if (d < bd) { bd = d; best = i; }
      });
      return best;
    };
    var place = function (g) {
      if (tool === 'e') return;
      if (!start) { start = g; Snd.tap(); }
      else if (g[0] === start[0] && g[1] === start[1]) start = null;
      else { R.segs.push([start[0], start[1], g[0], g[1], tool === 'h' ? 1 : 0]); start = g; Snd.tap(); fire(); }
      paint();
    };
    svg.addEventListener('pointerdown', function (ev) {
      if (api.locked) return;
      ev.preventDefault(); svg.focus({ preventScroll: true });
      var p = snap(ev); cur = p.g;
      if (tool === 'e') { var i = nearSeg(p.sx, p.sy); if (i >= 0) { R.segs.splice(i, 1); Snd.tap(); fire(); } paint(); return; }
      place(p.g);
    });
    svg.addEventListener('pointermove', function (ev) { if (api.locked || !start || ev.pointerType === 'touch') return; var g = snap(ev).g; if (!hover || g[0] !== hover[0] || g[1] !== hover[1]) { hover = g; paint(); } });
    svg.addEventListener('pointerleave', function () { if (hover) { hover = null; paint(); } });
    svg.addEventListener('focus', paint); svg.addEventListener('blur', paint);
    svg.addEventListener('keydown', function (ev) {
      if (api.locked) return;
      var k = ev.key, mv = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k];
      if (mv) { cur = [Math.max(0, Math.min(G.GU, cur[0] + mv[0])), Math.max(0, Math.min(G.GV, cur[1] + mv[1]))]; hover = cur; paint(); ev.preventDefault(); return; }
      if (k === 'Enter' || k === ' ') { ev.preventDefault(); if (tool === 'e') { var i = nearSeg(X(cur[0]), Y(cur[1])); if (i >= 0) { R.segs.splice(i, 1); fire(); } paint(); } else place(cur); return; }
      if (k === 'Escape') { start = null; paint(); return; }
      if (k === 'Backspace') { ev.preventDefault(); R.segs.pop(); start = null; fire(); paint(); return; }
      if (k === 'h' || k === 'v' || k === 'e') { tool = st.tool = k; start = null; paint(); }
    });
    tools.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || api.locked) return;
      if (b.hasAttribute('data-tool')) { tool = st.tool = b.getAttribute('data-tool'); start = null; Snd.tap(); }
      else if (b.getAttribute('data-act') === 'undo') { R.segs.pop(); start = null; fire(); }
      else if (b.getAttribute('data-act') === 'clear') { R.segs.length = 0; start = null; fire(); }
      paint();
    });
    paint();
    hintSlot();
    api.canSubmit = function () { return R.segs.length > 0; };
    api.reveal = function (res, giveUp) {
      api.locked = true; start = null;
      if (giveUp) { R.segs = []; st.resp = R; }
      var gr = res.grid || gradeGrid(q, R).grid, off = [gr.du, gr.dv], Uu = userUnits(R, G.GV);
      var av = {}, ah = {}; A.vis.forEach(function (k) { av[k] = 1; }); A.hid.forEach(function (k) { ah[k] = 1; });
      var units = [], got = {};
      Uu.vis.forEach(function (k) { var s2 = shiftKey(k, off[0], off[1]), ok = !!av[s2]; if (ok) got[s2] = 1; units.push([k, 0, ok]); });
      Uu.hid.forEach(function (k) { var s2 = shiftKey(k, off[0], off[1]), ok = !!ah[s2]; if (ok) got[s2] = 1; units.push([k, 1, ok]); });
      var miss = A.vis.filter(function (k) { return !got[k]; }).map(function (k) { return [k, 0]; }).concat(A.hid.filter(function (k) { return !got[k]; }).map(function (k) { return [k, 1]; }));
      if (!R.segs.length) {   /* nothing drawn: centre the answer on the grid */
        off = [-Math.floor((G.GU - A.U) / 2), -Math.floor((G.GV - A.V) / 2)];
      }
      mark = { off: off, units: units, miss: miss };
      paint();
      var have = units.filter(function (u) { return u[2]; }).length, total = A.vis.length + A.hid.length;
      feedback(res, giveUp, '<span class="ans-lab">The ' + VIEW_NAME[q.view] + ' view</span><div class="dw-key"><span><i class="k-ok"></i>right</span><span><i class="k-no"></i>wrong or extra</span><span><i class="k-ms"></i>missing</span></div>' +
        viewSVG(A, 'The correct ' + VIEW_NAME[q.view] + ' view') + (giveUp || res.ok ? '' : '<div class="muted" style="font-size:.88rem;margin-top:.3rem">' + have + ' of ' + total + ' unit lengths right' + (R.segs.length && units.length > have ? ', ' + (units.length - have) + ' extra or the wrong line type' : '') + '.</div>'));
    };
    return;
  }

  if (q.kind === 'label') {
    var pool = drawPool(q);
    var reuse = !!q.palette;   /* palette chips stay in the bank after use */
    var ids = function (n) { var a = []; for (var k = 0; k < n; k++) a.push(k); return a; };
    /* the word bank is shuffled, except a plain True / False pair */
    if (!st.order || st.order.length !== pool.length) st.order = pool.join('|') === 'True|False' ? ids(pool.length) : shuffle(ids(pool.length));
    var armChip = null, armSlot = null, marks = null, hasFig = !!q.svg;
    /* the rows are shuffled too, unless they are numbered (pins on a picture, "1." or "(1)" blanks) or must stay in order (q.inOrder: steps of one procedure) */
    var numbered = hasFig || q.targets.every(function (t) { return /^\s*(\d+[.)]|\(\d+\)|blank \(\d+\)|step \d+)/i.test(String(t[0]).replace(/<[^>]+>/g, '')); });
    if (!st.rows || st.rows.length !== q.targets.length) st.rows = numbered || q.inOrder ? ids(q.targets.length) : shuffle(ids(q.targets.length));

    /* only two answers (True / False, Belts / Chains...): drag each item into one of two boxes instead of using a two-word bank */
    if (!hasFig && pool.length === 2) {
      var armI = null, smk = null, sdrag = null, sdragged = false, plainOf = function (i) { var t = String(q.targets[i][0]).replace(/<[^>]+>/g, ''); return t.length > 60 ? t.slice(0, 57) + '…' : t; };
      body.appendChild(h('div', 'pf-lab sr-lab', 'Drag each one into the right box, or tap it and then the box'));
      var tray = h('div', 'sr-tray'), bins = h('div', 'sr-bins'); tray.setAttribute('data-bin', 'tray');
      body.appendChild(tray); body.appendChild(bins);
      var itemH = function (i) {
        var cls = 'sr-item' + (armI === i ? ' arm' : '') + (sdrag && sdrag.on && sdrag.i === i ? ' lift' : '') + (smk ? (smk[i] ? ' ok' : ' no') : '');
        return '<button type="button" class="' + cls + '" data-item="' + i + '"' + (api.locked ? ' disabled' : '') + ' aria-pressed="' + (armI === i) + '">' + fmt(q.targets[i][0]) +
          (smk && !smk[i] ? '<span class="sr-fix">' + fmt(q.targets[i][1]) + '</span>' : '') + '</button>';
      };
      var paintS = function () {
        var left = st.rows.filter(function (i) { return R.map[i] == null; });
        tray.innerHTML = left.map(itemH).join('') || (api.locked ? '' : '<span class="sr-ph">All sorted. Drag one back here to take it out.</span>');
        tray.classList.toggle('empty', !left.length); tray.hidden = api.locked && !left.length;
        bins.innerHTML = st.order.map(function (pi) {
          var mine = st.rows.filter(function (i) { return R.map[i] === pi; });
          return '<div class="sr-bin" data-bin="' + pi + '"><button type="button" class="sr-head" data-bin="' + pi + '"' + (api.locked ? ' disabled' : '') + '>' + fmt(pool[pi]) + '</button>' +
            mine.map(itemH).join('') + (mine.length || api.locked ? '' : '<span class="sr-ph">' + (armI != null ? 'Tap to put it here' : 'Drop here') + '</span>') + '</div>';
        }).join('');
        bins.classList.toggle('ready', armI != null);
      };
      var place = function (i, bin) { R.map[i] = bin === 'tray' ? null : +bin; armI = null; Snd.tap(); fire(); paintS(); };
      body.addEventListener('click', function (ev) {
        if (sdragged) { sdragged = false; return; }
        if (api.locked) return;
        var it = ev.target.closest('[data-item]'), bn = ev.target.closest('[data-bin]');
        if (it) { var i = +it.getAttribute('data-item'); armI = armI === i ? null : i; Snd.tap(); paintS(); return; }
        if (bn && armI != null) place(armI, bn.getAttribute('data-bin'));
      });
      /* dragging: a mouse picks an item up as soon as it moves; a finger holds still for a moment first, so swiping over the items still scrolls the page */
      var sAt = function (x, y) { var el = document.elementFromPoint(x, y); el = el && el.closest('[data-bin]'); return el && body.contains(el) ? el.getAttribute('data-bin') : null; };
      var sMark = function (b) {
        body.querySelectorAll('.sr-bin.drop, .sr-tray.drop').forEach(function (e) { e.classList.remove('drop'); });
        var el = b == null ? null : b === 'tray' ? tray : bins.querySelector('.sr-bin[data-bin="' + b + '"]'); if (el) el.classList.add('drop');
      };
      var sScroll = function () {
        if (!sdrag || !sdrag.on) return;
        var y = sdrag.y, v = y < 70 ? -Math.ceil((70 - y) / 4) : y > innerHeight - 70 ? Math.ceil((y - innerHeight + 70) / 4) : 0;
        if (v) { window.scrollBy(0, v); sMark(sAt(sdrag.x, y)); }
        sdrag.raf = requestAnimationFrame(sScroll);
      };
      var sLift = function () {
        if (!sdrag || sdrag.on) return;
        sdrag.on = true; armI = null;
        /* no repaint here: on a phone the touch keeps reporting to the item it started on, so it must stay in the page */
        body.querySelectorAll('.sr-item.arm').forEach(function (e) { e.classList.remove('arm'); });
        var el = body.querySelector('[data-item="' + sdrag.i + '"]'); if (el) el.classList.add('lift');
        sdrag.ghost = h('div', 'dw-ghost sr-ghost', esc(plainOf(sdrag.i))); document.body.appendChild(sdrag.ghost);
        sdrag.ghost.style.left = sdrag.x + 'px'; sdrag.ghost.style.top = sdrag.y + 'px';
        if (sdrag.touch && typeof buzz === 'function') buzz(12);
        sdrag.raf = requestAnimationFrame(sScroll);
      };
      var sStop = function () {
        window.removeEventListener('pointermove', sMove); window.removeEventListener('pointerup', sUp); window.removeEventListener('pointercancel', sCancel);
        var d = sdrag; sdrag = null; sMark(null); if (!d) return null;
        clearTimeout(d.hold); if (d.raf) cancelAnimationFrame(d.raf); if (d.ghost) d.ghost.remove();
        return d;
      };
      var sGo = function (x, y) { sdrag.x = x; sdrag.y = y; sdrag.ghost.style.left = x + 'px'; sdrag.ghost.style.top = y + 'px'; sMark(sAt(x, y)); };
      var sDrop = function (d) {
        sdragged = true; setTimeout(function () { sdragged = false; }, 0);
        var to = sAt(d.x, d.y);
        if (to != null && String(R.map[d.i] == null ? 'tray' : R.map[d.i]) !== to) place(d.i, to); else paintS();
      };
      /* mouse or pen: pointer events, picked up as soon as it moves */
      var sMove = function (ev) {
        if (!sdrag || ev.pointerId !== sdrag.id) return;
        if (!sdrag.on) { if (Math.abs(ev.clientX - sdrag.x0) + Math.abs(ev.clientY - sdrag.y0) < 7) return; sdrag.x = ev.clientX; sdrag.y = ev.clientY; sLift(); }
        ev.preventDefault(); sGo(ev.clientX, ev.clientY);
      };
      var sUp = function (ev) { if (!sdrag || ev.pointerId !== sdrag.id) return; var d = sStop(); if (d.on) { d.x = ev.clientX; d.y = ev.clientY; sDrop(d); } };
      var sCancel = function (ev) { if (sdrag && ev.pointerId === sdrag.id) { var d = sStop(); if (d && d.on) paintS(); } };
      body.addEventListener('pointerdown', function (ev) {
        if (ev.pointerType === 'touch' || api.locked || sdrag || ev.button > 0) return;
        var it = ev.target.closest('[data-item]'); if (!it) return;
        sdrag = { i: +it.getAttribute('data-item'), x0: ev.clientX, y0: ev.clientY, x: ev.clientX, y: ev.clientY, id: ev.pointerId, on: false, ghost: null, raf: 0, touch: false, hold: 0 };
        window.addEventListener('pointermove', sMove, { passive: false }); window.addEventListener('pointerup', sUp); window.addEventListener('pointercancel', sCancel);
      });
      /* finger: touch events, picked up after holding still for a moment, so a swipe over the items still scrolls the page */
      var tOf = function (ev) { if (!sdrag) return null; for (var k = 0; k < ev.changedTouches.length; k++) if (ev.changedTouches[k].identifier === sdrag.id) return ev.changedTouches[k]; return null; };
      body.addEventListener('touchstart', function (ev) {
        if (api.locked || sdrag || ev.touches.length !== 1) return;
        var it = ev.target.closest('[data-item]'); if (!it) return;
        var t = ev.touches[0];
        sdrag = { i: +it.getAttribute('data-item'), x0: t.clientX, y0: t.clientY, x: t.clientX, y: t.clientY, id: t.identifier, on: false, ghost: null, raf: 0, touch: true, hold: 0 };
        sdrag.hold = setTimeout(sLift, 230);
      }, { passive: true });
      body.addEventListener('touchmove', function (ev) {
        if (!sdrag || !sdrag.touch) return;
        var t = tOf(ev); if (!t) return;
        if (!sdrag.on) { if (Math.abs(t.clientX - sdrag.x0) + Math.abs(t.clientY - sdrag.y0) > 8) sStop(); return; }   /* moved before the hold: it is a scroll */
        ev.preventDefault(); sGo(t.clientX, t.clientY);
      }, { passive: false });
      body.addEventListener('touchend', function (ev) {
        if (!sdrag || !sdrag.touch || !tOf(ev)) return;
        var d = sStop(); if (d && d.on) { ev.preventDefault(); sDrop(d); }
      }, { passive: false });
      body.addEventListener('touchcancel', function () { if (sdrag && sdrag.touch) { var d = sStop(); if (d && d.on) paintS(); } });
      body.addEventListener('contextmenu', function (ev) { if (sdrag || ev.target.closest('[data-item]')) ev.preventDefault(); });
      paintS();
      hintSlot();
      api.canSubmit = function () { return R.map.some(function (v) { return v != null; }); };
      /* Enter before everything is sorted picks up the next unsorted item instead of checking */
      api.nextEmpty = function () {
        if (api.locked) return false;
        var left = st.rows.filter(function (i) { return R.map[i] == null; });
        if (!left.length) return false;
        var k = armI != null && left.indexOf(armI) >= 0 ? (left.indexOf(armI) + 1) % left.length : 0;
        armI = left[k]; paintS();
        var el = body.querySelector('[data-item="' + armI + '"]'); if (el && el.scrollIntoView) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
        return true;
      };
      api.reveal = function (res, giveUp) {
        api.locked = true; armI = null;
        smk = res.hits || gradeDraw(q, R).hits;
        paintS();
        feedback(res, giveUp, res.ok ? '' : '<div class="muted" style="font-size:.88rem">' + (giveUp ? 'Each one is shown with the box it belongs in.' : smk.filter(Boolean).length + ' of ' + q.targets.length + ' right. The right box is under each red one.') + '</div>');
      };
      return;
    }
    var fig = null;
    if (hasFig) {
      fig = h('div', 'dw-in'); fig.innerHTML = q.svg;
      var figW = h('div', 'dw-fig'); figW.appendChild(fig); if (q.box) figW.style.setProperty('--ar', (q.box[0] / q.box[1]).toFixed(3));
      q.targets.forEach(function (t, i) {
        var b = h('button', 'dw-pin', String(i + 1)); b.type = 'button'; b.setAttribute('data-pin', i);
        b.style.left = (t[0] / q.box[0] * 100) + '%'; b.style.top = (t[1] / q.box[1] * 100) + '%';
        fig.appendChild(b);
      });
      body.appendChild(figW);
    }
    var rows = h('div', 'dw-rows'), bank = h('div', 'dw-bank');
    body.appendChild(rows); body.appendChild(h('div', 'pf-lab', q.bank || 'Labels')); body.appendChild(bank);
    var paintL = function () {
      rows.innerHTML = st.rows.map(function (i) {
        var t = q.targets[i], v = R.map[i], cls = 'dw-slot' + (v != null ? ' full' : '') + (armSlot === i ? ' arm' : '') + (marks ? (marks[i] ? ' ok' : ' no') : '');
        return '<div class="dw-row">' + (hasFig ? '<span class="dw-n">' + (i + 1) + '</span>' : '<span class="dw-desc">' + fmt(t[0]) + '</span>') +
          '<button type="button" class="' + cls + '" data-slot="' + i + '"' + (api.locked ? ' disabled' : '') + ' aria-label="' + (hasFig ? 'Spot ' + (i + 1) : 'Match') + ': ' + (v != null ? esc(pool[v]) : 'empty') + '">' + (v != null ? fmt(pool[v]) : '<span class="ph">' + (armChip != null ? 'Tap to place' : 'Drag a label here, or tap one then here') + '</span>') + '</button>' +
          (marks && !marks[i] ? '<span class="dw-fix">' + fmt(t[t.length - 1]) + '</span>' : '') + '</div>';
      }).join('');
      bank.innerHTML = st.order.filter(function (pi) { return reuse || R.map.indexOf(pi) < 0; }).map(function (pi) { return '<button type="button" class="dw-chip' + (armChip === pi ? ' arm' : '') + '" data-chip="' + pi + '"' + (api.locked ? ' disabled' : '') + '>' + fmt(pool[pi]) + '</button>'; }).join('') || '<span class="muted" style="font-size:.85rem">All placed.</span>';
      if (fig) fig.querySelectorAll('[data-pin]').forEach(function (b) { var i = +b.getAttribute('data-pin'); b.classList.toggle('full', R.map[i] != null); b.classList.toggle('arm', armSlot === i); b.classList.toggle('ok', !!marks && marks[i]); b.classList.toggle('no', !!marks && !marks[i]); b.disabled = api.locked; });
    };
    var putIn = function (slot, chip) { R.map[slot] = chip; armChip = null; armSlot = null; Snd.tap(); fire(); };
    var onSlot = function (i) {
      if (api.locked) return;
      if (armChip != null) { putIn(i, armChip); }
      else if (R.map[i] != null) { R.map[i] = null; armSlot = i; Snd.tap(); fire(); }
      else armSlot = armSlot === i ? null : i;
      paintL();
    };
    /* drag and drop: drag a chip onto a slot or pin, drag a filled slot to another slot (swap) or off to clear it; taps still work */
    var drag = null, dragged = false;
    /* near the top or bottom edge the page scrolls, so a slot that is off screen can still be reached */
    var autoScroll = function () {
      if (!drag || !drag.on) return;
      var y = drag.y, v = y < 70 ? -Math.ceil((70 - y) / 4) : y > innerHeight - 70 ? Math.ceil((y - innerHeight + 70) / 4) : 0;
      if (v) { window.scrollBy(0, v); mark(dropAt(drag.x, y)); }
      drag.raf = requestAnimationFrame(autoScroll);
    };
    var dropAt = function (x, y) { var el = document.elementFromPoint(x, y); el = el && el.closest('[data-slot],[data-pin]'); return el && body.contains(el) ? +el.getAttribute(el.hasAttribute('data-slot') ? 'data-slot' : 'data-pin') : null; };
    var mark = function (i) { body.querySelectorAll('.drop').forEach(function (e) { e.classList.remove('drop'); }); if (i != null) body.querySelectorAll('[data-slot="' + i + '"],[data-pin="' + i + '"]').forEach(function (e) { e.classList.add('drop'); }); };
    var endDrag = function (ev, cancel) {
      if (!drag) return;
      window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); window.removeEventListener('pointercancel', onCancel);
      var d = drag; drag = null; mark(null); if (d.raf) cancelAnimationFrame(d.raf);
      if (d.ghost) d.ghost.remove();
      if (!d.on || cancel) return;
      dragged = true; setTimeout(function () { dragged = false; }, 0);
      var to = dropAt(ev.clientX, ev.clientY);
      if (to != null) { if (d.from != null && d.from !== to) R.map[d.from] = R.map[to]; R.map[to] = d.chip; }
      else if (d.from != null) R.map[d.from] = null;
      armChip = null; armSlot = null; Snd.tap(); fire(); paintL();
    };
    var onMove = function (ev) {
      if (!drag || ev.pointerId !== drag.id) return;
      if (!drag.on) {
        if (Math.abs(ev.clientX - drag.x0) + Math.abs(ev.clientY - drag.y0) < 7) return;
        drag.on = true; drag.ghost = h('div', 'dw-ghost', fmt(pool[drag.chip])); document.body.appendChild(drag.ghost);
        drag.raf = requestAnimationFrame(autoScroll);
      }
      ev.preventDefault(); drag.x = ev.clientX; drag.y = ev.clientY;
      drag.ghost.style.left = ev.clientX + 'px'; drag.ghost.style.top = ev.clientY + 'px';
      mark(dropAt(ev.clientX, ev.clientY));
    };
    var onUp = function (ev) { if (drag && ev.pointerId === drag.id) endDrag(ev, false); };
    var onCancel = function (ev) { if (drag && ev.pointerId === drag.id) endDrag(ev, true); };
    body.addEventListener('pointerdown', function (ev) {
      if (api.locked || drag || ev.button > 0) return;
      var b = ev.target.closest('[data-slot],[data-chip],[data-pin]'); if (!b) return;
      var chip, from = null;
      if (b.hasAttribute('data-chip')) chip = +b.getAttribute('data-chip');
      else { from = +b.getAttribute(b.hasAttribute('data-slot') ? 'data-slot' : 'data-pin'); chip = R.map[from]; if (chip == null) return; }
      drag = { chip: chip, from: from, x0: ev.clientX, y0: ev.clientY, x: ev.clientX, y: ev.clientY, id: ev.pointerId, on: false, ghost: null, raf: 0 };
      window.addEventListener('pointermove', onMove, { passive: false }); window.addEventListener('pointerup', onUp); window.addEventListener('pointercancel', onCancel);
    });
    body.addEventListener('click', function (ev) {
      if (dragged) { dragged = false; return; }
      var b = ev.target.closest('[data-slot],[data-chip],[data-pin]'); if (!b || api.locked) return;
      if (b.hasAttribute('data-chip')) { var c2 = +b.getAttribute('data-chip'); if (armSlot != null) putIn(armSlot, c2); else armChip = armChip === c2 ? null : c2; paintL(); }
      else onSlot(+b.getAttribute(b.hasAttribute('data-slot') ? 'data-slot' : 'data-pin'));
    });
    paintL();
    hintSlot();
    api.canSubmit = function () { return R.map.some(function (v) { return v != null; }); };
    /* Enter before every slot is filled moves to the next empty one instead of checking */
    api.nextEmpty = function () {
      if (api.locked) return false;
      var n = st.rows.length, cur = armSlot != null ? st.rows.indexOf(armSlot) : -1, nxt = null;
      for (var k = 1; k <= n; k++) { var i = st.rows[((cur + k) % n + n) % n]; if (R.map[i] == null) { nxt = i; break; } }
      if (nxt == null) return false;
      armSlot = nxt; armChip = null; paintL();
      var el = body.querySelector('[data-slot="' + nxt + '"]'); if (el && el.scrollIntoView) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
      return true;
    };
    api.reveal = function (res, giveUp) {
      api.locked = true; armChip = armSlot = null;
      marks = res.hits || gradeDraw(q, R).hits;
      paintL();
      feedback(res, giveUp, res.ok ? '' : '<div class="muted" style="font-size:.88rem">' + (giveUp ? 'The right label is under each spot.' : marks.filter(Boolean).length + ' of ' + q.targets.length + ' right. The right label is under each red one.') + '</div>');
    };
    return;
  }

  if (q.kind === 'fcf') {
    if (q.svg) { var f0 = h('div', 'dw-fig plain'); f0.innerHTML = q.svg; body.appendChild(f0); }
    var letters = q.datums || ['A', 'B', 'C', 'D'], marksF = null;
    var prev = h('div', 'dw-fcfprev'), ctl = h('div', 'dw-fcf');
    body.appendChild(prev); body.appendChild(ctl);
    ctl.innerHTML = '<div class="pf-lab">Geometric characteristic</div><div class="dw-syms" role="radiogroup" aria-label="Geometric characteristic">' +
      GDT.map(function (g) { return '<button type="button" class="dw-sym" role="radio" data-sym="' + g[0] + '" title="' + g[1] + '" aria-label="' + g[1] + '">' + gdtIcon(g[0]) + '</button>'; }).join('') + '</div><div class="dw-symname muted"></div>' +
      '<div class="dw-fr"><div><div class="pf-lab">Tolerance zone</div><div class="dw-seg"><button type="button" data-dia="0">Width</button><button type="button" data-dia="1">Ø diameter</button></div></div>' +
      '<div><div class="pf-lab">Tolerance</div><input class="cell dw-tol" type="text" inputmode="decimal" autocomplete="off" placeholder="0.00" aria-label="Tolerance value"></div></div>' +
      '<div class="pf-lab">Material condition</div><div class="dw-seg"><button type="button" data-mod="">None (RFS)</button><button type="button" data-mod="M"><span class="md">M</span> MMC</button><button type="button" data-mod="L"><span class="md">L</span> LMC</button></div>' +
      '<div class="dw-dats">' + ['Primary', 'Secondary', 'Tertiary'].map(function (nm, di) { return '<div><div class="pf-lab">' + nm + ' datum</div><div class="dw-seg dat" data-di="' + di + '"><button type="button" data-dat="">None</button>' + letters.map(function (L2) { return '<button type="button" data-dat="' + L2 + '">' + L2 + '</button>'; }).join('') + '</div></div>'; }).join('') + '</div>';
    var tolI = ctl.querySelector('.dw-tol'); tolI.value = R.tol || '';
    var paintF = function () {
      prev.innerHTML = '<div class="pf-lab">Your frame</div>' + fcfHTML(R, marksF ? (marksF.every(Boolean) ? 'ok' : 'no') : '');
      ctl.querySelectorAll('[data-sym]').forEach(function (b) { var on = R.sym === b.getAttribute('data-sym'); b.classList.toggle('on', on); b.setAttribute('aria-checked', on); b.disabled = api.locked; });
      ctl.querySelector('.dw-symname').textContent = R.sym ? gdtName(R.sym) : 'Pick a symbol';
      ctl.querySelectorAll('[data-dia]').forEach(function (b) { b.classList.toggle('on', (b.getAttribute('data-dia') === '1') === !!R.dia); b.disabled = api.locked; });
      ctl.querySelectorAll('[data-mod]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-mod') === (R.mod || '')); b.disabled = api.locked; });
      ctl.querySelectorAll('.dw-seg.dat').forEach(function (sg) { var di = +sg.getAttribute('data-di'); sg.querySelectorAll('[data-dat]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-dat') === (R.dat[di] || '')); b.disabled = api.locked; }); });
      tolI.disabled = api.locked;
    };
    ctl.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || api.locked) return;
      if (b.hasAttribute('data-sym')) R.sym = b.getAttribute('data-sym');
      else if (b.hasAttribute('data-dia')) R.dia = b.getAttribute('data-dia') === '1';
      else if (b.hasAttribute('data-mod')) R.mod = b.getAttribute('data-mod');
      else if (b.hasAttribute('data-dat')) { var di = +b.parentNode.getAttribute('data-di'); R.dat[di] = b.getAttribute('data-dat'); }
      else return;
      Snd.tap(); paintF(); fire();
    });
    tolI.addEventListener('input', function () { R.tol = tolI.value; paintF(); fire(); });
    tolI.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' && api.onEnter) api.onEnter(); });
    paintF();
    hintSlot();
    api.canSubmit = function () { return !!R.sym || !!String(R.tol || '').trim(); };
    api.nextEmpty = function () {   /* Enter with the symbol or tolerance still missing goes there first */
      if (api.locked) return false;
      if (!R.sym) { var sy = ctl.querySelector('.dw-syms'); if (sy) { nudge(sy); return true; } }
      if (!String(R.tol || '').trim() && document.activeElement !== tolI) { tolI.focus(); return true; }
      return false;
    };
    api.reveal = function (res, giveUp) {
      api.locked = true;
      marksF = giveUp ? null : (res.fields || fcfFields(q, R));
      paintF();
      var names = ['symbol', 'zone shape', 'tolerance', 'material condition', 'datums'];
      var wrong = marksF ? names.filter(function (_, i) { return !marksF[i]; }) : [];
      feedback(res, giveUp, '<span class="ans-lab">The frame</span>' + fcfHTML(q.ans, 'ok') + '<div class="muted" style="font-size:.88rem;margin-top:.35rem">' + esc(fcfSay(q.ans)) + '.' + (wrong.length && !giveUp ? ' Check the ' + wrong.join(', ') + '.' : '') + '</div>');
    };
    return;
  }

  /* spot */
  var figS = h('div', 'dw-in'), figSW = h('div', 'dw-fig'); figS.innerHTML = q.svg; figSW.appendChild(figS);
  var spots = q.spots.map(function (sp, i) {
    var b = h('button', 'dw-spot'); b.type = 'button'; b.setAttribute('aria-label', sp[4]);
    b.style.left = (sp[0] / q.box[0] * 100) + '%'; b.style.top = (sp[1] / q.box[1] * 100) + '%';
    b.style.width = (sp[2] / q.box[0] * 100) + '%'; b.style.height = (sp[3] / q.box[1] * 100) + '%';
    b.addEventListener('click', function () { if (api.locked) return; R.pick = i; Snd.tap(); paintS(); if (mode === 'practice') { if (o.onAuto) o.onAuto(); } else fire(); });
    figS.appendChild(b); return b;
  });
  body.appendChild(figSW);
  var paintS = function (shown) { spots.forEach(function (b, i) { b.classList.toggle('sel', R.pick === i && !shown); b.setAttribute('aria-pressed', R.pick === i); if (shown) { b.classList.toggle('right', i === q.a); b.classList.toggle('wrong', R.pick === i && i !== q.a); b.disabled = true; } }); };
  paintS();
  body.appendChild(h('div', 'fmt-hint', 'Tap the place on the drawing.'));
  hintSlot();
  api.canSubmit = function () { return R.pick != null; };
  api.reveal = function (res, giveUp) { api.locked = true; paintS(true); feedback(res, giveUp, '<div class="muted" style="font-size:.88rem">The right place: ' + esc(q.spots[q.a][4]) + '.</div>'); };
}
function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
