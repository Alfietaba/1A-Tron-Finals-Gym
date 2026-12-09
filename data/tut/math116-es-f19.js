/* ================= MATH 116 · Fall 2019 final (EngSoc Exam Bank, with solutions) =================
   Every question from the F19 final except the sketch in 2(d), worked into gym questions.
   The EngSoc button on the course page cycles through them in exam order. They switch off
   with the rest of data/tut/ when the MATH 116 final ends. */
BANK('math116', 'F19 final', [

num('es16-1a', 'k10', 'Given f(x) = (2x² + 2)<sup>1/x</sup>, find f′(1). Exact forms like 2 − ln(3) are fine.', '4-4ln(4)',
  'The variable is in the exponent: take ln of both sides first (logarithmic differentiation).',
  'ln y = ln(2x² + 2)/x. Differentiating, y′/y = [#frac{4x}{2x² + 2}·x − ln(2x² + 2)] / x². At x = 1, y = 4 and y′/y = (1 − ln 4)/1, so f′(1) = 4(1 − ln 4) = 4 − 4 ln 4 ≈ −1.545.', null, null, { bq: 'Q1(a)' }),

num('es16-1b', 'k8', 'Find the limit as x → 0 of #frac{√(1 + 2x) − √(1 − 4x)}{x}.', '3',
  'Multiply top and bottom by the conjugate √(1 + 2x) + √(1 − 4x).',
  'The top becomes (1 + 2x) − (1 − 4x) = 6x, so the expression is 6/(√(1 + 2x) + √(1 − 4x)) → 6/(1 + 1) = 3.', null, null, { bq: 'Q1(b)' }),

num('es16-1c', 'k10', 'Let g(x) = a(b(c(x))), where c(1) = 2, b(2) = 3, c′(1) = 4, b′(2) = 5 and a′(3) = 6. Find g′(1).', '120',
  'Chain rule twice: g′(x) = a′(b(c(x)))·b′(c(x))·c′(x).',
  'g′(1) = a′(b(c(1)))·b′(c(1))·c′(1) = a′(b(2))·b′(2)·4 = a′(3)·5·4 = 6·5·4 = 120.', null, null, { bq: 'Q1(c)' }),

num('es16-1d', 'k17', 'Use a linearization to approximate √100.5.', '10.025',
  'Linearize f(x) = √x at a = 100, where you know the value exactly.',
  'f′(x) = 1/(2√x), so f′(100) = 1/20 and L(x) = 10 + (x − 100)/20. L(100.5) = 10 + 0.5/20 = 10.025.', null, null, { bq: 'Q1(d)' }),

num('es16-1e', 'k10', 'y is a differentiable function of x with y²e<sup>xy</sup> = 9e<sup>−3</sup>x². Find dy/dx when x = −1 and y = 3.', '15',
  'Differentiate implicitly. The left side needs the product rule, and e<sup>xy</sup> needs the chain rule with (xy)′ = y + xy′.',
  '2yy′e<sup>xy</sup> + y²e<sup>xy</sup>(y + xy′) = 18xe<sup>−3</sup>, so y′ = (18xe<sup>−3</sup> − y³e<sup>xy</sup>) / ((2y + xy²)e<sup>xy</sup>). At (−1, 3), e<sup>xy</sup> = e<sup>−3</sup>: y′ = (−18 − 27)e<sup>−3</sup> / ((6 − 9)e<sup>−3</sup>) = −45/−3 = 15.', null, null, { bq: 'Q1(e)' }),

multi('es16-2', 'k13', 'f(x) = #frac{x + 1}{(x − 2)²}, with f′(x) = −#frac{x + 4}{(x − 2)³} and f″(x) = #frac{2(x + 7)}{(x − 2)⁴}.', [
  { ask: 'Vertical asymptote: x = ?', ans: '2', hint: 'Where is the denominator 0 but not the numerator?',
    why: 'At x = 2 the denominator is 0 and the numerator is 3, and both are positive nearby, so f → +∞ from both sides.' },
  { ask: 'Horizontal asymptote: y = ?', ans: '0', hint: 'Compare the degrees of the top and bottom.',
    why: 'The bottom has the higher degree, so f → 0 as x → ±∞ in both directions.' },
  { ask: 'f is increasing on one interval (a, b). Enter (a, b).', ans: '(-4,2)', labels: ['a', 'b'], hint: 'Split the line at x = −4 (f′ = 0) and x = 2 (f′ undefined) and test the sign of f′.',
    why: 'f′ &lt; 0 for x &lt; −4, f′ > 0 on (−4, 2), and f′ &lt; 0 for x > 2. So f decreases, increases on (−4, 2), then decreases.' },
  { ask: 'The local minimum point (x, y)', ans: '(-4,-1/12)', labels: ['x', 'y'], hint: 'f′ changes from − to + there.',
    why: 'f(−4) = −3/36 = −1/12. There is no extremum at x = 2, which is not in the domain.' },
  { ask: 'The inflection point (x, y)', ans: '(-7,-2/27)', labels: ['x', 'y'], hint: 'f″ = 0 at x = −7 and changes sign there.',
    why: 'f″ &lt; 0 for x &lt; −7 and f″ > 0 after, so concavity changes at x = −7. f(−7) = −6/81 = −2/27. (The intercepts for the sketch are (0, 1/4) and (−1, 0).)' }
], null, { bq: 'Q2(a to c)' }),

mc('es16-3a', 'k3', 'Suppose f and g are odd functions. Is f ∘ g even, odd or neither?',
  ['Odd', 'Even', 'Neither', 'It depends on f and g'], 0,
  '(f ∘ g)(−x) = f(g(−x)) = f(−g(x)) = −f(g(x)) = −(f ∘ g)(x), so f ∘ g is odd. On the exam this line is the proof.', { bq: 'Q3(a)' }),

proof('es16-3b', 'k3', 'Suppose f is an odd function that is differentiable. Prove that f′ is even. Build the proof in order. Some tiles are wrong.',
  ['f is odd, so f(−x) = −f(x) for all x',
   'Differentiate both sides, with the chain rule on the left: f′(−x)·(−1) = −f′(x)',
   'Multiply both sides by −1: f′(−x) = f′(x)',
   'So f′ is even'],
  ['Differentiate both sides: f′(−x) = −f′(x)', 'Since f is odd, f′(x) = −f′(x), so f′ = 0'],
  'Start from f(−x) = −f(x) and differentiate. The chain rule on f(−x) brings out a factor of −1, which cancels the minus on the right.', { bq: 'Q3(b)' }),

multi('es16-4', 'k19', 'f(x) = ∫<sub>0</sub><sup>x</sup> (t − 3)(t − 4) dt.', [
  { ask: 'f is decreasing on [a, b]. Enter (a, b).', ans: '(3,4)', labels: ['a', 'b'], hint: 'FTC part 1: f′(x) = (x − 3)(x − 4).',
    why: 'f′(x) = (x − 3)(x − 4) is negative only between its roots, so f decreases on [3, 4].' },
  { ask: 'f is concave up for x > c. Enter c.', ans: '7/2', hint: 'f″(x) is the derivative of x² − 7x + 12.',
    why: 'f″(x) = 2x − 7 > 0 when x > 7/2, so f is concave up on (7/2, ∞).' }
], null, { bq: 'Q4' }),

proof('es16-5', 'k11', 'Use the Mean Value Theorem to prove |sin(a) − sin(b)| ≤ |a − b| for any real numbers a ≠ b. Build the proof in order. Some tiles are wrong.',
  ['Let f(x) = sin x, which is continuous and differentiable everywhere',
   'By the MVT there is a c between a and b with f′(c) = (sin b − sin a)/(b − a)',
   'f′(c) = cos c, and |cos c| ≤ 1 for every c',
   'So |(sin b − sin a)/(b − a)| = |cos c| ≤ 1',
   'Multiply by |b − a| > 0: |sin a − sin b| ≤ |a − b|'],
  ['By the MVT, f′(c) = 0 for some c between a and b', 'cos c = 1 for some c, so |sin a − sin b| = |a − b|'],
  'Apply the MVT to sin on [a, b] (or [b, a]), then bound the derivative: |cos c| ≤ 1.', { bq: 'Q5' }),

num('es16-6', 'k15', 'A playground slide follows xy = 8. You slide so that x increases and y decreases, with y decreasing at a constant 2 m/s. How fast is x increasing at the point (1, 8)?', '1/4',
  'Differentiate xy = 8 with respect to t: (dx/dt)y + x(dy/dt) = 0.',
  'dy/dt = −2, so dx/dt = −(x/y)(dy/dt) = −(1/8)(−2) = 1/4. x is increasing at 0.25 m/s.', null, null, { unit: 'm/s', bq: 'Q6' }),

num('es16-7', 'k14', 'Find the maximum area of a rectangle in the first quadrant with one side on the x-axis, one side on the y-axis, and one vertex on the parabola y = 12 − x².', '16',
  'The rectangle is x wide and 12 − x² tall, for 0 &lt; x &lt; √12.',
  'A(x) = 12x − x³ and A′(x) = 12 − 3x² = 3(2 − x)(2 + x). In the first quadrant the only critical number is x = 2, where A′ goes from + to −. A(2) = 2(12 − 4) = 16.', null, null, { bq: 'Q7' }),

multi('es16-8a', 'k18', 'Use the definition of the definite integral (right endpoints, Δx = (b − a)/n, x<sub>i</sub> = a + iΔx) to find ∫<sub>2</sub><sup>3</sup> (2x² − x) dx. No marks on the exam for using the FTC.', [
  { ask: 'With x<sub>i</sub> = 2 + i/n, f(x<sub>i</sub>) = A + B(i/n) + C(i/n)². Enter (A, B, C).', ans: '(6,7,2)', labels: ['A', 'B', 'C'],
    hint: 'Expand 2(2 + i/n)² − (2 + i/n).',
    why: '2(4 + 4i/n + i²/n²) − 2 − i/n = 6 + 7(i/n) + 2(i/n)².' },
  { ask: 'Evaluate the limit of the Riemann sum.', ans: '61/6',
    hint: 'Multiply by Δx = 1/n, then use Σ1 = n, Σi = n(n + 1)/2 and Σi² = n(n + 1)(2n + 1)/6.',
    why: '(1/n)[6n + (7/n)·n(n + 1)/2 + (2/n²)·n(n + 1)(2n + 1)/6] → 6 + 7/2 + 2/3 = 61/6 as n → ∞.' }
], null, { bq: 'Q8(a)' }),

multi('es16-8b', 'k18', 'Rewrite the limit as n → ∞ of #frac{2}{n} Σ<sub>i=1</sub><sup>n</sup> (1 + #frac{2i}{n})³ as a definite integral, then evaluate it.', [
  { ask: 'It is ∫<sub>a</sub><sup>b</sup> x³ dx. Enter (a, b).', ans: '(1,3)', labels: ['a', 'b'],
    hint: 'Match it to Δx Σ f(a + iΔx).', why: 'Δx = 2/n and a = 1, so b = a + 2 = 3, and f(x<sub>i</sub>) = (1 + 2i/n)³ = x<sub>i</sub>³.' },
  { ask: 'Evaluate it.', ans: '20', hint: 'Now the FTC is allowed.', why: '[x⁴/4] from 1 to 3 = 81/4 − 1/4 = 20.' }
], null, { bq: 'Q8(b)' }),

num('es16-9a', 'k20', 'Evaluate ∫<sub>−π</sub><sup>π/2</sup> cos(x) cos(sin x) dx. Exact forms like sin(2) are fine.', 'sin(1)',
  'Let u = sin x, and change the limits.',
  'du = cos x dx. As x goes from −π to π/2, u goes from sin(−π) = 0 to sin(π/2) = 1. So the integral is ∫<sub>0</sub><sup>1</sup> cos u du = sin(1) ≈ 0.841.', null, null, { bq: 'Q9(a)' }),

num('es16-9b', 'k21', 'Evaluate ∫<sub>1</sub><sup>2</sup> x² cos(2x) dx.', '7sin(4)/4-sin(2)/4+cos(4)-cos(2)/2',
  'Integration by parts twice, each time with u = the power of x.',
  'First u = x², dv = cos 2x dx: [x²sin(2x)/2] from 1 to 2 − ∫x sin(2x) dx. Then u = x, dv = sin 2x dx: ∫x sin 2x dx = −x cos(2x)/2 + sin(2x)/4. Putting it together: (7/4)sin 4 − (1/4)sin 2 + cos 4 − (1/2)cos 2 ≈ −1.997.', null, null, { bq: 'Q9(b)' }),

num('es16-9c', 'k20', 'Find the antiderivative F(x) of #frac{x}{√(3 + 2x)} with F(3) = 0.', '(3+2x)^(3/2)/6-3*(3+2x)^(1/2)/2',
  'Let u = 3 + 2x, so du = 2 dx and x = (u − 3)/2.',
  'The integral becomes (1/4)∫(u − 3)u<sup>−1/2</sup> du = (1/4)((2/3)u<sup>3/2</sup> − 6u<sup>1/2</sup>) + C = (3 + 2x)<sup>3/2</sup>/6 − (3/2)(3 + 2x)<sup>1/2</sup> + C. At x = 3, u = 9: 27/6 − 9/2 = 0, so C = 0.', null, null, { kind: 'expr', pts: [-1, 0, 1.5, 3], bq: 'Q9(c)' }),

multi('es16-10', 'k23', 'The region between y = 4x − x² and y = 3 is rotated about the line x = 1.', [
  { ask: 'With cylindrical shells, V = ∫<sub>1</sub><sup>3</sup> 2π·g(x) dx. Enter g(x), the radius times the height.', ans: '(x-1)*(4x-x^2-3)', kind: 'expr', pts: [1.3, 1.8, 2.4, 2.9],
    hint: 'The curves meet at x = 1 and x = 3. A shell at x is x − 1 from the axis.',
    why: 'Radius x − 1, height (4x − x²) − 3. On the exam you stop at V = ∫<sub>1</sub><sup>3</sup> 2π(x − 1)(4x − x² − 3) dx. Washers work too but are messier: both radii come from the same curve, 1 ± √(4 − y).' },
  { ask: 'Not asked on the exam, but as a check: evaluate V. Exact forms like 8pi are fine.', ans: '8pi/3', hint: 'Expand (x − 1)(−x² + 4x − 3) and integrate from 1 to 3.',
    why: '2π∫<sub>1</sub><sup>3</sup> (x − 1)(4x − x² − 3) dx = 2π·(4/3) = 8π/3.' }
], null, { bq: 'Q10' }),

num('es16-11', 'k24', 'A cylindrical pool is 24 m across, with sides 5 m high and water 4 m deep. How much work does it take to pump all the water out over the side? Use 1000 kg/m³ for water and g = 10 m/s². Exact forms like 1000pi are fine.', '17280000pi',
  'A slice at height y (from the bottom) has volume π(12²) dy and is lifted 5 − y metres.',
  'Each slice weighs (1000)(10)π(144) dy, so W = ∫<sub>0</sub><sup>4</sup> 1 440 000π(5 − y) dy = 1 440 000π[5y − y²/2] from 0 to 4 = 1 440 000π(12) = 17 280 000π J ≈ 5.43 × 10⁷ J.', null, null, { unit: 'J', bq: 'Q11' })

]);
