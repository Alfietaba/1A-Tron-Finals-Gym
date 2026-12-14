/* ============================================================
   SHARED HELPERS (used by the course data files)
   ============================================================ */
var COURSES = [];
function dedent(s) {
  s = String(s).replace(/^\n+/, '').replace(/\s+$/, '');
  var lines = s.split('\n'), min = Infinity;
  lines.forEach(function (l) { if (l.trim()) min = Math.min(min, l.match(/^ */)[0].length); });
  if (min === Infinity) min = 0;
  return lines.map(function (l) { return l.slice(min); }).join('\n');
}
function rawTag(strs, args) { var out = ''; for (var i = 0; i < strs.raw.length; i++) { out += strs.raw[i]; if (i < args.length) out += args[i]; } return out; }
/* C`code` is a code block, K`code` is inline code */
function C(strs) { return '\u0001' + dedent(rawTag(strs, [].slice.call(arguments, 1))) + '\u0002'; }
function K(strs) { return '\u0003' + rawTag(strs, [].slice.call(arguments, 1)) + '\u0004'; }

function ext(o, x) { if (x) for (var k in x) if (k !== 'test') o[k] = x[k]; return o; }
function mc(id, t, q, opts, a, why, x) { return ext({ id: id, t: t, type: 'mc', q: q, opts: opts, a: a, why: why }, x); }
function num(id, t, q, ans, hint, why, labels, lp, x) { return ext({ id: id, t: t, type: 'num', q: q, ans: ans, hint: hint, why: why, labels: labels, lp: lp }, x); }
function multi(id, t, stem, parts, lp, x) { return ext({ id: id, t: t, type: 'multi', q: stem, parts: parts, lp: lp }, x); }
function proof(id, t, q, steps, extra, why, x) { return ext({ id: id, t: t, type: 'proof', q: q, steps: steps, extra: extra, why: why, lp: 'proof' }, x); }
function order(id, t, q, steps, extra, why, x) { return ext({ id: id, t: t, type: 'order', q: q, steps: steps, extra: extra || [], why: why, lp: 'order' }, x); }
/* TYPED(courseId, stems): turn the course's tile ('order') and code-choice ('mc') questions into typed code.
   stems[id] is the new question text; null rewords a tile question by itself. Runs after the tutorial files. */
function TYPED(courseId, stems) {
  var c = COURSES.filter(function (x) { return x.id === courseId; })[0];
  if (!c) return;
  c.Q.forEach(function (q, i) {
    if (!(q.id in stems)) return;
    var n = {}; for (var k in q) n[k] = q[k];
    if (q.type === 'order') {
      n.ans = q.steps.join('\n');
      n.q = stems[q.id] || q.q.replace(/\bBuild\b/, 'Write').replace(/\s*Some tiles are decoys\.?/, '');
      n.from = 'order';
    } else if (q.type === 'mc') {
      n.ans = String(q.opts[q.a]).replace(/[\u0003\u0004]/g, '');
      n.q = stems[q.id];
      n.from = 'mc';
    } else return;
    ['steps', 'extra', 'alt', 'opts', 'a', 'fixed'].forEach(function (k) { delete n[k]; });
    n.type = 'code'; n.lp = 'code';
    c.Q[i] = n;
  });
}
function txt(id, t, q, ans, hint, why, x) { return ext({ id: id, t: t, type: 'txt', q: q, ans: ans, hint: hint, why: why, lp: 'txt' }, x); }
/* interactive drawing questions (rendered and marked by build/draw.js): kind is 'grid', 'label', 'fcf' or 'spot' */
function draw(id, t, kind, q, spec, why, x) { return ext(ext({ id: id, t: t, type: 'draw', kind: kind, q: q, why: why, lp: 'draw' }, spec), x); }

/* small function plots for multiple-choice graph options */
function plot(segs, o) {
  o = o || {};
  var xr = o.xr || [-4, 4], yr = o.yr || [-3, 3], W = 240, H = 180, p = 14;
  function X(x) { return (p + (x - xr[0]) / (xr[1] - xr[0]) * (W - 2 * p)).toFixed(1); }
  function Y(y) { return (H - p - (y - yr[0]) / (yr[1] - yr[0]) * (H - 2 * p)).toFixed(1); }
  var s = '<svg class="dg pl" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (o.label || 'graph') + '">';
  for (var gx = Math.ceil(xr[0]); gx <= xr[1]; gx++) if (gx) s += '<path class="pl-g" d="M' + X(gx) + ' ' + p + ' V' + (H - p) + '"/>';
  for (var gy = Math.ceil(yr[0]); gy <= yr[1]; gy++) if (gy) s += '<path class="pl-g" d="M' + p + ' ' + Y(gy) + ' H' + (W - p) + '"/>';
  s += '<path class="pl-ax" d="M' + p + ' ' + Y(0) + ' H' + (W - p) + ' M' + X(0) + ' ' + p + ' V' + (H - p) + '"/>';
  [-4, -2, 2, 4].forEach(function (t) { if (t > xr[0] && t < xr[1]) s += '<text class="pl-t" x="' + X(t) + '" y="' + (+Y(0) + 15) + '" text-anchor="middle">' + String(t).replace('-', '−') + '</text>'; });
  [-2, 2].forEach(function (t) { if (t > yr[0] && t < yr[1]) s += '<text class="pl-t" x="' + (+X(0) - 5) + '" y="' + (+Y(t) + 4.5) + '" text-anchor="end">' + String(t).replace('-', '−') + '</text>'; });
  segs.forEach(function (g) {
    var pts = g.pts;
    if (!pts) { pts = []; for (var i = 0; i <= 60; i++) { var x = g.a + (g.b - g.a) * i / 60; pts.push([x, g.f(x)]); } }
    s += '<path class="pl-c" d="M' + pts.map(function (q) { return X(q[0]) + ' ' + Y(q[1]); }).join(' L') + '"/>';
  });
  (o.dots || []).forEach(function (d) { s += '<circle class="' + (d[2] ? 'pl-open' : 'pl-dot') + '" cx="' + X(d[0]) + '" cy="' + Y(d[1]) + '" r="3.6"/>'; });
  return s + '</svg>';
}

/* ============================================================
   FORMATTING: code, TeX-lite (#frac #sqrt #lim #cases), matrices
   ============================================================ */
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
var KW = {};
('int double float bool char string void return if else for while do const true false using namespace std cout cin endl ' +
 'ifstream ofstream break continue auto long short unsigned').split(' ').forEach(function (k) { KW[k] = 1; });
function hl(code) {
  var re = /(\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*")|('(?:[^'\\\n]|\\.)*')|(#[ \t]*include[^\n]*)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)|([\s\S])/g, m, out = '';
  while ((m = re.exec(code))) {
    if (m[1]) out += '<span class="tk-c">' + esc(m[1]) + '</span>';
    else if (m[2] || m[3]) out += '<span class="tk-s">' + esc(m[2] || m[3]) + '</span>';
    else if (m[4]) out += '<span class="tk-p">' + esc(m[4]) + '</span>';
    else if (m[5]) out += '<span class="tk-n">' + m[5] + '</span>';
    else if (m[6]) out += KW[m[6]] ? '<span class="tk-k">' + m[6] + '</span>' : m[6];
    else out += esc(m[7]);
  }
  return out;
}
function grab(s, j) {
  var d = 0, k = j;
  for (; k < s.length; k++) { if (s.charAt(k) === '{') d++; else if (s.charAt(k) === '}') { d--; if (d === 0) break; } }
  return { body: s.slice(j + 1, k), end: k + 1 };
}
function tex(s) {
  var out = '', i = 0, ARGS = { frac: 2, sqrt: 1, lim: 1, cases: 1 };
  while (i < s.length) {
    var ch = s.charAt(i);
    if (ch === '#') {
      var m = /^#([a-z]+)\{/.exec(s.slice(i));
      if (m && ARGS[m[1]]) {
        var j = i + m[0].length - 1, args = [];
        for (var a = 0; a < ARGS[m[1]] && s.charAt(j) === '{'; a++) { var r = grab(s, j); args.push(r.body); j = r.end; }
        out += texCmd(m[1], args); i = j; continue;
      }
    }
    out += ch; i++;
  }
  return out;
}
function texCmd(name, a) {
  if (name === 'frac') return '<span class="fr"><span>' + tex(a[0]) + '</span><span>' + tex(a[1] || '') + '</span></span>';
  if (name === 'sqrt') return '<span class="sq">√<span class="sq-a">' + tex(a[0]) + '</span></span>';
  if (name === 'lim') return '<span class="lm"><span>lim</span><span class="lm-s">' + tex(a[0]) + '</span></span>';
  var rows = a[0].split(';;');
  return '<span class="cs"><svg class="cs-b" viewBox="0 0 10 100" preserveAspectRatio="none" aria-hidden="true"><path d="M9 1 C4 1 5 8 5 18 V38 C5 46 3 49 1 50 C3 51 5 54 5 62 V82 C5 92 4 99 9 99"/></svg><span class="cs-g">' + rows.map(function (r) {
    var k = r.lastIndexOf(' | '), e = k < 0 ? r : r.slice(0, k), c = k < 0 ? '' : r.slice(k + 3);
    return '<span>' + tex(e.trim()) + '</span><span>if ' + tex(c.trim()) + '</span>';
  }).join('') + '</span></span>';
}
function minus(s) { return String(s).replace(/-/g, '−'); }
function matHTML(body, aug) {
  var rows = body.split(';').map(function (r) { return r.split(',').map(function (c) { return c.trim(); }); });
  var cols = rows[0].length, h = '<span class="mat" style="--cols:' + cols + '">';
  rows.forEach(function (r) { r.forEach(function (c, j) { h += '<span' + (aug && j === cols - 2 ? ' class="sep"' : '') + '>' + minus(c) + '</span>'; }); });
  return h + '</span>';
}
function vecHTML(body) {
  return '<span class="mat" style="--cols:1">' + body.split(',').map(function (c) { return '<span>' + minus(c.trim()) + '</span>'; }).join('') + '</span>';
}
/* ============================================================
   LATEX: courses with latex: true show their math typeset by KaTeX (inlined in the page).
   The question files keep the gym's own notation (#frac{a}{b}, x<sup>2</sup>, √(…), ∫<sub>a</sub><sup>b</sup>, …);
   texRuns finds the math in each sentence (the runs of variables, numbers, operators and math notation
   between the words), writes each run as LaTeX, and fmt renders it. Anything KaTeX can't take stays as it was.
   ============================================================ */
var TEX_FN = { sin: 1, cos: 1, tan: 1, sec: 1, csc: 1, cot: 1, arcsin: 1, arccos: 1, arctan: 1, sinh: 1, cosh: 1, tanh: 1, ln: 1, log: 1, exp: 1, lim: 1, max: 1, min: 1, det: 1 };
var TEX_SYM = { '−': '-', '–': '-', '-': '-', '+': '+', '=': '=', '<': '<', '>': '>', '/': '/', '*': '\\cdot ', '^': '^', '!': '!', '|': '|',
  '×': '\\times ', '·': '\\cdot ', '÷': '\\div ', '≤': '\\le ', '≥': '\\ge ', '≠': '\\ne ', '≈': '\\approx ', '→': '\\to ', '←': '\\leftarrow ', '⇒': '\\Rightarrow ',
  '⇔': '\\Leftrightarrow ', '∘': '\\circ ', '±': '\\pm ', '∞': '\\infty ', '∪': '\\cup ', '∩': '\\cap ', '∈': '\\in ', '∉': '\\notin ', '⊆': '\\subseteq ',
  'π': '\\pi ', 'θ': '\\theta ', 'Δ': '\\Delta ', 'δ': '\\delta ', 'ε': '\\varepsilon ', 'λ': '\\lambda ', 'α': '\\alpha ', 'β': '\\beta ', 'γ': '\\gamma ',
  'μ': '\\mu ', 'σ': '\\sigma ', 'ρ': '\\rho ', 'ω': '\\omega ', 'φ': '\\varphi ', 'Σ': '\\sum ', '∑': '\\sum ', '∫': '\\int ', '∂': '\\partial ', '′': "'", '″': "''",
  '⇌': '\\rightleftharpoons ', '°': '^{\\circ}', '…': '\\ldots ', '⋯': '\\cdots ', '≡': '\\equiv ', '∝': '\\propto ', '√': '\\sqrt', '%': '\\%' };
var TEX_GREEK = 'πθΔδελαβγμσρωφ';
var TEX_SUP = { '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁰': '0', '¹': '1', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+', 'ⁿ': 'n' };
var TEX_SUBC = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', 'ₐ': 'a', 'ₑ': 'e', 'ₒ': 'o', 'ₓ': 'x', 'ₙ': 'n', 'ₘ': 'm', 'ₖ': 'k', 'ₗ': 'l', 'ₚ': 'p', 'ₛ': 's', 'ₜ': 't', 'ᵢ': 'i', 'ⱼ': 'j' };
var TEX_VARS = /^[xyztuvwabckmnhrspqfge]{2}$/, TEX_STOP = { as: 1, at: 1, an: 1, am: 1, by: 1, us: 1, up: 1, so: 1, ha: 1, ah: 1, pm: 1, be: 1, me: 1, he: 1, we: 1, ex: 1 };
var TEX_UNIT = /^(m|s|cm|mm|km|kg|g|J|N|W|L|mL|h|min|rad|Pa|kPa)$/;
/* chemistry (latex: 'chem'): more units, formulas set upright, reaction arrows */
var TEX_UNIT_CHEM = /^(m|s|cm|mm|km|nm|kg|g|mg|J|kJ|N|W|kW|mW|Wh|L|mL|h|min|Pa|kPa|MPa|mol|mmol|atm|bar|torr|Torr|mmHg|psi|M|mM|K|V|mV|A|C|Hz|ft|mi|lb|lbm|lbf|Btu|gal|cal|kcal|day|days|year|years|yr)$/;
var TEX_EL = '(?:He|Li|Be|Ne|Na|Mg|Al|Si|Cl|Ar|Ca|Sc|Ti|Cr|Mn|Fe|Co|Ni|Cu|Zn|Ga|Ge|As|Se|Br|Kr|Rb|Sr|Zr|Nb|Mo|Tc|Ru|Rh|Pd|Ag|Cd|In|Sn|Sb|Te|Xe|Cs|Ba|La|Ce|Pt|Au|Hg|Tl|Pb|Bi|Po|At|Rn|Ra|Th|Pa|Pu|Am|U|W|Y|V|K|I|H|B|C|N|O|F|P|S)';
var TEX_CNT = '(?:[₀-₉]+|<sub>\\d+</sub>)?';
var TEX_SPECIES = new RegExp('(?:' + TEX_EL + TEX_CNT + '|\\((?:' + TEX_EL + TEX_CNT + ')+\\)(?:[₀-₉]+|<sub>\\d+</sub>))+([⁰¹²³⁴⁵⁶⁷⁸⁹]*[⁺⁻]|<sup>\\d*[+−-]</sup>)?(\\((?:aq|s|l|g)\\))?(?![A-Za-z])', 'y');
var TEX_NOTCHEM = /^(In|As|At|Be|He|No|Am|Pa|Po|SI|OK|NB|US|CV|BS|PS|ON|[IVX]+)$/;   /* words and numerals that only look like formulas */
var TEX_CHEMVAR = /(?:nRT|mRT|PVM|nFE|akt|RT|iK|PV|nF|nE|FE|VM|nR|yP|xP)(?![A-Za-z])/y;   /* products of quantities: nRT, nFE°, iK_f */
function texChem() { return typeof CUR !== 'undefined' && CUR && CUR.latex === 'chem'; }
function texUnit(v) { return (texChem() ? TEX_UNIT_CHEM : TEX_UNIT).test(v); }
/* LaTeX for a formula as written: H₂O, SO₄²⁻, Fe(OH)₃, ClO<sub>2</sub>⁻, Fe³⁺(aq) */
function texSpecies(src, charge) {
  var body = charge ? src.slice(0, src.lastIndexOf(charge)) + src.slice(src.lastIndexOf(charge) + charge.length) : src;
  body = body.replace(/<sub>(\d+)<\/sub>|[₀-₉]+/g, function (m, d) { return '_{' + (d || m.split('').map(function (c) { return TEX_SUBC[c]; }).join('')) + '}'; });
  var st = /\((?:aq|s|l|g)\)$/.exec(body), state = st ? st[0] : '';
  if (st) body = body.slice(0, -state.length);
  var ch = /^<sup>/.test(charge) ? charge.slice(5, -6).replace('−', '-') : charge.split('').map(function (c) { return TEX_SUP[c]; }).join('');
  return '\\mathrm{' + body + (charge ? '^{' + ch + '}' : '') + state + '}';
}
function texLatexOn() { return typeof katex !== 'undefined' && typeof CUR !== 'undefined' && CUR && CUR.latex; }
/* split s into tokens; HTML tags (other than sub and sup), code and figures come in as placeholders */
function texToks(s) {
  var t = [], i = 0, m, R = function (re) { re.lastIndex = i; var r = re.exec(s); return r && r.index === i ? r : null; };
  while (i < s.length) {
    var ch = s.charAt(i);
    if ((m = R(/\u0005\d+\u0006|\u000b\d+\u000c/y))) { t.push({ k: 'ph', v: m[0] }); i += m[0].length; continue; }
    if ((m = R(/(?:\s|&nbsp;)+/y))) { t.push({ k: 'sp', v: m[0] }); i += m[0].length; continue; }
    if ((m = R(/&(lt|gt|le|ge|amp);/y))) { t.push({ k: 'sym', v: { lt: '<', gt: '>', le: '≤', ge: '≥', amp: '&' }[m[1]] }); i += m[0].length; continue; }
    if ((m = R(/<(sub|sup)>/y))) {
      var depth = 1, j = i + m[0].length, re = new RegExp('<(/?)' + m[1] + '>', 'g'), e;
      re.lastIndex = j;
      while ((e = re.exec(s))) { depth += e[1] ? -1 : 1; if (!depth) break; }
      if (!e) { t.push({ k: 'other', v: m[0] }); i += m[0].length; continue; }
      t.push({ k: 'cmd', c: m[1], a: [s.slice(j, e.index)] }); i = e.index + e[0].length; continue;
    }
    if (ch === '#' && (m = R(/#(frac|sqrt|lim|cases)\{/y))) {
      var n = { frac: 2, sqrt: 1, lim: 1, cases: 1 }[m[1]], j2 = i + m[0].length - 1, args = [];
      for (var a = 0; a < n && s.charAt(j2) === '{'; a++) { var g = grab(s, j2); args.push(g.body); j2 = g.end; }
      t.push({ k: 'cmd', c: m[1], a: args }); i = j2; continue;
    }
    if ((ch === '^' || ch === '_') && s.charAt(i + 1) === '{') { var g2 = grab(s, i + 1); t.push({ k: 'cmd', c: ch === '^' ? 'sup' : 'sub', a: [g2.body] }); i = g2.end; continue; }
    if ((m = R(/\[\[(\|)?([^\]]+)\]\]/y))) { t.push({ k: 'cmd', c: 'mat', a: [m[2]], aug: !!m[1] }); i += m[0].length; continue; }
    if ((m = R(/\{\{([^}]*)\}\}/y))) { t.push({ k: 'cmd', c: 'vec', a: [m[1]] }); i += m[0].length; continue; }
    if ((m = R(/~([^~\s][^~]*)~/y))) { t.push({ k: 'cmd', c: 'arrow', a: [m[1]] }); i += m[0].length; continue; }
    if ((m = R(/(?:e\.g\.|i\.e\.|etc\.|vs\.)/y))) { t.push({ k: 'word', v: m[0] }); i += m[0].length; continue; }
    if (texChem() && /[A-Za-z]/.test(ch) && !/[A-Za-z]/.test(s.charAt(i - 1))) {
      var pc = t[t.length - 1];
      if ((m = R(TEX_CHEMVAR))) { t.push({ k: 'wvar', v: m[0] }); i += m[0].length; continue; }
      if ((m = R(/e⁻(?![A-Za-z])/y))) { t.push({ k: 'chem', v: m[0], tex: '\\mathrm{e^{-}}', strong: true }); i += m[0].length; continue; }
      if ((m = R(TEX_SPECIES))) {
        var sp0 = m[0], els = (sp0.match(new RegExp(TEX_EL, 'g')) || []).length, extra = /[₀-₉]|<sub>/.test(sp0) || !!m[1] || !!m[2];
        if (/^[A-Z]\((?:aq|s|l|g)\)$/.test(sp0)) extra = false;
        var one = /^([A-Z])(?:([₀-₉]+)|<sub>(\d+)<\/sub>)$/.exec(sp0);
        if (one) { var cnt = one[3] || one[2].split('').map(function (c) { return TEX_SUBC[c]; }).join(''); if (!({ H2: 1, O2: 1, N2: 1, F2: 1, I2: 1, O3: 1, P4: 1, S8: 1 })[one[1] + cnt]) extra = false; }
        if (extra || (!TEX_NOTCHEM.test(sp0) && !one && (els > 1 || /^[A-Z][a-z]$/.test(sp0)))) {
          t.push({ k: 'chem', v: sp0, tex: texSpecies(sp0, m[1] || ''), strong: extra }); i += sp0.length; continue;
        }
      }
      if (pc && pc.k !== 'sp' && (m = R(/\((?:aq|s|l|g)\)/y))) { t.push({ k: 'state', v: m[0] }); i += m[0].length; continue; }
    }
    if (texChem() && ch === '(' && (m = R(/\((?:aq|s|l|g)\)/y)) && t.length && /wvar|var|close|chem|supch|subch/.test(t[t.length - 1].k)) { t.push({ k: 'state', v: m[0] }); i += m[0].length; continue; }
    if ((m = R(/[A-Za-z]+\d+[A-Za-z0-9]*/y))) { t.push({ k: 'word', v: m[0] }); i += m[0].length; continue; }   /* labels like Q14, PS11 */
    if ((m = R(/[A-Za-z]+(?:[-'’][A-Za-z]+)*/y))) {
      var w = m[0], k = 'word';
      if (TEX_FN[w] && !(/^(max|min|lim)$/.test(w) && !/^(\(|<sub>|_\{)/.test(s.slice(i + w.length)))) k = 'fn';
      else if (w.length === 1 && t.length && t[t.length - 1].k === 'punct' && t[t.length - 1].v === "'") k = 'word';
      else if (w.length === 1) k = /[a-z]/.test(w) && w !== 'a' ? 'var' : 'wvar';
      else if (/^d[a-zA-Zθ]$/.test(w) || (TEX_VARS.test(w) && !TEX_STOP[w])) k = 'wvar';
      t.push({ k: k, v: w }); i += w.length; continue;
    }
    if (texChem() && (m = R(/\d{1,3}(?: \d{3})+(?![\d.,]\d)/y))) { t.push({ k: 'num', v: m[0].replace(/ /g, '\\,'), src: m[0] }); i += m[0].length; continue; }   /* 30 800 */
    if ((m = R(/\d+\.(?=\s*[\/×·*+−=)]|\s+-\s)|\d+(?:\.\d+)?|\.\d+/y))) { t.push({ k: 'num', v: m[0] }); i += m[0].length; continue; }
    if (ch === '½' && t.length && t[t.length - 1].k === 'var' && t[t.length - 1].v === 't') { t.push({ k: 'subch', v: '½', tex: '1/2' }); i++; continue; }   /* t½, the half-life */
    if ((m = R(/[½¼¾⅓⅔]/y))) { t.push({ k: 'num', v: { '½': '\\tfrac{1}{2}', '¼': '\\tfrac{1}{4}', '¾': '\\tfrac{3}{4}', '⅓': '\\tfrac{1}{3}', '⅔': '\\tfrac{2}{3}' }[m[0]], src: m[0] }); i++; continue; }
    if ((m = R(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿ]+/y))) { t.push({ k: 'supch', v: m[0] }); i += m[0].length; continue; }
    if ((m = R(/[₀₁₂₃₄₅₆₇₈₉ₐₑₒₓₙₘₖₗₚₛₜᵢⱼ]+/y))) { t.push({ k: 'subch', v: m[0] }); i += m[0].length; continue; }
    if ('([{'.indexOf(ch) >= 0) { t.push({ k: 'open', v: ch }); i++; continue; }
    if (')]}'.indexOf(ch) >= 0) { t.push({ k: 'close', v: ch }); i++; continue; }
    if (ch === "'" || ch === '’') { var pv = t[t.length - 1]; t.push({ k: pv && (pv.k === 'var' || pv.k === 'wvar' || pv.k === 'close') ? 'sym' : 'punct', v: "'" }); i++; continue; }
    if (TEX_SYM[ch] !== undefined) {
      /* a hyphen or dash between words, or with spaces around it in prose, is punctuation */
      var prev = t[t.length - 1], nx = s.charAt(i + 1);
      if ((ch === '-' || ch === '–') && (!prev || prev.k === 'sp' || prev.k === 'word') && (nx === ' ' || /[A-Za-z]/.test(nx) && prev && prev.k === 'word')) { t.push({ k: 'punct', v: ch }); i++; continue; }
      if (ch === '-' && prev && prev.k === 'word' && /\d/.test(nx)) { t.push({ k: 'punct', v: ch }); i++; continue; }
      if ((ch === '-' || ch === '–') && prev && prev.k === 'chem' && /[A-Za-z]/.test(nx)) { t.push({ k: 'punct', v: ch }); i++; continue; }
      t.push({ k: 'sym', v: ch }); i++; continue;
    }
    t.push({ k: /[.,;:?!"“”]/.test(ch) ? 'punct' : 'other', v: ch }); i++;
  }
  return t;
}
/* LaTeX for a whole string that is all math (the inside of a fraction, a power, a root…) */
function texAll(s) {
  var toks = texToks(String(s));
  return texOf(toks, 0, toks.length, true);
}
/* slashes become fractions: the numerator is everything joined to the slash on the left (2πr, (x − 1)², sin x),
   the denominator the one thing on its right (3, RT, (1 + x²)). Units (g/mol, M/s) and exponents (u^{3/2}) keep the slash. */
var TEX_SCR = 0, TEX_INT = false;
function texAtomTok(k) { return /num|var|wvar|chem|cmd/.test(k.k) || (k.k === 'sym' && (TEX_GREEK.indexOf(k.v) >= 0 || k.v === '∞')); }
function texAttach(k) { return k.k === 'supch' || k.k === 'subch' || k.k === 'state' || (k.k === 'cmd' && (k.c === 'sub' || k.c === 'sup')) || (k.k === 'sym' && /^['′″°]$/.test(k.v)); }
function texMatch(t, x, dir, lo, hi) {   /* the bracket that pairs with t[x] */
  var d = 0;
  for (var y = x; y >= lo && y < hi; y += dir) { if (t[y].k === 'open') d += dir; else if (t[y].k === 'close') d -= dir; if (!d) return y; }
  return -1;
}
function texLeft(t, a, s) {
  var x = s - 1; while (x >= a && t[x].k === 'sp') x--;
  var end = x, got = false;
  while (x >= a) {
    var k = t[x];
    if (texAttach(k)) { x--; continue; }
    if (k.k === 'sym' && k.v === '|') { var pb = x - 1; while (pb >= a && !(t[pb].k === 'sym' && t[pb].v === '|')) pb--; if (pb < a) break; x = pb - 1; got = true; continue; }
    if (k.k === 'close') {
      var o = texMatch(t, x, -1, a, s); if (o < 0) return -1;
      x = o - 1; got = true;
      if (x >= a && (t[x].k === 'fn' || (t[x].k === 'sym' && t[x].v === '√'))) x--;
      continue;
    }
    if (texAtomTok(k)) { x--; got = true; continue; }
    if (k.k === 'sp' && x - 1 >= a && t[x - 1].k === 'fn' && x + 1 <= end && texAtomTok(t[x + 1])) { x -= 2; continue; }   /* sin x/2 */
    break;
  }
  return got ? x + 1 : -1;
}
function texRight(t, s, b) {
  var x = s + 1; while (x < b && t[x].k === 'sp') x++;
  if (x >= b) return -1;
  if (t[x].k === 'sym' && /[−-]/.test(t[x].v) && x + 1 < b && t[x + 1].k !== 'sp') x++;   /* −45/−3 */
  if (t[x].k === 'fn' || (t[x].k === 'sym' && t[x].v === '√')) { x++; while (x < b && t[x].k === 'sp') x++; if (x >= b) return -1; }
  if (t[x].k === 'sym' && t[x].v === '|') { var nb = x + 1; while (nb < b && !(t[nb].k === 'sym' && t[nb].v === '|')) nb++; if (nb >= b) return -1; x = nb + 1; }
  else if (t[x].k === 'open') { var c = texMatch(t, x, 1, x, b); if (c < 0) return -1; x = c + 1; }
  else if (texAtomTok(t[x])) {
    var lt = /var|wvar/.test(t[x].k); x++;
    while (x < b && texAttach(t[x])) x++;
    if (lt && x < b && t[x].k === 'open' && t[x].v === '(') { var c2 = texMatch(t, x, 1, x, b); if (c2 > 0) x = c2 + 1; }   /* g'(x) */
  }
  else return -1;
  while (x < b && texAttach(t[x])) x++;
  return x;
}
function texUnitEnd(t, x, b) {   /* past "g", "g/mol", "kJ/(mol·K)", "m²" that start at x */
  while (x < b && (t[x].unit || t[x].k === 'supch' || (t[x].unit === undefined && /open|close/.test(t[x].k) && ((t[x + 1] && t[x + 1].unit) || (t[x - 1] && (t[x - 1].unit || t[x - 1].k === 'supch')))) || (t[x].k === 'sym' && /[\/·]/.test(t[x].v) && t[x + 1] && (t[x + 1].unit || (t[x + 1].k === 'open' && t[x + 2] && t[x + 2].unit))))) x++;
  return x;
}
function texFracs(t, a, b) {
  var res = [];
  for (var s = a; s < b; s++) {
    if (!(t[s].k === 'sym' && t[s].v === '/') || t[s].unitSlash) continue;
    var spL = s > a && t[s - 1].k === 'sp', spR = s + 1 < b && t[s + 1].k === 'sp';
    var L = texLeft(t, a, s), R = texRight(t, s, b);
    var ln = s - 1; while (ln > a && (t[ln].k === 'sp' || t[ln].k === 'supch')) ln--;
    var rn = s + 1; while (rn < b - 1 && (t[rn].k === 'sp' || t[rn].k === 'open')) rn++;
    if (L >= 0 && t[L].unit === 1) {   /* a quantity on the left: take its number too */
      if (!spL) continue;
      var q = L - 1; while (q >= a && t[q].k === 'sp') q--;
      var Lq = q >= a ? texLeft(t, a, q + 1) : -1;
      if (Lq < 0 || t[q].k === 'sym') continue;
      L = Lq;
    } else if (L >= 0 && t[ln].unit) continue;   /* g/mol, (M/s)/M */
    if (R >= 0 && t[rn].unit) continue;   /* J/(mol·K) */
    if (R >= 0 && R + 1 < b && t[R].k === 'sp' && t[R + 1].unit === 1) R = texUnitEnd(t, R + 1, b);   /* … / 137.32 g/mol */
    if (L < 0 || R < 0) continue;
    /* a slash whose numerator holds earlier fractions takes them in: (9/2)(n + 1)/n² */
    var cut = false;
    while (res.length && res[res.length - 1].r1 > L) { if (res[res.length - 1].l0 < L) { cut = true; break; } res.pop(); }
    if (cut) continue;
    var ne = s; while (ne > L && t[ne - 1].k === 'sp') ne--;
    var ds = s + 1; while (ds < R && t[ds].k === 'sp') ds++;
    var f = { l0: L, n0: L, n1: ne, d0: ds, d1: R, r1: R };
    if (t[L].k === 'open' && t[L].v === '(' && texMatch(t, L, 1, L, ne) === ne - 1) { f.n0++; f.n1--; }
    if (t[ds].k === 'open' && t[ds].v === '(' && texMatch(t, ds, 1, ds, R) === R - 1) { f.d0++; f.d1--; }
    res.push(f);
  }
  return res;
}
function texOf(t, a, b, all) {
  var fr = TEX_SCR || TEX_DEPTH > 0 ? [] : texFracs(t, a, b);   /* inside a fraction or an exponent the slash stays: (1/T₂ − 1/T₁) reads better than a fraction of fractions */
  if (!fr.length) return texOfCore(t, a, b, all);
  var int0 = TEX_INT, out = '', at = a;
  for (var x = a; x < b; x++) if (t[x].v === '∫') TEX_INT = true;
  fr.forEach(function (f) {
    if (f.l0 > at) out += texOfCore(t, at, f.l0, all);
    var top = TEX_DEPTH === 0;
    TEX_DEPTH++;
    var num = texOf(t, f.n0, f.n1, all), den = texOf(t, f.d0, f.d1, all);
    TEX_DEPTH--;
    out += (top ? '\\dfrac{' : '\\frac{') + num + '}{' + den + '}';
    at = f.r1;
  });
  if (at < b) out += texOfCore(t, at, b, all);
  TEX_INT = int0;
  return out;
}
function texOfCore(t, a, b, all) {
  var out = '', hasInt = TEX_INT;
  for (var x = a; x < b; x++) if (t[x].v === '∫') hasInt = true;
  for (var i = a; i < b; i++) {
    var k = t[i], v = k.v;
    if (k.k === 'sp') {   /* between two upright words (mol HI, mol e⁻) the space is kept */
      var lw = null, rw = null, rom = function (z) { return z && (z.k === 'chem' || z.unit || z.k === 'word'); };
      for (var z1 = i - 1; z1 >= a; z1--) if (t[z1].k !== 'sp') { lw = t[z1]; break; }
      for (var z2 = i + 1; z2 < b; z2++) if (t[z2].k !== 'sp') { rw = t[z2]; break; }
      out += (rom(lw) && rom(rw) && !(rw.unit === 1)) || (lw && lw.k === 'chem' && rw && /num|var|wvar/.test(rw.k)) ? '\\ ' : ' '; continue;
    }
    if (k.k === 'chem') { out += k.tex; continue; }
    if (k.k === 'state') { out += '\\mathrm{' + v + '}'; continue; }
    if (k.k === 'subch' && k.tex) { out += '_{' + k.tex + '}'; continue; }
    if (k.k === 'subch') { out += '_{' + v.split('').map(function (c) { return TEX_SUBC[c]; }).join('') + '}'; continue; }
    if (k.k === 'num') { out += v; continue; }
    if (k.k === 'fn') { out += '\\' + v + ' '; continue; }
    if (k.unit) { out += (k.unit === 2 ? '' : '\\,') + '\\mathrm{' + v + '}'; continue; }
    if (k.k === 'var' || k.k === 'wvar') { out += hasInt && /^d[a-zA-Zθ]$/.test(v) ? '\\,d' + v.slice(1) : v; continue; }
    if (k.k === 'supch') { out += '^{' + v.split('').map(function (c) { return TEX_SUP[c]; }).join('') + '}'; continue; }
    if (k.k === 'open' || k.k === 'close') { out += v === '{' ? '\\{' : v === '}' ? '\\}' : v; continue; }
    if (k.k === 'sym' && v === '√') {
      var n = i + 1; while (n < b && t[n].k === 'sp') n++;
      if (n < b && t[n].k === 'open') {   /* √(…) */
        var d = 0, e = n;
        for (; e < b; e++) { if (t[e].k === 'open') d++; else if (t[e].k === 'close' && !--d) break; }
        if (e < b) { out += '\\sqrt{' + texOf(t, n + 1, e, true) + '}'; i = e; continue; }
      }
      if (n < b && /num|var|wvar|fn/.test(t[n].k)) { out += '\\sqrt{' + texOf(t, n, n + 1, true) + '}'; i = n; continue; }
      out += '\\sqrt{\\phantom{x}}'; continue;
    }
    if (k.k === 'sym' && /[−-]/.test(v)) { var pv2 = null; for (var z = i - 1; z >= a; z--) if (t[z].k !== 'sp') { pv2 = t[z]; break; } if (pv2 && pv2.k === 'sym' && /[\/×·*^]/.test(pv2.v)) { out += '{-}'; continue; } }
    if (k.k === 'sym' && v === '|' && texChem()) { out += '|\\allowbreak '; continue; }   /* cell notation Zn(s)|Zn²⁺||Cu²⁺|Cu(s) may wrap */
    if (k.k === 'sym') { out += TEX_SYM[v] !== undefined ? TEX_SYM[v] : v; continue; }
    if (k.k === 'cmd') { out += texCmdL(k); continue; }
    if (k.k === 'punct') { out += v === ',' ? ',\\,' : v === ':' ? ':' : v === ';' ? ';\;' : v === '.' ? '.' : '\\text{' + v + '}'; continue; }
    if (k.k === 'word') {   /* only reached inside a fraction, root or power: short ones are variables, longer ones stay upright */
      out += texUnit(v) ? '\\,\\mathrm{' + v + '}' : /^[a-zA-Z]{1,2}$/.test(v) ? v : '\\text{' + v.replace(/[\\{}$&#^_%~]/g, '') + '}';
      continue;
    }
    if (k.k === 'ph') { throw new Error('figure inside math'); }
    if (v === '&') { out += '\\&'; continue; }
    out += v.replace(/[\\{}$&#^_%~]/g, function (c) { return '\\' + c; });
  }
  return out;
}
var TEX_DEPTH = 0;
function texCmdL(k) {
  var A = k.a;
  if (k.c === 'sub' || k.c === 'sup') { TEX_DEPTH += 2; TEX_SCR++; var ss = (k.c === 'sub' ? '_{' : '^{') + texAll(A[0]) + '}'; TEX_DEPTH -= 2; TEX_SCR--; return ss; }
  if (k.c === 'frac') { TEX_DEPTH++; var fr = (TEX_DEPTH > 1 ? '\\frac{' : '\\dfrac{') + texAll(A[0]) + '}{' + texAll(A[1] || '') + '}'; TEX_DEPTH--; return fr; }
  if (k.c === 'sqrt') return '\\sqrt{' + texAll(A[0]) + '}';
  if (k.c === 'lim') { TEX_SCR++; var lm = '\\lim\\limits_{' + texAll(A[0]) + '}'; TEX_SCR--; return lm; }
  if (k.c === 'arrow') return '\\vec{' + texAll(A[0]) + '}';
  if (k.c === 'vec') return '\\begin{bmatrix}' + A[0].split(',').map(function (c) { return texAll(c.trim()); }).join('\\\\') + '\\end{bmatrix}';
  if (k.c === 'mat') {
    var rows = A[0].split(';').map(function (r) { return r.split(',').map(function (c) { return texAll(c.trim()); }); }), n = rows[0].length;
    var spec = k.aug ? new Array(n).join('c') + '|c' : new Array(n + 1).join('c');
    return '\\left[\\begin{array}{' + spec + '}' + rows.map(function (r) { return r.join('&'); }).join('\\\\') + '\\end{array}\\right]';
  }
  /* cases: "expr | cond;; expr | cond" */
  return '\\begin{cases}' + A[0].split(';;').map(function (r) {
    var p = r.lastIndexOf(' | '), e = p < 0 ? r : r.slice(0, p), c = p < 0 ? '' : r.slice(p + 3);
    return texAll(e.trim()) + (c ? '&\\text{if } ' + texAll(c.trim()) : '');
  }).join('\\\\') + '\\end{cases}';
}
/* the runs of math in a sentence: [start, end) token ranges worth typesetting */
function texRunsOf(t) {
  var runs = [], st = -1, depth = 0, strong = false, body = false;
  var close = function (end) {
    if (st >= 0) {
      var e = end; while (e > st && (t[e - 1].k === 'sp' || (t[e - 1].k === 'punct' && t[e - 1].v !== ')'))) e--;
      var s0 = st; while (s0 < e && t[s0].k === 'sp') s0++;
      var d = 0, ok = true;
      for (var x = s0; x < e; x++) { if (t[x].k === 'open') d++; else if (t[x].k === 'close' && --d < 0) ok = false; }
      if (d > 0 && t[e - 1].k === 'open') { e--; d--; while (e > s0 && t[e - 1].k === 'sp') e--; if (e > s0 && t[e - 1].k === 'sym') ok = false; }   /* "y = 0 (the x-axis)": leave the trailing bracket as text */
      if (d > 0 && t[s0].k === 'open') { s0++; d--; }   /* "(the curves meet at x = 1)": leave the opening bracket as text */
      if (t[s0] && t[s0].k === 'sym' && t[s0].v === '/') {
        s0++; while (s0 < e && t[s0].k === 'sp') s0++;
        var st2 = false; for (var y = s0; y < e; y++) if ((/sym|supch|subch|cmd|fn|var/.test(t[y].k) && t[y].v !== '%') || (t[y].k === 'chem' && t[y].strong)) st2 = true;
        if (!st2) ok = false;
      }
      if (ok && d === 0 && strong && body && e > s0) runs.push([s0, e]);
    }
    st = -1; depth = 0; strong = false; body = false;
  };
  /* units: a unit word after a number and a space (10 m, 3 cm/s, 250π cm³), upright */
  for (var u = 0; u < t.length; u++) {
    var tk = t[u];
    if (!/word|var|wvar/.test(tk.k)) continue;
    if (/^[CFK]$/.test(tk.v) && t[u - 1] && t[u - 1].k === 'sym' && t[u - 1].v === '°') { tk.unit = 2; tk.k = 'wvar'; continue; }   /* °C */
    if (!texUnit(tk.v)) continue;
    var b1 = t[u - 1], b2 = t[u - 2];
    if (/^[AC]$/.test(tk.v) && !(b2 && (b2.k === 'supch' || (b2.k === 'num' && /\./.test(b2.v)))) && !(t[u + 1] && t[u + 1].k === 'sym' && /[\/·]/.test(t[u + 1].v))) continue;
    if (b1 && b1.k === 'sp' && b2 && (b2.k === 'num' || (b2.k === 'sym' && b2.v === 'π') || b2.k === 'supch')) tk.unit = 1;
    else if (b1 && b1.k === 'sp' && b2 && b2.k === 'word' && /^(in|of|per)$/.test(b2.v)) tk.unit = 2;   /* "in m", "in cm/s" */
    else {   /* cm/s, cm²/s, M⁻¹·s⁻¹, J/(mol·K) */
      var w2 = u - 1, joined = false;
      while (w2 >= 0 && ((t[w2].k === 'sym' && /[\/·]/.test(t[w2].v)) || t[w2].k === 'open' || t[w2].k === 'close' || t[w2].k === 'supch')) { if (t[w2].k === 'sym' || t[w2].k === 'open') joined = true; w2--; }
      if (joined && w2 >= 0 && t[w2].unit) tk.unit = 2;
    }
    if (tk.unit) { tk.k = 'wvar'; if (b1 && b1.k === 'sym' && b1.v === '/') b1.unitSlash = true; }
  }
  for (var i = 0; i < t.length; i++) {
    var k = t[i], prev = null, next = null, gapP = false, gapN = false;
    for (var p = i - 1; p >= 0; p--) { if (t[p].k !== 'sp') { prev = t[p]; break; } gapP = true; }
    for (var q = i + 1; q < t.length; q++) { if (t[q].k !== 'sp') { next = t[q]; break; } gapN = true; }
    var nearMath = function (z, gap) { return z && (/sym|open|close|cmd|supch|subch|chem|state/.test(z.k) || (z.k === 'num' && !gap)) && !(z.k === 'sym' && z.v === '%'); };
    var isMath = false, isStrong = false;
    if (k.k === 'sym' || k.k === 'supch' || k.k === 'subch' || k.k === 'cmd' || k.k === 'fn') { isMath = true; isStrong = !(k.k === 'sym' && k.v === '%'); }
    else if (k.k === 'chem' && k.strong) { isMath = true; isStrong = true; }
    else if (k.k === 'chem') { isMath = st >= 0 || (next && ((next.k === 'sym' && /[+→⇌=]/.test(next.v)) || next.k === 'state')); }
    else if (k.k === 'state') { isMath = st >= 0; }
    else if (k.k === 'var') { isMath = true; isStrong = true; }
    else if (k.k === 'wvar' && k.unit) { isMath = st >= 0 || (k.unit === 2 && !gapN && next && (next.k === 'supch' || (next.k === 'sym' && next.v === '/'))); }   /* "in cm²/s" */
    else if (k.k === 'wvar') { var nm = nearMath(prev, gapP) || nearMath(next, gapN); isMath = nm || (st >= 0 && strong && !/^[aA]$/.test(k.v)); isStrong = nm; }
    else if (k.k === 'num' || k.k === 'open' || k.k === 'close') isMath = true;
    else if (k.k === 'sp') { if (st >= 0) continue; else continue; }
    else if (k.k === 'punct' && k.v === ',' && st >= 0 && depth > 0) {
      /* an interval or point of plain numbers, [0, 2] or (0, 1), is maths like [0, π/4] is */
      if (prev && prev.k === 'num' && next && next.k === 'num') { var z = q + 1; while (z < t.length && t[z].k === 'sp') z++; if (t[z] && t[z].k === 'close') strong = true; }
      continue;
    }
    else if (k.k === 'punct' && k.v === '.' && st >= 0 && next && next.k === 'num' && t[i + 1] && t[i + 1].k === 'num') continue;
    if (k.k === 'close' && st >= 0 && depth === 0) { close(i); continue; }
    if (k.k === 'close' && st < 0) continue;
    if (!isMath) { close(i); continue; }
    if (st < 0) st = i;
    if (k.k === 'open') depth++; else if (k.k === 'close') depth--;
    if (isStrong) strong = true;
    if (/num|var|wvar|fn|cmd|supch|subch|chem/.test(k.k) || (k.k === 'sym' && TEX_GREEK.indexOf(k.v) >= 0) || k.v === '∞') body = true;
  }
  close(t.length);
  var solo = t.filter(function (k) { return k.k !== 'sp'; });
  if (!runs.length && solo.length === 1 && solo[0].k === 'wvar' && /^[a-zA-Z]$/.test(solo[0].v)) { var at = t.indexOf(solo[0]); runs.push([at, at + 1]); }
  return runs;
}
var TEX_CACHE = {};
/* brackets around a fraction grow to fit it: (1/(2x)) → \left( \dfrac{1}{2x} \right) */
function texGrow(tex) {
  var st = [], br = 0, pairs = [];
  for (var i = 0; i < tex.length; i++) {
    var c = tex.charAt(i);
    if (c === '\\') { i++; continue; }   /* \{ \( and commands: skip the next char */
    if (c === '{') br++; else if (c === '}') br--;
    else if (c === '(' || c === '[') st.push({ at: i, br: br, c: c });
    else if (c === ')' || c === ']') {
      var o = st.pop();
      if (!o || o.br !== br || (o.c === '(') !== (c === ')')) return tex;
      var inner = tex.slice(o.at, i);
      /* a long bracket stays plain: \left…\right can't wrap onto the next line on a phone */
      if (/\\d?frac/.test(inner) && !/\\left$|\\right$/.test(tex.slice(0, o.at)) && inner.replace(/\\[a-zA-Z]+|[{}^_\s]/g, '').length <= 24) pairs.push([o.at, i]);
    }
  }
  if (st.length) return tex;
  pairs.sort(function (a, b) { return b[0] - a[0]; });
  var marks = [];
  pairs.forEach(function (p) { marks.push([p[0], '\\left'], [p[1], '\\right']); });
  marks.sort(function (a, b) { return b[0] - a[0]; });
  marks.forEach(function (m) { tex = tex.slice(0, m[0]) + m[1] + tex.slice(m[0]); });
  return tex;
}
/* fmt's LaTeX pass: every math run in s becomes KaTeX HTML (kept aside in keep[]), the rest is left as it was */
function texPass(s, keep) {
  var hold = [];
  s = s.replace(/<svg[\s\S]*?<\/svg>|<pre[\s\S]*?<\/pre>|<code[\s\S]*?<\/code>|<(?!\/?(?:sub|sup)>)[^>]+>/g, function (m) { hold.push(m); return '\u000b' + (hold.length - 1) + '\u000c'; });
  var t = texToks(s), runs = texRunsOf(t), out = '', at = 0;
  var src = function (a, b) { return t.slice(a, b).map(texSrc).join(''); };
  runs.forEach(function (r) {
    out += src(at, r[0]);
    var raw = src(r[0], r[1]), html = null;
    try {
      var tex = texOf(t, r[0], r[1], false);
      tex = texGrow(tex);
      html = TEX_CACHE[tex] || (TEX_CACHE[tex] = katex.renderToString(tex, { throwOnError: true, strict: 'ignore', output: 'html' }));
    } catch (e) { if (typeof TEX_STRICT !== 'undefined' && TEX_STRICT) throw new Error('KaTeX: ' + e.message + ' in ' + raw); html = null; }
    if (html) { keep.push(html); out += '\u0005' + (keep.length - 1) + '\u0006'; } else out += raw;
    at = r[1];
  });
  out += src(at, t.length);
  return out.replace(/\u000b(\d+)\u000c/g, function (m, i) { return hold[+i]; });
}
function texSrc(k) {   /* a token back as the text it came from */
  if (k.src) return k.src;
  if (k.k !== 'cmd') return k.v;
  var A = k.a;
  if (k.c === 'sub' || k.c === 'sup') return '<' + k.c + '>' + A[0] + '</' + k.c + '>';
  if (k.c === 'mat') return '[[' + (k.aug ? '|' : '') + A[0] + ']]';
  if (k.c === 'vec') return '{{' + A[0] + '}}';
  if (k.c === 'arrow') return '~' + A[0] + '~';
  return '#' + k.c + A.map(function (x) { return '{' + x + '}'; }).join('');
}
function fmt(s) {
  if (s == null) return '';
  var keep = [];
  s = String(s)
    .replace(/\u0001([\s\S]*?)\u0002/g, function (m, c) { keep.push('<pre class="code">' + hl(c) + '</pre>'); return '\u0005' + (keep.length - 1) + '\u0006'; })
    .replace(/\u0003([\s\S]*?)\u0004/g, function (m, c) { keep.push('<code class="ic">' + hl(c) + '</code>'); return '\u0005' + (keep.length - 1) + '\u0006'; });
  if (texLatexOn()) s = texPass(s, keep);
  s = tex(s)
    .replace(/\[\[(\|)?([^\]]+)\]\]/g, function (m, aug, b) { return matHTML(b, !!aug); })
    .replace(/\{\{([^}]*)\}\}/g, function (m, b) { return vecHTML(b); })
    .replace(/~([^~]+)~/g, '<span class="vv">$1</span>')
    .replace(/\^\{([^}]*)\}/g, '<sup>$1</sup>')
    .replace(/_\{([^}]*)\}/g, '<sub>$1</sub>');
  return s.replace(/\u0005(\d+)\u0006/g, function (m, i) { return keep[+i]; });
}
function codeTile(s) { return hl(String(s)); }
