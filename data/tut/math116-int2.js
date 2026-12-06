/* ================= MATH 116 · Integration practice part II (Petcu, Fall 2026): substitution, by parts and mixed ================= */
TUT('math116', null, [

/* ---------- indefinite: the antiderivative pinned down by one value, so the answer is a single function ---------- */
num('ip2-i1', 'k20', 'Find the antiderivative F(x) of #frac{x³}{1 + x⁴} that satisfies F(0) = 0.', 'ln(1+x^4)/4',
  'Let u = 1 + x⁴. Then du = 4x³ dx.',
  'u = 1 + x⁴, du = 4x³ dx, so the integral is ¼∫du/u = ¼ ln(1 + x⁴) + C. At x = 0 this is ¼ ln 1 = 0, so C = 0.', null, null, { kind: 'expr', pts: [-0.8, 0, 0.3, 0.9, 1.6] }),

num('ip2-i2', 'k20', 'Find the antiderivative F(x) of x²√(1 + x³) that satisfies F(0) = 0.', '(2/9)(1+x^3)^(3/2) - 2/9',
  'Let u = 1 + x³, so du = 3x² dx.',
  'u = 1 + x³ gives ⅓∫u<sup>1/2</sup> du = (2/9)(1 + x³)<sup>3/2</sup> + C. F(0) = 2/9 + C = 0, so C = −2/9.', null, null, { kind: 'expr', pts: [-0.8, 0, 0.3, 0.9, 1.6] }),

num('ip2-i3', 'k21', 'Find the antiderivative F(x) of x e<sup>2x</sup> that satisfies F(0) = 0.', 'e^(2x)(2x-1)/4 + 1/4',
  'By parts with u = x and dv = e<sup>2x</sup> dx.',
  'u = x, v = ½e<sup>2x</sup>: ∫ = ½xe<sup>2x</sup> − ½∫e<sup>2x</sup> dx = ½xe<sup>2x</sup> − ¼e<sup>2x</sup> = ¼e<sup>2x</sup>(2x − 1) + C. F(0) = −¼ + C = 0, so C = ¼.', null, null, { kind: 'expr', pts: [-0.8, 0, 0.3, 0.9, 1.6] }),

num('ip2-i4', 'k20', 'Find the antiderivative F(x) of #frac{(ln x)²}{x} (for x &gt; 0) that satisfies F(1) = 0.', '(ln(x))^3/3',
  'Let u = ln x, so du = dx/x.',
  'u = ln x turns it into ∫u² du = u³/3, so F(x) = (ln x)³/3 + C. F(1) = 0 + C = 0, so C = 0.', null, null, { kind: 'expr', pts: [0.5, 1.4, 2.2, 3.3] }),

num('ip2-i5', 'k21', 'Find the antiderivative F(x) of x² cos x that satisfies F(0) = 0.', 'x^2 sin(x) + 2x cos(x) - 2sin(x)',
  'Integrate by parts twice, differentiating the x² each time.',
  'u = x², dv = cos x dx: x² sin x − ∫2x sin x dx. Again with u = 2x: ∫2x sin x dx = −2x cos x + 2 sin x. So F = x² sin x + 2x cos x − 2 sin x + C, and F(0) = 0 gives C = 0.', null, null, { kind: 'expr', pts: [-0.8, 0, 0.3, 0.9, 1.6] }),

num('ip2-i6', 'k20', 'Find the antiderivative F(x) of #frac{e<sup>x</sup>}{1 + e<sup>2x</sup>} that satisfies F(0) = 0.', 'arctan(e^x) - pi/4',
  'Let u = e<sup>x</sup>: e<sup>2x</sup> = u² and du = e<sup>x</sup> dx.',
  'u = e<sup>x</sup> gives ∫du/(1 + u²) = arctan u, so F = arctan(e<sup>x</sup>) + C. F(0) = arctan 1 + C = π/4 + C = 0, so C = −π/4.', null, null, { kind: 'expr', pts: [-0.8, 0, 0.3, 0.9, 1.6] }),

num('ip2-i7', 'k21', 'Find the antiderivative F(x) of x² ln x (for x &gt; 0) that satisfies F(1) = 0.', 'x^3 ln(x)/3 - x^3/9 + 1/9',
  'By parts with u = ln x (it gets simpler when you differentiate it) and dv = x² dx.',
  'u = ln x, v = x³/3: ∫ = (x³/3) ln x − ∫(x³/3)(1/x) dx = (x³/3) ln x − x³/9 + C. F(1) = −1/9 + C = 0, so C = 1/9.', null, null, { kind: 'expr', pts: [0.5, 1.4, 2.2, 3.3] }),

num('ip2-i8', 'k20', 'Find the antiderivative F(x) of #frac{cos x}{(2 + sin x)²} that satisfies F(0) = 0.', '-1/(2+sin(x)) + 1/2',
  'Let u = 2 + sin x, so du = cos x dx.',
  'u = 2 + sin x gives ∫u<sup>−2</sup> du = −1/u, so F = −1/(2 + sin x) + C. F(0) = −½ + C = 0, so C = ½.', null, null, { kind: 'expr', pts: [-0.8, 0, 0.3, 0.9, 1.6] }),

num('ip2-i9', 'k20', 'Find the antiderivative F(x) of sin³x that satisfies F(0) = 0.', '-cos(x) + cos(x)^3/3 + 2/3',
  'Split off one sin x and write sin²x = 1 − cos²x, then let u = cos x.',
  'sin³x = (1 − cos²x) sin x. With u = cos x, du = −sin x dx: −∫(1 − u²) du = −u + u³/3 = −cos x + cos³x/3 + C. F(0) = −1 + ⅓ + C = 0, so C = ⅔.', null, null, { kind: 'expr', pts: [-0.8, 0, 0.3, 0.9, 1.6] }),

num('ip2-i11', 'k21', 'Find the antiderivative F(x) of x³ e<sup>x²</sup> that satisfies F(0) = 0.', 'e^(x^2)(x^2-1)/2 + 1/2',
  'Write it as x² · (x e<sup>x²</sup>) and use parts with u = x², dv = x e<sup>x²</sup> dx.',
  'u = x², dv = x e<sup>x²</sup> dx, so v = ½e<sup>x²</sup>: ∫ = ½x²e<sup>x²</sup> − ∫x e<sup>x²</sup> dx = ½x²e<sup>x²</sup> − ½e<sup>x²</sup> = ½e<sup>x²</sup>(x² − 1) + C. F(0) = −½ + C = 0, so C = ½.', null, null, { kind: 'expr', pts: [-0.8, 0, 0.3, 0.9, 1.6] }),

num('ip2-i12', 'k21', 'Find the antiderivative F(x) of x arcsin x (for −1 &lt; x &lt; 1) that satisfies F(0) = 0.', '(2x^2-1)arcsin(x)/4 + x sqrt(1-x^2)/4',
  'By parts with u = arcsin x and dv = x dx. The leftover ∫x²/√(1 − x²) dx yields to x = sin θ.',
  'u = arcsin x, v = x²/2: ∫ = (x²/2) arcsin x − ½∫x²/√(1 − x²) dx. With x = sin θ, ∫x²/√(1 − x²) dx = ½(arcsin x − x√(1 − x²)). So F = ((2x² − 1)/4) arcsin x + x√(1 − x²)/4 + C, and F(0) = 0 gives C = 0.', null, null, { kind: 'expr', pts: [-0.6, 0.1, 0.4, 0.8] }),

/* ---------- definite ---------- */
num('ip2-d1', 'k20', 'Evaluate ∫<sub>0</sub><sup>1</sup> #frac{x}{(1 + x²)²} dx exactly.', '1/4',
  'u = 1 + x², du = 2x dx, and change the limits to 1 and 2.',
  'u = 1 + x²: ½∫₁² u<sup>−2</sup> du = ½[−1/u]₁² = ½(−½ + 1) = ¼.'),

num('ip2-d2', 'k21', 'Evaluate ∫<sub>0</sub><sup>π/2</sup> x sin x dx exactly.', '1',
  'By parts with u = x, dv = sin x dx.',
  '[−x cos x]₀<sup>π/2</sup> + ∫₀<sup>π/2</sup> cos x dx = 0 + [sin x]₀<sup>π/2</sup> = 1.'),

num('ip2-d3', 'k21', 'Evaluate ∫<sub>1</sub><sup>e</sup> ln x dx exactly.', '1',
  'By parts with u = ln x and dv = dx.',
  '∫ln x dx = x ln x − x. [x ln x − x]₁<sup>e</sup> = (e − e) − (0 − 1) = 1.'),

num('ip2-d4', 'k20', 'Evaluate ∫<sub>0</sub><sup>1</sup> #frac{x²}{1 + x³} dx exactly.', 'ln(2)/3',
  'u = 1 + x³, du = 3x² dx.',
  '⅓∫₁² du/u = ⅓ ln 2.'),

num('ip2-d5', 'k20', 'Evaluate ∫<sub>0</sub><sup>π/2</sup> sin²x cos x dx exactly.', '1/3',
  'u = sin x, du = cos x dx, limits 0 to 1.',
  '∫₀¹ u² du = ⅓.'),

num('ip2-d6', 'k21', 'Evaluate ∫<sub>0</sub><sup>1</sup> arctan x dx exactly.', 'pi/4 - ln(2)/2',
  'By parts with u = arctan x, dv = dx. The leftover integral is a substitution.',
  '[x arctan x]₀¹ − ∫₀¹ x/(1 + x²) dx = π/4 − ½[ln(1 + x²)]₀¹ = π/4 − ½ ln 2.'),

num('ip2-d7', 'k20', 'Evaluate ∫<sub>0</sub><sup>ln 2</sup> e<sup>x</sup>√(1 + e<sup>x</sup>) dx exactly.', '(2/3)(3sqrt(3) - 2sqrt(2))',
  'u = 1 + e<sup>x</sup>, du = e<sup>x</sup> dx. The limits become 2 and 3.',
  '∫₂³ u<sup>1/2</sup> du = ⅔[u<sup>3/2</sup>]₂³ = ⅔(3√3 − 2√2).'),

num('ip2-d8', 'k20', 'Evaluate ∫<sub>0</sub><sup>1</sup> #frac{x³}{√(1 + x²)} dx exactly.', '(2-sqrt(2))/3',
  'u = 1 + x², so x² = u − 1 and x dx = du/2.',
  '½∫₁² (u − 1)u<sup>−1/2</sup> du = ½[⅔u<sup>3/2</sup> − 2u<sup>1/2</sup>]₁² = ½[(4√2/3 − 2√2) − (⅔ − 2)] = (2 − √2)/3.'),

num('ip2-d9', 'k21', 'Evaluate ∫<sub>0</sub><sup>1</sup> x² e<sup>x</sup> dx exactly.', 'e - 2',
  'Parts twice, differentiating x² each time.',
  '∫x²e<sup>x</sup> dx = e<sup>x</sup>(x² − 2x + 2). From 0 to 1: e(1) − 2 = e − 2.'),

num('ip2-d10', 'k21', 'Evaluate ∫<sub>0</sub><sup>π/4</sup> x sec²x dx exactly.', 'pi/4 - ln(2)/2',
  'By parts with u = x, dv = sec²x dx, and ∫tan x dx = −ln|cos x|.',
  '[x tan x]₀<sup>π/4</sup> − ∫₀<sup>π/4</sup> tan x dx = π/4 + [ln cos x]₀<sup>π/4</sup> = π/4 + ln(1/√2) = π/4 − ½ ln 2.'),

num('ip2-d11', 'k21', 'Evaluate ∫<sub>1</sub><sup>e</sup> x(ln x)² dx exactly.', '(e^2-1)/4',
  'By parts with u = (ln x)², dv = x dx, then once more.',
  '∫x(ln x)² dx = (x²/2)(ln x)² − ∫x ln x dx = (x²/2)(ln x)² − (x²/2) ln x + x²/4. From 1 to e: (e²/2 − e²/2 + e²/4) − ¼ = (e² − 1)/4.'),

num('ip2-c4', 'k20', 'Evaluate ∫<sub>0</sub><sup>1</sup> x³√(1 + x²) dx exactly.', '2(sqrt(2)+1)/15',
  'u = 1 + x², x² = u − 1, x dx = du/2.',
  '½∫₁² (u − 1)u<sup>1/2</sup> du = ½[(2/5)u<sup>5/2</sup> − (2/3)u<sup>3/2</sup>]₁² = ½[(8√2/5 − 4√2/3) − (2/5 − 2/3)] = 2(√2 + 1)/15.'),

num('ip2-c5', 'k21', 'Evaluate ∫<sub>0</sub><sup>√π</sup> x³ sin(x²) dx exactly.', 'pi/2',
  'w = x² (dw = 2x dx), limits 0 to π, then parts on ½∫w sin w dw.',
  '½∫₀<sup>π</sup> w sin w dw = ½[−w cos w + sin w]₀<sup>π</sup> = ½(π) = π/2.'),

num('ip2-c6', 'k20', 'Evaluate ∫<sub>0</sub><sup>1</sup> #frac{x³}{(1 + x²)²} dx exactly.', 'ln(2)/2 - 1/4',
  'u = 1 + x², x² = u − 1, x dx = du/2.',
  '½∫₁² (u − 1)/u² du = ½[ln u + 1/u]₁² = ½(ln 2 + ½ − 1) = ½ ln 2 − ¼.'),

num('ip2-c7', 'k21', 'Evaluate ∫<sub>0</sub><sup>π/2</sup> e<sup>x</sup> cos x dx exactly.', '(e^(pi/2) - 1)/2',
  'Parts twice gives the same integral back. Solve for it.',
  '∫e<sup>x</sup> cos x dx = ½e<sup>x</sup>(sin x + cos x). From 0 to π/2: ½(e<sup>π/2</sup> − 1).'),

/* ---------- challenging mixed, indefinite ---------- */
num('ip2-c1', 'k21', 'Find the antiderivative F(x) of x ln(1 + x²) that satisfies F(0) = 0.', '(1+x^2)ln(1+x^2)/2 - x^2/2',
  'Let u = 1 + x² first, then ∫ln u du by parts.',
  'u = 1 + x² gives ½∫ln u du = ½(u ln u − u). So F = ½(1 + x²) ln(1 + x²) − ½(1 + x²) + C, which is ½(1 + x²) ln(1 + x²) − x²/2 + C′. F(0) = 0 gives C′ = 0.', null, null, { kind: 'expr', pts: [-0.8, 0, 0.3, 0.9, 1.6] }),

num('ip2-c2', 'k21', 'Find the antiderivative F(x) of x³ cos(x²) that satisfies F(0) = 0.', 'x^2 sin(x^2)/2 + cos(x^2)/2 - 1/2',
  'Let w = x² (dw = 2x dx) to get ½∫w cos w dw, then parts.',
  '½∫w cos w dw = ½(w sin w + cos w). So F = ½x² sin(x²) + ½cos(x²) + C. F(0) = ½ + C = 0, so C = −½.', null, null, { kind: 'expr', pts: [-0.8, 0, 0.3, 0.9, 1.6] }),

num('ip2-c3', 'k20', 'Find the antiderivative F(x) of #frac{x arctan(x²)}{1 + x⁴} that satisfies F(0) = 0.', '(arctan(x^2))^2/4',
  'Let u = arctan(x²). Then du = 2x/(1 + x⁴) dx.',
  'u = arctan(x²), du = 2x dx/(1 + x⁴): ½∫u du = ¼u², so F = ¼(arctan(x²))² + C and F(0) = 0 gives C = 0.', null, null, { kind: 'expr', pts: [-0.8, 0, 0.3, 0.9, 1.6] })

]);
