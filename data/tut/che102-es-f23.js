/* ================= CHE 102 · Fall 2023 final, Version A (EngSoc Exam Bank, with the answer key) =================
   Every question from the F23 final: Part A (conceptual), Part B (numerical) and Part C (written).
   The EngSoc button on the course page cycles through them in exam order. They switch off
   with the rest of data/tut/ when the CHE 102 final ends. */
BANK('che102', 'F23 final', [

/* ---------- Part A: conceptual, 2 points each ---------- */
mc('esc-1', 'h12', 'For a given reaction, the rate constant depends on the temperature but is independent of the concentrations of the reactants and the order of the reaction.',
  ['True', 'False'], 0,
  'k changes with T (Arrhenius) but not with how much reactant you have: the concentrations go in the rate law separately. (The units of k depend on the order, but its value for a given reaction does not change with concentration.)', { k: 'c', bq: 'Q1' }),

mc('esc-2', 'h12', 'For the reaction 2 NO(g) + O<sub>2</sub>(g) → 2 NO<sub>2</sub>(g), the overall order of the reaction must be three.',
  ['True', 'False'], 1,
  'Orders come from experiment, not from the coefficients of the overall equation. They only match the coefficients for an elementary step, and nothing says this is one.', { k: 'c', bq: 'Q2' }),

mc('esc-3', 'h11', 'Molecules must possess a certain minimum energy and must exchange electrons for a collision to result in a reaction.',
  ['True', 'False'], 1,
  'Collision theory needs enough energy (at least E<sub>a</sub>) and the right orientation. Exchanging electrons is not a requirement, so the statement is false.', { k: 'c', bq: 'Q3' }),

mc('esc-4', 'h11', 'For an endothermic elementary reaction, the activation energy of the forward reaction must always be smaller in magnitude than that of the reverse reaction.',
  ['True', 'False'], 1,
  'E<sub>a,forward</sub> − E<sub>a,reverse</sub> = ΔH. Endothermic means ΔH > 0, so the forward barrier is the larger one.', { k: 'c', bq: 'Q4' }),

mc('esc-5', 'h12', 'The half-life of a first-order reaction is 6.0 days. What percentage of the initial substance remains after 12 days?',
  ['0%', '10%', '25%', '50%', '75%'], 2,
  '12 days is two half-lives, so (1/2)² = 1/4 = 25% remains. (The posted answer key says B, which looks like a slip: everything else in the key checks out.)', { k: 'c', fixed: true, bq: 'Q5' }),

mc('esc-6', 'h16', 'At 80 °C the vapour pressures of pure benzene and pure toluene are 744 mmHg and 290 mmHg. Which has the lowest normal boiling point?',
  ['An ideal benzene–toluene solution with x<sub>benzene</sub> = x<sub>toluene</sub> = 0.5', 'An ideal benzene–toluene solution with x<sub>benzene</sub> = 0.9', 'Pure toluene', 'Pure benzene', 'Not enough information provided'], 3,
  'Higher vapour pressure means it reaches 1 atm at a lower temperature. By Raoult\'s law any solution\'s vapour pressure is between the two pure ones, so pure benzene has the highest vapour pressure and the lowest boiling point.', { k: 'c', fixed: true, bq: 'Q6' }),

mc('esc-7', 'h14', 'A volatile liquid is in equilibrium with its vapour in a closed container at 100 mmHg. The volume is halved at constant temperature. What is the pressure once the system is back at equilibrium?',
  ['Not enough information provided', '50 mmHg', '100 mmHg', '200 mmHg', '400 mmHg'], 2,
  'With liquid still present, the pressure is the vapour pressure, which depends only on temperature. Some vapour condenses and the pressure returns to 100 mmHg.', { k: 'c', fixed: true, bq: 'Q7' }),

mc('esc-8', 'h15', 'Using the phase diagram for sulfur: the normal boiling point of sulfur is 119 °C.' + timg('es-che-sulfur', 'Phase diagram of sulfur: rhombic, monoclinic, liquid and gas regions. Triple points 1 at 95.4 °C and 10⁻⁴ atm, 2 at 119 °C and 5×10⁻⁴ atm, 3 at 151 °C and 1288 atm. The 1 atm line crosses rhombic–monoclinic at 114 °C, monoclinic–liquid at 119 °C and liquid–gas at 445 °C.', 'md'),
  ['True', 'False'], 1,
  'The normal boiling point is where the liquid–gas line crosses 1 atm: 445 °C. At 1 atm, 119 °C is where monoclinic sulfur melts.', { k: 'c', bq: 'Q8' }),

mc('esc-9', 'h15', 'Using the same phase diagram: sulfur has three triple points at which three phases are in equilibrium.' + timg('es-che-sulfur', 'Phase diagram of sulfur with triple points labelled 1, 2 and 3.', 'md'),
  ['True', 'False'], 0,
  'Points 1 (rhombic, monoclinic, gas), 2 (monoclinic, liquid, gas) and 3 (rhombic, monoclinic, liquid) are all triple points.', { k: 'c', bq: 'Q9' }),

mc('esc-10', 'h17', '1 molal solutions of CaCl<sub>2</sub> and NaCl are prepared, and both dissociate completely. The normal boiling point of the NaCl solution is ___ that of the CaCl<sub>2</sub> solution.',
  ['greater than', 'less than', 'the same as'], 1,
  'ΔT<sub>b</sub> = iK<sub>b</sub>m. NaCl gives i = 2 and CaCl<sub>2</sub> gives i = 3, so the NaCl solution\'s boiling point rises less.', { k: 'c', fixed: true, bq: 'Q10' }),

mc('esc-11', 'h19', 'H<sub>2</sub>(g) + I<sub>2</sub>(s) ⇌ 2 HI(g), with K<sub>p</sub> = 0.254 and ΔH = 53 kJ at 298.15 K. At equilibrium P<sub>H2</sub> = 1.5 bar. What is P<sub>HI</sub>?',
  ['0.62 bar', '3.0 bar', '0.38 bar', '0.76 bar', '0.57 bar'], 0,
  'The solid stays out of K: K<sub>p</sub> = P<sub>HI</sub>²/P<sub>H2</sub>, so P<sub>HI</sub> = √(0.254 × 1.5) = √0.381 = 0.62 bar.', { k: 'c', bq: 'Q11' }),

mc('esc-12', 'h20', 'H<sub>2</sub>(g) + I<sub>2</sub>(s) ⇌ 2 HI(g), ΔH = 53 kJ, starting at equilibrium. When the volume of the container is doubled, the amount of solid iodine:',
  ['increases', 'decreases', 'remains the same'], 1,
  'Lower pressure favours the side with more moles of gas: 2 HI against 1 H<sub>2</sub>. The reaction shifts right and uses up iodine.', { k: 'c', fixed: true, bq: 'Q12' }),

mc('esc-13', 'h20', 'H<sub>2</sub>(g) + I<sub>2</sub>(s) ⇌ 2 HI(g), ΔH = 53 kJ, starting at equilibrium. When the temperature is increased, the amount of HI:',
  ['increases', 'decreases', 'remains the same'], 0,
  'The forward reaction is endothermic, so heating raises K and shifts it right: more HI.', { k: 'c', fixed: true, bq: 'Q13' }),

mc('esc-14', 'h20', 'H<sub>2</sub>(g) + I<sub>2</sub>(s) ⇌ 2 HI(g), starting at equilibrium. If more solid iodine is added, the amount of HI:',
  ['increases', 'decreases', 'remains the same'], 2,
  'A pure solid has activity 1 and is not in Q or K, so adding more changes nothing.', { k: 'c', fixed: true, bq: 'Q14' }),

mc('esc-15', 'h20', 'H<sub>2</sub>(g) + I<sub>2</sub>(s) ⇌ 2 HI(g), starting at equilibrium. If hydrogen is added, the amount of HI:',
  ['increases', 'decreases', 'remains the same'], 0,
  'Adding a reactant makes Q &lt; K, so the reaction shifts right and makes more HI.', { k: 'c', fixed: true, bq: 'Q15' }),

mc('esc-16', 'h21', 'E°: Zn²⁺/Zn −0.763 V, Pb²⁺/Pb −0.125 V. The reaction Zn²⁺(aq) + Pb(s) → Zn(s) + Pb²⁺(aq) proceeds spontaneously as written under standard conditions.',
  ['True', 'False'], 1,
  'Here Zn²⁺ is reduced (cathode) and Pb oxidized (anode): E°<sub>cell</sub> = −0.763 − (−0.125) = −0.638 V &lt; 0. Not spontaneous; the reverse is.', { k: 'c', bq: 'Q16' }),

mc('esc-17', 'h21', 'E°: Br<sub>2</sub>/Br⁻ +1.065, Ag⁺/Ag +0.800, Pb²⁺/Pb −0.125, Al³⁺/Al −1.676 V. Which is the best oxidizing agent?',
  ['Br<sub>2</sub>(l)', 'Pb²⁺(aq)', 'Al³⁺(aq)', 'Ag⁺(aq)'], 0,
  'The best oxidizing agent is the one most eager to be reduced: the highest reduction potential, Br<sub>2</sub> at +1.065 V.', { k: 'c', bq: 'Q17' }),

mc('esc-18', 'h21', 'E°: Cl<sub>2</sub>/Cl⁻ +1.358 V, Zn²⁺/Zn −0.763 V. When the two half-cells are connected under standard conditions, the Zn²⁺|Zn half-cell is the cathode.',
  ['True', 'False'], 1,
  'The half-cell with the higher E° is reduced and is the cathode: chlorine. Zinc is oxidized at the anode.', { k: 'c', bq: 'Q18' }),

mc('esc-19', 'h21', 'E°: Pb²⁺/Pb −0.125 V, Al³⁺/Al −1.676 V. Find E°<sub>cell</sub> for 3 Pb²⁺(aq) + 2 Al(s) → 3 Pb(s) + 2 Al³⁺(aq).',
  ['3.727 V', '2.977 V', '1.801 V', '1.551 V'], 3,
  'E°<sub>cell</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub> = −0.125 − (−1.676) = 1.551 V. Do not multiply by the coefficients: E° is intensive.', { k: 'c', bq: 'Q19' }),

mc('esc-20', 'h21', 'In a galvanic cell, electrons flow through the external circuit from the anode to the cathode.',
  ['True', 'False'], 0,
  'Oxidation at the anode releases electrons, which travel through the wire to the cathode where reduction uses them.', { k: 'c', bq: 'Q20' }),

/* ---------- Part B: numerical, 5 points each ---------- */
mc('esc-21', 'h12', '3A + 2B → C. Initial rates: [A] 0.70 M, [B] 0.50 M, 0.1 M/s; [A] 0.70 M, [B] 2.0 M, 0.1 M/s; [A] 1.4 M, [B] 2.0 M, 0.4 M/s. What is the rate constant?',
  ['1.2 M⁻⁵ s⁻¹', '0.41 M⁻² s⁻¹', '0.14 M s⁻¹', '0.20 M s⁻¹', '0.20 M⁻¹ s⁻¹'], 4,
  'Experiments 1 and 2: quadrupling [B] leaves the rate alone, so zero order in B. Experiments 2 and 3: doubling [A] quadruples the rate, so second order in A. Rate = k[A]², k = 0.1/(0.70)² = 0.20 M⁻¹ s⁻¹.', { k: 'n', bq: 'Q21' }),

mc('esc-22', 'h12', '2 C<sub>4</sub>H<sub>6</sub>(g) → C<sub>8</sub>H<sub>12</sub>(g). A plot of 1/[C<sub>4</sub>H<sub>6</sub>] against time is a line with slope 5.76 × 10⁻² L/(mol·min). Starting at 0.20 M, how long until 20% of the butadiene has reacted?',
  ['3.9 min', '28 min', '22 min', '347 min', '2.8 min'], 2,
  'A straight 1/[A] plot means second order, with 1/[A] = slope·t + 1/[A]<sub>0</sub>. After 20% reacts, [A] = 0.16 M: t = (1/0.16 − 1/0.20)/0.0576 = 1.25/0.0576 = 22 min.', { k: 'n', bq: 'Q22' }),

mc('esc-23', 'h14', 'An unknown solvent boils at 80.1 °C (normal boiling point) and has a vapour pressure of 0.0521 atm at 25.0 °C. ΔH<sub>vap</sub>: acetone 46.95, benzene 30.72, ethanol 38.56, methanol 37.34, isopropanol 39.85 kJ/mol. Which is it?',
  ['acetone', 'benzene', 'ethanol', 'methanol', 'isopropanol'], 0,
  'Clausius–Clapeyron between 298.15 K (0.0521 atm) and 353.25 K (1 atm): ΔH<sub>vap</sub> = R ln(1/0.0521) / (1/298.15 − 1/353.25) = 8.314 × 2.954 / 5.23 × 10⁻⁴ = 46.95 kJ/mol. That matches acetone in the table.', { k: 'n', fixed: true, bq: 'Q23' }),

mc('esc-24', 'h16', 'The Ontario limit for CO in exhaust is about 1,000. ppm by volume at 1.00 atm and 25 °C. CO dissolves in water with a solubility of 4.75 × 10⁻³ M at 5.00 atm. What is the maximum CO concentration in the water at equilibrium?',
  ['1.00 × 10⁻³ M', '9.50 × 10⁻⁴ M', '9.50 × 10⁻⁷ M', '9.50 × 10⁻⁵ M', '4.80 × 10⁻⁴ M'], 2,
  'k<sub>H</sub> = 4.75 × 10⁻³ / 5.00 = 9.50 × 10⁻⁴ M/atm. P<sub>CO</sub> = 1000 × 10⁻⁶ × 1.00 atm = 1.00 × 10⁻³ atm. C = k<sub>H</sub>P = 9.50 × 10⁻⁷ M.', { k: 'n', bq: 'Q24' }),

mc('esc-25', 'h16', 'Chloroform and acetone form a nearly ideal solution. At equilibrium the liquid is 70. mol% chloroform and the vapour is 60. mol% chloroform. Pure chloroform\'s vapour pressure is 160 mmHg. What is pure acetone\'s?',
  ['103 mmHg', '249 mmHg', '560. mmHg', '45.7 mmHg', '64.0 mmHg'], 1,
  'Raoult and Dalton for chloroform: y·P = x·P* gives P = 0.70 × 160 / 0.60 = 187 mmHg total. For acetone: 0.40 × 187 = 0.30 × P*<sub>acetone</sub>, so P*<sub>acetone</sub> = 249 mmHg.', { k: 'n', bq: 'Q25' }),

mc('esc-26', 'h17', 'Zn(NO<sub>3</sub>)<sub>2</sub> (189.36 g/mol) is added to 250. mL of water at 25 °C (density 0.997 g/mL). It dissociates 65.0%, and the boiling point rises by 0.103 °C. K<sub>b</sub> = 0.512 °C/m. What mass was added?',
  ['4.13 g', '9.49 g', '5.76 g', '0.0218 g', '14.6 g'], 0,
  'Each formula unit that dissociates gives 3 ions, so i = 1 + 2(0.650) = 2.30. m = 0.103 / (2.30 × 0.512) = 0.0875 mol/kg. The water is 0.249 kg, so 0.0218 mol × 189.36 g/mol = 4.13 g.', { k: 'n', bq: 'Q26' }),

mc('esc-27', 'h19', 'PCl<sub>5</sub>(g) ⇌ PCl<sub>3</sub>(g) + Cl<sub>2</sub>(g), K<sub>c</sub> = 0.05. A rigid vessel starts with 0.30 M PCl<sub>5</sub>. What is [PCl<sub>3</sub>] at equilibrium?',
  ['0.30 M', '0.22 M', '0.15 M', '0.10 M', '0.014 M'], 3,
  'ICE: x²/(0.30 − x) = 0.05, so x² + 0.05x − 0.015 = 0 and x = (−0.05 + √(0.0025 + 0.06))/2 = 0.10 M. (The 5% approximation fails here: K is not small next to 0.30.)', { k: 'n', bq: 'Q27' }),

mc('esc-28', 'h22', 'Aluminum is made by electrolysis of molten Al<sub>2</sub>O<sub>3</sub>. A plant makes 1000 tonne of aluminum every 24 hours. What total current does it need?',
  ['4.14 × 10⁷ A', '8.32 × 10⁷ A', '1.24 × 10⁸ A', '1.45 × 10¹¹ A', '4.47 × 10¹¹ A'], 2,
  'Al³⁺ + 3e⁻ → Al. 1.000 × 10⁹ g / 26.98 g/mol = 3.71 × 10⁷ mol Al, needing 1.11 × 10⁸ mol e⁻. Q = 1.11 × 10⁸ × 96485 = 1.07 × 10¹³ C over 86 400 s: I = 1.24 × 10⁸ A.', { k: 'n', fixed: true, bq: 'Q28' }),

/* ---------- Part C: written, 10 points each ---------- */
multi('esc-29', 'h18', 'At 298 K: N<sub>2</sub> + ½O<sub>2</sub> ⇌ N<sub>2</sub>O, K<sub>c1</sub> = 2.7 × 10⁻¹⁸; N<sub>2</sub>O<sub>4</sub> ⇌ 2 NO<sub>2</sub>, K<sub>c2</sub> = 4.6 × 10⁻³; ½N<sub>2</sub> + O<sub>2</sub> ⇌ NO<sub>2</sub>, K<sub>c3</sub> = 4.1 × 10⁻⁹ (all gases).', [
  { ask: 'Find K<sub>p</sub> for 2 N<sub>2</sub>O + 3 O<sub>2</sub> ⇌ 2 N<sub>2</sub>O<sub>4</sub>. Give 2 significant figures.', ans: '1.2E2', sf: 2,
    hint: 'Build it from −2×(1) + 4×(3) − 2×(2), then convert with K<sub>p</sub> = K<sub>c</sub>(RT)<sup>Δn</sup>, Δn = 2 − 5.',
    why: 'Reverse (1) twice, take (3) four times and reverse (2) twice: K<sub>c</sub> = K<sub>c3</sub>⁴/(K<sub>c1</sub>²K<sub>c2</sub>²) = 2.83 × 10⁻³⁴ / (7.29 × 10⁻³⁶ × 2.12 × 10⁻⁵) = 1.83 × 10⁶. With R = 0.08314 L·bar/(mol·K), K<sub>p</sub> = 1.83 × 10⁶ × (24.78)⁻³ = 1.2 × 10² (120.45 in the key).' },
  { ask: 'A vessel starts with 5.00 bar N<sub>2</sub>O, some O<sub>2</sub> and no N<sub>2</sub>O<sub>4</sub>. At equilibrium 90.0% of the N<sub>2</sub>O has reacted. What is P<sub>O2</sub> at equilibrium, in bar? Give 3 significant figures.', ans: '0.876', sf: 3, unit: 'bar',
    hint: 'At equilibrium P<sub>N2O</sub> = 0.500 bar and P<sub>N2O4</sub> = 4.50 bar. Put them in K<sub>p</sub> and solve for P<sub>O2</sub>.',
    why: 'K<sub>p</sub> = 4.50² / (0.500² × P<sub>O2</sub>³) = 81.0/P<sub>O2</sub>³ = 120.45, so P<sub>O2</sub>³ = 0.6725 and P<sub>O2</sub> = 0.876 bar.' },
  { ask: 'What is the total pressure at equilibrium, in bar? Give 3 significant figures.', ans: '5.88', sf: 3, unit: 'bar', hint: 'Add the three partial pressures.',
    why: '0.500 + 0.876 + 4.50 = 5.88 bar.' },
  { ask: 'The volume is halved, and once equilibrium is back the total pressure is 11.21 bar. What is the mole fraction of N<sub>2</sub>O<sub>4</sub>? Give 3 significant figures.', ans: '0.835', sf: 3,
    hint: 'Halving the volume doubles every pressure: 1.00, 1.752 and 9.00 bar. It then shifts right by 2x, 3x, 2x. Use the total to find x.',
    why: 'Total = (1.00 − 2x) + (1.752 − 3x) + (9.00 + 2x) = 11.752 − 3x = 11.21, so x = 0.181. P<sub>N2O4</sub> = 9.36 bar and y = 9.36/11.21 = 0.835 (0.83 in the key).' }
], 'C', { bq: 'Q29' }),

multi('esc-30', 'h22', 'A galvanic cell: a 100. g Cd electrode in 1.40 M CdSO<sub>4</sub>, and a 100. g Fe electrode in 0.40 M FeSO<sub>4</sub>, each half-cell 2.0 L at 25 °C. E°: Cd²⁺/Cd −0.400 V, Fe²⁺/Fe −0.440 V.', [
  { ask: 'What is E°<sub>cell</sub>, in V? Give 2 significant figures.', ans: '0.040', sf: 2, unit: 'V',
    hint: 'The higher E° is the cathode.', why: 'Cd²⁺ is reduced (cathode) and Fe oxidized (anode): E° = −0.400 − (−0.440) = 0.040 V. Overall Fe(s) + Cd²⁺(aq) → Fe²⁺(aq) + Cd(s).' },
  { ask: 'What is the initial cell potential, in V? Give 2 significant figures.', ans: '0.056', sf: 2, unit: 'V',
    hint: 'Nernst with n = 2 and Q = [Fe²⁺]/[Cd²⁺].',
    why: 'Q = 0.40/1.40 = 0.286. E = 0.040 − (8.314 × 298.15 / (2 × 96485)) ln 0.286 = 0.040 + 0.016 = 0.056 V.' },
  { ask: 'K for the cell reaction is about 22.5, so at equilibrium [Fe²⁺]/[Cd²⁺] = 22.5. How many moles of Fe would have to dissolve to get there? Give 3 significant figures.', ans: '2.65', sf: 3, unit: 'mol',
    hint: 'Start with 0.80 mol Fe²⁺ and 2.80 mol Cd²⁺. If x mol of Fe dissolves: (0.80 + x)/(2.80 − x) = 22.5.',
    why: '0.80 + x = 63.0 − 22.5x, so x = 62.2/23.5 = 2.65 mol. But the electrode is only 100./55.845 = 1.79 mol of Fe. The iron runs out first, so the cell never reaches equilibrium: that is the answer to part (c).' }
], 'C', { bq: 'Q30' })

]);
