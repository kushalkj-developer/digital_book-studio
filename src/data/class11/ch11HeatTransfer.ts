import { Chapter } from '../../types/book';

export const ch11HeatTransfer: Chapter = {
  id: 'ch11-heat-transfer',
  number: 11,
  title: 'Thermal Expansion & Heat Transfer',
  bookPageRange: 'pp. 278–309',
  pdfPageStart: 11,
  notes: [
    {
      heading: '1. Thermal Expansion (Linear, Areal, Volume) & Applications',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>When temperature increases by \\(\\Delta\\theta\\):</p>
        <ul>
          <li><strong>Linear Expansion:</strong> \\(\\Delta l = l_0\\alpha\\Delta\\theta\\), \\(l_f = l_0(1 + \\alpha\\Delta\\theta)\\).</li>
          <li><strong>Areal Expansion:</strong> \\(\\Delta A = A_0\\beta\\Delta\\theta\\), \\(\\beta = \\alpha_x + \\alpha_y\\).</li>
          <li><strong>Volume Expansion:</strong> \\(\\Delta V = V_0\\gamma\\Delta\\theta\\), \\(\\gamma = \\alpha_x + \\alpha_y + \\alpha_z\\).</li>
          <li><strong>Isotropic Material:</strong> \\(\\beta = 2\\alpha,\\; \\gamma = 3\\alpha \\implies \\alpha : \\beta : \\gamma = 1 : 2 : 3\\).</li>
          <li><strong>Variation of Density:</strong> \\(\\rho = \\dfrac{\\rho_0}{1 + \\gamma\\Delta T} \\approx \\rho_0(1 - \\gamma\\Delta T)\\).</li>
          <li><strong>Simple Pendulum Time Loss:</strong> \\(\\dfrac{\\Delta T}{T_i} = \\dfrac{1}{2}\\alpha\\Delta\\theta\\) (time lost per second if heated).</li>
          <li><strong>Apparent Liquid Expansion in Beaker:</strong> \\(\\gamma_{\\text{app}} = \\gamma_L - \\gamma_b = \\gamma_L - 3\\alpha\\).</li>
          <li><strong>Bimetallic Strip:</strong> Brass (\\(\\alpha_1\\)) &amp; Steel (\\(\\alpha_2\\)) bonded strips bend with larger-\\(\\alpha\\) metal on the convex outer arc upon heating.</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Linear, Areal & Volume Expansion Summary (PDF p. 11)',
          page: 11,
          box: [460, 505, 985, 985],
          kind: 'theory',
        },
        {
          caption: 'Pendulum time loss, liquid overflow & bimetallic strip (PDF p. 13–15)',
          page: 13,
          box: [10, 10, 595, 495],
          kind: 'theory',
        },
      ],
    },
    {
      heading: '2. Calorimetry, Latent Heat & Heating Curve',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Sensible Heat:</strong> \\(\\Delta Q = mS\\Delta T\\) (or \\(nC\\Delta T\\)). Specific heats: \\(S_{\\text{water}} = 1\\text{ cal/g}\\cdot^\\circ\\text{C}\\), \\(S_{\\text{ice}} = 0.5\\text{ cal/g}\\cdot^\\circ\\text{C}\\), \\(S_{\\text{steam}} \\approx 0.46\\text{ cal/g}\\cdot^\\circ\\text{C}\\).</li>
          <li><strong>Water Equivalent:</strong> \\(m_w = \\dfrac{m_b S_b}{S_w} = m_b S_b\\) (in grams when \\(S_w = 1\\)).</li>
          <li><strong>Latent Heat:</strong> \\(Q = mL\\) at constant temperature; for water: \\(L_f = 80\\text{ cal/g}\\), \\(L_v \\approx 540\\text{ cal/g}\\).</li>
          <li><strong>Mechanical Equivalent of Heat:</strong> \\(W = JH\\), where \\(J = 4.18\\text{ J/cal}\\).</li>
          <li><strong>Principle of Calorimetry:</strong> \\(\\sum \\Delta Q = 0\\) (heat lost = heat gained in an insulated system).</li>
          <li><strong>Heating Curve Slope:</strong> At constant power \\(P\\), \\(\\dfrac{dT}{dt} = \\dfrac{P}{mS}\\), so steeper slope means smaller specific heat (\\(\\theta_1 = \\theta_3 > \\theta_2\\) because \\(S_{\\text{water}} > S_{\\text{ice}} \\approx S_{\\text{steam}}\\)).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Calorimetry, Temperature Scales & Heating Curve (PDF p. 15, 19)',
          page: 19,
          box: [10, 505, 520, 985],
          kind: 'graph',
        },
      ],
    },
    {
      heading: '3. Conduction, Thermal Resistance & Growth of Ice on Lake',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Steady-State Heat Conduction:</strong></p>
        $$H = \\frac{dQ}{dt} = \\frac{KA\\Delta T}{l} = -KA\\frac{dT}{dx} = \\frac{\\Delta T}{R_{\\text{th}}}, \\qquad R_{\\text{th}} = \\frac{l}{KA}$$
        <ul>
          <li><strong>Series Combination:</strong> \\(R_{\\text{eq}} = R_1 + R_2 + \\dots\\); \\(K_{\\text{eq}} = \\dfrac{\\sum d_i}{\\sum (d_i / K_i)}\\).</li>
          <li><strong>Parallel Combination:</strong> \\(\\dfrac{1}{R_{\\text{eq}}} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} + \\dots\\); \\(K_{\\text{eq}} = \\dfrac{\\sum K_i A_i}{\\sum A_i}\\).</li>
          <li><strong>Hollow Sphere (Radial):</strong> \\(R_{\\text{eq}} = \\dfrac{R_2 - R_1}{4\\pi K R_1 R_2}\\).</li>
          <li><strong>Hollow Cylinder (Radial):</strong> \\(R_{\\text{eq}} = \\dfrac{1}{2\\pi K l}\\ln\\left(\\dfrac{R_2}{R_1}\\right)\\).</li>
          <li><strong>Truncated Cone (\\(r_1 \\to r_2\\)):</strong> \\(R_{\\text{eq}} = \\dfrac{l}{K\\pi r_1 r_2}\\).</li>
          <li><strong>Growth of Ice on Lake (air at \\(-T^\\circ\\text{C}\\)):</strong> Time to grow from \\(0\\) to thickness \\(y\\): \\(t = \\dfrac{\\rho L}{2KT}y^2\\), and from \\(y_1\\) to \\(y_2\\): \\(t = \\dfrac{\\rho L}{2KT}(y_2^2 - y_1^2)\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Thermal Resistance Analogy & Conduction Formulas (PDF p. 24)',
          page: 24,
          box: [10, 10, 960, 985],
          kind: 'theory',
        },
        {
          caption: 'Radial conduction in sphere, cylinder & cone (PDF p. 28)',
          page: 28,
          box: [10, 10, 960, 985],
          kind: 'theory',
        },
        {
          caption: 'Growth of Ice on a Lake derivation (PDF p. 31)',
          page: 31,
          box: [10, 505, 680, 985],
          kind: 'theory',
        },
      ],
    },
    {
      heading: '4. Radiation, Stefan–Boltzmann Law, Wien’s Law & Newton’s Cooling',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Stefan–Boltzmann Law:</strong> Net radiated power by a body at Kelvin temperature \\(T\\) in surroundings \\(T_s\\):
            $$\\left(\\frac{dQ}{dt}\\right)_{\\text{net}} = e\\sigma A(T^4 - T_s^4), \\qquad \\sigma = 5.67\\times 10^{-8}\\text{ W/m}^2\\text{K}^4$$
            Rate of cooling: \\(-\\dfrac{dT}{dt} = \\dfrac{eA\\sigma(T^4 - T_s^4)}{mS}\\).
          </li>
          <li><strong>Kirchhoff’s Law:</strong> \\(\\dfrac{E(\\text{body})}{a(\\text{body})} = E(\\text{black body}) \\implies e = a\\) (good absorbers are good emitters; for black body \\(a = e = 1\\)).</li>
          <li><strong>Wien’s Displacement Law:</strong> \\(\\lambda_m T = b = 2.9\\times 10^{-3}\\text{ m}\\cdot\\text{K}\\) (area under \\(E_\\lambda\\text{–}\\lambda\\) curve \\(= \\int E_\\lambda\\,d\\lambda \\propto T^4\\)).</li>
          <li><strong>Newton’s Law of Cooling (JEE Adv / Mains):</strong> For small temperature excess:
            $$\\frac{dT}{dt} = -k(T - T_0) \\implies T_f - T_0 = (T_i - T_0)e^{-kt}$$
            Average approximation: \\(\\dfrac{T_i - T_f}{t} = k\\left(\\dfrac{T_i + T_f}{2} - T_0\\right)\\).
          </li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Stefan–Boltzmann Law & Rate of Cooling (PDF p. 32)',
          page: 32,
          box: [220, 505, 760, 985],
          kind: 'theory',
        },
        {
          caption: 'Blackbody Spectrum & Wien’s Displacement Law (PDF p. 34)',
          page: 34,
          box: [10, 505, 700, 985],
          kind: 'graph',
        },
      ],
    },
  ],
  questions: [
    {
      qNo: 1,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Estimate the time lost or gained in a week by a steel pendulum clock (\\(\\alpha = 12\\times 10^{-6}\\text{ }^\\circ\\text{C}^{-1}\\)) correct at \\(15^\\circ\\text{C}\\) when atmospheric temperature rises to \\(40^\\circ\\text{C}\\).',
      diagram: {
        caption: 'Pendulum clock time loss calculation (PDF p. 13)',
        page: 13,
        box: [650, 10, 985, 985],
        kind: 'question',
      },
      answer: 'Time lost \\(= 90.72\\text{ s}\\) per week',
      solutionHtml: `
        <p>\\(\\Delta\\theta = 40 - 15 = 25^\\circ\\text{C}\\). Time lost per second \\(= \\frac{1}{2}\\alpha\\Delta\\theta = \\frac{1}{2}(12\\times 10^{-6})(25) = 150\\times 10^{-6}\\text{ s/s}\\). Over 1 week (\\(7\\times 86400\\text{ s}\\)): \\(150\\times 10^{-6}\\times 604800 = 90.72\\text{ s}\\).</p>
      `,
    },
    {
      qNo: 2,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'In a container of negligible heat capacity, \\(200\\text{ g}\\) ice at \\(0^\\circ\\text{C}\\) and \\(100\\text{ g}\\) steam at \\(100^\\circ\\text{C}\\) are added to \\(200\\text{ g}\\) water at \\(55^\\circ\\text{C}\\). Find (a) final temperature, (b) total water mass, and (c) steam left.',
      diagram: {
        caption: 'Three-phase calorimetry mixture problem (PDF p. 20)',
        page: 20,
        box: [360, 505, 985, 985],
        kind: 'question',
      },
      answer: '(a) \\(100^\\circ\\text{C}\\); (b) \\(483.3\\text{ g}\\) water; (c) \\(16.7\\text{ g}\\) steam left',
      solutionHtml: `
        <p>Heat needed to bring ice + water to \\(100^\\circ\\text{C}\\): \\((200\\times 80 + 200\\times 1\\times 100) + (200\\times 1\\times 45) = 45000\\text{ cal}\\). Steam condensed \\(= \\frac{45000}{540} = 83.3\\text{ g}\\). Hence \\(T_f = 100^\\circ\\text{C}\\), total water \\(= 483.3\\text{ g}\\), steam remaining \\(= 16.7\\text{ g}\\).</p>
      `,
    },
    {
      qNo: 3,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find the junction temperature \\(T\'\\) and net heat current \\(dQ/dt\\) through rod (1) when a rod \\((L, K, A)\\) at \\(100^\\circ\\text{C}\\) meets three parallel rods \\((L, K/4, A)\\), \\((L, K/8, 2A)\\), and \\((L, K/2, A)\\) held at \\(0^\\circ\\text{C}\\).',
      diagram: {
        caption: 'Thermal circuit equivalent problem (PDF p. 26)',
        page: 26,
        box: [240, 505, 810, 985],
        kind: 'question',
      },
      answer: '\\(T\' = 50^\\circ\\text{C}\\), \\(\\dfrac{dQ}{dt} = \\dfrac{50KA}{L}\\)',
      solutionHtml: `
        <p>Let \\(R = \\frac{L}{KA}\\). The three parallel branches have resistances \\(4R, 4R, 2R\\), giving \\(R_{\\text{parallel}} = R\\). Thus \\(R_{\\text{total}} = 2R\\), heat current \\(= \\frac{100}{2R} = \\frac{50KA}{L}\\), and junction \\(T\' = 50^\\circ\\text{C}\\).</p>
      `,
    },
    {
      qNo: 4,
      tag: 'PYQ',
      syllabusTag: 'JEE Adv 2015',
      questionHtml: 'Two spherical stars A and B emit blackbody radiation. Radius of A is \\(400\\) times that of B and A emits \\(10^4\\) times the power emitted from B. Find the ratio \\(\\lambda_A / \\lambda_B\\) of their peak wavelengths.',
      diagram: {
        caption: 'JEE Adv 2015 Stefan–Wien star problem (PDF p. 35)',
        page: 35,
        box: [720, 10, 985, 985],
        kind: 'question',
      },
      answer: '\\(\\dfrac{\\lambda_A}{\\lambda_B} = 2\\)',
      solutionHtml: `
        <p>\\(\\frac{P_A}{P_B} = \\left(\\frac{r_A}{r_B}\\right)^2 \\left(\\frac{T_A}{T_B}\\right)^4 \\implies 10^4 = 400^2 \\left(\\frac{T_A}{T_B}\\right)^4 \\implies \\frac{T_A}{T_B} = \\frac{1}{2}\\). By Wien’s law, \\(\\frac{\\lambda_A}{\\lambda_B} = \\frac{T_B}{T_A} = 2\\).</p>
      `,
    },
    {
      qNo: 5,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A metal rod AB of length \\(10x\\) has end A in ice at \\(0^\\circ\\text{C}\\) and end B in boiling water at \\(100^\\circ\\text{C}\\). A point P at distance \\(\\lambda x\\) from A is maintained at \\(400^\\circ\\text{C}\\) so equal masses of ice melt and water evaporate per unit time (\\(L_f = 80\\text{ cal/g}, L_v = 540\\text{ cal/g}\\)). Find \\(\\lambda\\).',
      diagram: {
        caption: 'Steady-state rod with melting ice & boiling water (PDF p. 42)',
        page: 42,
        box: [110, 10, 560, 495],
        kind: 'question',
      },
      answer: '\\(\\lambda = 9\\)',
      solutionHtml: `
        <p>Equate \\(\\frac{dm_1}{dt} = \\frac{dm_2}{dt}\\): \\(\\frac{400}{80\\lambda x} = \\frac{300}{540(10-\\lambda)x} \\implies \\frac{5}{\\lambda} = \\frac{5}{9(10-\\lambda)} \\implies \\lambda = 9\\).</p>
      `,
    },
    {
      qNo: 6,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A beaker of boiled water cools from \\(80^\\circ\\text{C}\\) to \\(40^\\circ\\text{C}\\) in \\(6\\text{ min}\\) in surroundings at \\(20^\\circ\\text{C}\\). Find the time taken to cool from \\(40^\\circ\\text{C}\\) to \\(30^\\circ\\text{C}\\).',
      diagram: {
        caption: 'Exact Newton’s Law of Cooling problem (PDF p. 42–43)',
        page: 43,
        box: [10, 10, 480, 495],
        kind: 'question',
      },
      answer: '\\(t = 3.79\\text{ minutes}\\)',
      solutionHtml: `
        <p>Using exact integration: \\(6 = \\frac{2.3026}{K}\\log_{10}\\left(\\frac{60}{20}\\right)\\) and \\(t = \\frac{2.3026}{K}\\log_{10}\\left(\\frac{20}{10}\\right)\\). Dividing gives \\(t = 6\\cdot\\frac{\\log_{10}2}{\\log_{10}3} \\approx 3.79\\text{ min}\\).</p>
      `,
    },
  ],
  mnemonics: [
    {
      title: '#SKC: Rod Hatao, Taar Banao (Thermal Resistance Trick)',
      trick: 'Conduction ke mushkil sawal solve karne ke liye har rod ko electrical resistance R = l/(KA) se replace kar do aur temperature ko Voltage maan lo!',
      mapping: 'Apply series/parallel resistor rules and Kirchhoff’s junction rule (sum of (T - T_i)/R_i = 0) to get any junction temperature in seconds.',
      pageRef: 24,
      memeDiagram: {
        caption: '#SKC Rod Hatao Taar Banao trick (PDF p. 24)',
        page: 24,
        box: [10, 505, 310, 985],
        kind: 'meme',
      },
    },
    {
      title: '#SKC: Dubki Method / Linear Temperature Drop',
      trick: 'Single uniform rod me 10 m me 100°C drop matlab 1 m me 10°C drop — bina integration direct unitary method lagao!',
      mapping: 'For a single uniform rod at steady state with constant K and A, temperature varies linearly with position x.',
      pageRef: 22,
      memeDiagram: {
        caption: '#SKC Unitary temperature drop shortcut (PDF p. 22)',
        page: 22,
        box: [380, 10, 580, 495],
        kind: 'meme',
      },
    },
    {
      title: '#SKC: Kelvin Reminder in Radiation',
      trick: 'Stefan-Boltzmann Law me T aur T_s hamesha KELVIN me put karna — °C me put kiya toh answer galat pakka!',
      mapping: 'Convert °C to K (+273) whenever computing T⁴ - T_s⁴ or Wien’s λ_m T = b.',
      pageRef: 32,
      memeDiagram: {
        caption: 'Kelvin warning in Stefan-Boltzmann Law (PDF p. 32)',
        page: 32,
        box: [840, 505, 985, 985],
        kind: 'meme',
      },
    },
  ],
  importantPoints: [
    {
      title: '#काम का डब्बा: Thermal Expansion Master Formulas',
      category: 'Formula',
      syllabusTag: 'JEE Main & Adv',
      detailHtml: `
        <p>Linear: \\(l_f = l_0(1 + \\alpha\\Delta\\theta)\\); Areal: \\(A_f = A_0(1 + \\beta\\Delta\\theta)\\); Volume: \\(V_f = V_0(1 + \\gamma\\Delta\\theta)\\); Isotropic ratio \\(\\alpha : \\beta : \\gamma = 1 : 2 : 3\\).</p>
      `,
      diagram: {
        caption: 'Thermal expansion formula box (PDF p. 11)',
        page: 11,
        box: [560, 505, 960, 985],
        kind: 'dabba',
      },
    },
    {
      title: '#काम का डब्बा: Conduction & Stefan Rate of Cooling',
      category: 'Kaam Ka Dabba',
      syllabusTag: 'JEE Main & Adv',
      detailHtml: `
        <p>Conduction rate: \\(\\dfrac{dQ}{dt} = \\dfrac{KA\\Delta T}{l}\\). Radiation rate of cooling: \\(-\\dfrac{dT}{dt} = \\dfrac{eA\\sigma(T^4 - T_s^4)}{mS}\\).</p>
      `,
      diagram: {
        caption: 'Rate of cooling Very Important box (PDF p. 32)',
        page: 32,
        box: [520, 505, 760, 985],
        kind: 'dabba',
      },
    },
  ],
};
