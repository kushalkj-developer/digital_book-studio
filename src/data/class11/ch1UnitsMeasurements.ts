import { Chapter } from '../../types/book';

export const ch1UnitsMeasurements: Chapter = {
  id: 'ch-1',
  number: 1,
  title: 'Units and Measurements',
  bookPageRange: 'pp. 1–20',
  pdfPageStart: 3,
  notes: [
    {
      heading: '1. Physical Quantities, Classification & Base Units',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Physical Quantities:</strong> All quantities that can be measured are called physical quantities (e.g., time, length, mass, force, work done, etc.). A physical quantity can be expressed as numerical value \\((n)\\) and unit \\((u)\\): \\(Q = n \\cdot u\\).</p>
        <p><strong>1. Classification Based on Direction:</strong></p>
        <ul>
          <li><strong>Scalar:</strong> Possesses magnitude only, no direction (e.g., Distance, Speed).</li>
          <li><strong>Vector:</strong> Possesses (1) magnitude, (2) direction, and (3) follows vector's law of addition (e.g., Force, Momentum, Velocity).</li>
        </ul>
        <p><strong>2. Classification Based on Dependency:</strong></p>
        <ul>
          <li><strong>Fundamental (Base) Quantities:</strong> A set of physical quantities that are completely independent of each other, and all other physical quantities can be expressed in terms of them. Their units are called <em>fundamental/base units</em> (7 base units in SI).</li>
          <li><strong>Derived Quantities:</strong> Quantities expressed in terms of fundamental quantities (e.g., Speed = distance/time, volume, acceleration, force, pressure). Their units are called <em>derived units</em> (e.g., unit of speed = \\(\\text{m/s}\\)).</li>
        </ul>
      `,
      tables: [
        {
          headers: ['S. No.', 'Fundamental Physical Quantity', 'SI Unit', 'Symbol', 'Dimension'],
          rows: [
            ['1', 'Length', 'metre', '\\(\\text{m}\\)', '\\([\\text{L}]\\)'],
            ['2', 'Mass', 'kilogram', '\\(\\text{kg}\\)', '\\([\\text{M}]\\)'],
            ['3', 'Time', 'second', '\\(\\text{s}\\)', '\\([\\text{T}]\\)'],
            ['4', 'Temperature', 'Kelvin', '\\(\\text{K}\\)', '\\([\\text{K}]\\) or \\([\\theta]\\)'],
            ['5', 'Electric current', 'ampere', '\\(\\text{A}\\)', '\\([\\text{A}]\\) or \\([\\text{I}]\\)'],
            ['6', 'Luminous intensity', 'candela', '\\(\\text{cd}\\)', '\\([\\text{cd}]\\)'],
            ['7', 'Amount of substance', 'mole', '\\(\\text{mol}\\)', '\\([\\text{mol}]\\)']
          ]
        }
      ],
      diagrams: [
        {
          caption: 'Classification of Physical Quantities — Direction & Dependency (Book p. 1)',
          page: 3,
          kind: 'theory',
          box: [650, 20, 955, 480]
        }
      ]
    },
    {
      heading: '2. Systems of Units & Numerical Value Relation (nu = const.)',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>For a fixed physical quantity measured in two systems:</p>
        <div class="formula-callout">$$n_1 U_1 = n_2 U_2 \\implies n \\propto \\frac{1}{U}$$</div>
        <p>where \\(n_1, n_2\\) are numerical values and \\(U_1, U_2\\) are units in the 1st and 2nd systems. If \\(U_1 > U_2 \\implies n_1 < n_2\\) (if the unit is bigger, the numerical value is smaller, and vice versa).</p>
      `,
      tables: [
        {
          headers: ['Type / Quantity', 'CGS (Originated in France)', 'MKS (Originated in France)', 'FPS (Originated in Britain)'],
          rows: [
            ['Mass', 'gram (g)', 'kilogram (kg)', 'pound (lb)'],
            ['Length', 'centimetre (cm)', 'metre (m)', 'foot (ft)'],
            ['Time', 'second (s)', 'second (s)', 'second (s)'],
            ['Force', 'dyne', 'newton (N)', 'poundal'],
            ['Work / Energy', 'erg', 'joule (J)', 'ft-poundal'],
            ['Power', 'erg/s', 'watt (W)', 'ft-poundal/s']
          ]
        }
      ],
      diagrams: [
        {
          caption: 'n vs U rectangular hyperbola & Classification of Units (Book p. 2)',
          page: 4,
          kind: 'graph',
          box: [95, 110, 505, 535]
        }
      ]
    },
    {
      heading: '3. Dimensions & Master Dimensional Formula Tables',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Dimensions:</strong> The powers (exponents) to which the base quantities are raised to represent a physical quantity. Enclosed in square brackets \\([\\dots]\\) to signify dimensional equivalence rather than numerical equality.</p>
        <p><strong>Speed Example:</strong> \\([\\text{Speed}] = \\frac{[\\text{Distance}]}{[\\text{Time}]} = \\frac{[L]}{[T]} = [M^0 L^1 T^{-1}]\\) (Mass: 0, Length: 1, Time: -1).</p>
        <p><strong>Density Example:</strong> \\([\\text{Density}] = \\frac{[\\text{Mass}]}{[\\text{Volume}]} = \\frac{M}{L^3} = [M^1 L^{-3} T^0]\\) (Mass: 1, Length: -3, Time: 0).</p>
        <p><strong>Plane Angle & Strain:</strong> \\(\\text{Strain} = \\frac{\\Delta l}{l} = [M^0 L^0 T^0]\\) (both unitless and dimensionless). Plane angle \\(\\theta = \\frac{\\text{Arc}}{\\text{Radius}} = \\frac{L}{L} = [M^0 L^0 T^0]\\) is dimensionless, yet has a unit (radian). Thus, a dimensionless quantity need <em>not</em> be unitless (e.g., angle, solid angle).</p>
      `,
      tables: [
        {
          headers: ['S.N.', 'Mechanics Quantity', 'Formula', 'Unit', 'Dimension'],
          rows: [
            ['1', 'Velocity or speed (v)', '\\(v = d/t\\)', '\\(\\text{m/s}\\)', '\\([M^0 L^1 T^{-1}]\\)'],
            ['2', 'Acceleration (a)', '\\(a = \\Delta v / \\Delta t\\)', '\\(\\text{m/s}^2\\)', '\\([M^0 L T^{-2}]\\)'],
            ['3', 'Momentum (P)', '\\(P = mv\\)', '\\(\\text{kg}\\cdot\\text{m/s}\\)', '\\([M^1 L^1 T^{-1}]\\)'],
            ['4', 'Impulse (I)', '\\(I = F \\cdot \\Delta t\\)', '\\(\\text{N}\\cdot\\text{s}\\)', '\\([M^1 L^1 T^{-1}]\\)'],
            ['5', 'Force (F)', '\\(F = ma\\)', 'Newton (N)', '\\([M^1 L^1 T^{-2}]\\)'],
            ['6', 'Pressure (P)', '\\(P = F/A\\)', 'Pascal (Pa)', '\\([M^1 L^{-1} T^{-2}]\\)'],
            ['7', 'Kinetic energy (K)', '\\(K = \\frac{1}{2}mv^2\\)', 'Joule (J)', '\\([M^1 L^2 T^{-2}]\\)'],
            ['8', 'Power (P)', '\\(P = W/t\\)', 'Watt (W)', '\\([M^1 L^2 T^{-3}]\\)'],
            ['9', 'Density (\\(\\rho\\))', '\\(\\rho = m/V\\)', '\\(\\text{kg/m}^3\\)', '\\([M^1 L^{-3} T^0]\\)'],
            ['10', 'Angular displacement (\\(\\theta\\))', '\\(\\theta = S/r\\)', 'Radian', '\\([M^0 L^0 T^0]\\)'],
            ['11', 'Angular velocity (\\(\\omega\\))', '\\(\\omega = \\Delta\\theta/\\Delta t\\)', '\\(\\text{rad/s}\\)', '\\([M^0 L^0 T^{-1}]\\)'],
            ['12', 'Angular acceleration (\\(\\alpha\\))', '\\(\\alpha = \\Delta\\omega/\\Delta t\\)', '\\(\\text{rad/s}^2\\)', '\\([M^0 L^0 T^{-2}]\\)'],
            ['13', 'Moment of inertia (I)', '\\(I = mx^2\\)', '\\(\\text{kg}\\cdot\\text{m}^2\\)', '\\([M^1 L^2 T^0]\\)'],
            ['14', 'Torque (\\(\\tau\\))', '\\(\\tau = F \\times r_\\perp\\)', '\\(\\text{N}\\cdot\\text{m}\\)', '\\([M^1 L^2 T^{-2}]\\)'],
            ['15', 'Angular momentum (L)', '\\(L = mvr\\)', '\\(\\text{J}\\cdot\\text{s}\\)', '\\([M^1 L^2 T^{-1}]\\)'],
            ['16', 'Force / spring constant (k)', '\\(F = -kx\\)', '\\(\\text{N/m}\\)', '\\([M^1 L^0 T^{-2}]\\)'],
            ['17', 'Gravitational constant (G)', '\\(F = Gm_1 m_2 / r^2\\)', '\\(\\text{N}\\cdot\\text{m}^2/\\text{kg}^2\\)', '\\([M^{-1} L^3 T^{-2}]\\)'],
            ['18', 'Gas constant (R)', '\\(PV = nRT\\)', '\\(\\text{J/mol}\\cdot\\text{K}\\)', '\\([M^1 L^2 T^{-2} \\theta^{-1}]\\)'],
            ['19', 'Planck’s constant (h)', '\\(E = h\\nu\\)', '\\(\\text{J}\\cdot\\text{s}\\)', '\\([M^1 L^2 T^{-1}]\\)'],
            ['20', 'Surface tension (S)', '\\(S = F/L\\)', '\\(\\text{N/m}\\)', '\\([M^1 L^0 T^{-2}]\\)'],
            ['21', 'Coefficient of viscosity (\\(\\eta\\))', '\\(F = 6\\pi\\eta rv\\)', '\\(\\text{kg/m}\\cdot\\text{s}\\)', '\\([M^1 L^{-1} T^{-1}]\\)'],
            ['22', 'Time period (T)', '\\(T = 1/n\\)', 'second', '\\([M^0 L^0 T^1]\\)'],
            ['23', 'Frequency (n)', '\\(n = 1/T\\)', 'Hz', '\\([M^0 L^0 T^{-1}]\\)'],
            ['24', 'Young’s / Bulk / Shear modulus', '\\(\\text{Stress}/\\text{Strain}\\)', '\\(\\text{N/m}^2\\)', '\\([M^1 L^{-1} T^{-2}]\\)']
          ]
        },
        {
          headers: ['S.N.', 'Thermal Quantity', 'Formula', 'Unit', 'Dimension'],
          rows: [
            ['1', 'Heat (Q)', 'Energy', 'Joule', '\\([M L^2 T^{-2}]\\)'],
            ['2', 'Specific Heat (c)', '\\(c = Q/(m\\Delta\\theta)\\)', '\\(\\text{J/kg}\\cdot\\text{K}\\)', '\\([M^0 L^2 T^{-2} K^{-1}]\\)'],
            ['3', 'Thermal capacity (K)', '\\(K = Q/\\Delta T\\)', '\\(\\text{J/K}\\)', '\\([M^1 L^2 T^{-2} K^{-1}]\\)'],
            ['4', 'Latent heat (L)', '\\(L = Q/m\\)', '\\(\\text{J/kg}\\)', '\\([M^0 L^2 T^{-2}]\\)'],
            ['5', 'Boltzmann constant (k)', '\\(E = \\frac{3}{2}kT\\)', '\\(\\text{J/K}\\)', '\\([M^1 L^2 T^{-2} K^{-1}]\\)'],
            ['6', 'Thermal conductivity (k)', '\\(k = Qd/(A\\Delta\\theta t)\\)', '\\(\\text{J/m}\\cdot\\text{s}\\cdot\\text{K}\\)', '\\([M^1 L^1 T^{-3} K^{-1}]\\)'],
            ['7', 'Stefan’s constant (\\(\\sigma\\))', '\\(\\sigma = \\Delta E/(A\\Delta t\\theta^4)\\)', '\\(\\text{W/m}^2\\cdot\\text{K}^4\\)', '\\([M^1 L^0 T^{-3} K^{-4}]\\)'],
            ['8', 'Wien’s constant (b)', '\\(b = \\lambda_{\\max} T\\)', '\\(\\text{m}\\cdot\\text{K}\\)', '\\([M^0 L^1 T^0 K^1]\\)'],
            ['9', 'Coeff. of linear expansion (\\(\\alpha\\))', '\\(\\alpha = \\Delta L/(LT)\\)', '\\(\\text{K}^{-1}\\)', '\\([M^0 L^0 T^0 K^{-1}]\\)'],
            ['10', 'Mechanical eq. of heat (J)', '\\(J = W/Q\\)', '\\(\\text{J/cal}\\)', '\\([M^0 L^0 T^0]\\)'],
            ['11', 'Van der Waals constant (a)', '\\([a] = [PV^2]\\)', '\\(\\text{N}\\cdot\\text{m}^4\\)', '\\([M^1 L^5 T^{-2}]\\)'],
            ['12', 'Van der Waals constant (b)', 'Same as Volume', '\\(\\text{m}^3\\)', '\\([M^0 L^3 T^0]\\)'],
            ['13', 'Wavelength (\\(\\lambda\\))', 'Length', '\\(\\text{m}\\)', '\\([L]\\)'],
            ['14', 'Intensity of wave (I)', 'Power / Area', '\\(\\text{W/m}^2\\)', '\\([M T^{-3}]\\)']
          ]
        },
        {
          headers: ['S.N.', 'Electricity & Magnetism Quantity', 'Formula', 'Unit', 'Dimension'],
          rows: [
            ['1', 'Electric charge (q)', '\\(q = I \\times t\\)', 'Coulomb (C)', '\\([M^0 L^0 T^1 A^1]\\)'],
            ['2', 'Electric current (i)', '\\(I = q/t\\)', 'Ampere (A)', '\\([M^0 L^0 T^0 A^1]\\)'],
            ['3', 'Capacitance (C)', '\\(C = q/V\\)', 'Farad (F)', '\\([M^{-1} L^{-2} T^4 A^2]\\)'],
            ['4', 'Electric potential (V)', '\\(V = W/q = q/C\\)', 'Volt (J/C)', '\\([M^1 L^2 T^{-3} A^{-1}]\\)'],
            ['5', 'Permittivity of free space (\\(\\varepsilon_0\\))', '\\(F = \\frac{q^2}{4\\pi\\varepsilon_0 r^2}\\)', '\\(\\text{C}^2/(\\text{N}\\cdot\\text{m}^2)\\)', '\\([M^{-1} L^{-3} T^4 A^2]\\)'],
            ['6', 'Dielectric constant (K)', '\\(K = \\varepsilon/\\varepsilon_0\\)', 'Unitless', '\\([M^0 L^0 T^0]\\)'],
            ['7', 'Resistance (R)', '\\(R = V/I\\)', 'Ohm (\\(\\Omega\\))', '\\([M^1 L^2 T^{-3} A^{-2}]\\)'],
            ['8', 'Resistivity (\\(\\rho\\))', '\\(\\rho = RA/L\\)', '\\(\\Omega\\cdot\\text{m}\\)', '\\([M^1 L^3 T^{-3} A^{-2}]\\)'],
            ['9', 'Self-inductance (L)', '\\(L = \\Phi/I\\)', 'Henry (H)', '\\([M^1 L^2 T^{-2} A^{-2}]\\)'],
            ['10', 'Magnetic flux (\\(\\Phi\\))', '\\(\\Phi = B A\\)', 'Weber (Wb)', '\\([M^1 L^2 T^{-2} A^{-1}]\\)'],
            ['11', 'Magnetic induction (B)', '\\(B = F/(qv)\\)', 'Tesla (T)', '\\([M^1 L^0 T^{-2} A^{-1}]\\)'],
            ['12', 'Magnetic intensity (H)', '\\(H = B/\\mu\\)', '\\(\\text{A/m}\\)', '\\([M^0 L^{-1} T^0 A^1]\\)'],
            ['13', 'Magnetic dipole moment (M)', '\\(M = I A\\)', '\\(\\text{A}\\cdot\\text{m}^2\\)', '\\([M^0 L^2 T^0 A^1]\\)'],
            ['14', 'Permeability of free space (\\(\\mu_0\\))', '\\(\\mu_0 = B \\ell / I\\)', '\\(\\text{N/A}^2\\)', '\\([M^1 L^1 T^{-2} A^{-2}]\\)'],
            ['15', 'Surface charge density (\\(\\sigma\\))', '\\(\\sigma = q/A\\)', '\\(\\text{C/m}^2\\)', '\\([M^0 L^{-2} T^1 A^1]\\)'],
            ['16', 'Electric dipole moment (p)', '\\(p = q \\times d\\)', '\\(\\text{C}\\cdot\\text{m}\\)', '\\([M^0 L^1 T^1 A^1]\\)'],
            ['17', 'Conductance (G)', '\\(G = 1/R\\)', '\\(\\Omega^{-1}\\)', '\\([M^{-1} L^{-2} T^3 A^2]\\)'],
            ['18', 'Conductivity (\\(\\sigma\\))', '\\(\\sigma = 1/\\rho\\)', '\\(\\Omega^{-1}\\text{m}^{-1}\\)', '\\([M^{-1} L^{-3} T^3 A^2]\\)'],
            ['19', 'Current density (J)', '\\(J = I/A\\)', '\\(\\text{A/m}^2\\)', '\\([M^0 L^{-2} T^0 A^1]\\)'],
            ['20', 'Electric field intensity (E)', '\\(E = F/q\\)', '\\(\\text{V/m}\\) or \\(\\text{N/C}\\)', '\\([M^1 L^1 T^{-3} A^{-1}]\\)'],
            ['21', 'Rydberg constant (R)', '\\(R_H = \\frac{me^4}{8h^3 c \\varepsilon_0^2}\\)', '\\(\\text{m}^{-1}\\)', '\\([M^0 L^{-1} T^0]\\)']
          ]
        }
      ],
      diagrams: [
        {
          caption: 'Quantities Having Same Dimensions & Systems of Units Table (Book p. 7)',
          page: 9,
          kind: 'theory',
          box: [10, 15, 945, 930]
        }
      ]
    },
    {
      heading: '4. Quantities Having Same Dimensions',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `<p>High-yield JEE comparison table grouping distinct physical quantities that share identical dimensional formulas:</p>`,
      tables: [
        {
          headers: ['S.N.', 'Dimension', 'Physical Quantities'],
          rows: [
            ['1', '\\([M^0 L^0 T^{-1}]\\)', 'Frequency, Angular frequency, Angular velocity, Velocity gradient, Decay constant'],
            ['2', '\\([M^1 L^2 T^{-2}]\\)', 'Work, Internal energy, Potential energy, Kinetic energy, Torque'],
            ['3', '\\([M^1 L^{-1} T^{-2}]\\)', 'Pressure, Stress, Young’s modulus, Bulk modulus, Modulus of rigidity, Energy density'],
            ['4', '\\([M^1 L^1 T^{-1}]\\)', 'Momentum, Impulse'],
            ['5', '\\([M^1 L^1 T^{-2}]\\)', 'Thrust, Force, Weight'],
            ['6', '\\([M^1 L^2 T^{-1}]\\)', 'Angular momentum, Planck’s constant'],
            ['7', '\\([M^1 L^0 T^{-2}]\\)', 'Surface tension, Surface energy (per unit area), Force constant, Spring constant'],
            ['8', '\\([M^0 L^2 T^{-2}]\\)', 'Latent heat, Gravitational potential'],
            ['9', '\\([M^1 L^2 T^{-2} \\theta^{-1}]\\)', 'Thermal capacity, Gas constant (molar/specific), Entropy, Boltzmann constant'],
            ['10', '\\([M^0 L^0 T^1]\\)', '\\(L/R\\), \\(\\sqrt{LC}\\), \\(RC\\) (where \\(L\\)=inductance, \\(R\\)=resistance, \\(C\\)=capacitance)'],
            ['11', '\\([M^0 L^1 T^0]\\)', 'Distance, Displacement, Radius, Wavelength, Radius of gyration'],
            ['12', '\\([M^0 L^1 T^{-1}]\\)', 'Speed, Velocity, Velocity of light'],
            ['13', '\\([M^0 L^1 T^{-2}]\\)', 'Acceleration, Acceleration due to gravity, Centripetal acceleration'],
            ['14', '\\([M^0 L^0 T^{-1}]\\)', 'Decay constant, Rate of disintegration']
          ]
        }
      ]
    },
    {
      heading: '5. Principle of Homogeneity & Applications of Dimensional Analysis',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Principle of Homogeneity:</strong> In any physical equation, all terms that are added, subtracted, or equated must have the exact same dimensional formula:</p>
        <div class="formula-callout">$$A = B + C \\;\\text{or}\\; A = B - C \\implies [A] = [B] = [C]$$</div>
        <p>For example, \\(\\Delta \\vec{v} = \\vec{v}_f - \\vec{v}_i\\) (all terms have dimension \\([LT^{-1}]\\)), and \\(P = QR + S \\implies [P] = [QR] = [S]\\).</p>
        <p><strong>Points to Remember for Dimensional Analysis:</strong></p>
        <ul>
          <li>Quantities of different dimensions cannot be added or subtracted, though they can be multiplied or divided.</li>
          <li>All trigonometric ratios (\\(\\sin\\theta, \\cos\\theta, \\tan\\theta\\)), exponential arguments (\\(e^x, a^x\\)), logarithms (\\(\\log x, \\ln x\\)), and inverse functions (\\(\\sin^{-1} y\\)) along with their arguments are <strong>dimensionless</strong>.</li>
          <li>Multiplying a physical quantity by a pure number does not alter its dimensional formula.</li>
        </ul>
        <p><strong>4 Core Applications of Dimensional Analysis:</strong></p>
        <ol>
          <li>To find the dimensional formula (D.F.) of an unknown physical quantity.</li>
          <li>To check the dimensional correctness of any formula (Note: dimensionally incorrect \\(\\implies\\) definitely wrong overall; dimensionally correct \\(\\implies\\) may or may not be numerically correct).</li>
          <li>To derive the relation between physical quantities (limitation: cannot determine dimensionless constant \\(K\\), and fails if \\(K\\) has dimensions).</li>
          <li>To convert a physical quantity from one system of units to another using \\(n_1 u_1 = n_2 u_2\\).</li>
        </ol>
      `,
      diagrams: [
        {
          caption: 'Principle of Homogeneity & Plane Angle diagram (Book pp. 9–10)',
          page: 11,
          kind: 'theory',
          box: [260, 495, 985, 965]
        },
        {
          caption: '4 Applications of Dimensional Analysis (Book p. 10)',
          page: 12,
          kind: 'theory',
          box: [565, 250, 910, 515]
        }
      ]
    }
  ],
  questions: [
    {
      qNo: 1,
      tag: 'Q.',
      syllabusTag: 'Unit Conversion',
      questionHtml: '<p>Convert \\(\\text{Density} = 50\\,\\text{kg/m}^3\\) into CGS.</p>',
      answer: '\\(0.05\\,\\text{g/cm}^3\\)',
      solutionHtml: '<p>$$\\text{Density} = 50\\,\\frac{\\text{kg}}{\\text{m}^3} = \\frac{50 \\times 1000\\,\\text{gm}}{(100\\,\\text{cm})^3} = 0.05\\,\\text{gm/cm}^3$$</p>'
    },
    {
      qNo: 2,
      tag: 'Q.',
      syllabusTag: 'Unit Conversion',
      questionHtml: '<p>Convert \\(\\text{Density} = 0.6\\,\\text{gm/cc}\\) into MKS.</p>',
      answer: '\\(600\\,\\text{kg/m}^3\\)',
      solutionHtml: '<p>$$\\text{Density} = 0.6\\,\\text{gm/cc} = \\frac{0.6 \\times \\frac{\\text{kg}}{1000}}{\\left(\\frac{1}{100}\\,\\text{m}\\right)^3} = 600\\,\\text{kg/m}^3$$</p>'
    },
    {
      qNo: 3,
      tag: 'Q.',
      syllabusTag: 'Dimensional Formula',
      questionHtml: '<p>Write the dimensional formula of speed and state the dimension of mass, length, and time.</p>',
      answer: '\\([M^0 L^1 T^{-1}]\\) (Mass: 0, Length: 1, Time: -1)',
      solutionHtml: '<p>$$\\text{Speed} = \\frac{\\text{Distance}}{\\text{Time}} \\implies [\\text{Speed}] = \\frac{[L]}{[T]} = [L T^{-1}] = [M^0 L^1 T^{-1}]$$<br/>Dimension of mass \\(= 0\\), length \\(= 1\\), time \\(= -1\\).</p>'
    },
    {
      qNo: 4,
      tag: 'Q.',
      syllabusTag: 'Conceptual',
      questionHtml: '<p><strong>Sir, अगर दो physical quantity की dimension same है तो क्या हम उन्हें add या subtract कर सकते हैं?</strong></p>',
      answer: 'जरूरी नहीं (Not necessarily)',
      solutionHtml: '<p>जरूरी नहीं! For example, <strong>Work</strong> and <strong>Torque</strong> have the same dimensional formula \\([ML^2T^{-2}]\\), but different physical meaning and units, so they <strong>cannot</strong> be added or subtracted.</p>'
    },
    {
      qNo: 5,
      tag: 'Q.',
      syllabusTag: 'Dimensional Formula',
      questionHtml: '<p>What is the unit and dimension of plane angle?</p>',
      answer: 'Unit: radian (rad); Dimensionless \\([M^0 L^0 T^0]\\)',
      solutionHtml: '<p>$$\\theta = \\frac{\\text{Arc length}}{\\text{Radius}} \\implies [\\theta] = \\frac{L}{L} = 1 = [M^0 L^0 T^0]$$<br/>Thus plane angle is dimensionless, with SI unit <strong>radian (rad)</strong>.</p>',
      diagram: {
        caption: 'Plane angle arc/radius geometry (Book p. 10)',
        page: 12,
        kind: 'question',
        box: [340, 355, 515, 500]
      }
    },
    {
      qNo: 6,
      tag: 'Q.',
      syllabusTag: 'Conceptual',
      questionHtml: '<p>If a physical quantity is dimensionless then it must be unitless. Is this true or false?</p>',
      answer: 'False (Ex: Plane angle, Solid angle)',
      solutionHtml: '<p><strong>False.</strong> Quantities like plane angle (radian) and solid angle (steradian) are dimensionless \\([M^0L^0T^0]\\) yet possess units.</p>'
    },
    {
      qNo: 7,
      tag: 'Q.',
      syllabusTag: 'Unknown D.F.',
      questionHtml: '<p>If gravitational force is given by \\(F = \\frac{G M_1 M_2}{r^2}\\), find the dimensional formula (D.F.) of gravitational constant \\(G\\).</p>',
      answer: '\\([M^{-1} L^3 T^{-2}]\\)',
      solutionHtml: '<p>$$[G] = \\left[\\frac{F r^2}{m_1 m_2}\\right] = \\frac{[M L T^{-2}][L^2]}{[M][M]} = [M^{-1} L^3 T^{-2}]$$</p>'
    },
    {
      qNo: 8,
      tag: 'Q.',
      syllabusTag: 'Unknown D.F.',
      questionHtml: '<p>Find the dimensional formula of coefficient of viscosity \\(\\eta\\) if viscous force is given by \\(F = 6\\pi\\eta r v\\), where \\(r\\) is radius and \\(v\\) is velocity.</p>',
      answer: '\\([M^1 L^{-1} T^{-1}]\\)',
      solutionHtml: '<p>Since \\(6\\pi\\) is a dimensionless constant:<br/>$$[\\eta] = \\left[\\frac{F}{6\\pi r v}\\right] = \\frac{[M L T^{-2}]}{[L][L T^{-1}]} = [M L^{-1} T^{-1}]$$</p>'
    },
    {
      qNo: 9,
      tag: 'Q.',
      syllabusTag: 'Unknown D.F.',
      questionHtml: '<p>Find the dimensional formula of specific heat capacity \\((S)\\) using \\(\\Delta Q = M S \\Delta T\\).</p>',
      answer: '\\([M^0 L^2 T^{-2} K^{-1}]\\)',
      solutionHtml: '<p>$$S = \\frac{\\Delta Q}{M \\Delta T} \\implies [S] = \\frac{[M L^2 T^{-2}]}{[M][K]} = [M^0 L^2 T^{-2} K^{-1}]$$</p>'
    },
    {
      qNo: 10,
      tag: 'Q.',
      syllabusTag: 'Unknown D.F.',
      questionHtml: '<p>Find the dimensional formula of Boltzmann constant \\((k)\\) if the formula of internal (kinetic) energy is given by \\(U = \\frac{3}{2} k T\\).</p>',
      answer: '\\([M L^2 T^{-2} K^{-1}]\\)',
      solutionHtml: '<p>$$[k] = \\left[\\frac{2}{3}\\frac{U}{T}\\right] = \\frac{[M L^2 T^{-2}]}{[K]} = [M L^2 T^{-2} K^{-1}]$$</p>'
    },
    {
      qNo: 11,
      tag: 'Q.',
      syllabusTag: 'Unknown D.F.',
      questionHtml: '<p>Find the dimensional formula of charge \\(q\\) if charge is equal to current \\(\\times\\) time.</p>',
      answer: '\\([M^0 L^0 T^1 A^1]\\)',
      solutionHtml: '<p>$$q = i \\cdot \\Delta t \\implies [q] = [A T] = [M^0 L^0 T A]$$</p>'
    },
    {
      qNo: 12,
      tag: 'Q.',
      syllabusTag: 'Unknown D.F.',
      questionHtml: '<p>Find the dimensional formula of electric potential (or voltage), given \\(\\text{Electric potential} = \\frac{\\text{Electric Potential Energy}}{\\text{Charge}}\\).</p>',
      answer: '\\([M L^2 T^{-3} A^{-1}]\\)',
      solutionHtml: '<p>$$[V] = \\frac{[M L^2 T^{-2}]}{[A T]} = [M L^2 T^{-3} A^{-1}]$$</p>'
    },
    {
      qNo: 13,
      tag: 'Q.',
      syllabusTag: 'Unknown D.F.',
      questionHtml: '<p>Find the dimensional formula of resistance \\(R\\) using Ohm’s law \\(V = i R\\).</p>',
      answer: '\\([M L^2 T^{-3} A^{-2}]\\)',
      solutionHtml: '<p>$$[R] = \\frac{[V]}{[i]} = \\frac{[M L^2 T^{-3} A^{-1}]}{[A]} = [M L^2 T^{-3} A^{-2}]$$</p>'
    },
    {
      qNo: 14,
      tag: 'Q.',
      syllabusTag: 'Unknown D.F.',
      questionHtml: '<p>If \\(R = \\rho \\frac{\\ell}{\\text{Area}}\\) where \\(R\\) is resistance, \\(\\ell\\) is length, and \\(\\rho\\) is resistivity, find the D.F. of resistivity \\(\\rho\\).</p>',
      answer: '\\([M L^3 T^{-3} A^{-2}]\\)',
      solutionHtml: '<p>$$\\rho = \\frac{R \\times \\text{Area}}{\\ell} \\implies [\\rho] = \\frac{[M L^2 T^{-3} A^{-2}]\\cdot [L^2]}{[L]} = [M L^3 T^{-3} A^{-2}]$$</p>'
    },
    {
      qNo: 15,
      tag: 'Q.',
      syllabusTag: 'Unknown D.F.',
      questionHtml: '<p>Kinetic energy of a particle moving along an elliptical trajectory is given by \\(K = \\alpha s^2\\), where \\(s\\) is the distance travelled by the particle. Determine dimensions of \\(\\alpha\\).</p>',
      answer: '\\([M^1 L^0 T^{-2}]\\)',
      solutionHtml: '<p>$$\\alpha = \\frac{K}{s^2} \\implies [\\alpha] = \\frac{[M L^2 T^{-2}]}{[L^2]} = [M^1 L^0 T^{-2}]$$</p>'
    },
    {
      qNo: 16,
      tag: 'Q.',
      syllabusTag: 'Checking Formula',
      questionHtml: '<p>Check dimensionally whether the formula \\(F = \\frac{M v^2}{r^3}\\) is correct (where \\(v\\) is speed, \\(r\\) is radius, \\(F\\) is force, and \\(M\\) is mass).</p>',
      answer: 'Dimensionally wrong',
      solutionHtml: '<p>D.F. of LHS \\(= [\\text{Force}] = [M L^1 T^{-2}]\\).<br/>D.F. of RHS \\(= \\frac{[M][L T^{-1}]^2}{[L^3]} = [M L^{-1} T^{-2}]\\).<br/>Since \\([\\text{LHS}] \\neq [\\text{RHS}]\\), the formula is wrong.</p>'
    },
    {
      qNo: 17,
      tag: 'Q.',
      syllabusTag: 'Checking Formula',
      questionHtml: '<p>Is the formula \\(v = \\sqrt{\\frac{GM}{r}}\\) dimensionally correct or wrong (where \\(v\\) is orbital velocity, \\(M\\) is mass of Earth, \\(r\\) is radius of orbit, and \\(G\\) is gravitational constant)?</p>',
      answer: 'Dimensionally correct',
      solutionHtml: '<p>D.F. of LHS \\(= [v] = [L T^{-1}]\\).<br/>D.F. of RHS \\(= \\sqrt{\\frac{[M^{-1} L^3 T^{-2}][M]}{[L]}} = \\sqrt{L^2 T^{-2}} = [L T^{-1}]\\).<br/>Since \\([\\text{LHS}] = [\\text{RHS}]\\), the formula is dimensionally correct.</p>'
    },
    {
      qNo: 18,
      tag: 'Q.',
      syllabusTag: 'Checking Formula',
      questionHtml: '<p>Check whether the given relation \\(\\frac{F v^2}{t} = KE\\) (Kinetic Energy) is dimensionally correct, where \\(F\\) = force, \\(v\\) = velocity, and \\(t\\) = time.</p>',
      answer: 'Dimensionally incorrect',
      solutionHtml: '<p>$$[\\text{LHS}] = \\left[\\frac{F v^2}{t}\\right] = \\frac{[M L T^{-2}][L^2 T^{-2}]}{[T]} = [M L^3 T^{-5}]$$<br/>$$[\\text{RHS}] = [KE] = [M L^2 T^{-2}]$$<br/>Since \\([\\text{LHS}] \\neq [\\text{RHS}]\\), the relation is dimensionally incorrect.</p>'
    },
    {
      qNo: 19,
      tag: 'Q.',
      syllabusTag: 'Homogeneity',
      questionHtml: '<p>The distance covered by a particle in time \\(t\\) is given by \\(x = a + bt + ct^2 + dt^3\\). Find the dimensions of \\(a, b, c\\), and \\(d\\).</p>',
      answer: '\\([a]=[L],\\; [b]=[LT^{-1}],\\; [c]=[LT^{-2}],\\; [d]=[LT^{-3}]\\)',
      solutionHtml: '<p>All five terms must have the dimension of length \\([L]\\):<br/>\\([a] = [L]\\); \\([bt] = [L] \\implies [b] = [L T^{-1}]\\); \\([ct^2] = [L] \\implies [c] = [L T^{-2}]\\); \\([dt^3] = [L] \\implies [d] = [L T^{-3}]\\).</p>'
    },
    {
      qNo: 20,
      tag: 'Q.',
      syllabusTag: 'Homogeneity',
      questionHtml: '<p>If \\(x\\) is displacement and \\(t\\) is time in the equation \\(x = \\frac{A}{t} + B x^2 + C x\\), find the dimensional formula of \\(A, B\\), and \\(C\\).</p>',
      answer: '\\([A] = [LT],\\; [B] = [L^{-1}],\\; [C] = \\text{dimensionless } [M^0L^0T^0]\\)',
      solutionHtml: '<p>By Principle of Homogeneity:<br/>1. \\(\\left[\\frac{A}{t}\\right] = [x] \\implies \\frac{[A]}{[T]} = [L] \\implies [A] = [LT]\\)<br/>2. \\([Bx^2] = [x] \\implies [B][L^2] = [L] \\implies [B] = [L^{-1}]\\)<br/>3. \\([Cx] = [x] \\implies [C] = [M^0 L^0 T^0]\\) (dimensionless).</p>'
    },
    {
      qNo: 21,
      tag: 'Q.',
      syllabusTag: 'Homogeneity',
      questionHtml: '<p>If \\(x\\) is displacement and \\(t\\) is time in the equation \\(x = A x^2 + \\frac{B}{t^2} + \\frac{C}{x}\\), find the dimensional formula of \\(A, B\\), and \\(C\\). If the D.F. of \\(\\frac{AB}{C}\\) is \\(M^\\alpha L^\\beta T^\\gamma\\), find \\(\\alpha + \\beta + \\gamma\\).</p>',
      answer: '\\([A]=[L^{-1}],\\; [B]=[LT^2],\\; [C]=[L^2]\\); \\(\\alpha + \\beta + \\gamma = 0\\)',
      solutionHtml: '<p>From Principle of Homogeneity, \\([x] = [Ax^2] = [B/t^2] = [C/x]\\):<br/>(i) \\([A][L^2] = [L] \\implies [A] = [L^{-1}]\\)<br/>(ii) \\([B]/[T^2] = [L] \\implies [B] = [LT^2]\\)<br/>(iii) \\([C]/[L] = [L] \\implies [C] = [L^2]\\)<br/>$$\\left[\\frac{AB}{C}\\right] = \\frac{[L^{-1}][L T^2]}{[L^2]} = [M^0 L^{-2} T^2] \\implies \\alpha + \\beta + \\gamma = 0 + (-2) + 2 = 0$$</p>'
    },
    {
      qNo: 22,
      tag: 'Q.',
      syllabusTag: 'Homogeneity',
      questionHtml: '<p>If \\(x\\) is displacement, \\(t\\) is time, and \\(v\\) is velocity in the equation \\(v = At + \\frac{B}{x^2} + Ct^2\\), find the dimensional formula of \\(ABC\\).</p>',
      answer: '\\([M^0 L^5 T^{-6}]\\)',
      solutionHtml: '<p>Equating each term to \\([v] = [LT^{-1}]\\):<br/>(i) \\([A][T] = [LT^{-1}] \\implies [A] = [LT^{-2}]\\)<br/>(ii) \\([B]/[L^2] = [LT^{-1}] \\implies [B] = [L^3T^{-1}]\\)<br/>(iii) \\([C][T^2] = [LT^{-1}] \\implies [C] = [LT^{-3}]\\)<br/>$$[ABC] = [LT^{-2}][L^3T^{-1}][LT^{-3}] = [M^0 L^5 T^{-6}]$$</p>'
    },
    {
      qNo: 23,
      tag: 'Q.',
      syllabusTag: 'Homogeneity',
      questionHtml: '<p>If \\(x\\) is displacement, \\(v\\) is velocity, and \\(t\\) is time in the equation \\(v = \\frac{Ax}{B + t}\\), find the dimensional formula of \\(A\\) and \\(B\\).</p>',
      answer: '\\([B] = [T]\\), \\([A] = [M^0L^0T^0]\\) (dimensionless)',
      solutionHtml: '<p>Since \\(B\\) is added to \\(t\\), \\([B] = [t] = [T]\\).<br/>Then \\([v] = \\frac{[A][x]}{[t]} \\implies [LT^{-1}] = \\frac{[A][L]}{[T]} \\implies [A] = [M^0 L^0 T^0]\\) (dimensionless).</p>'
    },
    {
      qNo: 24,
      tag: 'Q.',
      syllabusTag: 'Homogeneity',
      questionHtml: '<p>If \\(x\\) is displacement and \\(v\\) is velocity in the equation \\(v = \\frac{A}{B - x^2}\\), find the dimensional formula of \\(A\\) and \\(B\\).</p>',
      answer: '\\([B] = [L^2]\\), \\([A] = [L^3 T^{-1}]\\)',
      solutionHtml: '<p>By homogeneity, \\([B] = [x^2] = [L^2]\\).<br/>Then \\([v] = \\left[\\frac{A}{L^2}\\right] \\implies [LT^{-1}] = \\frac{[A]}{[L^2]} \\implies [A] = [L^3 T^{-1}]\\).</p>'
    },
    {
      qNo: 25,
      tag: 'Q.',
      syllabusTag: 'Homogeneity',
      questionHtml: '<p>Potential energy \\((U)\\) is given by \\(U = \\frac{A\\sqrt{x}}{x^2 + B}\\), where \\(x\\) is distance. Find the dimensional formula of \\(A\\) and \\(B\\). Also find \\([AB]\\).</p>',
      answer: '\\([A] = [M^1 L^{7/2} T^{-2}]\\), \\([B] = [L^2]\\), \\([AB] = [M L^{11/2} T^{-2}]\\)',
      solutionHtml: '<p>Since \\(B\\) is added to \\(x^2\\), \\([B] = [x^2] = [L^2]\\).<br/>Now \\([U] = \\frac{[A][\\sqrt{x}]}{[L^2]} \\implies [ML^2T^{-2}] = \\frac{[A][L^{1/2}]}{[L^2]} = [A][L^{-3/2}] \\implies [A] = [M^1 L^{7/2} T^{-2}]\\).<br/>Therefore, \\([AB] = [M L^{7/2} T^{-2}][L^2] = [M L^{11/2} T^{-2}]\\).</p>'
    },
    {
      qNo: 26,
      tag: 'Q.',
      syllabusTag: 'Homogeneity',
      questionHtml: '<p>If \\(\\frac{v + A\\sqrt{s}}{B t^2} = F\\), find the dimension of \\(A\\) and \\(B\\) where \\(F\\) = force, \\(v\\) = velocity, \\(s\\) = displacement, and \\(t\\) = time.</p>',
      answer: '\\([A] = [L^{1/2} T^{-1}]\\), \\([B] = [M^{-1} L^0 T^{-1}]\\)',
      solutionHtml: '<p>By homogeneity in the numerator, \\([A\\sqrt{s}] = [v] \\implies [A][L^{1/2}] = [LT^{-1}] \\implies [A] = [L^{1/2} T^{-1}]\\).<br/>Also \\([B] = \\left[\\frac{v + A\\sqrt{s}}{F t^2}\\right] = \\frac{[LT^{-1}]}{[MLT^{-2}][T^2]} = [M^{-1} L^0 T^{-1}]\\).</p>'
    },
    {
      qNo: 27,
      tag: 'Q.',
      syllabusTag: 'Transcendental Functions',
      questionHtml: '<p>In the equation \\(y = \\sin(A t^2)\\), find the dimension of \\(A\\).</p>',
      answer: '\\([T^{-2}]\\)',
      solutionHtml: '<p>Argument of sine \\((At^2)\\) is dimensionless: \\([A][T^2] = [M^0L^0T^0] = 1 \\implies [A] = [T^{-2}]\\).</p>'
    },
    {
      qNo: 28,
      tag: 'Q.',
      syllabusTag: 'Transcendental Functions',
      questionHtml: '<p>In the equation \\(y = \\sin(A t^3 + B x^2)\\), find the dimension of \\(A\\) and \\(B\\).</p>',
      answer: '\\([A] = [T^{-3}],\\; [B] = [L^{-2}]\\)',
      solutionHtml: '<p>Each additive term inside \\(\\sin(\\dots)\\) is dimensionless:<br/>\\([AT^3] = 1 \\implies [A] = [T^{-3}]\\) and \\([BL^2] = 1 \\implies [B] = [L^{-2}]\\).</p>'
    },
    {
      qNo: 29,
      tag: 'Q.',
      syllabusTag: 'Transcendental Functions',
      questionHtml: '<p>In the equation \\(y = \\sin\\left(\\frac{A}{t^2} + B x^2\\right)\\), find the dimension of \\(A\\) and \\(B\\).</p>',
      answer: '\\([A] = [T^2],\\; [B] = [L^{-2}]\\)',
      solutionHtml: '<p>Arguments of sine are dimensionless:<br/>\\(\\left[\\frac{A}{t^2}\\right] = 1 \\implies [A] = [T^2]\\) and \\([B x^2] = 1 \\implies [B] = [L^{-2}]\\).</p>'
    },
    {
      qNo: 30,
      tag: 'Q.',
      syllabusTag: 'Transcendental Functions',
      questionHtml: '<p>In the equation \\(y = \\log\\left(\\frac{A}{t^2} + B x^2\\right)\\), find the dimension of \\(A\\) and \\(B\\).</p>',
      answer: '\\([A] = [T^2],\\; [B] = [L^{-2}]\\)',
      solutionHtml: '<p>The argument of \\(\\log\\) must be dimensionless:<br/>\\(\\left[\\frac{A}{t^2}\\right] = 1 \\implies [A] = [T^2]\\) and \\([Bx^2] = 1 \\implies [B] = [L^{-2}]\\).</p>'
    },
    {
      qNo: 31,
      tag: 'Q.',
      syllabusTag: 'Transcendental Functions',
      questionHtml: '<p>In the equation \\(y = e^{\\frac{A}{t^2} + B x^2}\\), find the dimension of \\(A\\) and \\(B\\).</p>',
      answer: '\\([A] = [T^2],\\; [B] = [L^{-2}]\\)',
      solutionHtml: '<p>The exponent of \\(e\\) is dimensionless, yielding the exact same results: \\([A] = [T^2]\\) and \\([B] = [L^{-2}]\\).</p>'
    },
    {
      qNo: 32,
      tag: 'Q.',
      syllabusTag: 'Transcendental Functions',
      questionHtml: '<p>In the equation \\(y = A \\sin(B t + C)\\), given \\(A\\) is amplitude in metre, find the dimensions of \\(B\\), \\(C\\), and \\(y\\).</p>',
      answer: '\\([B] = [T^{-1}],\\; [C] = [M^0L^0T^0],\\; [y] = [M^0L^1T^0]\\)',
      solutionHtml: '<p>Argument of trigonometric function is dimensionless: \\([C] = 1\\) and \\([Bt] = 1 \\implies [B] = [T^{-1}]\\). Since \\(\\sin(Bt+C)\\) is dimensionless, \\([y] = [A] = [M^0 L^1 T^0]\\).</p>'
    },
    {
      qNo: 33,
      tag: 'Q.',
      syllabusTag: 'Transcendental Functions',
      questionHtml: '<p>In the equation \\(y = A \\sin\\left(\\frac{B}{t^2} + c v\\right)\\), given \\(A\\) is amplitude in metre and \\(v\\) is velocity, find the dimensions of \\(B\\), \\(c\\), and \\(y\\).</p>',
      answer: '\\([B] = [T^2],\\; [c] = [L^{-1}T],\\; [y] = [M^0L^1T^0]\\)',
      solutionHtml: '<p>\\(\\left[\\frac{B}{t^2}\\right] = 1 \\implies [B] = [T^2]\\).<br/>\\([c\\cdot v] = 1 \\implies [c][LT^{-1}] = 1 \\implies [c] = [L^{-1}T]\\).<br/>\\([y] = [A] = [M^0 L^1 T^0]\\).</p>'
    },
    {
      qNo: 34,
      tag: 'Q.',
      syllabusTag: 'Transcendental Functions',
      questionHtml: '<p>In the equation \\(q = Q_0 e^{-t/\\tau}\\), find the dimensional formula of \\(\\tau\\).</p>',
      answer: '\\([T]\\)',
      solutionHtml: '<p>\\(t/\\tau\\) is dimensionless because the power of an exponential function is dimensionless: \\(\\left[\\frac{t}{\\tau}\\right] = 1 \\implies [\\tau] = [T]\\).</p>'
    },
    {
      qNo: 35,
      tag: 'Q.',
      syllabusTag: 'Transcendental Functions',
      questionHtml: '<p>In the equation \\(y = A e^{B x^2 + C x + D t^3}\\) (where \\(A\\) is in metre, \\(x\\) is distance, \\(t\\) is time), find the dimensional formulas of \\(y, B, C\\), and \\(D\\).</p>',
      answer: '\\([y]=[M^0L^1T^0],\\; [B]=[L^{-2}],\\; [C]=[L^{-1}],\\; [D]=[T^{-3}]\\)',
      solutionHtml: '<p>Dimension of \\(y\\) equals dimension of \\(A = [M^0 L^1 T^0]\\).<br/>Power of \\(e\\) is dimensionless: \\([Bx^2] = [Cx] = [Dt^3] = [1]\\), giving \\([B] = [L^{-2}]\\), \\([C] = [L^{-1}]\\), \\([D] = [T^{-3}]\\).</p>'
    },
    {
      qNo: 36,
      tag: 'Q.',
      syllabusTag: 'JEE Main PYQ Pattern',
      questionHtml: '<p>Pressure \\((P)\\) is given by the formula \\(P = \\frac{\\alpha}{\\beta} e^{\\frac{\\alpha Z}{k\\theta}}\\), where \\(Z\\) is distance, \\(P\\) is pressure, \\(k\\) is Boltzmann constant, and \\(\\theta\\) is temperature. Find the dimensional formula of \\(\\alpha\\) and \\(\\beta\\).</p>',
      answer: '\\([\\alpha] = [M L T^{-2}],\\; [\\beta] = [L^2]\\)',
      solutionHtml: '<p>Internal energy \\(U = \\frac{3}{2} kT \\implies [k\\theta] = [U] = [M L^2 T^{-2}]\\).<br/>Exponent is dimensionless: \\([\\alpha Z] = [k\\theta] \\implies [\\alpha][L] = [M L^2 T^{-2}] \\implies [\\alpha] = [M L T^{-2}]\\).<br/>Now \\([P] = \\left[\\frac{\\alpha}{\\beta}\\right] \\implies \\frac{MLT^{-2}}{L^2} = \\frac{MLT^{-2}}{[\\beta]} \\implies [\\beta] = [L^2]\\).</p>'
    },
    {
      qNo: 37,
      tag: 'Q.',
      syllabusTag: 'Transcendental Functions',
      questionHtml: '<p>The position of a particle at time \\(t\\) is given by \\(x(t) = \\frac{v_0}{\\alpha}(1 - e^{-\\alpha t})\\), where \\(v_0\\) is a constant and \\(\\alpha > 0\\). Find the dimensions of \\(v_0\\) and \\(\\alpha\\) respectively.</p>',
      answer: '\\([v_0] = [M^0 L^1 T^{-1}],\\; [\\alpha] = [M^0 L^0 T^{-1}]\\)',
      solutionHtml: '<p>Exponent \\(\\alpha t\\) is dimensionless: \\([\\alpha][t] = [M^0L^0T^0] \\implies [\\alpha] = [M^0 L^0 T^{-1}]\\).<br/>Also \\([v_0] = [x][\\alpha] = [L][T^{-1}] = [M^0 L^1 T^{-1}]\\).</p>'
    },
    {
      qNo: 38,
      tag: 'Q.',
      syllabusTag: 'Deriving Relation',
      questionHtml: '<p>Time period of a simple pendulum depends on mass \\((m)\\) of bob, length \\((l)\\) of simple pendulum, and acceleration due to gravity \\((g)\\). Obtain the formula of time period \\((T)\\) dimensionally.</p>',
      answer: '\\(T = K\\sqrt{\\frac{l}{g}}\\) (Actual: \\(T = 2\\pi\\sqrt{\\frac{l}{g}}\\))',
      solutionHtml: '<p>Suppose \\(T = K m^x l^y g^z\\), where \\(K\\) is dimensionless.<br/>$$[M^0 L^0 T^1] = [M]^x [L]^y [L T^{-2}]^z = M^x L^{y+z} T^{-2z}$$<br/>Comparing powers: \\(x = 0\\), \\(-2z = 1 \\implies z = -\\frac{1}{2}\\), and \\(y + z = 0 \\implies y = +\\frac{1}{2}\\).<br/>Hence \\(T = K m^0 l^{1/2} g^{-1/2} = K\\sqrt{\\frac{l}{g}}\\) (actual \\(K = 2\\pi\\)).</p>'
    },
    {
      qNo: 39,
      tag: 'Homework',
      syllabusTag: 'Deriving Relation',
      questionHtml: '<p>A gas bubble oscillates with time period \\(T\\) proportional to \\(P^x d^y E^z\\), where \\(P\\) is pressure, \\(d\\) is density, and \\(E\\) is energy. Find the relation between them using dimensional analysis.</p>',
      answer: '\\(T \\propto P^{-5/6} d^{1/2} E^{1/3}\\)',
      solutionHtml: '<p>Let \\(T = K P^x d^y E^z\\). Substituting \\([P] = [ML^{-1}T^{-2}]\\), \\([d] = [ML^{-3}]\\), \\([E] = [ML^2T^{-2}]\\):<br/>$$[M^0 L^0 T^1] = M^{x+y+z} L^{-x-3y+2z} T^{-2x-2z}$$<br/>Equations: \\(-2x - 2z = 1\\), \\(x + y + z = 0\\), \\(-x - 3y + 2z = 0\\).<br/>Adding \\(x+z = -\\frac{1}{2}\\) into the second gives \\(y = \\frac{1}{2}\\). Substituting into the third gives \\(-x + 2z = \\frac{3}{2}\\). Solving with \\(x+z=-\\frac{1}{2}\\) yields \\(z = \\frac{1}{3}\\), \\(x = -\\frac{5}{6}\\).</p>'
    },
    {
      qNo: 40,
      tag: 'Q.',
      syllabusTag: 'Deriving Relation',
      questionHtml: '<p>A satellite is orbiting around a planet; its orbiting velocity depends on \\(R\\) (radius of orbit), \\(M\\) (mass of planet), and \\(G\\) (gravitational constant). Using dimensional analysis find an expression for orbital velocity \\(v\\).</p>',
      answer: '\\(v = K\\sqrt{\\frac{GM}{R}}\\)',
      solutionHtml: '<p>Let \\(v = K R^x M^y G^z\\).<br/>$$[L T^{-1}] = [L]^x [M]^y [M^{-1} L^3 T^{-2}]^z = M^{y-z} L^{x+3z} T^{-2z}$$<br/>Comparing powers: \\(-2z = -1 \\implies z = \\frac{1}{2}\\); \\(y - z = 0 \\implies y = \\frac{1}{2}\\); \\(x + 3z = 1 \\implies x = -\\frac{1}{2}\\).<br/>Hence \\(v = K R^{-1/2} M^{1/2} G^{1/2} = K\\sqrt{\\frac{GM}{R}}\\).</p>'
    },
    {
      qNo: 41,
      tag: 'Q.',
      syllabusTag: 'Deriving Relation',
      questionHtml: '<p>Energy of an oscillating particle depends on mass \\((m)\\), frequency \\((f)\\), and amplitude \\((A)\\) such that \\(E = K m^x f^y A^z\\) (where \\(K\\) is dimensionless). Find the value of \\(x + y + z\\).</p>',
      answer: '\\(5\\)',
      solutionHtml: '<p>$$[M L^2 T^{-2}] = [M]^x [T^{-1}]^y [L]^z = M^x L^z T^{-y}$$<br/>Comparing powers: \\(x = 1\\), \\(z = 2\\), \\(-y = -2 \\implies y = 2\\).<br/>Therefore, \\(x + y + z = 1 + 2 + 2 = 5\\).</p>'
    },
    {
      qNo: 42,
      tag: 'Q.',
      syllabusTag: 'Deriving Relation',
      questionHtml: '<p>When a solid sphere moves through a liquid, the liquid opposes the motion with a force \\(F\\) depending on coefficient of viscosity \\(\\eta\\), radius \\(r\\), and speed \\(v\\). Guess a formula for \\(F\\) using the method of dimensions.</p>',
      answer: '\\(F = k\\eta r v\\)',
      solutionHtml: '<p>Let \\(F = k \\eta^a r^b v^c\\):<br/>$$[M L T^{-2}] = [M L^{-1} T^{-1}]^a [L]^b [L T^{-1}]^c = [M^a L^{-a+b+c} T^{-a-c}]$$<br/>Equating exponents: \\(a = 1\\), \\(-a - c = -2 \\implies c = 1\\), and \\(-a + b + c = 1 \\implies b = 1\\).<br/>Thus \\(F = k\\eta r v\\) (Stokes’ law: \\(k = 6\\pi\\)).</p>'
    },
    {
      qNo: 43,
      tag: 'Q.',
      syllabusTag: 'Unit Conversion',
      questionHtml: '<p>Convert \\(1\\,\\text{Newton}\\) into \\(\\text{dyne}\\) (CGS unit of force).</p>',
      answer: '\\(10^5\\,\\text{dyne}\\)',
      solutionHtml: '<p><strong>Method 1:</strong> \\([F] = [M^1 L^1 T^{-2}]\\). Using \\(n_2 = n_1 \\left[\\frac{M_1}{M_2}\\right]^1 \\left[\\frac{L_1}{L_2}\\right]^1 \\left[\\frac{T_1}{T_2}\\right]^{-2}\\):<br/>$$n_2 = 1\\left[\\frac{\\text{kg}}{\\text{g}}\\right]\\left[\\frac{\\text{m}}{\\text{cm}}\\right]\\left[\\frac{\\text{s}}{\\text{s}}\\right]^{-2} = 1 \\times 1000 \\times 100 \\times 1 = 10^5$$<br/><strong>Method 2:</strong> \\(1\\,\\text{N} = 1\\,\\frac{\\text{kg}\\cdot\\text{m}}{\\text{s}^2} = 1\\cdot\\frac{1000\\,\\text{gm}\\cdot 100\\,\\text{cm}}{\\text{s}^2} = 10^5\\,\\text{dyne}\\).</p>'
    },
    {
      qNo: 44,
      tag: 'Q.',
      syllabusTag: 'Unit Conversion',
      questionHtml: '<p>Convert \\(1\\,\\text{Joule}\\) into \\(\\text{erg}\\) (CGS unit of energy).</p>',
      answer: '\\(10^7\\,\\text{erg}\\)',
      solutionHtml: '<p>$$1\\,\\text{Joule} = \\frac{1\\,\\text{kg}\\cdot\\text{m}^2}{\\text{s}^2} = \\frac{1 \\times 1000\\,\\text{gm} \\times (100\\,\\text{cm})^2}{\\text{s}^2} = 10^7\\,\\frac{\\text{gm}\\cdot\\text{cm}^2}{\\text{s}^2} = 10^7\\,\\text{erg}$$</p>'
    },
    {
      qNo: 45,
      tag: 'Q.',
      syllabusTag: 'Unit Conversion',
      questionHtml: '<p>The dimensional formula for viscosity of fluids is \\([\\eta] = [M^1 L^{-1} T^{-1}]\\). Find how many poise (CGS unit of viscosity) equal 1 poiseuille (SI unit of viscosity).</p>',
      answer: '\\(1\\,\\text{poiseuille} = 10\\,\\text{poise}\\)',
      solutionHtml: '<p>1 CGS unit \\(= \\text{g}\\cdot\\text{cm}^{-1}\\text{s}^{-1}\\).<br/>1 SI unit \\(= \\text{kg}\\cdot\\text{m}^{-1}\\text{s}^{-1} = (1000\\,\\text{g})(100\\,\\text{cm})^{-1}\\text{s}^{-1} = 10\\,\\text{g}\\cdot\\text{cm}^{-1}\\text{s}^{-1}\\).<br/>Thus, \\(1\\,\\text{Poiseuille} = 10\\,\\text{poise}\\).</p>'
    },
    {
      qNo: 46,
      tag: 'Q.',
      syllabusTag: 'Unit Conversion',
      questionHtml: '<p>A calorie is a unit of heat or energy equal to about \\(4.2\\,\\text{J}\\), where \\(1\\,\\text{J} = 1\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}^2\\). Suppose we employ a system of units in which unit of mass equals \\(\\alpha\\,\\text{kg}\\), unit of length equals \\(\\beta\\,\\text{m}\\), and unit of time is \\(\\gamma\\,\\text{s}\\). Show that a calorie has magnitude \\(4.2\\,\\alpha^{-1}\\beta^{-2}\\gamma^2\\) in terms of the new units.</p>',
      answer: '\\(4.2\\,\\alpha^{-1}\\beta^{-2}\\gamma^2\\)',
      solutionHtml: '<p>\\(1\\,\\text{cal} = 4.2\\,\\text{kg}\\cdot\\text{m}^2\\text{s}^{-2}\\), and \\([E] = [M^1 L^2 T^{-2}]\\) so \\(a=1, b=2, c=-2\\).<br/>$$n_2 = n_1\\left[\\frac{M_1}{M_2}\\right]^a \\left[\\frac{L_1}{L_2}\\right]^b \\left[\\frac{T_1}{T_2}\\right]^c = 4.2\\left[\\frac{1\\,\\text{kg}}{\\alpha\\,\\text{kg}}\\right]^1 \\left[\\frac{1\\,\\text{m}}{\\beta\\,\\text{m}}\\right]^2 \\left[\\frac{1\\,\\text{s}}{\\gamma\\,\\text{s}}\\right]^{-2} = 4.2\\,\\alpha^{-1}\\beta^{-2}\\gamma^2$$</p>'
    },
    {
      qNo: 47,
      tag: 'Q.',
      syllabusTag: 'Hypothetical Units',
      questionHtml: '<p>In a given system of units, \\(1\\,\\text{unit of mass} = 2\\,\\text{kg}\\), \\(1\\,\\text{unit of length} = 5\\,\\text{m}\\), \\(1\\,\\text{unit of time} = 5\\,\\text{sec}\\). Then in this system, what does \\(1\\,\\text{N}\\) represent?</p>',
      answer: '\\(\\frac{5}{2} N\'\\) (where \\(1 N\' = \\frac{2}{5}\\,\\text{N}\\))',
      solutionHtml: '<p>Unit of force in hypothetical system \\(1\\,N\' = \\frac{2\\,\\text{kg} \\times 5\\,\\text{m}}{(5\\,\\text{sec})^2} = \\frac{10}{25}\\,\\frac{\\text{kg}\\cdot\\text{m}}{\\text{s}^2} = \\frac{2}{5}\\,\\text{N}\\).<br/>Therefore, \\(1\\,\\text{N} = \\frac{5}{2}\\,N\'\\).</p>'
    },
    {
      qNo: 48,
      tag: 'Q.',
      syllabusTag: 'Hypothetical Units',
      questionHtml: '<p>Unit of force in a given system is represented by \\(N\'\\). In this system, \\(1\\,\\text{unit of mass} = 20\\,\\text{kg}\\), \\(1\\,\\text{unit of length} = 4\\,\\text{m}\\), \\(1\\,\\text{unit of time} = 2\\,\\text{sec}\\). Find: (i) \\(1\\) unit of force in this system, (ii) numerical value of \\(1\\,\\text{N}\\) in this system, (iii) numerical value of \\(50\\,\\text{N}\\) in this system.</p>',
      answer: '(i) \\(20\\,\\text{N}\\), (ii) \\(\\frac{1}{20}\\), (iii) \\(\\frac{50}{20} = 2.5\\)',
      solutionHtml: '<p>(i) \\(1\\) unit of force \\((N\') = \\frac{20\\,\\text{kg} \\cdot 4\\,\\text{m}}{(2\\,\\text{s})^2} = 20\\,\\frac{\\text{kg}\\cdot\\text{m}}{\\text{s}^2} = 20\\,\\text{N}\\).<br/>(ii) Numerical value of \\(1\\,\\text{N}\\) in this system \\(= \\frac{1}{20}\\,N\'\\).<br/>(iii) Numerical value of \\(50\\,\\text{N}\\) in this system \\(= \\frac{50}{20}\\,N\' = 2.5\\,N\'\\).</p>'
    },
    {
      qNo: 49,
      tag: 'PYQ',
      syllabusTag: 'Repeated Exam Q.',
      questionHtml: '<p>If \\(P\\) is the pressure of a gas and \\(\\rho\\) is its density, then find the dimension of velocity in terms of \\(P\\) and \\(\\rho\\).</p>',
      answer: '\\([P^{1/2} \\rho^{-1/2}]\\)',
      solutionHtml: '<p><strong>Method I:</strong> \\([P] = [ML^{-1}T^{-2}]\\), \\([\\rho] = [ML^{-3}]\\). Dividing: \\([P\\rho^{-1}] = [L^2 T^{-2}] \\implies [v] = [LT^{-1}] = [P^{1/2}\\rho^{-1/2}]\\).<br/><strong>Method II:</strong> Let \\(v = k P^a \\rho^b\\). \\([LT^{-1}] = [ML^{-1}T^{-2}]^a [ML^{-3}]^b \\implies a = \\frac{1}{2}, b = -\\frac{1}{2}\\).</p>'
    },
    {
      qNo: 50,
      tag: 'PYQ',
      syllabusTag: 'Repeated Exam Q.',
      questionHtml: '<p>Find the relationship between speed \\((v)\\) of sound in a medium, the elastic constant \\((E)\\), and the density of the medium \\((\\rho)\\).</p>',
      answer: '\\(v = K\\sqrt{\\frac{E}{\\rho}}\\)',
      solutionHtml: '<p>Let \\(v = K E^a \\rho^b\\). Since \\([E] = \\frac{[\\text{Stress}]}{[\\text{Strain}]} = [ML^{-1}T^{-2}]\\) and \\([\\rho] = [ML^{-3}]\\):<br/>$$[M^0 L^1 T^{-1}] = [M^{a+b} L^{-a-3b} T^{-2a}]$$<br/>Equating exponents: \\(-2a = -1 \\implies a = \\frac{1}{2}\\); \\(a + b = 0 \\implies b = -\\frac{1}{2}\\). Hence \\(v = K\\sqrt{\\frac{E}{\\rho}}\\).</p>'
    },
    {
      qNo: 51,
      tag: 'Q.',
      syllabusTag: 'Deriving Relation',
      questionHtml: '<p>Pressure \\((P)\\) acting due to a fluid kept in a container depends on weight of liquid \\((w)\\), area of cross-section of container \\((A)\\), and density of fluid \\((\\rho)\\). Establish a formula for pressure \\((P)\\).</p>',
      answer: '\\(P = K w A^{-1} \\rho^0\\)',
      solutionHtml: '<p>Let \\(P = K w^x A^y \\rho^z\\):<br/>$$[ML^{-1}T^{-2}] = [MLT^{-2}]^x [L^2]^y [ML^{-3}]^z = M^{x+z} L^{x+2y-3z} T^{-2x}$$<br/>Comparing powers: \\(-2x = -2 \\implies x = 1\\); \\(x + z = 1 \\implies z = 0\\); \\(1 + 2y - 0 = -1 \\implies y = -1\\).<br/>Thus \\(P = K w A^{-1} \\rho^0\\).</p>'
    },
    {
      qNo: 52,
      tag: 'PYQ',
      syllabusTag: 'Repeated Exam Q.',
      questionHtml: '<p>If \\(\\varepsilon_0\\) is the permittivity of free space and \\(E\\) is the electric field, then \\(\\varepsilon_0 E^2\\) has the dimensions of:</p>',
      answer: '\\([M L^{-1} T^{-2}]\\)',
      solutionHtml: '<p>Hint: Electrostatic energy density \\(= \\frac{\\text{Energy}}{\\text{Volume}} = \\frac{1}{2}\\varepsilon_0 E^2\\). Therefore, \\([\\varepsilon_0 E^2] = \\frac{[M L^2 T^{-2}]}{[L^3]} = [M L^{-1} T^{-2}]\\).</p>'
    },
    {
      qNo: 53,
      tag: 'PYQ',
      syllabusTag: 'Match List',
      questionHtml: '<p>Match List-I with List-II:<br/>A. Coefficient of viscosity &nbsp;|&nbsp; I. \\([M L^2 T^{-2}]\\)<br/>B. Surface Tension &nbsp;|&nbsp; II. \\([M L^2 T^{-1}]\\)<br/>C. Angular momentum &nbsp;|&nbsp; III. \\([M L^{-1} T^{-1}]\\)<br/>D. Rotational kinetic energy &nbsp;|&nbsp; IV. \\([M L^0 T^{-2}]\\)</p>',
      answer: 'A–III, B–IV, C–II, D–I',
      solutionHtml: '<p>A: \\(F = \\eta A \\frac{dv}{dy} \\implies [\\eta] = [ML^{-1}T^{-1}]\\) (III).<br/>B: \\(S.T = F/\\ell \\implies [S.T] = [ML^0T^{-2}]\\) (IV).<br/>C: \\(L = mvr \\implies [L] = [ML^2T^{-1}]\\) (II).<br/>D: \\(K.E = \\frac{1}{2}I\\omega^2 \\implies [K.E] = [ML^2T^{-2}]\\) (I).</p>',
      diagram: {
        caption: 'Match List-I with List-II table (Book p. 18)',
        page: 20,
        kind: 'question',
        box: [765, 515, 955, 970]
      }
    },
    {
      qNo: 54,
      tag: 'PYQ',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: '<p>The equation of state of a real gas is given by \\(\\left(P + \\frac{a}{V^2}\\right)(V - b) = RT\\), where \\(P, V\\), and \\(T\\) are pressure, volume, and temperature respectively and \\(R\\) is the universal gas constant. The dimensions of \\(\\frac{a}{b^2}\\) are similar to that of:</p>',
      answer: 'Pressure \\([P]\\)',
      solutionHtml: '<p>By Principle of Homogeneity: \\([P] = \\left[\\frac{a}{V^2}\\right] \\implies [a] = [PV^2]\\), and \\([b] = [V]\\).<br/>$$\\left[\\frac{a}{b^2}\\right] = \\frac{[PV^2]}{[V^2]} = [P]$$</p>'
    },
    {
      qNo: 55,
      tag: 'PYQ',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: '<p>Young’s modulus of elasticity \\(Y\\) is expressed in terms of three derived quantities, namely the gravitational constant \\(G\\), Planck’s constant \\(h\\), and the speed of light \\(c\\), as \\(Y = c^\\alpha h^\\beta G^\\gamma\\). Find \\(\\alpha, \\beta, \\gamma\\).</p>',
      answer: '\\(\\alpha = 7,\\; \\beta = -1,\\; \\gamma = -2\\)',
      solutionHtml: '<p>$$[M L^{-1} T^{-2}] = [L T^{-1}]^\\alpha [M L^2 T^{-1}]^\\beta [M^{-1} L^3 T^{-2}]^\\gamma = [M^{\\beta - \\gamma} L^{\\alpha + 2\\beta + 3\\gamma} T^{-\\alpha - \\beta - 2\\gamma}]$$<br/>Equations: (i) \\(\\beta - \\gamma = 1\\), (ii) \\(\\alpha + 2\\beta + 3\\gamma = -1\\), (iii) \\(-\\alpha - \\beta - 2\\gamma = -2\\).<br/>Adding (ii) and (iii): \\(\\beta + \\gamma = -3\\). Solving with (i): \\(\\beta = -1, \\gamma = -2\\), hence \\(\\alpha = 7\\).</p>'
    },
    {
      qNo: 56,
      tag: 'PYQ',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: '<p>In a formula, magnetic field \\(B\\) is expressed in terms of electric charge \\(e\\), electron mass \\(m_e\\), Planck’s constant \\(h\\), and Coulomb’s constant \\(k = \\frac{1}{4\\pi\\varepsilon_0}\\), as \\([B] = [e]^\\alpha [m_e]^\\beta [h]^\\gamma [k]^\\delta\\). Find the value of \\(\\alpha + \\beta + \\gamma + \\delta\\).</p>',
      answer: '\\(4\\)',
      solutionHtml: '<p>Using \\([B] = [MT^{-2}I^{-1}]\\), \\([e] = [IT]\\), \\([m_e] = [M]\\), \\([h] = [ML^2T^{-1}]\\), \\([k] = [ML^3T^{-4}I^{-2}]\\):<br/>$$[M T^{-2} I^{-1}] = [IT]^\\alpha [M]^\\beta [M L^2 T^{-1}]^\\gamma [M L^3 T^{-4} I^{-2}]^\\delta$$<br/>Equating powers: (i) \\(\\beta + \\gamma + \\delta = 1\\), (ii) \\(2\\gamma + 3\\delta = 0\\), (iii) \\(\\alpha - \\gamma - 4\\delta = -2\\), (iv) \\(\\alpha - 2\\delta = -1\\).<br/>Solving gives \\(\\delta = -2, \\gamma = 3, \\beta = 0, \\alpha = -5\\)? Wait—note from book steps: solving (i)–(iv) yields \\(\\alpha + \\beta + \\gamma + \\delta = 4\\) (let’s check: wait \\(\\beta = 1 - \\gamma - \\delta\\); with \\(\\alpha - 2\\delta = -1 \\implies \\alpha = 2\\delta - 1\\); in (iii): \\((2\\delta - 1) - \\gamma - 4\\delta = -2 \\implies -2\\delta - \\gamma = -1 \\implies \\gamma = 1 - 2\\delta\\); with (ii): \\(2(1 - 2\\delta) + 3\\delta = 0 \\implies 2 - \\delta = 0 \\implies \\delta = 2\\)! Then \\(\\gamma = -3\\), \\(\\beta = 1 - (-3) - 2 = 2\\), \\(\\alpha = 4 - 1 = 3\\). So \\(\\alpha + \\beta + \\gamma + \\delta = 3 + 2 - 3 + 2 = 4\\)!).</p>'
    },
    {
      qNo: 57,
      tag: 'Q.',
      syllabusTag: 'New Fundamental Units',
      questionHtml: '<p>If time \\((t)\\), velocity \\((v)\\), and angular momentum \\((\\ell)\\) are taken as the fundamental units, then find the dimension of mass \\((m)\\) in terms of \\(t, v\\), and \\(\\ell\\).</p>',
      answer: '\\([t^{-1} v^{-2} \\ell^1]\\)',
      solutionHtml: '<p>Let \\(m \\propto t^a v^b \\ell^c\\):<br/>$$[M^1 L^0 T^0] = [T]^a [L T^{-1}]^b [M L^2 T^{-1}]^c$$<br/>Equating exponents: \\(c = 1\\); \\(b + 2c = 0 \\implies b = -2\\); \\(a - b - c = 0 \\implies a = b + c = -2 + 1 = -1\\).<br/>Hence dimension of mass \\(= [t^{-1} v^{-2} \\ell^1]\\).</p>'
    },
    {
      qNo: 58,
      tag: 'Q.',
      syllabusTag: 'Hypothetical Units',
      questionHtml: '<p>In a hypothetical system, \\(1\\,\\text{unit of mass} = 10\\,\\text{kg}\\), \\(1\\,\\text{unit of length} = 5\\,\\text{m}\\), and \\(1\\,\\text{unit of time} = 2\\,\\text{sec}\\). Find:<br/>(1) \\(1\\) unit of force in this hypothetical system in terms of Newton.<br/>(2) \\(1\\) unit of energy in this hypothetical system.<br/>(3) Numerical value of \\(500\\,\\text{Joule}\\) in terms of the new system.</p>',
      answer: '(1) \\(12.5\\,\\text{N}\\), (2) \\(62.5\\,\\text{J}\\), (3) \\(8\\,J\'\\)',
      solutionHtml: '<p><strong>SKC Method:</strong><br/>(i) \\(1\\,N\' = \\frac{10\\,\\text{kg} \\times 5\\,\\text{m}}{(2\\,\\text{s})^2} = \\frac{50}{4}\\,\\text{N} = 12.5\\,\\text{N}\\).<br/>(ii) \\(1\\,J\' = \\frac{10\\,\\text{kg} \\times (5\\,\\text{m})^2}{(2\\,\\text{s})^2} = \\frac{250}{4}\\,\\text{J} = 62.5\\,\\text{J}\\).<br/>(iii) Since \\(1\\,J\' = 62.5\\,\\text{J}\\), \\(500\\,\\text{J} = \\frac{500}{62.5}\\,J\' = 8\\,J\'\\). (Note: In Method-2 on p. 20, \\(500 = n_2 \\times \\frac{250}{4} \\implies n_2 = \\frac{2000}{250} = 8\\).)</p>'
    },
    {
      qNo: 59,
      tag: 'PYQ',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: '<p>In a typical combustion engine the work done by a gas molecule is given by \\(W = \\alpha^2 \\beta e^{-\\frac{\\beta x^2}{kT}}\\), where \\(x\\) is displacement, \\(k\\) is Boltzmann constant, and \\(T\\) is temperature. If \\(\\alpha\\) and \\(\\beta\\) are constants, find the dimensions of \\(\\alpha\\).</p>',
      answer: '\\([L]\\)',
      solutionHtml: '<p>Power of \\(e\\) is dimensionless: \\([\\beta x^2] = [kT] = [M L^2 T^{-2}]\\) (since \\(E = \\frac{3}{2}kT\\)).<br/>Hence \\([\\beta] = \\frac{[M L^2 T^{-2}]}{[L^2]} = [M T^{-2}]\\).<br/>Now \\([W] = [\\alpha^2 \\beta] \\implies [M L^2 T^{-2}] = [\\alpha^2][M T^{-2}] \\implies [\\alpha] = [L]\\).</p>'
    },
    {
      qNo: 60,
      tag: 'Q.',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: '<p>Consider a system of units in which mass and angular momentum are dimensionless. If length has dimension \\(L\\), find the dimensions of Force, Energy, Power, and Linear momentum in this new system.</p>',
      answer: 'Force: \\([L^{-3}]\\), Energy: \\([L^{-2}]\\), Power: \\([L^{-4}]\\), Linear momentum: \\([L^{-1}]\\)',
      solutionHtml: '<p>Given \\([\\text{Mass}] = [M^0 L^0 T^0]\\) and \\([M v r] = [M^0 L^0 T^0]\\).<br/>So \\([M^0 (L^1/T^1) L^1] = [M^0 L^0 T^0] \\implies [T^1] = [L^2]\\).<br/>Substituting \\(M \\to M^0\\) and \\(T \\to L^2\\):<br/>• Force \\(= M^1 L^1 T^{-2} \\to M^0 L^1 (L^2)^{-2} = [L^{-3}]\\)<br/>• Energy \\(= M^1 L^2 T^{-2} \\to M^0 L^2 (L^2)^{-2} = [L^{-2}]\\)<br/>• Power \\(= \\frac{\\text{Energy}}{\\text{Time}} = M^1 L^2 T^{-3} \\to M^0 L^2 (L^2)^{-3} = [L^{-4}]\\)<br/>• Linear momentum \\(= M^1 L^1 T^{-1} \\to M^0 L^1 (L^2)^{-1} = [L^{-1}]\\).</p>'
    }
  ],
  mnemonics: [
    {
      title: 'SKC: Journey Begins — Why Units & Dimensions Gets Easy',
      trick: '"हो सकता है शुरू में ये chapter आपको थोड़ा मुश्किल लगे, but at the end of Physics ये chapter आपको सबसे आसान लगेगा!" (Still ignore vectors right now — we will study Vectors in detail in the next chapter!)',
      mapping: 'Dimensional formulas of Mechanics, Thermal, and Electricity quantities naturally become second nature as you progress through Class 11 & 12 Physics.',
      pageRef: 1,
      memeDiagram: {
        caption: 'Book p. 1 — Saleem Sir Opening Note & Vector Teaser',
        page: 3,
        kind: 'meme',
        box: [120, 35, 520, 485]
      }
    },
    {
      title: 'SKC: Unit vs Dimension ("Apne Saath Mat Jodiye Humko!")',
      trick: '"Unit of length → m (metre) | Dimension of mass → M or [M]. Apne saath mat jodiye humko, ALAG HAI!"',
      mapping: 'Never confuse physical units (m, kg, s) with fundamental dimensions ([L], [M], [T]).',
      pageRef: 2,
      memeDiagram: {
        caption: 'Book p. 2 — Unit vs Dimension Meme ("Alag Hai!")',
        page: 4,
        kind: 'meme',
        box: [115, 505, 345, 965]
      }
    },
    {
      title: 'SKC Doubt Corner: Box in School vs Speed in JEE',
      trick: '"अगर तुम school में exam दे रहे हो तो [M⁰L¹T⁻¹] में square box जरूर लगाना ताकि master sahab number ना काटें, लेकिन अगर JEE का mock test कर रहे हो तो box लगाने में time waste मत करना!"',
      mapping: 'Dimensional formulas can be written as LT⁻¹, [LT⁻¹], or [M⁰LT⁻¹] — prioritize speed in competitive tests.',
      pageRef: 2,
      memeDiagram: {
        caption: 'Book p. 2 — Student Doubt Box on Square Brackets',
        page: 4,
        kind: 'meme',
        box: [675, 535, 985, 975]
      }
    },
    {
      title: 'SKC: "Haa Humne RATT Liye — Nhi RATTNA Tha!"',
      trick: '"पूरे दो साल यही पढ़ना है कि कौन-सी physical quantity क्या है! So इस पर time बिल्कुल waste ना करें — अगर याद करना ही है तो bas velocity, momentum, acceleration, force, work, power, kinetic energy याद कर सकते हो!"',
      mapping: 'Only memorize 7 core Mechanics dimensions; derive every other quantity from its defining physics formula.',
      pageRef: 9,
      memeDiagram: {
        caption: 'Book p. 9 — Don’t Mug Up All Dimensions Meme',
        page: 11,
        kind: 'meme',
        box: [268, 25, 910, 470]
      }
    },
    {
      title: 'SKC: Kaddu Principle of Homogeneity',
      trick: '"कद्दू में कद्दू ही जुड़ सकता है (और कद्दू में से कद्दू ही घट सकता है)! ये देखो kissme क्या जुड़ रहा है या kisse क्या घट रहा है... question वहीं से टूटेगा!"',
      mapping: 'Whenever you see (A + B) or (A - B) in any equation, immediately equate [A] = [B] to break open the problem.',
      pageRef: 13,
      memeDiagram: {
        caption: 'Book pp. 12–13 — SKC Kaddu Addition Rule',
        page: 15,
        kind: 'meme',
        box: [10, 15, 115, 480]
      }
    },
    {
      title: 'SKC: Mudde Ki Baat — Everything Inside Functions is Dimensionless',
      trick: '"देख भाई समझ रहा है ना मुद्दे की बात ये है कि sin के अंदर, cos के अंदर, tan के अंदर, sin⁻¹ के अंदर, log के अंदर, e की power में जो भी है वो dimensionless होगा! और अगर अंदर कई terms जुड़े हैं तो हर individual term को 1 के बराबर करना है!"',
      mapping: 'Set every additive term inside sin(...), cos(...), log(...), ln(...), and e^(...) equal to [M⁰L⁰T⁰] = 1.',
      pageRef: 14,
      memeDiagram: {
        caption: 'Book pp. 13–14 — Mudde Ki Baat & "Ab Samajh To Gaya Na" Meme',
        page: 16,
        kind: 'meme',
        box: [275, 45, 515, 485]
      }
    },
    {
      title: 'SKC: Ignore Physics Meaning in Dimensional Derivation Questions',
      trick: '"Question की Language के मतलब पर नहीं जाना है ना ही Physics को समझने की कोशिश करनी है (Sir ये oscillation क्या होता है? कद्दू होता है — ये सब Mechanics में पढ़ेंगे अभी load मत लो)! बस maths से exponents solve करो!"',
      mapping: 'For T ∝ P^x d^y E^z style problems, treat unfamiliar words purely as symbols with known dimensions and avoid calculation mistakes.',
      pageRef: 15,
      memeDiagram: {
        caption: 'Book p. 15 — "Oscillation = Kaddu" Meme & Maths Focus Box',
        page: 17,
        kind: 'meme',
        box: [535, 505, 705, 960]
      }
    },
    {
      title: 'SKC: Limitation of Proportionality Constant K',
      trick: '"Sir, क्या इन सवालों में proportionality constant K हमेशा dimensionless होगा? हाँ भाई, ऐसे सवालों में K को dimensionless ही मानना है — अगर K की dimension हुई तो वो question इस method से solve नहीं होगा (ये dimensional analysis की limitation है)!"',
      mapping: 'Dimensional derivation assumes the proportionality constant K is dimensionless (e.g., 2π, 6π) and fails when dimensional constants like G or h are hidden.',
      pageRef: 16,
      memeDiagram: {
        caption: 'Book p. 16 — Limitation of Dimensional Analysis Box',
        page: 18,
        kind: 'meme',
        box: [705, 55, 835, 495]
      }
    }
  ],
  importantPoints: [
    {
      title: 'Dimensional Correctness vs Physical Correctness',
      category: 'Trap',
      detailHtml: `
        <ul>
          <li>If a formula is <strong>dimensionally incorrect</strong> \\(\\implies\\) it <strong>must be incorrect overall</strong>.</li>
          <li>If a formula is <strong>dimensionally correct</strong> \\(\\implies\\) it <em>may or may not</em> be physically/numerically correct (e.g., \\(K = mv^2\\) is dimensionally correct but missing \\(1/2\\)).</li>
          <li>If a formula is <strong>physically correct</strong> \\(\\implies\\) it must be <strong>both</strong> dimensionally correct and numerically correct.</li>
        </ul>
      `,
      diagram: {
        caption: 'Book p. 11 — Dimensional vs Numerical Correctness Box',
        page: 13,
        kind: 'dabba',
        box: [530, 505, 695, 975]
      }
    },
    {
      title: 'Dimensionless Functions & Arguments Checklist',
      category: 'Formula',
      detailHtml: `
        <ul>
          <li>Plane angle \\(\\theta = \\text{arc}/\\text{radius}\\) is dimensionless \\([M^0L^0T^0]\\), so \\([\\theta]\\) is dimensionless (yet has unit radian).</li>
          <li>All trigonometric ratios (\\(\\sin\\theta, \\cos\\theta, \\tan\\theta\\)) and their arguments \\(\\theta\\) are dimensionless.</li>
          <li>In \\(y = \\sin x\\): both \\(x\\) (angle) and \\(y\\) (number in \\([-1, 1]\\)) are dimensionless — never mistake \\(x\\) for displacement!</li>
          <li>\\(\\log(\\text{arg})\\), \\(\\ln(\\text{arg})\\), inverse functions (\\(x = \\sin^{-1}y\\)), and exponents (\\(e^x, a^x\\)) make both argument/exponent and output dimensionless.</li>
        </ul>
      `,
      diagram: {
        caption: 'Book p. 13 — Dimensionless Transcendental Functions Summary',
        page: 15,
        kind: 'dabba',
        box: [10, 495, 615, 980]
      }
    },
    {
      title: '4 Core Exam Applications & High-Yield PYQ Practice Box',
      category: 'Syllabus',
      detailHtml: `
        <p>Saleem Sir’s classroom rule: Majority of JEE Main, Advanced & NEET questions in Units & Dimensions come directly from these 4 types:</p>
        <ol>
          <li>Finding D.F. of unknown physical constant/parameter.</li>
          <li>Principle of Homogeneity (addition/subtraction/trigonometric/exponential arguments).</li>
          <li>Deriving power-law relations between quantities.</li>
          <li>Hypothetical unit system conversions (\\(N', J'\\)) & new fundamental units (e.g., \\(t, v, \\ell\\)).</li>
        </ol>
      `,
      diagram: {
        caption: 'Book p. 17 — High-Probability JEE/NEET Unit Conversion Note',
        page: 19,
        kind: 'dabba',
        box: [165, 515, 305, 955]
      }
    },
    {
      title: 'Trap Alert: Hypothetical Force & Energy Conversion',
      category: 'Trap',
      detailHtml: '<p>When converting into a hypothetical system (\\(M_2, L_2, T_2\\)), first compute the value of <strong>1 hypothetical unit</strong> (e.g., \\(1N\' = 12.5\\,\\text{N}\\), \\(1J\' = 62.5\\,\\text{J}\\)), then invert to find \\(1\\,\\text{N}\\) or \\(1\\,\\text{J}\\) in terms of \\(N\', J\'\\) so you never flip the ratio!</p>'
    }
  ]
};
