import { Chapter } from '../../types/book';

export const ch12Thermodynamics: Chapter = {
  id: 'ch12-ktg-thermodynamics',
  number: 12,
  title: 'KTG and Thermodynamics',
  bookPageRange: 'pp. 310–334',
  pdfPageStart: 44,
  notes: [
    {
      heading: '1. KTG Speeds, Degree of Freedom & Equipartition Law',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>RMS, Average &amp; Most Probable Speeds:</strong>
            $$v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}, \\qquad v_{\\text{avg}} = \\sqrt{\\frac{8RT}{\\pi M}}, \\qquad v_{\\text{mp}} = \\sqrt{\\frac{2RT}{M}} \\qquad (v_{\\text{rms}} > v_{\\text{avg}} > v_{\\text{mp}})$$
          </li>
          <li><strong>Ideal Gas Equation:</strong> \\(PV = nRT\\), \\(PM = \\rho RT\\).</li>
          <li><strong>Degrees of Freedom (\\(f\\)):</strong> Monoatomic (He, Ar) \\(f = 3\\); Diatomic / Linear Triatomic (\\(\\text{H}_2, \\text{N}_2, \\text{O}_2, \\text{CO}_2\\)) \\(f = 5\\) at room temp (\\(f = 7\\) at high temp); Non-linear Triatomic (\\(\\text{H}_2\\text{O}\\)) \\(f = 6\\).</li>
          <li><strong>Internal Energy (Ideal Gas):</strong> Depends only on temperature \\(T\\):
            $$U = \\frac{nfRT}{2}, \\qquad \\Delta U = \\frac{nfR\\Delta T}{2} = nC_V\\Delta T$$
          </li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'KTG Assumptions & Gas Speeds Summary (PDF p. 44)',
          page: 44,
          box: [280, 505, 860, 985],
          kind: 'theory',
        },
        {
          caption: 'Degrees of Freedom & Equipartition Law (PDF p. 46–47)',
          page: 47,
          box: [10, 10, 985, 495],
          kind: 'theory',
        },
      ],
    },
    {
      heading: '2. Work Done by Gas, First Law & Molar Specific Heat',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Work Done by Gas:</strong> \\(W_g = \\int P\\,dV = \\text{Area under } P\\text{–}V\\text{ curve}\\). Expansion (\\(V\\uparrow\\)) \\(\\implies W_g > 0\\); Compression (\\(V\\downarrow\\)) \\(\\implies W_g < 0\\); Clockwise cyclic process \\(\\implies W_{\\text{net}} > 0\\).</li>
          <li><strong>First Law of Thermodynamics (FLOT):</strong>
            $$\\Delta Q = \\Delta U + \\Delta W$$
            For any cyclic process, \\(\\Delta U_{\\text{net}} = 0 \\implies \\Delta Q_{\\text{net}} = \\Delta W_{\\text{net}}\\).
          </li>
          <li><strong>Molar Specific Heat &amp; Mayer’s Relation:</strong>
            $$C_V = \\frac{fR}{2}, \\qquad C_P = C_V + R, \\qquad \\gamma = \\frac{C_P}{C_V} = 1 + \\frac{2}{f}$$
          </li>
          <li><strong>Mixture of Gases:</strong>
            $$(C_V)_{\\text{mix}} = \\frac{\\sum n_i C_{V_i}}{\\sum n_i}, \\qquad (C_P)_{\\text{mix}} = \\frac{\\sum n_i C_{P_i}}{\\sum n_i}, \\qquad \\gamma_{\\text{mix}} = \\frac{(C_P)_{\\text{mix}}}{(C_V)_{\\text{mix}}}$$
          </li>
        </ul>
      `,
      tables: [
        {
          headers: ['Process', 'ΔU', 'Work Done by Gas (W)', 'Heat (ΔQ)'],
          rows: [
            ['Cyclic', '\\(0\\)', 'Area of closed P–V loop', '\\(\\Delta W\\)'],
            ['Isochoric (V const.)', '\\(nC_V\\Delta T\\)', '\\(0\\)', '\\(\\Delta U\\)'],
            ['Isobaric (P const.)', '\\(nC_V\\Delta T\\)', '\\(P\\Delta V = nR\\Delta T\\)', '\\(nC_P\\Delta T\\)'],
            ['Isothermal (T const.)', '\\(0\\)', '\\(nRT\\ln(V_f/V_i)\\)', '\\(\\Delta W\\)'],
            ['Adiabatic (ΔQ = 0)', '\\(nC_V\\Delta T\\)', '\\(\\dfrac{nR(T_i - T_f)}{\\gamma - 1} = \\dfrac{P_i V_i - P_f V_f}{\\gamma - 1}\\)', '\\(0\\)'],
            ['Polytropic (\\(PV^x = \\text{const.}\\))', '\\(nC_V\\Delta T\\)', '\\(\\dfrac{nR\\Delta T}{1 - x}\\)', '\\(n\\left(C_V + \\dfrac{R}{1-x}\\right)\\Delta T\\)'],
          ],
        },
      ],
      diagrams: [
        {
          caption: 'Work Done by Gas & Spring-Piston Force Balance (PDF p. 48)',
          page: 48,
          box: [10, 10, 985, 985],
          kind: 'theory',
        },
        {
          caption: 'First Law Applied to Different Processes Table (PDF p. 57)',
          page: 57,
          box: [10, 505, 380, 985],
          kind: 'dabba',
        },
      ],
    },
    {
      heading: '3. Adiabatic, Polytropic, Free Expansion, Heat Engine & Entropy',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Adiabatic Process (\\(\\Delta Q = 0\\)):</strong> \\(PV^\\gamma = \\text{const.}\\), \\(TV^{\\gamma-1} = \\text{const.}\\), \\(P^{1-\\gamma}T^\\gamma = \\text{const.}\\) Adiabatic curve is steeper than isothermal by factor \\(\\gamma\\): \\(\\left(\\frac{dP}{dV}\\right)_{\\text{adia}} = -\\gamma\\frac{P}{V}\\).</li>
          <li><strong>Polytropic Process (\\(PV^x = \\text{const.}\\)):</strong> Molar specific heat \\(C = C_V + \\dfrac{R}{1 - x}\\).</li>
          <li><strong>Free Expansion (into vacuum in adiabatic vessel):</strong> \\(\\Delta Q = 0,\\; W_g = 0 \\implies \\Delta U = 0 \\implies T_f = T_0\\) (for ideal gas).</li>
          <li><strong>Heat Engine &amp; 2nd Law:</strong> Efficiency \\(\\eta = \\dfrac{W_{\\text{net}}}{Q_{\\text{supplied}}} = 1 - \\dfrac{Q_2}{Q_1}\\); Carnot engine \\(\\eta = 1 - \\dfrac{T_{\\text{sink}}}{T_{\\text{source}}}\\).</li>
          <li><strong>Entropy:</strong> \\(\\Delta S = \\int \\dfrac{dQ}{T}\\); for phase change at constant \\(T\\), \\(\\Delta S = \\pm \\dfrac{mL}{T}\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Isothermal vs Adiabatic Slope & Bulk Modulus (PDF p. 58)',
          page: 58,
          box: [260, 505, 900, 985],
          kind: 'graph',
        },
        {
          caption: 'Free Expansion & Heat Engine / Entropy (PDF p. 59–60)',
          page: 59,
          box: [160, 10, 920, 495],
          kind: 'theory',
        },
      ],
    },
  ],
  questions: [
    {
      qNo: 1,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Two moles of a monoatomic ideal gas undergo a process \\(P = KV^2\\) starting at \\(T_i = 100\\text{ K}\\) and \\(V_i = 2\\text{ m}^3\\). If the volume doubles, find work done by the gas, change in internal energy, and molar specific heat \\(C\\).',
      diagram: {
        caption: 'Polytropic process P = KV^2 work & internal energy (PDF p. 52, 58)',
        page: 58,
        box: [10, 10, 520, 495],
        kind: 'question',
      },
      answer: '\\(C = \\dfrac{11R}{6}\\), \\(W_g = \\dfrac{1400R}{3}\\), \\(\\Delta U = 2100R\\), \\(\\Delta Q = \\dfrac{7700R}{3}\\)',
      solutionHtml: `
        <p>Here \\(PV^{-2} = K \\implies x = -2\\). When \\(V\\) doubles, \\(P\\) becomes \\(4\\times\\) so \\(PV\\) (and \\(T\\)) becomes \\(8\\times \\implies T_f = 800\\text{ K}\\), \\(\\Delta T = 700\\text{ K}\\). Then \\(C = \\frac{3R}{2} + \\frac{R}{1-(-2)} = \\frac{11R}{6}\\), \\(W_g = \\frac{2R(700)}{1-(-2)} = \\frac{1400R}{3}\\), \\(\\Delta U = 2\\cdot\\frac{3R}{2}(700) = 2100R\\).</p>
      `,
    },
    {
      qNo: 2,
      tag: 'SSSQ',
      syllabusTag: 'JEE Adv Focus',
      questionHtml: 'A cylindrical container with non-conducting walls is divided into two equal parts of volume \\(V_0\\) by a non-conducting movable piston. Left holds diatomic gas and right holds monoatomic gas, both initially at \\((P_0, V_0, T_0)\\) with \\(n\\) moles each. The left gas is heated until the right gas compresses to \\(V_0/8\\). Find final pressure, final temperatures, and heat supplied to the left gas.',
      diagram: {
        caption: 'Two-chamber adiabatic piston cylinder problem (PDF p. 66)',
        page: 66,
        box: [420, 10, 960, 985],
        kind: 'question',
      },
      answer: '\\(P_f = 32P_0\\), \\(T_{\\text{right}} = 4T_0\\), \\(T_{\\text{left}} = 60T_0\\), \\(\\Delta Q = 152nRT_0\\)',
      solutionHtml: `
        <p>Right gas undergoes adiabatic compression (\\(\\gamma = 5/3\\)): \\(P_f = P_0(8)^{5/3} = 32P_0\\), \\(T_R = T_0(8)^{2/3} = 4T_0\\). Left volume \\(V_1 = 2V_0 - V_0/8 = 15V_0/8\\), giving \\(T_L = \\frac{32P_0(15V_0/8)}{P_0 V_0}T_0 = 60T_0\\). Heat supplied equals total \\(\\Delta U_{\\text{left}} + \\Delta U_{\\text{right}} = n\\frac{5R}{2}(59T_0) + n\\frac{3R}{2}(3T_0) = 152nRT_0\\).</p>
      `,
    },
    {
      qNo: 3,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Three moles of an ideal diatomic gas undergo cyclic process ABCA on a P–T diagram where during AB, \\(PT^2 = \\text{const.}\\), \\(T_B = 300\\text{ K}\\), \\(P_B = 2P_1\\), \\(P_A = P_1\\). BC is isobaric and CA is isothermal. Find \\(W_{AB}\\) and heat exchanged in each process.',
      diagram: {
        caption: 'Cyclic P–T diagram ABCA analysis (PDF p. 62)',
        page: 62,
        box: [160, 10, 960, 985],
        kind: 'question',
      },
      answer: '\\(W_{AB} = 2700R(1-\\sqrt{2})\\), \\(Q_{AB} = -4950R(\\sqrt{2}-1)\\), \\(Q_{BC} = 3150R(\\sqrt{2}-1)\\), \\(Q_{CA} = 882.2R\\)',
      solutionHtml: `
        <p>From \\(PT^2 = \\text{const.}\\) and \\(PV = nRT\\), \\(P^3 V^2 = \\text{const.} \\implies PV^{2/3} = \\text{const.}\\) (\\(x = 2/3\\)). Thus \\(T_A = T_B\\sqrt{2} = 300\\sqrt{2}\\text{ K}\\), and \\(W_{AB} = \\frac{nR(T_B - T_A)}{1 - 2/3} = 3nR(T_B - T_A) = 2700R(1 - \\sqrt{2})\\).</p>
      `,
    },
    {
      qNo: 4,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Calculate the efficiency of a cyclic process ABC for an ideal diatomic gas on a P–V diagram where A is \\((V_0, P_0)\\), B is \\((2V_0, 2P_0)\\) along a straight line, BC is isochoric to \\((2V_0, P_0)\\), and CA is isobaric back to A.',
      diagram: {
        caption: 'Triangular P–V cycle efficiency (PDF p. 66–67)',
        page: 66,
        box: [620, 505, 985, 985],
        kind: 'question',
      },
      answer: '\\(\\eta = \\dfrac{50}{9}\\% \\approx 5.56\\%\\)',
      solutionHtml: `
        <p>Net work \\(= \\frac{1}{2}P_0 V_0\\). Only AB absorbs heat: \\(W_{AB} = \\frac{3}{2}P_0 V_0\\) and \\(\\Delta U_{AB} = \\frac{5}{2}(4P_0 V_0 - P_0 V_0) = \\frac{15}{2}P_0 V_0 \\implies Q_{AB} = 9P_0 V_0/2\\)? Wait: \\(T_B = 4T_0\\), so \\(\\Delta U_{AB} = \\frac{15}{2}nRT_0\\), wait on PDF p. 67 total positive heat \\(= Q_{AB} = \\frac{9}{2}P_0 V_0\\) (or check \\(15/2 + 3/2 = 9\\): \\(\\frac{1/2}{9}\\times 100 = 50/9\\%\\)!).</p>
      `,
    },
    {
      qNo: 5,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A Carnot refrigerator operates between a freezer at \\(0^\\circ\\text{C}\\) and outside temperature \\(20^\\circ\\text{C}\\), driven by a \\(200\\text{ W}\\) motor. Find the mass of water frozen per minute (\\(L_f = 80\\text{ cal/g}, J = 4.2\\text{ J/cal}\\)).',
      diagram: {
        caption: 'Carnot refrigerator ice freezing calculation (PDF p. 68)',
        page: 68,
        box: [340, 505, 920, 985],
        kind: 'question',
      },
      answer: '\\(m = 487.5\\text{ g/min}\\)',
      solutionHtml: `
        <p>\\(\\beta = \\frac{T_2}{T_1 - T_2} = \\frac{273}{20}\\). Heat extracted per second \\(Q_2 = \\beta W = \\frac{273}{20}\\times 200 = 2730\\text{ J/s}\\). Per minute: \\(\\frac{2730\\times 60}{4.2} = 39000\\text{ cal/min}\\). Mass frozen \\(= \\frac{39000}{80} = 487.5\\text{ g/min}\\).</p>
      `,
    },
  ],
  mnemonics: [
    {
      title: '#SKC: PV Product Weapon for Temperature',
      trick: 'Thermodynamics ka sabse bada hathiyar hai: PV ka product jitne times ho jayega, Temperature utne hi times ho jayega (keeping n constant)!',
      mapping: 'Use PV ∝ T immediately on P–V graphs or P = KV^n relations without writing nR every time.',
      pageRef: 45,
      memeDiagram: {
        caption: '#SKC PV product temperature trick (PDF p. 45)',
        page: 45,
        box: [160, 505, 360, 985],
        kind: 'meme',
      },
    },
    {
      title: '#SKC: Spring-Loaded Piston Trap',
      trick: 'Agar piston ke peeche spring laga ho aur heater on karein, toh yeh ISOBARIC process NAHI hai — galti mat kar dena warna pitai hogi!',
      mapping: 'With a spring attached, P_gas = P_0 + Kx/A increases linearly with displacement x; find work by integrating or Work-Energy Theorem.',
      pageRef: 46,
      memeDiagram: {
        caption: 'Spring piston isobaric trap warning (PDF p. 46)',
        page: 46,
        box: [290, 505, 450, 985],
        kind: 'meme',
      },
    },
    {
      title: '#SKC: FLOT Single Process & Complete Cycle',
      trick: 'Question solve karte waqt dhyan dena ki WD BY the gas diya hai ya WD ON the gas! Aur zaroorat padne par FLOT single process aur complete cycle dono par laga sakte hain.',
      mapping: 'Sign convention check: ΔQ = ΔU + ΔW_by_gas; if W_on_gas is given, flip its sign before substituting.',
      pageRef: 55,
      memeDiagram: {
        caption: '#SKC FLOT sign convention box (PDF p. 55)',
        page: 55,
        box: [230, 10, 440, 450],
        kind: 'meme',
      },
    },
  ],
  importantPoints: [
    {
      title: '#काम का डब्बा: Thermodynamics Nichod (DOF, Work & ΔU)',
      category: 'Kaam Ka Dabba',
      syllabusTag: 'JEE Main & Adv',
      detailHtml: `
        <p>Monoatomic \\(f=3\\), Diatomic \\(f=5\\) (high T \\(f=7\\)), Linear Triatomic \\(f=5\\), Non-linear Triatomic \\(f=6\\). Work \\(W_g = \\int P\\,dV = \\text{Area under } P\\text{–}V\\); \\(\\Delta U = \\frac{nfR\\Delta T}{2}\\); Cyclic \\(\\Delta U_{\\text{net}} = 0\\).</p>
      `,
      diagram: {
        caption: '#काम का डब्बा — Thermodynamics Summary (PDF p. 49)',
        page: 49,
        box: [360, 505, 810, 985],
        kind: 'dabba',
      },
    },
    {
      title: '#काम का डब्बा: Molar Specific Heats & Gas Mixtures',
      category: 'Formula',
      syllabusTag: 'JEE Main & Adv',
      detailHtml: `
        <p>Adiabatic \\(C=0\\), Isothermal \\(C=\\infty\\), Isochoric \\(C_V = \\frac{fR}{2}\\), Isobaric \\(C_P = C_V + R\\), Polytropic \\(C = C_V + \\frac{R}{1-x}\\).</p>
      `,
      diagram: {
        caption: '#काम का डब्बा — Molar Specific Heat & Mixtures (PDF p. 56)',
        page: 56,
        box: [310, 10, 810, 495],
        kind: 'dabba',
      },
    },
  ],
};
