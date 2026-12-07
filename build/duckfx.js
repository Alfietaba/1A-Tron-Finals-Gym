/* ============================================================
   SPECIAL ITEMS: the items past 50,000 XP change what the duck does.
   bird.js calls in here when the duck is tapped, dropped, lands, heads home, moves and explodes;
   each hook returns true (or a line to say) when an item took over, and false to carry on as usual.
   Drawings live with the rest of the items in bird.js; looks that need no code (rain, sparkles, steam) are CSS.
   ============================================================ */
function fxWear(id) { var b = birdCfg(); return b.col === id || b.hat === id || b.acc === id; }
function fxSnd() { return !!birdCfg().q; }

/* ---------- tapping ---------- */
function fxPoke(w, quiet) {   /* returns a line to say, or null */
  var b = birdCfg(), r = Math.random();
  if (b.acc === 'buff') {   /* every pet gets a flex */
    w.classList.remove('flex'); void w.offsetWidth; w.classList.add('flex');
    clearTimeout(w._fx); w._fx = setTimeout(function () { w.classList.remove('flex'); }, 1700);
    if (fxSnd()) { Snd.init(); Snd.tone(150, 0.05, 0.22, 'sawtooth', 0.05, 110); }
    if (r < 0.6) return ['Feel these guns!', 'Do you even quack?', 'Gains!', 'Leg day is tomorrow.', 'Studying AND lifting.', 'Pure protein. And seeds.'][Math.floor(Math.random() * 6)];
  }
  if (b.hat === 'poophat' && !quiet && r < 0.6) return fxToot(w);
  if (b.hat === 'magic' && !quiet && r < 0.34) { fxVanish(w); return 'Ta-da!'; }
  if (b.acc === 'trophy' && r < 0.45) return ['Champion!', 'Number one duck!', 'Look what we won!'][Math.floor(Math.random() * 3)];
  if (b.hat === 'cloud' && r < 0.35) return 'Look, a rainbow!';
  if (b.hat === 'dcrown' && r < 0.35) return 'Sparkly!';
  if (b.hat === 'alien' && r < 0.3) return 'Take me to your leader. Quack.';
  return null;
}
/* the gift poop hat: a toot, a little green cloud out the back, and a line about it */
var FX_TOOT = ['Excuse me.', 'Pardon me!', 'Wasn\u2019t me.', 'Better out than in.', 'Oops. That one was loud.', 'Merry Christmas to you too.', 'Smells like XP.'];
function fxTootSound(at, len) {   /* a wobbly low buzz with a rasp of noise on top */
  Snd.init(); var c = Snd.ctx;
  if (c && G.snd) {
    var t0 = c.currentTime + at, o = c.createOscillator(), lfo = c.createOscillator(), lg = c.createGain(), g = c.createGain(), lp = c.createBiquadFilter();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(95 + Math.random() * 40, t0); o.frequency.exponentialRampToValueAtTime(58, t0 + len);
    lfo.type = 'square'; lfo.frequency.value = 22 + Math.random() * 14; lg.gain.value = 30; lfo.connect(lg); lg.connect(o.frequency);
    lp.type = 'lowpass'; lp.frequency.value = 520;
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.32, t0 + 0.03); g.gain.setValueAtTime(0.3, t0 + len * 0.7); g.gain.exponentialRampToValueAtTime(0.0001, t0 + len);
    o.connect(lp); lp.connect(g); g.connect(c.destination); o.start(t0); lfo.start(t0); o.stop(t0 + len + 0.05); lfo.stop(t0 + len + 0.05);
  }
  if (typeof songNoise === 'function') songNoise(at, len, 'bandpass', 300, 140, 0.18, 2);
}
function fxToot(w) {
  w.classList.remove('toot'); void w.offsetWidth; w.classList.add('toot');
  clearTimeout(w._tt); w._tt = setTimeout(function () { w.classList.remove('toot'); }, 1300);
  if (fxSnd()) fxTootSound(0.12, 0.32 + Math.random() * 0.3);
  buzz([20, 30, 20, 30, 40]);
  return FX_TOOT[Math.floor(Math.random() * FX_TOOT.length)];
}
function fxVanish(w) {   /* a puff of smoke, gone, and back again */
  w.classList.remove('magic'); void w.offsetWidth; w.classList.add('magic');
  clearTimeout(w._mg); w._mg = setTimeout(function () { w.classList.remove('magic'); }, 1450);
  if (fxSnd()) { Snd.init(); Snd.tone(1320, 0, 0.12, 'triangle', 0.07, 1760); Snd.tone(990, 0.9, 0.22, 'triangle', 0.07, 1480); Snd.tone(1480, 1.02, 0.22, 'triangle', 0.06, 1980); }
}

/* ---------- dropping ---------- */
function fxDrop(w, vx) {   /* let go gently (not a throw): true if an item handles the fall */
  var b = birdCfg(), fall = w._home.y - w._pos.y;
  if (b.hat === 'magic') {   /* vanishes where you let go and pops up back home */
    fxVanish(w);
    w._tm = setTimeout(function () { birdGoHome(w); w.classList.add('magic'); setTimeout(function () { birdSay(w, 'Ta-da!', 1600); }, 500); }, 560);
    return true;
  }
  if (b.acc === 'balloon' && fall >= 14) { fxFloat(w, vx); return true; }
  return false;
}
function fxFloat(w, vx) {   /* drifts down under the balloon, swaying, and lands on its feet */
  var btn = w.querySelector('.bird-btn'), x0 = w._pos.x, y0 = w._pos.y, gy = w._home.y, maxX = window.innerWidth - w.offsetWidth;
  var v = Math.max(-500, Math.min(500, vx || 0)) * 0.25, vy = 0, y = y0, last = performance.now(), t = 0;
  w.classList.add('floaty');
  birdSay(w, ['Wheee… floating!', 'Gently does it.', 'Look, I’m flying! Sort of.'][Math.floor(Math.random() * 3)], 1800);
  var step = function (now) {
    var dt = Math.min(0.032, (now - last) / 1000); last = now; t += dt;
    vy = Math.min(115, vy + 240 * dt); y += vy * dt;
    var x = Math.max(0, Math.min(maxX, x0 + v * (1 - Math.exp(-t * 1.4)) / 1.4 + Math.sin(t * 2.3) * 14));
    btn.style.rotate = (Math.cos(t * 2.3) * 7).toFixed(1) + 'deg';
    if (y >= gy) { birdAt(w, x, gy); btn.style.rotate = ''; w.classList.remove('floaty'); if (fxSnd()) Snd.tone(330, 0, 0.08, 'sine', 0.06, 260); birdWalk(w); return; }
    birdAt(w, x, y); w._raf = requestAnimationFrame(step);
  };
  w._raf = requestAnimationFrame(step);
}
function fxLand(w, fall) {   /* hits the ground after a drop: true if an item handles it */
  if (birdCfg().acc === 'pogo') { fxPogo(w, fall, true); return true; }
  return false;
}
/* bounces on the spot a few times, then boings home in hops */
function fxPogo(w, fall, bounce) {
  var x = w._pos.x, gy = w._home.y, dx = w._home.x - x, segs = [];
  if (bounce) { var hh = Math.min(170, Math.max(55, fall * 0.55)); for (var i = 0; i < 3; i++) { segs.push({ h: hh, dx: 0 }); hh *= 0.58; } }
  var n = Math.max(1, Math.ceil(Math.abs(dx) / 70));
  if (Math.abs(dx) > 3) for (var j = 0; j < n; j++) segs.push({ h: 34, dx: dx / n });
  if (bounce) birdSay(w, 'Boing! Boing!', 1500);
  var k = 0;
  var next = function () {
    if (k >= segs.length) { w.classList.remove('pogo-sq', 'pogo-up', 'walk-l', 'walk-r'); birdGoHome(w); return; }
    var sg = segs[k++], x0 = w._pos.x, T = 2 * Math.sqrt(2 * sg.h / DUCK_G), t0;
    if (sg.dx) { w.classList.toggle('walk-r', sg.dx > 0); w.classList.toggle('walk-l', sg.dx < 0); }
    w.classList.add('pogo-sq'); w.classList.remove('pogo-up');
    w._tm = setTimeout(function () {
      w.classList.remove('pogo-sq'); w.classList.add('pogo-up');
      if (fxSnd()) { Snd.init(); Snd.tone(200, 0, 0.2, 'sine', 0.09, 560); }
      t0 = performance.now();
      var step = function (now) {
        var tt = Math.min(T, (now - t0) / 1000), up = (T / 2) * DUCK_G * tt - 0.5 * DUCK_G * tt * tt;
        birdAt(w, x0 + sg.dx * tt / T, gy - Math.max(0, up));
        if (tt < T) { w._raf = requestAnimationFrame(step); return; }
        next();
      };
      w._raf = requestAnimationFrame(step);
    }, 90);
  };
  next();
}

/* ---------- heading home ---------- */
function fxWalk(w) {   /* on its way back to the corner: true if an item takes it there instead of walking */
  var b = birdCfg();
  if (b.hat === 'alien') { fxBeam(w); return true; }
  if (b.acc === 'skate') { fxRoll(w); return true; }
  if (b.acc === 'pogo') { fxPogo(w, 0, false); return true; }
  return false;
}
function fxRoll(w) {   /* glides home on the skateboard, leaning in, wheels spinning */
  var x0 = w._pos.x, y = w._home.y, dx = w._home.x - x0, dist = Math.abs(dx), dur = Math.min(2.2, Math.max(0.6, dist / 300)), t0 = performance.now();
  w.classList.add('roll', dx > 0 ? 'walk-r' : 'walk-l');
  if (fxSnd() && typeof songNoise === 'function') songNoise(0, dur, 'lowpass', 420, 260, 0.16, 0.8);
  var step = function (now) {
    var k = Math.min(1, (now - t0) / (dur * 1000)), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    birdAt(w, x0 + dx * e, y);
    if (k < 1) { w._raf = requestAnimationFrame(step); return; }
    w.classList.remove('roll'); birdGoHome(w);
  };
  w._raf = requestAnimationFrame(step);
}
var FX_UFO = '<svg viewBox="0 0 96 210" aria-hidden="true"><defs><linearGradient id="fx-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9dffb0" stop-opacity=".75"/><stop offset="1" stop-color="#9dffb0" stop-opacity="0"/></linearGradient></defs>' +
  '<path class="beam" d="M34 36H62L88 205H8Z" fill="url(#fx-beam)"/>' +
  '<path d="M28 26Q28 6 48 6T68 26Z" fill="rgba(170,230,255,.85)" stroke="#8fc7ea" stroke-width="1.2"/><circle cx="48" cy="19" r="6.5" fill="#7dff8a"/><circle cx="45.6" cy="18" r="1.4" fill="#1f2233"/><circle cx="50.4" cy="18" r="1.4" fill="#1f2233"/>' +
  '<ellipse cx="48" cy="29" rx="45" ry="11" fill="#a3acba" stroke="#7c8596" stroke-width="1.2"/><ellipse cx="48" cy="26" rx="34" ry="5" fill="#c9d0db"/>' +
  '<g class="lights"><circle cx="20" cy="31" r="3" fill="#ffd60a"/><circle cx="48" cy="36" r="3" fill="#ff5fa2"/><circle cx="76" cy="31" r="3" fill="#5ac8fa"/></g></svg>';
function fxBeam(w) {   /* a flying saucer comes down, beams the duck up, carries it to its corner and lowers it in */
  var ufo = h('div', 'fx-ufo'); ufo.innerHTML = FX_UFO; document.body.appendChild(ufo); w._ufo = ufo;
  var dw = w.offsetWidth, dh = w.offsetHeight, x = w._pos.x, y = w._pos.y, hx = w._home.x, hy = w._home.y;
  var at = function (ux, uy) { ufo.style.transform = 'translate(' + (ux + dw / 2 - 48).toFixed(1) + 'px,' + uy.toFixed(1) + 'px)'; };
  var hover = Math.max(10, Math.min(y, hy) - dh * 0.55 - 60), lift = hover + 52, ease = function (k) { return k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
  var plan = [   /* [ms, what happens] */
    [650, function (k) { at(x, -130 + (hover + 130) * (1 - Math.pow(1 - k, 3))); }],
    [260, function () { ufo.classList.add('on'); }],
    [700, function (k) { w.classList.add('held', 'beamed'); birdAt(w, x, y + (lift - y) * ease(k)); }],
    [Math.min(1500, Math.max(500, Math.abs(hx - x) * 1.4)), function (k) { var xx = x + (hx - x) * ease(k); at(xx, hover + Math.sin(k * Math.PI * 3) * 3); birdAt(w, xx, lift + Math.sin(k * Math.PI * 3) * 3); }],
    [650, function (k) { birdAt(w, hx, lift + (hy - lift) * ease(k)); }],
    [200, function () { ufo.classList.remove('on'); w.classList.remove('held', 'beamed'); }],
    [520, function (k) { at(hx + k * 60, hover - (hover + 160) * k * k); }]
  ];
  if (fxSnd()) { Snd.init(); Snd.tone(420, 0, 0.9, 'sine', 0.05, 900); Snd.tone(900, 0.9, 0.8, 'sine', 0.04, 600); }
  birdSay(w, ['Beam me up!', 'My friends are here!', 'Taxi!'][Math.floor(Math.random() * 3)], 1800);
  var i = 0, t0 = performance.now();
  var step = function (now) {
    var p = plan[i], k = Math.min(1, (now - t0) / p[0]);
    p[1](k);
    if (k >= 1) { i++; t0 = now; if (i >= plan.length) { ufo.remove(); w._ufo = null; birdGoHome(w); return; } }
    w._raf = requestAnimationFrame(step);
  };
  w._raf = requestAnimationFrame(step);
}

/* ---------- moving: the rainbow trail ---------- */
function fxTrail(w, x, y) {
  var b = birdCfg(), tp = b.acc === 'tp';
  if ((b.col !== 'prism' && !tp) || reduced) return;
  var cx = x + w.offsetWidth / 2, cy = y + w.offsetHeight * 0.6, l = w._tl;
  if (l && Math.hypot(cx - l.x, cy - l.y) < (tp ? 16 : 9)) return;
  var ang = l ? Math.atan2(cy - l.y, cx - l.x) * 180 / Math.PI : 0;
  w._tl = { x: cx, y: cy };
  if (document.querySelectorAll('.fx-trail').length > 60) return;
  if (tp) {   /* toilet paper squares, one after another, that flutter down and fade */
    var sv = w.querySelector('.bd'), fl = sv && /^matrix\(-1/.test(getComputedStyle(sv).transform);   /* which way it faces: the roll is on its back */
    cx = x + w.offsetWidth * (fl ? 0.755 : 0.245); cy = y + w.offsetHeight * 0.67;
    var sq = h('div', 'fx-trail tp'); sq.style.setProperty('--at', 'translate(' + (cx - 9).toFixed(1) + 'px,' + (cy - 9).toFixed(1) + 'px) rotate(' + (ang + (Math.random() - 0.5) * 30).toFixed(0) + 'deg)');
    document.body.appendChild(sq); setTimeout(function () { sq.remove(); }, 1500); return;
  }
  var d = h('div', 'fx-trail'); d.style.setProperty('--at', 'translate(' + (cx - 17).toFixed(1) + 'px,' + (cy - 11).toFixed(1) + 'px) rotate(' + ang.toFixed(0) + 'deg)');
  document.body.appendChild(d); setTimeout(function () { d.remove(); }, 820);
}

/* ---------- exploding ---------- */
function fxPoofCols(c) { return birdCfg().col === 'prism' ? ['#ff5e62', '#ffb03b', '#ffe14d', '#4cd964', '#3fa9f5', '#a66bff'] : null; }
var FX_POOP = '<svg viewBox="0 0 16 14" aria-hidden="true"><path d="M1.6 13Q.4 10.6 3 10Q2.2 7.4 5 7Q5 4.2 8 3.6Q9 1.4 10.6.6Q9.8 2.6 11 3.8Q13.4 4.6 12.6 7Q15.2 7.6 14 10Q16 11 14.4 13Z" fill="#7a4724" stroke="#5a3215" stroke-width=".8" stroke-linejoin="round"/><path d="M3.4 11.4Q5 10.6 7 10.8M6 8.6Q7.4 8 9 8.2" stroke="#b07a46" stroke-width=".8" stroke-linecap="round" fill="none"/></svg>';
function fxBit(i, fill, rib) {   /* what flies out: feathers, diamond shards, or (the gift feathers) little poops */
  if (birdCfg().col === 'poop') return i % 4 === 3 ? null : { cls: 'poo', w: 21, h: 18, heavy: true, svg: FX_POOP };
  if (birdCfg().col === 'diamond') return { cls: 'shard', w: 12, h: 16, svg: '<svg viewBox="0 0 12 16" aria-hidden="true"><path d="M6 .4L11.6 6L6 15.6L.4 6Z" fill="' + (i % 3 ? '#e4f7ff' : '#bfe9ff') + '" stroke="#8fc7ea" stroke-width=".8" stroke-linejoin="round"/><path d="M.4 6H11.6M6 .4L4.2 6L6 15.6L7.8 6Z" fill="none" stroke="#a9dcf7" stroke-width=".6"/></svg>' };
  return null;
}
/* extra bits that burst out with the feathers: the piñata's candy, a popped balloon */
function fxExtraBits(lay, F, cx, cy, base, ground) {
  var b = birdCfg(), add = [];
  if (b.col === 'poop') {   /* a squelch, and a fly or two to come and see */
    if (fxSnd() && typeof songNoise === 'function') { songNoise(0, 0.35, 'lowpass', 900, 120, 0.55, 3); Snd.tone(70, 0.02, 0.3, 'sawtooth', 0.06, 45); }
    setTimeout(function () { var w = document.getElementById('bird'); if (w) birdSay(w, ['Splat.', 'Well, that stinks.', 'Squelch!'][Math.floor(Math.random() * 3)], 1500); }, 350);
  }
  if (b.acc === 'tp') {
    for (var q = 0; q < 12; q++) add.push({ cls: 'tps', w: 13, h: 13, svg: '<svg viewBox="0 0 13 13" aria-hidden="true"><rect x=".5" y=".5" width="12" height="12" rx="1" fill="#fbfbf6" stroke="#d4d4ca" stroke-width=".8"/><path d="M.5 6.5h12" stroke="#c9c9bf" stroke-width=".7" stroke-dasharray="1.2 1"/></svg>' });
  }
  if (b.col === 'diamond' && fxSnd()) { Snd.init(); [2637, 3136, 2349, 3520].forEach(function (f, i) { Snd.tone(f, 0.03 + i * 0.07, 0.35, 'triangle', 0.035); }); }
  if (b.acc === 'pinata') {
    var cc = ['#ff5fa2', '#ffd23f', '#3fa9f5', '#4cd964', '#a66bff', '#ff8f5a'];
    for (var i = 0; i < 18; i++) add.push({ cls: 'candy', w: 16, h: 10, heavy: true, svg: '<svg viewBox="0 0 16 10" aria-hidden="true"><path d="M4 5L0 1.5V8.5ZM12 5L16 1.5V8.5Z" fill="' + cc[(i + 2) % cc.length] + '"/><ellipse cx="8" cy="5" rx="4.6" ry="4" fill="' + cc[i % cc.length] + '"/><path d="M6 3.2Q8 2.2 10 3.2" stroke="#fff" stroke-width="1" fill="none" opacity=".7"/></svg>' });
    for (var j = 0; j < 8; j++) add.push({ cls: 'candy', w: 9, h: 7, svg: '<svg viewBox="0 0 9 7" aria-hidden="true"><path d="M0 1L9 0L8 7L1 6Z" fill="' + cc[j % cc.length] + '"/></svg>' });
    if (fxSnd()) { Snd.tone(880, 0.05, 0.1, 'square', 0.04, 660); setTimeout(function () { birdSay(document.getElementById('bird'), 'Candy!', 1200); }, 300); }
  }
  if (b.acc === 'balloon') {
    for (var k = 0; k < 7; k++) add.push({ cls: 'candy', w: 8, h: 8, svg: '<svg viewBox="0 0 8 8" aria-hidden="true"><path d="M1 6Q2 1 7 1Q5 4 6 7Q3 5 1 6Z" fill="#ff3b30"/></svg>' });
    if (fxSnd() && typeof songNoise === 'function') songNoise(0, 0.09, 'highpass', 2600, 1800, 0.6, 1);
  }
  add.forEach(function (a) {
    var el = document.createElement('i'), ang = base + (Math.random() - 0.5) * 3, sp = (a.heavy ? 260 : 180) + Math.random() * 380;
    el.className = 'bd-fth ' + a.cls; el.style.width = a.w + 'px'; el.style.height = a.h + 'px'; el.innerHTML = a.svg; lay.appendChild(el);
    F.push({ el: el, x: cx - a.w / 2, y: cy - a.h / 2, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 120, rot: Math.random() * 360, vr: (Math.random() - 0.5) * 900,
      ph: Math.random() * 6.28, f: 0.8 + Math.random(), amp: a.heavy ? 4 : 18, term: a.heavy ? 330 : 140, gy: ground - a.h * 0.7 - Math.random() * 6,
      rest: a.heavy ? (Math.random() < 0.5 ? 0 : 180) + (Math.random() - 0.5) * 30 : (Math.random() - 0.5) * 60, on: false, h: a.h });
  });
}
/* the phoenix doesn't scatter feathers: it bursts into flames, the embers float up and burn out, and it rises again in its corner */
var FX_EMBER = ['#ffd23f', '#ff9f1a', '#ff6a1a', '#e0241b'];
function fxPhoenix(w, side) {
  if (birdCfg().col !== 'phoenix') return false;
  var btn = w.querySelector('.bird-btn'), r = btn.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height * 0.58;
  w.classList.remove('thrown'); w.classList.add('poofed'); btn.style.rotate = '';
  birdSad(w, true);
  if (fxSnd()) { thudSound(0); if (typeof songNoise === 'function') songNoise(0, 0.9, 'bandpass', 900, 160, 0.5, 0.8); }
  buzz([45, 40, 25]);
  var lay = h('div', 'bd-poof'); w._lay = lay; document.body.appendChild(lay);
  var ring = h('div', 'bd-cloud fire'); ring.style.left = cx + 'px'; ring.style.top = cy + 'px'; lay.appendChild(ring);
  var base = side === 'r' ? Math.PI : side === 'l' ? 0 : side === 't' ? Math.PI / 2 : -Math.PI / 2, E = [];
  for (var i = 0; i < 34; i++) {
    var el = document.createElement('i'), sz = 0.6 + Math.random() * 0.8, a = base + (Math.random() - 0.5) * 3.2, sp = 160 + Math.random() * 420;
    el.className = 'bd-fth ember'; el.style.width = (10 * sz).toFixed(1) + 'px'; el.style.height = (16 * sz).toFixed(1) + 'px';
    el.innerHTML = '<svg viewBox="0 0 10 16" aria-hidden="true"><path d="M5 .5C8 5 10 8 9 11.5Q8 15.5 5 15.5T1 11.5C0 8 2 5 5 .5Z" fill="' + FX_EMBER[i % 4] + '"/><path d="M5 7C6.5 9 7 10.5 6.5 12Q6 13.6 5 13.6T3.5 12C3 10.5 3.5 9 5 7Z" fill="#fff3b0" opacity=".8"/></svg>';
    lay.appendChild(el);
    E.push({ el: el, x: cx - 5 * sz, y: cy - 8 * sz, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, ph: Math.random() * 6.28, life: 1.1 + Math.random() * 0.9 });
  }
  var t0 = performance.now(), last = t0;
  var step = function (now) {
    var dt = Math.min(0.032, (now - last) / 1000), t = (now - t0) / 1000; last = now;
    E.forEach(function (e) {
      e.vx *= Math.exp(-2.6 * dt); e.vy = e.vy * Math.exp(-2.2 * dt) - 420 * dt;   /* rises like heat */
      e.x += (e.vx + Math.sin(t * 7 + e.ph) * 24) * dt; e.y += e.vy * dt;
      var k = Math.min(1, t / e.life), sc = (1 - k) * (0.85 + 0.25 * Math.sin(t * 20 + e.ph));
      e.el.style.opacity = (1 - k * k).toFixed(2);
      e.el.style.transform = 'translate(' + e.x.toFixed(1) + 'px,' + e.y.toFixed(1) + 'px) scale(' + Math.max(0, sc).toFixed(2) + ')';
    });
    if (t < 2.1) { w._raf = requestAnimationFrame(step); return; }
    lay.remove(); w._lay = null;
    birdGoHome(w);
    var hr = btn.getBoundingClientRect(), fl = h('div', 'bd-cloud fire'); fl.style.left = (hr.left + hr.width / 2) + 'px'; fl.style.top = (hr.top + hr.height * 0.6) + 'px';
    var hl = h('div', 'bd-poof'); hl.appendChild(fl); document.body.appendChild(hl); setTimeout(function () { hl.remove(); }, 900);
    w.classList.remove('reform', 'rise'); void w.offsetWidth; w.classList.add('reform', 'rise');
    clearTimeout(w._rf); w._rf = setTimeout(function () { w.classList.remove('reform', 'rise'); }, 950);
    if (fxSnd()) { Snd.init(); Snd.tone(330, 0, 0.5, 'sawtooth', 0.04, 880); }
    birdSay(w, ['I rose from the ashes… but that still hurt.', 'Reborn. Still sad about it.', 'Phoenixes come back. Doesn’t mean it didn’t hurt.'][Math.floor(Math.random() * 3)], 2800);
  };
  w._raf = requestAnimationFrame(step);
  return true;
}
