/* MTE 100 extreme questions: one per unit, locked until that unit is 50% mastered.
   Facts come from the EGAD and DCAP material already used in data/mte100.js; numbers were recomputed in Python. */
XT('mte100', [
mc('x-d1', 'd1', 'A self-balancing delivery robot has a chassis, wheels and a gearbox; two hub motors; an IMU; a microcontroller running a balance loop; a touchscreen for the customer; and a cellular modem that talks to the dispatch server. Which grouping matches lecture\'s Move, Interact, Control and Connect?',
  ['Move: chassis, wheels, gearbox. Interact: hub motors, IMU. Control: microcontroller and its code. Connect: touchscreen, modem',
   'Move: hub motors, wheels, gearbox. Interact: IMU, touchscreen. Control: microcontroller. Connect: modem',
   'Move: chassis, wheels. Interact: IMU. Control: hub motors, microcontroller. Connect: touchscreen, modem',
   'Move: chassis, wheels, hub motors. Interact: IMU, modem. Control: the balance code. Connect: touchscreen'], 0,
  'Move is the mechanical side (chassis, wheels, gearbox). Interact is sensors and actuators, so the IMU and the hub motors (actuators change the world). Control is computers and logic. Connect is the human and machine interfaces: the touchscreen for people and the modem for the server.'),
multi('x-d2', 'd2', 'A decision matrix uses raw weights cost 5, mass 3 and reliability 2, normalized so they add to 1. Out of 10, design A scores 6, 9, 7; design B scores 9, 5, 5; design C scores 7, 7, 8 (cost, mass, reliability).', [
  { ask: 'What is the normalized weight of cost?', ans: '0.5', hint: 'Divide each raw weight by their total.', why: '5/(5 + 3 + 2) = 0.5. Mass gets 0.3 and reliability 0.2.' },
  { ask: 'What is the weighted score of the winning design?', ans: '7.2', hint: 'Score = Σ weight × rating for each design.', why: 'A = 0.5(6) + 0.3(9) + 0.2(7) = 7.1, B = 4.5 + 1.5 + 1.0 = 7.0, C = 3.5 + 2.1 + 1.6 = 7.2. C wins.' },
  { ask: 'Keep the other raw weights. What is the smallest whole-number raw weight for mass that makes A the winner?', ans: '4', hint: 'With mass weight m, compare 44 + 9m (A) against 51 + 7m (C) and 55 + 5m (B), all over 7 + m.', why: 'A beats C when 9m − 7m &gt; 51 − 44, so m &gt; 3.5, and beats B when m &gt; 2.75. At m = 3.5 A and C tie, so the smallest whole number is 4 (A 7.27 vs C 7.18). A close result like this is why you check how sensitive the choice is to the weights.' }
]),
mc('x-d3', 'd3', 'Your calculations show that a cheaper anchor bolt the client wants is under-strength for a public pedestrian bridge. Your manager backs the client to keep the contract, and a colleague offers to approve it for you. Which response follows the Code of Ethics hierarchy?',
  ['Refuse to approve it, explain the safety risk in writing to your manager and the client, and if they go ahead anyway, report it to the proper authority',
   'Approve it, since your employer and client outrank you and they both agree, but keep your calculations on file',
   'Let your colleague approve it, since your own interests are at the bottom of the hierarchy',
   'Approve it with a note of concern, because public welfare only outranks the employer once the bridge is open'], 0,
  'Public welfare sits at the top, above the employer, the client, colleagues and yourself. Here the employer and client agree with each other, but both conflict with public safety, so safety wins. Raise it in writing first, and go to the authorities if it is not fixed. Passing the approval to someone else does not remove the danger.'),
multi('x-d4', 'd4', 'A cube with 50 mm edges is sketched in isometric at full size along the axes, with one axis vertical.', [
  { ask: 'What angle do the two receding axes make with the horizontal, in degrees?', ans: '30', hint: 'The three isometric axes are 120° apart and one is vertical.', why: 'The vertical axis is at 90°; the other two are 120° away from it, at 90° ± 120°, which is 30° above the horizontal on each side.' },
  { ask: 'How wide is the sketch from its leftmost to its rightmost point, in mm? Give 3 significant figures.', ans: '86.6', tol: 6e-4, hint: 'Each receding edge reaches 50 cos 30° sideways.', why: '2 × 50 cos 30° = 50√3 = 86.6 mm.' },
  { ask: 'How tall is the sketch from its lowest to its highest point, in mm?', ans: '100', hint: 'The vertical edge, plus how far the receding edges rise.', why: 'The lowest point is the bottom of the front vertical edge and the highest is the back top corner: 50 + 2 × 50 sin 30° = 50 + 50 = 100 mm.' }
]),
draw('x-d5', 'd5', 'grid', 'This block has a raised step on its left half and a pocket cut into the middle that runs partly under the step. Using the pictorial, front and top views, draw the <b>right side view</b> with hidden lines.',
  { vox: [['####', '####', '####'], ['####', '#..#', '####'], ['##..', '##..', '##..']], view: 'right', show: ['iso', 'front', 'top'], hint: 'In the right side view the front is on the left. The step is behind the lower right half, and the pocket is inside the part, so its edges are hidden.' },
  'From the right the outline is a full 3 by 3 square, because the step on the left runs the whole depth. The top of the lower block meets the step\'s right face one unit down from the top, which is a visible horizontal line. The pocket is the middle unit of depth at the middle height, entirely behind solid material, so its edges are hidden lines.'),
mc('x-d6', 'd6', 'A checker marks up a drawing. Which list contains ONLY real errors?',
  ['Hidden lines drawn at 0.60 mm; a hole size changed with no new entry in the revision column; the title block in the top-left corner',
   'Centerlines drawn at 0.05 mm; the title block in the bottom-right corner; the cutting plane line drawn at 0.80 mm',
   'Object lines drawn at 0.60 mm; a fillet that is tangent to both faces it joins; a bill of materials that lists quantities',
   'Hidden lines drawn at 0.30 mm; a chamfer drawn as a rounded edge; a revision column that lists dates and approvals'], 0,
  'Hidden lines should be 0.30 mm (0.60 mm is object-line weight), every change must be recorded in the revision column, and the title block goes bottom right. The second and third lists are all correct practice. The fourth mixes two correct items with one error (a rounded edge is a fillet, not a chamfer).'),
multi('x-d7', 'd7', 'Four holes sit in a row. Hole 1 is 25 mm from the left edge and each next hole is 25 mm further on. Every dimension on the drawing has a tolerance of ±0.1 mm.', [
  { ask: 'With chain dimensioning (edge to hole 1, then hole to hole), what is the largest possible distance from the left edge to hole 4, in mm?', ans: '100.4', hint: 'Four dimensions are stacked, and each can be 0.1 mm long.', why: '4 × 25.1 = 100.4 mm. The tolerances add up along the chain.' },
  { ask: 'With baseline dimensioning (every hole from the left edge), what is the largest possible distance from hole 2 to hole 3, in mm?', ans: '25.2', hint: 'That spacing is the difference of two baseline dimensions: 75 ± 0.1 minus 50 ± 0.1.', why: '75.1 − 49.9 = 25.2 mm. Baseline dimensioning protects each hole\'s distance from the edge, but the spacing between two holes can vary twice as much.' },
  { ask: 'With baseline dimensioning, what is the largest possible distance from the left edge to hole 4, in mm?', ans: '100.1', hint: 'Hole 4 now has its own dimension from the edge.', why: '100 + 0.1 = 100.1 mm, so no build-up. Pick chain dimensions when the hole-to-hole spacing matters most, and baseline when each hole\'s position from the datum matters.' }
]),
mc('x-d8', 'd8', 'You draw a half section of a symmetric hub. The cutting plane passes lengthwise through a 6 mm thick rib, and in the assembly the hub sits against a housing that is also cut. Which drawing follows every convention?',
  ['The rib is left unhatched, the hub is hatched at 90° to the housing, neither half shows hidden lines, and a centerline splits the halves',
   'The rib is hatched like the rest of the hub, the hub hatching matches the housing\'s direction, and the unsectioned half shows hidden lines',
   'The rib is left unhatched, the hub and housing are hatched in the same direction so they look uniform, and a thick object line splits the halves',
   'The rib is left unhatched, the hub is hatched opposite to the housing, the unsectioned half shows hidden lines, and a cutting plane line splits the halves'], 0,
  'Thin ribs cut lengthwise are not hatched, so the part does not look solid. Adjacent parts are hatched in opposite directions, ideally at 90°. In a half section neither half shows hidden lines, because the cut half already shows the inside, and a centerline divides the two halves.'),
multi('x-d9', 'd9', 'Threads and engagement.', [
  { ask: 'How many full turns does an M12 × 1.75 screw need to advance 21 mm?', ans: '12', hint: 'Single-start metric thread: each turn advances one pitch.', why: '21/1.75 = 12 turns.' },
  { ask: 'How far does a 1/4-20 UNC screw advance in 15 turns, in inches?', ans: '0.75', hint: '20 threads per inch, so each turn is 1/20 in.', why: '15/20 = 0.75 in.' },
  { ask: 'A 5/16-18 UNC screw must engage at least 1.5 times its nominal diameter in an aluminium part. How many full turns does that take?', ans: '9', hint: 'Find the length first, then multiply by threads per inch, and round up to a whole turn.', why: '1.5 × 5/16 = 0.46875 in. 0.46875 × 18 = 8.44 turns, so 8 full turns are not enough and you need 9.' }
]),
multi('x-d11', 'd11', 'Fits and stack-up.', [
  { ask: 'A hole is 25.000 to 25.021 mm and its shaft is 24.980 to 24.993 mm. What is the maximum clearance, in mm?', ans: '0.041', hint: 'Largest hole minus smallest shaft.', why: '25.021 − 24.980 = 0.041 mm. The minimum clearance is 25.000 − 24.993 = 0.007 mm, which is positive, so this is a clearance fit.' },
  { ask: 'Three parts, 20.0 ± 0.1, 15.0 ± 0.05 and 10.0 ± 0.08 mm long, go end to end into a slot 45.5 +0.1/−0.0 mm long. What is the smallest worst-case gap left over, in mm?', ans: '0.27', hint: 'Smallest slot minus the largest possible stack.', why: 'Largest stack = 20.1 + 15.05 + 10.08 = 45.23 mm, and the smallest slot is 45.5 mm, so the gap is 0.27 mm. It is always positive, so the parts always fit.' },
  { ask: 'What is the largest worst-case gap, in mm?', ans: '0.83', hint: 'Largest slot minus the smallest stack.', why: '45.6 − (19.9 + 14.95 + 9.92) = 45.6 − 44.77 = 0.83 mm.' }
]),
multi('x-d12', 'd12', 'A hole is toleranced Ø10.00 to Ø10.20 mm with a position tolerance of Ø0.15 at MMC. A mating pin is Ø9.70 to Ø9.80 mm with a position tolerance of Ø0.05 at MMC.', [
  { ask: 'What is the hole\'s virtual condition, in mm?', ans: '9.85', hint: 'For an internal feature, virtual condition = MMC − the geometric tolerance at MMC. A hole is at MMC when it is smallest.', why: '10.00 − 0.15 = 9.85 mm. This is the smallest opening the hole can ever present.' },
  { ask: 'What is the pin\'s virtual condition, in mm?', ans: '9.85', hint: 'For an external feature, virtual condition = MMC + the tolerance. A pin is at MMC when it is largest.', why: '9.80 + 0.05 = 9.85 mm. It equals the hole\'s, so in the worst case they just fit, with zero allowance, and they always assemble.' },
  { ask: 'A hole is made at Ø10.12 mm. How large is its position tolerance zone now, in mm?', ans: '0.27', hint: 'Bonus tolerance = how far the hole has moved away from MMC.', why: '0.15 + (10.12 − 10.00) = 0.27 mm.' }
]),
mc('x-d13', 'd13', 'A motor shaft drives a helical gear. The gear slips on the shaft under torque, the shaft creeps sideways, and the nut holding the gear works loose from vibration. Which set of changes fixes all three?',
  ['A key between gear and shaft, a bearing that carries axial as well as radial load (such as a tapered roller), and a lock washer or locknut',
   'A flat washer under the nut, a deep groove ball bearing, and a tighter press fit instead of the key',
   'A rigid coupling at the gear, a plain bushing, and a longer bolt with a flat washer',
   'A key between gear and shaft, a deep groove ball bearing because helical gears load the shaft only radially, and a flat washer'], 0,
  'A key makes the gear turn with its shaft so torque gets through. Helical gears push the shaft axially, so the bearing must take thrust as well as radial load. Flat washers only spread load; lock washers or locknuts are the ones that resist vibration loosening.'),
multi('x-d14', 'd14', 'A motor at 3000 rpm and 0.20 N·m drives a 12-tooth pinion meshed with a 36-tooth gear. A 15-tooth gear on the same shaft as the 36 drives a 30-tooth idler, which drives a 45-tooth output gear. Assume no losses.', [
  { ask: 'What is the output speed, in rpm? Give 4 significant figures.', ans: '333.3', tol: 3e-4, hint: 'Multiply the stage ratios. The idler\'s teeth cancel out.', why: 'Stage 1: 36/12 = 3. Stage 2: 45/15 = 3 (the 30-tooth idler drops out). Total 9, so 3000/9 = 333.3 rpm.' },
  { ask: 'What is the output torque, in N·m?', ans: '1.8', hint: 'With no losses, power is the same, so torque goes up by the same ratio that speed goes down.', why: '0.20 × 9 = 1.80 N·m.' },
  { ask: 'The first stage is replaced with a single-start worm and a 36-tooth worm wheel. What is the new output speed, in rpm? Give 4 significant figures.', ans: '27.78', tol: 4e-4, hint: 'A single-start worm advances the wheel one tooth per turn.', why: 'The worm stage is 36 : 1, so 3000/36 × 15/45 = 27.78 rpm.' }
]),
multi('x-d15', 'd15', 'A DC motor has a straight-line torque-speed curve: 0.80 N·m stall torque and 400 rad/s no-load speed at its full 12 V.', [
  { ask: 'At full voltage, how fast does it turn while carrying a 0.30 N·m load, in rad/s?', ans: '250', hint: 'Speed falls in a straight line from no-load speed (zero torque) to zero at stall torque.', why: 'ω = 400(1 − 0.30/0.80) = 250 rad/s.' },
  { ask: 'What mechanical power does it give at that point, in W?', ans: '75', hint: 'P = Tω.', why: '0.30 × 250 = 75 W.' },
  { ask: 'Now it is driven with PWM at a 60% duty cycle. Both the stall torque and the no-load speed scale with the average voltage. How fast does it turn with the same 0.30 N·m load, in rad/s?', ans: '90', hint: 'Average voltage is 60% of 12 V, so the new curve runs from 0.48 N·m stall to 240 rad/s no-load.', why: 'ω = 240(1 − 0.30/0.48) = 240(0.375) = 90 rad/s. Speed drops much more than 60%, because the same load is now a larger fraction of the weaker stall torque.' }
]),
multi('x-d16', 'd16', 'A temperature sensor outputs 0.50 V at 0 °C and 4.50 V at 100 °C, in a straight line. A 10-bit analog-to-digital converter reads it over 0 to 5 V (1024 steps).', [
  { ask: 'The sensor reads 2.30 V. What is the temperature, in °C?', ans: '45', hint: 'Sensitivity = (4.50 − 0.50)/100 = 0.040 V/°C.', why: '(2.30 − 0.50)/0.040 = 45 °C.' },
  { ask: 'What is the smallest temperature change the converter can show, in °C? Give 3 significant figures.', ans: '0.122', tol: 1e-3, hint: 'One step is 5/1024 V. Convert that voltage to °C.', why: '5/1024 = 4.88 mV per step, and 4.88 mV ÷ 40 mV/°C = 0.122 °C. That is the resolution of the whole system.' },
  { ask: 'The converter returns count 512. What temperature is that, in °C?', ans: '50', hint: 'Count 512 is 512 × 5/1024 V.', why: '512 × 5/1024 = 2.50 V, and (2.50 − 0.50)/0.040 = 50 °C.' }
]),
multi('x-d17', 'd17', 'A (3 days) starts the project. B (5 days) and C (2 days) both need A. D (4 days) needs C. E (3 days) needs both B and D. F (2 days) needs D. The project ends when every task is done.', [
  { ask: 'What is the shortest time to finish the project, in days?', ans: '12', hint: 'Find the earliest finish of each task: the latest of its prerequisites, plus its own duration.', why: 'A ends at 3, B at 8, C at 5, D at 9, E at max(8, 9) + 3 = 12 and F at 11. The critical path is A–C–D–E: 12 days.' },
  { ask: 'How many days of slack does task B have?', ans: '1', hint: 'B can finish as late as E\'s latest start without delaying the project.', why: 'E must start by day 9, and B can finish by day 8 at the earliest, so B has 1 day of slack. (F also has 1 day.)' },
  { ask: 'B runs 3 days longer than planned. What is the new shortest time to finish, in days?', ans: '14', hint: 'B only had 1 day of slack.', why: 'B now ends at day 11, so E starts at 11 and ends at 14. B–E has become the critical path.' }
]),
multi('x-d18', 'd18', 'Degrees of freedom in a SolidWorks assembly. A free part has 6.', [
  { ask: 'A shaft gets a concentric mate with a hole in a fixed housing. How many degrees of freedom does the shaft have left?', ans: '2', hint: 'Concentric keeps the axes together. What can the shaft still do along and about that axis?', why: 'It can still slide along the axis and spin about it: 2 degrees of freedom. The concentric mate removed the other 4.' },
  { ask: 'A coincident mate now holds the shaft\'s shoulder face against the housing face. How many degrees of freedom are left?', ans: '1', hint: 'The shoulder stops sliding along the axis but does not stop spinning.', why: 'Only the spin about the axis is left, which is what you want for a shaft in a bearing.' },
  { ask: 'Separately, a block has just one coincident mate holding its bottom face on a fixed plane. How many degrees of freedom does it have?', ans: '3', hint: 'It can slide in two directions in the plane and spin about one axis.', why: 'Face-to-face coincident removes one translation (lifting off) and two rotations (tipping), leaving 2 translations and 1 rotation: 3.' }
]),
mc('x-d19', 'd19', 'A kettle redesign team proposes four changes. Which one is universal design, rather than human factors, design for manufacturing or modular design?',
  ['A large lever lid button, a high-contrast gauge with raised markings, and a base that works from any angle, so people with weak hands, low vision or either hand dominance use the same kettle',
   'A handle sculpted to the median adult hand so the most typical users find it comfortable',
   'Moulding the body and spout as one part with a snap-fit lid, cutting the part count from 14 to 6',
   'A swappable heating base so one body can be sold for three different power standards'], 0,
  'Universal design serves the widest range of people with one product, from the start, with no special version. Fitting the median hand is human factors (and leaves out many users), cutting part count is DFM, and swappable bases are modular design.')
]);
