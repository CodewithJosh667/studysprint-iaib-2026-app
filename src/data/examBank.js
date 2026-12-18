import { addDays, getTodayStr } from '../utils/dateUtils.js';
import { DEFAULT_AVATAR_CONFIG } from '../utils/storage.js';
import { CLASS9_QUESTIONS } from './questionsClass9.js';
import { CLASS10_QUESTIONS } from './questionsClass10.js';
import { CLASS11_QUESTIONS } from './questionsClass11.js';
import { CLASS12_QUESTIONS } from './questionsClass12.js';

export const CLASS_OPTIONS = [
  'Class 9',
  'Class 10',
  'Class 11',
  'Class 12',
  'Dropper/Other',
];

export const STREAM_OPTIONS = [
  'PCM',
  'PCB',
  'JEE',
  'NEET',
  'Class 9',
  'Class 10',
];

export const BOARD_OPTIONS = ['CBSE', 'ICSE', 'State'];

export const DAILY_TARGET_OPTIONS = [2, 3, 4, 5, 6, 8];

export function getTrackOptionsForClass(studentClass = 'Class 11') {
  if (studentClass === 'Class 9') {
    return [
      { value: 'Class 9', label: 'Class 9 School Curriculum (NCERT 2026–27)' },
    ];
  }
  if (studentClass === 'Class 10') {
    return [
      { value: 'Class 10', label: 'Class 10 Board Curriculum (NCERT 2026–27)' },
    ];
  }
  if (studentClass === 'Dropper/Other') {
    return [
      { value: 'JEE', label: 'JEE (Main & Advanced — PCM)' },
      { value: 'NEET', label: 'NEET UG (Medical — PCB)' },
    ];
  }
  return [
    { value: 'PCM', label: `${studentClass} PCM (Physics, Chemistry & Maths)` },
    { value: 'PCB', label: `${studentClass} PCB (Physics, Chemistry & Biology Only)` },
    { value: 'JEE', label: 'JEE (Main & Advanced — PCM)' },
    { value: 'NEET', label: 'NEET UG (Medical — PCB)' },
  ];
}

export function normalizeExamStreamForClass(studentClass = 'Class 11', currentStream = 'JEE') {
  if (studentClass === 'Class 9') return 'Class 9';
  if (studentClass === 'Class 10') return 'Class 10';
  if (studentClass === 'Dropper/Other') {
    return currentStream === 'NEET' || currentStream === 'PCB' ? 'NEET' : 'JEE';
  }
  if (
    currentStream === 'PCM' ||
    currentStream === 'PCB' ||
    currentStream === 'JEE' ||
    currentStream === 'NEET'
  ) {
    return currentStream;
  }
  if (
    currentStream === 'School Boards' ||
    currentStream === 'Class Boards' ||
    currentStream === 'Class 11' ||
    currentStream === 'Class 12'
  ) {
    return 'PCM';
  }
  return 'PCM';
}

export function resolveTrackKey(examStream = 'JEE', studentClass = 'Class 11') {
  if (studentClass === 'Class 9' || examStream === 'Class 9') return 'Class 9';
  if (studentClass === 'Class 10' || examStream === 'Class 10') return 'Class 10';
  if (examStream === 'NEET') return 'NEET';
  if (examStream === 'JEE') return 'JEE';
  if (examStream === 'PCB') {
    return studentClass === 'Class 12' ? 'Class 12 PCB' : 'Class 11 PCB';
  }
  if (
    examStream === 'PCM' ||
    examStream === 'School Boards' ||
    examStream === 'Class Boards' ||
    examStream === 'Class 11' ||
    examStream === 'Class 12'
  ) {
    return studentClass === 'Class 12' || examStream === 'Class 12'
      ? 'Class 12 PCM'
      : 'Class 11 PCM';
  }
  return studentClass === 'Class 12' ? 'Class 12 PCM' : 'Class 11 PCM';
}

export function formatTrackBadge(examStream = 'JEE', studentClass = 'Class 11') {
  const key = resolveTrackKey(examStream, studentClass);
  if (key === 'Class 9') return 'NCERT 2026–27 (NCF-SE)';
  if (key === 'Class 10') return 'Boards (NCERT + AI)';
  if (key === 'Class 11 PCM' || key === 'Class 12 PCM') return 'PCM (Science Stream)';
  if (key === 'Class 11 PCB' || key === 'Class 12 PCB') return 'PCB (Biology Stream)';
  if (key === 'JEE') return 'JEE (Main & Adv)';
  if (key === 'NEET') return 'NEET UG (PCB)';
  return key;
}

export const TRACK_SYLLABUS_META = {
  'Class 9': {
    title: 'Track 1: Class 9 (CBSE / New NCF-SE 2023 NCERT 2026–27)',
    assessment: '80 Marks Theory + 20 Marks Internal Assessment across Ganita Manjari (with 80 Ch. 1–8 MCQs), Exploration, Understanding Society, Kaveri & Ganga.',
    removedTopics:
      'Old NCERT books fully replaced. Deleted/discontinued: Areas of Parallelograms & Constructions (Maths); Matter in Our Surroundings, standalone Gravitation, Why Do We Fall Ill, Improvement in Food Resources (Science); French/Russian Revolution, Nazism, Drainage, Palampur, Poverty, Food Security (SST); Beehive/Moments (English); Kshitij/Kritika/Sparsh/Sanchayan (Hindi).',
  },
  'Class 10': {
    title: 'Track 2: Class 10 (CBSE / NCERT 2026–27 • 310 Chapter MCQs)',
    assessment: '80 Marks Board Theory + 20 Internal across Maths (14 ch), Science (13 ch), Hindi Course A (11 units), AI 417 (5 units) & Social Science (19 ch).',
    removedTopics:
      "Maths: Euclid's Division Lemma, Division Algorithm for Polynomials, Cross-Multiplication, Completing the Square, Area of Similar Triangles & Pythagoras proofs, Frustum of a Cone, Constructions, Ogives. Science: Periodic Classification of Elements, Evolution (Ch. 8), Electric Motor/EMI/Generator (Ch. 12), Sources of Energy & Management of Natural Resources. SST: Age of Industrialisation (periodic tests only), Democracy & Diversity, Popular Struggles, Challenges to Democracy.",
  },
  'Class 11 PCM': {
    title: 'Track 3A: Class 11 PCM (CBSE / NCERT 2026–27 • 185 PCM MCQs)',
    assessment: 'Physics (14 ch) & Chemistry (9 ch): 70 Theory + 30 Practical; Mathematics (14 ch) & English Core: 80 Theory + 20 Internal.',
    removedTopics:
      "Physics: Physical World, Heat Engines/Carnot, Doppler Effect, Damped/Forced Oscillations. Chemistry: States of Matter, Hydrogen, s-Block, p-Block (Gr 13–14), Environmental Chemistry. Maths: Mathematical Induction, Mathematical Reasoning, Polar form of complex numbers, Special series sums.",
  },
  'Class 11 PCB': {
    title: 'Track 3B: Class 11 PCB (Biology Stream Only — NO Maths • 210 Chapter MCQs)',
    assessment: 'Dedicated PCB segregation covering Class 11 Physics (14 ch), Chemistry (9 ch) & all 19 NCERT Biology chapters (95 Biology MCQs) + English Core.',
    removedTopics:
      'Physics: Physical World, Heat Engines/Carnot, Doppler Effect, Damped/Forced Oscillations. Chemistry: States of Matter, Hydrogen, s-Block, p-Block (Gr 13–14), Environmental Chemistry. Biology: Transport in Plants, Mineral Nutrition, Digestion & Absorption, Earthworm/Cockroach, Eye & Ear.',
  },
  'Class 12 PCM': {
    title: 'Track 4A: Class 12 PCM (CBSE / NCERT 2026–27 • 185 PCM MCQs)',
    assessment: 'Physics (14 ch), Chemistry (10 ch): 70 Theory + 30 Practical; Mathematics (13 ch) & English Core: 80 Theory + 20 Internal.',
    removedTopics:
      "Physics: Potentiometer, Carbon resistors, Cyclotron, Earth's magnetism, Eddy currents, Polarisation, Radioactivity, Transistors & Logic gates. Chemistry: Solid State, Surface Chemistry, Metallurgy, p-Block (Gr 15–18), Polymers, Chemistry in Everyday Life. Maths: Binary operations, Elementary matrix inverse, MVT, Tangents & Normals, 3D Planes.",
  },
  'Class 12 PCB': {
    title: 'Track 4B: Class 12 PCB (Biology Stream Only — NO Maths • 185 Chapter MCQs)',
    assessment: 'Dedicated PCB segregation covering Class 12 Physics (14 ch), Chemistry (10 ch) & all 13 NCERT Biology chapters (65 Biology MCQs) + English Core.',
    removedTopics:
      "Physics: Potentiometer, Carbon resistors, Cyclotron, Earth's magnetism, Eddy currents, Polarisation, Radioactivity, Transistors & Logic gates. Chemistry: Solid State, Surface Chemistry, Metallurgy, p-Block (Gr 15–18), Polymers, Chemistry in Everyday Life. Biology: Reproduction in Organisms, Strategies for Enhancement in Food Production, Environmental Issues.",
  },
  JEE: {
    title: 'Track 5: JEE (Main & Advanced 2026–27 — PCM NTA Syllabus)',
    assessment: 'JEE Main (300 Marks: Physics, Chemistry, Maths — includes full Class 11 & 12 PCM chapter question bank). [Adv+] marks JEE Advanced additions.',
    removedTopics:
      'Physics: Communication Systems, Potentiometer, Cyclotron, Carnot engine, Doppler effect, Transistors. Chemistry: States of Matter, Surface Chemistry, Metallurgy, Hydrogen, s-Block, Environmental Chemistry, Polymers, Chemistry in Everyday Life (several remain in JEE Advanced). Maths: Mathematical Induction, Mathematical Reasoning, 3D Planes, Scalar/Vector Triple Products, Bernoulli Trials.',
  },
  NEET: {
    title: 'Track 6: NEET UG (2026–27 — PCB NMC Syllabus • NO Maths)',
    assessment: 'NEET UG (720 Marks: 45 Physics, 45 Chemistry, 90 Biology across Class 11 + Class 12 chapters — strictly PCB).',
    removedTopics:
      'Physics: Rolling motion on inclined plane (reduced), Carnot engine, Doppler effect, Potentiometer, Transistors. Chemistry: States of Matter, Solid State, Surface Chemistry, Metallurgy, Hydrogen, s-Block, Environmental Chemistry, Polymers, Chemistry in Everyday Life. Biology: Transport in Plants, Mineral Nutrition, Digestion & Absorption, Reproduction in Organisms, Strategies for Food Production, Environmental Issues, Earthworm, Sense Organs.',
  },
};

export function getSubjectsForStream(examStream = 'JEE', studentClass = 'Class 11') {
  const track = resolveTrackKey(examStream, studentClass);
  if (track === 'Class 9') {
    return ['Maths', 'Science', 'Social Science', 'English', 'Hindi'];
  }
  if (track === 'Class 10') {
    return ['Maths', 'Science', 'Social Science', 'Hindi', 'Artificial Intelligence', 'English'];
  }
  if (track === 'Class 11 PCB' || track === 'Class 12 PCB') {
    return ['Physics', 'Chemistry', 'Biology', 'English'];
  }
  if (track === 'Class 11 PCM' || track === 'Class 12 PCM') {
    return ['Physics', 'Chemistry', 'Maths', 'English'];
  }
  if (track === 'NEET') {
    return ['Physics', 'Chemistry', 'Biology'];
  }
  return ['Physics', 'Chemistry', 'Maths'];
}

const makeCh = (id, unit, subject, chapter, subTopics, weightage, priority = 'High', estMinutes = 45) => ({
  id,
  unit,
  subject,
  chapter,
  subTopics,
  weightage,
  priority,
  estMinutes,
});

const CLASS_9_SYLLABUS = [
  makeCh('c9_m1', 'Unit I / Ch. 1', 'Maths', 'Number System (The World of Numbers)', 'Rational & irrational numbers, decimal expansions, √2 & √3, square root spiral, rationalisation, laws of exponents', '7 Marks', 'High', 45),
  makeCh('c9_m2', 'Unit II / Ch. 2', 'Maths', 'Introduction to Linear Polynomials', 'Algebraic expressions, degree of polynomials, linear polynomials, slope & y-intercept (y = ax + b), zeros of polynomials', '~5 Marks (Unit II: 20)', 'High', 45),
  makeCh('c9_m3', 'Unit II / Ch. 3', 'Maths', 'Sequences and Progressions', 'Explicit & recursive rules, Arithmetic Progressions (nth term, sum), Geometric Progressions (nth term, fractals, Tower of Hanoi)', '~5 Marks (Unit II: 20)', 'High', 45),
  makeCh('c9_m4', 'Unit II / Ch. 4', 'Maths', 'Exploring Algebraic Identities', 'Algebraic identities & geometric proofs, factorisation of algebraic expressions, simplifying rational expressions', '~5 Marks (Unit II: 20)', 'High', 45),
  makeCh('c9_m5', 'Unit II / Ch. 5', 'Maths', 'Linear Equations in Two Variables', 'Slope-intercept form, graphing linear equations, pair of linear equations in two variables, consistency, substitution solutions', '~5 Marks (Unit II: 20)', 'High', 45),
  makeCh('c9_m6', 'Unit III / Ch. 6', 'Maths', 'Coordinate Geometry', '2D Cartesian plane, distance between two points, midpoint formula, verifying geometric properties via coordinates', '4 Marks', 'Medium', 35),
  makeCh('c9_m7', 'Unit IV / Ch. 7', 'Maths', "Introduction to Euclid's Geometry", "Historical origins of geometry, axioms of measurement, Euclid's postulates, deductive justification", '~3 Marks (Unit IV: 25)', 'Low', 30),
  makeCh('c9_m8', 'Unit IV / Ch. 8', 'Maths', 'Lines and Angles', 'Rays, angle measures, pairs of angles, intersecting & parallel lines, transitivity of parallelism, triangle angle properties', '~5 Marks (Unit IV: 25)', 'High', 45),
  makeCh('c9_m9', 'Unit IV / Ch. 9', 'Maths', 'Triangles – Congruence Theorems', 'Conditions of congruence (SAS, ASA, SSS, RHS) & proofs, triangle theorems, propositions & converses', '~6 Marks (Unit IV: 25)', 'High', 50),
  makeCh('c9_m10', 'Unit IV / Ch. 10', 'Maths', '4-gons (Quadrilaterals)', 'Properties of parallelograms, theorems & proofs, Mid-Point Theorem & applications, central symmetry', '~5 Marks (Unit IV: 25)', 'Medium', 45),
  makeCh('c9_m11', 'Unit IV / Ch. 11', 'Maths', 'Circles', 'Centre, radius, diameter, chords & subtended angles, perpendicular bisectors, distance of chords from centre, cyclic quadrilaterals', '~6 Marks (Unit IV: 25)', 'High', 50),
  makeCh('c9_m12', 'Unit V / Ch. 12', 'Maths', 'Area and Perimeter', "Area & perimeter of plane figures, Heron's formula, Brahmagupta's formula & real-life applications", '~6 Marks (Unit V: 14)', 'Medium', 40),
  makeCh('c9_m13', 'Unit V / Ch. 13', 'Maths', 'Surface Area and Volume', 'Visualising 3D from 2D, surface areas & volumes of cubes, cuboids, spheres, hemispheres, right circular cylinders, cones', '~8 Marks (Unit V: 14)', 'High', 50),
  makeCh('c9_m14', 'Unit VI / Ch. 14', 'Maths', 'Statistics', 'Data collection, graphical representation, measures of central tendency (mean, median, mode)', '~5 Marks (Unit VI: 10)', 'Medium', 35),
  makeCh('c9_m15', 'Unit VI / Ch. 15', 'Maths', 'Introduction to Probability', 'Randomness, probability scale, empirical vs theoretical probability, sample space & events, tree diagrams', '~5 Marks (Unit VI: 10)', 'Medium', 35),

  makeCh('c9_s1', 'Intro / Ch. 1', 'Science', 'Exploration – Secondary Science', 'Nature & scope of science, scientific inquiry, observation, experimentation, measurement, sustainable development', 'Internal / Integrated', 'Low', 30),
  makeCh('c9_s2', 'Unit I / Ch. 2', 'Science', 'Cell – Building Block of Life (Bio)', 'Plant vs animal cells, prokaryotic vs eukaryotic, organelles, cell division & cancer', '~7 Marks (Unit I: 27)', 'High', 45),
  makeCh('c9_s3', 'Unit I / Ch. 3', 'Science', 'Tissues in Action (Bio)', 'Plant tissues (meristematic, permanent), animal tissues (epithelial, connective, muscular, nervous), joints', '~7 Marks (Unit I: 27)', 'High', 45),
  makeCh('c9_s4', 'Unit I / Ch. 11', 'Science', 'Reproduction (Bio)', 'Asexual & sexual reproduction, flowering plants, human reproductive systems, reproductive health', '~7 Marks (Unit I: 27)', 'High', 45),
  makeCh('c9_s5', 'Unit I / Ch. 12', 'Science', 'Patterns in Life – Diversity (Bio)', 'Cellular organisation & nutrition, Five-Kingdom classification, binomial nomenclature, viruses', '~6 Marks (Unit I: 27)', 'Medium', 40),
  makeCh('c9_s6', 'Unit II / Ch. 5', 'Science', 'Mixtures & Separation (Chem)', 'Homogeneous/heterogeneous mixtures, solutions, colloids, crystallisation, distillation, chromatography', '~8 Marks (Unit II: 25)', 'High', 45),
  makeCh('c9_s7', 'Unit II / Ch. 8', 'Science', 'Journey Inside the Atom (Chem)', 'Subatomic particles, Thomson/Rutherford/Bohr models, K/L/M/N shells, valency, isotopes, isobars', '~9 Marks (Unit II: 25)', 'High', 50),
  makeCh('c9_s8', 'Unit II / Ch. 9', 'Science', 'Atomic Foundations of Matter (Chem)', "Conservation of mass, constant proportion, Dalton's theory, ions, chemical formulae, molecular mass", '~8 Marks (Unit II: 25)', 'High', 45),
  makeCh('c9_s9', 'Unit III / Ch. 4', 'Science', 'Describing Motion Around Us (Phys)', 'Straight-line motion, distance-time & velocity-time graphs, kinematic equations, uniform circular motion', '~6 Marks (Unit III: 23)', 'High', 45),
  makeCh('c9_s10', 'Unit III / Ch. 6', 'Science', 'How Forces Affect Motion (Phys)', "Friction, Newton's First, Second & Third Laws, inertia, momentum & applications", '~6 Marks (Unit III: 23)', 'High', 45),
  makeCh('c9_s11', 'Unit III / Ch. 7', 'Science', 'Work, Energy & Simple Machines (Phys)', 'Work, kinetic & potential energy, conservation of energy, power, pulley/inclined plane/lever', '~6 Marks (Unit III: 23)', 'High', 45),
  makeCh('c9_s12', 'Unit III / Ch. 10', 'Science', 'Sound Waves (Phys)', 'Wavelength, frequency, amplitude, pitch, reflection, echo, reverberation, echolocation', '~5 Marks (Unit III: 23)', 'Medium', 40),
  makeCh('c9_s13', 'Unit IV / Ch. 13', 'Science', 'Earth as a System (Earth Sci.)', 'Interconnected Earth system, solar radiation, EM spectrum, biogeochemical cycles (water, C, N, O)', '5 Marks', 'Medium', 35),

  makeCh('c9_ss1', 'Intro / Pt.I Ch. 1', 'Social Science', 'Understanding Social Science', 'Meaning, scope & relevance linking History, Geography, Civics & Economics', '~2–4 Marks', 'Low', 30),
  makeCh('c9_ss2', 'Hist / Pt.I Ch. 4', 'Social Science', 'Early Humans & Civilisation', 'Palaeolithic, Mesolithic, Neolithic revolution, Harappan & contemporary civilisations', '~7 Marks (Hist: 20)', 'High', 45),
  makeCh('c9_ss3', 'Hist / Pt.I Ch. 5', 'Social Science', 'State & Society up to 1000 CE', 'Vedic Age, early empire administration, Indian Knowledge Traditions, trade routes, guilds', '~7 Marks (Hist: 20)', 'High', 45),
  makeCh('c9_ss4', 'Hist / Pt.II Ch. 3', 'Social Science', 'Resistance & Resilience (1000–1700 CE)', 'Safeguarding sovereignty, Bhakti tradition, forts & fortifications, economic expansion', '~6 Marks (Hist: 20)', 'High', 45),
  makeCh('c9_ss5', 'Geo / Pt.I Ch. 2', 'Social Science', "Shaping of the Earth's Surface", "Plate tectonics, Earth's interior, weathering & erosion, earthquakes, landslides, GLOF", '~6 Marks (Geo: 20)', 'High', 45),
  makeCh('c9_ss6', 'Geo / Pt.I Ch. 3', 'Social Science', 'Atmosphere and Climate', 'Atmosphere composition, weather vs climate, Indian monsoons & seasons, climate change', '~5 Marks (Geo: 20)', 'High', 40),
  makeCh('c9_ss7', 'Geo / Pt.II Ch. 1', 'Social Science', 'Oceans and Life', 'Ocean floor relief, waves, tides, currents, marine resources, cyclones, tsunamis', '~5 Marks (Geo: 20)', 'Medium', 40),
  makeCh('c9_ss8', 'Geo / Pt.II Ch. 2', 'Social Science', 'Life on Earth', "Biomes, biosphere reserves in India, forests & ecotourism, wildlife conservation", '~4 Marks (Geo: 20)', 'Medium', 35),
  makeCh('c9_ss9', 'Pol / Pt.I Ch. 6', 'Social Science', 'Democracy', 'Meaning, core features, types of democracy, historical roots of democracy in India', '~7 Marks (Pol: 20)', 'High', 40),
  makeCh('c9_ss10', 'Pol / Pt.I Ch. 7', 'Social Science', 'Elections', 'Constituencies, electoral rolls, election machinery, party system in India', '~7 Marks (Pol: 20)', 'High', 40),
  makeCh('c9_ss11', 'Pol / Pt.II Ch. 4', 'Social Science', 'Governance and Public Policy', 'Evolution of governance, public policy formulation & implementation, role of citizens', '~6 Marks (Pol: 20)', 'Medium', 35),
  makeCh('c9_ss12', 'Eco / Pt.I Ch. 8', 'Social Science', 'Building Blocks in Economics', 'Scarcity & choice, central economic problems, market vs planned vs mixed economies', '~5 Marks (Eco: 20)', 'High', 40),
  makeCh('c9_ss13', 'Eco / Pt.I Ch. 9', 'Social Science', 'The Price Puzzle', 'Laws of demand & supply, price ceilings, market failures', '~5 Marks (Eco: 20)', 'High', 40),
  makeCh('c9_ss14', 'Eco / Pt.II Ch. 5', 'Social Science', 'Managing Personal Finances', 'Pillars of personal finance, budgeting, saving & investment instruments, income tax basics', '~5 Marks (Eco: 20)', 'Medium', 35),
  makeCh('c9_ss15', 'Eco / Pt.II Ch. 6', 'Social Science', 'From Ideas to Startups', 'Entrepreneurship, startup ecosystem in India, MSMEs, business plan stages', '~5 Marks (Eco: 20)', 'Medium', 35),

  makeCh('c9_e1', 'English Sec A & B', 'English', 'Reading, Grammar & Writing', 'Unseen Passages (20); Tenses, Modals, Reported Speech, Conditionals, Clauses, Determiners; Paragraphs/Letters/Notices (30)', '50 Marks', 'High', 40),
  makeCh('c9_e2', 'English Sec C', 'English', 'Kaveri Units 1–8 (Prose + Poetry)', 'Kaveri Prose & Poetry Units 1–8', '30 Marks', 'High', 45),
  makeCh('c9_h1', 'Hindi खंड क, ख, घ', 'Hindi', 'अपठित बोध, व्याकरण एवं रचनात्मक लेखन', 'अपठित बोध (14); उपसर्ग-प्रत्यय, पद-भेद, वाक्य भेद, अलंकार/मुहावरे (16); लेखन (20)', '50 Marks', 'High', 40),
  makeCh('c9_h2', 'Hindi खंड ग', 'Hindi', 'गंगा (पाठ 1–12: गद्य व काव्य)', 'गद्य (दो बैलों की कथा, क्या लिखूँ?, रीढ़ की हड्डी आदि) व काव्य (रैदास, राम-लक्ष्मण-परशुराम संवाद आदि)', '30 Marks', 'High', 45),
];

const CLASS_10_SYLLABUS = [
  makeCh('c10_m1', 'Unit I / Ch. 1', 'Maths', 'Real Numbers', 'Fundamental Theorem of Arithmetic, HCF & LCM via prime factorisation, irrationality of √2, √3, √5', '6 Marks (Unit I)', 'High', 45),
  makeCh('c10_m2', 'Unit II / Ch. 2', 'Maths', 'Polynomials', 'Zeros of polynomial, geometrical meaning, relation between zeros & coefficients of quadratics', '~4 Marks (Unit II: 20)', 'High', 40),
  makeCh('c10_m3', 'Unit II / Ch. 3', 'Maths', 'Pair of Linear Equations in Two Variables', 'Graphical method, consistency/inconsistency, substitution and elimination methods', '~5 Marks (Unit II: 20)', 'High', 45),
  makeCh('c10_m4', 'Unit II / Ch. 4', 'Maths', 'Quadratic Equations', 'ax² + bx + c = 0, factorisation, quadratic formula, discriminant & nature of roots', '~6 Marks (Unit II: 20)', 'High', 50),
  makeCh('c10_m5', 'Unit II / Ch. 5', 'Maths', 'Arithmetic Progressions', 'nth term and sum of first n terms of an AP with daily-life applications', '~5 Marks (Unit II: 20)', 'High', 45),
  makeCh('c10_m6', 'Unit IV / Ch. 6', 'Maths', 'Triangles', "Similarity, Basic Proportionality Theorem (Thales' Theorem) & converse, AAA, SSS, SAS", '~8 Marks (Unit IV: 15)', 'High', 55),
  makeCh('c10_m7', 'Unit III / Ch. 7', 'Maths', 'Coordinate Geometry', 'Distance formula, section formula (internal division)', '6 Marks (Unit III)', 'High', 45),
  makeCh('c10_m8', 'Unit V / Ch. 8', 'Maths', 'Introduction to Trigonometry', 'Acute ratios at 0°–90°, sin²A + cos²A = 1 and derived identities', '~7 Marks (Unit V: 12)', 'High', 50),
  makeCh('c10_m9', 'Unit V / Ch. 9', 'Maths', 'Some Applications of Trigonometry', 'Line of sight, angle of elevation & depression problems (30°/45°/60°)', '~5 Marks (Unit V: 12)', 'High', 45),
  makeCh('c10_m10', 'Unit IV / Ch. 10', 'Maths', 'Circles', 'Tangent perpendicular to radius, equal lengths of tangents from an external point', '~7 Marks (Unit IV: 15)', 'High', 45),
  makeCh('c10_m11', 'Unit VI / Ch. 11', 'Maths', 'Areas Related to Circles', 'Areas of sectors and segments (60°, 90°, 120°)', '~4 Marks (Unit VI: 10)', 'Medium', 40),
  makeCh('c10_m12', 'Unit VI / Ch. 12', 'Maths', 'Surface Areas and Volumes', 'Combinations of two solids: cubes, cuboids, spheres, hemispheres, cylinders, cones', '~6 Marks (Unit VI: 10)', 'High', 50),
  makeCh('c10_m13', 'Unit VII / Ch. 13', 'Maths', 'Statistics', 'Mean (direct, assumed mean, step-deviation), median, and mode of grouped data', '~6 Marks (Unit VII: 11)', 'High', 45),
  makeCh('c10_m14', 'Unit VII / Ch. 14', 'Maths', 'Probability', 'Classical definition and simple problems (cards, dice, coins, bags)', '~5 Marks (Unit VII: 11)', 'Medium', 35),

  makeCh('c10_s1', 'Unit I / Ch. 1', 'Science', 'Chemical Reactions and Equations (Chem)', 'Balanced equations, combination, decomposition, displacement, double displacement, redox, rancidity', '~6 Marks (Unit I: 25)', 'High', 45),
  makeCh('c10_s2', 'Unit I / Ch. 2', 'Science', 'Acids, Bases and Salts (Chem)', 'H⁺ & OH⁻, pH scale, NaOH, bleaching powder, baking soda, washing soda, Plaster of Paris', '~6 Marks (Unit I: 25)', 'High', 45),
  makeCh('c10_s3', 'Unit I / Ch. 3', 'Science', 'Metals and Non-metals (Chem)', 'Properties, reactivity series, ionic compounds, metallurgy, corrosion & prevention', '~7 Marks (Unit I: 25)', 'High', 45),
  makeCh('c10_s4', 'Unit I / Ch. 4', 'Science', 'Carbon and its Compounds (Chem)', 'Covalent bonding, homologous series, IUPAC, ethanol, ethanoic acid, soaps & detergents', '~6 Marks (Unit I: 25)', 'High', 50),
  makeCh('c10_s5', 'Unit II / Ch. 5', 'Science', 'Life Processes (Bio)', 'Nutrition, respiration, transportation & excretion in plants and animals', '~9 Marks (Unit II: 25)', 'High', 55),
  makeCh('c10_s6', 'Unit II / Ch. 6', 'Science', 'Control and Coordination (Bio)', 'Tropic movements, plant hormones, human nervous system, reflex action, animal hormones', '~6 Marks (Unit II: 25)', 'High', 45),
  makeCh('c10_s7', 'Unit II / Ch. 7', 'Science', 'How do Organisms Reproduce? (Bio)', 'Asexual & sexual reproduction in plants and animals, reproductive health', '~6 Marks (Unit II: 25)', 'High', 45),
  makeCh('c10_s8', 'Unit II / Ch. 8', 'Science', 'Heredity (Bio)', "Mendel's laws of inheritance, sex determination in humans", '~4 Marks (Unit II: 25)', 'Medium', 40),
  makeCh('c10_s9', 'Unit III / Ch. 9', 'Science', 'Light – Reflection & Refraction (Phys)', 'Spherical mirrors, mirror/lens formula, magnification, refractive index, power of lens', '~8 Marks (Unit III: 12)', 'High', 55),
  makeCh('c10_s10', 'Unit III / Ch. 10', 'Science', 'Human Eye & Colourful World (Phys)', 'Defects of vision, prism dispersion, atmospheric refraction, scattering', '~4 Marks (Unit III: 12)', 'Medium', 40),
  makeCh('c10_s11', 'Unit IV / Ch. 11', 'Science', 'Electricity (Phys)', "Ohm's law, resistance, series/parallel combinations, Joule heating, electric power", '~7 Marks (Unit IV: 13)', 'High', 50),
  makeCh('c10_s12', 'Unit IV / Ch. 12', 'Science', 'Magnetic Effects of Electric Current (Phys)', "Field lines, solenoid, Fleming's Left-Hand Rule, AC/DC, domestic circuits", '~6 Marks (Unit IV: 13)', 'High', 45),
  makeCh('c10_s13', 'Unit V / Ch. 13', 'Science', 'Our Environment (Bio)', 'Ecosystem, 10% energy flow law, ozone depletion, biodegradable/non-biodegradable waste', '5 Marks (Unit V)', 'Medium', 35),

  makeCh('c10_ss1', 'History / Ch. 1', 'Social Science', 'Rise of Nationalism in Europe', 'French Revolution, Unification of Germany & Italy, Balkans', '~6 Marks (Hist: 20)', 'High', 45),
  makeCh('c10_ss2', 'History / Ch. 2', 'Social Science', 'Nationalism in India', 'Non-Cooperation, Salt March / Civil Disobedience, Poona Pact (+ Map Work)', '~7 Marks (Hist: 20)', 'High', 50),
  makeCh('c10_ss3', 'History / Ch. 3', 'Social Science', 'Making of a Global World', 'Pre-modern world to Conquest, Disease & Silk Routes (Subtopics 1 to 1.3)', '~2 Marks (Hist: 20)', 'Low', 30),
  makeCh('c10_ss4', 'History / Ch. 5', 'Social Science', 'Print Culture & Modern World', 'Gutenberg press, growth of print in India, public debate & social reform', '~5 Marks (Hist: 20)', 'High', 45),
  makeCh('c10_ss5', 'Geography / Ch. 1', 'Social Science', 'Resources and Development', 'Resource planning, land utilisation, alluvial/black/laterite soils & conservation (+ Map)', '~3 Marks (Geo: 20)', 'Medium', 35),
  makeCh('c10_ss6', 'Geography / Ch. 2', 'Social Science', 'Forest and Wildlife Resources', 'Biodiversity, Project Tiger, forest conservation & community roles', '~2 Marks (Geo: 20)', 'Low', 30),
  makeCh('c10_ss7', 'Geography / Ch. 3', 'Social Science', 'Water Resources', 'Multi-purpose river projects, rainwater harvesting, dams (+ Map)', '~3 Marks (Geo: 20)', 'Medium', 35),
  makeCh('c10_ss8', 'Geography / Ch. 4', 'Social Science', 'Agriculture', 'Farming types, Rabi/Kharif/Zaid, major crops, Bhoodan-Gramdan (+ Map)', '~4 Marks (Geo: 20)', 'High', 40),
  makeCh('c10_ss9', 'Geography / Ch. 5', 'Social Science', 'Minerals and Energy Resources', 'Iron, manganese, coal, conventional & non-conventional energy (+ Map)', '~4 Marks (Geo: 20)', 'High', 40),
  makeCh('c10_ss10', 'Geography / Ch. 6', 'Social Science', 'Manufacturing Industries', 'Agro-based & mineral-based industries, industrial pollution (+ Map)', '~4 Marks (Geo: 20)', 'High', 40),
  makeCh('c10_ss11', 'Geography / Ch. 7', 'Social Science', 'Lifelines of National Economy', 'Map pointing only: Major Sea Ports and International Airports of India', 'Map Only', 'Low', 25),
  makeCh('c10_ss12', 'Pol. Sci. / Ch. 1', 'Social Science', 'Power Sharing', 'Belgium & Sri Lanka models, horizontal & vertical forms of power sharing', '~5 Marks (Pol: 20)', 'High', 40),
  makeCh('c10_ss13', 'Pol. Sci. / Ch. 2', 'Social Science', 'Federalism', 'Union/State/Concurrent lists, Coming/Holding Together, 1992 Decentralisation', '~5 Marks (Pol: 20)', 'High', 40),
  makeCh('c10_ss14', 'Pol. Sci. / Ch. 3', 'Social Science', 'Gender, Religion and Caste', 'Secular state, political representation, social diversity', '~3 Marks (Pol: 20)', 'Medium', 35),
  makeCh('c10_ss15', 'Pol. Sci. / Ch. 4', 'Social Science', 'Political Parties', 'Multi-party system, Election Commission, national/state parties, challenges', '~4 Marks (Pol: 20)', 'High', 40),
  makeCh('c10_ss16', 'Pol. Sci. / Ch. 5', 'Social Science', 'Outcomes of Democracy', 'Accountable, responsive & legitimate governance, transparency, dignity', '~3 Marks (Pol: 20)', 'Medium', 35),
  makeCh('c10_ss17', 'Economics / Ch. 1', 'Social Science', 'Development', 'Per capita income, UNDP HDI, literacy, IMR, sustainable development', '~5 Marks (Eco: 20)', 'High', 40),
  makeCh('c10_ss18', 'Economics / Ch. 2', 'Social Science', 'Sectors of the Indian Economy', 'Primary/Secondary/Tertiary, GDP, MGNREGA 2005, organised vs unorganised', '~5 Marks (Eco: 20)', 'High', 40),
  makeCh('c10_ss19', 'Economics / Ch. 3', 'Social Science', 'Money and Credit', 'RBI currency issue, collateral, SHGs, formal vs informal credit', '~5 Marks (Eco: 20)', 'High', 40),
  makeCh('c10_ss20', 'Economics / Ch. 4', 'Social Science', 'Globalisation & Indian Economy', 'Liberalisation, MNC investments, WTO, trade barriers', '~5 Marks (Eco: 20)', 'High', 40),

  // Hindi Course A (11 units matching Class 10th.pdf)
  makeCh('c10_h1', 'काव्य खंड 1', 'Hindi', 'सूरदास के पद (काव्य खंड 1)', 'सूरदास के पद: बड़भागी व्यंग्य, हारिल की लकड़ी, योग संदेश व राजधर्म', '~5 Marks', 'High', 35),
  makeCh('c10_h2', 'काव्य खंड 2', 'Hindi', 'राम-लक्ष्मण-परशुराम संवाद (काव्य खंड 2)', 'तुलसीदास (रामचरितमानस): शिव धनुष प्रसंग, लक्ष्मण-परशुराम संवाद', '~5 Marks', 'High', 35),
  makeCh('c10_h3', 'काव्य खंड 3', 'Hindi', 'आत्मकथ्य (काव्य खंड 3)', 'जयशंकर प्रसाद: आत्मकथ्य कविता व हंस पत्रिका प्रसंग', '~4 Marks', 'Medium', 30),
  makeCh('c10_h4', 'काव्य खंड 4', 'Hindi', 'उत्साह और अट नहीं रही है (काव्य खंड 4)', 'सूर्यकांत त्रिपाठी निराला: आह्वान गीत एवं फागुन वर्णन', '~5 Marks', 'High', 35),
  makeCh('c10_h5', 'काव्य खंड 5', 'Hindi', 'यह दंतुरित मुसकान और फसल (काव्य खंड 5)', 'नागार्जुन: दंतुरित मुसकान व फसल निर्माण के तत्व', '~4 Marks', 'Medium', 30),
  makeCh('c10_h6', 'काव्य खंड 6', 'Hindi', 'संगतकार (काव्य खंड 6)', 'मंगलेश डबराल: संगतकार की भूमिका एवं मनुष्यता', '~4 Marks', 'Medium', 30),
  makeCh('c10_h7', 'गद्य खंड 1', 'Hindi', 'नेताजी का चश्मा (गद्य खंड 1)', 'स्वयं प्रकाश: देशभक्ति, कैप्टन एवं सरकंडे का चश्मा', '~5 Marks', 'High', 35),
  makeCh('c10_h8', 'गद्य खंड 2', 'Hindi', 'बालगोबिन भगत (गद्य खंड 2)', 'रामवृक्ष बेनीपुरी: कबीरपंथी आचरण एवं सामाजिक रूढ़ियों का विरोध', '~5 Marks', 'High', 35),
  makeCh('c10_h9', 'गद्य खंड 3', 'Hindi', 'लखनवी अंदाज़ (गद्य खंड 3)', 'यशपाल: पतनशील सामंती वर्ग पर व्यंग्य', '~4 Marks', 'Medium', 30),
  makeCh('c10_h10', 'गद्य खंड 4', 'Hindi', 'एक कहानी यह भी (गद्य खंड 4)', 'मन्नू भंडारी: आत्मकथ्य व स्वतंत्रता आंदोलन', '~4 Marks', 'Medium', 30),
  makeCh('c10_h11', 'कृतिका भाग-2', 'Hindi', 'कृतिका भाग-2: चयनित पाठ', 'माता का अँचल, साना-साना हाथ जोड़ि, मैं क्यों लिखता हूँ', '~8 Marks', 'High', 40),

  // Artificial Intelligence (Code 417 — 5 Units matching Class 10th.pdf)
  makeCh('c10_ai1', 'AI Unit 1', 'Artificial Intelligence', 'Unit 1: Introduction to AI', 'Foundations, AI domains (Data, CV, NLP), Narrow vs Strong AI, AI ethics & bias', '10 Marks', 'High', 35),
  makeCh('c10_ai2', 'AI Unit 2', 'Artificial Intelligence', 'Unit 2: AI Project Cycle', 'Problem Scoping (4Ws Canvas), Data Acquisition, Exploration, Modelling & Evaluation', '10 Marks', 'High', 40),
  makeCh('c10_ai3', 'AI Unit 3', 'Artificial Intelligence', 'Unit 3: Natural Language Processing (NLP)', 'Tokenisation, Lemmatization, Stopwords, TF-IDF, Script-bots vs AI-bots', '10 Marks', 'High', 40),
  makeCh('c10_ai4', 'AI Unit 4', 'Artificial Intelligence', 'Unit 4: Evaluation', 'Confusion Matrix (TP/TN/FP/FN), Accuracy, Precision, Recall, F1 Score, Overfitting', '10 Marks', 'High', 40),
  makeCh('c10_ai5', 'AI Unit 5', 'Artificial Intelligence', 'Unit 5: Computer Vision (CV)', 'Pixels, 8-bit grayscale, RGB channels, Classification + Localisation, CNN Pooling layers', '10 Marks', 'High', 40),

  makeCh('c10_e1', 'English Sec A & B', 'English', 'Reading, Grammar & Writing', 'Unseen Passages (20); Determiners, Tenses, Modals, Reported Speech (10); Formal Letter & Analytical Para (10)', '40 Marks', 'High', 40),
  makeCh('c10_e2', 'English Sec C', 'English', 'First Flight & Footprints Without Feet', 'First Flight Prose/Poems + Footprints Without Feet Supplementary Reader', '40 Marks', 'High', 45),
];

const PHY_11 = [
  makeCh('c11_p1', 'Unit I / Ch. 1', 'Physics', 'Units and Measurements', 'SI units, significant figures, dimensional analysis & error propagation', '~4 Marks (I–III: 23)', 'High', 45),
  makeCh('c11_p2', 'Unit II / Ch. 2', 'Physics', 'Motion in a Straight Line', 'Elementary calculus, x–t & v–t graphs, kinematic equations, relative motion', '~6 Marks (I–III: 23)', 'High', 50),
  makeCh('c11_p3', 'Unit II / Ch. 3', 'Physics', 'Motion in a Plane', 'Scalars & vectors, dot & cross products, projectile motion, uniform circular motion', '~6 Marks (I–III: 23)', 'High', 55),
  makeCh('c11_p4', 'Unit III / Ch. 4', 'Physics', 'Laws of Motion', "Inertia, Newton's 3 laws, impulse, momentum conservation, friction, banking of roads", '~7 Marks (I–III: 23)', 'High', 55),
  makeCh('c11_p5', 'Unit IV / Ch. 5', 'Physics', 'Work, Energy and Power', 'Work-energy theorem, conservative forces, spring PE, vertical circle, collisions', '~6 Marks (IV–VI: 17)', 'High', 55),
  makeCh('c11_p6', 'Unit V / Ch. 6', 'Physics', 'System of Particles & Rotational Motion', 'Centre of mass, torque, angular momentum, moment of inertia, rolling motion', '~6 Marks (IV–VI: 17)', 'High', 65),
  makeCh('c11_p7', 'Unit VI / Ch. 7', 'Physics', 'Gravitation', "Kepler's laws, universal gravitation, variation of g, escape & orbital speeds", '~5 Marks (IV–VI: 17)', 'Medium', 45),
  makeCh('c11_p8', 'Unit VII / Ch. 8', 'Physics', 'Mechanical Properties of Solids', "Stress-strain curve, Hooke's law, Young's/bulk/shear modulus, Poisson's ratio", '~3 Marks (VII–IX: 20)', 'Medium', 40),
  makeCh('c11_p9', 'Unit VII / Ch. 9', 'Physics', 'Mechanical Properties of Fluids', "Pascal's law, viscosity, Stokes' law, Bernoulli's theorem, surface tension", '~5 Marks (VII–IX: 20)', 'High', 50),
  makeCh('c11_p10', 'Unit VII / Ch. 10', 'Physics', 'Thermal Properties of Matter', "Thermal expansion, calorimetry, heat transfer, Wien's & Stefan's laws", '~4 Marks (VII–IX: 20)', 'Medium', 45),
  makeCh('c11_p11', 'Unit VIII / Ch. 11', 'Physics', 'Thermodynamics', 'Zeroth, First & Second Laws, isothermal & adiabatic processes, Mayer Cₚ − Cᵥ = R', '~5 Marks (VII–IX: 20)', 'High', 55),
  makeCh('c11_p12', 'Unit IX / Ch. 12', 'Physics', 'Kinetic Theory', 'Ideal gas assumptions, pressure, rms speed, degrees of freedom, equipartition', '~3 Marks (VII–IX: 20)', 'Medium', 40),
  makeCh('c11_p13', 'Unit X / Ch. 13', 'Physics', 'Oscillations', 'Periodic motion, SHM equations, spring oscillations, energy in SHM, simple pendulum', '~5 Marks (Unit X: 10)', 'High', 50),
  makeCh('c11_p14', 'Unit X / Ch. 14', 'Physics', 'Waves', 'Longitudinal/transverse waves, progressive equation, standing waves, beats', '~5 Marks (Unit X: 10)', 'High', 50),
];

const CHEM_11 = [
  makeCh('c11_c1', 'Unit 1 / Ch. 1', 'Chemistry', 'Some Basic Concepts of Chemistry', 'Laws of combination, mole concept, empirical & molecular formula, stoichiometry', '7 Marks', 'High', 50),
  makeCh('c11_c2', 'Unit 2 / Ch. 2', 'Chemistry', 'Structure of Atom', "Bohr model, de Broglie, Heisenberg, quantum numbers, orbitals, Aufbau/Pauli/Hund", '9 Marks', 'High', 55),
  makeCh('c11_c3', 'Unit 3 / Ch. 3', 'Chemistry', 'Classification & Periodicity', 'Periodic trends (radii, ionisation enthalpy, electron gain enthalpy, electronegativity)', '6 Marks', 'High', 45),
  makeCh('c11_c4', 'Unit 4 / Ch. 4', 'Chemistry', 'Chemical Bonding and Molecular Structure', 'Lewis structures, VSEPR, hybridisation, MOT (homonuclear diatomic), H-bonding', '7 Marks', 'High', 55),
  makeCh('c11_c5', 'Unit 5 / Ch. 5', 'Chemistry', 'Chemical Thermodynamics', "Enthalpy, Hess's law, entropy, Gibbs energy ΔG = ΔH − TΔS & spontaneity", '9 Marks', 'High', 60),
  makeCh('c11_c6', 'Unit 6 / Ch. 6', 'Chemistry', 'Equilibrium', "K_c, Kₚ, Le Chatelier's principle, ionic equilibrium, pH, buffers, K_{sp}", '7 Marks', 'High', 60),
  makeCh('c11_c7', 'Unit 7 / Ch. 7', 'Chemistry', 'Redox Reactions', 'Oxidation number, balancing redox reactions, disproportionation', '4 Marks', 'Medium', 40),
  makeCh('c11_c8', 'Unit 8 / Ch. 8', 'Chemistry', 'Organic Chemistry: Basic Principles', 'IUPAC nomenclature, electronic effects, intermediates, purification & chromatography', '11 Marks', 'High', 60),
  makeCh('c11_c9', 'Unit 9 / Ch. 9', 'Chemistry', 'Hydrocarbons', 'Alkanes (conformations), Alkenes (Markovnikov, ozonolysis), Alkynes, Benzene (aromaticity)', '10 Marks', 'High', 55),
];

const MATH_11 = [
  makeCh('c11_m1', 'Unit I / Ch. 1', 'Maths', 'Sets', 'Subsets, power set, Venn diagrams, De Morgan laws, union & intersection', '~6 Marks (Unit I: 23)', 'High', 40),
  makeCh('c11_m2', 'Unit I / Ch. 2', 'Maths', 'Relations and Functions', 'Cartesian product, domain, range, modulus & greatest integer functions', '~7 Marks (Unit I: 23)', 'High', 45),
  makeCh('c11_m3', 'Unit I / Ch. 3', 'Maths', 'Trigonometric Functions', 'Degree/radian conversion, quadrant signs, compound & double angle identities', '~10 Marks (Unit I: 23)', 'High', 55),
  makeCh('c11_m4', 'Unit II / Ch. 4', 'Maths', 'Complex Numbers', 'Argand plane, modulus, conjugate, multiplicative inverse, powers of i', '~4 Marks (Unit II: 25)', 'Medium', 40),
  makeCh('c11_m5', 'Unit II / Ch. 5', 'Maths', 'Linear Inequalities', 'Algebraic solutions of inequalities & absolute value intervals on number line', '~4 Marks (Unit II: 25)', 'Medium', 35),
  makeCh('c11_m6', 'Unit II / Ch. 6', 'Maths', 'Permutations & Combinations', 'Counting principle, factorial, ⁿPᵣ, ⁿCᵣ & combination identities', '~6 Marks (Unit II: 25)', 'High', 55),
  makeCh('c11_m7', 'Unit II / Ch. 7', 'Maths', 'Binomial Theorem', 'Positive integral expansion, middle term, general term T_{r+1}, coefficient properties', '~5 Marks (Unit II: 25)', 'Medium', 45),
  makeCh('c11_m8', 'Unit II / Ch. 8', 'Maths', 'Sequences and Series', 'GP general term & sum, GM, AM ≥ GM inequality', '~6 Marks (Unit II: 25)', 'High', 50),
  makeCh('c11_m9', 'Unit III / Ch. 9', 'Maths', 'Straight Lines', 'Slope, perpendicularity, intercept forms, distance between parallel lines', '~5 Marks (Unit III: 12)', 'High', 50),
  makeCh('c11_m10', 'Unit III / Ch. 10', 'Maths', 'Conic Sections', 'Circle, parabola (latus rectum, focus), ellipse (e < 1), hyperbola (e > 1)', '~5 Marks (Unit III: 12)', 'High', 55),
  makeCh('c11_m11', 'Unit III / Ch. 11', 'Maths', 'Intro to 3D Geometry', 'Coordinate axes, octants, 3D distance formula & section/midpoint formula', '~2 Marks (Unit III: 12)', 'Low', 30),
  makeCh('c11_m12', 'Unit IV / Ch. 12', 'Maths', 'Limits and Derivatives', 'Standard trigonometric/algebraic limits, first derivatives of polynomials & trig functions', '8 Marks (Unit IV)', 'High', 55),
  makeCh('c11_m13', 'Unit V / Ch. 13', 'Maths', 'Statistics', 'Range, mean deviation, variance & standard deviation (shift-invariant)', '~6 Marks (Unit V: 12)', 'Medium', 45),
  makeCh('c11_m14', 'Unit V / Ch. 14', 'Maths', 'Probability', 'Axiomatic probability, mutually exclusive events, P(A ∪ B)', '~6 Marks (Unit V: 12)', 'High', 45),
];

// Full 19 Individual NCERT Biology Chapters matching 11th BIO.pdf
const BIO_11_19 = [
  makeCh('c11_b1', 'Unit I / Ch. 1', 'Biology', 'The Living World', 'Binomial nomenclature (Linnaeus), taxonomic hierarchy, species, ICBN', '~3 Marks (Unit I: 15)', 'High', 40),
  makeCh('c11_b2', 'Unit I / Ch. 2', 'Biology', 'Biological Classification', '5-Kingdom system (Whittaker), Diatoms, Chitin fungal wall, Mycoplasma, Lichens', '~4 Marks (Unit I: 15)', 'High', 45),
  makeCh('c11_b3', 'Unit I / Ch. 3', 'Biology', 'Plant Kingdom', 'Bryophytes, Red algae agar, Pteridophytes vascular tissues, Gymnosperms, Angiosperms', '~4 Marks (Unit I: 15)', 'High', 45),
  makeCh('c11_b4', 'Unit I / Ch. 4', 'Biology', 'Animal Kingdom', 'Echinoderm water vascular system, Arthropoda, Platyhelminthes flame cells, Aves, Ctenophora', '~4 Marks (Unit I: 15)', 'High', 50),
  makeCh('c11_b5', 'Unit II / Ch. 5', 'Biology', 'Morphology of Flowering Plants', 'Drupe mesocarp, floral formulas, placentation, pneumatophores, monocot parallel venation', '~4 Marks (Unit II: 10)', 'High', 45),
  makeCh('c11_b6', 'Unit II / Ch. 6', 'Biology', 'Anatomy of Flowering Plants', 'Casparian strips, bulliform cells, closed/scattered monocot bundles, guard cells, parenchyma', '~3 Marks (Unit II: 10)', 'High', 45),
  makeCh('c11_b7', 'Unit II / Ch. 7', 'Biology', 'Structural Organisation in Animals', 'Squamous epithelium, frog 3-chambered heart & respiration, tendons, neural tissue', '~3 Marks (Unit II: 10)', 'Medium', 40),
  makeCh('c11_b8', 'Unit III / Ch. 8', 'Biology', 'Cell: The Unit of Life', 'Fluid Mosaic Model, lysosomes, 70S ribosomes, mitochondria, Golgi apparatus', '~5 Marks (Unit III: 15)', 'High', 45),
  makeCh('c11_b9', 'Unit III / Ch. 9', 'Biology', 'Biomolecules', 'Collagen, peptide bond, glycogen, activation energy reduction, RNA uracil', '~5 Marks (Unit III: 15)', 'High', 50),
  makeCh('c11_b10', 'Unit III / Ch. 10', 'Biology', 'Cell Cycle and Cell Division', 'S phase DNA replication, Pachytene crossing over, Metaphase alignment, Anaphase split, G₀', '~5 Marks (Unit III: 15)', 'High', 50),
  makeCh('c11_b11', 'Unit IV / Ch. 11', 'Biology', 'Photosynthesis in Higher Plants', 'RuBP (C₃), Kranz anatomy (C₄), thylakoid light reaction, Chlorophyll a, RuBisCO', '~4 Marks (Unit IV: 12)', 'High', 50),
  makeCh('c11_b12', 'Unit IV / Ch. 12', 'Biology', 'Respiration in Plants', 'Cytoplasmic glycolysis (2 pyruvates), carbohydrate RQ = 1.0, Krebs matrix, O₂ acceptor', '~4 Marks (Unit IV: 12)', 'High', 50),
  makeCh('c11_b13', 'Unit IV / Ch. 13', 'Biology', 'Plant Growth and Development', 'Auxin apical dominance, Ethylene ripening, ABA stress hormone, Gibberellin bolting, Cytokinin', '~4 Marks (Unit IV: 12)', 'Medium', 40),
  makeCh('c11_b14', 'Unit V / Ch. 14', 'Biology', 'Breathing and Exchange of Gases', 'Tidal volume, oxyhaemoglobin transport, medulla rhythm centre, alveolar diffusion, emphysema', '~3 Marks (Unit V: 18)', 'High', 45),
  makeCh('c11_b15', 'Unit V / Ch. 15', 'Biology', 'Body Fluids and Circulation', 'SA node pacemaker, Group O donor, ECG QRS ventricular depolarisation, platelets, cardiac output (~5L)', '~3 Marks (Unit V: 18)', 'High', 45),
  makeCh('c11_b16', 'Unit V / Ch. 16', 'Biology', 'Excretory Products and their Elimination', 'Nephron, ureotelism, GFR (~125 mL/min), ADH water reabsorption, Loop of Henle counter-current', '~3 Marks (Unit V: 18)', 'High', 45),
  makeCh('c11_b17', 'Unit V / Ch. 17', 'Biology', 'Locomotion and Movement', 'Sarcomere, axial skeleton (80 bones), Ca²⁺ trigger, ball-and-socket shoulder, sliding filament', '~3 Marks (Unit V: 18)', 'High', 45),
  makeCh('c11_b18', 'Unit V / Ch. 18', 'Biology', 'Neural Control and Coordination', 'Node of Ranvier, hypothalamus control, Na⁺–K⁺ pump, corpus callosum, acetylcholine', '~3 Marks (Unit V: 18)', 'High', 50),
  makeCh('c11_b19', 'Unit V / Ch. 19', 'Biology', 'Chemical Coordination and Integration', 'Pituitary master gland, pineal melatonin, adrenaline, α-cell glucagon, iodine goitre', '~3 Marks (Unit V: 18)', 'High', 45),
];

const ENG_11 = [
  makeCh('c11_e1', 'English Sec A & B', 'English', 'Reading, Grammar & Writing', '2 Unseen Passages (18) + Note Making & Summary (8); Grammar (7); Ads, Poster, Speech, Debate (16)', '49 Marks', 'High', 40),
  makeCh('c11_e2', 'English Sec C', 'English', 'Hornbill & Snapshots', 'Hornbill & Snapshots Prescribed Prose & Poetry', '31 Marks', 'High', 45),
];

const PHY_12 = [
  makeCh('c12_p1', 'Unit I / Ch. 1', 'Physics', 'Electric Charges and Fields', "Coulomb's law, electric flux units, spherical shell zero field, dipole moment, Gauss's law", '~6 Marks (I–II: 16)', 'High', 55),
  makeCh('c12_p2', 'Unit I / Ch. 2', 'Physics', 'Electrostatic Potential & Capacitance', 'Equipotential surface work, dielectric constant K, series capacitors, ½CV² energy', '~5 Marks (I–II: 16)', 'High', 50),
  makeCh('c12_p3', 'Unit II / Ch. 3', 'Physics', 'Current Electricity', "Kirchhoff's junction & loop laws, conductivity, semiconductor thermal resistivity, balanced Wheatstone", '~5 Marks (I–II: 16)', 'High', 55),
  makeCh('c12_p4', 'Unit III / Ch. 4', 'Physics', 'Moving Charges and Magnetism', 'Tesla unit, Lorentz force qvB, shunt conversion to ammeter, attraction of like currents', '~6 Marks (III–IV: 17)', 'High', 55),
  makeCh('c12_p5', 'Unit III / Ch. 5', 'Physics', 'Magnetism and Matter', 'Diamagnetic susceptibility, ferromagnetic iron, zero closed magnetic flux, soft iron cores', '~3 Marks (III–IV: 17)', 'Low', 35),
  makeCh('c12_p6', 'Unit IV / Ch. 6', 'Physics', 'Electromagnetic Induction', "Lenz's law energy conservation, Henry/Weber units, Faraday flux rate, inductor ½LI²", '~4 Marks (III–IV: 17)', 'High', 45),
  makeCh('c12_p7', 'Unit IV / Ch. 7', 'Physics', 'Alternating Current', '90° inductive lag, LCR resonance Z = R, power factor 0, transformer mutual induction, I₀/√2', '~4 Marks (III–IV: 17)', 'High', 50),
  makeCh('c12_p8', 'Unit V / Ch. 8', 'Physics', 'Electromagnetic Waves', 'Transverse waves, gamma ray frequency, c = 1/√(μ₀ε₀), radar microwaves, displacement current', '~3 Marks (V–VI: 18)', 'Medium', 35),
  makeCh('c12_p9', 'Unit VI / Ch. 9', 'Physics', 'Ray Optics & Optical Instruments', 'Total internal reflection (optical fibres), dioptre, lens combination P₁ + P₂, simple microscope', '~9 Marks (V–VI: 18)', 'High', 55),
  makeCh('c12_p10', 'Unit VI / Ch. 10', 'Physics', 'Wave Optics', 'Polarisation (transverse proof), YDSE β = λD/d, coherent phase difference, diffraction, spherical wavefront', '~6 Marks (V–VI: 18)', 'High', 50),
  makeCh('c12_p11', 'Unit VII / Ch. 11', 'Physics', 'Dual Nature of Radiation & Matter', 'Photoelectric photon energy hν, work function, de Broglie λ = h/p, frequency-dependent stopping potential', '~4 Marks (VII–VIII: 12)', 'High', 40),
  makeCh('c12_p12', 'Unit VIII / Ch. 12', 'Physics', 'Atoms', 'Bohr radius r ∝ n², −13.6 eV ground energy, visible Balmer series, Rutherford nucleus, L = nh/2π', '~4 Marks (VII–VIII: 12)', 'Medium', 40),
  makeCh('c12_p13', 'Unit VIII / Ch. 13', 'Physics', 'Nuclei', 'Charge-independent short-range nuclear force, isotones, 1 u = 931.5 MeV, solar fusion, constant density', '~4 Marks (VII–VIII: 12)', 'Medium', 40),
  makeCh('c12_p14', 'Unit IX / Ch. 14', 'Physics', 'Semiconductor Electronics', 'Pentavalent n-type, p-type holes, forward bias conduction, rectifier AC→DC, silicon 1.1 eV band gap', '7 Marks (Unit IX)', 'High', 50),
];

const CHEM_12 = [
  makeCh('c12_c1', 'Unit 1 / Ch. 1', 'Chemistry', 'Solutions', "Molarity mol/L, colligative properties, Raoult's law, NaCl i = 2, isotonic solutions", '7 Marks', 'High', 50),
  makeCh('c12_c2', 'Unit 2 / Ch. 2', 'Chemistry', 'Electrochemistry', 'Galvanic anode oxidation, S·m²/mol, 1 F = 96500 C, ΔG° = −nFE°, mercury cell', '9 Marks', 'High', 55),
  makeCh('c12_c3', 'Unit 3 / Ch. 3', 'Chemistry', 'Chemical Kinetics', 'First-order k (s⁻¹), t_{1/2} = 0.693/k, catalyst lowers E_a, molecularity, Arrhenius T relation', '7 Marks', 'High', 50),
  makeCh('c12_c4', 'Unit 4 / Ch. 4', 'Chemistry', 'd- and f-Block Elements', 'Osmium +8, colourless Zn²⁺, lanthanoid contraction, μ = √(n(n+2)) BM, +3 state', '7 Marks', 'High', 50),
  makeCh('c12_c5', 'Unit 5 / Ch. 5', 'Chemistry', 'Coordination Compounds', 'CN = 6 in ferrocyanide, en bidentate, [Ni(CO)₄] Ni⁰, Werner primary valency, coordination entity', '7 Marks', 'High', 50),
  makeCh('c12_c6', 'Unit 6 / Ch. 6', 'Chemistry', 'Haloalkanes and Haloarenes', 'S_N2 concerted backside, 3° S_N1 reactivity, Wurtz reaction, CHCl₃, dextrorotatory', '6 Marks', 'High', 45),
  makeCh('c12_c7', 'Unit 7 / Ch. 7', 'Chemistry', 'Alcohols, Phenols and Ethers', "Lucas ZnCl₂, phenol acidity, Williamson ether synthesis, Kolbe's salicylic acid, ethanol 443 K ethene", '6 Marks', 'High', 50),
  makeCh('c12_c8', 'Unit 8 / Ch. 8', 'Chemistry', 'Aldehydes, Ketones & Carboxylic Acids', "Tollens' silver mirror, Cannizzaro, Fehling aliphatic Cu₂O, Clemmensen, Cl₃CCOOH acid strength", '8 Marks', 'High', 55),
  makeCh('c12_c9', 'Unit 9 / Ch. 9', 'Chemistry', 'Amines', "Carbylamine 1° amines, Hinsberg benzenesulphonyl chloride, gas-phase 3°>2°>1°, Gabriel phthalimide, diazonium", '6 Marks', 'High', 45),
  makeCh('c12_c10', 'Unit 10 / Ch. 10', 'Chemistry', 'Biomolecules', 'Glucose aldohexose, glycosidic linkage, Vitamin C scurvy, water-soluble B & C, DNA thymine', '7 Marks', 'High', 45),
];

const MATH_12 = [
  makeCh('c12_m1', 'Unit I / Ch. 1', 'Maths', 'Relations and Functions', 'Equivalence relations, bijective functions (n! bijections), identity relation', '~4 Marks (Unit I: 8)', 'Medium', 45),
  makeCh('c12_m2', 'Unit I / Ch. 2', 'Maths', 'Inverse Trigonometric Functions', 'Principal value branches & domains of sin⁻¹ x and cos⁻¹ x', '~4 Marks (Unit I: 8)', 'Medium', 40),
  makeCh('c12_m3', 'Unit II / Ch. 3', 'Maths', 'Matrices', 'Symmetric & skew-symmetric matrices (0 diagonal), matrix product dimensions, 3×3 binary matrices', '~5 Marks (Unit II: 10)', 'High', 45),
  makeCh('c12_m4', 'Unit II / Ch. 4', 'Maths', 'Determinants', '|kA| = k³|A|, singular matrices, det(A⁻¹), |adj A| = |A|^{n−1}, identical row property', '~5 Marks (Unit II: 10)', 'High', 50),
  makeCh('c12_m5', 'Unit III / Ch. 5', 'Maths', 'Continuity & Differentiability', 'Derivatives of eˣ, ln x, tan x, sin⁻¹ x, chain rule dy/dx(sin x²)', '~8 Marks (Unit III: 35)', 'High', 55),
  makeCh('c12_m6', 'Unit III / Ch. 6', 'Maths', 'Applications of Derivatives', "Strictly increasing/decreasing f'(x), second derivative maxima f''(c) < 0, circle rate of change, extrema", '~7 Marks (Unit III: 35)', 'High', 55),
  makeCh('c12_m7', 'Unit III / Ch. 7', 'Maths', 'Integrals', "∫(1/x), ∫cos x, ∫eˣ[f+f'], odd integral ∫sin³ x = 0, ∫sec² x", '~9 Marks (Unit III: 35)', 'High', 65),
  makeCh('c12_m8', 'Unit III / Ch. 8', 'Maths', 'Application of Integrals', 'Area under simple curves, circle πa², ellipse πab, linear bounded non-negative area', '~4 Marks (Unit III: 35)', 'Medium', 45),
  makeCh('c12_m9', 'Unit III / Ch. 9', 'Maths', 'Differential Equations', 'Order vs degree, integrating factor e^{∫P dx}, general (n constants) vs particular (0 constants)', '~7 Marks (Unit III: 35)', 'High', 55),
  makeCh('c12_m10', 'Unit IV / Ch. 10', 'Maths', 'Vector Algebra', 'Perpendicular dot product 0, i·i+j·j+k·k = 3, i×j = k, vector magnitude, parallel cross 0', '~6 Marks (Unit IV: 14)', 'High', 45),
  makeCh('c12_m11', 'Unit IV / Ch. 11', 'Maths', 'Three-Dimensional Geometry', 'l² + m² + n² = 1, x-axis DCs (1,0,0), perpendicular DRs, cos θ, intersecting lines 0 distance', '~8 Marks (Unit IV: 14)', 'High', 55),
  makeCh('c12_m12', 'Unit V / Ch. 12', 'Maths', 'Linear Programming', 'Objective function Z = ax + by, bounded feasible convex polygon corner vertices, x,y ≥ 0', '5 Marks (Unit V)', 'Medium', 40),
  makeCh('c12_m13', 'Unit VI / Ch. 13', 'Maths', 'Probability', "Conditional probability P(A|B), independent events, Bayes' posterior probability", '8 Marks (Unit VI)', 'High', 50),
];

// Full 13 Individual NCERT Biology Chapters matching 12th Maths and BIO.pdf
const BIO_12_13 = [
  makeCh('c12_b1', 'Unit VI / Ch. 1', 'Biology', 'Sexual Reproduction in Flowering Plants', 'Double fertilisation, sporopollenin exine, triploid PEN (3n), tapetum, parthenocarpy', '~6 Marks (Unit VI: 16)', 'High', 50),
  makeCh('c12_b2', 'Unit VI / Ch. 2', 'Biology', 'Human Reproduction', 'Ampullary fertilisation, Leydig testosterone, corpus luteum progesterone, acrosome, blastocyst', '~6 Marks (Unit VI: 16)', 'High', 50),
  makeCh('c12_b3', 'Unit VI / Ch. 3', 'Biology', 'Reproductive Health', 'Copper-T IUD, vasectomy, ZIFT, Saheli CDRI pill, amniocentesis ban', '~4 Marks (Unit VI: 16)', 'High', 40),
  makeCh('c12_b4', 'Unit VII / Ch. 4', 'Biology', 'Principles of Inheritance and Variation', "3:1 F₂ ratio, Down's trisomy-21, Klinefelter 47 XXY, ABO co-dominance, test cross", '~8 Marks (Unit VII: 20)', 'High', 55),
  makeCh('c12_b5', 'Unit VII / Ch. 5', 'Biology', 'Molecular Basis of Inheritance', 'Watson-Crick DNA helix, DNA polymerase, AUG initiator, semi-conservative replication, UAA stop', '~8 Marks (Unit VII: 20)', 'High', 55),
  makeCh('c12_b6', 'Unit VII / Ch. 6', 'Biology', 'Evolution', "Darwin's Natural Selection, divergent homologous organs, Miller-Urey gases, Hardy-Weinberg, Galapagos finches", '~4 Marks (Unit VII: 20)', 'Medium', 45),
  makeCh('c12_b7', 'Unit VIII / Ch. 7', 'Biology', 'Human Health and Disease', 'Salmonella typhi, ELISA AIDS test, colostrum IgA, Widal test, allergy IgE', '~7 Marks (Unit VIII: 12)', 'High', 45),
  makeCh('c12_b8', 'Unit VIII / Ch. 8', 'Biology', 'Microbes in Human Welfare', 'Lactobacillus curd, Saccharomyces cerevisiae, CH₄ biogas, Cyclosporin A, statins', '~5 Marks (Unit VIII: 12)', 'Medium', 40),
  makeCh('c12_b9', 'Unit IX / Ch. 9', 'Biology', 'Biotechnology: Principles and Processes', 'Restriction molecular scissors, gel electrophoresis, DNA ligase, Taq polymerase, pBR322', '~6 Marks (Unit IX: 12)', 'High', 45),
  makeCh('c12_b10', 'Unit IX / Ch. 10', 'Biology', 'Biotechnology and its Applications', 'Bt cotton cry gene, ADA gene therapy, Meloidegyne RNAi, Humulin, Vitamin-A Golden Rice', '~6 Marks (Unit IX: 12)', 'High', 45),
  makeCh('c12_b11', 'Unit X / Ch. 11', 'Biology', 'Organisms and Populations', 'Parasitism/Predation (+/−), logistic carrying capacity K, lichen mutualism, commensalism, Gause', '~4 Marks (Unit X: 10)', 'Medium', 40),
  makeCh('c12_b12', 'Unit X / Ch. 12', 'Biology', 'Ecosystem', 'Upright energy pyramid, Lindeman 10% law, bacterial/fungal decomposers, NPP = GPP − R, inverted marine biomass', '~3 Marks (Unit X: 10)', 'Medium', 40),
  makeCh('c12_b13', 'Unit X / Ch. 13', 'Biology', 'Biodiversity and Conservation', 'In-situ parks, IUCN Red Data Book, ex-situ zoos/seed banks, habitat loss, Amazon rainforest', '~3 Marks (Unit X: 10)', 'Medium', 40),
];

const ENG_12 = [
  makeCh('c12_e1', 'English Sec A & B', 'English', 'Reading & Creative Writing', 'Unseen Passages (22); Notice, Invitation, Formal Letter, Article/Report Writing (18)', '40 Marks', 'High', 40),
  makeCh('c12_e2', 'English Sec C', 'English', 'Flamingo & Vistas', 'Flamingo Prose + 5 Poems & Vistas Reader', '40 Marks', 'High', 45),
];

const JEE_SYLLABUS = [
  makeCh('jee_p1', 'Unit 1 [Class 11]', 'Physics', 'Units, Measurements & Errors', 'SI units, dimensional analysis, significant figures, error propagation', '1–2 Qs', 'High', 45),
  makeCh('jee_p2', 'Unit 2 [Class 11]', 'Physics', 'Kinematics', '1D & 2D motion, graphs, projectile motion, uniform circular motion', '1–2 Qs', 'High', 50),
  makeCh('jee_p3', 'Unit 3 [Class 11]', 'Physics', 'Laws of Motion', "Newton's laws, impulse, momentum conservation, friction, banking", '1–2 Qs', 'High', 50),
  makeCh('jee_p4', 'Unit 4 [Class 11]', 'Physics', 'Work, Energy and Power', 'Work-energy theorem, conservative forces, vertical circle, collisions', '1–2 Qs', 'High', 50),
  makeCh('jee_p5', 'Unit 5 [Class 11]', 'Physics', 'Rotational Motion', 'COM, torque, angular momentum, MI, rolling motion [Adv+: IAR]', '2 Qs', 'High', 65),
  makeCh('jee_p6', 'Unit 6 [Class 11]', 'Physics', 'Gravitation', "Kepler's laws, g variation, escape/orbital velocity, satellites", '1–2 Qs', 'High', 45),
  makeCh('jee_p7', 'Unit 7 [Class 11]', 'Physics', 'Properties of Solids & Liquids', "Elasticity, Pascal's law, Bernoulli, viscosity, surface tension, calorimetry [Adv+: Kirchhoff radiation]", '2 Qs', 'High', 55),
  makeCh('jee_p8', 'Unit 8–9 [Class 11]', 'Physics', 'Thermodynamics & KTG', 'Laws of thermodynamics, KTG, rms speed, equipartition [Adv+: Carnot engine]', '2–3 Qs', 'High', 60),
  makeCh('jee_p9', 'Unit 10 [Class 11]', 'Physics', 'Oscillations and Waves', 'SHM, pendulum, standing waves, beats [Adv+: Doppler effect]', '1–2 Qs', 'Medium', 50),
  makeCh('jee_p10', 'Unit 11 [Class 12]', 'Physics', 'Electrostatics', "Coulomb's law, Gauss's law, potential, dipole, capacitors", '2–3 Qs', 'High', 60),
  makeCh('jee_p11', 'Unit 12 [Class 12]', 'Physics', 'Current Electricity', "Drift velocity, Kirchhoff's laws, Wheatstone bridge, RC circuits", '2–3 Qs', 'High', 55),
  makeCh('jee_p12', 'Unit 13 [Class 12]', 'Physics', 'Magnetic Effects & Magnetism', "Biot-Savart, Ampere, Lorentz force, galvanometer, magnetic materials", '2 Qs', 'High', 55),
  makeCh('jee_p13', 'Unit 14 [Class 12]', 'Physics', 'EMI & Alternating Currents', 'Faraday/Lenz laws, inductance, LCR resonance, transformer', '2 Qs', 'High', 55),
  makeCh('jee_p14', 'Unit 15–16 [Class 12]', 'Physics', 'EM Waves & Optics', 'EM spectrum, reflection/refraction, lenses, YDSE, diffraction, polarisation', '2–3 Qs', 'High', 60),
  makeCh('jee_p15', 'Unit 17–18 [Class 12]', 'Physics', 'Modern Physics (Dual Nature, Atoms, Nuclei)', 'Photoelectric effect, de Broglie, Bohr model, binding energy, fission/fusion [Adv+: X-rays]', '3–4 Qs', 'High', 60),
  makeCh('jee_p16', 'Unit 19–20 [Class 12]', 'Physics', 'Electronic Devices & Exp. Skills', 'p-n junction, Zener diode, rectifier, logic gates; 18 NTA experimental skills', '1–2 Qs', 'High', 45),
  ...CHEM_11.map((c, idx) => ({ ...c, id: `jee_c11_${idx}` })),
  ...CHEM_12.map((c, idx) => ({ ...c, id: `jee_c12_${idx}` })),
  ...MATH_11.map((m, idx) => ({ ...m, id: `jee_m11_${idx}` })),
  ...MATH_12.map((m, idx) => ({ ...m, id: `jee_m12_${idx}` })),
];

const NEET_SYLLABUS = [
  ...PHY_11.map((p, idx) => ({ ...p, id: `neet_p11_${idx}`, weightage: 'NEET Physics' })),
  ...PHY_12.map((p, idx) => ({ ...p, id: `neet_p12_${idx}`, weightage: 'NEET Physics' })),
  ...CHEM_11.map((c, idx) => ({ ...c, id: `neet_c11_${idx}`, weightage: 'NEET Chemistry' })),
  ...CHEM_12.map((c, idx) => ({ ...c, id: `neet_c12_${idx}`, weightage: 'NEET Chemistry' })),
  ...BIO_11_19.map((b, idx) => ({ ...b, id: `neet_b11_${idx}`, weightage: 'Class 11 NEET Bio' })),
  ...BIO_12_13.map((b, idx) => ({ ...b, id: `neet_b12_${idx}`, weightage: 'Class 12 NEET Bio' })),
];

export function getSyllabusForProfile(examStream = 'JEE', studentClass = 'Class 11') {
  const track = resolveTrackKey(examStream, studentClass);
  if (track === 'Class 9') return CLASS_9_SYLLABUS;
  if (track === 'Class 10') return CLASS_10_SYLLABUS;
  if (track === 'Class 11 PCM') return [...PHY_11, ...CHEM_11, ...MATH_11, ...ENG_11];
  if (track === 'Class 11 PCB') return [...PHY_11, ...CHEM_11, ...BIO_11_19, ...ENG_11];
  if (track === 'Class 12 PCM') return [...PHY_12, ...CHEM_12, ...MATH_12, ...ENG_12];
  if (track === 'Class 12 PCB') return [...PHY_12, ...CHEM_12, ...BIO_12_13, ...ENG_12];
  if (track === 'NEET') return NEET_SYLLABUS;
  return JEE_SYLLABUS;
}

// Legacy Riya Demo Science question references retained cleanly
const LEGACY_DEMO_QUESTIONS = [
  {
    id: 'pyq_s_e2',
    tracks: ['DemoScience'],
    subject: 'Science',
    chapter: 'Thermodynamics & Heat Transfer Basics',
    difficulty: 'Medium',
    question: 'According to the First Law of Thermodynamics (ΔQ = ΔU + ΔW), if heat is supplied at constant volume:',
    options: ['All heat increases internal energy ΔU', 'Work done ΔW equals ΔQ', 'Temperature drops', 'Internal energy stays zero'],
    correctIndex: 0,
    explanation: 'At constant volume ΔW = PΔV = 0, so ΔQ = ΔU.',
  },
];

export const PYQ_BANK = [
  ...CLASS9_QUESTIONS,
  ...CLASS10_QUESTIONS,
  ...CLASS11_QUESTIONS,
  ...CLASS12_QUESTIONS,
  ...LEGACY_DEMO_QUESTIONS,
];

export function getPyqsForSubjects(subjects = ['Physics', 'Chemistry', 'Maths'], trackKey = null) {
  const set = new Set(subjects);
  const bySubject = PYQ_BANK.filter((q) => set.has(q.subject));
  if (!trackKey) {
    return bySubject.length > 0 ? bySubject : PYQ_BANK;
  }
  const matched = bySubject.filter(
    (q) => Array.isArray(q.tracks) && q.tracks.includes(trackKey)
  );
  if (matched.length > 0) return matched;
  return bySubject.length > 0 ? bySubject : PYQ_BANK;
}

function makeDemoPolaroidSvg(title, accent) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="220" viewBox="0 0 320 220"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="${accent}"/></linearGradient></defs><rect width="320" height="220" fill="url(#g)"/><rect x="34" y="138" width="252" height="54" rx="10" fill="#1e293b" stroke="#475569"/><rect x="52" y="46" width="126" height="80" rx="8" fill="#0b1220" stroke="#94a3b8" stroke-width="2"/><text x="64" y="88" fill="#34d399" font-family="sans-serif" font-size="14" font-weight="bold">${title}</text><circle cx="242" cy="86" r="24" fill="#fbbf24" opacity="0.9"/><rect x="194" y="148" width="66" height="10" rx="4" fill="#38bdf8"/></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

/**
 * Strictly Manual Opt-In Demo Data ("Riya's Week"):
 */
export function createRiyaDemoData(todayStr = getTodayStr()) {
  const studyLogs = [
    {
      id: 'demo_log_1',
      date: todayStr,
      loggedTime: '5:15 PM',
      subject: 'Maths',
      topic: 'Algebra — Quadratic Equations & Inequalities',
      minutes: 45,
      confidence: 3,
      createdAt: Date.now() - 1000 * 60 * 90,
    },
    {
      id: 'demo_log_2',
      date: addDays(todayStr, -1),
      loggedTime: '4:30 PM',
      subject: 'Physics',
      topic: 'Kinematics — Projectile & Relative Motion',
      minutes: 35,
      confidence: 4,
      createdAt: Date.now() - 1000 * 60 * 60 * 24,
    },
    {
      id: 'demo_log_3',
      date: addDays(todayStr, -2),
      loggedTime: '7:45 PM',
      subject: 'Chemistry',
      topic: 'Chemical Bonding & VSEPR Structures',
      minutes: 40,
      confidence: 4,
      createdAt: Date.now() - 1000 * 60 * 60 * 48,
    },
    {
      id: 'demo_log_4',
      date: addDays(todayStr, -4),
      loggedTime: '6:10 PM',
      subject: 'Science',
      topic: 'Thermodynamics & Heat Transfer Basics',
      minutes: 60,
      confidence: 2,
      createdAt: Date.now() - 1000 * 60 * 60 * 96,
    },
    {
      id: 'demo_log_old',
      date: addDays(todayStr, -9),
      loggedTime: '8:00 PM',
      subject: 'Maths',
      topic: 'Set Theory & Permutations (Last Week)',
      minutes: 120,
      confidence: 5,
      createdAt: Date.now() - 1000 * 60 * 60 * 216,
    },
  ];

  const plannerTasks = [
    {
      id: 'demo_task_1',
      subject: 'Science',
      title: 'Thermodynamics & Heat Transfer Basics',
      stage: 'Revision',
      deadline: todayStr,
      estMinutes: 130,
      completed: false,
      xpAwarded: false,
    },
    {
      id: 'demo_task_2',
      subject: 'Maths',
      title: 'Algebra Quadratic Roots PYQ Set',
      stage: 'Self Study',
      deadline: todayStr,
      estMinutes: 45,
      completed: false,
      xpAwarded: false,
    },
    {
      id: 'demo_task_3',
      subject: 'Chemistry',
      title: 'Review GOC Inductive & Resonance Notes (Overdue)',
      stage: 'Revision',
      deadline: addDays(todayStr, -1),
      estMinutes: 30,
      completed: false,
      xpAwarded: false,
    },
  ];

  const hourlyPlan = {
    [todayStr]: {
      14: { id: 'self_study', label: 'Self Study', color: '#3B82F6' },
      15: { id: 'self_study', label: 'Self Study', color: '#3B82F6' },
      16: { id: 'self_study', label: 'Self Study', color: '#3B82F6' },
      32: { id: 'coaching', label: 'Coaching', color: '#F59E0B' },
      33: { id: 'coaching', label: 'Coaching', color: '#F59E0B' },
      36: { id: 'break', label: 'Break', color: '#EC4899' },
      38: { id: 'revision', label: 'Revision', color: '#10B981' },
    },
  };

  const mockResults = [
    {
      id: 'demo_res_1',
      subject: 'Maths',
      title: 'Algebra 60m Sectional Mock #3',
      marksObtained: 76,
      totalMarks: 100,
      improvementNote: 'Work on quadratic root boundary sign cases faster.',
      date: addDays(todayStr, -3),
      durationMins: 60,
    },
    {
      id: 'demo_res_2',
      subject: 'Physics',
      title: 'Mechanics 60m Speed Mock #2',
      marksObtained: 82,
      totalMarks: 100,
      improvementNote: 'Double-check relative velocity vector directions.',
      date: addDays(todayStr, -5),
      durationMins: 60,
    },
  ];

  const deskPhotos = {
    [todayStr]: [
      {
        id: 'demo_slot_1',
        imageData: makeDemoPolaroidSvg('Maths Desk Sprint', '#4f46e5'),
        durationLabel: '45m',
        minutes: 45,
        subject: 'Maths',
        timestamp: Date.now() - 1000 * 60 * 90,
      },
    ],
    [addDays(todayStr, -1)]: [
      {
        id: 'demo_slot_2',
        imageData: makeDemoPolaroidSvg('Physics Focus Zone', '#0ea5e9'),
        durationLabel: '35m',
        minutes: 35,
        subject: 'Physics',
        timestamp: Date.now() - 1000 * 60 * 60 * 24,
      },
    ],
  };

  const mistakes = [
    {
      id: 'demo_mis_1',
      source: 'pyq',
      pyqId: 'pyq_s_e2',
      subject: 'Science',
      chapter: 'Thermodynamics & Heat Transfer Basics',
      question:
        'According to the First Law of Thermodynamics (ΔQ = ΔU + ΔW), if heat is supplied at constant volume:',
      options: [
        'All heat increases internal energy ΔU',
        'Work done ΔW equals ΔQ',
        'Temperature drops',
        'Internal energy stays zero',
      ],
      correctIndex: 0,
      userAnswerText: 'Work done ΔW equals ΔQ',
      correctAnswerText: 'All heat increases internal energy ΔU',
      conceptFix: 'At constant volume ΔV = 0, so boundary work ΔW = PΔV = 0 and ΔQ = ΔU.',
      mastered: false,
      xpAwarded: false,
      createdAt: Date.now() - 1000 * 60 * 60 * 30,
    },
    {
      id: 'demo_mis_2',
      source: 'pyq',
      pyqId: 'pyq_p_th2',
      subject: 'Physics',
      chapter: 'Thermodynamics',
      question: 'A Carnot engine operates between 600 K and 300 K. Its maximum efficiency is:',
      options: ['25%', '50%', '66.7%', '75%'],
      correctIndex: 1,
      userAnswerText: '25%',
      correctAnswerText: '50%',
      conceptFix: 'Efficiency η = 1 - T_c / T_h = 1 - (300 / 600) = 50% (always use Kelvin!).',
      mastered: false,
      xpAwarded: false,
      createdAt: Date.now() - 1000 * 60 * 60 * 28,
    },
  ];

  return {
    profile: {
      name: 'Riya',
      studentClass: 'Class 12',
      examStream: 'JEE',
      board: 'CBSE',
      targetYear: '2026',
      dailyTargetHours: 2,
      location: 'Bengaluru',
      notebookCoverTitle: 'IIT JEE',
      pinnedBadgeId: 'streak_3',
      onboardingComplete: true,
      profileSetupXpAwarded: true,
      tourSeen: true,
      avatarConfig: {
        ...DEFAULT_AVATAR_CONFIG,
        hairStyle: 'wavy',
        hairColor: '#EC4899',
        outfitColor: '#4F46E5',
        glassesStyle: 'round',
      },
    },
    xp: 165,
    xpHistory: [
      {
        id: 'demo_xp_1',
        amount: 45,
        reason: '45m Focus Sprint Completed',
        date: todayStr,
        time: '5:10 PM',
        timestamp: Date.now() - 1000 * 60 * 95,
      },
      {
        id: 'demo_xp_2',
        amount: 10,
        reason: 'Profile Setup Completed',
        date: addDays(todayStr, -6),
        time: '9:00 AM',
        timestamp: Date.now() - 1000 * 60 * 60 * 144,
      },
    ],
    firstVisitDate: addDays(todayStr, -6),
    manualWeeklyGoal: 10,
    unlockedBadgeIds: ['profile_initiated', 'xp_50', 'five_hours', 'streak_3'],
    xpMilestoneReached: 100,
    studyLogs,
    plannerTasks,
    recallItems: [],
    hourlyPlan,
    customActivities: [],
    customSubjects: ['Science'],
    deskPhotos,
    dailyQuotes: {
      [todayStr]: 'Top of the week, easily. You are on a roll.',
      [addDays(todayStr, -1)]: 'Steady focused sprints beat last-minute cramming.',
    },
    mockTests: [],
    mockResults,
    solvedPyqs: {
      pyq_s_e2: {
        correct: false,
        difficulty: 'Medium',
        subject: 'Science',
        chapter: 'Thermodynamics & Heat Transfer Basics',
      },
      c11_p_2_2: {
        correct: true,
        difficulty: 'Easy',
        subject: 'Physics',
        chapter: 'Motion in a Straight Line',
      },
    },
    mistakes,
    customSyllabus: null,
    syllabusProgress: {
      jee_p1: true,
      jee_c11_0: true,
    },
    chapterTrackerStages: {
      jee_p1: { lecture: true, module: true, dpp: true, pyqs: true, rev1: true, rev2: false },
      jee_p2: { lecture: true, module: true, dpp: true, pyqs: false, rev1: false, rev2: false },
      jee_c11_0: { lecture: true, module: true, dpp: true, pyqs: true, rev1: false, rev2: false },
    },
    dailyFocusSessionsCount: 1,
    streakMilestones: {},
  };
}
