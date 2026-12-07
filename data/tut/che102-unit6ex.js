/* ================= CHE 102 · Unit 6 electrochemistry: lecture examples and concept checks (Fall 2026, section 008) ================= */
TUT('che102', null, [

mc('ux6-1', 'h21', 'What is the oxidation state of Fe in Fe<sub>3</sub>O<sub>4</sub>?',
  ['+8/3', '+3', '+2', '+4'], 0,
  'Four O at −2 give −8, so the three Fe add to +8 and the average is +8/3. It is a mix of Fe²⁺ and Fe³⁺ (one Fe²⁺ and two Fe³⁺), so a fractional average oxidation state is fine.'),
mc('ux6-2', 'h21', 'Is As<sub>2</sub>O<sub>3</sub>(s) + NO<sub>3</sub>⁻(aq) → H<sub>3</sub>AsO<sub>4</sub>(aq) + NO(g) a redox reaction, and what happens to nitrogen?',
  ['Yes: N goes from +5 to +2, so nitrogen is reduced', 'Yes: N goes from +2 to +5, so nitrogen is oxidized', 'Yes, but nitrogen is neither oxidized nor reduced', 'No: no oxidation state changes'], 0,
  'In NO₃⁻, N is +5; in NO it is +2, so N gains electrons and is reduced. Arsenic goes from +3 (As₂O₃) to +5 (H₃AsO₄), so it is oxidized.'),
mc('ux6-3', 'h21', 'Is SiCl<sub>4</sub>(aq) + H<sub>2</sub>O(l) → SiO<sub>2</sub>(s) + HCl(aq) a redox reaction?',
  ['No: Si stays +4, Cl stays −1, H stays +1 and O stays −2', 'Yes: chlorine is oxidized', 'Yes: chlorine is reduced', 'Yes: silicon is oxidized from +2 to +4'], 0,
  'Assign every oxidation state on both sides: Si +4, Cl −1, H +1, O −2 throughout. Nothing changes, so no electrons move: it is not redox (it is a hydrolysis).'),
multi('ux6-4', 'h22', 'A galvanic cell has a zinc anode in Zn(NO<sub>3</sub>)<sub>2</sub>(aq) and a platinum cathode in NaCl(aq) with Cl<sub>2</sub>(g) bubbling at 1 atm and 25 °C, joined by a salt bridge. The cell reaction is Zn(s) + Cl<sub>2</sub>(g) → Zn²⁺(aq) + 2 Cl⁻(aq). A current of 0.80 A flows for 25 minutes.', [
  { ask: 'How much charge passes through the circuit, in C? Give 2 significant figures, like 1.2E3.', ans: '1.2E3', sf: 2, unit: 'C',
    hint: 'Q = It, with t in seconds.', why: 'Q = 0.80 A × 1500 s = 1200 C = 1.2 × 10³ C.' },
  { ask: 'How many moles of electrons is that? Give 2 significant figures.', ans: '0.012', sf: 2, unit: 'mol',
    hint: 'Divide by Faraday\'s constant, 96485 C/mol.', why: '1200 / 96485 = 0.0124 mol e⁻.' },
  { ask: 'By how much does the mass of the zinc electrode change, in g? (It dissolves, so the mass goes down.) Give 2 significant figures.', ans: '0.41', sf: 2, unit: 'g',
    hint: 'Zn → Zn²⁺ + 2 e⁻.', why: '0.01244 mol e⁻ ÷ 2 = 0.006219 mol Zn × 65.38 g/mol = 0.41 g lost.' },
  { ask: 'What volume of Cl<sub>2</sub> is consumed at 1 atm and 25 °C, in L? Give 2 significant figures.', ans: '0.15', sf: 2, unit: 'L',
    hint: 'Cl₂ + 2 e⁻ → 2 Cl⁻, then V = nRT/P with R = 0.08206 L·atm/(mol·K).', why: '0.006219 mol Cl₂ × 0.08206 × 298.15 / 1 atm = 0.15 L, consumed at the cathode.' }
], 'C'),
mc('ux6-5', 'h21', 'A copper strip is put into AgNO<sub>3</sub>(aq) and another into Zn(NO<sub>3</sub>)<sub>2</sub>(aq). (Ag⁺|Ag: +0.800 V, Cu²⁺|Cu: +0.340 V, Zn²⁺|Zn: −0.763 V.) What happens?',
  ['In AgNO₃, Cu dissolves (the solution turns blue) and Ag plates out; nothing happens in Zn(NO₃)₂', 'In Zn(NO₃)₂, Cu dissolves and Zn plates out; nothing happens in AgNO₃', 'Cu dissolves in both solutions', 'Nothing happens in either: copper is a metal, so it is never oxidized'], 0,
  'Silver has a higher reduction potential than copper, so Ag⁺ is reduced and Cu is oxidized: E°<sub>cell</sub> = 0.800 − 0.340 = +0.460 V. Zinc is lower than copper, so Cu cannot reduce Zn²⁺ (E°<sub>cell</sub> = −1.103 V).'),
multi('ux6-6', 'h21', 'One half-cell is a zinc strip in 1.0 m Zn(NO<sub>3</sub>)<sub>2</sub>; the other is solid indium on graphite in 1.0 m In(NO<sub>3</sub>)<sub>3</sub>. Indium plates out as the cell runs, and the initial voltage is 0.425 V at 25 °C. (Zn²⁺|Zn: −0.763 V)', [
  { ask: 'In the balanced overall reaction with the smallest whole numbers, what is the coefficient of Zn?', ans: '3',
    hint: 'Indium plates out, so In³⁺ + 3 e⁻ → In is the cathode. Zn → Zn²⁺ + 2 e⁻ is the anode. Match the electrons.',
    why: '3 Zn(s) + 2 In³⁺(aq) → 3 Zn²⁺(aq) + 2 In(s): 6 electrons each way.' },
  { ask: 'What is the standard reduction potential of In³⁺|In, in V? Give 3 significant figures.', ans: '-0.338', sf: 3, unit: 'V',
    hint: 'All concentrations are 1.0 m, so 0.425 V is E°<sub>cell</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub>.',
    why: '0.425 = E°(In³⁺|In) − (−0.763), so E°(In³⁺|In) = 0.425 − 0.763 = −0.338 V. It is still above zinc, which is why indium plates out.' }
], 'C'),
mc('ux6-7', 'h21', 'Au⁺|Au (E° = +1.680 V) and Cu²⁺|Cu (E° = +0.340 V) half-cells are combined under standard conditions. True or false: the Au⁺|Au half-cell is the anode.',
  ['False: gold has the higher E°, so Au⁺ is reduced at the cathode', 'True: gold has the higher E°, so it is oxidized', 'True: the anode is always the more noble metal', 'False: neither is the anode until a current is applied'], 0,
  'The half-cell with the higher reduction potential is reduced, at the cathode. Copper is oxidized at the anode: E°<sub>cell</sub> = 1.680 − 0.340 = 1.340 V.'),
mc('ux6-8', 'h21', 'Using Au⁺ + e⁻ → Au (1.680 V), I<sub>2</sub> + 2 e⁻ → 2 I⁻ (0.535 V), Cu²⁺ + 2 e⁻ → Cu (0.340 V) and Cu²⁺ + e⁻ → Cu⁺ (0.158 V), which species is the best reducing agent?',
  ['Cu⁺', 'Au⁺', 'I₂', 'Cu²⁺'], 0,
  'A reducing agent is itself oxidized, so look at the products of the reduction half-reactions (Au, I⁻, Cu, Cu⁺). The one in the half-reaction with the lowest E° is most easily oxidized: Cu⁺. Au⁺ is the best oxidizing agent.'),
num('ux6-9', 'h21', 'Using I<sub>2</sub> + 2 e⁻ → 2 I⁻ (0.535 V) and Cu²⁺ + e⁻ → Cu⁺ (0.158 V), what is E°<sub>cell</sub> for I<sub>2</sub>(s) + 2 Cu⁺(aq) → 2 I⁻(aq) + 2 Cu²⁺(aq), in V? Give 3 significant figures.', '0.377',
  'Which half-reaction runs forward (reduction) and which in reverse?',
  'I₂ is reduced (cathode) and Cu⁺ is oxidized (anode): 0.535 − 0.158 = 0.377 V. It is positive, so the reaction is spontaneous as written. The 2 in front of Cu⁺ does not double E°.', null, null, { sf: 3, unit: 'V' }),
multi('ux6-10', 'h22', 'A galvanic cell combines a Pb(s) electrode in Pb²⁺(aq) with a PbO<sub>2</sub>(s) electrode in Pb²⁺(aq) and H⁺(aq), both at standard conditions (1 m, 25 °C). PbO<sub>2</sub> + 4 H⁺ + 2 e⁻ → Pb²⁺ + 2 H<sub>2</sub>O has E° = 1.455 V and Pb²⁺ + 2 e⁻ → Pb has E° = −0.125 V.', [
  { ask: 'What is the initial cell potential, in V? Give 4 significant figures.', ans: '1.580', sf: 4, unit: 'V',
    hint: 'PbO₂ has the higher E°, so it is reduced at the cathode.', why: '1.455 − (−0.125) = 1.580 V. Overall: PbO₂ + 4 H⁺ + Pb → 2 Pb²⁺ + 2 H₂O, with n = 2.' },
  { ask: 'A current of 2.5 A flows for 37 min. What total mass dissolves from both electrodes, in g? Give 3 significant figures.', ans: '12.8', sf: 3, unit: 'g',
    hint: 'Both electrodes dissolve: Pb at the anode and PbO₂ at the cathode, 1 mol of each per 2 mol e⁻.',
    why: '2.5 × 2220 s = 5550 C → 0.05752 mol e⁻ → 0.02876 mol of each. Pb: 0.02876 × 207.2 = 5.96 g; PbO₂: 0.02876 × 239.2 = 6.88 g. Total 12.8 g.' }
], 'C'),
num('ux6-11', 'h22', 'A cell has a gold electrode in 0.10 m Au⁺ and a copper electrode in 1.0 m Cu²⁺ at 25 °C. Au⁺|Au: +1.680 V and Cu²⁺|Cu: +0.340 V. What is the cell potential, in V? Give 3 significant figures.', '1.28',
  'E°<sub>cell</sub> first, then the Nernst equation for 2 Au⁺ + Cu → 2 Au + Cu²⁺ (n = 2).',
  'E°<sub>cell</sub> = 1.680 − 0.340 = 1.340 V. Q = [Cu²⁺]/[Au⁺]² = 1.0/0.10² = 100. E = 1.340 − (0.0592/2) log 100 = 1.340 − 0.0592 = 1.28 V. The dilute Au⁺ (a reactant) lowers E.', null, null, { sf: 3, unit: 'V' }),
mc('ux6-12a', 'h22', 'Two hydrogen electrode half-cells (H⁺|H<sub>2</sub>, 1 bar) make a galvanic cell at 25 °C. One half-cell has pH 1.0 and the other an unknown pH. The cell gives 0.16 V, and the electrode in the pH 1.0 half-cell is positive. How does the unknown [H⁺] compare?',
  ['It is lower: the unknown half-cell is the anode, and the anode is the more dilute side', 'It is higher: the unknown half-cell is the cathode', 'It is the same, since E° = 0 for both half-cells', 'You cannot tell without the volume of each half-cell'], 0,
  'The positive electrode is the cathode, where H⁺ is reduced. In a concentration cell the more concentrated side is the cathode, so the unknown side (the anode) has less H⁺ and a higher pH.'),
multi('ux6-12', 'h22', 'Two hydrogen electrode half-cells (H⁺|H<sub>2</sub>, 1 bar) make a galvanic cell at 25 °C. One half-cell has pH 1.0 and is the cathode; the other has an unknown pH. The cell gives 0.16 V.', [
  { ask: 'What is the unknown [H⁺], in mol/L? Give 2 significant figures, like 1.2E-3.', ans: '2.0E-4', sf: 2, unit: 'mol/L',
    hint: 'E = −(0.0592/2) log([H⁺]<sub>anode</sub>²/[H⁺]<sub>cathode</sub>²) = −0.0592 log([H⁺]<sub>anode</sub>/0.10).',
    why: '0.16 = −0.0592 log([H⁺]/0.10), so log([H⁺]/0.10) = −2.70 and [H⁺] = 0.10 × 2.0 × 10⁻³ = 2.0 × 10⁻⁴ mol/L.' },
  { ask: 'What is the unknown pH? Give 1 decimal place.', ans: '3.7',
    hint: 'pH = −log[H⁺].', why: '−log(2.0 × 10⁻⁴) = 3.7.' }
], 'C'),
multi('ux6-13', 'h22', 'Should Al(s) displace Cu²⁺ from solution, 2 Al(s) + 3 Cu²⁺(aq) → 2 Al³⁺(aq) + 3 Cu(s), and go to completion at 25 °C? (Cu²⁺|Cu: 0.340 V, Al³⁺|Al: −1.676 V)', [
  { ask: 'What is E°<sub>cell</sub>, in V? Give 4 significant figures.', ans: '2.016', sf: 4, unit: 'V',
    hint: 'Cu²⁺ is reduced, Al is oxidized.', why: '0.340 − (−1.676) = 2.016 V.' },
  { ask: 'What is log K? (n = 6.) Give 3 significant figures.', ans: '204', sf: 3,
    hint: 'log K = nE°/0.0592 at 25 °C.',
    why: 'log K = 6 × 2.016 / 0.0592 = 204, so K ≈ 10²⁰⁴: yes, it goes to completion.' }
], 'C'),
num('ux6-14', 'h22', 'One compartment has a Co electrode in 1 L of 0.1 M Co²⁺; the other has a Ni electrode in 4 L of 1.0 M Ni²⁺, joined by a salt bridge and a wire. Co²⁺|Co: −0.277 V and Ni²⁺|Ni: −0.250 V. What is the equilibrium [Co²⁺] at 25 °C, in mol/L? Give 2 significant figures.', '2.8',
  'Ni²⁺ + Co → Ni + Co²⁺ is spontaneous. Find K from E°<sub>cell</sub>, then track moles: Co²⁺ = 0.1 + x in 1 L and Ni²⁺ = 4 − x in 4 L.',
  'E°<sub>cell</sub> = −0.250 − (−0.277) = 0.027 V, and K = e<sup>2FE°/RT</sup> = e<sup>2.10</sup> = 8.18. K = [Co²⁺]/[Ni²⁺] = (0.1 + x)/((4 − x)/4) = 8.18 gives x = 2.65 mol, so [Co²⁺] = 2.75 ≈ 2.8 mol/L (and [Ni²⁺] = 0.34 mol/L). Because the volumes differ, work in moles, not just concentrations.', null, null, { sf: 2, unit: 'mol/L' }),
num('ux6-15', 'h22', 'Electrolysis of a molten alkaline earth metal chloride (MCl<sub>2</sub>, a column 2 metal) with a current of 5.0 A for 748 s deposits 0.471 g of the metal at the cathode. What is the molar mass of the metal, in g/mol? Give 3 significant figures.', '24.3',
  'mol e⁻ = It/F, and M²⁺ + 2 e⁻ → M.',
  '5.0 × 748 = 3740 C → 0.03876 mol e⁻ → 0.01938 mol metal. 0.471 g / 0.01938 mol = 24.3 g/mol: magnesium, so the salt is MgCl₂.', null, null, { sf: 3, unit: 'g/mol' }),
mc('ux6-15b', 'h22', 'Electrolysis of a molten MCl<sub>2</sub> (M is in column 2) with 5.0 A for 748 s deposits 0.471 g of M at the cathode. Which metal is it?',
  ['Mg (24.3 g/mol)', 'Ca (40.1 g/mol)', 'Be (9.01 g/mol)', 'Sr (87.6 g/mol)'], 0,
  'mol e⁻ = 5.0 × 748 / 96485 = 0.03876, and each M²⁺ needs 2 e⁻, so 0.01938 mol of M. 0.471 / 0.01938 = 24.3 g/mol: magnesium. Forgetting the 2 gives 12.2 g/mol, which matches no column 2 metal.')
]);
