import { buildSubjectQuestions } from './questionBuilder.js';

const C11_PC_TRACKS = ['Class 11 PCM', 'Class 11 PCB', 'JEE', 'NEET'];
const C11_PCM_TRACKS = ['Class 11 PCM', 'JEE'];
const C11_PCB_TRACKS = ['Class 11 PCB', 'NEET'];

// 1. Class 11 Physics (14 Chapters × 5 MCQs = 70 MCQs)
const C11_PHYSICS = buildSubjectQuestions('c11_p', C11_PC_TRACKS, 'Physics', [
  [
    'Units and Measurements',
    [
      ["The dimensional formula of Planck's constant (h) is:", ['[ML²T⁻¹]', '[ML²T⁻²]', '[MLT⁻¹]', '[ML⁻¹T⁻²]'], 0, 'E = hν ⇒ h = E/ν = [ML²T⁻²]/[T⁻¹] = [ML²T⁻¹].'],
      ['The number of significant figures in 0.00450 is:', ['2', '3', '4', '5'], 1, 'Leading zeros are insignificant; 4, 5, and trailing zero give 3 significant figures.'],
      ['Which of the following is a dimensionless physical quantity?', ['Force', 'Pressure', 'Strain', 'Impulse'], 2, 'Strain = ΔL/L is a ratio of like quantities and is dimensionless.'],
      ['1 light year is a unit of:', ['Time', 'Distance', 'Speed', 'Intensity'], 1, '1 light year is the distance light travels in vacuum in 1 Julian year (~9.46 × 10¹⁵ m).'],
      ['If the percentage error in measuring the radius of a sphere is 2%, the percentage error in its volume is:', ['2%', '4%', '6%', '8%'], 2, 'V = (4/3)πr³ ⇒ ΔV/V = 3(Δr/r) = 3 × 2% = 6%.'],
    ],
  ],
  [
    'Motion in a Straight Line',
    [
      ['The area under a velocity-time graph represents:', ['Acceleration', 'Displacement', 'Speed', 'Force'], 1, '∫ v dt gives net displacement over the time interval.'],
      ['The slope of a position-time graph gives:', ['Acceleration', 'Velocity', 'Displacement', 'Jerk'], 1, 'dx/dt equals instantaneous velocity.'],
      ['A ball is thrown vertically upwards. At its highest point, its acceleration is:', ['Zero', 'g downwards', 'g upwards', 'Infinity'], 1, 'Gravity acts continuously downwards at g ≈ 9.8 m/s² even at maximum height.'],
      ['If a body starts from rest with uniform acceleration a, the distance covered in time t is:', ['at', '½at²', 'at²', '2at'], 1, 'From s = ut + ½at² with u = 0 ⇒ s = ½at².'],
      ['A car travels half the distance at speed v₁ and the other half at v₂. Its average speed is:', ['(v₁ + v₂)/2', '2v₁v₂/(v₁ + v₂)', '√(v₁v₂)', 'v₁v₂/(v₁ + v₂)'], 1, 'Equal distances give the harmonic mean: 2v₁v₂/(v₁ + v₂).'],
    ],
  ],
  [
    'Motion in a Plane',
    [
      ['For maximum horizontal range, a projectile should be projected at an angle of:', ['30°', '45°', '60°', '90°'], 1, 'Range R = u² sin(2θ)/g is maximum when sin(2θ) = 1 ⇒ θ = 45°.'],
      ['The trajectory of a projectile (neglecting air resistance) is a:', ['Circle', 'Straight line', 'Parabola', 'Hyperbola'], 2, 'y = x tan θ − gx²/(2u² cos² θ) represents a downward parabola.'],
      ['In uniform circular motion, the angle between velocity and centripetal acceleration is:', ['0°', '45°', '90°', '180°'], 2, 'Velocity is tangential while centripetal acceleration points radially inward (90°).'],
      ['If A · B = 0, then vectors A and B are:', ['Parallel', 'Anti-parallel', 'Perpendicular', 'Equal'], 2, 'Dot product |A||B| cos θ = 0 gives θ = 90° for non-zero vectors.'],
      ['Two projectiles thrown at angles θ and (90° − θ) with the same speed have the same:', ['Time of flight', 'Maximum height', 'Horizontal range', 'Initial velocity vector'], 2, 'sin 2(90° − θ) = sin(180° − 2θ) = sin 2θ, yielding equal range.'],
    ],
  ],
  [
    'Laws of Motion',
    [
      ["Newton's First Law of Motion defines:", ['Impulse', 'Inertia', 'Momentum', 'Work'], 1, 'A body preserves its state of rest or uniform motion due to inertia unless acted on by external force.'],
      ['The SI unit of impulse is:', ['N', 'N·s', 'J', 'kg·m/s²'], 1, 'Impulse = Force × time = N·s (equivalent to kg·m/s).'],
      ['A rocket works on the principle of conservation of:', ['Energy', 'Mass', 'Linear momentum', 'Angular momentum'], 2, 'Exhaust gases ejected backward push the rocket forward conserving linear momentum.'],
      ['The maximum value of static friction is called:', ['Kinetic friction', 'Rolling friction', 'Limiting friction', 'Dynamic friction'], 2, 'At the verge of impending motion, static friction reaches its limiting peak.'],
      ['If a net external force acting on a body is zero, its:', ['Velocity is zero', 'Acceleration is zero', 'Momentum is zero', 'Mass is zero'], 1, 'F_net = ma = 0 ⇒ acceleration a = 0 (velocity remains constant).'],
    ],
  ],
  [
    'Work, Energy and Power',
    [
      ['Work done by a conservative force over a closed path is:', ['Positive', 'Negative', 'Zero', 'Infinite'], 2, 'Conservative forces depend only on end positions; zero net displacement means 0 work.'],
      ['1 kilowatt-hour (kWh) is equal to:', ['3.6 × 10⁵ J', '3.6 × 10⁶ J', '3.6 × 10⁷ J', '1000 J'], 1, '1000 W × 3600 s = 3.6 × 10⁶ J.'],
      ['In a perfectly inelastic collision, the quantity that is NOT conserved is:', ['Linear momentum', 'Total energy', 'Kinetic energy', 'Mass'], 2, 'Some initial kinetic energy dissipates as heat/sound/deformation.'],
      ['If the momentum of a body is doubled, its kinetic energy becomes:', ['Doubled', 'Halved', '4 times', '8 times'], 2, 'K = p²/(2m), so doubling p quadruples kinetic energy (2² = 4×).'],
      ['The SI unit of power is:', ['Joule', 'Watt', 'Newton', 'Erg'], 1, 'Power = Work/time is measured in Watts (J/s).'],
    ],
  ],
  [
    'System of Particles & Rotational Motion',
    [
      ['The rotational analogue of mass is:', ['Torque', 'Moment of inertia', 'Angular momentum', 'Angular velocity'], 1, 'Moment of inertia I opposes angular acceleration just as mass opposes linear acceleration.'],
      ['The SI unit of torque is:', ['N/m', 'N·m', 'kg·m/s', 'rad/s'], 1, 'τ = r × F has units of Newton-metre (N·m).'],
      ['If no external torque acts on a system, the quantity conserved is:', ['Linear momentum', 'Angular momentum', 'Kinetic energy', 'Torque'], 1, 'τ_ext = dL/dt = 0 ⇒ total angular momentum L stays constant.'],
      ['The moment of inertia of a thin circular ring of mass M and radius R about its axis is:', ['½MR²', 'MR²', '(2/5)MR²', '(2/3)MR²'], 1, 'All mass elements lie at fixed radius R from the central axis ⇒ I = MR².'],
      ['The relationship between torque (τ), moment of inertia (I), and angular acceleration (α) is:', ['τ = I/α', 'τ = Iα', 'τ = Iα²', 'α = Iτ'], 1, 'Rotational analogue of F = ma is τ = Iα.'],
    ],
  ],
  [
    'Gravitation',
    [
      ["The escape velocity from the Earth's surface is approximately:", ['7.9 km/s', '9.8 km/s', '11.2 km/s', '15.0 km/s'], 2, 'v_e = √(2gR) ≈ 11.2 km/s on Earth.'],
      ["Kepler's Second Law (Law of Areas) is a consequence of the conservation of:", ['Energy', 'Linear momentum', 'Angular momentum', 'Mass'], 2, 'Central gravitational force produces zero torque, keeping areal velocity L/(2m) constant.'],
      ['The value of acceleration due to gravity (g) at the centre of the Earth is:', ['9.8 m/s²', 'Zero', 'Infinite', '4.9 m/s²'], 1, 'Symmetric shell/mass pull cancels cleanly at r = 0 ⇒ g = 0.'],
      ['The SI unit of the universal gravitational constant (G) is:', ['N·m²/kg²', 'N·kg²/m²', 'N·m/kg', 'm/s²'], 0, 'From F = Gm₁m₂/r², G = Fr²/(m₁m₂) has unit N·m²/kg².'],
      ['The orbital velocity (v_o) of a satellite near Earth is related to escape velocity (v_e) by:', ['v_e = √2 v_o', 'v_e = 2 v_o', 'v_o = √2 v_e', 'v_e = v_o'], 0, 'v_e = √(2GM/R) and v_o = √(GM/R) ⇒ v_e = √2 v_o.'],
    ],
  ],
  [
    'Mechanical Properties of Solids',
    [
      ["According to Hooke's law, within the elastic limit, stress is directly proportional to:", ['Force', 'Strain', 'Area', 'Length'], 1, 'Within proportional limit, Stress = Modulus × Strain.'],
      ["The SI unit of Young's modulus is:", ['N/m', 'N/m² (Pa)', 'N·m', 'Dimensionless'], 1, 'Since strain is dimensionless, modulus shares stress units (N/m² = Pascal).'],
      ['Which of the following materials is most elastic?', ['Rubber', 'Steel', 'Copper', 'Glass'], 1, 'Steel requires much larger stress for small strain, giving the highest Young’s modulus.'],
      ['The reciprocal of Bulk modulus is called:', ['Rigidity', 'Compressibility', 'Elasticity', 'Plasticity'], 1, 'Compressibility K = 1/B measures fractional volume compression per unit pressure.'],
      ["Poisson's ratio is the ratio of:", ['Lateral strain to longitudinal strain', 'Longitudinal to lateral strain', 'Stress to strain', 'Force to area'], 0, 'σ = −(Δd/d)/(ΔL/L) = Lateral strain / Longitudinal strain.'],
    ],
  ],
  [
    'Mechanical Properties of Fluids',
    [
      ['Hydraulic lifts and hydraulic brakes work on:', ["Bernoulli's principle", "Pascal's law", "Archimedes' principle", "Stokes' law"], 1, 'Pressure applied to an enclosed fluid transmits undiminished everywhere (Pascal’s law).'],
      ["Bernoulli's theorem is based on the conservation of:", ['Mass', 'Momentum', 'Energy', 'Charge'], 2, 'P + ½ρv² + ρgh = constant expresses mechanical energy conservation per unit volume.'],
      ['The SI unit of surface tension is:', ['N/m', 'N/m²', 'N·m', 'Pa·s'], 0, 'Force per unit length (F/L) has SI unit N/m.'],
      ['With an increase in temperature, the viscosity of a liquid generally:', ['Increases', 'Decreases', 'Remains constant', 'Becomes zero'], 1, 'Higher thermal energy weakens cohesive forces between liquid layers, reducing viscosity.'],
      ['Raindrops are spherical in shape due to:', ['Viscosity', 'Gravity', 'Surface tension', 'Atmospheric pressure'], 2, 'Surface tension minimizes surface area for a given volume into a sphere.'],
    ],
  ],
  [
    'Thermal Properties of Matter',
    [
      ['Water has its maximum density at a temperature of:', ['0°C', '4°C', '100°C', '−4°C'], 1, 'Anomalous expansion causes water to reach peak density (~1 g/cm³) at 4°C.'],
      ['The SI unit of specific heat capacity is:', ['J/kg·K', 'J/K', 'J/mol·K', 'W/m·K'], 0, 'c = Q/(mΔT) gives J/(kg·K).'],
      ['Heat is transferred from the Sun to the Earth by the process of:', ['Conduction', 'Convection', 'Radiation', 'Evaporation'], 2, 'Thermal radiation travels across the vacuum of space as EM waves.'],
      ['The relationship between α (linear), β (superficial), and γ (cubical) expansion coefficients is:', ['1 : 2 : 3', '3 : 2 : 1', '1 : 1 : 1', '1 : 3 : 2'], 0, 'For isotropic solids, β = 2α and γ = 3α ⇒ α : β : γ = 1 : 2 : 3.'],
      ['According to Stefan-Boltzmann law, the radiant energy emitted by a black body is proportional to:', ['T', 'T²', 'T³', 'T⁴'], 3, 'Radiated power E = σT⁴ varies as the fourth power of absolute temperature T.'],
    ],
  ],
  [
    'Thermodynamics',
    [
      ['The Zeroth Law of Thermodynamics leads to the concept of:', ['Internal energy', 'Temperature', 'Entropy', 'Work'], 1, 'Thermal equilibrium establishes a shared thermodynamic Temperature scale.'],
      ['The First Law of Thermodynamics is a restatement of the conservation of:', ['Mass', 'Momentum', 'Energy', 'Charge'], 2, 'ΔQ = ΔU + ΔW balances heat added with internal energy and work.'],
      ['In an isothermal process, the quantity that remains constant is:', ['Pressure', 'Volume', 'Temperature', 'Heat'], 2, 'Isothermal implies constant temperature (ΔT = 0).'],
      ['In an adiabatic process, there is no exchange of:', ['Work', 'Heat', 'Mass', 'Momentum'], 1, 'Adiabatic systems are thermally insulated so ΔQ = 0.'],
      ['For an ideal gas, the relation between Cₚ and Cᵥ is:', ['Cₚ + Cᵥ = R', 'Cₚ − Cᵥ = R', 'Cᵥ − Cₚ = R', 'Cₚ/Cᵥ = R'], 1, "Mayer's relation gives Cₚ − Cᵥ = R."],
    ],
  ],
  [
    'Kinetic Theory',
    [
      ['The average kinetic energy per molecule of an ideal gas depends only on:', ['Pressure', 'Volume', 'Temperature', 'Mass'], 2, 'Average translational KE = (3/2)k_B T, depending solely on absolute temperature T.'],
      ['For a monoatomic gas, the degrees of freedom (f) are:', ['1', '3', '5', '6'], 1, 'Monoatomic molecules possess 3 translational degrees of freedom (x, y, z).'],
      ['According to the law of equipartition of energy, the energy per degree of freedom per molecule is:', ['k_B T', '½k_B T', '(3/2)k_B T', '2k_B T'], 1, 'Each quadratic degree of freedom holds average energy ½k_B T.'],
      ['The root-mean-square (rms) speed of gas molecules is directly proportional to:', ['T', '√T', 'T²', '1/T'], 1, 'v_rms = √(3RT/M) ∝ √T.'],
      ['The ideal gas equation is:', ['PV = nRT', 'PT = nRV', 'P = nRT', 'V = nRT'], 0, 'Combined ideal gas law: PV = nRT.'],
    ],
  ],
  [
    'Oscillations',
    [
      ['In Simple Harmonic Motion (SHM), the acceleration of a particle is proportional to:', ['Velocity', '−x (displacement)', 'x²', 'Time'], 1, 'Restoring acceleration a = −ω²x is directed opposite to displacement x.'],
      ['The time period of a simple pendulum of length L is:', ['2π√(L/g)', '2π√(g/L)', 'π√(L/g)', '√(L/g)'], 0, 'For small oscillations, T = 2π√(L/g).'],
      ['At the mean position of SHM, the kinetic energy is:', ['Zero', 'Minimum', 'Maximum', 'Half of max'], 2, 'Velocity peaks at x = 0 (mean position), giving maximum kinetic energy.'],
      ['The SI unit of angular frequency (ω) is:', ['Hz', 'rad/s', 'm/s', 's'], 1, 'ω = 2πf has units radians per second (rad/s).'],
      ["A second's pendulum has a time period of:", ['1 s', '2 s', '3 s', '4 s'], 1, 'A seconds pendulum takes 1 second per swing (2 seconds per complete oscillation).'],
    ],
  ],
  [
    'Waves',
    [
      ['Sound waves in air are:', ['Transverse', 'Longitudinal', 'Electromagnetic', 'Stationary'], 1, 'Air supports compressions and rarefactions parallel to propagation (longitudinal).'],
      ['The speed of a wave is given by:', ['v = νλ', 'v = ν/λ', 'v = λ/ν', 'v = ν + λ'], 0, 'Wave speed equals frequency ν times wavelength λ.'],
      ['Beats are formed by the superposition of two waves of slightly different:', ['Amplitudes', 'Frequencies', 'Speeds', 'Phases'], 1, 'Beat frequency f_beat = |ν₁ − ν₂| requires slightly differing frequencies.'],
      ['In a stationary wave, points where displacement is always zero are called:', ['Antinodes', 'Nodes', 'Crests', 'Troughs'], 1, 'Nodes remain permanently stationary; antinodes oscillate with maximum amplitude.'],
      ['The speed of sound in a gas is proportional to the square root of its:', ['Density', 'Absolute temperature', 'Frequency', 'Amplitude'], 1, 'v = √(γRT/M) ∝ √T (independent of pressure at fixed T).'],
    ],
  ],
]);

// 2. Class 11 Chemistry (9 Chapters × 5 MCQs = 45 MCQs)
const C11_CHEMISTRY = buildSubjectQuestions('c11_c', C11_PC_TRACKS, 'Chemistry', [
  [
    'Some Basic Concepts of Chemistry',
    [
      ["Avogadro's number is equal to:", ['6.022 × 10²³', '6.022 × 10²²', '6.022 × 10⁻²³', '3.011 × 10²³'], 0, 'One mole contains N_A = 6.022 × 10²³ entities.'],
      ['The number of moles in 44 g of CO₂ (molar mass 44 g/mol) is:', ['0.5', '1', '2', '44'], 1, 'n = 44 g / (44 g/mol) = 1 mole.'],
      ['Which concentration term is independent of temperature?', ['Molarity', 'Molality', 'Normality', 'Volume %'], 1, 'Molality (mol/kg solvent) uses only mass, unaffected by thermal expansion.'],
      ['The empirical formula of glucose (C₆H₁₂O₆) is:', ['CH₂O', 'C₂H₄O₂', 'CHO', 'C₆H₁₂O₆'], 0, 'Dividing subscripts 6:12:6 by 6 yields CH₂O.'],
      ['The SI unit of amount of substance is:', ['Gram', 'Kilogram', 'Mole', 'Litre'], 2, 'The SI base unit for chemical amount is the mole (mol).'],
    ],
  ],
  [
    'Structure of Atom',
    [
      ['The number of radial nodes in a 3p orbital is:', ['0', '1', '2', '3'], 1, 'Radial nodes = n − l − 1 = 3 − 1 − 1 = 1.'],
      ['Which quantum number determines the shape of an orbital?', ['Principal (n)', 'Azimuthal (l)', 'Magnetic (m)', 'Spin (s)'], 1, 'Azimuthal quantum number l dictates orbital shape (s, p, d, f).'],
      ['The maximum number of electrons in a shell with principal quantum number n is:', ['n²', '2n', '2n²', '4n + 2'], 2, 'Electron capacity of shell n is 2n².'],
      ["According to Heisenberg's uncertainty principle, we cannot simultaneously determine:", ['Position & momentum', 'Mass & charge', 'Energy & charge', 'Speed & mass'], 0, 'Δx · Δp ≥ h/(4π) limits simultaneous precision of position and momentum.'],
      ['The de Broglie wavelength equation is:', ['λ = h/mv', 'λ = mv/h', 'λ = hmv', 'λ = h/E'], 0, 'Matter waves satisfy λ = h/p = h/(mv).'],
    ],
  ],
  [
    'Classification & Periodicity',
    [
      ['The most electronegative element in the periodic table is:', ['Oxygen', 'Chlorine', 'Fluorine', 'Nitrogen'], 2, 'Fluorine has the highest Pauling electronegativity (4.0).'],
      ['Atomic radius generally decreases from left to right across a period due to:', ['Increasing shells', 'Increasing nuclear charge', 'Decreasing electrons', 'Shielding effect'], 1, 'Greater effective nuclear charge pulls valence electrons closer across the same shell.'],
      ['Which element has the highest negative electron gain enthalpy?', ['Fluorine', 'Chlorine', 'Bromine', 'Iodine'], 1, 'Chlorine (larger 3p shell) has lower e–e repulsion than compact F (2p), releasing more energy.'],
      ['Elements of Group 17 are commonly known as:', ['Alkali metals', 'Noble gases', 'Halogens', 'Chalcogens'], 2, 'Group 17 (F, Cl, Br, I) are Halogens (salt formers).'],
      ['The Modern Periodic Law is based on:', ['Atomic mass', 'Atomic number', 'Mass number', 'Valency'], 1, 'Physical & chemical properties are periodic functions of atomic number (Z).'],
    ],
  ],
  [
    'Chemical Bonding and Molecular Structure',
    [
      ['The shape of a methane (CH₄) molecule is:', ['Trigonal planar', 'Linear', 'Tetrahedral', 'Bent'], 2, '4 sp³ bond pairs around carbon with 0 lone pairs form a Tetrahedral geometry (109.5°).'],
      ['The hybridisation of carbon in ethyne (C₂H₂) is:', ['sp', 'sp²', 'sp³', 'sp³d'], 0, 'Triple-bonded linear alkyne carbons (H−C≡C−H) are sp hybridized.'],
      ['The bond order of the O₂ molecule is:', ['1', '1.5', '2', '2.5'], 2, 'MO Theory gives (8 bonding − 4 antibonding)/2 = bond order 2.'],
      ['Which of the following exhibits hydrogen bonding?', ['HCl', 'H₂O', 'CH₄', 'H₂S'], 1, 'Hydrogen attached directly to strongly electronegative Oxygen forms strong H-bonds in H₂O.'],
      ['The geometry of PCl₅ is:', ['Square planar', 'Trigonal bipyramidal', 'Octahedral', 'Tetrahedral'], 1, '5 sp³d bond pairs around Phosphorus give Trigonal bipyramidal geometry.'],
    ],
  ],
  [
    'Chemical Thermodynamics',
    [
      ['For a spontaneous process at constant temperature and pressure, ΔG must be:', ['Positive', 'Negative', 'Zero', 'Infinite'], 1, 'Thermodynamic spontaneity requires Gibbs free energy change ΔG < 0.'],
      ['The enthalpy of a reaction is an:', ['Intensive property', 'Extensive property', 'Path function', 'Non-state function'], 1, 'Enthalpy scales directly with the amount of substance reacting (extensive state function).'],
      ['The Gibbs free energy equation is:', ['ΔG = ΔH + TΔS', 'ΔG = ΔH − TΔS', 'ΔG = TΔS − ΔH', 'ΔG = ΔH/ΔS'], 1, 'At constant T, ΔG = ΔH − TΔS.'],
      ['For an exothermic reaction, the sign of ΔH is:', ['Positive', 'Negative', 'Zero', 'Undefined'], 1, 'Heat released to surroundings makes ΔH < 0 (negative).'],
      ['Entropy is a measure of:', ['Heat content', 'Disorder/randomness', 'Pressure', 'Work done'], 1, 'Higher molecular disorder/randomness corresponds to higher entropy S.'],
    ],
  ],
  [
    'Equilibrium',
    [
      ['The pH of a neutral aqueous solution at 25°C is:', ['0', '7', '10', '14'], 1, 'At 25°C, K_w = 10⁻¹⁴ ⇒ [H⁺] = 10⁻⁷ M ⇒ pH = 7.'],
      ['The conjugate base of H₂O is:', ['H₃O⁺', 'OH⁻', 'O²⁻', 'H₂'], 1, 'Removing one proton (H⁺) from H₂O gives hydroxide ion OH⁻.'],
      ["According to Le Chatelier's principle, increasing pressure shifts the equilibrium towards the side with:", ['More gas moles', 'Fewer gas moles', 'Higher temperature', 'No change'], 1, 'Higher pressure is relieved by shifting toward fewer gaseous moles.'],
      ['A buffer solution resists changes in:', ['Temperature', 'Pressure', 'pH', 'Volume'], 2, 'Buffers neutralize small amounts of added H⁺ or OH⁻ to maintain nearly constant pH.'],
      ['The relationship between Kₚ and K_c is:', ['Kₚ = K_c(RT)^Δng', 'K_c = Kₚ(RT)^Δng', 'Kₚ = K_c/RT', 'Kₚ = K_c + RT'], 0, 'Kₚ = K_c(RT)^Δng, where Δng is change in moles of gas.'],
    ],
  ],
  [
    'Redox Reactions',
    [
      ['The oxidation state of Cr in K₂Cr₂O₇ is:', ['+3', '+4', '+6', '+7'], 2, '2(+1) + 2x + 7(−2) = 0 ⇒ 2x = 12 ⇒ x = +6.'],
      ['Oxidation is defined as:', ['Gain of electrons', 'Loss of electrons', 'Gain of hydrogen', 'Loss of oxygen'], 1, 'OIL RIG: Oxidation Is Loss of electrons.'],
      ['In a redox reaction, the oxidising agent itself gets:', ['Oxidised', 'Reduced', 'Precipitated', 'Evaporated'], 1, 'An oxidising agent accepts electrons and therefore gets reduced.'],
      ['The oxidation number of oxygen in H₂O₂ is:', ['−2', '−1', '0', '+2'], 1, 'Peroxides have an O–O single bond, giving oxygen an oxidation state of −1.'],
      ['A reaction in which the same element is both oxidised and reduced is called:', ['Combination', 'Decomposition', 'Disproportionation', 'Displacement'], 2, 'For example, 2H₂O₂ → 2H₂O + O₂ where oxygen goes from −1 to −2 and 0.'],
    ],
  ],
  [
    'Organic Chemistry: Basic Principles',
    [
      ['Which of the following is an electrophile?', ['NH₃', 'OH⁻', 'BF₃', 'CN⁻'], 2, 'BF₃ has an incomplete octet (6 valence electrons on B), making it an electron-seeking electrophile.'],
      ['The stability order of carbocations is:', ['1° > 2° > 3°', '3° > 2° > 1°', '2° > 3° > 1°', '3° > 1° > 2°'], 1, 'More alkyl groups increase stability via +I inductive and hyperconjugation effects (3° > 2° > 1°).'],
      ['The IUPAC name of CH₃−CH₂−OH is:', ['Methanol', 'Ethanol', 'Propanol', 'Ethanal'], 1, '2-carbon chain with −OH group is Ethanol.'],
      ['The permanent electron displacement effect involving σ-bonds is:', ['Electromeric effect', 'Inductive effect', 'Resonance', 'Mesomeric effect'], 1, 'Permanent polarity along a chain of σ-bonds is the Inductive effect.'],
      ['Which technique is used to separate liquids with a large difference in boiling points?', ['Filtration', 'Simple distillation', 'Sublimation', 'Chromatography'], 1, 'Simple distillation separates miscible liquids whose boiling points differ widely.'],
    ],
  ],
  [
    'Hydrocarbons',
    [
      ["According to Huckel's rule, aromatic compounds contain how many π-electrons?", ['4n', '4n + 2', '2n', '2n + 1'], 1, 'Planar cyclic conjugated systems with (4n + 2) π-electrons are aromatic.'],
      ["Markovnikov's rule applies to the addition of HBr to:", ['Symmetrical alkenes', 'Unsymmetrical alkenes', 'Alkanes', 'Benzene'], 1, 'Negative part (Br⁻) adds to the double-bonded carbon bearing fewer hydrogens in unsymmetrical alkenes.'],
      ['The nitration of benzene uses a mixture of concentrated HNO₃ and:', ['HCl', 'H₂SO₄', 'NaOH', 'CH₃COOH'], 1, 'Conc. H₂SO₄ protonates HNO₃ to generate the nitronium ion (NO₂⁺) electrophile.'],
      ['Ozonolysis of ethene followed by hydrolysis yields:', ['Methanal', 'Ethanal', 'Ethanol', 'Ethanoic acid'], 0, 'CH₂=CH₂ cleaves across the double bond into two molecules of HCHO (Methanal).'],
      ['The most stable conformation of ethane is:', ['Eclipsed', 'Staggered', 'Boat', 'Chair'], 1, 'Staggered conformation minimizes torsional repulsion between C–H bonds.'],
    ],
  ],
]);

// 3. Class 11 Mathematics (14 Chapters × 5 MCQs = 70 MCQs) — PCM / JEE ONLY
const C11_MATHS = buildSubjectQuestions('c11_m', C11_PCM_TRACKS, 'Maths', [
  [
    'Sets',
    [
      ['If a set A has n elements, the number of elements in its power set P(A) is:', ['n', 'n²', '2ⁿ', '2n'], 2, 'Total subsets of an n-element set = 2ⁿ.'],
      ['If A = {1, 2, 3} and B = {3, 4}, then A ∩ B is:', ['{1, 2}', '{3}', '{1, 2, 3, 4}', '∅'], 1, 'The common element present in both A and B is {3}.'],
      ['The complement of the universal set U is:', ['U', '∅', '{0}', '{1}'], 1, "U' = U − U = ∅ (empty set)."],
      ["De Morgan's law states that (A ∪ B)' is equal to:", ["A' ∪ B'", "A' ∩ B'", 'A ∩ B', 'A ∪ B'], 1, "(A ∪ B)' = A' ∩ B' by De Morgan's Law."],
      ['If n(A) = 20, n(B) = 30, and n(A ∩ B) = 10, then n(A ∪ B) is:', ['30', '40', '50', '60'], 1, '20 + 30 − 10 = 40.'],
    ],
  ],
  [
    'Relations and Functions',
    [
      ['If n(A) = 3 and n(B) = 2, the number of relations from A to B is:', ['6', '32', '64', '8'], 2, 'A × B has 3 × 2 = 6 pairs ⇒ total subsets (relations) = 2⁶ = 64.'],
      ['The domain of the real function f(x) = √(x − 2) is:', ['[2, ∞)', '(−∞, 2]', '(2, ∞)', 'R'], 0, 'Under square root, x − 2 ≥ 0 ⇒ x ≥ 2 ⇒ [2, ∞).'],
      ['The range of the modulus function f(x) = |x| is:', ['R', '[0, ∞)', '(−∞, 0]', '(0, ∞)'], 1, '|x| is always non-negative, taking every value in [0, ∞).'],
      ['If (x + 1, y − 2) = (3, 1), then (x, y) is:', ['(2, 3)', '(4, 3)', '(2, −1)', '(3, 2)'], 0, 'x + 1 = 3 ⇒ x = 2; y − 2 = 1 ⇒ y = 3.'],
      ['The greatest integer function f(x) = [x] evaluated at x = −2.3 is:', ['−2', '−3', '2', '3'], 1, 'Largest integer less than or equal to −2.3 is −3.'],
    ],
  ],
  [
    'Trigonometric Functions',
    [
      ['π radians is equal to:', ['90°', '180°', '270°', '360°'], 1, '2π radians = 360°, so π radians = 180°.'],
      ['The value of sin(2x) is equal to:', ['2 sin x cos x', 'cos² x − sin² x', '1 − 2 sin² x', '2 sin² x'], 0, 'Double-angle sine identity: sin(2x) = 2 sin x cos x.'],
      ['The range of the function f(x) = sin x is:', ['R', '[−1, 1]', '[0, 1]', '(0, ∞)'], 1, 'sin x oscillates inclusively between −1 and +1.'],
      ['In which quadrant are both tan x and cot x positive (besides Quadrant I)?', ['II', 'III', 'IV', 'None'], 1, 'In Quadrant III, both sin x and cos x are negative, making tan x and cot x positive.'],
      ['The value of cos(π/3) is:', ['1/2', '√3/2', '1/√2', '0'], 0, 'cos(60°) = cos(π/3) = 1/2.'],
    ],
  ],
  [
    'Complex Numbers',
    [
      ['The value of i⁴ (where i = √−1) is:', ['1', '−1', 'i', '−i'], 0, 'i² = −1 ⇒ i⁴ = (−1)² = 1.'],
      ['The modulus of the complex number z = 3 + 4i is:', ['3', '4', '5', '7'], 2, '|z| = √(3² + 4²) = √25 = 5.'],
      ['The conjugate of z = 2 − 5i is:', ['−2 − 5i', '2 + 5i', '−2 + 5i', '5 − 2i'], 1, 'Flip sign of imaginary part: 2 + 5i.'],
      ['The multiplicative inverse of i is:', ['i', '−i', '1', '−1'], 1, '1/i = i / i² = i / (−1) = −i.'],
      ['If z = x + iy, then z · z̄ equals:', ['x² − y²', 'x² + y²', '2x', '2iy'], 1, '(x + iy)(x − iy) = x² − i²y² = x² + y².'],
    ],
  ],
  [
    'Linear Inequalities',
    [
      ['The solution of 2x − 4 > 0 is:', ['x > 2', 'x < 2', 'x ≥ 2', 'x ≤ 2'], 0, '2x > 4 ⇒ x > 2.'],
      ['If −3x < 9, then:', ['x < −3', 'x > −3', 'x < 3', 'x > 3'], 1, 'Dividing both sides by −3 reverses the inequality sign: x > −3.'],
      ['Which of the following represents a strict inequality?', ['x ≤ 5', 'x ≥ 5', 'x < 5', 'x = 5'], 2, 'Strict inequalities use < or > (excluding equality).'],
      ['The solution set of |x| ≤ 3 is:', ['[−3, 3]', '(−3, 3)', '[3, ∞)', '(−∞, −3]'], 0, '|x| ≤ 3 means −3 ≤ x ≤ 3 ⇒ [−3, 3].'],
      ['When both sides of an inequality are multiplied by a negative number, the inequality sign:', ['Stays the same', 'Reverses', 'Becomes =', 'Disappears'], 1, 'Multiplying/dividing by a negative number reverses the direction of inequality.'],
    ],
  ],
  [
    'Permutations & Combinations',
    [
      ['The value of 0! (zero factorial) is:', ['0', '1', 'Undefined', '∞'], 1, 'By standard convention, 0! = 1.'],
      ['The value of ⁵P₂ is:', ['10', '20', '25', '120'], 1, '5! / (5 − 2)! = 5 × 4 = 20.'],
      ['The value of ⁵C₂ is:', ['10', '20', '15', '5'], 0, '5! / (2! 3!) = (5 × 4)/2 = 10.'],
      ['The relationship between ⁿPᵣ and ⁿCᵣ is:', ['ⁿPᵣ = r! × ⁿCᵣ', 'ⁿCᵣ = r! × ⁿPᵣ', 'ⁿPᵣ = n! × ⁿCᵣ', 'ⁿPᵣ = ⁿCᵣ'], 0, 'Selecting r items (ⁿCᵣ) and arranging them (r!) gives permutations (ⁿPᵣ).'],
      ['If ⁿC₈ = ⁿC₂, then n equals:', ['6', '8', '10', '16'], 2, 'When ⁿCₐ = ⁿC_b and a ≠ b, n = a + b = 8 + 2 = 10.'],
    ],
  ],
  [
    'Binomial Theorem',
    [
      ['The number of terms in the expansion of (a + b)ⁿ is:', ['n', 'n + 1', 'n − 1', '2n'], 1, 'Powers run from b⁰ to bⁿ, giving n + 1 terms.'],
      ['The sum of the binomial coefficients ⁿC₀ + ⁿC₁ + … + ⁿCₙ is:', ['n²', '2ⁿ', '2n', 'n!'], 1, 'Setting a = 1, b = 1 in (a + b)ⁿ yields (1 + 1)ⁿ = 2ⁿ.'],
      ['The middle term in the expansion of (x + y)⁴ is the:', ['2nd term', '3rd term', '4th term', '5th term'], 1, '5 total terms (n = 4 is even) ⇒ middle term is (4/2 + 1) = 3rd term.'],
      ['The general term T_{r+1} of (a + b)ⁿ is:', ['ⁿCᵣ aⁿ⁻ʳ bʳ', 'ⁿCᵣ aʳ bⁿ', 'ⁿPᵣ aⁿ⁻ʳ bʳ', 'ⁿCᵣ aʳ bʳ'], 0, 'Binomial general term: T_{r+1} = ⁿCᵣ aⁿ⁻ʳ bʳ.'],
      ['The coefficient of x² in (1 + x)⁴ is:', ['4', '6', '8', '12'], 1, 'Coefficient of x² = ⁴C₂ = (4 × 3)/2 = 6.'],
    ],
  ],
  [
    'Sequences and Series',
    [
      ['The nth term of a Geometric Progression (GP) with first term a and common ratio r is:', ['arⁿ', 'arⁿ⁻¹', 'a + (n − 1)r', 'arⁿ⁺¹'], 1, 'Tₙ = a · rⁿ⁻¹.'],
      ['The Geometric Mean (GM) of 4 and 9 is:', ['6', '6.5', '13', '36'], 0, 'GM = √(4 × 9) = √36 = 6.'],
      ['For two positive numbers a and b, the relation between AM and GM is:', ['AM < GM', 'AM ≥ GM', 'AM ≤ GM', 'AM = 2GM'], 1, '(a + b)/2 − √(ab) = (√a − √b)²/2 ≥ 0 ⇒ AM ≥ GM.'],
      ['The sum of the first 5 terms of the GP: 1, 2, 4, … is:', ['15', '31', '32', '63'], 1, '1 + 2 + 4 + 8 + 16 = 31 (or (2⁵ − 1)/(2 − 1) = 31).'],
      ['If a, b, c are in GP, then:', ['b² = ac', '2b = a + c', 'b = a + c', 'a² = bc'], 0, 'Common ratio gives b/a = c/b ⇒ b² = ac.'],
    ],
  ],
  [
    'Straight Lines',
    [
      ['The slope of a line parallel to the x-axis is:', ['0', '1', '−1', 'Undefined'], 0, 'Angle with x-axis is 0° ⇒ m = tan 0° = 0.'],
      ['Two non-vertical lines with slopes m₁ and m₂ are perpendicular if:', ['m₁ = m₂', 'm₁m₂ = −1', 'm₁m₂ = 1', 'm₁ + m₂ = 0'], 1, 'Perpendicular slopes are negative reciprocals: m₁m₂ = −1.'],
      ['The slope of the line 2x + 3y = 6 is:', ['2/3', '−2/3', '3/2', '−3/2'], 1, 'y = (−2/3)x + 2 ⇒ slope = −2/3.'],
      ['The y-intercept of the line y = 5x − 7 is:', ['5', '−5', '7', '−7'], 3, 'Comparing y = mx + c gives c = −7.'],
      ['The distance between parallel lines 3x + 4y = 5 and 3x + 4y = 15 is:', ['1', '2', '3', '4'], 1, 'd = |15 − 5| / √(3² + 4²) = 10 / 5 = 2.'],
    ],
  ],
  [
    'Conic Sections',
    [
      ['The equation of a circle with centre (0, 0) and radius r is:', ['x² + y² = r²', 'x² − y² = r²', 'x + y = r', 'x² + y² = r'], 0, 'Points at distance r from origin satisfy x² + y² = r².'],
      ['The length of the latus rectum of the parabola y² = 4ax is:', ['a', '2a', '4a', '8a'], 2, 'Standard parabola y² = 4ax has latus rectum length 4a.'],
      ['The eccentricity (e) of an ellipse satisfies:', ['e = 1', 'e < 1', 'e > 1', 'e = 0'], 1, 'Conic sections: ellipse has e < 1, parabola e = 1, hyperbola e > 1.'],
      ['The focus of the parabola y² = 8x is:', ['(2, 0)', '(0, 2)', '(4, 0)', '(8, 0)'], 0, '4a = 8 ⇒ a = 2 ⇒ focus is (a, 0) = (2, 0).'],
      ['The eccentricity of a hyperbola is always:', ['Equal to 1', 'Less than 1', 'Greater than 1', 'Equal to 0'], 2, 'Hyperbolas have eccentricity e > 1.'],
    ],
  ],
  [
    'Intro to 3D Geometry',
    [
      ['A point on the x-axis has coordinates of the form:', ['(x, 0, 0)', '(0, y, 0)', '(0, 0, z)', '(x, y, 0)'], 0, 'On the x-axis, both y and z coordinates equal zero.'],
      ['The coordinate planes divide 3D space into how many octants?', ['4', '6', '8', '12'], 2, 'Three mutually perpendicular planes divide space into 8 octants.'],
      ['The distance of the point (2, 3, 6) from the origin is:', ['5', '6', '7', '11'], 2, '√(2² + 3² + 6²) = √(4 + 9 + 36) = √49 = 7.'],
      ['The point (−2, 3, −4) lies in which octant?', ['II', 'IV', 'VI', 'VIII'], 2, 'Signs (−, +, −) correspond to Octant VI (II with z < 0).'],
      ['The midpoint of (1, 2, 3) and (3, 4, 5) is:', ['(2, 3, 4)', '(4, 6, 8)', '(1, 1, 1)', '(3, 4, 5)'], 0, '((1+3)/2, (2+4)/2, (3+5)/2) = (2, 3, 4).'],
    ],
  ],
  [
    'Limits and Derivatives',
    [
      ['The value of lim_{x→0} (sin x / x) is:', ['0', '1', '∞', '−1'], 1, 'Fundamental trigonometric limit: lim_{x→0} sin x / x = 1.'],
      ['The derivative of sin x with respect to x is:', ['cos x', '−cos x', 'tan x', '−sin x'], 0, 'd/dx(sin x) = cos x.'],
      ['The derivative of xⁿ with respect to x is:', ['nxⁿ', 'nxⁿ⁻¹', 'xⁿ⁺¹', '(n−1)xⁿ'], 1, 'Power rule gives d/dx(xⁿ) = n·xⁿ⁻¹.'],
      ['The derivative of a constant function is:', ['1', '0', '∞', '−1'], 1, 'Rate of change of any constant function is 0.'],
      ['The value of lim_{x→2} (x² − 4) / (x − 2) is:', ['0', '2', '4', 'Undefined'], 2, 'Factor numerator (x − 2)(x + 2)/(x − 2) = x + 2 → 2 + 2 = 4.'],
    ],
  ],
  [
    'Statistics',
    [
      ['The positive square root of the variance is called:', ['Mean deviation', 'Standard deviation', 'Range', 'Median'], 1, 'σ = √Variance is the Standard Deviation.'],
      ['If each observation is increased by 5, the standard deviation:', ['Increases by 5', 'Decreases by 5', 'Remains unchanged', 'Multiplies by 5'], 2, 'Standard deviation is independent of change of origin (adding a constant).'],
      ['The mean of the first 5 natural numbers is:', ['2', '3', '4', '5'], 1, '(1 + 2 + 3 + 4 + 5) / 5 = 15 / 5 = 3.'],
      ['If the variance of a data set is 16, its standard deviation is:', ['2', '4', '8', '256'], 1, 'σ = √16 = 4.'],
      ['Which measure of dispersion is easiest to compute?', ['Range', 'Variance', 'Standard deviation', 'Mean deviation'], 0, 'Range = Max − Min is the simplest and fastest dispersion measure.'],
    ],
  ],
  [
    'Probability',
    [
      ['If A and B are mutually exclusive events, then P(A ∩ B) is:', ['0', '1', 'P(A) + P(B)', 'P(A)·P(B)'], 0, 'Mutually exclusive events cannot happen simultaneously ⇒ A ∩ B = ∅ ⇒ P(A ∩ B) = 0.'],
      ['The sum of probabilities of all elementary events of a sample space is:', ['0', '0.5', '1', '∞'], 2, 'Exhaustive probabilities across the entire sample space sum to 1.'],
      ['If P(A) = 0.3, then P(not A) is:', ['0.3', '0.6', '0.7', '1'], 2, "P(A') = 1 − 0.3 = 0.7."],
      ['The number of sample points when three coins are tossed simultaneously is:', ['3', '6', '8', '9'], 2, '2 × 2 × 2 = 2³ = 8 outcomes.'],
      ['For any two events A and B, P(A ∪ B) equals:', ['P(A) + P(B) − P(A ∩ B)', 'P(A) + P(B)', 'P(A)·P(B)', 'P(A) − P(B)'], 0, 'Addition theorem of probability: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).'],
    ],
  ],
]);

// 4. Class 11 Biology (11th BIO.pdf — All 19 Chapters × 5 MCQs = 95 MCQs) — PCB / NEET ONLY
const C11_BIOLOGY = buildSubjectQuestions('c11_b', C11_PCB_TRACKS, 'Biology', [
  [
    'The Living World',
    [
      ['Binomial nomenclature was introduced by:', ['Aristotle', 'Carolus Linnaeus', 'Charles Darwin', 'R.H. Whittaker'], 1, 'Carolus Linnaeus established two-part binomial nomenclature.'],
      ['The basic unit of classification in taxonomy is:', ['Genus', 'Family', 'Species', 'Order'], 2, 'Species is the lowest and fundamental taxonomic unit.'],
      ['In a scientific name, the first word represents the:', ['Specific epithet', 'Genus', 'Family', 'Class'], 1, 'First word (capitalized) denotes Genus; second word denotes specific epithet.'],
      ['Which of the following taxonomic categories lies immediately below Phylum?', ['Order', 'Family', 'Class', 'Genus'], 2, 'Hierarchy: Kingdom → Phylum/Division → Class → Order → Family → Genus → Species.'],
      ['ICBN stands for:', ['International Code for Botanical Nomenclature', 'Indian Code of Botanical Names', 'International Classification of Biological Nomenclature', 'International Code for Bacterial Names'], 0, 'ICBN standardizes botanical scientific naming worldwide.'],
    ],
  ],
  [
    'Biological Classification',
    [
      ['The Five Kingdom Classification was proposed by:', ['Carolus Linnaeus', 'R.H. Whittaker', 'Ernst Mayr', 'Aristotle'], 1, 'R.H. Whittaker proposed Monera, Protista, Fungi, Plantae, and Animalia in 1969.'],
      ["Which organisms are known as the chief 'producers' in the oceans?", ['Dinoflagellates', 'Diatoms', 'Euglenoids', 'Slime moulds'], 1, 'Diatoms (Chrysophytes) are the chief photosynthetic producers in oceans.'],
      ['The cell wall of fungi is mainly composed of:', ['Cellulose', 'Chitin', 'Peptidoglycan', 'Silica'], 1, 'Fungal cell walls consist primarily of chitin and polysaccharides.'],
      ['Which organisms lack a cell wall and are the smallest living cells known?', ['Cyanobacteria', 'Mycoplasma', 'Archaebacteria', 'Protozoans'], 1, 'Mycoplasmas completely lack a cell wall and survive without oxygen.'],
      ['Lichens are a symbiotic association between algae and:', ['Bacteria', 'Fungi', 'Viruses', 'Bryophytes'], 1, 'Algae (phycobiont) prepare food and fungi (mycobiont) provide shelter & water.'],
    ],
  ],
  [
    'Plant Kingdom',
    [
      ["Which group of plants is known as the 'amphibians of the plant kingdom'?", ['Algae', 'Bryophytes', 'Pteridophytes', 'Gymnosperms'], 1, 'Bryophytes live on soil yet depend on water for sexual reproduction.'],
      ['Agar-agar is commercially obtained from:', ['Green algae', 'Brown algae', 'Red algae (Gelidium & Gracilaria)', 'Blue-green algae'], 2, 'Gelidium and Gracilaria (Rhodophyceae) yield agar for culture media & ice-creams.'],
      ['Which plant group possesses vascular tissues (xylem and phloem) for the first time?', ['Bryophytes', 'Pteridophytes', 'Algae', 'Fungi'], 1, 'Pteridophytes are the first terrestrial plants to possess vascular tissues.'],
      ['In gymnosperms, the ovules are:', ['Enclosed in an ovary', 'Naked (not enclosed)', 'Absent', 'Inside fruits'], 1, 'Gymnosperm means "naked seeds" — ovules are not enclosed by an ovary wall.'],
      ['Double fertilisation is a characteristic feature of:', ['Bryophytes', 'Pteridophytes', 'Gymnosperms', 'Angiosperms'], 3, 'Unique to flowering plants (Angiosperms): syngamy + triple fusion.'],
    ],
  ],
  [
    'Animal Kingdom',
    [
      ['Water vascular system is a characteristic feature of which phylum?', ['Porifera', 'Coelenterata', 'Echinodermata', 'Mollusca'], 2, 'Echinoderms use tube feet and a water vascular system for locomotion and feeding.'],
      ['Which is the largest phylum in the animal kingdom?', ['Mollusca', 'Arthropoda', 'Annelida', 'Chordata'], 1, 'Arthropoda (including insects) makes up over two-thirds of named species.'],
      ['Flame cells (solenocytes) are the excretory organs in:', ['Annelida', 'Platyhelminthes', 'Aschelminthes', 'Arthropoda'], 1, 'Flatworms (Platyhelminthes) osmoregulate and excrete via flame cells.'],
      ['Which class of vertebrates has a four-chambered heart and pneumatic (hollow) bones?', ['Amphibia', 'Reptilia', 'Aves', 'Pisces'], 2, 'Birds (Aves) have air-filled pneumatic bones for flight and a 4-chambered heart.'],
      ['Bioluminescence (property to emit light) is well-marked in:', ['Ctenophora', 'Porifera', 'Annelida', 'Mollusca'], 0, 'Sea walnuts / comb jellies (Ctenophora) exhibit strong bioluminescence.'],
    ],
  ],
  [
    'Morphology of Flowering Plants',
    [
      ['The edible part of a mango (drupe) is the:', ['Epicarp', 'Mesocarp', 'Endocarp', 'Seed'], 1, 'Mango has a thin epicarp, fleshy edible mesocarp, and stony hard endocarp.'],
      ["A floral formula symbol 'G' with a line below it represents a:", ['Inferior ovary', 'Superior ovary', 'Half-inferior ovary', 'Sterile ovary'], 1, 'Underline under G indicates a hypogynous flower with a superior ovary.'],
      ['Arrangement of ovules within the ovary is known as:', ['Aestivation', 'Venation', 'Placentation', 'Phyllotaxy'], 2, 'Types include marginal, axile, parietal, free-central, and basal placentation.'],
      ['Pneumatophores (respiratory roots) are found in:', ['Carrot', 'Rhizophora', 'Banyan', 'Maize'], 1, 'Swamp-dwelling Rhizophora grows vertical roots above water to obtain oxygen.'],
      ['Which type of venation is generally found in monocot leaves?', ['Reticulate', 'Parallel', 'Palmate', 'Pinnate'], 1, 'Veins run parallel to each other in monocot blades (grasses, wheat).'],
    ],
  ],
  [
    'Anatomy of Flowering Plants',
    [
      ['Casparian strips are present in which layer of the root?', ['Epidermis', 'Cortex', 'Endodermis', 'Pericycle'], 2, 'Waxy suberin Casparian strips line radial/tangential walls of endodermal cells.'],
      ['Bulliform cells are found in the leaves of:', ['Dicots', 'Grasses (Monocots)', 'Gymnosperms', 'Pteridophytes'], 1, 'Large empty colourless bulliform cells curl grass leaves inward during water stress.'],
      ['The vascular bundles in a monocot stem are:', ['Open and arranged in a ring', 'Closed and scattered', 'Radial and exarch', 'Absent'], 1, 'Monocot stems lack cambium (closed) and have scattered vascular bundles.'],
      ['Stomata are surrounded by two specialised cells called:', ['Companion cells', 'Guard cells', 'Subsidiary cells', 'Trichomes'], 1, 'Bean/dumb-bell shaped guard cells control stomatal opening.'],
      ['Which tissue forms the bulk of the ground tissue in plants?', ['Xylem', 'Phloem', 'Parenchyma', 'Sclerenchyma'], 2, 'Thin-walled living parenchyma fills cortex, pericycle, pith, and medullary rays.'],
    ],
  ],
  [
    'Structural Organisation in Animals',
    [
      ['Which type of epithelium lines the inner surface of blood vessels and air sacs of lungs?', ['Squamous epithelium', 'Cuboidal epithelium', 'Columnar epithelium', 'Ciliated epithelium'], 0, 'Thin flattened squamous cells form an ideal diffusion boundary.'],
      ["The frog's heart is:", ['Two-chambered', 'Three-chambered', 'Four-chambered', 'Single-chambered'], 1, 'Frogs possess 2 atria and 1 ventricle (3-chambered heart).'],
      ['In frogs, respiration on land takes place through:', ['Gills only', 'Lungs and buccal cavity (also skin)', 'Tracheae', 'Spiracles'], 1, 'On land frogs respire via cutaneous (skin), buccal cavity, and pulmonary (lungs) pathways.'],
      ['Tendons connect:', ['Bone to bone', 'Muscle to bone', 'Muscle to muscle', 'Skin to muscle'], 1, 'Tendons attach skeletal muscles to bones; ligaments join bone to bone.'],
      ['Which tissue is responsible for transmitting electrical impulses in the body?', ['Connective tissue', 'Muscular tissue', 'Neural tissue', 'Epithelial tissue'], 2, 'Neurons excitable to stimuli conduct signals rapidly across neural tissue.'],
    ],
  ],
  [
    'Cell: The Unit of Life',
    [
      ["The 'Fluid Mosaic Model' of the plasma membrane was proposed by:", ['Robert Hooke', 'Singer and Nicolson', 'Schleiden and Schwann', 'Robert Brown'], 1, 'Proposed by S.J. Singer and G.L. Nicolson in 1972.'],
      ["Which cell organelle is known as the 'suicidal bag' of the cell?", ['Ribosome', 'Lysosome', 'Mitochondria', 'Golgi apparatus'], 1, 'Lysosomes contain hydrolytic enzymes capable of digesting damaged cells.'],
      ['70S ribosomes are found in:', ['Prokaryotes, mitochondria & chloroplasts', 'Only eukaryotic cytoplasm', 'Nucleus', 'Lysosomes'], 0, 'Supporting endosymbiotic origin, 70S ribosomes reside in prokaryotes, mitochondria, and plastids.'],
      ['The powerhouse of the cell is the:', ['Chloroplast', 'Mitochondria', 'Endoplasmic reticulum', 'Vacuole'], 1, 'Mitochondria generate cellular ATP energy via oxidative phosphorylation.'],
      ['Which organelle is responsible for packaging materials for secretion?', ['Golgi apparatus', 'Peroxisome', 'Centriole', 'Nucleolus'], 0, 'Golgi apparatus modifies, sorts, and packages proteins/lipids for targets or secretion.'],
    ],
  ],
  [
    'Biomolecules',
    [
      ['The most abundant protein in the animal world is:', ['RuBisCO', 'Collagen', 'Haemoglobin', 'Insulin'], 1, 'Collagen is the most abundant protein in animals (while RuBisCO leads across the entire biosphere).'],
      ['The bond linking two amino acids in a protein is called a:', ['Glycosidic bond', 'Peptide bond', 'Phosphodiester bond', 'Ester bond'], 1, 'Dehydration forms a covalent peptide bond (–CO–NH–) between amino acids.'],
      ['Which of the following is a polysaccharide used for energy storage in animals?', ['Starch', 'Cellulose', 'Glycogen', 'Chitin'], 2, 'Animals store glucose as branched glycogen in liver and skeletal muscles.'],
      ['Enzymes accelerate chemical reactions by:', ['Increasing activation energy', 'Lowering activation energy', 'Increasing temperature', 'Changing equilibrium'], 1, 'Catalysts lower the transition-state activation energy barrier without shifting equilibrium.'],
      ['Which nitrogenous base is found in RNA instead of Thymine?', ['Adenine', 'Guanine', 'Cytosine', 'Uracil'], 3, 'RNA uses Uracil (U) in place of DNA’s Thymine (T).'],
    ],
  ],
  [
    'Cell Cycle and Cell Division',
    [
      ['DNA replication takes place during which phase of the cell cycle?', ['G₁ phase', 'S phase', 'G₂ phase', 'M phase'], 1, 'During S (Synthesis) phase of interphase, DNA quantity doubles (2C → 4C).'],
      ['Crossing over between homologous chromosomes occurs during:', ['Leptotene', 'Zygotene', 'Pachytene', 'Diplotene'], 2, 'Recombinase mediates genetic exchange during Pachytene of Prophase I.'],
      ['Chromosomes align at the equatorial plate during:', ['Prophase', 'Metaphase', 'Anaphase', 'Telophase'], 1, 'Spindle fibres attach to kinetochores and align chromosomes along the metaphase plate.'],
      ['The splitting of the centromere and separation of sister chromatids occur in:', ['Prophase', 'Metaphase', 'Anaphase', 'Telophase'], 2, 'Centromeres split cleanly during Anaphase as chromatids move toward opposite poles.'],
      ['Cells that do not divide further exit the G₁ phase to enter an inactive stage called:', ['S phase', 'G₂ phase', 'G₀ (quiescent) stage', 'M phase'], 2, 'Metabolically active cells that stop proliferating remain in G₀ (quiescent stage).'],
    ],
  ],
  [
    'Photosynthesis in Higher Plants',
    [
      ['The primary CO₂ acceptor in C₃ plants (Calvin cycle) is:', ['PEP', 'RuBP', 'OAA', '3-PGA'], 1, '5-carbon RuBP fixes CO₂ catalyzed by RuBisCO to yield 3-PGA.'],
      ['Kranz anatomy is a characteristic feature of:', ['C₃ plants', 'C₄ plants', 'Bryophytes', 'CAM plants'], 1, 'Wreath-like bundle sheath arrangement minimizes photorespiration in C₄ plants (maize, sugarcane).'],
      ['The light reaction of photosynthesis takes place in the:', ['Stroma', 'Thylakoid membrane (Grana)', 'Cytoplasm', 'Mitochondria'], 1, 'Photosystems I & II inside thylakoid membranes synthesize ATP and NADPH.'],
      ['Which pigment is the chief (primary) pigment associated with photosynthesis?', ['Chlorophyll a', 'Chlorophyll b', 'Carotene', 'Xanthophyll'], 0, 'Chlorophyll a forms the reaction centre; others act as accessory pigments.'],
      ['The enzyme responsible for carbon fixation in the Calvin cycle is:', ['Hexokinase', 'RuBisCO', 'PEPcase', 'ATP synthase'], 1, 'RuBisCO catalyzes the carboxylation of RuBP in stroma.'],
    ],
  ],
  [
    'Respiration in Plants',
    [
      ['Glycolysis (EMP pathway) takes place in the:', ['Mitochondrial matrix', 'Cytoplasm', 'Chloroplast', 'Nucleus'], 1, 'Glycolysis breaks glucose down inside the cytoplasm across all living organisms.'],
      ['The end product of glycolysis from one molecule of glucose is:', ['1 Pyruvate', '2 Pyruvates', '2 Acetyl-CoA', '2 Lactic acids'], 1, 'One 6C glucose yields two 3C pyruvic acid molecules.'],
      ['The Respiratory Quotient (RQ) of carbohydrates is:', ['0.7', '0.9', '1.0', 'More than 1'], 2, 'Equal CO₂ evolved and O₂ consumed during carbohydrate oxidation gives RQ = 1.0.'],
      ['The Krebs cycle (TCA cycle) occurs in the:', ['Cytoplasm', 'Mitochondrial matrix', 'Inner mitochondrial membrane', 'Peroxisome'], 1, 'Krebs cycle enzymes reside in the mitochondrial matrix.'],
      ['The final electron acceptor in the mitochondrial electron transport system (ETS) is:', ['CO₂', 'H₂O', 'O₂', 'NAD⁺'], 2, 'Molecular oxygen drives ETS by accepting electrons + protons to form H₂O.'],
    ],
  ],
  [
    'Plant Growth and Development',
    [
      ['Which plant hormone is responsible for apical dominance?', ['Auxin', 'Gibberellin', 'Cytokinin', 'Ethylene'], 0, 'Auxin produced by the growing apical bud inhibits lateral axillary buds.'],
      ['The gaseous plant growth regulator that promotes fruit ripening is:', ['Auxin', 'Abscisic acid', 'Ethylene', 'Gibberellin'], 2, 'Ethylene (C₂H₄) accelerates respiratory climacteric during fruit ripening.'],
      ["Which hormone is known as the 'stress hormone' in plants?", ['Cytokinin', 'Abscisic acid (ABA)', 'Auxin', 'Ethylene'], 1, 'ABA closes stomata under drought stress to conserve water.'],
      ['Bolting (internode elongation just prior to flowering) is promoted by:', ['Gibberellins', 'Auxins', 'ABA', 'Cytokinins'], 0, 'Gibberellins trigger rapid internode elongation in rosette plants like beet and cabbage.'],
      ['Which hormone helps delay leaf senescence (Richmond-Lang effect)?', ['Ethylene', 'Cytokinin', 'ABA', 'Auxin'], 1, 'Cytokinins mobilize nutrients and keep leaves greener longer.'],
    ],
  ],
  [
    'Breathing and Exchange of Gases',
    [
      ['The volume of air inspired or expired during normal respiration is called:', ['Tidal volume (TV)', 'Residual volume (RV)', 'Vital capacity (VC)', 'Inspiratory reserve volume'], 0, 'Normal Tidal Volume is approximately 500 mL per breath.'],
      ['The maximum percentage of oxygen in blood is transported as:', ['Dissolved in plasma', 'Oxyhaemoglobin', 'Bicarbonate ions', 'Carbaminohaemoglobin'], 1, 'About 97% of O₂ travels bound to RBC haemoglobin as oxyhaemoglobin.'],
      ['The respiratory rhythm centre is located in which part of the brain?', ['Cerebrum', 'Cerebellum', 'Medulla oblongata', 'Hypothalamus'], 2, 'Medulla region houses the primary respiratory rhythm centre.'],
      ['Exchange of gases in the alveoli occurs by:', ['Active transport', 'Simple diffusion', 'Osmosis', 'Facilitated diffusion'], 1, 'O₂ and CO₂ diffuse passively down their partial-pressure gradients across the respiratory membrane.'],
      ['Emphysema is a chronic disorder in which:', ['Alveolar walls are damaged', 'Bronchi are inflamed', 'Diaphragm ruptures', 'Lungs fill with blood'], 0, 'Smoking damages alveolar walls, drastically decreasing respiratory surface area.'],
    ],
  ],
  [
    'Body Fluids and Circulation',
    [
      ['Which structure is known as the natural pacemaker of the human heart?', ['AV node', 'SA node', 'Purkinje fibres', 'Bundle of His'], 1, 'Sino-atrial (SA) node in the right atrium initiates rhythmic cardiac excitation (~70–75 beats/min).'],
      ["Persons with which blood group are called 'universal donors'?", ['A', 'B', 'AB', 'O'], 3, 'Group O RBCs carry neither A nor B surface antigens.'],
      ['In a standard ECG, the QRS complex represents:', ['Atrial depolarisation', 'Ventricular depolarisation', 'Ventricular repolarisation', 'Atrial repolarisation'], 1, 'QRS wave signals rapid spread of depolarisation across both ventricles, initiating systole.'],
      ['Which blood cells play a major role in blood clotting?', ['RBCs', 'WBCs', 'Platelets (Thrombocytes)', 'Eosinophils'], 2, 'Platelets release coagulation factors essential for fibrin clot formation.'],
      ['The normal cardiac output of a healthy adult is approximately:', ['1 litre/min', '3 litres/min', '5 litres/min', '10 litres/min'], 2, 'Stroke volume (~70 mL) × Heart rate (~72/min) ≈ 5,000 mL (5 litres/min).'],
    ],
  ],
  [
    'Excretory Products and their Elimination',
    [
      ['The structural and functional unit of the human kidney is the:', ['Neuron', 'Nephron', 'Alveolus', 'Hepatocyte'], 1, 'Each human kidney contains ~1 million filtering nephrons.'],
      ['The primary nitrogenous waste excreted by humans is:', ['Ammonia', 'Urea', 'Uric acid', 'Creatinine'], 1, 'Humans are ureotelic, converting toxic ammonia into urea via the hepatic ornithine cycle.'],
      ['The average Glomerular Filtration Rate (GFR) in a healthy individual is:', ['50 mL/min', '125 mL/min', '250 mL/min', '500 mL/min'], 1, 'Kidneys filter ~125 mL per minute (~180 litres per day).'],
      ['Which hormone facilitates water reabsorption from the latter parts of the renal tubule?', ['Insulin', 'ADH (Vasopressin)', 'Thyroxin', 'Glucagon'], 1, 'ADH increases water permeability in collecting ducts to prevent diuresis.'],
      ['The counter-current mechanism operates in the:', ["Bowman's capsule", 'Loop of Henle & vasa recta', 'Urinary bladder', 'Urethra'], 1, 'Opposing flow in Henle’s loop and vasa recta maintains high medullary osmolarity for concentrated urine.'],
    ],
  ],
  [
    'Locomotion and Movement',
    [
      ['The functional unit of contraction in a skeletal muscle is the:', ['Sarcomere', 'Myosin', 'Fascicle', 'Tendon'], 0, 'Region between two successive Z-lines forms one contractile sarcomere.'],
      ['The total number of bones in an adult human axial skeleton is:', ['80', '126', '206', '64'], 0, '206 total bones split into 80 axial (skull, vertebral column, ribs, sternum) + 126 appendicular.'],
      ['Which ion is essential for triggering muscle contraction?', ['Na⁺', 'K⁺', 'Ca²⁺', 'Mg²⁺'], 2, 'Ca²⁺ binds to troponin, exposing myosin-binding sites on actin filaments.'],
      ['The joint between the humerus and the pectoral girdle is a:', ['Hinge joint', 'Ball and socket joint', 'Pivot joint', 'Gliding joint'], 1, 'Glenohumeral (shoulder) joint allows wide multi-axial movement.'],
      ['The sliding filament theory explains the mechanism of:', ['Nerve conduction', 'Muscle contraction', 'Bone growth', 'Blood clotting'], 1, 'Thin actin filaments slide inward over thick myosin filaments during contraction.'],
    ],
  ],
  [
    'Neural Control and Coordination',
    [
      ['The gap between two adjacent myelin sheaths on an axon is called:', ['Synapse', 'Node of Ranvier', 'Dendrite', "Nissl's granule"], 1, 'Action potentials jump between exposed Nodes of Ranvier (saltatory conduction).'],
      ['Which part of the brain controls body temperature, hunger, and thirst?', ['Cerebrum', 'Cerebellum', 'Hypothalamus', 'Pons'], 2, 'Hypothalamus integrates thermoregulation, appetite, and osmotic thirst drives.'],
      ['The resting membrane potential of a neuron is primarily maintained by:', ['Ca²⁺ pump', 'Na⁺–K⁺ pump', 'Cl⁻ channel', 'Diffusion of glucose'], 1, 'ATP-driven Na⁺/K⁺ pump exports 3 Na⁺ per 2 K⁺ imported.'],
      ['The corpus callosum connects the two:', ['Cerebellar hemispheres', 'Cerebral hemispheres', 'Optic lobes', 'Kidneys'], 1, 'Corpus callosum is the thick myelinated nerve tract linking left and right cerebral hemispheres.'],
      ['Which neurotransmitter is released at a neuromuscular junction?', ['Adrenaline', 'Acetylcholine', 'Dopamine', 'Serotonin'], 1, 'Motor neurons release acetylcholine (ACh) into the synaptic cleft at the motor end plate.'],
    ],
  ],
  [
    'Chemical Coordination and Integration',
    [
      ["Which gland is known as the 'master gland' of the human endocrine system?", ['Thyroid', 'Pituitary', 'Adrenal', 'Pancreas'], 1, 'Pituitary controls peripheral endocrine glands through tropic hormones.'],
      ['The hormone melatonin, which regulates the 24-hour diurnal rhythm, is secreted by the:', ['Pineal gland', 'Thymus', 'Parathyroid', 'Adrenal cortex'], 0, 'Pineal gland regulates sleep–wake diurnal rhythm via melatonin.'],
      ["Which hormone is known as the 'fight or flight' (emergency) hormone?", ['Insulin', 'Adrenaline (Epinephrine)', 'Thyroxin', 'Oxytocin'], 1, 'Adrenal medulla secretes adrenaline/noradrenaline during emergency stress responses.'],
      ['Glucagon is secreted by which cells of the Islets of Langerhans?', ['α-cells', 'β-cells', 'δ-cells', 'F-cells'], 0, 'α-cells secrete hyperglycemic glucagon; β-cells secrete hypoglycemic insulin.'],
      ['Deficiency of iodine in the diet leads to:', ['Diabetes', 'Goitre', 'Dwarfism', 'Acromegaly'], 1, 'Lack of iodine lowers thyroxin synthesis, enlarging the thyroid gland (simple goitre).'],
    ],
  ],
]);

// Supporting Class 11 English Core MCQ set
const C11_ENGLISH = buildSubjectQuestions('c11_e', ['Class 11 PCM', 'Class 11 PCB'], 'English', [
  [
    'Reading, Grammar & Writing',
    [
      ['When an author uses "albeit" to introduce a concession before restating a thesis, they are:', ['Contradicting themselves randomly', 'Qualifying the argument to add analytical precision', 'Changing topics completely', 'Using hyperbole'], 1, '"Albeit" frames a balanced qualification that strengthens formal writing.'],
      ['In formal Note Making under Class 11 English Core, abbreviations should:', ['Be avoided completely', 'Include standard recognizable forms and be listed in a key box', 'Replace every verb', 'Be written in reverse'], 1, 'CBSE Note Making awards marks for consistent recognizable abbreviations paired with a legend/key.'],
    ],
  ],
]);

export const CLASS11_QUESTIONS = [
  ...C11_PHYSICS,
  ...C11_CHEMISTRY,
  ...C11_MATHS,
  ...C11_BIOLOGY,
  ...C11_ENGLISH,
];
