/* MATH 116 extreme questions: one per unit, locked until that unit is 50% mastered. Every answer was checked with sympy. */
XT('math116', [
multi('x-k1', 'k1', 'Let f(x) = √(x − 1) + √(7 − x).', [
  { ask: 'The range of f is [m, M]. What is m?', ans: 'sqrt(6)', hint: 'The domain is [1, 7]. Square f: f² = 6 + 2√((x − 1)(7 − x)).', why: 'f² = 6 + 2√((x − 1)(7 − x)). The square root is smallest (0) at the ends x = 1 and x = 7, so the smallest value of f is √6.' },
  { ask: 'What is M?', ans: '2*sqrt(3)', hint: 'Make (x − 1)(7 − x) as large as possible.', why: '(x − 1)(7 − x) is a downward parabola with its vertex at x = 4, where it equals 9. Then f² = 6 + 2(3) = 12, so M = √12 = 2√3.' },
  { ask: 'How many x satisfy f(x) = 3?', ans: '2', hint: '3 is between √6 and 2√3. Square both sides and solve the quadratic.', why: 'f² = 9 gives √((x − 1)(7 − x)) = 3/2, so x² − 8x + 9.25 = 0 and x = 4 ± 3√3/2 ≈ 1.40 and 6.60. Both are in [1, 7], so there are 2 solutions.' }
]),
multi('x-k2', 'k2', 'Let g(x) = e<sup>2x</sup> + 4e<sup>x</sup> − 1. It is one-to-one because g′(x) = 2e<sup>2x</sup> + 4e<sup>x</sup> &gt; 0.', [
  { ask: 'What is g<sup>−1</sup>(11)?', ans: 'ln(2)', hint: 'Let u = e<sup>x</sup> and solve u² + 4u − 1 = 11.', why: 'u² + 4u − 12 = 0 gives (u + 6)(u − 2) = 0. u = e<sup>x</sup> &gt; 0, so u = 2 and x = ln 2.' },
  { ask: 'Find g<sup>−1</sup>(x). Enter an expression in x.', ans: 'ln(sqrt(x+5)-2)', kind: 'expr', pts: [0, 1, 4, 11, 20, -0.5], hint: 'Solve u² + 4u − (1 + x) = 0 for u with the quadratic formula, keeping the positive root.', why: 'u = (−4 + √(16 + 4(1 + x))) / 2 = −2 + √(x + 5). Then g<sup>−1</sup>(x) = ln(√(x + 5) − 2).' },
  { ask: 'The domain of g<sup>−1</sup> is (a, ∞). What is a?', ans: '-1', hint: 'The domain of the inverse is the range of g.', why: 'As x → −∞, e<sup>x</sup> → 0, so g → −1 from above, and g grows without bound. The range of g is (−1, ∞). Check: √(x + 5) − 2 &gt; 0 exactly when x &gt; −1.' }
]),
multi('x-k3', 'k3', 'f(x) = x³ − 3x. Its graph is shifted 2 units right, then reflected in the x-axis, then shifted 1 unit up, giving y = g(x).', [
  { ask: 'What is g(4)?', ans: '-1', hint: 'Write g in terms of f first: the shift right replaces x with x − 2.', why: 'g(x) = −f(x − 2) + 1, so g(4) = −f(2) + 1 = −(8 − 6) + 1 = −1.' },
  { ask: 'f is odd, so its graph is symmetric about the origin. The graph of g is symmetric about the point (h, k). Enter (h, k).', ans: '(2,1)', labels: ['h', 'k'], hint: 'Follow the origin through the same three moves.', why: 'The origin moves right to (2, 0), the reflection leaves it at (2, 0), and the shift up takes it to (2, 1). Check: g(2 + s) + g(2 − s) = 2 for every s, so the points pair up around (2, 1).' },
  { ask: 'What is the local maximum value of g?', ans: '3', hint: 'Reflecting in the x-axis turns f\'s local minimum into a local maximum of g.', why: 'f′(x) = 3x² − 3, so f has a local minimum f(1) = −2. In g it sits at x = 3 with value −(−2) + 1 = 3.' }
]),
multi('x-k4', 'k4', 'Solve |x² − 5x + 4| ≤ x − 1.', [
  { ask: 'How many integers satisfy the inequality?', ans: '4', hint: 'The right side must be ≥ 0, so x ≥ 1. Factor x² − 5x + 4 = (x − 1)(x − 4) and split at x = 4.', why: 'For 1 ≤ x ≤ 4: (x − 1)(4 − x) ≤ x − 1 gives (x − 1)(3 − x) ≤ 0, so x = 1 or 3 ≤ x ≤ 4. For x ≥ 4: (x − 1)(x − 4) ≤ x − 1 gives (x − 1)(x − 5) ≤ 0, so 4 ≤ x ≤ 5. The solution set is {1} ∪ [3, 5]: the integers 1, 3, 4 and 5.' },
  { ask: 'What is the largest solution?', ans: '5', hint: 'Same case split.', why: 'The solution set is {1} ∪ [3, 5], so the largest solution is 5.' },
  { ask: 'What is the total length of the solution set?', ans: '2', hint: 'An isolated point has length 0.', why: '{1} adds nothing and [3, 5] has length 2.' }
]),
multi('x-k5', 'k5', 'Three equations with logarithms and exponentials.', [
  { ask: 'Solve log<sub>3</sub>(x) + log<sub>9</sub>(x + 6) = 2.', ans: '3', hint: 'log<sub>9</sub>(y) = ½ log<sub>3</sub>(y). Combine into one log, then you get a cubic.', why: 'log<sub>3</sub>(x√(x + 6)) = 2, so x√(x + 6) = 9 and x²(x + 6) = 81. x³ + 6x² − 81 = (x − 3)(x² + 9x + 27), and the quadratic has no real roots, so x = 3.' },
  { ask: 'What is the sum of the solutions of e<sup>2x</sup> − 5e<sup>x</sup> + 6 = 0?', ans: 'ln(6)', hint: 'Let u = e<sup>x</sup>.', why: 'u² − 5u + 6 = 0 gives u = 2 or 3, so x = ln 2 or ln 3. Their sum is ln 2 + ln 3 = ln 6.' },
  { ask: 'What is the product of the solutions of x<sup>ln x</sup> = e⁴?', ans: '1', hint: 'Take ln of both sides.', why: '(ln x)(ln x) = 4, so ln x = ±2 and x = e² or e<sup>−2</sup>. Their product is 1.' }
]),
multi('x-k6', 'k6', 'Exact values and a sinusoid.', [
  { ask: 'What is sin(2 tan<sup>−1</sup>(3/4))?', ans: '24/25', hint: 'Draw the 3-4-5 triangle for θ = tan<sup>−1</sup>(3/4), then use sin 2θ = 2 sin θ cos θ.', why: 'sin θ = 3/5 and cos θ = 4/5, so sin 2θ = 2(3/5)(4/5) = 24/25.' },
  { ask: 'What is cos(sin<sup>−1</sup>(−5/13) + cos<sup>−1</sup>(3/5))?', ans: '56/65', hint: 'sin<sup>−1</sup>(−5/13) is in [−π/2, 0], so its cosine is positive.', why: 'α = sin<sup>−1</sup>(−5/13): sin α = −5/13, cos α = 12/13. β = cos<sup>−1</sup>(3/5): sin β = 4/5. cos(α + β) = (12/13)(3/5) − (−5/13)(4/5) = 36/65 + 20/65 = 56/65.' },
  { ask: 'y = 3 sin x − 4 cos x. What is the smallest positive x where y reaches its maximum?', ans: 'pi/2+atan(4/3)', hint: 'Write y = 5 sin(x − φ) with cos φ = 3/5 and sin φ = 4/5.', why: '3 sin x − 4 cos x = 5(sin x cos φ − cos x sin φ) = 5 sin(x − φ) with φ = tan<sup>−1</sup>(4/3). The maximum 5 comes when x − φ = π/2, so x = π/2 + tan<sup>−1</sup>(4/3) ≈ 2.498.' }
]),
multi('x-k7', 'k7', 'Hyperbolic functions and the Heaviside function H.', [
  { ask: 'Solve sinh x = 3/4.', ans: 'ln(2)', hint: 'sinh<sup>−1</sup>(y) = ln(y + √(y² + 1)).', why: 'x = ln(3/4 + √(9/16 + 1)) = ln(3/4 + 5/4) = ln 2.' },
  { ask: 'If tanh x = 1/3, what is cosh(2x)?', ans: '5/4', hint: 'Divide cosh 2x = cosh²x + sinh²x by cosh²x − sinh²x = 1.', why: 'cosh 2x = (cosh²x + sinh²x)/(cosh²x − sinh²x) = (1 + tanh²x)/(1 − tanh²x) = (10/9)/(8/9) = 5/4.' },
  { ask: 'g(t) = t for 0 ≤ t &lt; 2, 4 − t for 2 ≤ t &lt; 4, and 0 for t ≥ 4. For t ≥ 0, g(t) = t + a(t − 2)H(t − 2) + b(t − 4)H(t − 4). Enter (a, b).', ans: '(-2,1)', labels: ['a', 'b'], hint: 'At t = 2 the slope changes from 1 to −1; at t = 4 it changes from −1 to 0.', why: 'Each term c(t − p)H(t − p) adds c to the slope from t = p on. The slope goes 1 → −1 at t = 2 (a = −2), then −1 → 0 at t = 4 (b = +1). Check: at t = 3, 3 − 2(1) = 1 = 4 − 3.' }
]),
multi('x-k8', 'k8', 'Evaluate each limit without L\'Hôpital\'s rule.', [
  { ask: 'lim<sub>x→8</sub> (∛x − 2)/(x − 8)', ans: '1/12', lim: true, hint: 'a³ − b³ = (a − b)(a² + ab + b²) with a = ∛x and b = 2.', why: 'x − 8 = (∛x − 2)(∛x² + 2∛x + 4). Cancel to get 1/(∛x² + 2∛x + 4) → 1/(4 + 4 + 4) = 1/12.' },
  { ask: 'lim<sub>x→−∞</sub> (√(4x² + x) + 2x)', ans: '-1/4', lim: true, hint: 'Multiply by the conjugate. For x &lt; 0, √(x²) = −x.', why: '(4x² + x − 4x²)/(√(4x² + x) − 2x) = x/(−x√(4 + 1/x) − 2x) = 1/(−√(4 + 1/x) − 2) → 1/(−4) = −1/4.' },
  { ask: 'lim<sub>x→0</sub> (tan x − sin x)/x³', ans: '1/2', lim: true, hint: 'Factor out tan x: tan x − sin x = tan x(1 − cos x).', why: '(tan x − sin x)/x³ = (sin x/x)(1/cos x)((1 − cos x)/x²) → (1)(1)(1/2) = 1/2.' }
]),
multi('x-k9', 'k9', 'f(x) = (x² + ax + b)/(x − 1) for x ≠ 1, and f(1) = 5. f is continuous at x = 1.', [
  { ask: 'What is a?', ans: '3', hint: 'For the limit to be finite, the top must be 0 at x = 1. Then it factors as (x − 1)(x − r).', why: 'The top is (x − 1)(x − r), so f(x) = x − r for x ≠ 1 and the limit is 1 − r = 5. So r = −4 and the top is (x − 1)(x + 4) = x² + 3x − 4: a = 3.' },
  { ask: 'What is b?', ans: '-4', hint: 'Same factoring.', why: 'x² + 3x − 4, so b = −4. Check: 1 + 3 − 4 = 0.' },
  { ask: 'h(x) = c²x − 2 for x &lt; 1 and cx + 4 for x ≥ 1. What is the sum of all values of c that make h continuous?', ans: '1', hint: 'Match the two pieces at x = 1.', why: 'c² − 2 = c + 4 gives c² − c − 6 = (c − 3)(c + 2) = 0, so c = 3 or −2. Their sum is 1.' }
]),
multi('x-k10', 'k10', 'The curve x² + xy + y² = 7 passes through (1, 2).', [
  { ask: 'What is dy/dx at (1, 2)?', ans: '-4/5', hint: 'Differentiate implicitly: 2x + y + xy′ + 2yy′ = 0.', why: 'y′ = −(2x + y)/(x + 2y) = −(2 + 2)/(1 + 4) = −4/5.' },
  { ask: 'What is d²y/dx² at (1, 2)?', ans: '-42/125', hint: 'Differentiate y′ = −(2x + y)/(x + 2y) with the quotient rule, then put in y′ = −4/5.', why: 'y″ = −[(2 + y′)(x + 2y) − (2x + y)(1 + 2y′)]/(x + 2y)². At (1, 2): (2 − 4/5)(5) − 4(1 − 8/5) = 6 + 12/5 = 42/5, so y″ = −(42/5)/25 = −42/125.' },
  { ask: 'f(x) = (ln x)<sup>x</sup> for x &gt; 1. What is f′(e)?', ans: '1', hint: 'Logarithmic differentiation: ln f = x ln(ln x).', why: 'f′/f = ln(ln x) + x · 1/(x ln x) = ln(ln x) + 1/ln x. At x = e this is 0 + 1 = 1, and f(e) = 1¹ = 1, so f′(e) = 1.' }
]),
multi('x-k11', 'k11', 'Newton\'s method and the Mean Value Theorem.', [
  { ask: 'Use Newton\'s method on x³ − 2x − 5 = 0 with x₀ = 2. What is x₂? Give 4 decimal places.', ans: '2.0946', tol: 6e-5, hint: 'x<sub>n+1</sub> = x<sub>n</sub> − f(x<sub>n</sub>)/f′(x<sub>n</sub>) with f′(x) = 3x² − 2.', why: 'x₁ = 2 − (−1)/10 = 2.1. f(2.1) = 0.061 and f′(2.1) = 11.23, so x₂ = 2.1 − 0.061/11.23 = 2.0946.' },
  { ask: 'f(x) = x³ − 3x on [0, 3]. What value of c does the Mean Value Theorem give?', ans: 'sqrt(3)', hint: 'Solve f′(c) = (f(3) − f(0))/(3 − 0) with c in (0, 3).', why: '(18 − 0)/3 = 6, so 3c² − 3 = 6 and c = √3 (−√3 is outside the interval).' },
  { ask: 'How many real solutions does 2x − 1 − sin x = 0 have?', ans: '1', hint: 'Use the IVT for at least one, then the sign of the derivative (Rolle) for at most one.', why: 'h(0) = −1 &lt; 0 and h(π) = 2π − 1 &gt; 0, so there is at least one root. h′(x) = 2 − cos x ≥ 1 &gt; 0, so h is increasing and there is exactly one (x ≈ 0.888).' }
]),
multi('x-k12', 'k12', 'f(x) = x<sup>2/3</sup>(x − 5).', [
  { ask: 'What is the local maximum value of f?', ans: '0', hint: 'f′(x) = (5/3)x<sup>−1/3</sup>(x − 2). Look for points where f′ is 0 or undefined.', why: 'The critical points are x = 0 (f′ undefined) and x = 2. f′ &gt; 0 for x &lt; 0 and f′ &lt; 0 for 0 &lt; x &lt; 2, so x = 0 is a local maximum, with f(0) = 0.' },
  { ask: 'What is the local minimum value of f?', ans: '-3*4^(1/3)', hint: 'Check the sign of f′ around x = 2.', why: 'f′ changes from − to + at x = 2, so f(2) = 2<sup>2/3</sup>(−3) = −3∛4 ≈ −4.76 is the local minimum.' },
  { ask: 'f is decreasing exactly on one interval. What is its length?', ans: '2', hint: 'Where is f′ &lt; 0?', why: 'f′ &lt; 0 only on (0, 2), so the length is 2.' }
]),
multi('x-k13', 'k13', 'f(x) = x e<sup>−x²/2</sup>.', [
  { ask: 'How many inflection points does f have?', ans: '3', hint: 'f″(x) = (x³ − 3x)e<sup>−x²/2</sup>. Check that the sign changes at each root.', why: 'f′ = (1 − x²)e<sup>−x²/2</sup> and f″ = (x³ − 3x)e<sup>−x²/2</sup> = x(x − √3)(x + √3)e<sup>−x²/2</sup>. f″ changes sign at all three roots, so there are 3 inflection points.' },
  { ask: 'What is the largest x-coordinate of an inflection point?', ans: 'sqrt(3)', hint: 'Same factoring.', why: 'The roots are 0 and ±√3, so the largest is √3.' },
  { ask: 'What is the absolute maximum value of f?', ans: 'e^(-1/2)', hint: 'f → 0 at both ends. Check the critical points.', why: 'f′ = 0 at x = ±1. f(1) = e<sup>−1/2</sup> &gt; 0 and f → 0 as x → ±∞, so the absolute maximum is e<sup>−1/2</sup> ≈ 0.607.' }
]),
multi('x-k14', 'k14', 'A fence 8 ft tall stands 1 ft from a tall wall. A ladder rests on the ground, touches the top of the fence and leans on the wall.', [
  { ask: 'How far from the fence is the foot of the shortest such ladder, in ft?', ans: '4', hint: 'If the foot is x ft from the fence, similar triangles give the ladder length L(x) = (x + 1)√(1 + 64/x²).', why: 'Minimise L² = (x + 1)²(1 + 64/x²). Setting the derivative to 0 gives x³ = 64, so x = 4 ft.' },
  { ask: 'How long is the shortest ladder, in ft?', ans: '5*sqrt(5)', hint: 'Put x = 4 into L(x).', why: 'L(4) = 5√(1 + 4) = 5√5 ≈ 11.18 ft. In general it is (8<sup>2/3</sup> + 1<sup>2/3</sup>)<sup>3/2</sup> = (4 + 1)<sup>3/2</sup>.' }
]),
multi('x-k15', 'k15', 'A spotlight on the ground shines on a wall 12 m away. A 2 m tall person walks from the light toward the wall at 1.6 m/s, casting a shadow on the wall.', [
  { ask: 'How fast is the height of the shadow changing when the person is 4 m from the wall, in m/s?', ans: '-0.6', hint: 'If the person is x m from the light, similar triangles give S/12 = 2/x.', why: 'S = 24/x, so dS/dt = −(24/x²)(dx/dt). At x = 8: −(24/64)(1.6) = −0.6 m/s. The shadow shrinks.' },
  { ask: 'At that moment, how fast is the angle of elevation from the light to the top of the shadow changing, in rad/s?', ans: '-4/85', hint: 'tan θ = 2/x (the ray passes over the person\'s head).', why: 'sec²θ · dθ/dt = −(2/x²)(dx/dt), so dθ/dt = −2(dx/dt)/(x² + 4) = −2(1.6)/68 = −4/85 ≈ −0.0471 rad/s.' }
]),
multi('x-k16', 'k16', 'Evaluate each limit.', [
  { ask: 'lim<sub>x→∞</sub> (1 + 3/x)<sup>2x</sup>', ans: 'e^6', lim: true, hint: 'Take ln: 2x ln(1 + 3/x) is ∞ · 0. Rewrite it as 0/0.', why: 'ln L = lim 2 ln(1 + 3/x)/(1/x). L\'Hôpital: 2 · (−3/x²)/(1 + 3/x) ÷ (−1/x²) = 6/(1 + 3/x) → 6, so L = e⁶.' },
  { ask: 'lim<sub>x→0</sub> (1/sin²x − 1/x²)', ans: '1/3', lim: true, hint: 'Combine: (x² − sin²x)/(x² sin²x). You need L\'Hôpital several times, or the series of sin x.', why: 'sin x = x − x³/6 + …, so sin²x = x² − x⁴/3 + … and x² − sin²x ≈ x⁴/3, while x² sin²x ≈ x⁴. The limit is 1/3.' },
  { ask: 'lim<sub>x→0</sub> (e<sup>x</sup> − 1 − x − x²/2)/x³', ans: '1/6', lim: true, hint: 'Apply L\'Hôpital three times.', why: 'Each round knocks off one term: (e<sup>x</sup> − 1 − x)/(3x²), then (e<sup>x</sup> − 1)/(6x), then e<sup>x</sup>/6 → 1/6.' }
]),
multi('x-k17', 'k17', 'Linear approximation and differentials.', [
  { ask: 'f(x) = √x + ∛(x + 4). Use the linearization of f at x = 4 to estimate f(4.3).', ans: '41/10', hint: 'f(4) = 4. Find f′(4).', why: 'f′(x) = 1/(2√x) + 1/(3(x + 4)<sup>2/3</sup>), so f′(4) = 1/4 + 1/12 = 1/3. L(4.3) = 4 + (0.3)(1/3) = 4.1. (The true value is about 4.098.)' },
  { ask: 'A sphere\'s radius is measured as 10 cm with a possible error of 0.05 cm. Use differentials: what is the largest error in its surface area, in cm²?', ans: '4*pi', hint: 'A = 4πr², so dA = 8πr dr.', why: 'dA = 8π(10)(0.05) = 4π ≈ 12.6 cm².' },
  { ask: 'What is the largest relative error in its volume? Enter a decimal.', ans: '0.015', hint: 'V = (4/3)πr³, so dV/V = 3 dr/r.', why: 'dV/V = 3(0.05/10) = 0.015, or 1.5%.' }
]),
multi('x-k18', 'k18', 'Riemann sums and definite integrals.', [
  { ask: 'Evaluate lim<sub>n→∞</sub> Σ<sub>i=1</sub><sup>n</sup> (3/n)(1 + 3i/n)².', ans: '21', hint: 'Δx = 3/n and x<sub>i</sub> = 1 + 3i/n. Which interval and which function?', why: 'It is the right Riemann sum for ∫<sub>1</sub><sup>4</sup> x² dx = (64 − 1)/3 = 21.' },
  { ask: 'Compute the right Riemann sum R₄ for ∫<sub>0</sub><sup>2</sup> (x³ − x) dx.', ans: '15/4', hint: 'Δx = 0.5, with right endpoints 0.5, 1, 1.5 and 2.', why: 'f(0.5) = −0.375, f(1) = 0, f(1.5) = 1.875, f(2) = 6. R₄ = 0.5(7.5) = 3.75. (The exact integral is 2.)' },
  { ask: 'Evaluate ∫<sub>−2</sub><sup>2</sup> (x³ cos x + √(4 − x²)) dx.', ans: '2*pi', hint: 'One part is odd. The other is the top half of a circle.', why: 'x³ cos x is odd, so it integrates to 0 over [−2, 2]. √(4 − x²) is a semicircle of radius 2, with area π(2²)/2 = 2π.' }
]),
multi('x-k19', 'k19', 'The Fundamental Theorem of Calculus.', [
  { ask: 'F(x) = ∫ from x² to x³ of √(1 + t⁴) dt. What is F′(1)?', ans: 'sqrt(2)', hint: 'F′(x) = √(1 + (x³)⁴) · 3x² − √(1 + (x²)⁴) · 2x.', why: 'At x = 1: √2 · 3 − √2 · 2 = √2.' },
  { ask: 'G(x) = ∫<sub>0</sub><sup>x</sup> (t² − 4)e<sup>t</sup> dt. At which x does G have a local minimum?', ans: '2', hint: 'G′(x) = (x² − 4)e<sup>x</sup>.', why: 'G′ = 0 at x = ±2. G′ goes from − to + at x = 2, so that is the local minimum (x = −2 is a local maximum).' },
  { ask: '∫<sub>0</sub><sup>x</sup> f(t) dt = x² sin(πx) for every x. What is f(1/2)?', ans: '1', hint: 'Differentiate both sides.', why: 'f(x) = 2x sin(πx) + πx² cos(πx), so f(1/2) = 1 · 1 + (π/4) · 0 = 1.' }
]),
multi('x-k20', 'k20', 'Evaluate each integral with a substitution.', [
  { ask: '∫<sub>0</sub><sup>1</sup> x³√(1 + x²) dx', ans: '(2+2*sqrt(2))/15', hint: 'u = 1 + x², so x² = u − 1 and x dx = du/2.', why: '½∫<sub>1</sub><sup>2</sup> (u − 1)√u du = ½[(2/5)u<sup>5/2</sup> − (2/3)u<sup>3/2</sup>] from 1 to 2 = (2√2 + 2)/15 ≈ 0.322.' },
  { ask: '∫ from 0 to ln √3 of e<sup>x</sup>/(e<sup>2x</sup> + 1) dx', ans: 'pi/12', hint: 'u = e<sup>x</sup>, and remember to change the limits.', why: 'u goes from 1 to √3: ∫ du/(u² + 1) = tan<sup>−1</sup>√3 − tan<sup>−1</sup>1 = π/3 − π/4 = π/12.' },
  { ask: '∫<sub>0</sub><sup>1</sup> x/(1 + x⁴) dx', ans: 'pi/8', hint: 'u = x².', why: 'du = 2x dx, so ½∫<sub>0</sub><sup>1</sup> du/(1 + u²) = ½ tan<sup>−1</sup>(1) = π/8.' }
]),
multi('x-k21', 'k21', 'Evaluate each integral by parts.', [
  { ask: '∫<sub>0</sub><sup>1</sup> x²e<sup>x</sup> dx', ans: 'e-2', hint: 'Use parts twice, taking u = x² and then u = x.', why: '∫x²e<sup>x</sup> = x²e<sup>x</sup> − 2(xe<sup>x</sup> − e<sup>x</sup>). From 0 to 1: (e − 2e + 2e) − (2) = e − 2.' },
  { ask: '∫<sub>0</sub><sup>π</sup> e<sup>x</sup> sin x dx', ans: '(e^pi+1)/2', hint: 'Use parts twice; the original integral comes back. Solve for it.', why: '∫e<sup>x</sup> sin x dx = e<sup>x</sup>(sin x − cos x)/2. From 0 to π: e<sup>π</sup>(0 + 1)/2 − (0 − 1)/2 = (e<sup>π</sup> + 1)/2.' },
  { ask: '∫<sub>0</sub><sup>1</sup> tan<sup>−1</sup>x dx', ans: 'pi/4-ln(2)/2', hint: 'u = tan<sup>−1</sup>x and dv = dx.', why: 'x tan<sup>−1</sup>x − ∫x/(1 + x²) dx = x tan<sup>−1</sup>x − ½ ln(1 + x²). From 0 to 1: π/4 − ½ ln 2.' }
]),
multi('x-k22', 'k22', 'Areas between curves.', [
  { ask: 'Find the total area enclosed between y = x³ − 4x and y = x² − 4.', ans: '71/6', hint: 'They meet where x³ − x² − 4x + 4 = (x − 1)(x² − 4) = 0. Which curve is on top changes at x = 1.', why: 'On [−2, 1] the cubic is on top: ∫(x³ − x² − 4x + 4) dx = 45/4. On [1, 2] the parabola is on top: 7/12. Total 45/4 + 7/12 = 71/6.' },
  { ask: 'Find the area between x = y² and x = y + 2.', ans: '9/2', hint: 'Integrate in y. They meet at y = −1 and y = 2.', why: '∫<sub>−1</sub><sup>2</sup> (y + 2 − y²) dy = [y²/2 + 2y − y³/3] from −1 to 2 = 10/3 + 7/6 = 9/2.' }
]),
multi('x-k23', 'k23', 'Volumes of revolution.', [
  { ask: 'The region under y = √x for 0 ≤ x ≤ 4 is rotated about the line x = 6. Find the volume.', ans: '192*pi/5', hint: 'Shells: radius 6 − x, height √x.', why: 'V = 2π∫<sub>0</sub><sup>4</sup> (6 − x)√x dx = 2π[4x<sup>3/2</sup> − (2/5)x<sup>5/2</sup>] from 0 to 4 = 2π(32 − 12.8) = 192π/5 ≈ 120.6.' },
  { ask: 'The region between y = x² and y = 2x is rotated about the line y = −1. Find the volume.', ans: '104*pi/15', hint: 'Washers on [0, 2]: outer radius 2x + 1, inner radius x² + 1.', why: 'V = π∫<sub>0</sub><sup>2</sup> ((2x + 1)² − (x² + 1)²) dx = π∫<sub>0</sub><sup>2</sup> (−x⁴ + 2x² + 4x) dx = π(−32/5 + 16/3 + 8) = 104π/15 ≈ 21.8.' }
]),
multi('x-k24', 'k24', 'Average value and work.', [
  { ask: 'What is the average value of f(x) = x sin x on [0, π]?', ans: '1', hint: '∫x sin x dx by parts.', why: '∫<sub>0</sub><sup>π</sup> x sin x dx = [−x cos x + sin x] from 0 to π = π. Average = π/π = 1.' },
  { ask: 'A cylindrical tank (radius 2 m, height 5 m) is full of water. How much work does it take to pump it all out through a spout 1 m above the top, in J? Use ρ = 1000 kg/m³ and g = 9.8 m/s².', ans: '686000*pi', hint: 'A slice at height y weighs ρg(4π)dy and is lifted 6 − y metres.', why: 'W = 1000(9.8)(4π)∫<sub>0</sub><sup>5</sup> (6 − y) dy = 39200π(30 − 12.5) = 686000π ≈ 2.16 × 10⁶ J.' },
  { ask: 'A force of 30 N holds a spring 0.1 m past its natural length. How much work does it take to stretch it from 0.1 m to 0.3 m past natural length, in J?', ans: '12', hint: 'Hooke: F = kx, so k = 300 N/m.', why: 'W = ∫<sub>0.1</sub><sup>0.3</sup> 300x dx = 150(0.09 − 0.01) = 12 J.' }
])
]);
