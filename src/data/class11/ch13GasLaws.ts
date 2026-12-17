import { Chapter } from '../../types/book';

export const ch13GasLaws: Chapter = {
  id: 'ch13-gas-laws',
  number: 13,
  title: 'Gas Laws & Kinetic Theory',
  bookPageRange: 'pp. 335–343',
  pdfPageStart: 69,
  notes: [
    {
      heading: '1. Quasi-Static Processes, Gas Laws & Barometric Formula',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Quasi-Static Process:</strong> Infinitely slow process keeping the system in thermodynamic equilibrium at all times.</li>
          <li><strong>Boyle’s Law (Constant \\(T\\)):</strong> \\(P \\propto 1/V \\implies PV = \\text{const.}\\)</li>
          <li><strong>Charles’ Law (Constant \\(P\\)):</strong> \\(V \\propto T\\); <strong>Gay-Lussac’s Law (Constant \\(V\\)):</strong> \\(P \\propto T\\).</li>
          <li><strong>Ideal Gas Law:</strong> \\(PV = nRT = \\dfrac{m}{M}RT\\), where \\(R = 8.314\\text{ J/mol}\\cdot\\text{K} \\approx \\dfrac{25}{3}\\text{ J/mol}\\cdot\\text{K}\\).</li>
          <li><strong>Barometric Formula (Isothermal Atmosphere):</strong>
            $$P = P_0\\,e^{-Mgh/(RT)}$$
          </li>
          <li><strong>Mercury Barometer &amp; Faulty Barometer:</strong> Ideal barometer gives \\(P_{\\text{atm}} = \\rho g h\\) (\\(h \\approx 76\\text{ cm}\\) Hg, \\(P_{\\text{atm}} = 1.01\\times 10^5\\text{ Pa}\\)). For a faulty barometer of tube length \\(L\\) with trapped air reading \\(h'\\) when true reading is \\(h\\):
            $$(h - h')(L - h') = \\frac{nRT}{\\rho g A} = \\text{constant}$$
          </li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Quasi-static Process, Boyle’s Law & Graphs (PDF p. 69)',
          page: 69,
          box: [200, 10, 960, 985],
          kind: 'graph',
        },
        {
          caption: 'Barometric Formula & Mercury Barometer (PDF p. 71)',
          page: 71,
          box: [10, 505, 920, 985],
          kind: 'theory',
        },
        {
          caption: 'Faulty Barometer & Trapped Air Equation (PDF p. 72)',
          page: 72,
          box: [40, 10, 920, 495],
          kind: 'theory',
        },
      ],
    },
    {
      heading: '2. Pressure in Gas, Maxwell Speed Distribution & Mean Free Path',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Pressure Exerted by Ideal Gas:</strong>
            $$P = \\frac{1}{3}\\rho v_{\\text{rms}}^2 = \\frac{1}{3}\\frac{m_{\\text{gas}}}{V}v_{\\text{rms}}^2$$
          </li>
          <li><strong>Translational Kinetic Energy:</strong> Per molecule \\(\\frac{3}{2}kT\\); per mole \\(\\frac{3}{2}RT\\).</li>
          <li><strong>Maxwell’s Speed Distribution Curve:</strong> \\(\\int dN = N\\), peak at \\(V_{\\text{mp}} = \\sqrt{\\frac{2RT}{M}}\\), followed by \\(V_{\\text{avg}} = \\sqrt{\\frac{8RT}{\\pi M}}\\) and \\(V_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}\\). As \\(T\\) increases, peak lowers and shifts right.</li>
          <li><strong>Mean Free Path (\\(\\lambda_m\\)) &amp; Relaxation Time (\\(\\tau_{\\text{avg}}\\)):</strong>
            $$\\tau_{\\text{avg}} = \\frac{1}{n_v \\pi d^2 v_{\\text{avg}}\\sqrt{2}}, \\qquad \\lambda_m = \\frac{1}{\\sqrt{2}\\,n_v \\pi d^2} = \\frac{kT}{\\sqrt{2}\\,\\pi d^2 P}$$
            where \\(n_v = N/V\\) is number density and \\(d\\) is molecular diameter.
          </li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Pressure in Gas & Maxwell Speed Distribution Curve (PDF p. 73)',
          page: 73,
          box: [40, 10, 920, 985],
          kind: 'graph',
        },
        {
          caption: 'Mean Free Path & Collision Cylinder Derivation (PDF p. 74–75)',
          page: 74,
          box: [40, 505, 920, 985],
          kind: 'theory',
        },
      ],
    },
    {
      heading: '3. Energy of Ideal Gas & Vibrational Degrees of Freedom',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Total Internal Energy:</strong> \\(U = \\frac{f}{2}nRT = \\frac{f}{2}PV\\).</li>
          <li><strong>Rotational DOF:</strong> Monoatomic \\(0\\), Linear molecule \\(2\\), Non-linear molecule \\(3\\).</li>
          <li><strong>Vibrational DOF (at very high temperature):</strong> Each vibrational mode contributes \\(2\\) degrees of freedom (potential + kinetic). Number of vibrational modes for \\(N\\)-atom molecule:
            <ul>
              <li>Linear molecule: \\(3N - 5\\) modes</li>
              <li>Non-linear molecule: \\(3N - 6\\) modes</li>
            </ul>
            For example, \\(\\text{CH}_4\\) (\\(N=5\\), non-linear): \\(f_{\\text{tr}} = 3, f_{\\text{rot}} = 3\\), vibrational modes \\(= 3(5) - 6 = 9 \\implies f_{\\text{vib}} = 18 \\implies f_{\\text{total}} = 24\\).
          </li>
          <li><strong>Mixture Degree of Freedom:</strong> \\(f_{\\text{mix}} = \\dfrac{\\sum n_i f_i}{\\sum n_i}\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Translational, Rotational & Vibrational Degrees of Freedom (PDF p. 76)',
          page: 76,
          box: [40, 10, 920, 985],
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
      questionHtml: 'A container is divided into two equal compartments of volume \\(V_0\\) at pressure \\(P_0\\) and temperature \\(T_0\\) separated by a valve. The valve is opened and one side is heated to \\(T_1\\) while the other stays at \\(T_0\\). Find the final common pressure \\(P\\).',
      diagram: {
        caption: 'Two-compartment valve opened at different temperatures (PDF p. 71)',
        page: 71,
        box: [280, 10, 620, 495],
        kind: 'question',
      },
      answer: '\\(P = \\dfrac{2P_0 T_1}{T_0 + T_1}\\)',
      solutionHtml: `
        <p>Conserving total moles \\(n_i = n_f\\): \\(2\\frac{P_0 V_0}{RT_0} = \\frac{PV_0}{RT_0} + \\frac{PV_0}{RT_1} \\implies P\\left(\\frac{1}{T_0} + \\frac{1}{T_1}\\right) = \\frac{2P_0}{T_0} \\implies P = \\frac{2P_0 T_1}{T_0 + T_1}\\).</p>
      `,
    },
    {
      qNo: 2,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A faulty barometer reads \\(68\\text{ cm}\\) and \\(70\\text{ cm}\\) when the true atmospheric pressure values are \\(72\\text{ cm}\\) and \\(75\\text{ cm}\\) of Hg respectively. Find the total length \\(L\\) of the barometer tube.',
      diagram: {
        caption: 'Faulty barometer true vs false readings (PDF p. 72)',
        page: 72,
        box: [340, 505, 620, 985],
        kind: 'question',
      },
      answer: '\\(L = 78\\text{ cm}\\)',
      solutionHtml: `
        <p>Using \\((h - h')(L - h') = \\text{const.}\\): \\((72 - 68)(L - 68) = (75 - 70)(L - 70) \\implies 4(L - 68) = 5(L - 70) \\implies L = 78\\text{ cm}\\).</p>
      `,
    },
    {
      qNo: 3,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A parallel beam of gas particles each of mass \\(m\\) and speed \\(v\\) strikes a wall elastically at angle \\(\\theta\\) with the normal. If particle number density is \\(n\\), find the pressure exerted on the wall.',
      diagram: {
        caption: 'Oblique particle beam pressure on wall (PDF p. 74)',
        page: 74,
        box: [40, 10, 820, 495],
        kind: 'question',
      },
      answer: '\\(P = 2mnv^2\\cos^2\\theta\\)',
      solutionHtml: `
        <p>Momentum change per particle \\(= 2mv\\cos\\theta\\). Number of particles hitting wall area \\(A\\) in time \\(\\Delta t\\) is \\(N = n(A\\cos\\theta)(v\\Delta t)\\). Dividing total force \\(\\frac{N\\cdot 2mv\\cos\\theta}{\\Delta t}\\) by \\(A\\) gives \\(P = 2mnv^2\\cos^2\\theta\\).</p>
      `,
    },
    {
      qNo: 4,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Two insulated containers hold monoatomic gas \\((P_1, V_1, T_1)\\) and diatomic gas \\((P_2, V_2, T_2)\\) separated by a valve. When the valve is opened, find the final equilibrium temperature \\(T\\) and pressure \\(P\\).',
      diagram: {
        caption: 'Mixing monoatomic & diatomic gases in insulated vessels (PDF p. 77)',
        page: 77,
        box: [40, 505, 580, 985],
        kind: 'question',
      },
      answer: '\\(T = \\dfrac{3P_1 V_1 + 5P_2 V_2}{\\frac{3P_1 V_1}{T_1} + \\frac{5P_2 V_2}{T_2}}\\)',
      solutionHtml: `
        <p>Since vessels are insulated, total internal energy is conserved: \\(\\frac{3}{2}n_1 R T_1 + \\frac{5}{2}n_2 R T_2 = \\left(\\frac{3}{2}n_1 + \\frac{5}{2}n_2\\right)RT\\). Substituting \\(n_i R = P_i V_i / T_i\\) yields the final temperature \\(T\\).</p>
      `,
    },
  ],
  mnemonics: [
    {
      title: '#SKC: Faulty Barometer One-Line Formula',
      trick: '(h_true - h_faulty) × (L - h_faulty) = constant! Bas trapped air ke liye Boyle’s Law P₁V₁ = P₂V₂ yaad rakho.',
      mapping: 'Works for any two readings of a faulty barometer to solve tube length L or a third unknown true pressure.',
      pageRef: 72,
    },
    {
      title: '#SKC: Mean Free Path √2 Factor',
      trick: 'Agar baaki saare molecules rest pe hote toh λ = 1/(n π d²), par sab move kar rahe hain toh relative speed √2 V_avg se √2 denominator me aa jaata hai!',
      mapping: 'Always include the √2 factor in the denominator of mean free path λ_m = 1/(√2 n_v π d²).',
      pageRef: 75,
    },
  ],
  importantPoints: [
    {
      title: '#काम का डब्बा: Maxwell Speeds & Mean Free Path Cheat Sheet',
      category: 'Formula',
      syllabusTag: 'JEE Main & Adv',
      detailHtml: `
        <ul>
          <li>\\(V_{\\text{mp}} : V_{\\text{avg}} : V_{\\text{rms}} = \\sqrt{2} : \\sqrt{8/\\pi} : \\sqrt{3} \\approx 1 : 1.128 : 1.224\\)</li>
          <li>\\(\\lambda_m = \\dfrac{V}{\\sqrt{2}\\,n N_A \\pi d^2} = \\dfrac{kT}{\\sqrt{2}\\,\\pi d^2 P}\\)</li>
          <li>\\(f_{\\text{mix}} = \\dfrac{\\sum n_i f_i}{\\sum n_i}\\)</li>
        </ul>
      `,
      diagram: {
        caption: 'Maxwell speeds & Mean Free Path formulas (PDF p. 73, 75)',
        page: 75,
        box: [40, 10, 480, 495],
        kind: 'dabba',
      },
    },
  ],
};
