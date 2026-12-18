import { buildSubjectQuestions } from './questionBuilder.js';

const CLASS10_TRACK = ['Class 10'];

// 1. Class 10 Mathematics (14 Chapters × 5 MCQs = 70 MCQs)
const CLASS10_MATHS = buildSubjectQuestions('c10_m', CLASS10_TRACK, 'Maths', [
  [
    'Real Numbers',
    [
      ['The HCF of 96 and 404 is:', ['2', '4', '8', '12'], 1, '96 = 2⁵ × 3 and 404 = 2² × 101, so HCF = 2² = 4.'],
      ['If two positive integers a and b are written as a = x³y² and b = xy³ (x, y are prime numbers), then HCF(a, b) is:', ['xy', 'xy²', 'x³y³', 'x²y²'], 1, 'Take the lowest powers of common primes x and y: min(3,1) = 1, min(2,3) = 2 ⇒ xy².'],
      ['The product of a non-zero rational and an irrational number is always:', ['Rational', 'Irrational', 'One', 'Zero'], 1, 'Product of any non-zero rational number and an irrational number is always irrational.'],
      ['The exponent of 2 in the prime factorisation of 144 is:', ['2', '3', '4', '5'], 2, '144 = 16 × 9 = 2⁴ × 3², so the exponent of 2 is 4.'],
      ['If HCF(26, 169) = 13, then LCM(26, 169) is:', ['26', '52', '338', '13'], 2, 'LCM = (26 × 169) / 13 = 2 × 169 = 338.'],
    ],
  ],
  [
    'Polynomials',
    [
      ['The zeroes of the quadratic polynomial x² + 7x + 10 are:', ['2, 5', '−2, 5', '−2, −5', '2, −5'], 2, 'x² + 7x + 10 = (x + 2)(x + 5) = 0 gives x = −2, −5.'],
      ['If α and β are zeroes of 2x² − 5x + 7, then the sum of zeroes (α + β) is:', ['5/2', '−5/2', '7/2', '−7/2'], 0, 'Sum of zeroes = −b/a = −(−5)/2 = 5/2.'],
      ['A quadratic polynomial whose sum and product of zeroes are −3 and 2 respectively is:', ['x² + 3x + 2', 'x² − 3x + 2', 'x² + 3x − 2', 'x² − 3x − 2'], 0, 'x² − (sum)x + product = x² − (−3)x + 2 = x² + 3x + 2.'],
      ['If one zero of the polynomial (k − 1)x² + kx + 1 is −3, then the value of k is:', ['4/3', '−4/3', '2/3', '−2/3'], 0, '(k − 1)(9) + k(−3) + 1 = 0 ⇒ 6k − 8 = 0 ⇒ k = 4/3.'],
      ['The maximum number of zeroes a quadratic polynomial can have is:', ['0', '1', '2', '3'], 2, 'A degree-2 polynomial has at most 2 real zeroes.'],
    ],
  ],
  [
    'Pair of Linear Equations in Two Variables',
    [
      ['The pair of equations x + 2y + 5 = 0 and −3x − 6y + 1 = 0 has:', ['Unique solution', 'Exactly two solutions', 'Infinitely many solutions', 'No solution'], 3, 'a₁/a₂ = 1/(−3) = b₁/b₂ = 2/(−6) ≠ c₁/c₂ = 5/1 ⇒ parallel lines, no solution.'],
      ['If the lines given by 3x + 2ky = 2 and 2x + 5y + 1 = 0 are parallel, then the value of k is:', ['−5/4', '2/5', '15/4', '3/2'], 2, '3/2 = 2k/5 ⇒ 4k = 15 ⇒ k = 15/4.'],
      ['The value of c for which the pair of equations cx − y = 2 and 6x − 2y = 3 will have infinitely many solutions is:', ['3', '−3', '−12', 'No value'], 3, 'b₁/b₂ = (−1)/(−2) = 1/2 whereas c₁/c₂ = 2/3; since 1/2 ≠ 2/3, no value of c makes them coincident.'],
      ['Graphically, the pair of equations 6x − 3y + 10 = 0 and 2x − y + 9 = 0 represents two lines which are:', ['Intersecting at one point', 'Parallel', 'Coincident', 'Perpendicular'], 1, '6/2 = (−3)/(−1) = 3 ≠ 10/9 ⇒ lines are parallel.'],
      ['If x = a and y = b is the solution of x − y = 2 and x + y = 4, then (a, b) is:', ['(3, 5)', '(5, 3)', '(3, 1)', '(−1, −3)'], 2, 'Adding equations: 2x = 6 ⇒ x = 3, y = 1.'],
    ],
  ],
  [
    'Quadratic Equations',
    [
      ['The discriminant of the quadratic equation 2x² − 4x + 3 = 0 is:', ['−8', '8', '16', '0'], 0, 'D = b² − 4ac = (−4)² − 4(2)(3) = 16 − 24 = −8.'],
      ['The values of k for which the quadratic equation 2x² + kx + 3 = 0 has two equal real roots are:', ['±2√6', '±√6', '±4', '±6'], 0, 'D = k² − 4(2)(3) = 0 ⇒ k² = 24 ⇒ k = ±2√6.'],
      ['Which of the following is a quadratic equation?', ['x² + 2x + 1 = (4 − x)² + 3', '−2x² = (5 − x)(2x − 2/5)', '(k + 1)x² + 3x = 7 (k = −1)', 'x³ − x² = (x − 1)³'], 3, 'Expanding (x − 1)³ cancels x³, leaving 2x² − 3x + 1 = 0, a genuine quadratic equation.'],
      ['The roots of the quadratic equation x² − 3x − 10 = 0 are:', ['5, −2', '−5, 2', '5, 2', '−5, −2'], 0, 'x² − 3x − 10 = (x − 5)(x + 2) = 0 ⇒ x = 5, −2.'],
      ['If a quadratic equation has D > 0, then its roots are:', ['Real and equal', 'Two distinct real roots', 'No real roots', 'Imaginary'], 1, 'When discriminant D > 0, a quadratic equation has two distinct real roots.'],
    ],
  ],
  [
    'Arithmetic Progressions',
    [
      ['The 30th term of the AP: 10, 7, 4, … is:', ['97', '77', '−77', '−87'], 2, 'a₃₀ = 10 + 29(−3) = 10 − 87 = −77.'],
      ['The common difference of the AP whose nth term is aₙ = 3n + 7 is:', ['3', '7', '10', '4'], 0, 'a₂ − a₁ = 13 − 10 = 3.'],
      ['The sum of the first 16 terms of the AP: 10, 6, 2, … is:', ['−320', '320', '−352', '−400'], 0, 'S₁₆ = (16/2)[2(10) + 15(−4)] = 8(20 − 60) = −320.'],
      ['Which term of the AP: 21, 42, 63, 84, … is 210?', ['9th', '10th', '11th', '12th'], 1, '21 + (n − 1)(21) = 21n = 210 ⇒ n = 10th term.'],
      ['If k, 2k − 1, and 2k + 1 are three consecutive terms of an AP, then the value of k is:', ['2', '3', '−3', '5'], 1, '2(2k − 1) = k + (2k + 1) ⇒ 4k − 2 = 3k + 1 ⇒ k = 3.'],
    ],
  ],
  [
    'Triangles',
    [
      ['In ΔABC, DE ∥ BC. If AD = 1.5 cm, DB = 3 cm, and AE = 1 cm, then EC is:', ['1.5 cm', '2 cm', '2.5 cm', '3 cm'], 1, 'By Basic Proportionality Theorem, AD/DB = AE/EC ⇒ 1.5/3 = 1/EC ⇒ EC = 2 cm.'],
      ['If ΔABC ~ ΔDEF, AB = 4 cm, DE = 6 cm, EF = 9 cm, and FD = 12 cm, then the perimeter of ΔABC is:', ['18 cm', '20 cm', '22 cm', '24 cm'], 0, 'Ratio AB/DE = 4/6 = 2/3. Perimeter(ΔDEF) = 6 + 9 + 12 = 27 ⇒ Perimeter(ΔABC) = (2/3) × 27 = 18 cm.'],
      ['Two equilateral triangles are always:', ['Congruent', 'Similar', 'Equal in area', 'None'], 1, 'All angles are 60° in any equilateral triangle, so any two are AAA-similar.'],
      ['A vertical pole of length 6 m casts a shadow 4 m long and a tower casts a shadow 28 m long. The height of the tower is:', ['40 m', '42 m', '36 m', '48 m'], 1, 'By similar triangles, 6/4 = h/28 ⇒ h = 42 m.'],
      ['If in triangles ABC and DEF, AB/DE = BC/FD, then they will be similar when:', ['∠B = ∠E', '∠A = ∠D', '∠B = ∠D', '∠A = ∠F'], 2, 'For SAS similarity, included angles between proportional sides (∠B and ∠D) must be equal.'],
    ],
  ],
  [
    'Coordinate Geometry',
    [
      ['The distance of the point P(−6, 8) from the origin is:', ['8', '2√7', '10', '6'], 2, '√((−6)² + 8²) = √100 = 10.'],
      ['The midpoint of the line segment joining A(−2, 8) and B(−6, −4) is:', ['(−4, 2)', '(4, 2)', '(−4, −2)', '(2, 6)'], 0, '((−2 − 6)/2, (8 − 4)/2) = (−4, 2).'],
      ['The distance between the points (0, 6) and (0, −2) is:', ['6', '8', '4', '2'], 1, '|6 − (−2)| = 8.'],
      ['The x-axis divides the line segment joining A(1, −5) and B(−4, 5) in the ratio:', ['1 : 1', '1 : 2', '2 : 1', '3 : 2'], 0, 'y = 0 = (5k − 5)/(k + 1) ⇒ k = 1, ratio 1 : 1.'],
      ['The perpendicular distance of the point P(3, 4) from the x-axis is:', ['3', '4', '5', '7'], 1, 'Distance from x-axis equals |y-coordinate| = 4.'],
    ],
  ],
  [
    'Introduction to Trigonometry',
    [
      ['The value of 9 sec² A − 9 tan² A is:', ['1', '9', '8', '0'], 1, '9(sec² A − tan² A) = 9(1) = 9.'],
      ['If sin A = 3/5, then the value of cos A is:', ['4/5', '3/4', '5/4', '5/3'], 0, 'cos A = √(1 − sin² A) = √(1 − 9/25) = 4/5.'],
      ['The value of (2 tan 30°) / (1 + tan² 30°) is equal to:', ['sin 60°', 'cos 60°', 'tan 60°', 'sin 30°'], 0, 'sin 2θ identity gives sin 60° = √3/2.'],
      ['If sin 2A = 2 sin A, then the value of A is:', ['0°', '30°', '45°', '60°'], 0, 'At A = 0°, sin 0° = 0 = 2 sin 0°.'],
      ['The value of (1 − tan² 45°) / (1 + tan² 45°) is:', ['tan 90°', '1', 'sin 45°', '0'], 3, 'Since tan 45° = 1, numerator 1 − 1 = 0 ⇒ 0.'],
    ],
  ],
  [
    'Some Applications of Trigonometry',
    [
      ['If the length of the shadow of a tower is √3 times its height, then the angle of elevation of the sun is:', ['30°', '45°', '60°', '90°'], 0, 'tan θ = h/(√3 h) = 1/√3 ⇒ θ = 30°.'],
      ['A ladder reaches a wall making 60° with the ground and its foot is 15 m away from the wall; the length of the ladder is:', ['15 m', '30 m', '15√3 m', '15√2 m'], 1, 'cos 60° = 15 / L ⇒ 1/2 = 15 / L ⇒ L = 30 m.'],
      ['The angle of elevation of the top of a tower from a point 30 m away from its foot is 30°. The height of the tower is:', ['10√3 m', '30√3 m', '15 m', '10 m'], 0, 'h = 30 tan 30° = 30/√3 = 10√3 m.'],
      ['When the height of a pole and the length of its shadow are equal, the angle of elevation of the sun is:', ['30°', '45°', '60°', '90°'], 1, 'tan θ = h/h = 1 ⇒ θ = 45°.'],
      ['The angle formed by the line of sight with the horizontal when the object is below the horizontal level is called:', ['Angle of elevation', 'Angle of depression', 'Right angle', 'Reflex angle'], 1, 'Looking down from horizontal forms the angle of depression.'],
    ],
  ],
  [
    'Circles',
    [
      ['How many tangents can a circle have?', ['1', '2', '4', 'Infinitely many'], 3, 'Every point on the circle has a unique tangent, so infinitely many tangents exist.'],
      ['A tangent PQ at a point P of a circle of radius 5 cm meets a line through centre O at Q such that OQ = 12 cm. Length PQ is:', ['12 cm', '13 cm', '8.5 cm', '√119 cm'], 3, 'PQ = √(OQ² − OP²) = √(144 − 25) = √119 cm.'],
      ['The angle between two tangents drawn from an external point P to a circle with centre O is 80°, then ∠POA is:', ['50°', '60°', '70°', '80°'], 0, '∠APO = 40° and ∠OAP = 90° ⇒ ∠POA = 180° − 130° = 50°.'],
      ['The maximum number of parallel tangents a circle can have is:', ['1', '2', '3', 'Infinite'], 1, 'At most 2 tangents can be parallel to each other (at opposite ends of a diameter).'],
      ['Two concentric circles have radii 5 cm and 3 cm. The length of the chord of the larger circle touching the smaller circle is:', ['4 cm', '6 cm', '8 cm', '10 cm'], 2, 'Half-chord = √(5² − 3²) = 4 cm ⇒ total chord length = 8 cm.'],
    ],
  ],
  [
    'Areas Related to Circles',
    [
      ['The area of a sector of angle p (in degrees) of a circle with radius R is:', ['(p/180) × 2πR', '(p/180) × πR²', '(p/360) × 2πR', '(p/720) × 2πR²'], 3, '(p/720) × 2πR² simplifies to (p/360) × πR², the standard sector area formula.'],
      ['If the perimeter and the area of a circle are numerically equal, then the radius of the circle is:', ['2 units', 'π units', '4 units', '7 units'], 0, '2πr = πr² ⇒ r = 2 units.'],
      ['The area of a quadrant of a circle whose circumference is 22 cm is:', ['77/2 cm²', '77/4 cm²', '77/8 cm²', '154 cm²'], 2, '2πr = 22 ⇒ r = 7/2 cm. Quadrant area = (1/4)(22/7)(7/2)² = 77/8 cm².'],
      ['The angle swept by the minute hand of a clock in 5 minutes is:', ['15°', '30°', '45°', '60°'], 1, 'Minute hand sweeps 360° in 60 min (6°/min) ⇒ 5 × 6° = 30°.'],
      ['The length of an arc of a sector of angle θ and radius r is:', ['(θ/360) × 2πr', '(θ/360) × πr²', '(θ/180) × πr²', '2πr'], 0, 'Arc length is (θ/360°) fraction of circumference 2πr.'],
    ],
  ],
  [
    'Surface Areas and Volumes',
    [
      ['The total surface area of a solid hemisphere of radius r is:', ['2πr²', '3πr²', '4πr²', '(2/3)πr³'], 1, 'TSA = curved surface (2πr²) + flat circular base (πr²) = 3πr².'],
      ['Two cubes each of volume 64 cm³ are joined end to end. The surface area of the resulting cuboid is:', ['128 cm²', '144 cm²', '160 cm²', '192 cm²'], 2, 'Cube side a = 4 cm; cuboid dimensions 8 × 4 × 4 cm ⇒ TSA = 2(32 + 16 + 32) = 160 cm².'],
      ['The volume of a cone of radius r and height h is:', ['πr²h', '(1/3)πr²h', '(2/3)πr²h', '(4/3)πr²h'], 1, 'Volume of a cone is one-third of a cylinder of the same base and height.'],
      ['A cylindrical pencil sharpened at one edge is the combination of:', ['Cone and cylinder', 'Hemisphere and cylinder', 'Two cylinders', 'Cube and cone'], 0, 'A sharpened tip forms a cone attached to a cylindrical shaft.'],
      ['If the radius of a sphere is doubled, its volume becomes:', ['2 times', '4 times', '6 times', '8 times'], 3, 'V ∝ r³, so doubling r gives 2³ = 8 times the volume.'],
    ],
  ],
  [
    'Statistics',
    [
      ['The empirical relationship between Mean, Median, and Mode is:', ['Mode = 3 Median − 2 Mean', 'Mode = 2 Median − 3 Mean', 'Median = 3 Mode − 2 Mean', 'Mean = 3 Median − 2 Mode'], 0, 'Standard empirical formula: Mode = 3 Median − 2 Mean.'],
      ['If the Mean is 26 and Median is 27, then the Mode is:', ['28', '29', '30', '25'], 1, 'Mode = 3(27) − 2(26) = 81 − 52 = 29.'],
      ['The class mark of the class interval 10–25 is:', ['15', '17.5', '18', '35'], 1, 'Class mark = (10 + 25)/2 = 17.5.'],
      ['Construction of a cumulative frequency table is useful in determining the:', ['Mean', 'Median', 'Mode', 'All of these'], 1, 'Cumulative frequency (cf) identifies the median class for grouped data.'],
      ['In the Step-Deviation formula x̄ = a + h × (∑fᵢuᵢ / ∑fᵢ), uᵢ equals:', ['(xᵢ − a)/h', '(a − xᵢ)/h', 'xᵢ − a', 'h(xᵢ − a)'], 0, 'Step-deviation uᵢ = (xᵢ − a)/h scales deviations by class width h.'],
    ],
  ],
  [
    'Probability',
    [
      ['Which of the following cannot be the probability of an event?', ['2/3', '−1.5', '15%', '0.7'], 1, 'Probability always lies between 0 and 1 inclusive, never negative.'],
      ["If P(E) = 0.05, what is the probability of 'not E'?", ['0.05', '0.90', '0.95', '0.50'], 2, 'P(not E) = 1 − 0.05 = 0.95.'],
      ['The probability of getting a red face card from a well-shuffled deck of 52 cards is:', ['3/26', '1/26', '3/13', '1/13'], 0, 'There are 6 red face cards (J, Q, K of Hearts & Diamonds): 6/52 = 3/26.'],
      ['A die is thrown once. The probability of getting a prime number is:', ['1/6', '1/3', '1/2', '2/3'], 2, 'Prime faces on a die are {2, 3, 5} ⇒ 3/6 = 1/2.'],
      ['The probability of a sure event is:', ['0', '0.5', '1', '−1'], 2, 'A certain (sure) event occurs with probability 1.'],
    ],
  ],
]);

// 2. Class 10 Science (13 Chapters × 5 MCQs = 65 MCQs)
const CLASS10_SCIENCE = buildSubjectQuestions('c10_s', CLASS10_TRACK, 'Science', [
  [
    'Chemical Reactions and Equations (Chem)',
    [
      ['Which of the following is an exothermic process?', ['Photosynthesis', 'Respiration', 'Melting of ice', 'Electrolysis of water'], 1, 'Respiration releases energy by breaking down glucose.'],
      ['In the reaction Fe₂O₃ + 2Al → Al₂O₃ + 2Fe, the reaction type is:', ['Combination', 'Double displacement', 'Decomposition', 'Displacement'], 3, 'More reactive Al displaces Fe from Fe₂O₃.'],
      ['Which gas is evolved when dilute HCl reacts with zinc granules?', ['Oxygen', 'Hydrogen', 'Chlorine', 'Carbon dioxide'], 1, 'Zn + 2HCl → ZnCl₂ + H₂↑ (hydrogen gas).'],
      ['In CuO + H₂ → Cu + H₂O, the substance reduced is:', ['H₂', 'CuO', 'Cu', 'H₂O'], 1, 'CuO loses oxygen to form Cu, so CuO is reduced.'],
      ['Silver chloride turns grey in sunlight due to:', ['Oxidation', 'Photolytic decomposition', 'Combination', 'Displacement'], 1, '2AgCl(s) —sunlight→ 2Ag(s) + Cl₂(g) is photolytic decomposition.'],
    ],
  ],
  [
    'Acids, Bases and Salts (Chem)',
    [
      ['A solution turns red litmus blue; its pH is likely to be:', ['1', '4', '5', '10'], 3, 'Basic solutions turn red litmus blue and have pH > 7.'],
      ['The chemical formula of Plaster of Paris is:', ['CaSO₄·2H₂O', 'CaSO₄·½H₂O', 'CaOCl₂', 'NaHCO₃'], 1, 'Plaster of Paris is calcium sulphate hemihydrate (CaSO₄·½H₂O).'],
      ['Which acid is present in nettle sting and ant sting?', ['Acetic acid', 'Citric acid', 'Methanoic acid', 'Lactic acid'], 2, 'Formic / methanoic acid (HCOOH) causes the burning sting.'],
      ['Baking soda is chemically known as:', ['Sodium carbonate', 'Sodium hydrogen carbonate', 'Calcium oxychloride', 'Sodium hydroxide'], 1, 'Baking soda is NaHCO₃ (sodium hydrogen carbonate).'],
      ['Tooth decay starts when the pH of the mouth falls below:', ['5.5', '6.5', '7.0', '8.2'], 0, 'Tooth enamel corrodes when mouth pH drops below 5.5.'],
    ],
  ],
  [
    'Metals and Non-metals (Chem)',
    [
      ['Which of the following is an amphoteric oxide?', ['Na₂O', 'Al₂O₃', 'MgO', 'CaO'], 1, 'Aluminium oxide (Al₂O₃) reacts with both acids and bases.'],
      ['The only non-metal that is liquid at room temperature is:', ['Mercury', 'Bromine', 'Iodine', 'Chlorine'], 1, 'Bromine is a liquid non-metal; mercury is a liquid metal.'],
      ['Which metal can be cut easily with a knife?', ['Iron', 'Sodium', 'Copper', 'Aluminium'], 1, 'Alkali metals like sodium are very soft and cut easily.'],
      ['The process of heating sulphide ores strongly in the presence of excess air is:', ['Calcination', 'Roasting', 'Smelting', 'Refining'], 1, 'Sulphide ores are converted to oxides by roasting in excess air.'],
      ['Solder is an alloy of:', ['Copper and Zinc', 'Copper and Tin', 'Lead and Tin', 'Iron and Carbon'], 2, 'Solder (Pb + Sn) has a low melting point for joining electrical wires.'],
    ],
  ],
  [
    'Carbon and its Compounds (Chem)',
    [
      ['The functional group present in ethanoic acid (CH₃COOH) is:', ['Alcohol', 'Aldehyde', 'Ketone', 'Carboxylic acid'], 3, '−COOH is the carboxylic acid functional group.'],
      ['The number of covalent bonds in ethane (C₂H₆) is:', ['6', '7', '8', '9'], 1, 'Ethane has 1 C–C bond and 6 C–H bonds = 7 covalent bonds.'],
      ['The general formula of alkynes is:', ['CₙH₂ₙ₊₂', 'CₙH₂ₙ', 'CₙH₂ₙ₋₂', 'CₙHₙ'], 2, 'Alkynes contain a triple bond and follow CₙH₂ₙ₋₂.'],
      ['The molecular formula of the next homologue of propane (C₃H₈) is:', ['C₄H₈', 'C₄H₁₀', 'C₅H₁₂', 'C₃H₆'], 1, 'Adding −CH₂ to C₃H₈ yields butane (C₄H₁₀).'],
      ['Soaps do not form lather in hard water because of the presence of:', ['Sodium salts', 'Calcium & Magnesium salts', 'Potassium salts', 'Carbon dioxide'], 1, 'Ca²⁺ and Mg²⁺ ions react with soap to form insoluble scum.'],
    ],
  ],
  [
    'Life Processes (Bio)',
    [
      ['The kidneys in human beings are a part of the system for:', ['Nutrition', 'Respiration', 'Excretion', 'Transportation'], 2, 'Kidneys filter nitrogenous wastes in the excretory system.'],
      ['The xylem in plants is responsible for the transport of:', ['Water', 'Food', 'Amino acids', 'Oxygen'], 0, 'Xylem conducts water and dissolved minerals from roots upward.'],
      ['The breakdown of pyruvate to give CO₂, water, and energy takes place in:', ['Cytoplasm', 'Mitochondria', 'Chloroplast', 'Nucleus'], 1, 'Aerobic respiration completes inside mitochondria.'],
      ['Which enzyme digests proteins in the acidic medium of the stomach?', ['Trypsin', 'Amylase', 'Pepsin', 'Lipase'], 2, 'Pepsin is activated by HCl to digest proteins in the stomach.'],
      ['The opening and closing of stomatal pores is regulated by:', ['Guard cells', 'Xylem', 'Phloem', 'Epidermis'], 0, 'Guard cells swell or shrink with turgor changes to open or close stomata.'],
    ],
  ],
  [
    'Control and Coordination (Bio)',
    [
      ['The gap between two neurons is called a:', ['Dendrite', 'Synapse', 'Axon', 'Impulse'], 1, 'Electrical signals convert into chemical neurotransmitters at the synapse.'],
      ['Which part of the brain is responsible for maintaining posture and balance of the body?', ['Cerebrum', 'Cerebellum', 'Medulla', 'Pons'], 1, 'The cerebellum coordinates precision of voluntary movements and balance.'],
      ['Which plant hormone inhibits growth and causes wilting of leaves?', ['Auxin', 'Gibberellin', 'Cytokinin', 'Abscisic acid'], 3, 'Abscisic acid (ABA) acts as a plant growth inhibitor.'],
      ['Iodine is necessary for the synthesis of which hormone?', ['Adrenaline', 'Thyroxin', 'Insulin', 'Auxin'], 1, 'Thyroid gland needs iodine to synthesize thyroxin.'],
      ['Deficiency of insulin causes:', ['Goitre', 'Dwarfism', 'Diabetes', 'Anaemia'], 2, 'Insufficient insulin raises blood sugar levels, causing diabetes.'],
    ],
  ],
  [
    'How do Organisms Reproduce? (Bio)',
    [
      ['Asexual reproduction takes place through budding in:', ['Amoeba', 'Yeast', 'Plasmodium', 'Leishmania'], 1, 'Yeast and Hydra reproduce asexually via budding.'],
      ['Which of the following is NOT a part of the female reproductive system in humans?', ['Ovary', 'Uterus', 'Vas deferens', 'Fallopian tube'], 2, 'Vas deferens is a male reproductive duct carrying sperm.'],
      ['The anther contains:', ['Sepals', 'Ovules', 'Carpel', 'Pollen grains'], 3, 'Anthers produce pollen grains inside flower stamens.'],
      ['After fertilisation, the ovule develops into a:', ['Fruit', 'Seed', 'Flower', 'Stem'], 1, 'Ovule forms the seed while the ovary ripens into the fruit.'],
      ['Multiple fission is observed in:', ['Plasmodium', 'Hydra', 'Planaria', 'Spirogyra'], 0, 'Malaria parasite Plasmodium divides into many daughter cells simultaneously.'],
    ],
  ],
  [
    'Heredity (Bio)',
    [
      ['A Mendelian experiment consisted of breeding tall pea plants with violet flowers and short plants with white flowers. The phenotypic ratio in F₂ dihybrid cross is:', ['3 : 1', '9 : 3 : 3 : 1', '1 : 2 : 1', '2 : 1'], 1, 'Mendel’s dihybrid F₂ phenotypic ratio is 9 : 3 : 3 : 1.'],
      ["The sex of a human child is determined by:", ["Mother's chromosomes", "Father's chromosomes", 'Diet', 'Environment'], 1, 'The father contributes either an X (girl) or Y (boy) chromosome.'],
      ['A zygote which has an X-chromosome inherited from the father will develop into a:', ['Boy', 'Girl', 'Twins', 'Cannot be determined'], 1, 'Mother provides X; X from father produces XX (girl).'],
      ['The genetic constitution of an organism is called its:', ['Phenotype', 'Genotype', 'Allele', 'Hybrid'], 1, 'Genotype refers to genetic makeup; phenotype is observable expression.'],
      ['Which plant did Mendel choose for his experiments on inheritance?', ['Wheat', 'Rose', 'Garden pea', 'Mustard'], 2, 'Mendel studied Pisum sativum (garden pea).'],
    ],
  ],
  [
    'Light – Reflection & Refraction (Phys)',
    [
      ['The SI unit of power of a lens is:', ['Metre', 'Watt', 'Dioptre', 'Joule'], 2, 'Power P = 1/f(m) is measured in Dioptre (D).'],
      ['Where should an object be placed in front of a convex lens to get a real image of the size of the object?', ['At focus', 'At 2F', 'At infinity', 'Between O and F'], 1, 'At 2F₁, a convex lens forms a real inverted image of equal size at 2F₂.'],
      ['No matter how far you stand from a mirror, your image appears erect. The mirror is likely to be:', ['Only plane', 'Only concave', 'Only convex', 'Either plane or convex'], 3, 'Both plane and convex mirrors always form virtual, erect images.'],
      ['The focal length of a spherical mirror of radius of curvature 20 cm is:', ['10 cm', '20 cm', '40 cm', '5 cm'], 0, 'f = R/2 = 20/2 = 10 cm.'],
      ['Which mirror is used as a rear-view mirror in vehicles?', ['Concave mirror', 'Convex mirror', 'Plane mirror', 'Cylindrical mirror'], 1, 'Convex mirrors always form erect images with a wider field of view.'],
    ],
  ],
  [
    'Human Eye & Colourful World (Phys)',
    [
      ['The human eye forms the image of an object at its:', ['Cornea', 'Iris', 'Pupil', 'Retina'], 3, 'Light is focused onto the light-sensitive retina.'],
      ['The least distance of distinct vision for a young adult with normal vision is:', ['25 m', '2.5 cm', '25 cm', '2.5 m'], 2, 'The near point of a normal human eye is 25 cm.'],
      ['Myopia (near-sightedness) is corrected using a:', ['Convex lens', 'Concave lens', 'Bifocal lens', 'Plane glass'], 1, 'A diverging (concave) lens diverges rays before reaching the myopic eye lens.'],
      ['Twinkling of stars is due to:', ['Reflection', 'Atmospheric refraction', 'Dispersion', 'Scattering'], 1, 'Changing air density layers bend starlight continuously (atmospheric refraction).'],
      ['During dispersion through a glass prism, which colour bends the MOST?', ['Red', 'Yellow', 'Green', 'Violet'], 3, 'Violet has the shortest visible wavelength and highest refractive index in glass.'],
    ],
  ],
  [
    'Electricity (Phys)',
    [
      ['The SI unit of electrical resistance is:', ['Ampere', 'Volt', 'Ohm', 'Watt'], 2, 'Resistance is measured in Ohm (Ω).'],
      ['An electric bulb is rated 220 V and 100 W. When operated on 110 V, the power consumed is:', ['100 W', '75 W', '50 W', '25 W'], 3, 'P = V²/R ⇒ halving V gives 1/4 power = 100/4 = 25 W.'],
      ['Which instrument is always connected in series to measure electric current?', ['Voltmeter', 'Ammeter', 'Galvanometer', 'Rheostat'], 1, 'An ammeter is connected in series with low resistance to measure current.'],
      ['The heating element of an electric iron is usually made of:', ['Copper', 'Aluminium', 'Nichrome', 'Iron'], 2, 'Nichrome alloy has high resistivity and resists oxidation at high temperature.'],
      ['1 kWh (commercial unit of energy) is equal to:', ['3.6 × 10⁶ J', '3.6 × 10⁵ J', '3.6 × 10³ J', '1000 J'], 0, '1000 W × 3600 s = 3.6 × 10⁶ Joules.'],
    ],
  ],
  [
    'Magnetic Effects of Electric Current (Phys)',
    [
      ['The magnetic field inside a long straight solenoid carrying current is:', ['Zero', 'Decreases towards ends', 'Increases towards ends', 'Same at all points'], 3, 'Magnetic field lines inside a long solenoid are parallel and uniform everywhere.'],
      ['Which rule gives the direction of force on a current-carrying conductor in a magnetic field?', ["Fleming's Left-Hand Rule", "Fleming's Right-Hand Rule", "Ohm's Law", "Snell's Law"], 0, "Fleming's Left-Hand Rule gives magnetic force (motor principle)."],
      ['In India, the frequency of Alternating Current (AC) supplied to homes is:', ['25 Hz', '50 Hz', '60 Hz', '100 Hz'], 1, 'Domestic AC supply in India operates at 50 Hz, reversing 100 times/s.'],
      ['The colour of the insulation on the earth wire in domestic circuits is:', ['Red', 'Black', 'Green', 'Blue'], 2, 'Red = live, Black = neutral, Green = earth wire.'],
      ['The device used to protect circuits from overloading and short-circuiting is:', ['Ammeter', 'Fuse', 'Voltmeter', 'Rheostat'], 1, 'A fuse melts and breaks the circuit during excessive current flow.'],
    ],
  ],
  [
    'Our Environment (Bio)',
    [
      ['Which of the following constitutes a food chain?', ['Grass, wheat, mango', 'Grass, goat, human', 'Goat, cow, elephant', 'Grass, fish, goat'], 1, 'Producer (grass) → Primary consumer (goat) → Secondary consumer (human).'],
      ['According to the 10% Law, if 1000 J of energy is available at the producer level, how much energy reaches the third trophic level?', ['100 J', '10 J', '1 J', '0.1 J'], 1, '1000 J (1st) → 100 J (2nd) → 10 J (3rd trophic level).'],
      ['Ozone layer depletion is mainly caused by:', ['CO₂', 'CFCs', 'SO₂', 'N₂'], 1, 'Chlorofluorocarbons (CFCs) destroy stratospheric ozone molecules.'],
      ['Which of the following is biodegradable?', ['Plastic bag', 'Glass bottle', 'Vegetable peels', 'DDT'], 2, 'Organic vegetable peels are decomposed naturally by microorganisms.'],
      ['The functional unit of the environment is called an:', ['Ecosystem', 'Food web', 'Biosphere', 'Habitat'], 0, 'Biotic and abiotic components interact together as an ecosystem.'],
    ],
  ],
]);

// 3. Class 10 Hindi Course A (11 Units × 5 MCQs = 55 MCQs)
const CLASS10_HINDI = buildSubjectQuestions('c10_h', CLASS10_TRACK, 'Hindi', [
  [
    'सूरदास के पद (काव्य खंड 1)',
    [
      ["गोपियों ने किसे 'बड़भागी' कहकर व्यंग्य किया है?", ['श्रीकृष्ण', 'उद्धव', 'सूरदास', 'नंद बाबा'], 1, 'गोपियों ने उद्धव पर व्यंग्य करते हुए उन्हें बड़भागी कहा है।'],
      ['गोपियों ने स्वयं को क्या बताया है?', ['चतुर', 'भोली और अबला', 'ज्ञानी', 'कठोर'], 1, 'गोपियों ने स्वयं को अबला और भोली कहा है।'],
      ["'हारिल की लकड़ी' से गोपियों का क्या तात्पर्य है?", ['उद्धव का योग', 'श्रीकृष्ण का प्रेम', 'मथुरा की यात्रा', 'वन की लकड़ी'], 1, 'गोपियों के लिए श्रीकृष्ण का प्रेम हारिल की लकड़ी के समान दृढ़ है।'],
      ['उद्धव गोपियों को कौन-सा संदेश देने आए थे?', ['प्रेम संदेश', 'योग संदेश', 'युद्ध संदेश', 'राजधर्म'], 1, 'उद्धव निर्गुण ब्रह्म और योग का संदेश लेकर आए थे।'],
      ['गोपियों के अनुसार राजा का धर्म क्या है?', ['प्रजा को न सताया जाए', 'कर बढ़ाना', 'मथुरा जाना', 'योग सिखाना'], 0, 'गोपियों के अनुसार राजा का धर्म है कि प्रजा को न सताया जाए।'],
    ],
  ],
  [
    'राम-लक्ष्मण-परशुराम संवाद (काव्य खंड 2)',
    [
      ["'राम-लक्ष्मण-परशुराम संवाद' किस महाकाव्य से लिया गया है?", ['महाभारत', 'रामचरितमानस', 'सूरसागर', 'कामायनी'], 1, 'यह प्रसंग तुलसीदास के रामचरितमानस (बालकांड) से लिया गया है।'],
      ['शिव धनुष किसने तोड़ा था?', ['लक्ष्मण', 'परशुराम', 'श्रीराम', 'जनक'], 2, 'सीता स्वयंवर में शिव धनुष श्रीराम ने तोड़ा था।'],
      ['परशुराम किस कुल के घोर शत्रु थे?', ['ब्राह्मण', 'क्षत्रिय', 'वैश्य', 'देवता'], 1, 'परशुराम ने स्वयं को क्षत्रिय कुल का शत्रु बताया है।'],
      ['लक्ष्मण ने धनुष टूटने पर परशुराम से क्या कहा?', ['यह नया था', 'यह राम के छूते ही टूट गया', 'इसे मैंने तोड़ा', 'यह बहुत भारी था'], 1, 'लक्ष्मण ने कहा कि धनुष बहुत पुराना था और राम के छूते ही टूट गया।'],
      ["'गाधिसूनु' शब्द किसके लिए प्रयुक्त हुआ है?", ['विश्वामित्र', 'जनक', 'वशिष्ठ', 'परशुराम'], 0, 'गाधि के पुत्र अर्थात महर्षि विश्वामित्र के लिए गाधिसूनु कहा गया है।'],
    ],
  ],
  [
    'आत्मकथ्य (काव्य खंड 3)',
    [
      ["'आत्मकथ्य' कविता के रचयिता कौन हैं?", ['सूर्यकांत त्रिपाठी निराला', 'जयशंकर प्रसाद', 'नागार्जुन', 'मंगलेश डबराल'], 1, 'आत्मकथ्य कविता के कवि जयशंकर प्रसाद हैं।'],
      ['कवि किससे बचना चाहते हैं?', ['कविता लिखने से', 'आत्मकथा लिखने से', 'मित्रों से', 'प्रकृति से'], 1, 'प्रसाद जी अपनी कमजोरियों को सबके सामने उजागर करने वाली आत्मकथा लिखने से बचना चाहते हैं।'],
      ['कवि के जीवन की गागर कैसी है?', ['भरी हुई', 'खाली (रीती)', 'सोने की', 'बड़ी'], 1, 'कवि ने अपने जीवन रूपी गागर को खाली (रीती) बताया है।'],
      ["'आत्मकथ्य' कविता पहली बार किस पत्रिका में प्रकाशित हुई थी?", ['हंस', 'सरस्वती', 'चाँद', 'माधुरी'], 0, 'आत्मकथ्य 1932 में प्रेमचंद द्वारा संपादित हंस पत्रिका में छपी थी।'],
      ["कवि ने 'मधुकर' शब्द का प्रयोग किसके लिए किया है?", ['भँवरे (मन)', 'फूल', 'बादल', 'पवन'], 0, 'मधुकर का अर्थ मन रूपी भँवरे से है।'],
    ],
  ],
  [
    'उत्साह और अट नहीं रही है (काव्य खंड 4)',
    [
      ["'उत्साह' कविता में कवि किसे संबोधित कर रहा है?", ['हवा को', 'बादल को', 'सूर्य को', 'वृक्ष को'], 1, 'कवि निराला बादलों को संबोधित कर क्रांति का आह्वान करते हैं।'],
      ["'उत्साह' किस प्रकार का गीत है?", ['शोक गीत', 'आह्वान गीत', 'प्रेम गीत', 'लोक गीत'], 1, 'उत्साह एक क्रांतिकारी आह्वान गीत है।'],
      ["'अट नहीं रही है' कविता में किस ऋतु की सुंदरता का वर्णन है?", ['वर्षा', 'शीत', 'फागुन (वसंत)', 'ग्रीष्म'], 2, 'कविता में फागुन मास की शोभा का वर्णन है।'],
      ['कवि बादल से बरसने के स्थान पर क्या करने को कहता है?', ['रुकने को', 'गरजने को', 'उड़ने को', 'छिपने को'], 1, 'कवि बादल से “घेर घेर घोर गगन” गरजने को कहता है।'],
      ['इन दोनों कविताओं के कवि कौन हैं?', ['निराला', 'पंत', 'प्रसाद', 'दिनकर'], 0, 'सूर्यकांत त्रिपाठी निराला दोनों कविताओं के रचयिता हैं।'],
    ],
  ],
  [
    'यह दंतुरित मुसकान और फसल (काव्य खंड 5)',
    [
      ["'यह दंतुरित मुसकान' के कवि कौन हैं?", ['नागार्जुन', 'निराला', 'तुलसीदास', 'सूरदास'], 0, 'दोनों कविताएँ कवि नागार्जुन द्वारा रचित हैं।'],
      ['कवि के अनुसार बच्चे की मुसकान किसमें जान डाल देती है?', ['फूलों में', 'मृतक में', 'बादलों में', 'नदियों में'], 1, 'तुम्हारी यह दंतुरित मुसकान मृतक में भी डाल देगी जान।'],
      ['कवि ने बच्चे की मुसकान की तुलना किस फूल से की है?', ['गुलाब', 'शेफालिका', 'कमल', 'चंपा'], 1, 'बच्चे के स्पर्श मात्र से बाँस और बबूल से शेफालिका के फूल झरने लगते हैं।'],
      ['कवि के अनुसार फसल किसका जादू है?', ['नदियों के पानी का', 'वायु का', 'बीजों का', 'पशुओं का'], 0, 'कवि के अनुसार फसल नदियों के पानी का जादू है।'],
      ["'फसल' कविता में किन-किन के योगदान का वर्णन है?", ['मिट्टी, जल, हवा, धूप, किसान', 'केवल वर्षा', 'केवल मशीन', 'केवल बीज'], 0, 'मिट्टी, पानी, हवा, सूर्य और किसानों के श्रम से फसल बनती है।'],
    ],
  ],
  [
    'संगतकार (काव्य खंड 6)',
    [
      ["'संगतकार' कविता के रचयिता कौन हैं?", ['मंगलेश डबराल', 'नागार्जुन', 'निराला', 'प्रसाद'], 0, 'संगतकार कविता मंगलेश डबराल ने लिखी है।'],
      ['संगतकार किसे कहते हैं?', ['मुख्य गायक', 'मुख्य गायक का साथ देने वाले को', 'श्रोता को', 'कवि को'], 1, 'मुख्य गायक का स्वर में साथ देने वाला कलाकार संगतकार कहलाता है।'],
      ['मुख्य गायक का स्वर कहाँ भटक जाता है?', ['अंतरे की जटिल तानों में', 'घर में', 'वन में', 'सभा में'], 0, 'अंतरे की जटिल तानों के जंगल में मुख्य गायक का स्वर भटक जाता है।'],
      ['संगतकार की आवाज़ में क्या सुनाई देती है?', ['क्रोध', 'हिचक', 'घमंड', 'हँसी'], 1, 'उसकी आवाज़ में एक संकोच या हिचक सुनाई देती है।'],
      ['संगतकार द्वारा मुख्य गायक से धीमा गाना उसकी क्या दर्शाता है?', ['कमज़ोरी', 'मनुष्यता', 'डर', 'आलस्य'], 1, 'यह उसकी विफलता नहीं बल्कि उसकी मनुष्यता को दर्शाता है।'],
    ],
  ],
  [
    'नेताजी का चश्मा (गद्य खंड 1)',
    [
      ["'नेताजी का चश्मा' पाठ के लेखक कौन हैं?", ['स्वयं प्रकाश', 'रामवृक्ष बेनीपुरी', 'यशपाल', 'मन्नू भंडारी'], 0, 'नेताजी का चश्मा कहानी स्वयं प्रकाश ने लिखी है।'],
      ['नेताजी की मूर्ति किस चीज़ की बनी थी?', ['मिट्टी', 'संगमरमर', 'लोहे', 'सोने'], 1, 'चौराहे पर लगी सुभाष चंद्र बोस की मूर्ति संगमरमर की थी।'],
      ['चश्मेवाले को लोग किस नाम से बुलाते थे?', ['मास्टरजी', 'कैप्टन', 'नेताजी', 'पानवाला'], 1, 'देशभक्त चश्मेवाले को सब कैप्टन कहते थे।'],
      ['अंत में नेताजी की मूर्ति पर किस चीज़ का चश्मा लगा था?', ['सोने का', 'प्लास्टिक का', 'सरकंडे का', 'काँच का'], 2, 'बच्चों द्वारा बनाया गया सरकंडे का चश्मा मूर्ति पर लगा था।'],
      ['मूर्तिकार मास्टर मोतीलाल ने मूर्ति बनाने में कितना समय लिया?', ['एक महीना', 'एक साल', 'छह महीने', 'दो दिन'], 0, 'मास्टर मोतीलाल ने एक महीने में मूर्ति बनाने का विश्वास दिलाया था।'],
    ],
  ],
  [
    'बालगोबिन भगत (गद्य खंड 2)',
    [
      ["बालगोबिन भगत किसे 'साहब' मानते थे?", ['सूरदास', 'कबीरदास', 'तुलसीदास', 'रैदास'], 1, 'बालगोबिन भगत कबीरदास जी को साहब मानते थे।'],
      ["'बालगोबिन भगत' पाठ के लेखक कौन हैं?", ['स्वयं प्रकाश', 'रामवृक्ष बेनीपुरी', 'यशपाल', 'भदंत आनंद कौसल्यायन'], 1, 'इस रेखाचित्र के लेखक रामवृक्ष बेनीपुरी हैं।'],
      ['भगत के खेत की पैदावार सबसे पहले कहाँ जाती थी?', ['बाज़ार', 'कबीरपंथी मठ', 'मंदिर', 'राजा के पास'], 1, 'वे सारी फसल कबीरपंथी मठ में ले जाते और प्रसाद रूप में मिला हिस्सा घर लाते थे।'],
      ['बेटे की मृत्यु पर भगत ने क्या किया?', ['रोने लगे', 'गीत गाने लगे', 'घर छोड़ दिया', 'मौन हो गए'], 1, 'वे आत्मा-परमात्मा के मिलन का आनंद मानकर गीत गाने लगे।'],
      ['भगत ने अपनी पतोहू को किसके साथ भेजा?', ['भाई के साथ', 'पिता के साथ', 'अकेले', 'पड़ोसी के साथ'], 0, 'पतोहू के भाई को बुलाकर उसके साथ भेज दिया और पुनर्विवाह का आदेश दिया।'],
    ],
  ],
  [
    'लखनवी अंदाज़ (गद्य खंड 3)',
    [
      ["'लखनवी अंदाज़' पाठ के लेखक कौन हैं?", ['यशपाल', 'प्रेमचंद', 'स्वयं प्रकाश', 'अज्ञेय'], 0, 'लखनवी अंदाज़ व्यंग्य यशपाल द्वारा रचित है।'],
      ['नवाब साहब रेलगाड़ी के किस डिब्बे में बैठे थे?', ['साधारण', 'सेकंड क्लास', 'स्लीपर', 'जनरल'], 1, 'नवाब साहब सेकंड क्लास के डिब्बे में अकेले सफर कर रहे थे।'],
      ['नवाब साहब के पास तौलिए पर क्या रखा था?', ['दो आम', 'दो ताजे चिकने खीरे', 'दो सेब', 'मिठाई'], 1, 'तौलिए पर दो ताजे चिकने खीरे रखे थे।'],
      ['नवाब साहब ने खीरे की फाँकों को कैसे ग्रहण किया?', ['खाकर', 'सूँघकर खिड़की से बाहर फेंककर', 'लेखक को देकर', 'जेब में रखकर'], 1, 'नवाब साहब खीरे की फाँकों को सूँघकर खिड़की से बाहर फेंकते रहे।'],
      ['यह पाठ किस वर्ग पर व्यंग्य है?', ['किसान वर्ग', 'पतनशील सामंती वर्ग', 'शिक्षक वर्ग', 'श्रमिक वर्ग'], 1, 'यह पतनशील सामंती वर्ग के बनावटीपन पर व्यंग्य है।'],
    ],
  ],
  [
    'एक कहानी यह भी (गद्य खंड 4)',
    [
      ["'एक कहानी यह भी' की लेखिका कौन हैं?", ['महादेवी वर्मा', 'मन्नू भंडारी', 'शिवानी', 'मधु कांकरिया'], 1, 'मन्नू भंडारी की आत्मकथ्य रचना है एक कहानी यह भी।'],
      ['लेखिका का जन्म किस गाँव में हुआ था?', ['भानपुरा', 'अजमेर', 'दिल्ली', 'जयपुर'], 0, 'मन्नू भंडारी का जन्म मध्य प्रदेश के भानपुरा गाँव में हुआ था।'],
      ['लेखिका को साहित्य की दुनिया में किसने प्रवेश कराया?', ['पिताजी ने', 'शीला अग्रवाल ने', 'माँ ने', 'बहन ने'], 1, 'प्राध्यापिका शीला अग्रवाल ने उन्हें साहित्य और आंदोलन से जोड़ा।'],
      ['लेखिका के पिता का स्वभाव कैसा था?', ['शांत', 'क्रोधी और अंतर्विरोधी', 'डरपोक', 'आलसी'], 1, 'वे शक्की, क्रोधी और अंतर्विरोधी स्वभाव के थे।'],
      ['लेखिका की बड़ी बहन का नाम क्या था?', ['सुशीला', 'रेखा', 'गीता', 'माया'], 0, 'उनकी बड़ी बहन का नाम सुशीला था।'],
    ],
  ],
  [
    'कृतिका भाग-2: चयनित पाठ',
    [
      ['भोलानाथ का वास्तविक नाम क्या था? (माता का अँचल)', ['तारकेश्वरनाथ', 'बैजू', 'मूसन', 'रामनाथ'], 0, 'भोलानाथ का असली नाम तारकेश्वरनाथ था।'],
      ['विपत्ति के समय भोलानाथ कहाँ जाकर छिपा? (माता का अँचल)', ['पिता के पास', 'माँ के अँचल में', 'कमरे में', 'छत पर'], 1, 'डरने पर वह पिता को छोड़कर माँ के अँचल में जाकर छिपा।'],
      ["'साना-साना हाथ जोड़ि' में किस शहर की यात्रा का वर्णन है?", ['शिमला', 'गंगटोक', 'मनाली', 'नैनीताल'], 1, 'इसमें सिक्किम की राजधानी गंगटोक और हिमालय यात्रा का वर्णन है।'],
      ['कटाओ को क्या कहा जाता है? (साना-साना हाथ जोड़ि)', ['भारत का स्विट्जरलैंड', 'भारत का पेरिस', 'छोटा कश्मीर', 'स्वर्ग'], 0, 'कटाओ को भारत का स्विट्जरलैंड कहा गया है।'],
      ["'मैं क्यों लिखता हूँ' पाठ के लेखक कौन हैं?", ['अज्ञेय', 'शिवपूजन सहाय', 'मधु कांकरिया', 'यशपाल'], 0, 'मैं क्यों लिखता हूँ निबंध के लेखक अज्ञेय जी हैं।'],
    ],
  ],
]);

// 4. Class 10 Artificial Intelligence (417 — 5 Units × 5 MCQs = 25 MCQs)
const CLASS10_AI = buildSubjectQuestions('c10_ai', CLASS10_TRACK, 'Artificial Intelligence', [
  [
    'Unit 1: Introduction to AI',
    [
      ['Which of the following is a subset of Machine Learning?', ['Artificial Intelligence', 'Deep Learning', 'Data Science', 'Robotics'], 1, 'AI contains Machine Learning, and Machine Learning contains Deep Learning.'],
      ['Which AI domain deals with enabling machines to interpret visual information like images and videos?', ['NLP', 'Computer Vision', 'Data Science', 'Expert Systems'], 1, 'Computer Vision extracts meaningful insights from images and video streams.'],
      ['Which of these is an ethical concern in AI?', ['Faster computation', 'AI Bias & Data Privacy', 'Better accuracy', 'Automation of boring tasks'], 1, 'Fairness (AI bias) and protecting user data privacy are key AI ethics issues.'],
      ['Google Assistant and Siri are examples of:', ['Strong AI', 'Narrow AI (Weak AI)', 'Super AI', 'General AI'], 1, 'Virtual assistants are trained for specific tasks, making them Narrow AI.'],
      ['Which of the following is NOT a domain of AI?', ['Data Sciences', 'Computer Vision', 'NLP', 'Spreadsheet Formatting'], 3, 'The three AI domains are Data Sciences, Computer Vision, and NLP.'],
    ],
  ],
  [
    'Unit 2: AI Project Cycle',
    [
      ['What is the correct sequence of stages in the AI Project Cycle?', ['Problem Scoping → Data Acquisition → Data Exploration → Modelling → Evaluation', 'Modelling → Data → Evaluation', 'Evaluation → Problem Scoping → Data', 'Data Exploration → Problem Scoping → Modelling'], 0, 'AI Project Cycle starts with Problem Scoping and progresses through Evaluation.'],
      ['The 4Ws Problem Canvas is used in which stage of the AI Project Cycle?', ['Data Acquisition', 'Problem Scoping', 'Modelling', 'Evaluation'], 1, 'Who, What, Where, Why (4Ws Canvas) frames the goal during Problem Scoping.'],
      ['In Supervised Learning, the training dataset is:', ['Unlabelled', 'Labelled', 'Empty', 'Random'], 1, 'Supervised models learn input-to-output mappings from labelled training data.'],
      ['Which AI modelling approach relies on relationships/patterns learned directly from data?', ['Rule-Based Approach', 'Learning-Based Approach', 'Manual Approach', 'Static Approach'], 1, 'Learning-based models adapt by identifying patterns directly in data.'],
      ['Clustering is an example of:', ['Supervised Learning', 'Unsupervised Learning', 'Rule-Based Learning', 'Regression'], 1, 'Clustering groups unlabelled data by similarity (Unsupervised Learning).'],
    ],
  ],
  [
    'Unit 3: Natural Language Processing (NLP)',
    [
      ['Splitting a sentence into individual words or punctuation marks is called:', ['Lemmatization', 'Tokenisation', 'Stemming', 'Stopword removal'], 1, 'Tokenisation segments text into smaller units called tokens.'],
      ['Which technique converts a word to its meaningful dictionary root form?', ['Stemming', 'Lemmatization', 'Tokenisation', 'Bag of Words'], 1, 'Lemmatization returns a valid dictionary root (lemma), unlike simple chopping in stemming.'],
      ['Words like "is", "the", "and", "in" that add little semantic value are known as:', ['Keywords', 'Tokens', 'Stopwords', 'Stems'], 2, 'High-frequency filler words filtered out in preprocessing are stopwords.'],
      ['TF-IDF stands for:', ['Term Frequency – Inverse Document Frequency', 'Text Frequency – Index Data Form', 'Token Form – Inverse Data Frequency', 'Total Frequency – Input Document Format'], 0, 'TF-IDF weighs a word’s frequency in one document against its rarity across documents.'],
      ['A chatbot that follows a pre-written script with limited functionality is called a:', ['Smart-bot', 'Script-bot', 'AI-bot', 'Deep-bot'], 1, 'Rule/script bots match fixed keywords cleanly without deep AI learning.'],
    ],
  ],
  [
    'Unit 4: Evaluation',
    [
      ['When both Prediction and Reality are positive, it is called:', ['True Positive (TP)', 'True Negative (TN)', 'False Positive (FP)', 'False Negative (FN)'], 0, 'Correct positive prediction matching positive ground truth is True Positive.'],
      ['The formula for Accuracy is:', ['(TP + TN) / (TP + TN + FP + FN)', 'TP / (TP + FP)', 'TP / (TP + FN)', '(TP + FP) / Total'], 0, 'Accuracy equals total correct predictions (TP + TN) divided by all instances.'],
      ['Precision is calculated as:', ['TP / (TP + FP)', 'TP / (TP + FN)', 'TN / (TN + FP)', '(TP + TN) / Total'], 0, 'Precision measures how many predicted positives are actually positive.'],
      ['Which evaluation metric combines Precision and Recall into a single harmonic mean?', ['Accuracy', 'F1 Score', 'Confusion Matrix', 'Specificity'], 1, 'F1 Score = 2 × (Precision × Recall) / (Precision + Recall).'],
      ['When an AI model performs very well on training data but poorly on unseen test data, it is called:', ['Underfitting', 'Overfitting', 'Perfect fit', 'Bias'], 1, 'Overfitting memorizes training noise and fails to generalize.'],
    ],
  ],
  [
    'Unit 5: Computer Vision (CV)',
    [
      ['The smallest unit of information that makes up a digital picture is a:', ['Byte', 'Pixel', 'Kernel', 'Layer'], 1, 'Digital images are grids of pixels (picture elements).'],
      ['In an 8-bit grayscale image, pixel values range from:', ['0 to 1', '0 to 100', '0 to 255', '1 to 512'], 2, '8 bits represent 2⁸ = 256 intensity shades from 0 (black) to 255 (white).'],
      ['RGB stands for:', ['Red, Green, Blue', 'Red, Gray, Black', 'Real, Green, Brown', 'Red, Gold, Blue'], 0, 'Additive primary display channels are Red, Green, and Blue.'],
      ['Identifying the category of an object AND locating its bounding box in an image is called:', ['Classification', 'Classification + Localisation', 'Grayscale conversion', 'Tokenisation'], 1, 'Classification names the object while localisation outputs its bounding box.'],
      ['In a Convolutional Neural Network (CNN), the layer that reduces the spatial size of the feature map is:', ['Input Layer', 'Pooling Layer', 'Output Layer', 'Text Layer'], 1, 'Max/Average Pooling downsamples spatial dimensions while keeping key features.'],
    ],
  ],
]);

// 5. Class 10 Social Science (19 Chapters × 5 MCQs = 95 MCQs)
const CLASS10_SST = buildSubjectQuestions('c10_ss', CLASS10_TRACK, 'Social Science', [
  [
    'Rise of Nationalism in Europe',
    [
      ['Who was the architect of the Unification of Germany?', ['Giuseppe Mazzini', 'Otto von Bismarck', 'Count Cavour', 'Napoleon'], 1, 'Prussian Chief Minister Otto von Bismarck led German unification.'],
      ['The Civil Code of 1804 is also known as:', ['Treaty of Vienna', 'Napoleonic Code', 'Zollverein', 'Frankfurt Charter'], 1, 'Napoleon’s 1804 Civil Code abolished feudal privileges and established equality before law.'],
      ['Who hosted the Congress of Vienna in 1815?', ['Duke Metternich', 'Napoleon', 'Louis XVI', 'Garibaldi'], 0, 'Austrian Chancellor Duke Metternich hosted the 1815 Vienna Congress.'],
      ['The secret society "Young Italy" was founded by:', ['Count Cavour', 'Giuseppe Mazzini', 'Victor Emmanuel II', 'Bismarck'], 1, 'Giuseppe Mazzini founded Young Italy in Marseilles (1831).'],
      ['Which region was known as the source of nationalist tension in Europe after 1871?', ['The Alps', 'The Balkans', 'Scandinavia', 'Iberia'], 1, 'Rivalry among Slavic nationalities made the Balkans explosive after 1871.'],
    ],
  ],
  [
    'Nationalism in India',
    [
      ['The Non-Cooperation Movement was withdrawn by Gandhiji in 1922 due to the:', ['Jallianwala Bagh massacre', 'Chauri Chaura incident', 'Simon Commission', 'Poona Pact'], 1, 'Violent clashes at Chauri Chaura in February 1922 led to withdrawal.'],
      ['Who led the Salt March (Dandi March) in 1930?', ['Subhas Chandra Bose', 'Jawaharlal Nehru', 'Mahatma Gandhi', 'Sardar Patel'], 2, 'Mahatma Gandhi marched 240 miles from Sabarmati to Dandi.'],
      ['The Poona Pact (1932) was signed between Mahatma Gandhi and:', ['Muhammad Ali Jinnah', 'Dr. B.R. Ambedkar', 'Motilal Nehru', 'Lord Irwin'], 1, 'Signed in Sept 1932 between Gandhiji and Dr. B.R. Ambedkar.'],
      ['Who painted the famous image of Bharat Mata in 1905?', ['Rabindranath Tagore', 'Abanindranath Tagore', 'Bankim Chandra', 'Raja Ravi Varma'], 1, 'Abanindranath Tagore painted Bharat Mata as a calm, ascetic figure.'],
      ["The demand for 'Purna Swaraj' was formalised at the 1929 Congress session held in:", ['Calcutta', 'Nagpur', 'Lahore', 'Madras'], 2, 'Presided by Jawaharlal Nehru at the 1929 Lahore Session.'],
    ],
  ],
  [
    'Making of a Global World',
    [
      ['Which routes linked Asia with Europe and Northern Africa in the pre-modern world?', ['Spice Routes', 'Silk Routes', 'Cotton Routes', 'Amber Routes'], 1, 'Historic overland and maritime Silk Routes connected Asia, Europe, and North Africa.'],
      ['Which disease proved to be the deadliest weapon of the Spanish conquerors in America?', ['Malaria', 'Smallpox', 'Cholera', 'Plague'], 1, 'Smallpox decimated indigenous American populations with no immunity.'],
      ['The Irish Potato Famine occurred in the mid-1840s due to crop destruction in:', ['England', 'Ireland', 'France', 'Germany'], 1, 'Potato blight caused massive starvation and emigration from Ireland (1845–49).'],
      ["Which precious metal from Peru and Mexico enhanced Europe's wealth in the 16th century?", ['Gold', 'Silver', 'Copper', 'Iron'], 1, 'Silver mines of Peru and Mexico financed European Asian trade.'],
      ["Up to the 18th century, which two countries were among the world's richest?", ['Britain & France', 'India & China', 'Spain & Portugal', 'USA & Russia'], 1, 'India and China led pre-industrial Asian world trade until the 18th century.'],
    ],
  ],
  [
    'Print Culture & Modern World',
    [
      ['Who developed the first known printing press in Europe in the 1430s?', ['Martin Luther', 'Johann Gutenberg', 'Marco Polo', 'Erasmus'], 1, 'Johann Gutenberg developed the movable-type printing press in Strasbourg/Mainz.'],
      ['Who wrote the book "Gulamgiri" (1871)?', ['B.R. Ambedkar', 'Jyotiba Phule', 'Periyar', 'Raja Ram Mohan Roy'], 1, 'Jyotiba Phule wrote Gulamgiri critiquing caste injustice.'],
      ['The Vernacular Press Act was passed by the British government in:', ['1857', '1878', '1905', '1919'], 1, 'Enacted in 1878 to censor critical vernacular newspapers.'],
      ['Which religious reformer wrote the Ninety Five Theses?', ['Martin Luther', 'Menocchio', 'John Calvin', 'Erasmus'], 0, 'Martin Luther challenged Roman Catholic practices in 1517.'],
      ['The earliest print technology was developed in:', ['India, China, Japan', 'China, Japan, Korea', 'Germany, France, Italy', 'Britain, Spain, Portugal'], 1, 'Hand-printing by woodblock began in China, Japan, and Korea.'],
    ],
  ],
  [
    'Resources and Development',
    [
      ['The Rio de Janeiro Earth Summit was held in:', ['1990', '1992', '1995', '2000'], 1, 'Over 100 heads of state adopted Agenda 21 in June 1992 at Rio.'],
      ['Black soil (Regur soil) is ideal for growing:', ['Rice', 'Cotton', 'Tea', 'Wheat'], 1, 'Black regur soil retains moisture well and is called black cotton soil.'],
      ['Which soil is the most widely spread and fertile soil in the northern plains of India?', ['Black soil', 'Red soil', 'Alluvial soil', 'Laterite soil'], 2, 'Deposited by the Indus, Ganga, and Brahmaputra river systems.'],
      ['In which state is overgrazing the main reason for land degradation?', ['Punjab', 'Rajasthan', 'Haryana', 'Kerala'], 1, 'Overgrazing causes severe degradation in Rajasthan, Gujarat, MP, and Maharashtra.'],
      ['Old alluvial soil is called:', ['Khadar', 'Bangar', 'Regur', 'Kankar'], 1, 'Bangar is old alluvium with kankar nodules; Khadar is fertile new alluvium.'],
    ],
  ],
  [
    'Forest and Wildlife Resources',
    [
      ['The Indian Wildlife (Protection) Act was implemented in:', ['1970', '1972', '1973', '1980'], 1, 'Enacted in 1972 to protect habitats and endangered species.'],
      ['Project Tiger was launched in:', ['1972', '1973', '1975', '1982'], 1, 'Project Tiger began in April 1973.'],
      ['Which state has the largest area under permanent forests?', ['Kerala', 'Madhya Pradesh', 'Uttar Pradesh', 'Bihar'], 1, 'Madhya Pradesh holds the largest area under permanent forests (~75% of its forest area).'],
      ['The Chipko Movement in the Himalayas resisted:', ['Mining', 'Deforestation', 'Dam construction', 'Urbanisation'], 1, 'Villagers hugged trees to prevent commercial logging and deforestation.'],
      ['Buxa Tiger Reserve is located in:', ['Assam', 'West Bengal', 'Uttarakhand', 'Rajasthan'], 1, 'Buxa Tiger Reserve lies in Alipurduar district, West Bengal.'],
    ],
  ],
  [
    'Water Resources',
    [
      ['Who proclaimed dams as the "Temples of Modern India"?', ['Mahatma Gandhi', 'Jawaharlal Nehru', 'Sardar Patel', 'Dr. Rajendra Prasad'], 1, 'Pt. Jawaharlal Nehru proudly called multi-purpose projects temples of modern India.'],
      ['Bamboo Drip Irrigation system is practiced in:', ['Rajasthan', 'Meghalaya', 'Tamil Nadu', 'Gujarat'], 1, 'A 200-year-old method in Meghalaya tapping stream water via bamboo pipes.'],
      ['Which state was the first in India to make rooftop rainwater harvesting compulsory?', ['Rajasthan', 'Tamil Nadu', 'Kerala', 'Maharashtra'], 1, 'Tamil Nadu made rooftop harvesting mandatory for every house across the state.'],
      ['The Hirakud Dam is built on which river?', ['Sutlej', 'Mahanadi', 'Narmada', 'Krishna'], 1, 'Hirakud Dam spans the Mahanadi river in Odisha.'],
      ['Traditional underground rainwater storage tanks in Rajasthan are called:', ['Guls', 'Tankas', 'Kuls', 'Johads'], 1, 'Semi-arid Rajasthan homes historically built underground tankas for drinking water.'],
    ],
  ],
  [
    'Agriculture',
    [
      ['Which of the following is a Rabi crop?', ['Rice', 'Wheat', 'Cotton', 'Maize'], 1, 'Wheat is sown in winter (Oct–Dec) and harvested in spring as a Rabi crop.'],
      ['Which crop is known as the "Golden Fibre"?', ['Cotton', 'Jute', 'Silk', 'Hemp'], 1, 'Jute earns the title Golden Fibre for its colour and cash value.'],
      ['India is the largest producer as well as consumer of which crop in the world?', ['Wheat', 'Pulses', 'Rice', 'Tea'], 1, 'India ranks first globally in both production and consumption of pulses.'],
      ['Which of the following describes a system of agriculture where a single crop is grown on a large area?', ['Shifting agriculture', 'Plantation agriculture', 'Horticulture', 'Intensive farming'], 1, 'Plantation farming grows a single commercial crop (tea, coffee, rubber) over vast estates.'],
      ['The Bhoodan-Gramdan movement was initiated by:', ['Mahatma Gandhi', 'Vinoba Bhave', 'Nehru', 'JP Narayan'], 1, 'Acharya Vinoba Bhave launched the bloodless land-gift revolution in 1951.'],
    ],
  ],
  [
    'Minerals and Energy Resources',
    [
      ['Which is the finest iron ore with a very high content of iron (up to 70%)?', ['Hematite', 'Magnetite', 'Limonite', 'Bauxite'], 1, 'Magnetite has ~70% iron and excellent magnetic properties.'],
      ['Which of the following is a non-conventional source of energy?', ['Coal', 'Petroleum', 'Solar energy', 'Natural gas'], 2, 'Solar, wind, and tidal power are renewable non-conventional sources.'],
      ['Which mineral is obtained from the decay of plants over millions of years?', ['Iron', 'Coal', 'Mica', 'Bauxite'], 1, 'Coal forms by compression of ancient plant matter over geological eras.'],
      ['Which state is the largest producer of manganese ores in India?', ['Odisha', 'Jharkhand', 'Madhya Pradesh', 'Karnataka'], 2, 'Madhya Pradesh leads Indian manganese ore output per NCERT/2018–19 data (~33%).'],
      ['Monazite sands of Kerala are rich in:', ['Coal', 'Uranium', 'Thorium', 'Oil'], 2, 'Kerala coastal monazite sands contain rich deposits of nuclear mineral Thorium.'],
    ],
  ],
  [
    'Manufacturing Industries',
    [
      ['Which of the following is an agro-based industry?', ['Iron & Steel', 'Cement', 'Cotton Textile', 'Aluminium'], 2, 'Cotton textile uses agricultural raw cotton as its primary input.'],
      ['Which industry uses limestone as a raw material?', ['Aluminium', 'Cement', 'Plastic', 'Automobile'], 1, 'Cement manufacturing requires bulky limestone, silica, and gypsum.'],
      ['The first successful textile mill in India was established in 1854 in:', ['Kolkata', 'Mumbai', 'Ahmedabad', 'Surat'], 1, 'Started in Mumbai (Bombay) in 1854.'],
      ['Which city has emerged as the "Electronic Capital of India"?', ['Hyderabad', 'Bengaluru', 'Pune', 'Noida'], 1, 'Bengaluru leads IT and electronics innovation across India.'],
      ['Which of the following is a basic or key industry?', ['Sugar', 'Iron & Steel', 'Toothpaste', 'Toys'], 1, 'Iron & Steel supplies machinery and structural raw material to all other industries.'],
    ],
  ],
  [
    'Power Sharing',
    [
      ['Which country adopted the policy of majoritarianism?', ['Belgium', 'Sri Lanka', 'India', 'USA'], 1, 'Sri Lanka enacted the 1956 Sinhala-only Act favouring the majority community.'],
      ["In Belgium, the 'Community Government' is elected by:", ['Only Dutch speakers', 'Only French speakers', 'People belonging to one language community', 'Parliament'], 2, 'Elected by Dutch, French, and German language communities separately.'],
      ['Horizontal distribution of power shares power among:', ['Legislature, Executive, Judiciary', 'Central and State govts', 'Social groups', 'Political parties'], 0, 'Power shared at the same level between Legislature, Executive, and Judiciary provides checks and balances.'],
      ['Which language is spoken by the majority in Brussels (capital of Belgium)?', ['Dutch', 'French', 'German', 'English'], 1, 'In Brussels, ~80% speak French and 20% speak Dutch.'],
      ['A belief that the majority community should rule a country disregarding minorities is:', ['Federalism', 'Majoritarianism', 'Secularism', 'Democracy'], 1, 'Majoritarianism overrides minority wishes solely by majority numbers.'],
    ],
  ],
  [
    'Federalism',
    [
      ["Which of the following is an example of a 'Coming Together' federation?", ['India', 'Spain', 'Belgium', 'USA'], 3, 'USA, Switzerland, and Australia formed federations by independent states coming together.'],
      ['Defence, foreign affairs, and banking belong to which list?', ['State List', 'Union List', 'Concurrent List', 'Residuary List'], 1, 'Matters of national importance fall exclusively under the Union List.'],
      ['Education, forests, and trade unions belong to the:', ['Union List', 'State List', 'Concurrent List', 'Local List'], 2, 'Both Union and State governments can legislate on the Concurrent List.'],
      ['A major step towards decentralisation in India was taken in:', ['1990', '1992', '1995', '2000'], 1, 'The 73rd and 74th Constitutional Amendments of 1992 empowered local third-tier bodies.'],
      ['How many languages are included in the Eighth Schedule of the Indian Constitution?', ['18', '20', '22', '24'], 2, '22 Scheduled Languages are recognised in the Eighth Schedule.'],
    ],
  ],
  [
    'Gender, Religion and Caste',
    [
      ['What fraction of seats are reserved for women in Panchayati Raj local bodies in India?', ['One-fourth', 'One-third', 'One-half', 'Two-thirds'], 1, 'Constitution mandates at least one-third (33%) seats for women in local bodies.'],
      ['The Equal Remuneration Act (1976) provides that:', ['Equal wages should be paid for equal work', 'Only men get jobs', 'Reservation for castes', 'Tax exemption'], 0, 'Mandates equal pay for equal work regardless of gender.'],
      ['India has no official religion; this makes India a:', ['Theocratic state', 'Secular state', 'Federal state', 'Monarchy'], 1, 'Secularism grants freedom to profess, practice, and propagate any religion.'],
      ['A person who believes in equal rights and opportunities for women and men is called a:', ['Communalist', 'Feminist', 'Casteist', 'Secularist'], 1, 'Feminism advocates equal social, economic, and political rights for women and men.'],
      ['According to the Census of India, which religious group forms the largest population?', ['Muslims', 'Christians', 'Hindus', 'Sikhs'], 2, 'Hindus constitute the largest population share (~79.8%) in Census data.'],
    ],
  ],
  [
    'Political Parties',
    [
      ['Which party system exists in India?', ['One-party system', 'Two-party system', 'Multi-party system', 'No-party system'], 2, 'Several parties compete for power with coalitions common across states and the Centre.'],
      ['Political parties are allotted their election symbols by the:', ['Supreme Court', 'Election Commission', 'President', 'Parliament'], 1, 'The Election Commission registers parties and assigns reserved symbols.'],
      ['Changing party allegiance from the party on which a person got elected is called:', ['Coalition', 'Defection', 'Alliance', 'Affidavit'], 1, 'Defection violates the Tenth Schedule (Anti-Defection Law).'],
      ['Which country follows a two-party system?', ['China', 'USA', 'India', 'Pakistan'], 1, 'USA (Democrats and Republicans) and UK effectively operate two-party systems.'],
      ['Which of the following is NOT a challenge to political parties?', ['Lack of internal democracy', 'Dynastic succession', 'Money and muscle power', 'Regular elections'], 3, 'Regular democratic elections are a healthy mandate, not a flaw.'],
    ],
  ],
  [
    'Outcomes of Democracy',
    [
      ['Democracy is considered better than other forms of government because it:', ['Promotes equality', 'Enhances dignity', 'Improves decision-making', 'All of the above'], 3, 'Equality, human dignity, and deliberative accountability all define democracy.'],
      ["A democratic government is called a legitimate government because:", ["It is people's own government", 'It is fast', 'It is rich', 'It uses force'], 0, 'Citizens choose rulers freely, giving popular legitimacy.'],
      ['The right of citizens to examine the process of decision-making is known as:', ['Accountability', 'Transparency', 'Responsiveness', 'Legitimacy'], 1, 'Transparency (such as RTI) lets citizens inspect how rules were followed.'],
      ['In terms of economic growth rate (1950–2000), which regime had a slightly higher rate?', ['Democracies', 'Dictatorships', 'Both equal', 'None'], 1, 'Dictatorships averaged marginally higher growth, though poor democracies matched poor dictatorships.'],
      ['Democracy stands much superior in promoting:', ['Dignity and freedom of the individual', 'Military rule', 'One-party rule', 'Inequality'], 0, 'Individual dignity and freedom remain democracy’s hallmark outcome.'],
    ],
  ],
  [
    'Development',
    [
      ['What is the main criterion used by the World Bank in classifying countries?', ['Health', 'Per capita income', 'Education', 'Pollution'], 1, 'World Development Reports categorize countries using Per Capita Income (USD).'],
      ['Which organisation publishes the Human Development Report (HDI)?', ['World Bank', 'WTO', 'UNDP', 'IMF'], 2, 'UNDP combines per capita income, education, and life expectancy into HDI.'],
      ['Development of a country can generally be determined by:', ['Per capita income', 'Average literacy level', 'Health status', 'All of the above'], 3, 'True human development spans income, literacy, and health outcomes.'],
      ['Groundwater is an example of:', ['Renewable resource', 'Non-renewable resource', 'Exhaustible metal', 'Synthetic resource'], 0, 'Rain replenishes groundwater naturally, though overuse can still deplete it.'],
      ['Infant Mortality Rate (IMR) indicates the number of children dying before the age of:', ['1 year', '2 years', '5 years', '10 years'], 0, 'IMR counts deaths before age 1 per 1,000 live births.'],
    ],
  ],
  [
    'Sectors of the Indian Economy',
    [
      ['The sectors are classified into public and private on the basis of:', ['Employment conditions', 'Economic activity', 'Ownership of enterprises', 'Number of workers'], 2, 'Public sector assets are government-owned; private sector is owned by individuals/firms.'],
      ['Agriculture and dairy belong to which sector?', ['Primary', 'Secondary', 'Tertiary', 'Quaternary'], 0, 'Direct extraction/cultivation of natural resources constitutes the Primary sector.'],
      ['MGNREGA 2005 guarantees how many days of employment in a year?', ['50 days', '100 days', '150 days', '365 days'], 1, 'Guarantees 100 days of rural wage employment per household annually.'],
      ['GDP is the total value of all:', ['Intermediate goods', 'Final goods and services', 'All goods', 'Exports only'], 1, 'Only final goods and services count to avoid double-counting intermediate inputs.'],
      ['Underemployment (disguised unemployment) occurs when people are:', ['Not willing to work', 'Working less than their potential', 'Paid less', 'Uneducated'], 1, 'Hidden underemployment divides work so removing excess workers would not cut output.'],
    ],
  ],
  [
    'Money and Credit',
    [
      ['In India, who issues currency notes on behalf of the central government?', ['SBI', 'Finance Ministry', 'Reserve Bank of India (RBI)', 'PNB'], 2, 'The Reserve Bank of India (RBI) holds exclusive authority to issue currency notes.'],
      ['In a Self-Help Group (SHG), most decisions regarding savings and loans are taken by:', ['Bank', 'Members', 'NGO', 'Government'], 1, 'Group members mutually set interest rates, loan amounts, and repayment terms.'],
      ['Formal sources of credit do NOT include:', ['Banks', 'Cooperatives', 'Moneylenders', 'None'], 2, 'Moneylenders, traders, and relatives belong to informal credit sources.'],
      ['An asset that the borrower owns and uses as a guarantee to a lender is called:', ['Deposit', 'Collateral', 'Cheque', 'Credit'], 1, 'Land, property, or livestock pledged until repayment is collateral.'],
      ['Modern forms of money include:', ['Grain and cattle', 'Gold coins', 'Paper notes and coins', 'Silver bars'], 2, 'Modern fiat currency (paper notes & coins) and bank deposits lack intrinsic metallic value.'],
    ],
  ],
  [
    'Globalisation & Indian Economy',
    [
      ['Removing barriers or restrictions set by the government on trade is known as:', ['Globalisation', 'Liberalisation', 'Privatisation', 'Nationalisation'], 1, 'Reducing import tariffs/quotas is economic liberalisation.'],
      ['The most common route for investments by MNCs in countries around the world is to:', ['Set up new factories', 'Buy existing local companies', 'Partner with govt', 'Close factories'], 1, 'MNCs frequently acquire established local brands (e.g., Cargill buying Parakh Foods).'],
      ['Tax on imports is an example of a:', ['Subsidy', 'Trade barrier', 'Investment', 'Quota'], 1, 'Import tariffs regulate foreign goods by acting as a trade barrier.'],
      ['Globalisation has led to improvement in living conditions of:', ['All people', 'Well-off consumers', 'Workers in developing nations', 'None'], 1, 'Well-off urban consumers gained wider product choice and lower prices most directly.'],
      ['Which organisation aims to liberalise international trade?', ['WHO', 'WTO', 'UNESCO', 'UNDP'], 1, 'The World Trade Organization (WTO) sets rules for freer international trade.'],
    ],
  ],
]);

const CLASS10_ENGLISH = buildSubjectQuestions('c10_e', CLASS10_TRACK, 'English', [
  [
    'Reading, Grammar & Writing',
    [
      ['When an author uses "albeit" to introduce a counter-point before restating a claim, they are:', ['Abandoning their argument', 'Qualifying the claim to strengthen credibility', 'Changing the subject', 'Using sarcasm'], 1, 'Acknowledging nuance with "albeit" makes the reasoning balanced and credible.'],
      ['Choose the correct reported speech for: She said to me, "Are you revising Science today?"', ['She asked me if I was revising Science that day.', 'She asked me that was I revising Science today.', 'She told me whether I am revising Science that day.', 'She asked me if was I revising Science that day.'], 0, 'Yes/no reported speech uses if/whether + statement order and shifts today → that day.'],
    ],
  ],
]);

export const CLASS10_QUESTIONS = [
  ...CLASS10_MATHS,
  ...CLASS10_SCIENCE,
  ...CLASS10_HINDI,
  ...CLASS10_AI,
  ...CLASS10_SST,
  ...CLASS10_ENGLISH,
];
