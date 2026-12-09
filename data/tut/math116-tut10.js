/* MATH 116 Tutorial 10 (Dec 2 to 8): FTC part 2, substitution and integration by parts. Solutions posted Dec 9. */
TUT('math116', null, [
num('t10-1a', 'k19', 'Find #frac{d}{dx} ∫<sub>0</sub><sup>1 + 3x</sup> e<sup>t²</sup> dt.', '3*e^((1+3x)^2)',
  'FTC part 1 with the chain rule: put the upper limit into the integrand, then multiply by its derivative.',
  'If F(x) = ∫<sub>0</sub><sup>x</sup> e<sup>t²</sup> dt, then F′(x) = e<sup>x²</sup>, and the derivative is F′(1 + 3x)·3 = 3e<sup>(1 + 3x)²</sup>. You never need an antiderivative of e<sup>t²</sup> (it has none in elementary functions).', null, null, { kind: 'expr', pts: [-0.6, -0.2, 0, 0.2] }),
num('t10-1b', 'k19', 'Find #frac{d}{dx} ∫<sub>x²</sub><sup>2x</sup> #frac{1}{1 + t³} dt.', '2/(1+8x^3) - 2x/(1+x^6)',
  'Both limits move: f(upper)·(upper)′ − f(lower)·(lower)′.',
  '#frac{1}{1 + (2x)³}·2 − #frac{1}{1 + (x²)³}·2x = #frac{2}{1 + 8x³} − #frac{2x}{1 + x⁶}.', null, null, { kind: 'expr', pts: [0.3, 0.8, 1.5, 2.2] }),
num('t10-2a', 'k21', 'Find the antiderivative F(x) of x⁴ ln(x) with F(1) = 0.', 'x^5*ln(x)/5 - x^5/25 + 1/25',
  'Integration by parts with u = ln x (it gets simpler when differentiated) and dv = x⁴ dx.',
  'du = dx/x and v = x⁵/5, so ∫x⁴ ln x dx = (x⁵/5) ln x − ∫(x⁵/5)(1/x) dx = (x⁵/5) ln x − x⁵/25 + C. F(1) = 0 − 1/25 + C = 0 gives C = 1/25.', null, null, { kind: 'expr', pts: [0.5, 1.3, 2, 2.7] }),
num('t10-2b', 'k20', 'Evaluate ∫<sub>0</sub><sup>1</sup> #frac{x³}{(1 + x⁴)²} dx.', '1/8',
  'Let u = 1 + x⁴, and change the limits too.',
  'du = 4x³ dx, and the limits become u = 1 to u = 2. The integral is (1/4)∫<sub>1</sub><sup>2</sup> u<sup>−2</sup> du = (1/4)[−1/u] from 1 to 2 = (1/4)(−1/2 + 1) = 1/8.'),
num('t10-2c', 'k21', 'Find the antiderivative F(x) of arccos(x) with F(0) = 0.', 'x*arccos(x) - sqrt(1-x^2) + 1',
  'Integration by parts with u = arccos x and dv = dx, then a substitution for what is left.',
  'du = −dx/√(1 − x²) and v = x, so ∫arccos x dx = x arccos x + ∫x/√(1 − x²) dx. With w = 1 − x², that integral is −√(1 − x²). So F = x arccos x − √(1 − x²) + C, and F(0) = −1 + C = 0 gives C = 1.', null, null, { kind: 'expr', pts: [-0.8, -0.3, 0.2, 0.7] }),
num('t10-2d', 'k20', 'Evaluate ∫<sub>e</sub><sup>e<sup>e</sup></sup> #frac{ln(ln x)}{x ln x} dx.', '1/2',
  'Let u = ln(ln x). What is du?',
  'du = #frac{1}{ln x}·#frac{1}{x} dx, exactly the rest of the integrand. The limits: x = e gives u = ln 1 = 0, and x = e<sup>e</sup> gives u = ln e = 1. So the integral is ∫<sub>0</sub><sup>1</sup> u du = 1/2.'),
num('t10-2e', 'k21', 'Evaluate ∫<sub>0</sub><sup>π²</sup> cos(√x) dx.', '-4',
  'Substitute w = √x (so x = w² and dx = 2w dw), then integrate by parts.',
  'The limits become 0 to π, and the integral is ∫<sub>0</sub><sup>π</sup> 2w cos w dw = 2[w sin w + cos w] from 0 to π = 2[(0 − 1) − (0 + 1)] = −4.'),
multi('t10-3', 'k21', 'Let f(x) = xe<sup>−x</sup> and let A(t) = ∫<sub>0</sub><sup>t</sup> xe<sup>−x</sup> dx be the area under it from 0 to t.', [
  { ask: 'Evaluate A(2).', ans: '1 - 3e^(-2)',
    hint: 'By parts: u = x, dv = e<sup>−x</sup> dx gives ∫xe<sup>−x</sup> dx = −xe<sup>−x</sup> − e<sup>−x</sup> + C.',
    why: 'A(t) = [−xe<sup>−x</sup> − e<sup>−x</sup>] from 0 to t = 1 − te<sup>−t</sup> − e<sup>−t</sup>, so A(2) = 1 − 2e<sup>−2</sup> − e<sup>−2</sup> = 1 − 3e<sup>−2</sup> ≈ 0.594.' },
  { ask: 'What is the limit of A(t) as t → ∞?', ans: '1',
    hint: 'te<sup>−t</sup> → 0 and e<sup>−t</sup> → 0.',
    why: 'A(t) → 1 − 0 − 0 = 1. The region under xe<sup>−x</sup> on [0, ∞) is infinitely long but has finite area 1: an improper integral, which MATH 118 picks up.' }
])
]);
