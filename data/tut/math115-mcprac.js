/* ================= MATH 115 · Multiple choice practice for the final (Fall 2026, McGrath's set, sections 4.5 to 8.5) ================= */
TUT('math115', null, [

mc('mcp-45', 't13', 'Let U = { {{x₁,x₂,x₃}} ∈ ℝ³ : x<sub>1</sub> + x<sub>2</sub> + x<sub>3</sub> = 0 }. Which of the following is a basis of U?',
  ['{ {{1,-1,0}}, {{0,1,-1}} }', '{ {{1,-1,0}}, {{2,-2,0}} }', '{ {{1,-1,0}}, {{0,1,1}} }', '{ {{1,-1,0}}, {{0,1,-1}}, {{1,0,-1}} }', '{ {{1,-1,0}} }'], 0,
  'U is a plane through the origin in ℝ³, so dim U = 2 and a basis has exactly two independent vectors in U. Both {{1,-1,0}} and {{0,1,-1}} have entries summing to 0, and neither is a multiple of the other. The pair with {{2,-2,0}} is dependent ({{2,-2,0}} = 2{{1,-1,0}}), {{0,1,1}} is not in U (0 + 1 + 1 = 2), three vectors are too many for a 2-dimensional space, and one vector cannot span a plane.'),

mc('mcp-46', 't14', 'Let A ∈ M<sub>4×6</sub>(ℝ) with rank(A) = 3, and let R be the REF of A. Which of the following must be true?',
  ['dim(Null(A)) = 1', 'Col(A) is a subspace of ℝ⁶', 'A~x~ = ~b~ is consistent for every ~b~ ∈ ℝ⁴', 'The columns of R that contain leading entries form a basis for Col(A)', 'A basis of Null(A) contains 3 linearly independent vectors'], 4,
  'Rank–nullity: nullity = 6 − 3 = 3, so a basis of Null(A) has 3 independent vectors, and dim(Null(A)) = 1 is false. Columns of A live in ℝ⁴ (4 rows), so Col(A) ⊆ ℝ⁴, not ℝ⁶. With rank 3 &lt; 4 rows, some ~b~ give a row [0 … 0 | nonzero], so A~x~ = ~b~ is not always consistent. Row operations change the column space: it is the matching columns of <b>A</b>, not of R, that form a basis for Col(A).'),

mc('mcp-51', 't15', 'T : ℝ² → ℝ³ is linear with T({{1,1}}) = {{1,2,0}} and T({{1,-1}}) = {{3,0,2}}. Which of the following is the standard matrix [T]?',
  ['[[1,3;2,0;0,2]]', '[[2,-1;1,1;1,-1]]', '[[2,1,1;-1,1,-1]]', '[[-1,2;1,1;-1,1]]', 'Insufficient info to find [T].'], 1,
  'Write the standard basis vectors from the given inputs: ~e~<sub>1</sub> = ½({{1,1}} + {{1,-1}}) and ~e~<sub>2</sub> = ½({{1,1}} − {{1,-1}}). By linearity T(~e~<sub>1</sub>) = ½({{1,2,0}} + {{3,0,2}}) = {{2,1,1}} and T(~e~<sub>2</sub>) = ½({{1,2,0}} − {{3,0,2}}) = {{-1,1,-1}}. These are the columns: [[2,-1;1,1;1,-1]]. Putting the given outputs side by side is the matrix of T in the other basis, and [T] must be 3 × 2. Two independent inputs are enough information.'),

mc('mcp-52', 't15', '~d~ ∈ ℝ² is nonzero and L is the line through the origin with direction ~d~. P = [proj<sub>~d~</sub>] is the standard matrix of the projection onto L, and R = [refl<sub>L</sub>] is the standard matrix of the reflection through L. Which of the following must be true?',
  ['P is invertible', 'P² = I', 'R² = R', 'R = 2P − I', 'Range(proj<sub>~d~</sub>) = ℝ²'], 3,
  'Reflecting ~x~ through L moves it to the other side by the same amount: refl(~x~) = ~x~ + 2(proj(~x~) − ~x~) = 2 proj(~x~) − ~x~, so R = 2P − I. P is not invertible (everything perpendicular to ~d~ goes to ~0~), P² = P (projecting twice changes nothing), R² = I rather than R (reflect twice and you are back), and the range of the projection is L, not ℝ².'),

mc('mcp-53', 't15', 'T : ℝ³ → ℝ² and S : ℝ² → ℝ⁴ are linear. Which of the following must be true?',
  ['T ∘ S is defined and [T ∘ S] = [T][S]', 'S + T is linear', '[S ∘ T] = [T][S]', '[S ∘ T] = [S][T] ∈ M<sub>3×4</sub>', '[S ∘ T] = [S][T] ∈ M<sub>4×3</sub>'], 4,
  'S ∘ T means T first: ℝ³ → ℝ² → ℝ⁴, so it takes 3 inputs to 4 outputs and its matrix is [S][T] (4 × 2 times 2 × 3) = 4 × 3. T ∘ S is not defined: S outputs vectors in ℝ⁴ but T only accepts ℝ³. S + T is not defined either, since the two maps have different domains and codomains.'),

mc('mcp-54', 't16', 'T, S : ℝⁿ → ℝⁿ are linear and S ∘ T = Id. Which of the following must be true?',
  ['S = T', '[S] = [T]<sup>T</sup>', 'T is invertible, but T⁻¹ need not be S because T ∘ S may not equal Id', 'T is invertible and T⁻¹ = S', 'None of the above'], 3,
  '[S][T] = I with square matrices. For square matrices a one-sided inverse is automatically two-sided ([S][T] = I forces det[T] ≠ 0 and then [T][S] = I too), so T is invertible and T⁻¹ = S. S = T and [S] = [T]<sup>T</sup> fail for most examples, such as T = 2·Id and S = ½·Id.'),

mc('mcp-55', 't16', '𝒫 is the plane x<sub>1</sub> + x<sub>2</sub> + x<sub>3</sub> = 0 in ℝ³ with normal ~n~ = {{1,1,1}}, and T is the projection onto 𝒫: T(~x~) = perp<sub>~n~</sub>(~x~). Which of the following must be true?',
  ['Ker(T) = 𝒫 and Range(T) = Span{~n~}', 'Ker(T) = Span{~n~} and Range(T) = 𝒫', 'Ker(T) = {~0~} and Range(T) = 𝒫', 'Ker(T) = Span{~n~} and Range(T) = ℝ³', '{{1,1,1}} ∈ Range(T)'], 1,
  'perp<sub>~n~</sub>(~x~) = ~x~ − proj<sub>~n~</sub>(~x~) removes the normal part, so it is ~0~ exactly when ~x~ is a multiple of ~n~: Ker(T) = Span{~n~}. Every output lies in 𝒫, and every vector of 𝒫 is its own image, so Range(T) = 𝒫. {{1,1,1}} = ~n~ is not in 𝒫 (1 + 1 + 1 ≠ 0), so it is not in the range. Ker(T) = 𝒫 with Range(T) = Span{~n~} describes proj<sub>~n~</sub>, the opposite map.'),

mc('mcp-61', 't17', 'Let A = [[k,0,1;2,k,0;0,3,1]], where k ∈ ℝ. For which values of k is A invertible?',
  ['k ≠ 0', 'k ≠ ±√6', 'k ≠ −6', 'Every k ∈ ℝ', 'No values of k'], 3,
  'Expand along row 1: det A = k(k·1 − 0·3) − 0 + 1(2·3 − k·0) = k² + 6. That is at least 6 for every real k, never 0, so A is invertible for all k ∈ ℝ. (k ≠ ±√6 comes from a sign slip, k² − 6.)'),

mc('mcp-62', 't17', 'A ∈ M<sub>n×n</sub>(ℝ), and B comes from A by a sequence of elementary row operations. Which of the following is true?',
  ['det(B) = det(A)', 'det(B) = ±det(A)', 'det(A) = 0 iff det(B) = 0', 'If det(A) ≠ 0, then det(B) = 1', 'None of the above'], 2,
  'Each row operation multiplies the determinant by a nonzero number: a swap by −1, scaling a row by c ≠ 0 by c, and adding a multiple of one row to another by 1. So det(B) = (nonzero) × det(A): one is 0 exactly when the other is. Scaling breaks det(B) = ±det(A), and nothing forces det(B) = 1.'),

mc('mcp-63', 't17', 'A ∈ M<sub>3×3</sub>(ℝ) satisfies A<sup>T</sup> = −A. Which of the following is true?',
  ['det(A) = 0', 'det(A) = 1', 'det(A) can equal any real number', 'A = 0', 'None of the above'], 0,
  'det(A) = det(A<sup>T</sup>) = det(−A) = (−1)³det(A) = −det(A), so 2 det(A) = 0 and det(A) = 0. A need not be 0: [[0,1,0;-1,0,0;0,0,0]] is skew-symmetric and nonzero. (For even n the argument gives nothing, which is why the size 3 matters.)'),

mc('mcp-71', 't18', 'z ∈ ℂ is nonzero and z² is real. Which of the following is true?',
  ['z ∈ ℝ', 'Re(z) = 0', 'Either Re(z) = 0 or Im(z) = 0', 'z² &gt; 0', 'z ∈ {−1, 1, −i, i}'], 2,
  'With z = a + bi, z² = (a² − b²) + 2abi. That is real exactly when ab = 0, so a = 0 or b = 0. z = i shows z need not be real and that z² can be negative (−1); z = 1 shows Re(z) need not be 0; and z = 2 is not in {±1, ±i}.'),

mc('mcp-72', 't18', 'z ∈ ℂ satisfies |z| = 1. Which of the following is true?',
  ['z ∈ {1, −1, i, −i}', 'z̄ = 1/z', 'z + z̄ = 0', 'z² = 1', 'Re(z) = Im(z)'], 1,
  'z z̄ = |z|² = 1, so z̄ = 1/z. The unit circle has infinitely many points, such as z = (1 + i)/√2, which rules out the finite list and z² = 1. z + z̄ = 2Re(z) is 2 for z = 1, and Re(z) = Im(z) fails for z = 1.'),

mc('mcp-73', 't18', 'z = 2e<sup>iπ/3</sup> and w = 3e<sup>iπ/6</sup>. What does zw equal?',
  ['6i', '5e<sup>iπ/2</sup>', '6e<sup>iπ/18</sup>', '6e<sup>iπ/6</sup>', '(2/3)e<sup>iπ/6</sup>'], 0,
  'Multiply the moduli and add the arguments: zw = 6e<sup>i(π/3 + π/6)</sup> = 6e<sup>iπ/2</sup> = 6(cos(π/2) + i sin(π/2)) = 6i. Adding the moduli gives 5, multiplying the angles gives π/18, and dividing gives (2/3)e<sup>iπ/6</sup>.'),

mc('mcp-74', 't18', 'p(x) is a real polynomial of degree 5. Which of the following must be true?',
  ['p(x) has at least one real root', 'p(x) has five distinct roots', 'p(x) has exactly one real root', 'p(x) has at least two non-real roots', 'If i is a root of p(x), then p(x) has three real roots'], 0,
  'Non-real roots of a real polynomial come in conjugate pairs, so they take up an even number of the 5 roots (counting multiplicity), leaving at least one real root. x⁵ has a repeated root (not distinct), x(x − 1)(x − 2)(x − 3)(x − 4) has five real roots and no non-real ones, and (x² + 1)²(x − 1) has i as a root but only one real root.'),

mc('mcp-75', 't18', 'w ∈ ℂ is nonzero and z<sub>0</sub> is one solution of z⁶ = w. Which of the following is true?',
  ['−z<sub>0</sub> is not a solution of z⁶ = w', 'Every solution of z⁶ = w has modulus |w|', 'z̄<sub>0</sub> is a solution of z⁶ = w', 'The solutions of z⁶ = w lie on a circle centred at 0, with consecutive solutions separated by angle π/3', 'Exactly one solution of z⁶ = w is real'], 3,
  'The six solutions are |w|<sup>1/6</sup>e<sup>i(θ + 2πk)/6</sup>, k = 0, …, 5: all on the circle of radius |w|<sup>1/6</sup> (not |w|), spaced 2π/6 = π/3 apart. (−z<sub>0</sub>)⁶ = z<sub>0</sub>⁶ = w, so −z<sub>0</sub> is a solution. z̄<sub>0</sub>⁶ = w̄, which equals w only when w is real. Real solutions come in ± pairs or not at all, so "exactly one" never happens.'),

mc('mcp-81', 't19', 'A ∈ M<sub>n×n</sub>(ℝ) and A~x~ = 3~x~ for some nonzero ~x~ ∈ ℝⁿ. Which of the following must be true?',
  ['~x~ is an eigenvector of A with eigenvalue 3', '−~x~ is an eigenvector of A with eigenvalue −3', 'A = 3I', 'Every nonzero vector in ℝⁿ is an eigenvector of A', '0 is an eigenvalue of A'], 0,
  'That is the definition: a nonzero ~x~ with A~x~ = λ~x~ is an eigenvector for λ, here λ = 3. A(−~x~) = −3~x~ = 3(−~x~), so −~x~ is also an eigenvector, but for 3, not −3. One eigenvector says nothing about the rest of A: [[3,0;0,5]] has ~e~<sub>1</sub> for 3 but is not 3I and is invertible.'),

mc('mcp-82', 't19', 'A ∈ M<sub>n×n</sub>(ℝ). Which of the following is true?',
  ['λ = 0 is an eigenvalue of A iff A is not invertible', 'The eigenvalues of A are the entries on its main diagonal', 'A has at least one real eigenvalue', 'A and its RREF have the same eigenvalues', 'If ~x~ and ~y~ are eigenvectors of A, so is ~x~ + ~y~'], 0,
  '0 is an eigenvalue iff A~x~ = ~0~ has a nonzero solution iff det A = 0 iff A is not invertible. The diagonal shortcut only works for triangular matrices. A rotation by 90°, [[0,-1;1,0]], has eigenvalues ±i and no real ones. Row reduction changes eigenvalues ([[1,1;0,2]] has RREF I). Eigenvectors for different eigenvalues usually do not add to an eigenvector.'),

mc('mcp-83', 't19', 'Let A = [[3,1,0;0,3,0;0,0,2]]. For λ = 3, which of the following is true?',
  ['a<sub>λ</sub> = 2 and g<sub>λ</sub> = 2', 'a<sub>λ</sub> = 2 and g<sub>λ</sub> = 1', 'a<sub>λ</sub> = 1 and g<sub>λ</sub> = 2', 'a<sub>λ</sub> = 1 and g<sub>λ</sub> = 1', 'E<sub>λ</sub>(A) = Span{~e~<sub>1</sub>, ~e~<sub>2</sub>}'], 1,
  'A is upper triangular, so C<sub>A</sub>(λ) = (3 − λ)²(2 − λ) and a<sub>3</sub> = 2. A − 3I = [[0,1,0;0,0,0;0,0,-1]] has rank 2, so g<sub>3</sub> = 3 − 2 = 1 and E<sub>3</sub>(A) = Span{~e~<sub>1</sub>} only (~e~<sub>2</sub> is sent to ~e~<sub>1</sub> + 3~e~<sub>2</sub>). g can never exceed a, which rules out a = 1, g = 2.'),

mc('mcp-84', 't20', 'A ∈ M<sub>3×3</sub>(ℝ). Which of the following is true?',
  ['If A has 3 distinct real eigenvalues, then A is diagonalizable', 'If A is diagonalizable, then A has 3 distinct eigenvalues', 'If A is invertible, then A is diagonalizable', 'If A is diagonalizable, then A is invertible', 'If P⁻¹AP = D for some invertible P and diagonal D, then A = D'], 0,
  'Each distinct eigenvalue gives at least one eigenvector, and eigenvectors for distinct eigenvalues are independent, so 3 distinct eigenvalues give 3 independent eigenvectors: diagonalizable. I is diagonalizable with only one eigenvalue. [[1,1,0;0,1,0;0,0,1]] is invertible but not diagonalizable. The zero matrix is diagonal (so diagonalizable) but not invertible. P⁻¹AP = D says A = PDP⁻¹, which is not D unless P commutes with D.'),

mc('mcp-85', 't20', 'A = PDP⁻¹ with P = [[1,1;1,2]] and D = [[2,0;0,-1]]. Which of the following is A³?',
  ['[[17,-9;18,-10]]', '[[17,18;-9,-10]]', '[[8,-1;8,-2]]', '[[125,-27;216,-64]]', '[[8,0;0,-1]]'], 0,
  'A³ = PD³P⁻¹, with D³ = [[8,0;0,-1]] and P⁻¹ = (1/1)[[2,-1;-1,1]]. PD³ = [[8,-1;8,-2]], and [[8,-1;8,-2]][[2,-1;-1,1]] = [[17,-9;18,-10]]. Stopping at PD³ gives [[8,-1;8,-2]], D³ alone is not A³, and cubing the entries of A does not cube the matrix.')

]);
