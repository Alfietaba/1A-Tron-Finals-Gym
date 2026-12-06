/* ================= CHE 102 · Tutorial 9 (Fall 2026): chemical equilibrium ================= */
TUT('che102', null, [

multi('tu9-1', 'h18', 'A(g) + B(g) ⇌ R(g) + S(g) is at equilibrium at 300. K with P<sub>A</sub> = 0.30 bar, P<sub>B</sub> = 0.70 bar, P<sub>R</sub> = 0.25 bar and P<sub>S</sub> = 0.15 bar.', [
  { ask: 'What is K<sub>p</sub>? Give 2 significant figures.', ans: '0.18', sf: 2, hint: 'K<sub>p</sub> = products over reactants, each partial pressure to the power of its coefficient.',
    why: 'K<sub>p</sub> = P<sub>R</sub>P<sub>S</sub>/(P<sub>A</sub>P<sub>B</sub>) = (0.25)(0.15)/((0.30)(0.70)) = 0.0375/0.21 = 0.18.' },
  { ask: 'What is K<sub>c</sub>? Give 2 significant figures.', ans: '0.18', sf: 2, hint: 'K<sub>c</sub> = K<sub>p</sub>(RT)<sup>−Δn</sup>. Count the moles of gas on each side.',
    why: 'Δn = 2 − 2 = 0, so (RT)<sup>0</sup> = 1 and K<sub>c</sub> = K<sub>p</sub> = 0.18.' }
]),

mc('tu9-1b', 'h20', 'A(g) + B(g) ⇌ R(g) + S(g) is at equilibrium. More R is added. What happens?',
  ['Q becomes larger than K, so the reaction shifts in reverse until equilibrium is restored', 'Q becomes smaller than K, so the reaction shifts forward', 'K increases to match the new Q, so nothing shifts', 'Nothing, because adding a product never changes Q'], 0,
  'R is in the numerator of Q, so adding R makes Q &gt; K. The system uses up some R (and S) to make A and B, running in reverse until Q = K again. K itself only changes with temperature.'),

mc('tu9-1c', 'h20', 'A(g) + B(g) ⇌ R(g) + S(g) is at equilibrium. The total pressure is doubled by halving the volume at constant temperature. What happens?',
  ['No shift, because both sides have the same number of moles of gas', 'It shifts forward, toward the products', 'It shifts in reverse, toward the reactants', 'K doubles'], 0,
  'Halving the volume doubles every partial pressure. With Δn = 2 − 2 = 0, the factors of 2 cancel in Q = P<sub>R</sub>P<sub>S</sub>/(P<sub>A</sub>P<sub>B</sub>), so Q still equals K and nothing shifts.'),

num('tu9-2', 'h19', 'A(g) + B(g) ⇌ C(g) has K<sub>p</sub> = 0.9749 at 400. K. A 1.0 L vessel at 400. K starts with 0.07 mol A, 0.03 mol B and 0.15 mol C. What is [C] at equilibrium, in mol/L? Use R = 0.08314 L·bar/(mol·K). Give 2 significant figures.', '0.13',
  'Convert to K<sub>c</sub> first, then compare Q<sub>c</sub> with K<sub>c</sub> to see which way it goes before writing the ICE table.',
  'Δn = 1 − 2 = −1, so K<sub>c</sub> = K<sub>p</sub>(RT)<sup>1</sup> = 0.9749 × (0.08314 × 400.) = 32.4. Q<sub>c</sub> = 0.15/((0.07)(0.03)) = 71.4 &gt; K<sub>c</sub>, so it runs in reverse: A and B gain x, C loses x. 32.4 = (0.15 − x)/((0.07 + x)(0.03 + x)) gives 32.4x² + 4.24x − 0.0820 = 0, so x = 0.0171 (the other root makes A and B negative). [C] = 0.15 − 0.0171 = 0.13 mol/L.', null, null, { sf: 2 }),

num('tu9-3', 'h19', 'Cylinder "nitrogen dioxide" is really a mixture: N<sub>2</sub>O<sub>4</sub>(g) ⇌ 2NO<sub>2</sub>(g), with K<sub>c</sub> = 4.61 × 10⁻³ at 298 K. A 5.00 g sample is sealed in a 0.5 L flask at 298 K. What is the mole fraction of NO<sub>2</sub> at equilibrium? Molar masses: NO<sub>2</sub> 46.0055 g/mol, N<sub>2</sub>O<sub>4</sub> 92.011 g/mol. Give 3 significant figures.', '0.178',
  'Write K<sub>c</sub> in moles: K<sub>c</sub> = (n<sub>NO₂</sub>/V)²/(n<sub>N₂O₄</sub>/V), so n<sub>N₂O₄</sub> = n<sub>NO₂</sub>²/(K<sub>c</sub>V). Then the masses must add to 5.00 g.',
  'n<sub>N₂O₄</sub> = n<sub>NO₂</sub>²/(4.61 × 10⁻³ × 0.5) = n<sub>NO₂</sub>²/0.002305. Mass: 5.00 = 46.0055 n<sub>NO₂</sub> + 92.011 n<sub>NO₂</sub>²/0.002305, i.e. 39 918 n<sub>NO₂</sub>² + 46.0055 n<sub>NO₂</sub> − 5.00 = 0. The positive root is n<sub>NO₂</sub> = 0.0106 mol, so n<sub>N₂O₄</sub> = 0.0106²/0.002305 = 0.0490 mol. y<sub>NO₂</sub> = 0.0106/(0.0106 + 0.0490) = 0.178.', null, null, { sf: 3 }),

num('tu9-4', 'h20', '3NO(g) ⇌ N<sub>2</sub>O(g) + NO<sub>2</sub>(g) has K<sub>p</sub> = 1.8 × 10¹⁸ at 25 °C and 2.0 × 10¹¹ at 127 °C. Estimate K<sub>p</sub> at 254 °C. Use R = 8.314 J/(mol·K). Give 2 significant figures.', '2.5E6',
  'Use the van \'t Hoff equation twice: first with the two given points to find ΔH°, then from 127 °C to 254 °C. Work in kelvin.',
  'ln(K<sub>1</sub>/K<sub>2</sub>) = −(ΔH°/R)(1/T<sub>1</sub> − 1/T<sub>2</sub>). With T<sub>1</sub> = 298.15 K and T<sub>2</sub> = 400.15 K: ΔH° = −8.314 × ln(9.0 × 10⁶)/(1/298.15 − 1/400.15) = −1.56 × 10⁵ J/mol. Then K<sub>3</sub> = 2.0 × 10¹¹ × exp[−(ΔH°/R)(1/527.15 − 1/400.15)] = 2.5 × 10⁶.', null, null, { sf: 2 }),

mc('tu9-4b', 'h20', '3NO(g) ⇌ N<sub>2</sub>O(g) + NO<sub>2</sub>(g) has K<sub>p</sub> = 1.8 × 10¹⁸ at 25 °C and 2.0 × 10¹¹ at 127 °C. Is the forward reaction endothermic or exothermic?',
  ['Exothermic, because K falls as the temperature rises', 'Endothermic, because K falls as the temperature rises', 'Exothermic, because K is much larger than 1', 'You cannot tell without ΔS°'], 0,
  'Heating shifts an equilibrium in the endothermic direction. Here K drops from 10¹⁸ to 10¹¹ as T rises, so heating favours the reverse reaction, which makes the forward reaction exothermic (the van \'t Hoff ΔH° comes out at about −156 kJ/mol). The size of K says nothing about the sign of ΔH°.'),

draw('tu9-5', 'h20', 'label', 'CaCO<sub>3</sub>(s) ⇌ CaO(s) + CO<sub>2</sub>(g) is endothermic and sits at equilibrium in a closed tank at 1000 K. After each disturbance a new equilibrium forms, and all three substances are still present. Sort each statement into true or false.',
  { targets: [
      ['Shrinking the tank makes more CaCO<sub>3</sub>, but the final tank pressure is the same as before', 'True'],
      ['Injecting N<sub>2</sub> at constant volume and temperature makes more CaCO<sub>3</sub>, while P<sub>CO₂</sub> ends up the same as before', 'False'],
      ['Cooling the tank makes more CaCO<sub>3</sub>, but the final tank pressure is the same as before', 'False'],
      ['Enlarging the tank makes more CaO, but the final tank pressure is the same as before', 'True']],
    palette: ['True', 'False'] },
  'K<sub>p</sub> = P<sub>CO₂</sub> (solids drop out). Changing the volume shifts the reaction, but once it re-equilibrates P<sub>CO₂</sub> must again equal K<sub>p</sub>, which depends only on T: so shrinking makes CaCO<sub>3</sub> and enlarging makes CaO, with the same final pressure. N<sub>2</sub> at constant volume does not change P<sub>CO₂</sub>, so there is no shift at all. Cooling an endothermic reaction does favour CaCO<sub>3</sub>, but it also lowers K<sub>p</sub>, so the CO<sub>2</sub> pressure changes.'),

draw('tu9-6', 'h20', 'label', '3NO(g) ⇌ N<sub>2</sub>O(g) + NO<sub>2</sub>(g) is exothermic in the forward direction. Sort each statement into true or false.',
  { targets: [
      ['Adding NO at constant temperature and volume changes the value of K', 'False'],
      ['Raising the temperature at constant volume favours making N<sub>2</sub>O and NO<sub>2</sub>', 'False'],
      ['Adding an inert gas at constant temperature and volume leaves the equilibrium partial pressures unchanged', 'True'],
      ['Removing NO<sub>2</sub> at constant temperature immediately lowers Q but does not change K', 'True'],
      ['Shrinking the volume at constant temperature immediately lowers Q', 'True']],
    palette: ['True', 'False'] },
  'K changes only with temperature, so adding NO cannot change it. The forward reaction is exothermic, so heating favours the reverse reaction. An inert gas at constant volume leaves every partial pressure alone. NO<sub>2</sub> is in the numerator of Q, so removing it lowers Q. Shrinking the volume raises every concentration by the same factor; with Δn = 2 − 3 = −1, Q = [N<sub>2</sub>O][NO<sub>2</sub>]/[NO]³ is proportional to V, so it drops.'),

multi('tu9-7', 'h19', '2A(g) ⇌ B(g) has K<sub>c</sub> = 45.46 at 600. K. At equilibrium the total pressure is 27.08 bar and y<sub>B</sub> = 0.8181. The mixture is compressed to half its volume at constant temperature and reaches a new equilibrium. Use R = 0.08314 L·bar/(mol·K).', [
  { ask: 'What is [B] at the new equilibrium, in mol/L? Give 2 significant figures.', ans: '0.92', sf: 2, hint: 'Find K<sub>p</sub> and the starting partial pressures, double them for the compression, then set up an ICE table in bar.',
    why: 'K<sub>p</sub> = K<sub>c</sub>(RT)<sup>Δn</sup> = 45.46 × (0.08314 × 600.)<sup>−1</sup> = 0.9113. P<sub>B</sub> = 0.8181 × 27.08 = 22.15 bar and P<sub>A</sub> = 4.93 bar; halving V doubles them to 44.30 and 9.86 bar. Fewer gas moles on the right, so it shifts forward: 0.9113 = (44.30 + x)/(9.86 − 2x)², x = 1.39 bar (the other root makes P<sub>A</sub> negative). P<sub>B</sub> = 45.69 bar, so [B] = P/RT = 45.69/(0.08314 × 600.) = 0.92 mol/L.' },
  { ask: 'What is the total pressure at the new equilibrium, in bar? Give 2 significant figures.', ans: '53', sf: 2, hint: 'Add the final partial pressures of A and B.',
    why: 'P<sub>A</sub> = 9.86 − 2(1.39) = 7.08 bar, so P<sub>total</sub> = 45.69 + 7.08 = 53 bar.' }
])

]);
