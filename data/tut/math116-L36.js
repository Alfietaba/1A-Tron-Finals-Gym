/* MATH 116 · work, from Lecture 36 (Petcu's section, Dec 8): a chain, a long rope with and without a load, and a leaking bucket */
TUT('math116', null, [
num('l36-1', 'k24', 'A 10 m chain with a mass of 40 kg hangs from the top of a building. How much work is done lifting the whole chain to the top, in J? Use g = 9.81 m/s².', '1962',
  'The chain\'s density is 40/10 = 4 kg/m. After x metres are lifted, 10 − x metres still hang.',
  'Mass still hanging: 4(10 − x) = 40 − 4x kg, so F(x) = (40 − 4x)(9.81) N. W = ∫<sub>0</sub><sup>10</sup> (40 − 4x)(9.81) dx = 9.81[40x − 2x²] from 0 to 10 = 9.81(400 − 200) = 1962 J. (Shortcut: the chain\'s centre of mass rises 5 m, and 40 × 9.81 × 5 = 1962.)', null, null, { unit: 'J' }),
multi('l36-2', 'k24', 'A rope with density 3 kg/m hangs from the top of a 100 m tower to the ground. Write each amount of work as W = k·g joules and give k. x is how far the rope has been pulled up.', [
  { ask: 'Lifting the whole rope to the top. k = ?', ans: '15000',
    hint: 'After x metres, 100 − x metres hang: mass 300 − 3x.',
    why: 'W = ∫<sub>0</sub><sup>100</sup> (300 − 3x)g dx = g[300x − 1.5x²] from 0 to 100 = (30000 − 15000)g = 15000g.' },
  { ask: 'Lifting it only the first 50 m. k = ?', ans: '11250',
    hint: 'Same integrand, new upper limit.',
    why: '∫<sub>0</sub><sup>50</sup> (300 − 3x)g dx = (15000 − 3750)g = 11250g. That\'s 75% of the work for half the distance, because the rope is heaviest at the start.' },
  { ask: 'Lifting the whole rope with a 10 kg bag tied to the bottom end. k = ?', ans: '16000',
    hint: 'The bag\'s 10 kg is lifted the whole way: the mass is 300 − 3x + 10.',
    why: '∫<sub>0</sub><sup>100</sup> (310 − 3x)g dx = (31000 − 15000)g = 16000g, the rope\'s 15000g plus 10 kg × 100 m for the bag. (The lecture slide shows 310 + 3x here, a sign slip: the rope still gets lighter.)' },
  { ask: 'Same, but the bag falls off after the rope has been lifted 75 m. k = ?', ans: '15750',
    hint: 'Split at x = 75: (310 − 3x) before, (300 − 3x) after.',
    why: '∫<sub>0</sub><sup>75</sup> (310 − 3x)g dx + ∫<sub>75</sub><sup>100</sup> (300 − 3x)g dx = 14812.5g + 937.5g = 15750g: the rope\'s 15000g plus the bag lifted 75 m (750g).' }
]),
num('l36-3', 'k24', 'A 50 m rope with density 2 kg/m hangs into a well, tied to a 10 kg bucket that starts with 6 kg of water. Water leaks out at a constant rate, and 1 kg is left when the bucket reaches the top. How much work does it take to lift the bucket to the top, in J? Use g = 10 m/s².', '31750',
  'The bucket loses 5 kg over 50 m, so 0.1 kg per metre. Add the rope (100 − 2x), the bucket (10) and the water (6 − 0.1x).',
  'Total mass after x metres: (100 − 2x) + 10 + (6 − 0.1x) = 116 − 2.1x kg. W = ∫<sub>0</sub><sup>50</sup> (116 − 2.1x)(10) dx = [1160x − 10.5x²] from 0 to 50 = 58000 − 26250 = 31750 J.', null, null, { unit: 'J' })
]);
