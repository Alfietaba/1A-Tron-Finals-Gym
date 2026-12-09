/* ================= MATH 115 · Winter 2024 final (EngSoc Exam Bank) =================
   Every question from the W24 final except Q12 (a bonus survey), worked into gym questions.
   The EngSoc button on the course page cycles through them in exam order. They switch off
   with the rest of data/tut/ when the MATH 115 final ends. */
BANK('math115', 'W24 final', [

/* ---------- multiple choice, 2 marks each ---------- */
mc('es15-1', 't2', 'Let ~x~, ~y~ ∈ ℝ³ and assume ~x~ is a unit vector. Which of the following must be true?',
  ['If ‖~y~‖ = ‖~x~‖ then ~y~ = ±~x~', 'If ‖c~x~‖ = 0 for some c ∈ ℝ then c = 0', 'If ~y~ is also a unit vector then ~x~ × ~y~ is a unit vector', '~x~ is orthogonal to −~x~', '~x~ · ~x~ &lt; 0'], 1,
  '‖c~x~‖ = |c|‖~x~‖ = |c|, so ‖c~x~‖ = 0 forces c = 0. The others fail: any unit ~y~ has the same length as ~x~; ‖~x~ × ~y~‖ = sin θ, which is 1 only when they are perpendicular; ~x~ · (−~x~) = −1, not 0; and ~x~ · ~x~ = 1.', { bq: 'Q1' }),

mc('es15-2', 't9', 'Let A, B, C, D ∈ M<sub>n×n</sub>(ℝ). Which of the following must be true?',
  ['A(BC)D = (AB)(CD)', 'If AB = AC then B = C', 'If ABCD = 0<sub>n×n</sub> then one of A, B, C, D must be the zero matrix', 'ABCD = DCBA', '(A + B)C = CA + CB'], 0,
  'Matrix multiplication is associative, so both sides are ABCD. You can only cancel A when A is invertible, nonzero matrices can multiply to 0 (for example [[0,1;0,0]]² = 0), multiplication does not commute, and (A + B)C = AC + BC, not CA + CB.', { bq: 'Q2' }),

mc('es15-3', 't3', 'Geometrically, the system x<sub>1</sub> + x<sub>2</sub> + x<sub>3</sub> = 1, x<sub>1</sub> − x<sub>2</sub> + 4x<sub>3</sub> = 0 represents:',
  ['The intersection of two lines in ℝ³', 'The intersection of two planes in ℝ³', 'The intersection of a line and a plane in ℝ³', 'Two vectors in ℝ³', 'None of the above'], 1,
  'Each equation in three unknowns is a plane in ℝ³, and a solution of the system is a point on both of them.', { bq: 'Q3', fixed: true }),

mc('es15-4', 't18', 'Let z = a + bi be a complex number in standard form. Which of the following must be true?',
  ['There are 3 distinct complex numbers that satisfy z³ = 1', 'The modulus of z is negative if z is in the third quadrant', 'The complex conjugate of z is −a − bi', 'Im(z) = bi', 'zz̄ = |z|'], 0,
  'The cube roots of 1 are 1 and e<sup>±2πi/3</sup>: three distinct numbers. A modulus is never negative, z̄ = a − bi, Im(z) = b (a real number, no i), and zz̄ = |z|², not |z|.', { bq: 'Q4' }),

mc('es15-5', 't17', 'Given an n × n matrix A, which of the following statements is true?',
  ['If A is invertible, then det(A) = 0', 'Swapping two rows of a matrix does not change the determinant', 'If det(A) = 0 then A has a row of zeros', 'det(A²) = (det A)²', 'The determinant of an upper triangular matrix is never zero'], 3,
  'det(A²) = det(A)det(A) by the product rule. The others are wrong: invertible means det ≠ 0, a row swap flips the sign, [[1,1;1,1]] has det 0 with no zero row, and a triangular matrix with a 0 on the diagonal has det 0.', { bq: 'Q5' }),

mc('es15-6', 't13', 'Let ~d~ ∈ ℝ<sup>n</sup> be a nonzero vector and U = Span{~d~}. (i) Geometrically, U is a line in ℝ<sup>n</sup> through the origin. (ii) For any ~x~ ∈ ℝ<sup>n</sup>, proj<sub>~d~</sub>(~x~) ∈ U. (iii) dim(U) = 1. Which is true?',
  ['Only (i) is true', 'Only (ii) is true', 'Only (iii) is true', 'Both (i) and (iii) are true and (ii) is false', '(i), (ii) and (iii) are all true'], 4,
  'All three hold. The multiples t~d~ make a line through ~0~. proj<sub>~d~</sub>(~x~) = ((~x~·~d~)/‖~d~‖²)~d~ is a multiple of ~d~, so it is in U. And {~d~} is a basis for U because ~d~ ≠ ~0~, so dim U = 1.', { bq: 'Q6', fixed: true }),

mc('es15-7', 't13', 'Suppose U is a subspace of ℝ<sup>n</sup>. Which of the following must be true?',
  ['If dim(U) = 5 and S is a set of 3 vectors in U, then S is linearly independent', 'If dim(U) = 2 and S is a set of 6 vectors in U, then S spans U', 'If dim(U) = 4 and S is a set of 4 vectors in U, then S is a basis', 'If dim(U) = 8 and S is a set of 13 vectors in U, then S is linearly dependent', 'If dim(U) = 1 and S is a set of vectors from U, then S can only contain 1 vector'], 3,
  'In a space of dimension k, any set of more than k vectors is dependent, and 13 > 8. The others can fail: 3 vectors could all be equal, 6 vectors could all lie on one line, 4 vectors could be dependent, and a line contains as many vectors as you like.', { bq: 'Q7' }),

mc('es15-8', 't15', 'Let T : ℝ<sup>k</sup> → ℝ<sup>p</sup> be a linear transformation. (i) T(~x~ − ~y~) = T(~x~) − T(~y~) for all ~x~, ~y~ ∈ ℝ<sup>k</sup>. (ii) The standard matrix of T has k rows and p columns. (iii) If ~x~ ∈ Ker(T) then 2~x~ ∈ Ker(T). Which is true?',
  ['Only (i) is true', 'Only (ii) is true', 'Only (iii) is true', 'Both (i) and (iii) are true and (ii) is false', '(i), (ii) and (iii) are all true'], 3,
  '(i) is linearity with the scalar −1. (iii) holds because T(2~x~) = 2T(~x~) = ~0~. (ii) is backwards: the standard matrix is p × k, one column for each of the k standard basis vectors of the domain.', { bq: 'Q8', fixed: true }),

mc('es15-9', 't19', 'Let A ∈ M<sub>3×3</sub>(ℝ) and assume ~x~ ∈ ℝ³ is an eigenvector of A with eigenvalue −2. Which must be correct?',
  ['−~x~ is an eigenvector of A with eigenvalue 2', '−~x~ is an eigenvector of A with eigenvalue −2', '−~x~ is an eigenvector of A, but we cannot be sure what its eigenvalue is', '−~x~ need not be an eigenvector of A', 'None of the above are correct'], 1,
  'A(−~x~) = −A~x~ = −(−2~x~) = −2(−~x~), and −~x~ ≠ ~0~. Any nonzero multiple of an eigenvector is an eigenvector for the same eigenvalue.', { bq: 'Q9', fixed: true }),

mc('es15-10', 't19', 'Let A ∈ M<sub>n×n</sub>(ℝ) be such that every eigenvalue of A is real. Which must be true?',
  ['A has n distinct eigenvalues', 'Eigenvectors for different eigenvalues of A, one for each, form a linearly independent set', 'The algebraic multiplicity of an eigenvalue is always ≤ its geometric multiplicity', 'The characteristic polynomial of A has at least one repeated root', 'det(A) is always equal to one of its eigenvalues'], 1,
  'Eigenvectors for distinct eigenvalues are always linearly independent. The identity matrix breaks (a) and [[1,0;0,2]] breaks (d). The inequality in (c) is the wrong way round: 1 ≤ geometric ≤ algebraic. det A is the product of the eigenvalues, which is not usually one of them.', { bq: 'Q10' }),

mc('es15-11', 't15', 'Let T : ℝ³ → ℝ³ be a projection onto a line in ℝ³ through the origin. Which must be true?',
  ['T ∘ T = T', 'T ∘ T = Id<sub>3</sub>', 'T ∘ T is the zero transformation', 'T ∘ T = −T', 'None of the above'], 0,
  'T(~x~) is already on the line, and projecting a point of the line onto the line leaves it where it is. So T(T(~x~)) = T(~x~) for every ~x~.', { bq: 'Q11', fixed: true }),

/* ---------- long answer ---------- */
num('es15-13a', 't4', 'Let ~u~ = {{1,-3,2}} and ~v~ = {{-1,2,-1}}. Calculate ~u~ × ~v~.', '(-1,-1,-1)',
  '~u~ × ~v~ = (u<sub>2</sub>v<sub>3</sub> − u<sub>3</sub>v<sub>2</sub>, u<sub>3</sub>v<sub>1</sub> − u<sub>1</sub>v<sub>3</sub>, u<sub>1</sub>v<sub>2</sub> − u<sub>2</sub>v<sub>1</sub>).',
  '((−3)(−1) − 2·2, 2(−1) − 1(−1), 1·2 − (−3)(−1)) = (3 − 4, −2 + 1, 2 − 3) = (−1, −1, −1).', null, 'geo', { bq: 'Q13(a)' }),

num('es15-13b', 't18', '3 + i is a root of p(z) = z⁴ − 10z³ − 83z² + 662z − 1170. Write down one other root of p(z), as a + bi.', '(3,-1)',
  'p has real coefficients.',
  'Roots of a polynomial with real coefficients come in conjugate pairs, so 3 − i is also a root. (The other two are 9 and −5, but the question only asks for one, with no work.)', ['a', 'b'], 'cplx', { bq: 'Q13(b)' }),

num('es15-13c', 't17', 'Calculate det [[1,2,2,0;0,1,0,0;1,1,1,1;1,0,1,0]].', '1',
  'Row 2 is mostly zeros: expand along it first.',
  'Expanding along row 2 leaves (+1)·det[[1,2,0;1,1,1;1,1,0]]. Expanding that along column 3 gives −1·det[[1,2;1,1]] = −1·(1 − 2) = 1.', null, 'det', { bq: 'Q13(c)' }),

num('es15-13d', 't9', 'Let A ∈ M<sub>3×3</sub>(ℝ). ~x~ = {{1,2,3}} is a solution to A~x~ = ~0~, and ~y~ = {{1,1,1}} is an eigenvector of A with eigenvalue λ = 2. Determine A[[1,1;2,1;3,1]].', '0,2;0,2;0,2',
  'The columns of the product are A times each column: A~x~ and A~y~.',
  'Column 1 is A~x~ = ~0~. Column 2 is A~y~ = 2~y~ = {{2,2,2}}. So the product is [[0,2;0,2;0,2]].', null, 'mat', { bq: 'Q13(d)' }),

multi('es15-13e', 't14', 'Let A be the 10 × 10 matrix whose first row is all 1s, second row all 2s, and so on down to all 10s.', [
  { ask: 'rank(A)', ans: '1', hint: 'Every row is a multiple of row 1.', why: 'Row k is k × row 1, so the RREF has one nonzero row: rank 1.' },
  { ask: 'nullity(A)', ans: '9', hint: 'Rank–Nullity: rank + nullity = number of columns.', why: '10 columns − rank 1 = 9.' }
], 'sub', { bq: 'Q13(e)' }),

multi('es15-14', 't6', 'Consider x<sub>1</sub> + x<sub>2</sub> + 3x<sub>3</sub> = c, 2x<sub>1</sub> + 3x<sub>2</sub> + x<sub>3</sub> = 8, 2x<sub>2</sub> + ax<sub>3</sub> = 3. Row reduce the augmented matrix.', [
  { ask: 'The system has a unique solution exactly when a ≠ ___. What value?', ans: '-10',
    hint: 'R<sub>2</sub> − 2R<sub>1</sub>, then R<sub>3</sub> − 2R<sub>2</sub>. Look at the last row.',
    why: 'R<sub>2</sub> − 2R<sub>1</sub> gives (0, 1, −5 | 8 − 2c). R<sub>3</sub> − 2R<sub>2</sub> gives (0, 0, a + 10 | 4c − 13). With a + 10 ≠ 0 there are three pivots and one solution.' },
  { ask: 'When a = −10, what must c be for infinitely many solutions? (Any other c gives no solution.)', ans: '13/4',
    hint: 'With a = −10 the last row reads 0 = 4c − 13.',
    why: 'The last row is (0, 0, 0 | 4c − 13). If c = 13/4 it is 0 = 0 and x<sub>3</sub> is free: infinitely many solutions. If c ≠ 13/4 it says 0 = nonzero: no solution.' }
], 'sys', { bq: 'Q14' }),

multi('es15-15', 't10', 'Let A = [[0,1,1;3,-1,1;-1,0,-1]] and B = [[1,4;2,-2;0,3]].', [
  { ask: 'Compute AB.', ans: '2,1;1,17;-1,-7', hint: 'Entry (i, j) is row i of A dotted with column j of B.',
    why: 'Row 1: (0 + 2 + 0, 0 − 2 + 3) = (2, 1). Row 2: (3 − 2 + 0, 12 + 2 + 3) = (1, 17). Row 3: (−1 + 0 + 0, −4 + 0 − 3) = (−1, −7).' },
  { ask: 'Find A⁻¹.', ans: '1,1,2;2,1,3;-1,-1,-3', hint: 'Row reduce [A | I] to [I | A⁻¹]. Start by swapping R<sub>1</sub> and R<sub>3</sub>.',
    why: 'Row reducing [A | I] gives [I | A⁻¹] with A⁻¹ = [[1,1,2;2,1,3;-1,-1,-3]]. Check one entry: row 1 of A times column 1 of A⁻¹ is 0·1 + 1·2 + 1·(−1) = 1.' },
  { ask: 'Solve A~x~ = ~b~ for ~b~ = {{4,-6,3}}.', ans: '(4,11,-7)', hint: '~x~ = A⁻¹~b~.',
    why: 'A⁻¹~b~ = (4 − 6 + 6, 8 − 6 + 9, −4 + 6 − 9) = (4, 11, −7).' }
], 'mat', { bq: 'Q15' }),

multi('es15-16', 't14', 'Let A = [[1,0,1,1,1,2;1,-1,4,-1,2,6;1,2,-5,5,0,-5]]. Its reduced row echelon form is R = [[1,0,1,1,0,1;0,1,-3,2,0,-3;0,0,0,0,1,1]].', [
  { ask: 'A basis for Col(A) uses the columns of A in the pivot positions. Enter the pivot column numbers, in order.', ans: '(1,2,5)',
    hint: 'Find the leading 1s in R.', why: 'R has leading 1s in columns 1, 2 and 5, so {{1,1,1}}, {{0,-1,2}}, {{1,2,0}} is a basis for Col(A).' },
  { ask: 'Null(A) has a basis vector with x<sub>3</sub> = 1 and x<sub>4</sub> = x<sub>6</sub> = 0. Find it.', ans: '(-1,3,1,0,0,0)',
    hint: 'The free variables are x<sub>3</sub>, x<sub>4</sub>, x<sub>6</sub>. Solve each row of R for its pivot variable.',
    why: 'R gives x<sub>1</sub> = −x<sub>3</sub> − x<sub>4</sub> − x<sub>6</sub>, x<sub>2</sub> = 3x<sub>3</sub> − 2x<sub>4</sub> + 3x<sub>6</sub>, x<sub>5</sub> = −x<sub>6</sub>. With x<sub>3</sub> = 1: (−1, 3, 1, 0, 0, 0).' },
  { ask: 'The basis vector with x<sub>4</sub> = 1 and x<sub>3</sub> = x<sub>6</sub> = 0.', ans: '(-1,-2,0,1,0,0)', hint: 'Same equations, now with x<sub>4</sub> = 1.',
    why: 'x<sub>1</sub> = −1, x<sub>2</sub> = −2, x<sub>5</sub> = 0: (−1, −2, 0, 1, 0, 0).' },
  { ask: 'The basis vector with x<sub>6</sub> = 1 and x<sub>3</sub> = x<sub>4</sub> = 0.', ans: '(-1,3,0,0,-1,1)', hint: 'Same equations, now with x<sub>6</sub> = 1.',
    why: 'x<sub>1</sub> = −1, x<sub>2</sub> = 3, x<sub>5</sub> = −1: (−1, 3, 0, 0, −1, 1). The three vectors together are the basis, so nullity(A) = 3.' }
], 'sub', { bq: 'Q16' }),

multi('es15-17', 't18', 'Let z = 1 − √3 i and w = 2 + 2i. Exact forms like 2sqrt(3) and 5pi/3 are fine.', [
  { ask: 'zw in standard form a + bi', ans: '(2+2sqrt(3),2-2sqrt(3))', labels: ['a', 'b'], hint: 'FOIL, then use i² = −1.',
    why: '(1 − √3 i)(2 + 2i) = 2 + 2i − 2√3 i − 2√3 i² = (2 + 2√3) + (2 − 2√3)i.' },
  { ask: 'z/w in standard form a + bi', ans: '((1-sqrt(3))/4,-(1+sqrt(3))/4)', labels: ['a', 'b'], hint: 'Multiply top and bottom by w̄ = 2 − 2i.',
    why: '(1 − √3 i)(2 − 2i)/8 = (2 − 2i − 2√3 i + 2√3 i²)/8 = ((2 − 2√3) − (2 + 2√3)i)/8 = (1 − √3)/4 − ((1 + √3)/4)i.' },
  { ask: 'z = r(cos θ + i sin θ) with 0 ≤ θ &lt; 2π. Enter r and θ.', ans: '(2,5pi/3)', labels: ['r', 'θ'], hint: 'z is in the fourth quadrant.',
    why: 'r = √(1 + 3) = 2. cos θ = 1/2 and sin θ = −√3/2, so θ = 5π/3.' },
  { ask: 'w = re<sup>iθ</sup> with 0 ≤ θ &lt; 2π. Enter r and θ.', ans: '(2sqrt(2),pi/4)', labels: ['r', 'θ'], hint: 'w is in the first quadrant, on the line y = x.',
    why: 'r = √(4 + 4) = 2√2 and θ = π/4, so w = 2√2 e<sup>iπ/4</sup>.' },
  { ask: 'w⁴ in standard form a + bi', ans: '(-64,0)', labels: ['a', 'b'], hint: 'Use the exponential form: raise r to the 4th, multiply θ by 4.',
    why: '(2√2)⁴ e<sup>iπ</sup> = 64 · (−1) = −64.' }
], 'cplx', { bq: 'Q17' }),

proof('es15-18a', 't12', 'Let ~v~ be a known vector in ℝ³ and U = {~x~ ∈ ℝ³ | ~x~ · ~v~ = 0}. Show that U is a subspace of ℝ³. Build the proof in order. Some tiles are wrong.',
  ['~0~ · ~v~ = 0, so ~0~ ∈ U',
   'Let ~x~, ~y~ ∈ U, so ~x~ · ~v~ = 0 and ~y~ · ~v~ = 0',
   '(~x~ + ~y~) · ~v~ = ~x~ · ~v~ + ~y~ · ~v~ = 0 + 0 = 0, so ~x~ + ~y~ ∈ U',
   'For c ∈ ℝ, (c~x~) · ~v~ = c(~x~ · ~v~) = c · 0 = 0, so c~x~ ∈ U',
   'U is a subset of ℝ³ that contains ~0~ and is closed under addition and scalar multiplication, so U is a subspace of ℝ³'],
  ['(~x~ + ~y~) · ~v~ = (~x~ · ~v~)(~y~ · ~v~) = 0, so ~x~ + ~y~ ∈ U', 'Since ~v~ ≠ ~0~, ~0~ is not in U'],
  'Subspace Test: ~0~ is in U, then closure under addition and scalar multiplication, each from the dot product rules.', { bq: 'Q18(a)' }),

multi('es15-18b', 't13', 'Let U = {~x~ ∈ ℝ³ | ~x~ · ~v~ = 0} with ~v~ = {{3,1,-2}}.', [
  { ask: 'dim(U)', ans: '2', hint: 'U is the solution set of one equation, 3x<sub>1</sub> + x<sub>2</sub> − 2x<sub>3</sub> = 0, in three unknowns.',
    why: 'One equation, one pivot, two free variables: dim U = 2. U is the plane through ~0~ with normal ~v~.' },
  { ask: 'Solve for x<sub>2</sub>, so x<sub>1</sub> and x<sub>3</sub> are free. The basis vector with x<sub>1</sub> = 1, x<sub>3</sub> = 0:', ans: '(1,-3,0)',
    hint: 'x<sub>2</sub> = −3x<sub>1</sub> + 2x<sub>3</sub>.', why: 'x<sub>2</sub> = −3(1) + 2(0) = −3: (1, −3, 0).' },
  { ask: 'The basis vector with x<sub>1</sub> = 0, x<sub>3</sub> = 1:', ans: '(0,2,1)', hint: 'Same equation, x<sub>2</sub> = −3x<sub>1</sub> + 2x<sub>3</sub>.',
    why: 'x<sub>2</sub> = 2: (0, 2, 1). So {{1,-3,0}}, {{0,2,1}} is a basis for U. Check: both dot ~v~ to 0.' }
], 'sub', { bq: 'Q18(b)' }),

mc('es15-19a', 't11', 'Let ~v~<sub>1</sub> = {{1,2,3}}, ~v~<sub>2</sub> = {{4,5,6}}, ~v~<sub>3</sub> = {{7,8,9}} and S = {~v~<sub>1</sub>, ~v~<sub>2</sub>, ~v~<sub>3</sub>}. Is S linearly independent?',
  ['No, because ~v~<sub>3</sub> = 2~v~<sub>2</sub> − ~v~<sub>1</sub>', 'Yes, because no vector is a multiple of another', 'Yes, because three vectors in ℝ³ are always independent', 'No, because ~v~<sub>3</sub> = ~v~<sub>1</sub> + ~v~<sub>2</sub>'], 0,
  'Row reducing [~v~<sub>1</sub> ~v~<sub>2</sub> ~v~<sub>3</sub>] gives only two pivots, and the free column shows ~v~<sub>3</sub> = −~v~<sub>1</sub> + 2~v~<sub>2</sub>: 2(4, 5, 6) − (1, 2, 3) = (7, 8, 9). No vector being a multiple of another is not enough for three or more vectors.', { bq: 'Q19(a)' }),

multi('es15-19b', 't13', 'Let S = {{{1,2,3}}, {{4,5,6}}, {{7,8,9}}}, where {{7,8,9}} = 2{{4,5,6}} − {{1,2,3}}.', [
  { ask: 'Which vectors of S form a basis for Span S? Enter their positions in S, in order.', ans: '(1,2)',
    hint: 'Remove the dependent vector, then check that what is left is independent.',
    why: 'Removing ~v~<sub>3</sub> leaves the span unchanged, and ~v~<sub>1</sub>, ~v~<sub>2</sub> are not multiples of each other, so {~v~<sub>1</sub>, ~v~<sub>2</sub>} is a basis.' },
  { ask: 'dim(Span S)', ans: '2', hint: 'Count the vectors in the basis.', why: 'The basis has two vectors, so the span is a plane through the origin: dimension 2.' }
], 'sub', { bq: 'Q19(b, c)' }),

multi('es15-20', 't15', 'S : ℝ² → ℝ² reflects through the x<sub>1</sub>-axis, S(v<sub>1</sub>, v<sub>2</sub>) = (v<sub>1</sub>, −v<sub>2</sub>). R : ℝ² → ℝ² rotates by π/2 counterclockwise, R(u<sub>1</sub>, u<sub>2</sub>) = (−u<sub>2</sub>, u<sub>1</sub>). T = R ∘ S, so T(~x~) = R(S(~x~)).', [
  { ask: 'Find the standard matrix [T].', ans: '0,1;1,0', hint: '[T] = [R][S]. Do S first, so its matrix goes on the right.',
    why: '[S] = [[1,0;0,-1]] and [R] = [[0,-1;1,0]]. [R][S] = [[0,1;1,0]]. Check: T(~e~<sub>1</sub>) = R(~e~<sub>1</sub>) = ~e~<sub>2</sub>.' },
  { ask: 'Compute T(2, 3).', ans: '(3,2)', hint: 'Multiply [T] by {{2,3}}.', why: '[[0,1;1,0]]{{2,3}} = {{3,2}}. T swaps the coordinates: it is the reflection in the line x<sub>2</sub> = x<sub>1</sub>.' },
  { ask: 'det [T]? (T is invertible exactly when this is nonzero.)', ans: '-1', hint: 'ad − bc.',
    why: 'det [T] = 0·0 − 1·1 = −1 ≠ 0, so T is invertible. Or: R and S are each invertible (undo a rotation, reflect again), so R ∘ S is too.' }
], 'lt', { bq: 'Q20' }),

multi('es15-21ab', 't19', 'Eigenvalues and eigenspaces.', [
  { ask: 'Find the eigenvalues of A = [[1,1,1;0,1,1;0,1,1]], smallest first.', ans: '(0,1,2)',
    hint: 'Expand det(A − λI) down column 1.',
    why: 'det(A − λI) = (1 − λ)[(1 − λ)² − 1] = (1 − λ)(λ² − 2λ) = −λ(λ − 1)(λ − 2). The eigenvalues are 0, 1 and 2.' },
  { ask: 'B = [[1,6,3;0,-2,0;3,6,1]] has eigenvalue λ = −2. Its eigenspace has a basis vector with x<sub>2</sub> = 1, x<sub>3</sub> = 0. Find it.', ans: '(-2,1,0)',
    hint: 'Row reduce B + 2I. It has rank 1.',
    why: 'B + 2I = [[3,6,3;0,0,0;3,6,3]], which reduces to x<sub>1</sub> + 2x<sub>2</sub> + x<sub>3</sub> = 0. With x<sub>2</sub> = 1, x<sub>3</sub> = 0: (−2, 1, 0).' },
  { ask: 'The other basis vector of E<sub>−2</sub>(B), with x<sub>2</sub> = 0, x<sub>3</sub> = 1.', ans: '(-1,0,1)', hint: 'Same equation, x<sub>1</sub> = −2x<sub>2</sub> − x<sub>3</sub>.',
    why: 'x<sub>1</sub> = −1: (−1, 0, 1). So E<sub>−2</sub>(B) = Span{{{-2,1,0}}, {{-1,0,1}}}, two dimensional.' }
], 'eig', { bq: 'Q21(a, b)' }),

multi('es15-21c', 't20', 'C = [[4,2,2;2,4,2;2,2,4]] has two eigenvalues, λ<sub>1</sub> and λ<sub>2</sub>, with E<sub>λ1</sub>(C) = Span{{{1,1,1}}} and E<sub>λ2</sub>(C) = Span{{{-1,0,1}}, {{-1,1,0}}}.', [
  { ask: 'λ<sub>1</sub>', ans: '8', hint: 'Multiply C by the eigenvector.', why: 'C{{1,1,1}} = {{8,8,8}} = 8{{1,1,1}}.' },
  { ask: 'λ<sub>2</sub>', ans: '2', hint: 'Multiply C by {{-1,0,1}}.', why: 'C{{-1,0,1}} = {{-2,0,2}} = 2{{-1,0,1}}.' },
  { ask: 'C is diagonalizable (3 independent eigenvectors). With P = [[1,-1,-1;1,0,1;1,1,0]], find D so that C = PDP⁻¹.', ans: '8,0,0;0,2,0;0,0,2',
    hint: 'The columns of P are the eigenvectors; D lists their eigenvalues in the same order.',
    why: 'Column 1 of P is the λ = 8 eigenvector and columns 2 and 3 are the λ = 2 ones, so D = diag(8, 2, 2). The geometric multiplicities 1 + 2 add to 3, which is why C is diagonalizable.' }
], 'eig', { bq: 'Q21(c)' }),

proof('es15-22a', 't17', 'Let A ∈ M<sub>n×n</sub>(ℝ) with A² = 0. Show that A is not invertible. Build the proof in order. Some tiles are wrong.',
  ['Take determinants of both sides of A² = 0',
   'det(A²) = det(A)det(A) = (det A)²',
   'So (det A)² = det(0) = 0, which means det A = 0',
   'A matrix with determinant 0 is not invertible, so A is not invertible'],
  ['Since A² = 0, A must be the zero matrix', 'det(A²) = 2 det(A), so det A = 0'],
  'Use the product rule for determinants: (det A)² = 0. Note A itself need not be 0, for example [[0,1;0,0]].', { bq: 'Q22(a)' }),

proof('es15-22b', 't10', 'Let A ∈ M<sub>n×n</sub>(ℝ) with A² = 0. Show that (I + A)⁻¹ = I − A. Build the proof in order. Some tiles are wrong.',
  ['Multiply: (I + A)(I − A) = I − A + A − A²',
   '= I − A² = I − 0 = I',
   'Since I + A is square and (I + A)(I − A) = I, the matrix I − A is the inverse of I + A'],
  ['(I + A)(I − A) = I − A², and A² = 0 means A = 0, so I + A = I', '= I + A², so the product is I'],
  'Multiply (I + A) by the claimed inverse and use A² = 0. For square matrices one side is enough.', { bq: 'Q22(b)' })

]);
