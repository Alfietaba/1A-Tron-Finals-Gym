/* ================= MATH 115 · Tutorials 8 and 9 (Fall 2026): determinants, complex numbers, eigenvalues and diagonalization ================= */
TUT('math115', null, [

/* ---------- Tutorial 8 (6.1 to 7.2) ---------- */
num('tu8-1a', 't17', 'Let A = [[3,2,-5;-4,3,1;5,3,-1]]. Compute det(A) with a cofactor expansion.', '119',
  'Expand along the first row: det A = a<sub>11</sub>C<sub>11</sub> + a<sub>12</sub>C<sub>12</sub> + a<sub>13</sub>C<sub>13</sub>, with alternating signs + − +.',
  'det A = 3(3·(−1) − 1·3) − 2((−4)(−1) − 1·5) + (−5)((−4)·3 − 3·5) = 3(−6) − 2(−1) − 5(−27) = −18 + 2 + 135 = 119.'),

num('tu8-1b', 't17', 'Let B = [[4,2,6;8,4,2;-8,2,4]]. Compute det(B) by row reducing to an upper triangular matrix.', '240',
  'Adding a multiple of one row to another leaves det alone; a row swap flips the sign. Then multiply the diagonal.',
  'R<sub>2</sub> − 2R<sub>1</sub> and R<sub>3</sub> + 2R<sub>1</sub> give [[4,2,6;0,0,-10;0,6,16]]. Swap R<sub>2</sub> and R<sub>3</sub> (sign flips): [[4,2,6;0,6,16;0,0,-10]]. det B = (−1)(4)(6)(−10) = 240.'),

num('tu8-1c', 't17', 'Given det [[a+p,6x,p;b+q,6y,q;c+r,6z,r]] = 4, compute det [[a,b,c;p,q,r;x,y,z]].', '-2/3',
  'Transpose first (det unchanged), then undo the column operations one at a time, tracking what each does to det.',
  'Transpose: det[[a,b,c;p,q,r;x,y,z]] = det[[a,p,x;b,q,y;c,r,z]]. Adding column 2 to column 1 does nothing to det: [[a+p,p,x;b+q,q,y;c+r,r,z]]. Scaling column 3 by 6 multiplies det by 6, and swapping columns 2 and 3 multiplies it by −1, giving the given matrix. So 4 = −6 × det[[a,b,c;p,q,r;x,y,z]], which is −2/3.'),

num('tu8-2', 't17', 'M ∈ M<sub>4×4</sub>(ℝ) is invertible and det(2M³(M<sup>T</sup>)⁻¹) = 128. What is |det(M)|? Exact forms like 2sqrt(2) are fine.', '2sqrt(2)',
  'det(cA) = cⁿ det A, det(AB) = det A det B, det(A<sup>T</sup>) = det A and det(A⁻¹) = 1/det A.',
  '128 = 2⁴ det(M³) det((M<sup>T</sup>)⁻¹) = 16 (det M)³ / det M = 16 (det M)². So (det M)² = 8 and det M = ±2√2, with |det M| = 2√2.'),

multi('tu8-3', 't18', 'Let z = −4 + 2i and w = 6 − 3i.', [
  { ask: 'Write (z + w)/(zw) in standard form a + bi.', ans: '(-1/15,-1/30)', labels: ['a', 'b'], hint: 'z + w = 2 − i and zw = −18 + 24i. Multiply top and bottom by the conjugate of the bottom.',
    why: '(2 − i)/(−18 + 24i) × (−18 − 24i)/(−18 − 24i) = (−36 − 48i + 18i − 24)/(324 + 576) = (−60 − 30i)/900 = −1/15 − (1/30)i.' },
  { ask: 'Write |z|(w̄ + iz) in standard form a + bi. Exact forms like 8sqrt(5) are fine.', ans: '(8sqrt(5),-2sqrt(5))', labels: ['a', 'b'], hint: '|z| = √20 = 2√5, w̄ = 6 + 3i and iz = −2 − 4i.',
    why: 'w̄ + iz = (6 + 3i) + (−4i − 2) = 4 − i, so |z|(w̄ + iz) = 2√5(4 − i) = 8√5 − 2√5 i.' },
  { ask: 'Compute Re(z − Im(z − w)).', ans: '-9', hint: 'Im(z − w) is a real number. Find it first.',
    why: 'z − w = −10 + 5i, so Im(z − w) = 5. Then z − 5 = −9 + 2i, whose real part is −9.' }
], 'cplx'),

num('tu8-4', 't18', 'Find every z ∈ ℂ with z̄ + 2z = |z − 3|.', '3/4',
  'Write z = x + yi. The right side is a real number, so the left side must be real too.',
  'z̄ + 2z = (x − yi) + 2(x + yi) = 3x + yi. Since |z − 3| is real, y = 0, and then 3x = |x − 3| with 3x ≥ 0. Either 3x = x − 3 (x = −3/2, rejected because x ≥ 0) or 3x = 3 − x (x = 3/4). So z = 3/4.'),

/* ---------- Tutorial 9 (7.3 to 8.5) ---------- */
multi('tu9-1', 't18', 'Complex roots and powers.', [
  { ask: 'z³ = −i has three solutions. Give the one with positive real part, as a + bi. Exact forms like sqrt(3)/2 are fine.', ans: '(sqrt(3)/2,-1/2)', labels: ['a', 'b'],
    hint: '−i = e<sup>i(3π/2)</sup>. The cube roots are e<sup>i(π/2 + 2πk/3)</sup> for k = 0, 1, 2.',
    why: '|−i| = 1 and arg(−i) = 3π/2, so the roots are e<sup>iπ/2</sup> = i, e<sup>i7π/6</sup> = −√3/2 − i/2 and e<sup>i11π/6</sup> = √3/2 − i/2. The one with positive real part is √3/2 − (1/2)i.' },
  { ask: 'Use de Moivre\'s Theorem to write (1 − √3 i)<sup>11</sup> in standard form a + bi.', ans: '(1024,1024sqrt(3))', labels: ['a', 'b'],
    hint: '1 − √3 i = 2e<sup>i5π/3</sup>. Raise the modulus to the 11th power and multiply the angle by 11.',
    why: '(2e<sup>i5π/3</sup>)<sup>11</sup> = 2048 e<sup>i55π/3</sup>, and 55π/3 = 18π + π/3, so this is 2048(½ + (√3/2)i) = 1024 + 1024√3 i.' }
], 'cplx'),

multi('tu9-2', 't18', 'p(z) = z² + (1 + 2i)z − (k + 6i), where k ∈ ℝ. One of its roots, x, is real; the other is w.', [
  { ask: 'What is the real root x?', ans: '3', hint: 'Substitute z = x and set the imaginary part of p(x) to 0.',
    why: 'p(x) = (x² + x − k) + (2x − 6)i = 0. The imaginary part 2x − 6 = 0 gives x = 3.' },
  { ask: 'What is k?', ans: '12', hint: 'Now set the real part to 0 with x = 3.',
    why: 'x² + x − k = 9 + 3 − k = 0, so k = 12.' },
  { ask: 'What is the other root w, as a + bi?', ans: '(-4,-2)', labels: ['a', 'b'], hint: 'p(z) = (z − 3)(z − w). Compare the constant terms.',
    why: 'The constant term of (z − 3)(z − w) is 3w, and it must equal −(12 + 6i). So w = −4 − 2i. (Check: the roots add to −(1 + 2i): 3 + (−4 − 2i) = −1 − 2i.)' }
], 'cplx'),

multi('tu9-3', 't19', 'Let A = [[2,0,0;-3,2,3;-3,0,5]].', [
  { ask: 'List the eigenvalues of A, smallest first, each once.', ans: '(2,5)', hint: 'Expand det(A − λI) along the first row.',
    why: 'C<sub>A</sub>(λ) = (2 − λ)·det[[2−λ,3;0,5−λ]] = (2 − λ)²(5 − λ). The eigenvalues are 2 (algebraic multiplicity 2) and 5.' },
  { ask: 'What is the dimension of the eigenspace for λ = 2?', ans: '2', hint: 'Row reduce A − 2I and count the free variables.',
    why: 'A − 2I = [[0,0,0;-3,0,3;-3,0,3]], which has rank 1. So the eigenspace is 3 − 1 = 2 dimensional: x<sub>1</sub> = x<sub>3</sub> with x<sub>2</sub> free, spanned by {{1,0,1}} and {{0,1,0}}.' },
  { ask: 'Find an eigenvector for λ = 5 whose third entry is 1.', ans: '(0,1,1)', hint: 'Solve (A − 5I)~x~ = ~0~.',
    why: 'A − 5I = [[-3,0,0;-3,-3,3;-3,0,0]]. Row 1 forces x<sub>1</sub> = 0, then row 2 gives −3x<sub>2</sub> + 3x<sub>3</sub> = 0, so x<sub>2</sub> = x<sub>3</sub>: {{0,1,1}}.' }
]),

multi('tu9-4', 't19', 'Let B = [[4,-5;5,4]].', [
  { ask: 'Give the eigenvalue of B with positive imaginary part, as a + bi.', ans: '(4,5)', labels: ['a', 'b'], hint: 'C<sub>B</sub>(λ) = (4 − λ)² + 25.',
    why: '(4 − λ)² = −25 gives 4 − λ = ±5i, so λ = 4 ± 5i. The one with positive imaginary part is 4 + 5i.' },
  { ask: 'For λ = 4 + 5i, an eigenvector is {{1,z}}. What is z, as a + bi?', ans: '(0,-1)', labels: ['a', 'b'], hint: 'Use the first row of (B − λI)~x~ = ~0~: −5i x<sub>1</sub> − 5x<sub>2</sub> = 0.',
    why: 'With x<sub>1</sub> = 1: −5i − 5x<sub>2</sub> = 0, so x<sub>2</sub> = −i. The eigenvector {{1,-i}} = {{1,0}} + i{{0,-1}}, in the form ~u~ + i~w~.' }
], 'cplx'),

mc('tu9-5a', 't19', 'A is idempotent: A² = A. If λ is an eigenvalue of A, what can λ be?',
  ['Only 0 or 1', 'Only 1', 'Only 0', 'Any real number', 'Only −1, 0 or 1'], 0,
  'Take an eigenvector ~x~ ≠ ~0~ with A~x~ = λ~x~. Then A²~x~ = A(λ~x~) = λ²~x~, but A² = A gives A²~x~ = λ~x~. So λ²~x~ = λ~x~, and since ~x~ ≠ ~0~, λ² = λ: λ = 0 or 1. Both happen: a projection has both.'),

mc('tu9-5b', 't20', 'B is invertible and M ∈ M<sub>n×n</sub>(ℝ). Which statement about M and B⁻¹MB is true?',
  ['They have the same characteristic polynomial, so the same eigenvalues', 'They have the same eigenvectors', 'B⁻¹MB = M always', 'They have the same eigenvalues only if B is diagonal'], 0,
  'det(B⁻¹MB − λI) = det(B⁻¹(M − λI)B) = det(B⁻¹) det(M − λI) det(B) = det(M − λI), using λI = B⁻¹(λI)B. So C<sub>B⁻¹MB</sub>(λ) = C<sub>M</sub>(λ). The eigenvectors move, though: if M~x~ = λ~x~ then B⁻¹MB(B⁻¹~x~) = λB⁻¹~x~.'),

multi('tu9-6', 't20', 'Let A = [[3,-1,1;-1,3,-1;1,-1,3]].', [
  { ask: 'List the eigenvalues of A, smallest first, each once.', ans: '(2,5)', hint: 'C<sub>A</sub>(λ) = det(A − λI) factors as −(λ − 2)²(λ − 5). You can check with the trace: the eigenvalues add to 9.',
    why: 'det(A − λI) = −(λ − 2)²(λ − 5). So λ = 2 with a<sub>2</sub> = 2 and λ = 5 with a<sub>5</sub> = 1 (2 + 2 + 5 = 9 = trace).' },
  { ask: 'What is the geometric multiplicity of λ = 2?', ans: '2', hint: 'Row reduce A − 2I.',
    why: 'A − 2I = [[1,-1,1;-1,1,-1;1,-1,1]] has rank 1 (every row is ± the first), so g<sub>2</sub> = 3 − 1 = 2. A basis: {{1,1,0}} and {{-1,0,1}} (from x<sub>1</sub> − x<sub>2</sub> + x<sub>3</sub> = 0).' },
  { ask: 'Find an eigenvector for λ = 5 whose first entry is 1.', ans: '(1,-1,1)', hint: 'Solve (A − 5I)~x~ = ~0~.',
    why: 'A − 5I = [[-2,-1,1;-1,-2,-1;1,-1,-2]] row reduces to x<sub>1</sub> = x<sub>3</sub>, x<sub>2</sub> = −x<sub>3</sub>: {{1,-1,1}}. Since g = a for both eigenvalues, A is diagonalizable with P = [[1,-1,1;1,0,-1;0,1,1]] and D = diag(2, 2, 5).' }
]),

multi('tu9-7', 't20', 'Let A = [[-5,4;-8,7]].', [
  { ask: 'List the eigenvalues of A, smallest first.', ans: '(-1,3)', hint: 'C<sub>A</sub>(λ) = λ² − (trace)λ + det.',
    why: 'Trace 2 and det (−5)(7) − (4)(−8) = −3, so C<sub>A</sub>(λ) = λ² − 2λ − 3 = (λ + 1)(λ − 3). Eigenvalues −1 and 3, each with algebraic multiplicity 1.' },
  { ask: 'Find an eigenvector for λ = 3 whose first entry is 1.', ans: '(1,2)', hint: 'Solve (A − 3I)~x~ = ~0~.',
    why: 'A − 3I = [[-8,4;-8,4]] gives −8x<sub>1</sub> + 4x<sub>2</sub> = 0, so x<sub>2</sub> = 2x<sub>1</sub>: {{1,2}}. For λ = −1, A + I = [[-4,4;-8,8]] gives {{1,1}}.' },
  { ask: 'Use A = PDP⁻¹ to compute A³.', ans: '-29,28;-56,55', hint: 'P = [[1,1;1,2]] (columns for −1 and 3), D = diag(−1, 3), and A³ = PD³P⁻¹.',
    why: 'P⁻¹ = [[2,-1;-1,1]] and D³ = diag(−1, 27). In general A<sup>k</sup> = [[2(−1)<sup>k</sup> − 3<sup>k</sup>, 3<sup>k</sup> − (−1)<sup>k</sup>; 2(−1)<sup>k</sup> − 2·3<sup>k</sup>, 2·3<sup>k</sup> − (−1)<sup>k</sup>]]. With k = 3: [[-29,28;-56,55]].' }
]),

multi('tu9-8', 't20', 'Eigenvalues that depend on a parameter k ∈ ℝ.', [
  { ask: 'For A = [[1,0,3;0,3,0;k,0,2]], every eigenvalue is real exactly when k ≥ c. What is c?', ans: '-1/12', hint: 'Expand along row 2: C<sub>A</sub>(λ) = (3 − λ)(λ² − 3λ + 2 − 3k). When are the roots of the quadratic real?',
    why: 'λ = 3 is real. The quadratic λ² − 3λ + (2 − 3k) has real roots when its discriminant is ≥ 0: 9 − 4(2 − 3k) = 1 + 12k ≥ 0, so k ≥ −1/12.' },
  { ask: 'B = [[1,1,0;0,k,0;0,0,3]] is diagonalizable for every k except one value. Which?', ans: '1', hint: 'B is triangular, so its eigenvalues are 1, k and 3. Check the cases where two of them coincide.',
    why: 'If k ≠ 1, 3 the three eigenvalues are distinct, so B is diagonalizable. If k = 1, λ = 1 has a = 2 but B − I = [[0,1,0;0,0,0;0,0,2]] has rank 2, so g = 1 &lt; 2: not diagonalizable. If k = 3, λ = 3 has a = 2 and B − 3I = [[-2,1,0;0,0,0;0,0,0]] has rank 1, so g = 2: diagonalizable.' }
]),

num('tu9-9', 't20', 'The plane R is ~x~ = s{{1,0,2}} + t{{0,1,1}} and the line L is ~x~ = r{{1,0,3}}. T : ℝ³ → ℝ³ is linear with T(~x~) = 2~x~ for every ~x~ ∈ R and T(~x~) = −~x~ for every ~x~ ∈ L. Find [T].', '8,3,-3;0,2,0;18,9,-7',
  'R is an eigenspace for 2 and L is an eigenspace for −1. Put the three direction vectors into P, then [T] = PDP⁻¹.',
  'P = [[1,0,1;0,1,0;2,1,3]] and D = diag(2, 2, −1). Row reducing [P | I] gives P⁻¹ = [[3,1,-1;0,1,0;-2,-1,1]]. PD = [[2,0,-1;0,2,0;4,2,-3]], so [T] = PDP⁻¹ = [[8,3,-3;0,2,0;18,9,-7]]. Check: T{{1,0,3}} = {{8 − 9, 0, 18 − 21}} = {{-1,0,-3}}.'),

/* Q10: prove or disprove, sorted into true and false */
draw('tu9-10a', 't19', 'label', 'A, B ∈ M<sub>n×n</sub>(ℝ) and c ∈ ℝ. Sort each statement into true or false.',
  { targets: [
      ['If λ is an eigenvalue of both A and B, then λ is an eigenvalue of A + B', 'False'],
      ['If λ is an eigenvalue of A, then λ is an eigenvalue of cA', 'False'],
      ['If λ is an eigenvalue of both A and B, then λ is an eigenvalue of AB', 'False'],
      ['If ~x~ is an eigenvector of both A and B, then ~x~ is an eigenvector of A + B', 'True'],
      ['If ~x~ is an eigenvector of A, then ~x~ is an eigenvector of cA', 'True'],
      ['If ~x~ is an eigenvector of both A and B, then ~x~ is an eigenvector of AB', 'True']],
    palette: ['True', 'False'] },
  'Eigenvalues do not combine: A = B = I have eigenvalue 1, but A + B = 2I has only 2; cA has eigenvalues cλ, not λ (take c = 2); and with A = diag(1, 2), B = diag(2, 1), AB = 2I has only 2. A shared eigenvector does carry over: if A~x~ = λ~x~ and B~x~ = μ~x~, then (A + B)~x~ = (λ + μ)~x~, (cA)~x~ = cλ~x~ and AB~x~ = A(μ~x~) = μλ~x~, and ~x~ ≠ ~0~ throughout.'),

draw('tu9-10b', 't19', 'label', 'A ∈ M<sub>n×n</sub>(ℝ), and a<sub>λ</sub>, g<sub>λ</sub> are the algebraic and geometric multiplicities of an eigenvalue λ. Sort each statement into true or false.',
  { targets: [
      ['If 0 is an eigenvalue of A, then rank(A) &lt; n', 'True'],
      ['If g<sub>λ</sub> = α, then rank(A − λI) = n − α', 'True'],
      ['If λ ≠ μ are eigenvalues of A, then E<sub>λ</sub>(A) ∩ E<sub>μ</sub>(A) = {~0~}', 'True'],
      ['If g<sub>λ</sub> = 1, then a<sub>λ</sub> = 1', 'False'],
      ['If a<sub>λ</sub> = 1, then g<sub>λ</sub> = 1', 'True'],
      ['If a<sub>λ</sub> = 2, then g<sub>λ</sub> = 2', 'False']],
    palette: ['True', 'False'] },
  'An eigenvalue 0 means A~x~ = ~0~ has a nonzero solution, so nullity ≥ 1 and rank &lt; n. g<sub>λ</sub> = nullity(A − λI), so rank–nullity gives rank(A − λI) = n − g<sub>λ</sub>. A vector in both eigenspaces satisfies λ~x~ = A~x~ = μ~x~, so (λ − μ)~x~ = ~0~ and ~x~ = ~0~. Always 1 ≤ g ≤ a, so a = 1 forces g = 1. But [[1,1;0,1]] has a = 2 and g = 1, which breaks both "g = 1 means a = 1" and "a = 2 means g = 2".'),

draw('tu9-10c', 't20', 'label', 'A ∈ M<sub>n×n</sub>(ℝ), and a<sub>λ</sub>, g<sub>λ</sub> are the algebraic and geometric multiplicities of an eigenvalue λ. Sort each statement into true or false.',
  { targets: [
      ['If g<sub>λ</sub> = n, then a<sub>λ</sub> = n', 'True'],
      ['If a<sub>λ</sub> = n, then A is a diagonal matrix', 'False'],
      ['If g<sub>λ</sub> = n, then A is a diagonal matrix', 'True'],
      ['If A is a diagonal matrix, then A is diagonalizable', 'True'],
      ['If A is invertible, then A is diagonalizable', 'False']],
    palette: ['True', 'False'] },
  'n = g ≤ a ≤ n, so a = n. g = n means A − λI has nullity n, so rank 0: A − λI = 0 and A = λI, which is diagonal. A diagonal A is diagonalized by P = I. But [[1,1;0,1]] has a<sub>1</sub> = 2 = n without being diagonal, and it is invertible (det = 1) yet not diagonalizable, since g<sub>1</sub> = 1.')

]);
