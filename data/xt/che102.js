/* CHE 102 extreme questions: one per unit, locked until that unit is 50% mastered. Every number was recomputed in Python.
   Nothing here uses osmotic pressure or Ksp, which the Fall 2026 final leaves out. */
(function () {
/* $C6H12O6$ marks a formula, as in data/che102.js: digits after an element or bracket become subscripts */
function chemX(s) { return typeof s === 'string' ? s.replace(/\$([^$]+)\$/g, function (m, f) { return f.replace(/([A-Za-z\)\]])(\d+)/g, '$1<sub>$2</sub>'); }) : s; }
function chemAll(qs) {
  qs.forEach(function (q) {
    q.q = chemX(q.q); q.why = chemX(q.why); q.hint = chemX(q.hint);
    if (q.opts) q.opts = q.opts.map(chemX);
    if (q.parts) q.parts.forEach(function (p) { p.ask = chemX(p.ask); p.why = chemX(p.why); p.hint = chemX(p.hint); });
  });
  return qs;
}
XT('che102', chemAll([
multi('x-h1', 'h1', 'Gallium has two stable isotopes: Ga-69 (68.9256 u) and Ga-71 (70.9247 u). Its average atomic mass is 69.723 u.', [
  { ask: 'What percent of gallium atoms are Ga-69? Give 4 significant figures.', ans: '60.11', sf: 4, unit: '%', hint: 'Let f be the fraction of Ga-69: 68.9256f + 70.9247(1 − f) = 69.723.', why: 'f = (70.9247 − 69.723)/(70.9247 − 68.9256) = 1.2017/1.9991 = 0.6011, so 60.11% of the atoms are Ga-69.' },
  { ask: 'How many Ga-71 atoms are in 5.00 g of gallium? Give 3 significant figures.', ans: '1.72E22', sf: 3, unit: 'atoms', hint: 'Find the moles of Ga, then the share that is Ga-71.', why: 'n = 5.00/69.723 = 0.07171 mol of Ga. The Ga-71 share is 1 − 0.6011 = 0.3989, so 0.02861 mol × 6.022 × 10²³ = 1.72 × 10²² atoms.' }
]),
multi('x-h2', 'h2', 'Unit conversions with derived units. Use 1 J = 1 kPa·L, 1 atm = 101.325 kPa, 1 BTU = 1055 J, 1 lb = 453.6 g and 1 ft = 30.48 cm.', [
  { ask: 'Convert R = 8.314 J/(mol·K) into L·atm/(mol·K). Give 4 significant figures.', ans: '0.08205', sf: 4, unit: 'L·atm/(mol·K)', hint: 'J → kPa·L → atm·L.', why: '8.314 J = 8.314 kPa·L, and 8.314/101.325 = 0.08205 atm·L.' },
  { ask: 'How many BTU are in 1.00 kWh? Give 3 significant figures.', ans: '3.41E3', sf: 3, unit: 'BTU', hint: '1 kWh = 1000 W × 3600 s.', why: '1.00 kWh = 3.60 × 10⁶ J, and 3.60 × 10⁶/1055 = 3412 BTU, or 3.41 × 10³ to 3 significant figures.' },
  { ask: 'Mercury has a density of 13.6 g/cm³. What is that in lb/ft³? Give 3 significant figures.', ans: '849', sf: 3, unit: 'lb/ft³', hint: 'Cube the length conversion: 1 ft³ = 30.48³ cm³.', why: '1 ft³ = 28 317 cm³, so 13.6 × 28 317 = 3.851 × 10⁵ g, and 3.851 × 10⁵/453.6 = 849 lb/ft³.' }
], 'C'),
multi('x-h3', 'h3', 'The Ostwald process makes nitric acid in three steps: 4 $NH3$ + 5 $O2$ → 4 NO + 6 $H2O$, then 2 NO + $O2$ → 2 $NO2$, then 3 $NO2$ + $H2O$ → 2 $HNO3$ + NO. Every step goes to completion. Start with 1.00 kg of $NH3$.', [
  { ask: 'If the NO made in the last step is thrown away, what mass of $HNO3$ forms, in kg? Give 3 significant figures.', ans: '2.47', sf: 3, unit: 'kg', hint: '1 mol $NH3$ gives 1 mol NO, then 1 mol $NO2$, then 2/3 mol $HNO3$.', why: 'n($NH3$) = 1000/17.031 = 58.72 mol, which becomes 58.72 mol of $NO2$. Then n($HNO3$) = (2/3)(58.72) = 39.14 mol × 63.012 g/mol = 2.47 kg.' },
  { ask: 'If all the NO is recycled until every N atom ends up in $HNO3$, what mass of $HNO3$ forms, in kg? Give 3 significant figures.', ans: '3.70', sf: 3, unit: 'kg', hint: 'Follow the nitrogen atoms: one N in each $NH3$ and in each $HNO3$.', why: 'Each mole of $NH3$ ends up as one mole of $HNO3$: 58.72 mol × 63.012 g/mol = 3.70 kg.' }
], 'C'),
multi('x-h4', 'h4', 'A 30.0 g thermite mixture is 25.0% Al by mass; the rest is $Fe2O3$. It reacts completely: 2 Al + $Fe2O3$ → $Al2O3$ + 2 Fe.', [
  { ask: 'What mass of Fe forms, in g? Give 3 significant figures.', ans: '15.5', sf: 3, unit: 'g', hint: 'Find both mole amounts and check which one runs out: Al is needed 2 to 1.', why: 'n(Al) = 7.50/26.98 = 0.2780 mol and n($Fe2O3$) = 22.5/159.69 = 0.1409 mol, which would need 0.2818 mol Al. So Al runs out first. Fe = 0.2780 mol × 55.845 = 15.5 g.' },
  { ask: 'What mass of the excess reactant is left over, in g? Give 3 significant figures.', ans: '0.304', sf: 3, unit: 'g', hint: 'The Al uses half its mole amount of $Fe2O3$.', why: '$Fe2O3$ used = 0.2780/2 = 0.1390 mol, so 0.1409 − 0.1390 = 0.00191 mol is left: 0.00191 × 159.69 = 0.304 g.' },
  { ask: 'What mass percent of Al would make an exact 2 : 1 mole mixture? Give 3 significant figures.', ans: '25.3', sf: 3, unit: '%', hint: 'Take 2 mol Al with 1 mol $Fe2O3$.', why: '2(26.98) = 53.96 g of Al with 159.69 g of $Fe2O3$, so 53.96/213.65 = 25.3% Al. The 25.0% mixture is a little short of Al, which is why Al ran out.' }
], 'C'),
multi('x-h5', 'h5', 'Aspirin is made from salicylic acid: $C7H6O3$ (138.12 g/mol) + $C4H6O3$ (102.09 g/mol) → $C9H8O4$ (180.16 g/mol) + $C2H4O2$. In one run, 2.00 g of salicylic acid with excess acetic anhydride gave 1.89 g of aspirin.', [
  { ask: 'What is the atom economy for aspirin, in percent? Give 3 significant figures.', ans: '75.0', sf: 3, unit: '%', hint: 'Atom economy = molar mass of the wanted product / total molar mass of the reactants.', why: '180.16/(138.12 + 102.09) = 180.16/240.21 = 75.0%. The other quarter leaves as acetic acid.' },
  { ask: 'What is the percent yield? Give 3 significant figures.', ans: '72.4', sf: 3, unit: '%', hint: 'Theoretical yield: 2.00 g ÷ 138.12 × 180.16.', why: 'Theoretical = 0.01448 mol × 180.16 = 2.609 g, so the yield is 1.89/2.609 = 72.4%.' },
  { ask: 'At the same percent yield, what mass of salicylic acid do you need to get 5.00 g of aspirin, in g? Give 3 significant figures.', ans: '5.29', sf: 3, unit: 'g', hint: 'Divide by the yield first to get the theoretical mass needed.', why: '5.00/0.7245 = 6.901 g theoretical = 0.03831 mol of aspirin, which needs 0.03831 mol × 138.12 = 5.29 g of salicylic acid.' }
], 'C'),
multi('x-h6', 'h6', 'Concentrated hydrochloric acid is 37.0% HCl by mass and has a density of 1.18 g/mL. HCl is 36.46 g/mol.', [
  { ask: 'What is its molarity? Give 3 significant figures.', ans: '12.0', sf: 3, unit: 'M', hint: 'Take 1.000 L: find its mass, then the mass of HCl in it.', why: '1000 mL × 1.18 = 1180 g of solution, of which 37.0% is 436.6 g HCl = 11.97 mol. That is 12.0 M.' },
  { ask: 'What volume of it makes 250. mL of 0.500 M HCl, in mL? Give 3 significant figures.', ans: '10.4', sf: 3, unit: 'mL', hint: 'M₁V₁ = M₂V₂, using the unrounded molarity.', why: 'You need 0.250 × 0.500 = 0.125 mol. 0.125/11.97 = 0.01044 L = 10.4 mL.' },
  { ask: 'What is its molality? Give 3 significant figures.', ans: '16.1', sf: 3, unit: 'mol/kg', hint: 'Molality uses kg of water, not litres of solution.', why: 'In 1180 g of solution, 436.6 g is HCl and 743.4 g is water. 11.97 mol/0.7434 kg = 16.1 mol/kg.' }
], 'C'),
multi('x-h7', 'h7', 'A compound contains only C, H, N and O. Burning 0.1500 g of it gives 0.2223 g of $CO2$ and 0.1062 g of $H2O$. In a separate test, 0.2000 g of it gives 0.03144 g of N. Its molar mass is about 89 g/mol.', [
  { ask: 'What is its mass percent of carbon? Give 3 significant figures.', ans: '40.4', sf: 3, unit: '%', hint: 'Mass of C = mass of $CO2$ × 12.011/44.009.', why: 'C = 0.2223 × 12.011/44.009 = 0.06067 g, and 0.06067/0.1500 = 40.4%.' },
  { ask: 'What is the molecular formula? Enter the subscripts of C, H, N and O.', ans: '(3,7,1,2)', labels: ['C', 'H', 'N', 'O'], hint: 'Scale the N result to 0.1500 g, get O by difference, then divide every mole amount by the smallest.', why: 'In 0.1500 g: C 0.06067 g (5.051 mmol), H = 0.1062 × 2.016/18.015 = 0.01188 g (11.79 mmol), N = 0.1500 × 0.03144/0.2000 = 0.02358 g (1.684 mmol), and O = 0.1500 − 0.06067 − 0.01188 − 0.02358 = 0.05387 g (3.367 mmol). Dividing by 1.684 gives 3 : 7 : 1 : 2, so the empirical formula is $C3H7NO2$ (89.09 g/mol), which matches the molar mass. It is alanine.' }
], 'C'),
multi('x-h8', 'h8', 'A weather balloon holds 50.0 L of helium at 1.00 atm and 20.0 °C. It rises to where the pressure is 0.300 atm and the temperature is −40.0 °C. Use R = 0.08206 L·atm/(mol·K).', [
  { ask: 'What is its volume up there, in L? Give 3 significant figures.', ans: '133', sf: 3, unit: 'L', hint: 'P₁V₁/T₁ = P₂V₂/T₂ with temperatures in K.', why: 'V₂ = 50.0 × (1.00/0.300) × (233.15/293.15) = 133 L.' },
  { ask: 'What mass of helium is in the balloon, in g? Give 3 significant figures.', ans: '8.32', sf: 3, unit: 'g', hint: 'n = PV/RT at the starting conditions; He is 4.003 g/mol.', why: 'n = (1.00)(50.0)/(0.08206 × 293.15) = 2.079 mol, and 2.079 × 4.003 = 8.32 g.' },
  { ask: 'The balloon bursts when it reaches 150. L. If that happens at −50.0 °C, what is the outside pressure, in atm? Give 3 significant figures.', ans: '0.254', sf: 3, unit: 'atm', hint: 'Same moles of gas; P = nRT/V.', why: 'P = (2.079)(0.08206)(223.15)/150. = 0.254 atm.' }
], 'C'),
multi('x-h9', 'h9', 'A 2.00 L flask of NO at 1.20 atm is joined to a 1.00 L flask of $O2$ at 0.900 atm, both at the same temperature. The gases mix and react completely: 2 NO + $O2$ → 2 $NO2$. The temperature does not change.', [
  { ask: 'What is the partial pressure of $NO2$ afterwards, in atm? Give 3 significant figures.', ans: '0.600', sf: 3, unit: 'atm', hint: 'First find each partial pressure in the full 3.00 L, then react them: at fixed V and T, pressure counts moles.', why: 'In 3.00 L: P(NO) = 1.20 × 2.00/3.00 = 0.800 atm and P($O2$) = 0.900 × 1.00/3.00 = 0.300 atm. 0.300 atm of $O2$ needs 0.600 atm of NO, so $O2$ runs out and P($NO2$) = 0.600 atm.' },
  { ask: 'What is the total pressure afterwards, in atm? Give 3 significant figures.', ans: '0.800', sf: 3, unit: 'atm', hint: 'Add what is left: NO, $O2$ and $NO2$.', why: 'NO left = 0.800 − 0.600 = 0.200 atm, $O2$ = 0, $NO2$ = 0.600 atm. Total = 0.800 atm, down from 1.100 atm because 3 moles of gas become 2.' },
  { ask: 'What is the mole fraction of NO afterwards? Give 3 significant figures.', ans: '0.250', sf: 3, hint: 'Mole fraction = partial pressure / total pressure.', why: '0.200/0.800 = 0.250.' }
], 'C'),
multi('x-h10', 'h10', '1.00 mol of $CO2$ is held in 0.500 L at 300. K. For $CO2$, a = 3.640 L²·bar/mol² and b = 0.04267 L/mol. Use R = 8.314 J/(mol·K) = 0.08314 L·bar/(mol·K).', [
  { ask: 'What is the root-mean-square speed of the molecules, in m/s? Give 3 significant figures.', ans: '412', sf: 3, unit: 'm/s', hint: 'u<sub>rms</sub> = √(3RT/M), with M in kg/mol (0.04401).', why: '√(3 × 8.314 × 300/0.04401) = √(1.700 × 10⁵) = 412 m/s.' },
  { ask: 'What pressure does the van der Waals equation give, in bar? Give 3 significant figures.', ans: '40.0', sf: 3, unit: 'bar', hint: 'P = nRT/(V − nb) − an²/V².', why: 'P = 24.94/(0.500 − 0.04267) − 3.640/0.500² = 54.54 − 14.56 = 40.0 bar. The ideal gas law would give 49.9 bar.' },
  { ask: 'What is the compressibility factor Z = PV/(nRT), using the van der Waals pressure? Give 3 significant figures.', ans: '0.801', sf: 3, hint: 'Z &lt; 1 means attractions win.', why: 'Z = (39.98)(0.500)/24.94 = 0.801. Attractions between $CO2$ molecules pull the pressure well below ideal.' }
], 'C'),
multi('x-h11', 'h11', '2 $N2O5$(g) → 4 $NO2$(g) + $O2$(g) runs in a 2.00 L flask at 45.0 °C. In the first 120. s, 0.0360 mol of $O2$ forms. Use R = 0.08314 L·bar/(mol·K).', [
  { ask: 'What is the average rate of reaction over that time, in M/s? Give 3 significant figures.', ans: '1.50E-4', sf: 3, unit: 'M/s', hint: 'Rate of reaction = (1/coefficient) × rate of change of any species. $O2$ has coefficient 1.', why: 'Δ[$O2$] = 0.0360/2.00 = 0.0180 M, and 0.0180/120. = 1.50 × 10⁻⁴ M/s.' },
  { ask: 'What is the average rate at which $N2O5$ is used up, in M/s? Give 3 significant figures.', ans: '3.00E-4', sf: 3, unit: 'M/s', hint: '$N2O5$ has coefficient 2.', why: '2 × 1.50 × 10⁻⁴ = 3.00 × 10⁻⁴ M/s.' },
  { ask: 'What partial pressure of $NO2$ has built up after 120. s, in bar? Give 3 significant figures.', ans: '1.90', sf: 3, unit: 'bar', hint: '4 mol of $NO2$ form for each mol of $O2$.', why: 'n($NO2$) = 4 × 0.0360 = 0.144 mol. P = (0.144)(0.08314)(318.15)/2.00 = 1.90 bar.' }
], 'C'),
multi('x-h12', 'h12', 'For A + B → products: with [A] = 0.100 M and [B] = 0.100 M the initial rate is 2.00 × 10⁻⁴ M/s. Doubling [A] (B unchanged) makes it 8.00 × 10⁻⁴ M/s. Tripling [B] (A back to 0.100 M) makes it 6.00 × 10⁻⁴ M/s.', [
  { ask: 'What is the overall order of the reaction?', ans: '3', hint: 'Find each order from the ratio of rates.', why: 'Doubling [A] multiplies the rate by 4 = 2², so it is second order in A. Tripling [B] multiplies it by 3, so it is first order in B. Overall order = 3.' },
  { ask: 'What is k, in M⁻²·s⁻¹? Give 3 significant figures.', ans: '0.200', sf: 3, unit: 'M⁻²·s⁻¹', hint: 'Rate = k[A]²[B]. Use any run.', why: 'k = 2.00 × 10⁻⁴/((0.100)²(0.100)) = 0.200 M⁻²·s⁻¹.' },
  { ask: 'Now [B] is kept at 1.00 M (a huge excess) and [A]₀ = 0.0500 M. What is the first half-life of A, in s? Give 3 significant figures.', ans: '100.', sf: 3, unit: 's', hint: 'With B nearly constant, rate = k′[A]² with k′ = k[B]. Use the second-order half-life.', why: 'k′ = 0.200 × 1.00 = 0.200 M⁻¹·s⁻¹. t½ = 1/(k′[A]₀) = 1/(0.200 × 0.0500) = 100. s.' }
], 'C'),
multi('x-h13', 'h13', 'A rate constant doubles when the temperature rises from 25.0 °C to 35.0 °C. Use R = 8.314 J/(mol·K).', [
  { ask: 'What is the activation energy, in kJ/mol? Give 3 significant figures.', ans: '52.9', sf: 3, unit: 'kJ/mol', hint: 'ln(k₂/k₁) = (E<sub>a</sub>/R)(1/T₁ − 1/T₂).', why: 'E<sub>a</sub> = 8.314 ln 2/(1/298.15 − 1/308.15) = 5.763/(1.0884 × 10⁻⁴) = 5.29 × 10⁴ J/mol = 52.9 kJ/mol.' },
  { ask: 'At what temperature is k ten times its value at 25.0 °C, in °C? Give 3 significant figures.', ans: '61.0', sf: 3, unit: '°C', hint: 'Same equation with k₂/k₁ = 10; solve for T₂.', why: '1/T₂ = 1/298.15 − 8.314 ln 10/52 946 = 3.0006 × 10⁻³, so T₂ = 334.2 K = 61.0 °C.' },
  { ask: 'A catalyst lowers this E<sub>a</sub> by 10.0 kJ/mol without changing A. By what factor does it speed up the reaction at 25.0 °C? Give 3 significant figures.', ans: '56.5', sf: 3, hint: 'k = A e<sup>−Ea/RT</sup>, so the ratio is e<sup>ΔEa/RT</sup>.', why: 'e<sup>10 000/(8.314 × 298.15)</sup> = e<sup>4.034</sup> = 56.5.' }
], 'C'),
multi('x-h14', 'h14', 'For water, ΔH<sub>vap</sub> = 40.7 kJ/mol and the normal boiling point is 100.0 °C. Treat ΔH<sub>vap</sub> as constant and use R = 8.314 J/(mol·K).', [
  { ask: 'Estimate the vapour pressure of water at 25.0 °C, in atm. Give 3 significant figures.', ans: '0.0369', sf: 3, unit: 'atm', hint: 'Clausius-Clapeyron from (373.15 K, 1 atm): ln(P/1 atm) = −(ΔH/R)(1/T − 1/373.15).', why: 'ln P = −(40 700/8.314)(1/298.15 − 1/373.15) = −3.300, so P = 0.0369 atm (28.0 mmHg; the measured value is 23.8 mmHg because ΔH<sub>vap</sub> is not really constant).' },
  { ask: 'A 25.0 °C room has water vapour at a partial pressure of 0.0200 atm. Using your estimate, what is the relative humidity, in percent? Give 3 significant figures.', ans: '54.2', sf: 3, unit: '%', hint: 'RH = partial pressure / vapour pressure × 100%.', why: '0.0200/0.03688 × 100% = 54.2%.' },
  { ask: 'If that air cools, at what temperature does dew start to form, in °C? Give 3 significant figures.', ans: '14.3', sf: 3, unit: '°C', hint: 'Dew forms when the vapour pressure falls to 0.0200 atm.', why: '1/T = 1/373.15 − (8.314/40 700) ln(0.0200) = 3.4790 × 10⁻³, so T = 287.4 K = 14.3 °C.' }
], 'C'),
multi('x-h15', 'h15', 'Dry ice ($CO2$) sublimes at −78.5 °C under 1.00 atm. The triple point of $CO2$ is at −56.6 °C and 5.11 atm, so the line between these two points on the phase diagram is the solid-gas boundary. Use R = 8.314 J/(mol·K).', [
  { ask: 'Estimate the enthalpy of sublimation from these two points, in kJ/mol. Give 3 significant figures.', ans: '26.1', sf: 3, unit: 'kJ/mol', hint: 'Clausius-Clapeyron works for any phase boundary with a gas: ln(P₂/P₁) = (ΔH/R)(1/T₁ − 1/T₂).', why: 'ΔH = 8.314 ln(5.11)/(1/194.65 − 1/216.55) = 13.56/5.196 × 10⁻⁴ = 2.61 × 10⁴ J/mol = 26.1 kJ/mol.' },
  { ask: 'Under 2.00 atm, at what temperature does dry ice sublime, in °C? Give 3 significant figures.', ans: '-69.8', sf: 3, unit: '°C', hint: 'Same line, now with P = 2.00 atm. It is between the two points you were given.', why: '1/T = 1/194.65 − (8.314/26 103) ln 2.00 = 4.9166 × 10⁻³, so T = 203.4 K = −69.8 °C.' }
], 'C'),
multi('x-h16', 'h16', 'At 25 °C, pure benzene has a vapour pressure of 95.1 mmHg and pure toluene 28.4 mmHg. They form an ideal solution with a benzene mole fraction of 0.400.', [
  { ask: 'What is the total vapour pressure, in mmHg? Give 3 significant figures.', ans: '55.1', sf: 3, unit: 'mmHg', hint: 'Raoult\'s law for each, then add.', why: '0.400(95.1) + 0.600(28.4) = 38.04 + 17.04 = 55.1 mmHg.' },
  { ask: 'What is the mole fraction of benzene in the vapour? Give 3 significant figures.', ans: '0.691', sf: 3, hint: 'Dalton: y = partial pressure / total pressure.', why: '38.04/55.08 = 0.691. The vapour is richer in the more volatile liquid.' },
  { ask: 'That vapour is condensed and allowed to come to equilibrium with its own vapour at 25 °C. What is the benzene mole fraction in the new vapour? Give 3 significant figures.', ans: '0.882', sf: 3, hint: 'The condensed liquid has x = 0.691. Repeat both steps.', why: 'Benzene: 0.6906 × 95.1 = 65.68 mmHg; toluene: 0.3094 × 28.4 = 8.79 mmHg. y = 65.68/74.47 = 0.882. Repeating this is how distillation separates the two.' }
], 'C'),
multi('x-h17', 'h17', 'For water, K<sub>f</sub> = 1.86 K·kg/mol. A 0.100 mol/kg solution of a weak acid HA freezes at −0.208 °C.', [
  { ask: 'What is the van \'t Hoff factor i? Give 3 significant figures.', ans: '1.12', sf: 3, hint: 'ΔT<sub>f</sub> = i K<sub>f</sub> m.', why: 'i = 0.208/(1.86 × 0.100) = 1.12.' },
  { ask: 'What percent of HA is dissociated? Give 3 significant figures.', ans: '11.8', sf: 3, unit: '%', hint: 'If a fraction α splits into H⁺ and A⁻, the particle count is (1 − α) + 2α = 1 + α.', why: 'i = 1 + α, so α = 0.1183, or 11.8%.' },
  { ask: 'What mass of ethylene glycol (62.07 g/mol, does not dissociate) must be added to 1.00 kg of water to lower its freezing point to −10.0 °C, in g? Give 3 significant figures.', ans: '334', sf: 3, unit: 'g', hint: 'm = ΔT<sub>f</sub>/K<sub>f</sub> with i = 1.', why: 'm = 10.0/1.86 = 5.376 mol/kg, so 5.376 mol × 62.07 = 334 g.' }
], 'C'),
multi('x-h18', 'h18', 'N₂(g) + 3 H₂(g) ⇌ 2 $NH3$(g) has K<sub>c</sub> = 0.500 at 400. °C. Use R = 0.08314 L·bar/(mol·K).', [
  { ask: 'What is K<sub>p</sub> at 400. °C? Give 3 significant figures.', ans: '1.60E-4', sf: 3, hint: 'K<sub>p</sub> = K<sub>c</sub>(RT)<sup>Δn</sup> with Δn = moles of gas products − reactants.', why: 'Δn = 2 − 4 = −2. RT = 0.08314 × 673.15 = 55.97, so K<sub>p</sub> = 0.500/55.97² = 1.60 × 10⁻⁴.' },
  { ask: 'What is K<sub>c</sub> for $NH3$(g) ⇌ ½ N₂(g) + 3/2 H₂(g)? Give 3 significant figures.', ans: '1.41', sf: 3, hint: 'Reversing inverts K; halving the coefficients takes the square root.', why: '(1/0.500)<sup>1/2</sup> = √2 = 1.41.' },
  { ask: 'What is K<sub>c</sub> for 4 $NH3$(g) ⇌ 2 N₂(g) + 6 H₂(g)? Give 3 significant figures.', ans: '4.00', sf: 3, hint: 'Reverse, then double.', why: '(1/0.500)² = 4.00.' }
], 'C'),
multi('x-h19', 'h19', 'H₂(g) + I₂(g) ⇌ 2 HI(g) has K<sub>c</sub> = 50.5 at 448 °C. A 2.00 L vessel starts with 0.500 mol H₂, 0.300 mol I₂ and 0.200 mol HI.', [
  { ask: 'What is [HI] at equilibrium, in M? Give 3 significant figures.', ans: '0.358', sf: 3, unit: 'M', hint: 'Q = 0.100²/(0.250 × 0.150) = 0.267 &lt; K, so it goes forward. Solve (0.100 + 2x)² = 50.5(0.250 − x)(0.150 − x).', why: 'Expanding: 46.5x² − 20.6x + 1.884 = 0, so x = 0.1290 M (the other root is larger than 0.150). [HI] = 0.100 + 2(0.1290) = 0.358 M.' },
  { ask: 'What is [I₂] at equilibrium, in M? Give 3 significant figures.', ans: '0.0210', sf: 3, unit: 'M', hint: 'Same x.', why: '0.150 − 0.1290 = 0.0210 M. Check: 0.358²/((0.121)(0.0210)) = 50.5.' },
  { ask: 'What percent of the starting I₂ has reacted? Give 3 significant figures.', ans: '86.0', sf: 3, unit: '%', hint: 'x out of 0.150 M.', why: '0.1290/0.150 = 86.0%.' }
], 'C'),
multi('x-h20', 'h20', 'For a gas-phase reaction, K = 4.50 at 300. K and K = 1.20 at 400. K. Treat ΔH° as constant and use R = 8.314 J/(mol·K).', [
  { ask: 'What is ΔH°, in kJ/mol? Give 3 significant figures.', ans: '-13.2', sf: 3, unit: 'kJ/mol', hint: 'van \'t Hoff: ln(K₂/K₁) = −(ΔH°/R)(1/T₂ − 1/T₁).', why: 'ln(1.20/4.50) = −1.322 and 1/400 − 1/300 = −8.333 × 10⁻⁴, so ΔH° = −8.314(−1.322)/(−8.333 × 10⁻⁴) = −1.32 × 10⁴ J/mol = −13.2 kJ/mol. K falls as T rises, so the reaction is exothermic.' },
  { ask: 'What is K at 350. K? Give 3 significant figures.', ans: '2.11', sf: 3, hint: 'Use the same equation from 300. K.', why: 'ln K = ln 4.50 − (13 187/8.314)(1/300 − 1/350) = 1.504 − 0.755 = 0.749, so K = 2.11.' },
  { ask: 'At what temperature is K = 1.00, in K? Give 3 significant figures.', ans: '419', sf: 3, unit: 'K', hint: 'ln 1 = 0. Solve for T.', why: '1/T = 1/300 − (8.314/13 187) ln 4.50 = 2.385 × 10⁻³, so T = 419 K, a little above 400 K as expected.' }
], 'C'),
multi('x-h21', 'h21', 'In acid, dichromate oxidizes ethanol to carbon dioxide: $Cr2O7$²⁻ + $C2H5OH$ → Cr³⁺ + $CO2$.', [
  { ask: 'Balance it with the smallest whole numbers. What is the coefficient of H⁺?', ans: '16', hint: 'Reduction: $Cr2O7$²⁻ + 14 H⁺ + 6 e⁻ → 2 Cr³⁺ + 7 $H2O$. Oxidation: $C2H5OH$ + 3 $H2O$ → 2 $CO2$ + 12 H⁺ + 12 e⁻.', why: 'Double the reduction to match 12 e⁻, add, and cancel: 2 $Cr2O7$²⁻ + $C2H5OH$ + 16 H⁺ → 4 Cr³⁺ + 2 $CO2$ + 11 $H2O$. Charge: −4 + 16 = +12 on both sides.' },
  { ask: 'How many electrons move per ethanol molecule?', ans: '12', hint: 'Look at the oxidation half-reaction.', why: 'Each C goes from −2 to +4, a change of 6, and there are two C atoms: 12 electrons.' },
  { ask: 'A sample needs 12.40 mL of 0.01500 M $K2Cr2O7$ to react with all its ethanol. What mass of ethanol was in the sample, in mg? Give 3 significant figures.', ans: '4.28', sf: 3, unit: 'mg', hint: '1 mol ethanol reacts with 2 mol dichromate.', why: 'n($Cr2O7$²⁻) = 0.01240 × 0.01500 = 1.860 × 10⁻⁴ mol, so n(ethanol) = 9.30 × 10⁻⁵ mol × 46.07 g/mol = 4.28 mg.' }
], 'C'),
multi('x-h22', 'h22', 'The cell Zn | Zn²⁺(0.0100 M) || Cu²⁺(1.50 M) | Cu runs at 25 °C. E°<sub>cell</sub> = 1.10 V.', [
  { ask: 'What is E<sub>cell</sub>, in V? Give 3 significant figures.', ans: '1.16', sf: 3, unit: 'V', hint: 'Nernst: E = E° − (0.05916/n) log Q with Q = [Zn²⁺]/[Cu²⁺] and n = 2.', why: 'Q = 0.0100/1.50 = 6.67 × 10⁻³, log Q = −2.176. E = 1.10 + (0.02958)(2.176) = 1.16 V.' },
  { ask: 'What is the equilibrium constant for Zn + Cu²⁺ ⇌ Zn²⁺ + Cu at 25 °C? Give 3 significant figures.', ans: '1.54E37', sf: 3, hint: 'At equilibrium E = 0, so log K = nE°/0.05916.', why: 'log K = 2(1.10)/0.05916 = 37.19, so K = 1.54 × 10³⁷.' },
  { ask: 'How long does a current of 2.50 A take to plate 5.00 g of Cu from Cu²⁺, in s? Give 3 significant figures.', ans: '6.07E3', sf: 3, unit: 's', hint: 'Moles of electrons = 2 × moles of Cu. Charge = n × F, and t = Q/I.', why: 'n(e⁻) = 2 × 5.00/63.55 = 0.1574 mol, Q = 0.1574 × 96 485 = 1.518 × 10⁴ C, and t = 1.518 × 10⁴/2.50 = 6.07 × 10³ s (about 1 h 41 min).' }
], 'C')
]));
})();
