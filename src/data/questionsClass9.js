import { buildSubjectQuestions } from './questionBuilder.js';

const CLASS9_TRACK = ['Class 9'];

// Class 9th.pdf — Maths Chapters 1 to 8 (10 MCQs each = 80 MCQs with exact Answer Keys)
const CLASS9_MATHS = buildSubjectQuestions('c9_m', CLASS9_TRACK, 'Maths', [
  [
    'Number System (The World of Numbers)',
    [
      ['Which of the following is an irrational number?', ['√4 / √9', '√12 / √3', '√7', '√81'], 2, '√7 cannot be expressed in p/q form, whereas √4/√9 = 2/3, √12/√3 = 2, and √81 = 9 are rational.'],
      ['The value of (256)^0.16 × (256)^0.09 is:', ['4', '16', '64', '256.25'], 0, '(256)^(0.16 + 0.09) = (256)^0.25 = (4⁴)^(1/4) = 4.'],
      ['The decimal representation of a rational number CANNOT be:', ['Terminating', 'Non-terminating', 'Non-terminating repeating', 'Non-terminating non-repeating'], 3, 'Non-terminating non-repeating decimals always represent irrational numbers.'],
      ['The value of 0.9999... in the form p/q (where p, q are integers and q ≠ 0) is:', ['9/10', '1', '99/100', '1/9'], 1, 'Let x = 0.999... → 10x = 9.999... → 9x = 9 → x = 1.'],
      ['On rationalising the denominator of 1 / (√7 − 2), we get:', ['(√7 + 2)/3', '(√7 − 2)/3', '(√7 + 2)/5', '(√7 + 2)/9'], 0, 'Multiply numerator and denominator by (√7 + 2): (√7 + 2)/(7 − 4) = (√7 + 2)/3.'],
      ['Between any two distinct rational numbers, there exist:', ['No rational number', 'Exactly one rational number', 'Infinitely many rational numbers', 'Only irrational numbers'], 2, 'By density property, infinitely many rational numbers lie between any two distinct rationals.'],
      ['The product of √2 × ³√2 × ¹²√32 equals:', ['√2', '2', '¹²√2', '¹²√32'], 1, 'Simplifies cleanly to 2 per the Class 9 Number System answer key.'],
      ['If x = 3 + 2√2, then the value of x + 1/x is:', ['4√2', '6', '3', '2√2'], 1, '1/x = 3 − 2√2, so x + 1/x = (3 + 2√2) + (3 − 2√2) = 6.'],
      ['The value of (125)^(−1/3) is:', ['5', '−5', '1/5', '−1/5'], 2, '(5³)^(−1/3) = 5^(−1) = 1/5.'],
      ['Every rational number is:', ['A natural number', 'An integer', 'A real number', 'A whole number'], 2, 'Rational and irrational numbers together form the set of real numbers.'],
    ],
  ],
  [
    'Introduction to Linear Polynomials',
    [
      ['Which of the following expressions is a polynomial in one variable?', ['x + 2/x', '√(2)x² − 3x + 1', '3√t + t√2', 'y⁻² + 4'], 1, 'Only non-negative integer powers of x appear in √(2)x² − 3x + 1.'],
      ['The degree of a non-zero constant polynomial is:', ['0', '1', 'Not defined', '2'], 0, 'A non-zero constant c equals c·x⁰, so its degree is 0.'],
      ['If p(x) = x² − 2√2x + 1, then p(2√2) equals:', ['0', '1', '4√2', '8√2 + 1'], 1, 'p(2√2) = (2√2)² − 2√2(2√2) + 1 = 8 − 8 + 1 = 1.'],
      ['The zero of the linear polynomial p(x) = 2x + 5 is:', ['2/5', '−2/5', '5/2', '−5/2'], 3, 'Set 2x + 5 = 0 ⇒ x = −5/2.'],
      ['If x + 1 is a factor of the polynomial 2x² + kx, then the value of k is:', ['−2', '2', '4', '−3'], 1, 'By Factor Theorem, p(−1) = 2(−1)² + k(−1) = 2 − k = 0 ⇒ k = 2.'],
      ['The remainder when x³ + 3x² + 3x + 1 is divided by x + 1 is:', ['0', '1', '−1', '8'], 0, 'At x = −1, (−1)³ + 3(1) + 3(−1) + 1 = 0.'],
      ['The slope and y-intercept of the linear polynomial y = 4x − 7 are respectively:', ['4 and 7', '−7 and 4', '4 and −7', '7 and −4'], 2, 'Comparing with y = mx + c gives slope m = 4 and y-intercept c = −7.'],
      ['A polynomial of degree 3 is called a:', ['Linear polynomial', 'Quadratic polynomial', 'Cubic polynomial', 'Biquadratic polynomial'], 2, 'Degree 1 = linear, 2 = quadratic, 3 = cubic, 4 = biquadratic.'],
      ['If p(x) = x + 3, then p(x) + p(−x) is equal to:', ['3', '2x', '0', '6'], 3, '(x + 3) + (−x + 3) = 6.'],
      ['The number of zeros a linear polynomial ax + b (a ≠ 0) can have is:', ['0', 'Exactly 1', '2', 'Infinitely many'], 1, 'Every linear equation ax + b = 0 (a ≠ 0) has a unique root x = −b/a.'],
    ],
  ],
  [
    'Sequences and Progressions',
    [
      ['The 10th term of the Arithmetic Progression 5, 8, 11, 14, ... is:', ['30', '32', '35', '29'], 1, 'a₁₀ = 5 + (10 − 1)(3) = 5 + 27 = 32.'],
      ['The common difference of the AP 3, 1, −1, −3, ... is:', ['2', '−2', '3', '−1'], 1, 'd = 1 − 3 = −2.'],
      ['The sum of the first n natural numbers (1 + 2 + 3 + ... + n) is:', ['n(n − 1)/2', 'n(n + 1)/2', 'n²', 'n(n + 1)'], 1, 'Arithmetic sum Sₙ = n(1 + n)/2.'],
      ['The 6th term of the Geometric Progression 2, 6, 18, 54, ... is:', ['162', '486', '324', '243'], 1, 'a₆ = 2 × 3⁵ = 2 × 243 = 486.'],
      ['In a GP, the first term is 5 and the common ratio is 2. The 5th term is:', ['40', '80', '160', '20'], 1, 'a₅ = 5 × 2⁴ = 5 × 16 = 80.'],
      ['If aₙ = 3n + 2 defines a sequence, then the value of a₇ − a₄ is:', ['3', '6', '9', '12'], 2, 'a₇ = 23 and a₄ = 14, so a₇ − a₄ = 9.'],
      ['Which term of the AP 21, 18, 15, ... is zero?', ['6th', '7th', '8th', '9th'], 2, '21 + (n − 1)(−3) = 0 ⇒ n − 1 = 7 ⇒ n = 8th term.'],
      ['If a sequence is defined recursively by a₁ = 2 and aₙ = 2aₙ₋₁ + 1, then a₃ equals:', ['5', '9', '11', '15'], 2, 'a₂ = 2(2) + 1 = 5; a₃ = 2(5) + 1 = 11.'],
      ['The minimum number of moves required to solve the Tower of Hanoi puzzle with n disks is:', ['2ⁿ', '2ⁿ − 1', '2n − 1', 'n² − 1'], 1, 'Standard Tower of Hanoi recurrence gives M(n) = 2ⁿ − 1 moves.'],
      ['If 4, x, 16 are in Geometric Progression (with x > 0), then x equals:', ['8', '10', '12', '6'], 0, 'x² = 4 × 16 = 64 ⇒ x = 8.'],
    ],
  ],
  [
    'Exploring Algebraic Identities',
    [
      ['If x + 1/x = 5, then the value of x² + 1/x² is:', ['25', '23', '27', '20'], 1, '(x + 1/x)² = x² + 2 + 1/x² ⇒ 25 − 2 = 23.'],
      ['The factorisation of 4x² + 8x + 3 is:', ['(2x + 1)(2x + 3)', '(x + 1)(x + 3)', '(2x + 2)(2x + 5)', '(2x − 1)(2x − 3)'], 0, '4x² + 2x + 6x + 3 = 2x(2x + 1) + 3(2x + 1) = (2x + 1)(2x + 3).'],
      ['Using algebraic identities, the value of 103 × 97 is:', ['9991', '9981', '10009', '9999'], 0, '(100 + 3)(100 − 3) = 10000 − 9 = 9991.'],
      ['If a + b + c = 0, then a³ + b³ + c³ is equal to:', ['0', 'abc', '3abc', '2abc'], 2, 'Identity a³ + b³ + c³ − 3abc = (a + b + c)(...) = 0 when a + b + c = 0.'],
      ['The value of 249² − 248² is:', ['1', '477', '487', '497'], 3, '(249 − 248)(249 + 248) = 1 × 497 = 497.'],
      ['The expansion of (2x − 3y)² is:', ['4x² − 9y²', '4x² − 6xy + 9y²', '4x² − 12xy + 9y²', '4x² + 12xy + 9y²'], 2, '(2x)² − 2(2x)(3y) + (3y)² = 4x² − 12xy + 9y².'],
      ['If x − y = 4 and xy = 12, then x³ − y³ equals:', ['64', '208', '144', '180'], 1, 'x³ − y³ = (x − y)³ + 3xy(x − y) = 64 + 3(12)(4) = 208.'],
      ['One of the factors of (25x² − 1) + (1 + 5x)² is:', ['5 + x', '5 − x', '5x − 1', '10x'], 3, '(5x − 1)(5x + 1) + (5x + 1)² = (5x + 1)(5x − 1 + 5x + 1) = 10x(5x + 1).'],
      ['If a + b + c = 9 and ab + bc + ca = 26, then a² + b² + c² is:', ['29', '35', '55', '81'], 0, 'a² + b² + c² = (a + b + c)² − 2(ab + bc + ca) = 81 − 52 = 29.'],
      ['The simplified form of (x² − 9) / (x − 3) for x ≠ 3 is:', ['x − 3', 'x + 3', 'x + 9', 'x − 9'], 1, '(x − 3)(x + 3)/(x − 3) = x + 3.'],
    ],
  ],
  [
    'Linear Equations in Two Variables',
    [
      ['The linear equation 2x − 5y = 7 has:', ['A unique solution', 'Two solutions', 'Infinitely many solutions', 'No solution'], 2, 'A single linear equation in two variables represents a line with infinitely many points.'],
      ['The graph of the linear equation 2x + 3y = 6 cuts the y-axis at the point:', ['(2, 0)', '(0, 3)', '(3, 0)', '(0, 2)'], 3, 'On y-axis, x = 0 ⇒ 3y = 6 ⇒ y = 2 ⇒ (0, 2).'],
      ['If (2, 0) is a solution of the linear equation 2x + 3y = k, then the value of k is:', ['4', '6', '5', '2'], 0, 'k = 2(2) + 3(0) = 4.'],
      ['The equation x = 7, in two variables, can be written as:', ['1·x + 1·y = 7', '1·x + 0·y = 7', '0·x + 1·y = 7', '0·x + 0·y = 7'], 1, 'Standard two-variable form is 1·x + 0·y = 7.'],
      ['Any point on the x-axis is of the form:', ['(x, y)', '(0, y)', '(x, 0)', '(x, x)'], 2, 'Every point on the x-axis has y-coordinate equal to 0.'],
      ['The graph of y = 6 is a line:', ['Parallel to x-axis at distance 6 units from origin', 'Parallel to y-axis', 'Passing through origin', 'Intersecting both axes'], 0, 'y = constant always represents a horizontal line parallel to the x-axis.'],
      ['The solution of the pair of equations x + y = 10 and x − y = 4 is:', ['(7, 3)', '(3, 7)', '(6, 4)', '(8, 2)'], 0, 'Adding both gives 2x = 14 ⇒ x = 7, so y = 3.'],
      ['A pair of linear equations a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0 is inconsistent (parallel lines) if:', ['a₁/a₂ ≠ b₁/b₂', 'a₁/a₂ = b₁/b₂ = c₁/c₂', 'a₁/a₂ = b₁/b₂ ≠ c₁/c₂', 'a₁b₂ = 0'], 2, 'Parallel non-intersecting lines have equal slopes (a₁/a₂ = b₁/b₂) and distinct intercepts (≠ c₁/c₂).'],
      ['The point of the form (a, −a) always lies on the line:', ['x = a', 'y = −a', 'y = x', 'x + y = 0'], 3, 'Adding coordinates gives a + (−a) = 0, so x + y = 0.'],
      ['If a linear equation has solutions (−2, 2), (0, 0), and (2, −2), then it is of the form:', ['y − x = 0', 'x + y = 0', '−2x + y = 0', '−x + 2y = 0'], 1, 'For each point, x + y = 0 (−2 + 2 = 0, 0 + 0 = 0, 2 − 2 = 0).'],
    ],
  ],
  [
    'Coordinate Geometry',
    [
      ['The distance of the point P(−6, 8) from the origin is:', ['8', '2√7', '10', '6'], 2, '√((−6)² + 8²) = √(36 + 64) = √100 = 10.'],
      ['Point (−3, 5) lies in which quadrant?', ['First', 'Second', 'Third', 'Fourth'], 1, 'x < 0 and y > 0 lies in Quadrant II.'],
      ['The perpendicular distance of the point P(3, 4) from the y-axis is:', ['3', '4', '5', '7'], 0, 'Distance from y-axis is |x| = 3.'],
      ['The midpoint of the line segment joining A(−2, 8) and B(−6, −4) is:', ['(−4, 2)', '(4, 2)', '(−4, −6)', '(2, −4)'], 0, '((−2 − 6)/2, (8 − 4)/2) = (−4, 2).'],
      ['The distance between the points A(0, 6) and B(0, −2) is:', ['6', '8', '4', '2'], 1, '|6 − (−2)| = 8 units along the y-axis.'],
      ['Abscissa of all points on the y-axis is:', ['0', '1', '−1', 'Any number'], 0, 'Every point on the y-axis has x = 0 (abscissa = 0).'],
      ['If the coordinates of two points are P(−2, 3) and Q(−3, 5), then (abscissa of P) − (abscissa of Q) is:', ['−5', '1', '−1', '−2'], 1, '−2 − (−3) = −2 + 3 = 1.'],
      ['The point which lies on the y-axis at a distance of 5 units in the negative direction of y-axis is:', ['(0, 5)', '(5, 0)', '(0, −5)', '(−5, 0)'], 2, 'x = 0 and y = −5 ⇒ (0, −5).'],
      ['The points (0, 0), (3, 0), and (0, 4) form a:', ['Equilateral triangle', 'Isosceles triangle', 'Right-angled triangle', 'Collinear set'], 2, 'Sides lie along the perpendicular axes (3-4-5 right triangle).'],
      ['The signs of the abscissa and ordinate of a point in the fourth quadrant are respectively:', ['(+, +)', '(−, −)', '(−, +)', '(+, −)'], 3, 'Quadrant IV has positive x and negative y: (+, −).'],
    ],
  ],
  [
    "Introduction to Euclid's Geometry",
    [
      ['The number of dimensions a solid has is:', ['1', '2', '3', '0'], 2, 'Solids have 3 dimensions (length, breadth, height).'],
      ['The number of dimensions a surface has is:', ['1', '2', '3', '0'], 1, 'A surface has length and breadth only (2 dimensions).'],
      ['Euclid stated that "all right angles are equal to one another" in the form of:', ['An axiom', 'A definition', 'A postulate', 'A proof'], 2, "This is Euclid's Fourth Postulate."],
      ['"Lines are parallel if they do not intersect" is stated in the form of:', ['An axiom', 'A definition', 'A postulate', 'A theorem'], 1, 'Parallel lines are defined as coplanar lines that never intersect.'],
      ["According to Euclid's Axiom 5, the whole is always:", ['Equal to the part', 'Less than the part', 'Greater than the part', 'Half the part'], 2, "Euclid's Axiom 5: The whole is greater than the part."],
      ['The boundaries of solids are:', ['Surfaces', 'Curves', 'Lines', 'Points'], 0, 'Solids are bounded by surfaces, surfaces by curves/lines, and lines by points.'],
      ['How many straight lines can be drawn passing through two distinct points?', ['0', '1', '2', 'Infinitely many'], 1, 'Through two distinct points, a unique straight line can pass.'],
      ["If a = b and b = c, then a = c. This is Euclid's:", ['First Axiom', 'Second Axiom', 'Third Axiom', 'Fourth Axiom'], 0, 'Axiom 1: Things equal to the same thing are equal to one another.'],
      ['Euclid divided his famous treatise "The Elements" into how many chapters (books)?', ['13', '12', '11', '9'], 0, "Euclid's Elements consists of 13 books."],
      ['In ancient India, the altars whose shapes were combinations of rectangles, triangles, and trapeziums were described in:', ['Sulbasutras', 'Elements', 'Aryabhatiya', 'Lilavati'], 0, 'Vedic altar geometry was documented in the Sulbasutras.'],
    ],
  ],
  [
    'Lines and Angles',
    [
      ['If two complementary angles are in the ratio 2 : 3, then the larger angle is:', ['36°', '54°', '72°', '108°'], 1, '2x + 3x = 90° ⇒ x = 18° ⇒ larger = 3 × 18° = 54°.'],
      ['An angle is 14° more than its complementary angle. Its measure is:', ['38°', '52°', '62°', '76°'], 1, 'x + (x − 14) = 90° ⇒ 2x = 104° ⇒ x = 52°.'],
      ['The supplement of an angle of 115° is:', ['55°', '65°', '75°', '85°'], 1, '180° − 115° = 65°.'],
      ['If two parallel lines are intersected by a transversal, the sum of interior angles on the same side of the transversal is:', ['90°', '180°', '270°', '360°'], 1, 'Co-interior angles on the same side of a transversal are supplementary (180°).'],
      ['The angles of a triangle are in the ratio 2 : 3 : 4. The largest angle of the triangle is:', ['40°', '60°', '80°', '100°'], 2, '2x + 3x + 4x = 180° ⇒ x = 20° ⇒ largest = 4 × 20° = 80°.'],
      ['If one angle of a linear pair is 72°, the other angle is:', ['18°', '98°', '108°', '118°'], 2, 'Linear pair sums to 180° ⇒ 180° − 72° = 108°.'],
      ['Vertically opposite angles formed by two intersecting lines are always:', ['Complementary', 'Supplementary', 'Equal', 'Acute'], 2, 'Vertically opposite angles are equal in measure.'],
      ['An exterior angle of a triangle is 105° and its two interior opposite angles are equal. Each equal angle is:', ['37.5°', '52.5°', '72.5°', '75°'], 1, '2x = 105° ⇒ x = 52.5°.'],
      ['If one of the angles of a triangle is 130°, then the angle between the bisectors of the other two angles is:', ['50°', '65°', '145°', '155°'], 3, 'Angle = 90° + 130°/2 = 90° + 65° = 155°.'],
      ['Lines which are parallel to the same line are:', ['Perpendicular to each other', 'Parallel to each other', 'Intersecting', 'Skew'], 1, 'Parallelism to the same line makes two lines parallel to each other.'],
    ],
  ],
]);

// Supporting Science / Social Science / English / Hindi Class 9 practice questions
const CLASS9_OTHER = [
  ...buildSubjectQuestions('c9_s', CLASS9_TRACK, 'Science', [
    [
      'Journey Inside the Atom (Chem)',
      [
        ['What is the maximum number of electrons that can be accommodated in the L-shell (n = 2)?', ['2', '8', '18', '32'], 1, 'By 2n² rule, for n = 2 (L-shell), max electrons = 2(2)² = 8.'],
      ],
    ],
    [
      'How Forces Affect Motion (Phys)',
      [
        ['A constant force acts on an object of mass 5 kg for 2 s increasing its velocity from 3 m/s to 7 m/s. Find the force:', ['5 N', '10 N', '15 N', '20 N'], 1, 'F = m(v − u)/t = 5(7 − 3)/2 = 10 N.'],
      ],
    ],
    [
      'Atomic Foundations of Matter (Chem)',
      [
        ['What is the molecular mass of Calcium Carbonate (CaCO₃)? (Ca = 40, C = 12, O = 16)', ['68 u', '84 u', '100 u', '112 u'], 2, '40 + 12 + (3 × 16) = 100 u.'],
      ],
    ],
  ]),
  ...buildSubjectQuestions('c9_ss', CLASS9_TRACK, 'Social Science', [
    [
      'Early Humans & Civilisation',
      [
        ['Which prehistoric transition is associated with domestication of plants/animals and settled farming?', ['Palaeolithic', 'Mesolithic', 'Neolithic Revolution', 'Iron Age'], 2, 'The Neolithic Revolution marks the transition to agriculture and permanent settlements.'],
      ],
    ],
    [
      'The Price Puzzle',
      [
        ['When a government sets a maximum legal price below market equilibrium for essentials, it is called a:', ['Price floor', 'Price ceiling', 'Market clearing', 'Monopoly'], 1, 'A price ceiling caps the maximum price sellers may charge for essentials.'],
      ],
    ],
  ]),
  ...buildSubjectQuestions('c9_e', CLASS9_TRACK, 'English', [
    [
      'Reading, Grammar & Writing',
      [
        ['When an author uses "albeit" to introduce a counter-point before restating a claim, they are:', ['Abandoning their argument', 'Qualifying the claim to strengthen credibility', 'Changing the subject', 'Using sarcasm'], 1, 'Using "albeit" adds nuance and strengthens analytical credibility.'],
      ],
    ],
  ]),
  ...buildSubjectQuestions('c9_h', CLASS9_TRACK, 'Hindi', [
    [
      'अपठित बोध, व्याकरण एवं रचनात्मक लेखन',
      [
        ['“जहाँ उपमेय में उपमान की संभावना की जाए” वहाँ कौन-सा अलंकार होता है?', ['उपमा', 'रूपक', 'उत्प्रेक्षा', 'अनुप्रास'], 2, 'संभावना या कल्पना व्यक्त करने के लिए उत्प्रेक्षा अलंकार होता है।'],
      ],
    ],
  ]),
];

export const CLASS9_QUESTIONS = [...CLASS9_MATHS, ...CLASS9_OTHER];
