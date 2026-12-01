/* MATH 115 extreme questions: one per unit, locked until that unit is 50% mastered. Every answer was checked with sympy. */
XT('math115', [
multi('x-t1', 't1', 'Linear combinations in ℝ³.', [
  { ask: 'Find a, b, c with a{{1,2,-1}} + b{{2,-1,3}} + c{{0,1,1}} = {{5,1,6}}.', ans: '(1,2,1)', labels: ['a', 'b', 'c'], hint: 'Write the three component equations and solve the system.', why: 'a + 2b = 5, 2a − b + c = 1, −a + 3b + c = 6. Subtracting the second from the third gives −3a + 4b = 5; with a = 5 − 2b this gives b = 2, a = 1, c = 1 − 2 + 2 = 1.' },
  { ask: 'For which k is {{1,k,3}} a linear combination of {{1,1,1}} and {{1,2,4}}?', ans: '5/3', hint: 'Use the first and third components to find the two scalars, then the second component gives k.', why: 's + t = 1 and s + 4t = 3 give t = 2/3, s = 1/3. Then k = s + 2t = 1/3 + 4/3 = 5/3.' }
]),
multi('x-t2', 't2', '~u~ and ~v~ are vectors with ‖~u~‖ = 3, ‖~v~‖ = 4 and ‖~u~ + ~v~‖ = 6.', [
  { ask: 'What is ~u~ · ~v~?', ans: '11/2', hint: 'Expand ‖~u~ + ~v~‖² = (~u~ + ~v~) · (~u~ + ~v~).', why: '36 = 9 + 2~u~·~v~ + 16, so ~u~ · ~v~ = 11/2.' },
  { ask: 'What is ‖~u~ − ~v~‖?', ans: 'sqrt(14)', hint: 'Expand ‖~u~ − ~v~‖² the same way.', why: '‖~u~ − ~v~‖² = 9 − 2(11/2) + 16 = 14, so ‖~u~ − ~v~‖ = √14.' },
  { ask: 'What is ‖2~u~ − 3~v~‖?', ans: 'sqrt(114)', hint: '‖2~u~ − 3~v~‖² = 4‖~u~‖² − 12 ~u~·~v~ + 9‖~v~‖².', why: '4(9) − 12(11/2) + 9(16) = 36 − 66 + 144 = 114, so the length is √114.' }
]),
multi('x-t3', 't3', 'L₁: ~x~ = {{1,2,3}} + t{{1,-1,2}} and L₂: ~x~ = {{-1,-2,9}} + s{{2,1,-1}}.', [
  { ask: 'The lines meet at one point. Find it.', ans: '(3,0,7)', hint: 'Set the two vector forms equal and solve for t and s from two components; check the third.', why: '1 + t = −1 + 2s and 2 − t = −2 + s give t = 2, s = 2. Both give (3, 0, 7), and the third components agree: 3 + 4 = 9 − 2 = 7.' },
  { ask: 'Enter the parameters (t, s) at that point.', ans: '(2,2)', labels: ['t', 's'], hint: 'Same system.', why: 't = 2 on L₁ and s = 2 on L₂.' },
  { ask: 'The line through that point perpendicular to both L₁ and L₂ meets the plane x₃ = 0 where?', ans: '(16/3,-35/3,0)', hint: 'Its direction is {{1,-1,2}} × {{2,1,-1}}.', why: 'The cross product is {{-1,5,3}}. (3, 0, 7) + w(−1, 5, 3) has x₃ = 7 + 3w = 0 at w = −7/3, giving (3 + 7/3, −35/3, 0) = (16/3, −35/3, 0).' }
]),
multi('x-t4', 't4', 'A = (1, 0, 2), B = (3, 1, 1), C = (0, 2, 3) and D = (2, 3, 5).', [
  { ask: 'What is the area of triangle ABC?', ans: 'sqrt(35)/2', hint: 'Half the length of AB × AC.', why: 'AB = {{2,1,-1}} and AC = {{-1,2,1}}, so AB × AC = {{3,-1,5}}, with length √35. Area = √35/2.' },
  { ask: 'The plane through A, B and C is 3x₁ − x₂ + 5x₃ = d. What is d?', ans: '13', hint: 'The normal is AB × AC; put A into the equation.', why: '3(1) − 0 + 5(2) = 13. Check B: 9 − 1 + 5 = 13.' },
  { ask: 'What is the volume of the tetrahedron ABCD? (It is one sixth of the box spanned by AB, AC and AD.)', ans: '5/2', hint: 'Volume = |AD · (AB × AC)|/6.', why: 'AD = {{1,3,3}}, and {{1,3,3}} · {{3,-1,5}} = 3 − 3 + 15 = 15. Volume = 15/6 = 5/2.' }
]),
multi('x-t5', 't5', 'Projections and distances.', [
  { ask: 'L₁: ~x~ = {{1,0,0}} + t{{1,1,0}} and L₂: ~x~ = {{0,1,3}} + s{{0,1,1}} are skew. What is the distance between them?', ans: '1/sqrt(3)', hint: 'Project the vector between their base points onto ~n~ = {{1,1,0}} × {{0,1,1}}.', why: '~n~ = {{1,-1,1}}. The vector from (1, 0, 0) to (0, 1, 3) is {{-1,1,3}}, and |{{-1,1,3}} · ~n~|/‖~n~‖ = |−1 − 1 + 3|/√3 = 1/√3.' },
  { ask: 'Compute proj of {{2,3,4}} onto {{1,-1,1}}.', ans: '(1,-1,1)', hint: '(~u~ · ~v~/‖~v~‖²)~v~.', why: '(2 − 3 + 4)/3 = 1, so the projection is {{1,-1,1}}.' },
  { ask: 'What is the distance from (2, 3, 4) to the plane x₁ − x₂ + x₃ = 6?', ans: 'sqrt(3)', hint: 'Distance = |~n~ · P − d|/‖~n~‖.', why: '|2 − 3 + 4 − 6|/√3 = 3/√3 = √3.' }
]),
multi('x-t6', 't6', 'x₁ + x₂ + x₃ = 1, x₁ + 2x₂ + 3x₃ = 2 and x₁ + 3x₂ + kx₃ = m.', [
  { ask: 'For one value of k the system never has a unique solution. What is it?', ans: '5', hint: 'Row reduce: subtract row 1, then twice the new row 2.', why: 'R₂ − R₁: x₂ + 2x₃ = 1. R₃ − R₁ − 2(R₂ − R₁): (k − 5)x₃ = m − 3. There is a unique solution exactly when k ≠ 5.' },
  { ask: 'With that k, which m gives infinitely many solutions?', ans: '3', hint: 'Look at the last row: 0 = m − 3.', why: 'If k = 5 the last row reads 0 = m − 3, so m = 3 gives a free variable (infinitely many solutions) and any other m gives none.' },
  { ask: 'Solve the system for k = 7 and m = 7.', ans: '(2,-3,2)', hint: 'Back substitute from (k − 5)x₃ = m − 3.', why: '2x₃ = 4 gives x₃ = 2. x₂ = 1 − 2(2) = −3, and x₁ = 1 + 3 − 2 = 2.' }
]),
multi('x-t7', 't7', 'Rank and homogeneous systems.', [
  { ask: 'What is the rank of [[1,2,1,3;2,4,3,7;1,2,2,4]]?', ans: '2', hint: 'Subtract multiples of row 1 from rows 2 and 3.', why: 'R₂ − 2R₁ = (0, 0, 1, 1) and R₃ − R₁ = (0, 0, 1, 1), so after one more step there are two non-zero rows.' },
  { ask: 'How many parameters does the solution of A~x~ = ~0~ have, for that matrix A?', ans: '2', hint: 'Number of variables minus the rank.', why: '4 − 2 = 2 free variables.' },
  { ask: '[[1,1,t;1,t,1;t,1,1]]~x~ = ~0~ has non-trivial solutions for exactly two values of t. What is their sum?', ans: '-1', hint: 'Non-trivial solutions exist exactly when the rank is less than 3. Row reduce and look for the values of t that kill a row.', why: 'The determinant factors as −(t − 1)²(t + 2), so the rank drops below 3 exactly at t = 1 and t = −2. Their sum is −1.' }
]),
multi('x-t8', 't8', 'Matrix algebra and A~x~.', [
  { ask: 'A = [[1,2;3,4]] and B = [[0,1;1,0]]. Compute (A + B)² − A² − 2AB − B².', ans: '1,3;-3,-1', hint: '(A + B)² = A² + AB + BA + B², because AB need not equal BA.', why: 'The expression is BA − AB. BA = [[3,4;1,2]] and AB = [[2,1;4,3]], so the answer is [[1,3;-3,-1]].' },
  { ask: 'A is 3 × 3 with A{{1,0,0}} = {{2,1,0}}, A{{0,1,0}} = {{1,1,1}} and A{{1,1,1}} = {{4,3,2}}. What is A{{0,0,1}}?', ans: '(1,1,1)', hint: '{{0,0,1}} = {{1,1,1}} − {{1,0,0}} − {{0,1,0}}, and A(~x~ + ~y~) = A~x~ + A~y~.', why: '{{4,3,2}} − {{2,1,0}} − {{1,1,1}} = {{1,1,1}}.' },
  { ask: 'What is A{{2,-1,3}}?', ans: '(6,4,2)', hint: 'Use the three columns you now know.', why: '2{{2,1,0}} − {{1,1,1}} + 3{{1,1,1}} = {{6,4,2}}.' }
]),
multi('x-t9', 't9', 'Matrix multiplication.', [
  { ask: 'Compute [[2,1;0,2]]⁵.', ans: '32,80;0,32', hint: 'Work out the square and the cube and look for the pattern: [[2,1;0,2]]ⁿ = [[2ⁿ, n·2ⁿ⁻¹;0, 2ⁿ]].', why: 'The pattern holds by induction. For n = 5: 2⁵ = 32 and 5 · 2⁴ = 80.' },
  { ask: 'X = [[3,5;c,d]] commutes with A = [[1,1;0,1]] (AX = XA). Enter (c, d).', ans: '(0,3)', labels: ['c', 'd'], hint: 'Multiply both ways with a general X and match entries.', why: 'AX = [[a + c, b + d;c, d]] and XA = [[a, a + b;c, c + d]]. Matching gives c = 0 and d = a = 3.' }
]),
multi('x-t10', 't10', 'A = [[1,2,3;0,1,4;5,6,0]].', [
  { ask: 'Find A⁻¹.', ans: '-24,18,5;20,-15,-4;-5,4,1', hint: 'Row reduce [A | I].', why: 'Row reducing [A | I] gives A⁻¹ = [[-24,18,5;20,-15,-4;-5,4,1]]. Check: the first row of A times the first column of A⁻¹ is −24 + 40 − 15 = 1.' },
  { ask: 'Solve A~x~ = {{1,2,3}}.', ans: '(27,-22,6)', hint: '~x~ = A⁻¹~b~.', why: 'A⁻¹{{1,2,3}} = {{-24+36+15,20-30-12,-5+8+3}} = {{27,-22,6}}.' },
  { ask: 'What is the (1, 3) entry of (Aᵀ)⁻¹?', ans: '-5', hint: '(Aᵀ)⁻¹ = (A⁻¹)ᵀ.', why: 'The (1, 3) entry of (A⁻¹)ᵀ is the (3, 1) entry of A⁻¹, which is −5.' }
]),
multi('x-t11', 't11', 'Spanning sets and linear independence.', [
  { ask: '{ {{1,2,1}}, {{2,k,3}}, {{1,1,k}} } is linearly dependent for exactly two values of k. What is their sum?', ans: '5', hint: 'Put the vectors in the columns of a matrix and row reduce. The set is dependent when there is a zero row.', why: 'Reducing gives a last pivot proportional to k² − 5k + 5. It is zero at k = (5 ± √5)/2, and the two values add to 5.' },
  { ask: 'Does span{ {{1,2,1}}, {{2,4,3}}, {{1,2,2}} } equal ℝ³? Enter 1 for yes and 0 for no.', ans: '0', hint: 'Row reduce and count pivots.', why: 'Every vector has second entry equal to twice the first, so all of them lie in the plane x₂ = 2x₁. The span is a plane, not ℝ³.' }
]),
multi('x-t12', 't12', 'Subspaces of ℝⁿ.', [
  { ask: 'What is the dimension of S = {~x~ ∈ ℝ⁴ : x₁ + x₂ = x₃ + x₄ and x₁ − x₂ = 2x₄}?', ans: '2', hint: 'S is the solution space of a homogeneous system. Find its rank.', why: 'The coefficient rows (1, 1, −1, −1) and (1, −1, 0, −2) are independent, so S has dimension 4 − 2 = 2.' },
  { ask: 'S = {~x~ ∈ ℝ³ : x₁ + 2x₂ + kx₃ = k² − 1} is a subspace for exactly two values of k. What is their product?', ans: '-1', hint: 'A subspace must contain ~0~.', why: '~0~ is in S only when k² − 1 = 0, that is k = ±1, and then S is a plane through the origin. The product is −1.' },
  { ask: 'What is the dimension of span{ {{1,1,0,0}}, {{0,1,1,0}}, {{1,2,1,0}}, {{0,0,0,1}} }?', ans: '3', hint: 'Look for a vector that is a combination of the others.', why: '{{1,2,1,0}} is the sum of the first two, and the other three are independent. The dimension is 3.' }
]),
multi('x-t13', 't13', 'Bases and coordinates.', [
  { ask: 'B = { {{1,1,0}}, {{0,1,1}}, {{1,0,1}} } is a basis of ℝ³. Find the coordinates of {{2,3,5}} with respect to B.', ans: '(0,3,2)', hint: 'Solve a{{1,1,0}} + b{{0,1,1}} + c{{1,0,1}} = {{2,3,5}}.', why: 'a + c = 2, a + b = 3 and b + c = 5. Adding all three: a + b + c = 5, so a = 0, b = 3, c = 2.' },
  { ask: '{ {{1,2,3}}, {{0,1,k}}, {{1,3,7}} } fails to be a basis of ℝ³ for one value of k. What is it?', ans: '4', hint: 'Row reduce with the vectors as columns.', why: 'The third vector minus the first is {{0,1,4}}, which equals the second vector exactly when k = 4. Then the set is dependent.' }
]),
multi('x-t14', 't14', 'A = [[1,2,0,1;2,4,1,4;3,6,1,5]].', [
  { ask: 'What is the dimension of Null(A)?', ans: '2', hint: 'Rank first: R₂ − 2R₁ and R₃ − 3R₁.', why: 'Both new rows are (0, 0, 1, 2), so rank A = 2 and dim Null(A) = 4 − 2 = 2.' },
  { ask: 'What is the dimension of Null(Aᵀ)?', ans: '1', hint: 'Aᵀ has 3 columns and the same rank.', why: '3 − 2 = 1.' },
  { ask: 'For which k is {{1,3,k}} in Col(A)?', ans: '4', hint: 'Col(A) is spanned by the pivot columns {{1,2,3}} and {{0,1,1}}.', why: '{{1,3,k}} = {{1,2,3}} + {{0,1,1}} = {{1,3,4}}, so k = 4.' }
]),
multi('x-t15', 't15', 'Standard matrices of linear transformations of ℝ².', [
  { ask: 'T rotates by 90° counter-clockwise, then reflects in the line x₂ = x₁. Find [T].', ans: '1,0;0,-1', hint: 'The second map goes on the left: [T] = [reflection][rotation].', why: '[[0,1;1,0]][[0,-1;1,0]] = [[1,0;0,-1]]. The combination is just a reflection in the x₁-axis.' },
  { ask: 'T is linear with T{{1,2}} = {{3,1}} and T{{2,3}} = {{5,4}}. Find [T].', ans: '1,1;5,-2', hint: '[T][[1,2;2,3]] = [[3,5;1,4]], so multiply on the right by the inverse.', why: '[[1,2;2,3]]⁻¹ = [[-3,2;2,-1]], and [[3,5;1,4]][[-3,2;2,-1]] = [[1,1;5,-2]]. Check: [T]{{1,2}} = {{3,1}}.' },
  { ask: 'Find the standard matrix of the projection onto the line x₂ = 2x₁.', ans: '1/5,2/5;2/5,4/5', hint: 'proj onto ~d~ = {{1,2}} has matrix ~d~~d~ᵀ/‖~d~‖².', why: '{{1,2}}{{1,2}}ᵀ/5 = [[1/5,2/5;2/5,4/5]].' }
]),
multi('x-t16', 't16', 'T(~x~) = A~x~ with A = [[1,2,3;2,5,7;1,3,4]].', [
  { ask: 'What is the dimension of Ker(T)?', ans: '1', hint: 'Row reduce A.', why: 'R₂ − 2R₁ = (0, 1, 1) and R₃ − R₁ = (0, 1, 1), so rank A = 2 and dim Ker(T) = 3 − 2 = 1.' },
  { ask: 'Ker(T) is spanned by {{a,b,1}}. Enter (a, b).', ans: '(-1,-1)', labels: ['a', 'b'], hint: 'Solve x₁ + 2x₂ + 3x₃ = 0 and x₂ + x₃ = 0 with x₃ = 1.', why: 'x₂ = −1 and x₁ = −2(−1) − 3 = −1.' },
  { ask: 'For which k is {{1,3,k}} in Range(T)?', ans: '2', hint: 'The range is spanned by {{1,2,1}} and {{0,1,1}}.', why: '{{1,3,k}} = {{1,2,1}} + {{0,1,1}} = {{1,3,2}}, so k = 2.' }
]),
multi('x-t17', 't17', 'Determinants.', [
  { ask: 'A is 3 × 3 with det A = 4. What is det(2A⁻¹)?', ans: '2', hint: 'det(cB) = cⁿ det B and det(A⁻¹) = 1/det A.', why: '2³ · (1/4) = 2.' },
  { ask: 'Compute det [[2,1,0,3;1,0,2,1;0,3,1,2;1,1,1,1]].', ans: '10', hint: 'Make zeros in a column with row operations, then expand.', why: 'Row reducing (or cofactor expansion) gives 10.' },
  { ask: 'Compute det [[1,1,1;1,2,4;1,4,16]].', ans: '6', hint: 'It is a Vandermonde matrix in 1, 2, 4: det = (b − a)(c − a)(c − b).', why: '(2 − 1)(4 − 1)(4 − 2) = 6.' }
]),
multi('x-t18', 't18', 'Complex numbers. Enter a + bi as (a, b).', [
  { ask: 'Write (1 + i)¹⁰ in standard form.', ans: '(0,32)', labels: ['a', 'b'], hint: '1 + i = √2 e<sup>iπ/4</sup>, then use de Moivre.', why: '(√2)¹⁰ e<sup>i10π/4</sup> = 32 e<sup>i5π/2</sup> = 32i.' },
  { ask: 'z³ = −8 has one root in the first quadrant. Find it.', ans: '(1,sqrt(3))', labels: ['a', 'b'], hint: '−8 = 8e<sup>iπ</sup>, so z = 2e<sup>i(π + 2kπ)/3</sup>.', why: 'k = 0 gives 2e<sup>iπ/3</sup> = 1 + √3 i. The others are −2 and 1 − √3 i.' },
  { ask: 'Solve z̄ + 2z = 6 − 3i.', ans: '(2,-3)', labels: ['a', 'b'], hint: 'Let z = a + bi and match real and imaginary parts.', why: '(a − bi) + 2(a + bi) = 3a + bi = 6 − 3i, so a = 2 and b = −3.' }
]),
multi('x-t19', 't19', 'A = [[4,1,1;1,4,1;1,1,4]].', [
  { ask: 'What is the largest eigenvalue of A?', ans: '6', hint: 'Try A{{1,1,1}}.', why: 'A{{1,1,1}} = {{6,6,6}}, so 6 is an eigenvalue. A − 3I has every entry 1 (rank 1), so 3 is an eigenvalue twice. The eigenvalues are 6, 3, 3.' },
  { ask: 'What is det A?', ans: '54', hint: 'The determinant is the product of the eigenvalues.', why: '6 · 3 · 3 = 54.' },
  { ask: 'What is the geometric multiplicity of λ = 3?', ans: '2', hint: 'dim Null(A − 3I).', why: 'A − 3I has rank 1, so its null space has dimension 3 − 1 = 2.' }
]),
multi('x-t20', 't20', 'Diagonalization.', [
  { ask: 'A = [[1,2;2,1]]. Use diagonalization to compute A¹⁰.', ans: '29525,29524;29524,29525', hint: 'The eigenvalues are 3 and −1, with eigenvectors {{1,1}} and {{1,-1}}.', why: 'A¹⁰ = P D¹⁰ P⁻¹ = ½[[3¹⁰ + 1, 3¹⁰ − 1;3¹⁰ − 1, 3¹⁰ + 1]] with 3¹⁰ = 59049.' },
  { ask: '[[3,1;0,k]] is not diagonalizable for exactly one value of k. What is it?', ans: '3', hint: 'Distinct eigenvalues always give a diagonalizable 2 × 2 matrix.', why: 'The eigenvalues are 3 and k. If k ≠ 3 they are distinct, so the matrix is diagonalizable. If k = 3, then A − 3I = [[0,1;0,0]] has rank 1, so there is only one independent eigenvector.' }
])
]);
