import { buildSubjectQuestions } from './questionBuilder.js';

const C12_PC_TRACKS = ['Class 12 PCM', 'Class 12 PCB', 'JEE', 'NEET'];
const C12_PCM_TRACKS = ['Class 12 PCM', 'JEE'];
const C12_PCB_TRACKS = ['Class 12 PCB', 'NEET'];

// 1. Class 12 Physics (14 Chapters × 5 MCQs = 70 MCQs)
const C12_PHYSICS = buildSubjectQuestions('c12_p', C12_PC_TRACKS, 'Physics', [
  [
    'Electric Charges and Fields',
    [
      ['The SI unit of electric flux is:', ['N·m²/C', 'N/C', 'C/m²', 'V/m'], 0, 'Electric flux Φ = E · A has units (N/C) · m² = N·m²/C.'],
      ['Two point charges are separated by distance r. If the distance is doubled, the electrostatic force becomes:', ['Double', 'Half', 'One-fourth', 'Four times'], 2, "By Coulomb's Law F ∝ 1/r², doubling r reduces F to (1/2)² = 1/4."],
      ['The electric field inside a hollow uniformly charged spherical shell is:', ['Constant non-zero', 'Zero', 'Infinite', 'Proportional to r'], 1, "By Gauss's Law, zero enclosed charge inside the hollow shell implies E = 0 everywhere inside."],
      ['The SI unit of electric dipole moment is:', ['C/m', 'C·m', 'N·m', 'J/C'], 1, 'Electric dipole moment p = q · 2a has SI unit Coulomb-metre (C·m).'],
      ["Gauss's law relates electric flux through a closed surface to:", ['Total enclosed charge', 'Surface area', 'Distance from origin', 'Electric potential'], 0, 'Φ_E = q_enclosed / ε₀ depends solely on net charge enclosed inside the Gaussian surface.'],
    ],
  ],
  [
    'Electrostatic Potential & Capacitance',
    [
      ['The work done in moving a unit positive charge on an equipotential surface is:', ['Positive', 'Negative', 'Zero', 'Infinite'], 2, 'Since ΔV = 0 between any two points on an equipotential surface, W = qΔV = 0.'],
      ['The capacitance of a parallel plate capacitor increases when a dielectric slab is inserted between the plates by a factor of:', ['K', '1/K', 'K²', '√K'], 0, 'Dielectric fills the gap giving C = K·C₀ (K is dielectric constant).'],
      ['Three capacitors of capacitance 3 µF each are connected in series. The equivalent capacitance is:', ['9 µF', '3 µF', '1 µF', '0.33 µF'], 2, '1/C_eq = 1/3 + 1/3 + 1/3 = 1 ⇒ C_eq = 1 µF.'],
      ['The SI unit of electrostatic potential is:', ['Coulomb', 'Volt', 'Farad', 'Joule'], 1, '1 Volt = 1 Joule per Coulomb (J/C).'],
      ['The energy stored in a capacitor of capacitance C charged to potential V is:', ['CV', '½CV²', 'CV²', '½C²V'], 1, 'Stored electrostatic energy U = ½CV².'],
    ],
  ],
  [
    'Current Electricity',
    [
      ["Kirchhoff's First Law (Junction Rule) is based on the conservation of:", ['Energy', 'Charge', 'Momentum', 'Mass'], 1, 'Sum of currents entering a junction equals current leaving, conserving electric charge.'],
      ["Kirchhoff's Second Law (Loop Rule) is based on the conservation of:", ['Charge', 'Energy', 'Mass', 'Current'], 1, 'Potential drops around a closed loop sum to zero, reflecting energy conservation.'],
      ['The SI unit of electrical conductivity is:', ['Ω·m', 'Ω⁻¹·m⁻¹ (S/m)', 'Ω', 'V/m'], 1, 'Conductivity σ = 1/ρ is measured in Siemens per metre (Ω⁻¹·m⁻¹).'],
      ['With an increase in temperature, the resistivity of a semiconductor:', ['Increases', 'Decreases', 'Remains constant', 'Becomes infinite'], 1, 'Rising temperature frees more electron-hole carriers, lowering semiconductor resistivity.'],
      ['A Wheatstone bridge is said to be balanced when the current through the galvanometer is:', ['Maximum', 'Zero', 'Equal to battery current', 'Half of maximum'], 1, 'Equal bridge potentials across the galvanometer mean zero null deflection current.'],
    ],
  ],
  [
    'Moving Charges and Magnetism',
    [
      ['The SI unit of magnetic field (B) is:', ['Weber', 'Tesla', 'Henry', 'Ampere'], 1, 'Magnetic flux density B is measured in Tesla (Wb/m²).'],
      ['The Lorentz force on a charge q moving with velocity v perpendicular to magnetic field B is:', ['Zero', 'qvB', 'qB/v', 'qv/B'], 1, 'F = qvB sin 90° = qvB.'],
      ['A moving charge produces:', ['Only electric field', 'Only magnetic field', 'Both electric and magnetic fields', 'Neither'], 2, 'Static charges make only electric fields; moving charges create both electric and magnetic fields.'],
      ['To convert a galvanometer into an ammeter, we connect a:', ['Low resistance in parallel (shunt)', 'High resistance in series', 'Low resistance in series', 'High resistance in parallel'], 0, 'A small parallel shunt diverts excess current cleanly without dropping circuit voltage.'],
      ['Two parallel wires carrying currents in the same direction:', ['Repel each other', 'Attract each other', 'Exert no force', 'Rotate'], 1, 'Parallel like currents pull toward each other due to Ampere magnetic forces.'],
    ],
  ],
  [
    'Magnetism and Matter',
    [
      ['The magnetic susceptibility (χ) of a diamagnetic material is:', ['Small and negative', 'Small and positive', 'Large and positive', 'Zero'], 0, 'Diamagnets weakly repel magnetic field lines, yielding small negative χ.'],
      ['Which of the following is a ferromagnetic substance?', ['Aluminium', 'Copper', 'Iron', 'Bismuth'], 2, 'Iron, Cobalt, and Nickel show strong permanent domain ferromagnetism.'],
      ['The net magnetic flux through any closed surface is always:', ['Positive', 'Negative', 'Zero', 'Infinite'], 2, "Gauss's law for magnetism (∮ B·dA = 0) reflects that isolated magnetic monopoles do not exist."],
      ['The SI unit of magnetic dipole moment is:', ['A·m²', 'A/m', 'T·m', 'Wb'], 0, 'm = N · I · A has units Ampere × m² (A·m²).'],
      ['A soft iron core is used in electromagnets because it has:', ['High permeability & low retentivity', 'Low permeability', 'High coercivity', 'Zero susceptibility'], 0, 'Soft iron magnetizes strongly and demagnetizes swiftly once current switches off.'],
    ],
  ],
  [
    'Electromagnetic Induction',
    [
      ["Lenz's law is a direct consequence of the law of conservation of:", ['Charge', 'Energy', 'Momentum', 'Mass'], 1, 'Induced currents oppose change in flux so mechanical/electrical work must be supplied.'],
      ['The SI unit of self-inductance and mutual inductance is:', ['Weber', 'Tesla', 'Henry', 'Farad'], 2, 'Inductance L and M are measured in Henry (H).'],
      ['The SI unit of magnetic flux is:', ['Tesla', 'Weber', 'Henry', 'Gauss'], 1, 'Φ_B = B · A is measured in Weber (Wb).'],
      ['The induced emf in a coil is directly proportional to the rate of change of:', ['Electric flux', 'Magnetic flux', 'Resistance', 'Charge'], 1, "By Faraday's Law, e = −dΦ_B/dt."],
      ['The energy stored in an inductor of inductance L carrying current I is:', ['LI', '½LI²', 'LI²', '½L²I'], 1, 'Magnetic field energy stored inside an inductor is U = ½LI².'],
    ],
  ],
  [
    'Alternating Current',
    [
      ['In a pure inductive AC circuit, the current lags behind the voltage by a phase angle of:', ['0°', '45°', '90° (π/2)', '180°'], 2, 'Voltage leads current by π/2 rad in a purely inductive circuit.'],
      ['In a series LCR circuit at resonance, the impedance (Z) is equal to:', ['X_L', 'X_C', 'R', 'Zero'], 2, 'At resonance X_L = X_C, so Z = √(R² + (X_L − X_C)²) = R (minimum).'],
      ['The power factor (cos ϕ) of a pure capacitive or pure inductive circuit is:', ['1', '0.5', '0', '∞'], 2, 'Phase difference ϕ = 90° gives cos 90° = 0 (wattless current).'],
      ['A transformer works on the principle of:', ['Self-induction', 'Mutual induction', 'Photoelectric effect', 'Electrostatic shielding'], 1, 'Alternating primary current induces EMF in the magnetically linked secondary coil.'],
      ['The relationship between peak current (I₀) and rms current (I_rms) is:', ['I_rms = I₀/√2', 'I_rms = √2 I₀', 'I_rms = I₀/2', 'I_rms = 2I₀'], 0, 'RMS current equals I₀ / √2 ≈ 0.707 I₀.'],
    ],
  ],
  [
    'Electromagnetic Waves',
    [
      ['Electromagnetic waves are:', ['Longitudinal', 'Transverse', 'Mechanical', 'Stationary'], 1, 'Orthogonal E and B fields oscillate perpendicular to wave propagation.'],
      ['Which electromagnetic wave has the highest frequency (shortest wavelength)?', ['Radio waves', 'X-rays', 'Gamma rays', 'Microwaves'], 2, 'Gamma rays sit at the highest energy/frequency extreme of the EM spectrum.'],
      ['The speed of electromagnetic waves in vacuum is given by:', ['√(μ₀ε₀)', '1/√(μ₀ε₀)', 'μ₀ε₀', 'μ₀/ε₀'], 1, 'c = 1/√(μ₀ε₀) ≈ 3 × 10⁸ m/s.'],
      ['Which radiation is used in radar systems for aircraft navigation?', ['Infrared', 'Microwaves', 'UV rays', 'Gamma rays'], 1, 'Short-wavelength microwaves permit tight directional beams for aviation radar.'],
      ['Displacement current arises due to a time-varying:', ['Electric flux', 'Magnetic flux', 'Resistance', 'Capacitance'], 0, "Maxwell's displacement current I_d = ε₀(dΦ_E/dt)."],
    ],
  ],
  [
    'Ray Optics & Optical Instruments',
    [
      ['Total internal reflection occurs when light travels from:', ['Rarer to denser medium', 'Denser to rarer medium (i > i_c)', 'Air to glass', 'Vacuum to water'], 1, 'Requires optically denser-to-rarer incidence at angle exceeding critical angle i_c.'],
      ['The SI unit of power of a lens is:', ['Metre', 'Dioptre', 'Watt', 'Lumen'], 1, 'Power P = 1/f(m) is expressed in Dioptres (D).'],
      ['Optical fibres work on the principle of:', ['Dispersion', 'Total internal reflection', 'Diffraction', 'Polarisation'], 1, 'Core-cladding refraction traps pulses via repeated total internal reflections.'],
      ['If two thin lenses of focal lengths f₁ and f₂ are in contact, the combined power is:', ['P₁ + P₂', 'P₁ − P₂', 'P₁P₂', 'P₁/P₂'], 0, 'Combined power of thin coaxial lenses in contact adds algebraically: P = P₁ + P₂.'],
      ['The image formed by a simple microscope (magnifying glass) is:', ['Real and inverted', 'Virtual and erect', 'Real and erect', 'Virtual and inverted'], 1, 'Placing the object inside the convex focal length creates an enlarged virtual erect image.'],
    ],
  ],
  [
    'Wave Optics',
    [
      ['Which phenomenon confirms the transverse nature of light waves?', ['Interference', 'Diffraction', 'Polarisation', 'Refraction'], 2, 'Only transverse waves can be polarized into a single oscillation plane.'],
      ["In Young's double-slit experiment, the fringe width (β) is given by:", ['λD/d', 'λd/D', 'D/λd', 'd/λD'], 0, 'Fringe width β = λD/d increases with wavelength and screen distance.'],
      ['Two sources are said to be coherent if they emit waves of the same frequency and:', ['Constant phase difference', 'Random phase', 'Different speeds', 'Different wavelengths'], 0, 'Sustained interference requires identical frequency and constant/zero phase difference.'],
      ['The bending of light around the sharp corners of an obstacle is called:', ['Interference', 'Diffraction', 'Polarisation', 'Reflection'], 1, 'Diffraction spreads waves into geometrical shadow edges of apertures/obstacles.'],
      ['The shape of the wavefront originating from a point source at a finite distance is:', ['Cylindrical', 'Plane', 'Spherical', 'Linear'], 2, 'Uniform radial light propagation from a point forms concentric spherical wavefronts.'],
    ],
  ],
  [
    'Dual Nature of Radiation & Matter',
    [
      ['The photoelectric effect demonstrates the:', ['Wave nature of light', 'Particle nature of light', 'Dual nature of sound', 'Magnetic nature of light'], 1, "Einstein's photon packets (E = hν) explain instantaneous threshold ejection."],
      ['The energy of a photon of frequency ν is:', ['h/ν', 'hν', 'hν²', 'hcν'], 1, "Planck's relation: E = hν."],
      ['The minimum energy required to eject an electron from a metal surface is called its:', ['Threshold frequency', 'Work function', 'Stopping potential', 'Kinetic energy'], 1, 'Work function ϕ₀ = hν₀ is characteristic of each photosensitive metal.'],
      ['According to de Broglie, the wavelength associated with a moving particle of momentum p is:', ['λ = hp', 'λ = h/p', 'λ = p/h', 'λ = h/p²'], 1, 'de Broglie wavelength λ = h/p.'],
      ['In the photoelectric effect, the stopping potential depends on the:', ['Intensity of light', 'Frequency of incident light', 'Area of metal', 'Time of exposure'], 1, 'eV₀ = hν − ϕ₀ depends linearly on incident frequency above ν₀, not intensity.'],
    ],
  ],
  [
    'Atoms',
    [
      ["The radius of the nth stationary orbit in Bohr's model of the hydrogen atom is proportional to:", ['n', 'n²', '1/n', '1/n²'], 1, 'r_n = 0.529 × n² Å for hydrogen (Z = 1).'],
      ['The ground state energy of the hydrogen atom is:', ['−13.6 eV', '+13.6 eV', '−3.4 eV', '−1.51 eV'], 0, 'For n = 1 in H-atom, E₁ = −13.6 eV.'],
      ['Which spectral series of hydrogen lies in the visible region?', ['Lyman', 'Balmer', 'Paschen', 'Brackett'], 1, 'Transitions ending at n = 2 (Balmer series) emit visible wavelengths.'],
      ["Rutherford's α-particle scattering experiment led to the discovery of the:", ['Electron', 'Neutron', 'Atomic nucleus', 'Proton'], 2, 'Large-angle α-rebound proved tiny dense positively charged nuclei exist.'],
      ["In Bohr's model, the angular momentum of an electron in the nth orbit is:", ['nh/2π', 'h/2πn', 'n²h/2π', '2π/nh'], 0, 'Bohr quantization postulate: L = mvr = nh/(2π).'],
    ],
  ],
  [
    'Nuclei',
    [
      ['The nuclear force between two nucleons is:', ['Short-range & charge independent', 'Long-range', 'Only between protons', 'Weakest force'], 0, 'Strong nuclear forces saturate within ~2 fm regardless of p–p, n–n, or p–n charge.'],
      ['Nuclides having the same number of neutrons but different atomic numbers are called:', ['Isotopes', 'Isobars', 'Isotones', 'Isomers'], 2, 'Equal neutron count (A − Z) defines Isotones (e.g., ³H and ⁴He).'],
      ['1 atomic mass unit (1 u) is equivalent to an energy of approximately:', ['931.5 MeV', '9.31 MeV', '13.6 eV', '100 MeV'], 0, 'Using ΔE = Δm·c², 1 amu = 931.5 MeV.'],
      ['The energy source of the Sun and stars is:', ['Nuclear fission', 'Nuclear fusion', 'Chemical combustion', 'Radioactivity'], 1, 'Extreme core temperatures fuse hydrogen nuclei into helium, releasing massive energy.'],
      ['The density of a nucleus is:', ['Proportional to A', 'Independent of mass number A', 'Proportional to A³', 'Proportional to 1/A'], 1, 'Since R ∝ A^(1/3), V ∝ A ⇒ nuclear mass/volume density remains nearly constant (~2.3 × 10¹⁷ kg/m³).'],
    ],
  ],
  [
    'Semiconductor Electronics',
    [
      ['An n-type semiconductor is formed by doping pure silicon with:', ['Trivalent impurity', 'Pentavalent impurity', 'Noble gas', 'Iron'], 1, 'Group 15 pentavalent donors (P, As, Sb) contribute extra free electrons.'],
      ['In a p-type semiconductor, the majority charge carriers are:', ['Electrons', 'Holes', 'Protons', 'Neutrons'], 1, 'Trivalent acceptors create abundant electron vacancies (holes).'],
      ['A p-n junction diode conducts heavily when it is:', ['Reverse biased', 'Forward biased', 'Unbiased', 'Heated to melting'], 1, 'Forward bias shrinks the depletion barrier allowing low-resistance current.'],
      ['A device used to convert AC into DC is called a:', ['Amplifier', 'Rectifier', 'Oscillator', 'Transformer'], 1, 'Half-wave and full-wave diode rectifiers convert alternating current to unidirectional DC.'],
      ['The energy band gap in a pure silicon semiconductor at room temperature is about:', ['0.1 eV', '1.1 eV', '5.0 eV', '10 eV'], 1, 'Silicon has a ~1.1 eV band gap (Germanium ~0.7 eV).'],
    ],
  ],
]);

// 2. Class 12 Chemistry (10 Chapters × 5 MCQs = 50 MCQs)
const C12_CHEMISTRY = buildSubjectQuestions('c12_c', C12_PC_TRACKS, 'Chemistry', [
  [
    'Solutions',
    [
      ['The SI unit of molarity is:', ['mol/kg', 'mol/L', 'g/L', 'Dimensionless'], 1, 'Molarity (M) = moles of solute / volume of solution in litres (mol/L).'],
      ['Which of the following is NOT a colligative property?', ['Osmotic pressure', 'Elevation in boiling point', 'Surface tension', 'Depression in freezing point'], 2, 'Colligative properties depend purely on solute particle number; surface tension does not.'],
      ["Raoult's law states that the relative lowering of vapour pressure equals the:", ['Molarity', 'Mole fraction of solute', 'Molality', 'Density'], 1, '(p° − p)/p° = χ₂ for dilute non-volatile solutions.'],
      ["For a completely dissociated NaCl solution in water, the ideal van 't Hoff factor (i) is:", ['1', '2', '3', '0.5'], 1, '1 NaCl yields 1 Na⁺ + 1 Cl⁻ = 2 particles ⇒ i = 2.'],
      ['Solutions having the same osmotic pressure at a given temperature are called:', ['Ideal solutions', 'Isotonic solutions', 'Azeotropes', 'Saturated'], 1, 'Equal osmotic pressure causes zero net osmosis across a semipermeable membrane (isotonic).'],
    ],
  ],
  [
    'Electrochemistry',
    [
      ['In a galvanic cell, oxidation always occurs at the:', ['Cathode', 'Anode', 'Salt bridge', 'Electrolyte'], 1, 'AN OX: Anode is always the site of oxidation.'],
      ['The SI unit of molar conductivity (Λ_m) is:', ['S·m²/mol', 'S/m', 'Ω·m', 'C/mol'], 0, 'Λ_m = κ / c gives (S/m) / (mol/m³) = S·m²/mol.'],
      ['1 Faraday (1 F) of charge is approximately equal to:', ['9650 C', '96500 C', '6.022 × 10²³ C', '1.6 × 10⁻¹⁹ C'], 1, 'Charge on 1 mole of electrons ≈ 96,487 C ≈ 96,500 C.'],
      ['The relation between standard cell potential (E°_cell) and standard Gibbs energy (ΔG°) is:', ['ΔG° = nFE°', 'ΔG° = −nFE°', 'ΔG° = −RT/nF', 'ΔG° = E°/nF'], 1, 'Electrical work done equals ΔG° = −nFE°_cell.'],
      ['Which cell is commonly used in hearing aids and watches?', ['Lead storage battery', 'Mercury cell', 'Fuel cell', 'Daniell cell'], 1, 'Mercury button cells supply steady ~1.35 V across their lifetime.'],
    ],
  ],
  [
    'Chemical Kinetics',
    [
      ['The unit of the rate constant (k) for a first-order reaction is:', ['mol·L⁻¹·s⁻¹', 's⁻¹', 'L·mol⁻¹·s⁻¹', 'Dimensionless'], 1, 'k = Rate / [A]¹ has unit s⁻¹.'],
      ['For a first-order reaction, the half-life (t_{1/2}) is:', ['0.693/k', 'k/0.693', '1/k[A]₀', '[A]₀/2k'], 0, 'First-order half-life t_{1/2} = ln(2)/k ≈ 0.693/k (independent of initial concentration).'],
      ['A catalyst increases the rate of a reaction by:', ['Increasing activation energy', 'Lowering activation energy', 'Increasing ΔH', 'Shifting equilibrium'], 1, 'Catalysts open an alternate reaction pathway with lower activation energy E_a.'],
      ['The molecularity of an elementary reaction can never be:', ['1', '2', '3', 'Zero or fractional'], 3, 'Reacting species colliding simultaneously in an elementary step must be positive integers (1, 2, or 3).'],
      ['The Arrhenius equation relates rate constant (k) to:', ['Pressure', 'Volume', 'Temperature', 'Concentration'], 2, 'k = A·e^(−E_a/RT) describes exponential temperature dependence of reaction rates.'],
    ],
  ],
  [
    'd- and f-Block Elements',
    [
      ['Which transition metal exhibits the highest oxidation state (+8)?', ['Iron', 'Manganese', 'Osmium', 'Copper'], 2, 'Osmium (and Ruthenium) attain +8 oxidation state (e.g., OsO₄).'],
      ['Which of the following ions is colourless in aqueous solution?', ['Cu²⁺', 'Ti³⁺', 'Zn²⁺', 'Fe²⁺'], 2, 'Zn²⁺ has a completely filled 3d¹⁰ configuration (0 unpaired d-electrons), so no d–d transition.'],
      ['The steady decrease in atomic and ionic radii of lanthanoids with increasing atomic number is:', ['Shielding effect', 'Lanthanoid contraction', 'Inert pair effect', 'Inductive effect'], 1, 'Poor shielding by 4f electrons contracts size steadily across the lanthanoid series.'],
      ['The spin-only magnetic moment formula is:', ['√(n(n+2)) BM', '√(n(n+1)) BM', 'n(n+2) BM', '2n BM'], 0, 'μ = √(n(n+2)) Bohr Magnetons, where n = number of unpaired electrons.'],
      ['The most common and stable oxidation state of lanthanoids is:', ['+1', '+2', '+3', '+4'], 2, '+3 is universally the principal oxidation state across lanthanoids.'],
    ],
  ],
  [
    'Coordination Compounds',
    [
      ['The coordination number of Fe in K₄[Fe(CN)₆] is:', ['2', '4', '6', '8'], 2, 'Six monodentate CN⁻ ligands coordinate directly to central Fe²⁺.'],
      ['Which of the following is a bidentate ligand?', ['NH₃', 'H₂O', 'Ethylenediamine (en)', 'Cl⁻'], 2, 'Ethylenediamine (H₂N–CH₂–CH₂–NH₂) binds through two donor Nitrogen atoms.'],
      ['The oxidation state of Ni in [Ni(CO)₄] is:', ['0', '+2', '+4', '−2'], 0, 'Carbonyl CO is a neutral ligand, leaving Nickel zero-valent (0).'],
      ["According to Werner's theory, the primary valency of a metal ion is satisfied by:", ['Neutral molecules', 'Negative ions', 'Positive ions', 'Free radicals'], 1, 'Ionisable primary valencies (oxidation state) are satisfied by anions.'],
      ['A complex ion that does NOT dissociate into its constituent ions in water is called a:', ['Double salt', 'Coordination entity', 'Simple salt', 'Buffer'], 1, 'Square-bracket coordination entities retain their identity intact in aqueous solution.'],
    ],
  ],
  [
    'Haloalkanes and Haloarenes',
    [
      ['The S_N2 reaction proceeds via a:', ['Carbocation intermediate', 'Concerted single-step transition state', 'Free radical', 'Carbanion'], 1, 'Backside nucleophilic attack and leaving group departure occur in one concerted inverted step.'],
      ['Which alkyl halide is most reactive towards the S_N1 mechanism?', ['Primary (1°)', 'Secondary (2°)', 'Tertiary (3°)', 'Methyl halide'], 2, '3° alkyl halides form the most stable 3° carbocation intermediate in S_N1.'],
      ['The Wurtz reaction is used to convert alkyl halides into:', ['Alkenes', 'Higher alkanes', 'Alcohols', 'Ethers'], 1, '2 R–X + 2 Na —dry ether→ R–R + 2 NaX doubles carbon chain length cleanly.'],
      ['Which compound is commonly known as chloroform?', ['CCl₄', 'CHCl₃', 'CH₂Cl₂', 'CHI₃'], 1, 'Trichloromethane (CHCl₃) is chloroform.'],
      ['An optical isomer that rotates plane-polarised light to the right (clockwise) is called:', ['Laevorotatory', 'Dextrorotatory', 'Racemic', 'Achiral'], 1, 'Clockwise (+) rotation is dextrorotatory; anti-clockwise (−) is laevorotatory.'],
    ],
  ],
  [
    'Alcohols, Phenols and Ethers',
    [
      ['Lucas reagent is a mixture of concentrated HCl and anhydrous:', ['AlCl₃', 'ZnCl₂', 'FeCl₃', 'CuCl₂'], 1, 'Conc. HCl + anhydrous ZnCl₂ distinguishes 1°, 2°, and 3° alcohols via turbidity speed.'],
      ['Which of the following is the strongest acid?', ['Ethanol', 'Water', 'Phenol', 'Methanol'], 2, 'Phenoxide ion is resonance-stabilized, making Phenol significantly more acidic than alcohols or water.'],
      ['Williamson synthesis is the best laboratory method to prepare:', ['Alcohols', 'Ethers', 'Phenols', 'Ketones'], 1, 'Reaction of sodium alkoxide with primary alkyl halide (R–ONa + R′–X) produces symmetrical or mixed ethers.'],
      ["Kolbe's reaction converts phenol into:", ['Benzaldehyde', 'Salicylic acid', 'Benzoic acid', 'Picric acid'], 1, 'Phenol + NaOH + CO₂ + H⁺ yields 2-hydroxybenzoic acid (salicylic acid).'],
      ['Dehydration of ethanol with conc. H₂SO₄ at 443 K gives:', ['Ethane', 'Ethene', 'Diethyl ether', 'Ethanal'], 1, 'At 443 K elimination dominates yielding Ethene (whereas 413 K yields diethyl ether).'],
    ],
  ],
  [
    'Aldehydes, Ketones & Carboxylic Acids',
    [
      ['Which test distinguishes between aldehydes and ketones by forming a silver mirror?', ['Lucas test', "Tollens' test", 'Iodoform test', 'Carbylamine test'], 1, 'Ammoniacal AgNO₃ (Tollens reagent) oxidizes aldehydes to carboxylate while precipitating metallic Ag.'],
      ['Aldehydes lacking an α-hydrogen atom undergo which reaction with conc. NaOH?', ['Aldol condensation', 'Cannizzaro reaction', "Kolbe's reaction", 'Reimer-Tiemann'], 1, 'Self-oxidation-reduction yields alcohol + carboxylic salt (e.g., HCHO, C₆H₅CHO).'],
      ["Fehling's solution gives a reddish-brown precipitate with:", ['Aliphatic aldehydes', 'Aromatic aldehydes', 'Ketones', 'Alcohols'], 0, 'Aliphatic aldehydes reduce Cu²⁺ to red Cu₂O; aromatic aldehydes and ketones do not respond cleanly.'],
      ['Clemmensen reduction converts a carbonyl group (>C=O) into:', ['−CH₂−', '−CH(OH)−', '−COOH', '−CH=CH−'], 0, 'Zn-Hg / conc. HCl reduces aldehydes/ketones directly to alkane methylene (–CH₂–).'],
      ['Which of the following is the strongest carboxylic acid?', ['CH₃COOH', 'ClCH₂COOH', 'Cl₃CCOOH', 'HCOOH'], 2, 'Three electron-withdrawing –Cl atoms stabilize Cl₃CCOO⁻ anion maximally via −I effect.'],
    ],
  ],
  [
    'Amines',
    [
      ['The Carbylamine test is given ONLY by:', ['Primary (1°) amines', 'Secondary (2°) amines', 'Tertiary (3°) amines', 'Amides'], 0, 'Aliphatic or aromatic 1° amines warm with CHCl₃ + KOH to produce foul-smelling isocyanides.'],
      ["Hinsberg's reagent used to distinguish 1°, 2°, and 3° amines is:", ['Benzenesulphonyl chloride', 'Acetyl chloride', 'Chloroform', 'Nitrous acid'], 0, 'Benzenesulphonyl chloride (C₆H₅SO₂Cl) forms alkali-soluble 1°, alkali-insoluble 2°, and unreactive 3° derivatives.'],
      ['In the gas phase, the basic strength order of alkylamines is:', ['1° > 2° > 3°', '3° > 2° > 1°', '2° > 1° > 3°', 'NH₃ > 1°'], 1, 'Without solvation effects, electron-releasing +I alkyl groups give pure gas-phase order 3° > 2° > 1° > NH₃.'],
      ['Gabriel phthalimide synthesis is used for the preparation of:', ['Pure primary aliphatic amines', 'Aniline', 'Secondary amines', 'Tertiary amines'], 0, 'Yields pure 1° aliphatic amines cleanly without aryl halide SN reaction interference.'],
      ['Diazotisation of aniline with NaNO₂ + HCl at 0–5°C yields:', ['Phenol', 'Benzenediazonium chloride', 'Nitrobenzene', 'Azobenzene'], 1, 'Produces cold aqueous C₆H₅N₂⁺Cl⁻ (benzenediazonium chloride).'],
    ],
  ],
  [
    'Biomolecules',
    [
      ['Glucose is an:', ['Aldohexose', 'Ketohexose', 'Disaccharide', 'Polysaccharide'], 0, 'Glucose contains 6 carbons and an aldehyde group (aldohexose); fructose is a ketohexose.'],
      ['The bond that links two monosaccharide units in a disaccharide is called a:', ['Peptide bond', 'Glycosidic linkage', 'Phosphodiester bond', 'Hydrogen bond'], 1, 'Oxide condensation between hemiacetal –OH groups forms a glycosidic linkage.'],
      ['Deficiency of Vitamin C (ascorbic acid) causes:', ['Rickets', 'Scurvy', 'Beriberi', 'Night blindness'], 1, 'Scurvy (bleeding gums) results from ascorbic acid (Vitamin C) deficiency.'],
      ['Which of the following is a water-soluble vitamin?', ['Vitamin A', 'Vitamin D', 'Vitamin B & C', 'Vitamin K'], 2, 'Vitamins B complex & C dissolve in water; A, D, E, K are fat-soluble.'],
      ['Which nitrogenous base is present in DNA but NOT in RNA?', ['Adenine', 'Guanine', 'Thymine', 'Cytosine'], 2, 'DNA contains A, G, C, Thymine (T); RNA substitutes Uracil (U) for Thymine.'],
    ],
  ],
]);

// 3. Class 12 Mathematics (13 Chapters × 5 MCQs = 65 MCQs) — PCM / JEE ONLY
const C12_MATHS = buildSubjectQuestions('c12_m', C12_PCM_TRACKS, 'Maths', [
  [
    'Relations and Functions',
    [
      ['A relation R on a set A is an equivalence relation if it is:', ['Reflexive & symmetric', 'Symmetric & transitive', 'Reflexive, symmetric & transitive', 'Only transitive'], 2, 'Equivalence requires reflexivity, symmetry, and transitivity simultaneously.'],
      ['A function f : A → B is called bijective if it is:', ['One-one only', 'Onto only', 'Both one-one and onto', 'Constant'], 2, 'Bijective = Injective (one-one) + Surjective (onto).'],
      ['If n(A) = 3, the number of bijective (one-one and onto) functions from A to A is:', ['3', '6', '9', '27'], 1, 'Number of bijections from a 3-element set to itself = 3! = 6.'],
      ['The relation R = {(1, 1), (2, 2), (3, 3)} on A = {1, 2, 3} is:', ['Identity relation', 'Empty relation', 'Universal relation', 'None'], 0, 'Every element pairs exclusively with itself, defining the Identity relation I_A.'],
      ['If f(x) = x² from R → R, then f is:', ['One-one', 'Onto', 'Neither one-one nor onto', 'Bijective'], 2, 'f(−1) = f(1) = 1 (not one-one) and negative codomain values have no real preimage (not onto).'],
    ],
  ],
  [
    'Inverse Trigonometric Functions',
    [
      ['The principal value branch of sin⁻¹ x is:', ['[0, π]', '[−π/2, π/2]', '(−π/2, π/2)', '[−1, 1]'], 1, 'Principal range of arcsin(x) is closed interval [−π/2, π/2].'],
      ['The principal value of cos⁻¹(1/2) is:', ['π/6', 'π/3', 'π/4', '2π/3'], 1, 'cos(π/3) = 1/2 and π/3 ∈ [0, π].'],
      ['The domain of sin⁻¹ x is:', ['[−1, 1]', 'R', '[0, π]', '[−π/2, π/2]'], 0, 'Input x to arcsin(x) must satisfy −1 ≤ x ≤ 1.'],
      ['The value of tan⁻¹(√3) − cot⁻¹(−√3) is:', ['π', '−π/2', '0', 'π/2'], 1, 'tan⁻¹(√3) = π/3; cot⁻¹(−√3) = π − π/6 = 5π/6 ⇒ π/3 − 5π/6 = −π/2.'],
      ['The principal value branch of cos⁻¹ x is:', ['[−π/2, π/2]', '[0, π]', '(0, π)', '[0, π/2]'], 1, 'Principal branch of arccos(x) is [0, π].'],
    ],
  ],
  [
    'Matrices',
    [
      ['A square matrix A is called symmetric if:', ["A' = A", "A' = −A", 'A² = I', 'A = 0'], 0, 'Matrix equals its own transpose (A^T = A).'],
      ['A square matrix A is called skew-symmetric if:', ["A' = A", "A' = −A", '|A| = 0', 'A = I'], 1, 'Transpose equals negative of matrix (A^T = −A).'],
      ['If matrix A has order 2 × 3 and matrix B has order 3 × 4, the order of AB is:', ['3 × 3', '2 × 4', '4 × 2', 'Not defined'], 1, '(2 × 3)(3 × 4) produces a 2 × 4 matrix.'],
      ['The diagonal elements of a skew-symmetric matrix are always:', ['1', '−1', '0', 'Equal to 2'], 2, 'a_{ii} = −a_{ii} ⇒ 2a_{ii} = 0 ⇒ a_{ii} = 0.'],
      ['The number of all possible matrices of order 3 × 3 with each entry 0 or 1 is:', ['27', '18', '81', '512'], 3, '9 independent entries each with 2 choices ⇒ 2⁹ = 512.'],
    ],
  ],
  [
    'Determinants',
    [
      ['If A is a square matrix of order 3 × 3, then |kA| equals:', ['k|A|', 'k²|A|', 'k³|A|', '3k|A|'], 2, 'Multiplying each of 3 rows by k multiplies determinant by k³.'],
      ['A square matrix A is singular if and only if:', ['|A| = 0', '|A| = 1', '|A| ≠ 0', 'A = I'], 0, 'Zero determinant means matrix is singular (non-invertible).'],
      ['If A is an invertible matrix of order 2, then det(A⁻¹) is equal to:', ['det(A)', '1/det(A)', '1', '0'], 1, 'det(A)·det(A⁻¹) = det(I) = 1 ⇒ det(A⁻¹) = 1/det(A).'],
      ['For a square matrix A of order n, |adj A| equals:', ['|A|ⁿ', '|A|ⁿ⁻¹', '|A|ⁿ⁺¹', '|A|'], 1, 'Standard determinant identity: |adj(A)| = |A|^(n−1).'],
      ['The value of a determinant with two identical rows is always:', ['1', '−1', '0', '2'], 2, 'Swapping two identical rows keeps Δ = −Δ ⇒ Δ = 0.'],
    ],
  ],
  [
    'Continuity & Differentiability',
    [
      ['The derivative of eˣ with respect to x is:', ['eˣ', 'xe^(x−1)', 'e⁻ˣ', '1/eˣ'], 0, 'Exponential function eˣ equals its own derivative.'],
      ['The derivative of log x (with respect to x, x > 0) is:', ['x', '1/x', '−1/x', 'eˣ'], 1, 'd/dx(ln x) = 1/x.'],
      ['The derivative of tan x with respect to x is:', ['sec x', 'sec² x', 'cot x', '−cosec² x'], 1, 'd/dx(tan x) = sec² x.'],
      ['The derivative of sin⁻¹ x with respect to x is:', ['1/√(1 − x²)', '−1/√(1 − x²)', '1/(1 + x²)', '√(1 − x²)'], 0, 'd/dx(arcsin x) = 1/√(1 − x²).'],
      ['If y = sin(x²), then dy/dx is:', ['cos(x²)', '2x cos(x²)', '2 cos(x²)', 'x² cos(x²)'], 1, 'Chain rule: cos(x²) · d/dx(x²) = 2x cos(x²).'],
    ],
  ],
  [
    'Applications of Derivatives',
    [
      ['A function f(x) is strictly increasing on an interval (a, b) if:', ["f'(x) > 0", "f'(x) < 0", "f'(x) = 0", "f''(x) < 0"], 0, "Positive first derivative (f'(x) > 0) confirms strictly increasing slope."],
      ["At a point of local maximum c (where f'(c) = 0), the second derivative satisfies:", ["f''(c) > 0", "f''(c) < 0", "f''(c) = 0", 'None'], 1, "Negative concavity f''(c) < 0 at a stationary point indicates a local maximum."],
      ['The rate of change of area of a circle with respect to its radius r at r = 3 cm is:', ['3π cm', '6π cm', '9π cm', '12π cm'], 1, 'dA/dr = d(πr²)/dr = 2πr = 2π(3) = 6π cm.'],
      ['The minimum value of f(x) = x² − 4x + 5 is:', ['0', '1', '2', '5'], 1, 'f(x) = (x − 2)² + 1 ≥ 1, with minimum 1 at x = 2.'],
      ['The function f(x) = eˣ is:', ['Strictly increasing on R', 'Strictly decreasing on R', 'Constant', 'Periodic'], 0, 'Its derivative eˣ > 0 for all real x.'],
    ],
  ],
  [
    'Integrals',
    [
      ['∫ (1/x) dx is equal to:', ['−1/x² + C', 'log |x| + C', 'x²/2 + C', 'eˣ + C'], 1, 'Indefinite integral of 1/x is ln|x| + C.'],
      ['∫ cos x dx is equal to:', ['sin x + C', '−sin x + C', 'tan x + C', 'sec² x + C'], 0, 'Since d/dx(sin x) = cos x, ∫ cos x dx = sin x + C.'],
      ["∫ eˣ [f(x) + f'(x)] dx is equal to:", ['eˣ f(x) + C', "eˣ f'(x) + C", 'f(x) + C', 'eˣ + C'], 0, 'Derivative of eˣ f(x) is eˣ [f(x) + f′(x)].'],
      ['The value of ∫_{−π/2}^{π/2} sin³ x dx is:', ['1', '0', '2', '−1'], 1, 'sin³ x is an odd function (f(−x) = −f(x)) integrated over symmetric [−π/2, π/2] ⇒ 0.'],
      ['∫ sec² x dx is equal to:', ['cot x + C', 'tan x + C', 'sec x + C', 'sin x + C'], 1, 'Antiderivative of sec² x is tan x + C.'],
    ],
  ],
  [
    'Application of Integrals',
    [
      ['The area bounded by the curve y = f(x), the x-axis, and the lines x = a and x = b (for f(x) ≥ 0) is:', ['∫_a^b f(x) dx', "∫_a^b f'(x) dx", 'f(b) − f(a)', 'π ∫_a^b y² dx'], 0, 'Definite integral of y ≥ 0 over [a, b] computes area under the curve.'],
      ['The total area enclosed by the circle x² + y² = a² is:', ['2πa', 'πa²', '4πa²', 'πa'], 1, 'Radius a encloses total area πa².'],
      ['The total area enclosed by the ellipse x²/a² + y²/b² = 1 is:', ['π(a + b)', 'πab', '2πab', 'πa²b²'], 1, '4 × ∫₀ᵃ (b/a)√(a² − x²) dx simplifies cleanly to πab.'],
      ['The area bounded by y = x, the x-axis, and the lines x = 0 and x = 2 is:', ['1 sq unit', '2 sq units', '4 sq units', '8 sq units'], 1, 'Right triangle of base 2 and height 2 (or ∫₀² x dx) = ½(2)(2) = 2 sq units.'],
      ['Area is always taken as a:', ['Negative quantity', 'Non-negative (positive) quantity', 'Complex number', 'Imaginary number'], 1, 'Physical area magnitude uses absolute value |∫ y dx| ≥ 0.'],
    ],
  ],
  [
    'Differential Equations',
    [
      ['The order of the differential equation d²y/dx² + 5(dy/dx)³ + y = 0 is:', ['1', '2', '3', '5'], 1, 'Highest derivative appearing is second order (d²y/dx²).'],
      ['The degree of the differential equation (d²y/dx²)² + (dy/dx)³ = 0 is:', ['1', '2', '3', '5'], 1, 'Exponent of the highest-order derivative (d²y/dx²) is 2.'],
      ['The integrating factor (IF) of the linear differential equation dy/dx + Py = Q is:', ['e^{∫ P dx}', 'e^{∫ Q dx}', '∫ P dx', 'e^{−∫ P dx}'], 0, 'Standard first-order linear ODE uses IF = exp(∫ P dx).'],
      ['The number of arbitrary constants in the general solution of a 3rd-order differential equation is:', ['0', '1', '2', '3'], 3, 'General solution of an nth-order ODE contains exact n arbitrary constants.'],
      ['The number of arbitrary constants in the particular solution of a 3rd-order differential equation is:', ['0', '1', '2', '3'], 0, 'Once initial/boundary conditions fix values, particular solutions contain 0 arbitrary constants.'],
    ],
  ],
  [
    'Vector Algebra',
    [
      ['If two vectors a and b are perpendicular, then a · b equals:', ['0', '1', '|a||b|', '−1'], 0, 'cos 90° = 0 makes scalar dot product vanish.'],
      ['The value of i · i + j · j + k · k is:', ['0', '1', '3', '−1'], 2, 'Unit dot products each equal 1 ⇒ 1 + 1 + 1 = 3.'],
      ['The value of i × j is:', ['k', '−k', '0', '1'], 0, 'Right-handed unit triad gives i × j = k.'],
      ['The magnitude of the vector a = 2i − 3j + 6k is:', ['5', '6', '7', '11'], 2, '√(2² + (−3)² + 6²) = √(4 + 9 + 36) = √49 = 7.'],
      ['If a and b are parallel vectors, then a × b equals:', ['0', '1', 'a·b', '−1'], 0, 'Parallel angles (0° or 180°) give sin θ = 0 ⇒ cross product is the zero vector 0.'],
    ],
  ],
  [
    'Three-Dimensional Geometry',
    [
      ['If l, m, n are the direction cosines of a line, then l² + m² + n² equals:', ['0', '1', '2', '3'], 1, 'Sum of squares of direction cosines is identically 1.'],
      ['The direction cosines of the x-axis are:', ['(1, 0, 0)', '(0, 1, 0)', '(0, 0, 1)', '(1, 1, 1)'], 0, 'Makes 0°, 90°, 90° with X, Y, Z axes ⇒ (cos 0°, cos 90°, cos 90°) = (1, 0, 0).'],
      ['Two lines with direction ratios (a₁, b₁, c₁) and (a₂, b₂, c₂) are perpendicular if:', ['a₁a₂ + b₁b₂ + c₁c₂ = 0', 'a₁/a₂ = b₁/b₂', 'a₁+b₁+c₁ = 0', 'None'], 0, 'Perpendicular direction vectors require zero dot product a₁a₂ + b₁b₂ + c₁c₂ = 0.'],
      ['The angle θ between two vectors with direction ratios gives cos θ equal to:', ['(b₁·b₂)/(|b₁||b₂|)', '|b₁×b₂|', 'b₁+b₂', '0'], 0, 'Dot product ratio gives cosine of angle between two lines.'],
      ['The shortest distance between two intersecting lines is:', ['1', '0', '∞', '−1'], 1, 'Lines meeting at a common point have zero separation distance.'],
    ],
  ],
  [
    'Linear Programming',
    [
      ['The linear function Z = ax + by which is to be maximised or minimised is called the:', ['Constraint', 'Objective function', 'Feasible region', 'Corner point'], 1, 'Z = ax + by defines the Linear Programming objective function.'],
      ['The optimal value of the objective function in a bounded feasible region occurs at:', ['Origin only', 'A corner point (vertex)', 'Centre of the region', 'Outside the region'], 1, 'Fundamental Corner-Point Theorem guarantees bounded optimum at vertices.'],
      ['The common region determined by all constraints including non-negative restrictions is the:', ['Infeasible region', 'Feasible region', 'Objective plane', 'Solution line'], 1, 'All points simultaneously satisfying every constraint form the feasible region.'],
      ['A feasible region is always a:', ['Concave polygon', 'Convex region', 'Circle', 'Parabola'], 1, 'Intersection of linear half-planes always yields a convex region.'],
      ['Non-negative constraints in a Linear Programming Problem (LPP) are:', ['x ≥ 0, y ≥ 0', 'x ≤ 0, y ≤ 0', 'x = 0, y = 0', 'x + y = 0'], 0, 'Decision quantities are restricted to Quadrant I: x ≥ 0, y ≥ 0.'],
    ],
  ],
  [
    'Probability',
    [
      ['The conditional probability P(A | B) is given by:', ['P(A ∩ B) / P(B)', 'P(A ∩ B) / P(A)', 'P(A) · P(B)', 'P(A ∪ B) / P(B)'], 0, 'Conditional probability given B occurred divides joint probability by P(B) > 0.'],
      ['If A and B are independent events, then P(A ∩ B) equals:', ['P(A) + P(B)', 'P(A) · P(B)', '0', 'P(A) − P(B)'], 1, 'Independence means joint occurrence factors cleanly: P(A ∩ B) = P(A)·P(B).'],
      ['If P(A) = 0.6, P(B) = 0.3, and P(A ∩ B) = 0.2, then P(A | B) is:', ['1/3', '2/3', '1/2', '3/5'], 1, 'P(A | B) = 0.2 / 0.3 = 2/3.'],
      ['For two events A and B, if P(A | B) = P(A), then A and B are:', ['Mutually exclusive', 'Independent', 'Exhaustive', 'Complementary'], 1, 'Occurrence of B does not alter probability of A ⇒ A & B are independent.'],
      ["Bayes' theorem is used to calculate:", ['Prior probability', 'Posterior (reverse conditional) probability', 'Variance', 'Mean'], 1, "Bayes' rule computes updated posterior cause probabilities given observed outcomes."],
    ],
  ],
]);

// 4. Class 12 Biology (12th Maths and BIO.pdf — All 13 Chapters × 5 MCQs = 65 MCQs) — PCB / NEET ONLY
const C12_BIOLOGY = buildSubjectQuestions('c12_b', C12_PCB_TRACKS, 'Biology', [
  [
    'Sexual Reproduction in Flowering Plants',
    [
      ['Double fertilisation is a unique feature of:', ['Gymnosperms', 'Angiosperms', 'Pteridophytes', 'Bryophytes'], 1, 'Syngamy + triple fusion occurs exclusively in Angiosperms.'],
      ['The outer hard layer of a pollen grain made of sporopollenin is the:', ['Intine', 'Exine', 'Nucellus', 'Tapetum'], 1, 'Sporopollenin exine resists extreme heat, acids, and alkali preserving pollen.'],
      ['The ploidy of the Primary Endosperm Nucleus (PEN) in a typical angiosperm is:', ['n', '2n', '3n', '4n'], 2, 'One male gamete (n) fuses with two polar nuclei (n + n) forming triploid (3n) PEN.'],
      ['The nutritive tissue surrounding the developing pollen grains in an anther is:', ['Epidermis', 'Endothecium', 'Tapetum', 'Middle layers'], 2, 'Innermost tapetum cells carry dense cytoplasm to nourish developing microspores.'],
      ['Formation of fruit without fertilisation is called:', ['Apomixis', 'Parthenocarpy', 'Polyembryony', 'Syngamy'], 1, 'Parthenocarpic fruits (like banana) develop seedless without fertilisation.'],
    ],
  ],
  [
    'Human Reproduction',
    [
      ['Fertilisation in human females normally takes place in the:', ['Uterus', 'Ampullary region of fallopian tube', 'Cervix', 'Vagina'], 1, 'Ovum and sperm meet in the ampullary region of the oviduct (fallopian tube).'],
      ['The hormone secreted by Leydig cells in the testes is:', ['Oestrogen', 'Progesterone', 'Testosterone (Androgens)', 'Oxytocin'], 2, 'Interstitial Leydig cells synthesize testicular androgens (testosterone).'],
      ['The corpus luteum primarily secretes:', ['LH', 'FSH', 'Progesterone', 'Relaxin'], 2, 'Progesterone maintains the thickened uterine endometrium for pregnancy.'],
      ['The cap-like structure on the head of a human sperm containing hydrolytic enzymes is the:', ['Centriole', 'Acrosome', 'Middle piece', 'Tail'], 1, 'Acrosomal enzymes (hyaluronidase/acrosin) digest egg coats to aid entry.'],
      ['Implantation of the embryo occurs at which stage?', ['Zygote', 'Morula', 'Blastocyst', 'Gastrula'], 2, 'Blastocyst embeds into the uterine endometrium ~7 days after fertilisation.'],
    ],
  ],
  [
    'Reproductive Health',
    [
      ['Which of the following is a copper-releasing IUD?', ['Lippes loop', 'CuT (Copper-T)', 'LNG-20', 'Saheli'], 1, 'Copper-releasing IUDs (CuT, Cu7, Multiload 375) suppress sperm motility and fertilizing capacity.'],
      ['The surgical method of contraception in human males is called:', ['Tubectomy', 'Vasectomy', 'MTP', 'GIFT'], 1, 'Vasectomy ties/cuts a small part of the vas deferens; tubectomy blocks fallopian tubes.'],
      ['ZIFT stands for:', ['Zygote Intra Fallopian Transfer', 'Zygote Internal Fertilisation Technique', 'Zero Infertility Transfer', 'Zygote Insemination Transfer'], 0, 'Embryos up to 8 blastomeres transfer into the fallopian tube via ZIFT.'],
      ['The non-steroidal oral contraceptive pill developed by CDRI Lucknow is:', ['Mala-D', 'Saheli', 'i-Pill', 'Cu-7'], 1, "Saheli (Centchroman) is a once-a-week non-steroidal pill created at CDRI Lucknow."],
      ['Amniocentesis is legally banned in India to prevent:', ['STDs', 'Female foeticide', 'Infertility', 'Vaccination'], 1, 'Banned for prenatal sex-determination misuse, preventing female foeticide.'],
    ],
  ],
  [
    'Principles of Inheritance and Variation',
    [
      ['The phenotypic ratio of a Mendelian monohybrid cross in the F₂ generation is:', ['1 : 2 : 1', '3 : 1', '9 : 3 : 3 : 1', '1 : 1'], 1, 'Dominant : Recessive phenotypes appear in 3 : 1 ratio (genotypic ratio is 1 : 2 : 1).'],
      ["Down's syndrome is caused by the trisomy of which chromosome?", ['13th', '18th', '21st', 'X chromosome'], 2, "Extra copy of chromosome 21 causes Down's syndrome."],
      ["Klinefelter's syndrome is characterised by the karyotype:", ['45, XO', '47, XXY', '47, +21', '46, XY'], 1, "Additional X chromosome in males gives 47, XXY (Turner's is 45, XO)."],
      ['The ABO blood group system in humans is a classic example of:', ['Incomplete dominance', 'Co-dominance & multiple allelism', 'Pleiotropy', 'Linkage'], 1, 'Three alleles (I^A, I^B, i) where I^A and I^B are co-dominant in AB blood type.'],
      ['A cross between an F₁ hybrid and a homozygous recessive parent is called a:', ['Test cross', 'Dihybrid cross', 'Reciprocal cross', 'Self cross'], 0, 'A test cross reveals unknown dominant genotype clearly via 1:1 or 100% dominant progeny.'],
    ],
  ],
  [
    'Molecular Basis of Inheritance',
    [
      ['The double-helix model of DNA was proposed by:', ['Mendel', 'Watson and Crick', 'Griffith', 'Khorana'], 1, 'James Watson and Francis Crick proposed the antiparallel DNA double helix in 1953.'],
      ['Which enzyme synthesises the new DNA strand during replication?', ['RNA polymerase', 'DNA polymerase', 'Helicase', 'Ligase'], 1, 'DNA-dependent DNA polymerase adds complementary deoxyribonucleotides in 5′→3′ direction.'],
      ['Which of the following is the start (initiator) codon during translation?', ['UAA', 'UAG', 'AUG', 'UGA'], 2, 'AUG initiates polypeptide synthesis and codes for methionine.'],
      ['DNA replication is described as:', ['Conservative', 'Semi-conservative', 'Dispersive', 'Random'], 1, 'Each daughter DNA keeps one parental strand and one newly synthesized strand (Meselson-Stahl).'],
      ['Which of the following is a STOP (nonsense) codon?', ['AUG', 'UAA', 'UUU', 'GGG'], 1, 'UAA, UAG, and UGA are stop/termination codons signaling release of polypeptide.'],
    ],
  ],
  [
    'Evolution',
    [
      ['The theory of Natural Selection was proposed by:', ['Lamarck', 'Charles Darwin', 'Hugo de Vries', 'Oparin'], 1, 'Charles Darwin explained speciation by branching descent and natural selection.'],
      ['Homologous organs (like forelimbs of whales, bats, and humans) indicate:', ['Convergent evolution', 'Divergent evolution', 'Parallel evolution', 'Co-evolution'], 1, 'Common anatomical origin adapted for different functions proves divergent evolution.'],
      ['In the Miller-Urey experiment, which gases were used to simulate primitive Earth?', ['O₂, CO₂, N₂', 'CH₄, NH₃, H₂, H₂O vapour', 'CO, H₂S, Cl₂', 'O₃, N₂, Ar'], 1, 'Spark discharge through reducing CH₄, NH₃, H₂, and steam at 800°C yielded amino acids.'],
      ['The Hardy-Weinberg equilibrium equation is:', ['p + q = 2', 'p² + 2pq + q² = 1', 'p² − q² = 1', '2p + 2q = 1'], 1, 'Binomial allele/genotype frequencies follow (p + q)² = p² + 2pq + q² = 1.'],
      ["Darwin's finches on the Galapagos Islands are a classic example of:", ['Adaptive radiation', 'Genetic drift', 'Mutation', 'Mimicry'], 0, 'One seed-eating ancestor diversified into multiple specialized beak forms across islands.'],
    ],
  ],
  [
    'Human Health and Disease',
    [
      ['The causative agent of typhoid fever is:', ['Plasmodium', 'Salmonella typhi', 'Wuchereria', 'Entamoeba'], 1, 'Pathogenic bacterium Salmonella typhi infects the small intestine cleanly.'],
      ['Which diagnostic test is used to confirm AIDS (HIV infection)?', ['Widal test', 'ELISA', 'Biopsy', 'ECG'], 1, 'ELISA (Enzyme Linked Immuno-Sorbent Assay) detects anti-HIV antibodies.'],
      ["The antibody present in colostrum (mother's first milk) is:", ['IgE', 'IgG', 'IgA', 'IgM'], 2, 'Colostrum provides passive immunity to newborns rich in IgA antibodies.'],
      ['The Widal test is used for the diagnosis of:', ['Malaria', 'Typhoid', 'Pneumonia', 'Dengue'], 1, 'Widal serological agglutination confirms typhoid fever.'],
      ['Which antibody is primarily involved in allergic reactions?', ['IgA', 'IgE', 'IgG', 'IgD'], 1, 'IgE sensitizes mast cells triggering histamine/serotonin allergy symptoms.'],
    ],
  ],
  [
    'Microbes in Human Welfare',
    [
      ['The bacterium used to convert milk into curd is:', ['Saccharomyces', 'Lactobacillus (LAB)', 'Acetobacter', 'Rhizobium'], 1, 'Lactic Acid Bacteria (LAB) coagulate milk proteins and enrich Vitamin B₁₂.'],
      ["Which organism is known as 'Baker's yeast' and 'Brewer's yeast'?", ['Aspergillus niger', 'Saccharomyces cerevisiae', 'Penicillium notatum', 'Trichoderma'], 1, 'Saccharomyces cerevisiae ferments sugars for both bread-making and ethanol beverages.'],
      ['Biogas is primarily composed of:', ['Oxygen', 'Methane (CH₄)', 'Nitrogen', 'Carbon monoxide'], 1, 'Methanogens ferment cellulosic sludge yielding ~50–70% flammable Methane.'],
      ['Cyclosporin A, used as an immunosuppressive agent in organ transplants, is produced by:', ['Trichoderma polysporum', 'Monascus purpureus', 'Streptococcus', 'Clostridium'], 0, 'Fungus Trichoderma polysporum produces immunosuppressive Cyclosporin A.'],
      ['Statins (blood-cholesterol lowering agents) are produced by the yeast:', ['Monascus purpureus', 'Aspergillus', 'Rhizobium', 'Lactobacillus'], 0, 'Statins competitively inhibit cholesterol synthesis enzymes.'],
    ],
  ],
  [
    'Biotechnology: Principles and Processes',
    [
      ['Restriction endonucleases are commonly called:', ['Molecular glue', 'Molecular scissors', 'Vectors', 'Probes'], 1, 'Restriction enzymes cleave DNA cleanly at specific palindromic recognition sites.'],
      ['DNA fragments are separated according to their size using:', ['PCR', 'Gel electrophoresis', 'Centrifugation', 'Chromatography'], 1, 'Negatively charged DNA migrates through agarose gel toward the anode inversely by size.'],
      ['The enzyme used to join DNA fragments together is:', ['Restriction enzyme', 'DNA ligase', 'Helicase', 'Amylase'], 1, 'DNA ligase seals phosphodiester bonds ("molecular glue") to make recombinant DNA.'],
      ['PCR (Polymerase Chain Reaction) uses the thermostable enzyme:', ['DNA ligase', 'Taq polymerase', 'EcoRI', 'Pepsin'], 1, 'Taq DNA polymerase from Thermus aquaticus stays active during 94°C denaturation cycles.'],
      ['Which of the following is a commonly used cloning vector?', ['pBR322', 'Insulin', 'Taq polymerase', 'Ethidium bromide'], 0, 'pBR322 is a classic engineered E. coli plasmid cloning vector.'],
    ],
  ],
  [
    'Biotechnology and its Applications',
    [
      ['Bt cotton is resistant to bollworms due to the cry gene taken from:', ['Agrobacterium', 'Bacillus thuringiensis', 'E. coli', 'Rhizobium'], 1, 'Soil bacterium Bacillus thuringiensis produces Cry toxin crystals lethal to bollworms.'],
      ['The first clinical gene therapy (1990) was given to a girl with deficiency of:', ['Insulin', 'Adenosine deaminase (ADA)', 'Growth hormone', 'Haemoglobin'], 1, '4-year-old ADA-deficient SCID patient received functional ADA cDNA lymphocytes.'],
      ['RNA interference (RNAi) is used to make tobacco plants resistant to which nematode?', ['Ascaris', 'Meloidegyne incognitia', 'Wuchereria', 'Taenia'], 1, 'dsRNA silences essential root-knot nematode Meloidegyne incognitia mRNA.'],
      ['Human insulin (Humulin) produced by Eli Lilly uses recombinant:', ['E. coli', 'Yeast', 'Virus', 'Fungus'], 0, 'Separate A & B insulin chains expressed in E. coli were linked by disulphide bonds.'],
      ['Golden Rice is genetically engineered to be rich in:', ['Vitamin A (β-carotene)', 'Vitamin C', 'Iron', 'Calcium'], 0, 'Biofortified Golden Rice synthesizes β-carotene (Vitamin A precursor) to fight blindness.'],
    ],
  ],
  [
    'Organisms and Populations',
    [
      ['The interaction where one species benefits and the other is harmed is:', ['Mutualism', 'Parasitism / Predation', 'Commensalism', 'Amensalism'], 1, '(+, −) denotes Parasitism or Predation; Mutualism is (+, +).'],
      ['In a logistic growth curve (dN/dt = rN[(K−N)/K]), K represents:', ['Birth rate', 'Carrying capacity', 'Death rate', 'Population density'], 1, 'K is the maximum sustainable carrying capacity of the habitat.'],
      ['Lichens (algae + fungi) are a classic example of:', ['Parasitism', 'Mutualism', 'Competition', 'Predation'], 1, 'Obligate mutually beneficial symbiosis (+, +) between green/cyanobacterial algae and fungi.'],
      ['The interaction where one species benefits and the other is neither harmed nor benefited is:', ['Mutualism', 'Commensalism', 'Amensalism', 'Competition'], 1, '(+, 0) is Commensalism (e.g., orchid epiphytes on mango branch, barnacles on whales).'],
      ["Gause's Competitive Exclusion Principle states that two closely related species competing for the same resources:", ['Coexist indefinitely', 'Cannot coexist indefinitely', 'Hybridise', 'Become mutualists'], 1, 'The competitively superior species eliminates the inferior one when resources are limiting.'],
    ],
  ],
  [
    'Ecosystem',
    [
      ['The pyramid of energy in any ecosystem is always:', ['Inverted', 'Upright', 'Spindle-shaped', 'Irregular'], 1, 'Heat losses between trophic steps guarantee decreasing energy upward (always upright).'],
      ["According to Lindeman's 10% law, what percentage of energy is transferred to the next trophic level?", ['1%', '10%', '50%', '90%'], 1, 'Only ~10% of assimilated energy passes upward from one trophic level to the next.'],
      ['Which organisms act as the primary decomposers in an ecosystem?', ['Plants', 'Herbivores', 'Bacteria and fungi', 'Carnivores'], 2, 'Saprotrophic bacteria and fungi secrete enzymes mineralizing detritus cleanly.'],
      ['The relationship between Gross Primary Productivity (GPP) and Net Primary Productivity (NPP) is:', ['NPP = GPP + R', 'NPP = GPP − R', 'GPP = NPP − R', 'NPP = GPP × R'], 1, 'Net productivity equals gross photosynthesis minus plant respiration loss (R).'],
      ['In a marine ecosystem, the pyramid of biomass is generally:', ['Upright', 'Inverted', 'Constant', 'Absent'], 1, 'Rapidly reproducing tiny phytoplankton standing crop supports a heavier biomass of fishes.'],
    ],
  ],
  [
    'Biodiversity and Conservation',
    [
      ['Conservation of species inside their natural habitat (e.g., National Parks) is called:', ['Ex-situ conservation', 'In-situ conservation', 'Cryopreservation', 'Seed banking'], 1, 'Protecting intact ecosystems (biodiversity hotspots, national parks, sanctuaries) is in-situ conservation.'],
      ['The Red Data Book (maintained by IUCN) lists:', ['Extinct & threatened species', 'Crop varieties', 'Invasive weeds', 'Domestic animals'], 0, 'IUCN Red List tracks critically endangered, endangered, and vulnerable species worldwide.'],
      ['Which of the following is an example of ex-situ conservation?', ['Biosphere reserve', 'National park', 'Zoological park / Seed bank', 'Wildlife sanctuary'], 2, 'Zoos, botanical gardens, cryopreservation, and seed banks preserve threatened organisms off-site.'],
      ["The most important cause driving animals and plants to extinction (part of 'The Evil Quartet') is:", ['Habitat loss & fragmentation', 'Tourism', 'Zoos', 'Rain'], 0, 'Tropical forest destruction & fragmentation ranks #1 among biodiversity loss drivers.'],
      ["Which region is known as the 'Lungs of the Planet'?", ['Sahara Desert', 'Amazon Rainforest', 'Himalayas', 'Western Ghats'], 1, 'Amazon tropical rainforests absorb vast CO₂ and produce roughly 20% of atmospheric oxygen photosynthesis.'],
    ],
  ],
]);

// Supporting Class 12 English Core MCQ set
const C12_ENGLISH = buildSubjectQuestions('c12_e', ['Class 12 PCM', 'Class 12 PCB'], 'English', [
  [
    'Reading & Creative Writing',
    [
      ['In CBSE Class 12 Notice Writing, the word limit and essential enclosure rule require:', ['No heading and 200 words', 'A neat box, clear authority/NOTICE heading, date, ~50 words & issuing signature', 'Informal salutation like Dear Friend', 'Full essay paragraphs'], 1, 'Notices stay crisp (~50 words) inside a rectangular box stating who, what, when, and where.'],
      ['When an author contrasts literal imagery with an ironic closing turn in an unseen passage, the tone is best described as:', ['Wholly indifferent', 'Reflective and satirically pointed', 'Purely technical', 'Unstructured'], 1, 'Ironic contrast signals deliberate reflective critique or satire.'],
    ],
  ],
]);

export const CLASS12_QUESTIONS = [
  ...C12_PHYSICS,
  ...C12_CHEMISTRY,
  ...C12_MATHS,
  ...C12_BIOLOGY,
  ...C12_ENGLISH,
];
