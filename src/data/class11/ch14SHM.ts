import { Chapter } from '../../types/book';

export const ch14SHM: Chapter = {
  id: 'ch14-shm',
  number: 14,
  title: 'Simple Harmonic Motion',
  bookPageRange: 'pp. 344–362',
  pdfPageStart: 78,
  notes: [
    {
      heading: '1. Equation of SHM, Kinematics & Energy Analysis',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Simple Harmonic Motion:</strong> Oscillatory motion where restoring force is proportional to negative displacement from Mean Position (MP where \\(F_{\\text{net}} = 0\\)):</p>
        $$F_{\\text{net}} = -kx, \\qquad \\frac{d^2x}{dt^2} = -\\omega^2 x, \\qquad x = A\\sin(\\omega t + \\phi), \\qquad \\omega = \\sqrt{\\frac{k}{m}} = \\frac{2\\pi}{T} = 2\\pi f$$
        <ul>
          <li><strong>Velocity &amp; Acceleration:</strong>
            $$v = A\\omega\\cos(\\omega t + \\phi) = \\pm\\omega\\sqrt{A^2 - x^2}, \\qquad v_{\\max} = A\\omega\\text{ (at MP)}$$
            $$a = -\\omega^2 x, \\qquad a_{\\max} = A\\omega^2\\text{ (at Extreme Position)}$$
          </li>
          <li><strong>Energy in SHM (\\(K = m\\omega^2\\)):</strong>
            $$\\text{K.E.} = \\frac{1}{2}K(A^2 - x^2), \\qquad \\text{P.E.} = \\frac{1}{2}Kx^2 + U_0, \\qquad \\text{T.E.} = \\frac{1}{2}KA^2 + U_0 = \\text{constant}$$
            K.E. and P.E. vary with frequency \\(2f_0\\) (twice the SHM frequency). \\(\\text{K.E.} = \\text{P.E.}\\) at \\(x = \\pm A/\\sqrt{2}\\) (when \\(U_0 = 0\\)).
          </li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'SHM Equations, Kinematics & Energy Graphs (PDF p. 82–83)',
          page: 82,
          box: [40, 10, 960, 985],
          kind: 'graph',
        },
        {
          caption: 'SHM Phase & Energy vs Time Plots (PDF p. 83)',
          page: 83,
          box: [40, 10, 940, 985],
          kind: 'graph',
        },
      ],
    },
    {
      heading: '2. Spring–Block Systems, Angular SHM & Pendulums',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>4-Step Time Period Method:</strong> (1) Find Mean Position (\\(F_{\\text{net}} = 0\\)); (2) Displace by \\(x\\) from MP; (3) Write \\(F_{\\text{net}} = -kx\\); (4) \\(T = 2\\pi\\sqrt{\\frac{m}{k}}\\).</li>
          <li><strong>Spring Combinations:</strong> Parallel \\(k_{\\text{eq}} = k_1 + k_2\\); Series \\(\\frac{1}{k_{\\text{eq}}} = \\frac{1}{k_1} + \\frac{1}{k_2}\\).</li>
          <li><strong>Angular SHM:</strong> \\(\\tau_{\\text{net}} = -C\\theta \\implies T = 2\\pi\\sqrt{\\frac{I}{C}}\\).</li>
          <li><strong>Compound (Physical) Pendulum:</strong> Hinged at distance \\(d_c\\) from COM:
            $$T = 2\\pi\\sqrt{\\frac{I_{\\text{hinge}}}{mgd_c}}$$
          </li>
          <li><strong>Simple Pendulum:</strong> \\(T = 2\\pi\\sqrt{\\dfrac{l}{g_{\\text{eff}}}}\\).</li>
          <li><strong>Torsional Pendulum:</strong> \\(T = 2\\pi\\sqrt{\\dfrac{I}{C}}\\).</li>
        </ul>
      `,
      tables: [
        {
          headers: ['Quantity', 'Linear SHM', 'Angular SHM'],
          rows: [
            ['Restoring Cause', '\\(\\vec{F}_{\\text{net}} = -k\\vec{x}\\)', '\\(\\vec{\\tau}_{\\text{net}} = -C\\vec{\\theta}\\)'],
            ['Time Period', '\\(T = 2\\pi\\sqrt{m/k}\\)', '\\(T = 2\\pi\\sqrt{I/C}\\)'],
            ['Displacement', '\\(x = A\\sin(\\omega t + \\phi)\\)', '\\(\\theta = \\theta_0\\sin(\\omega t + \\phi)\\)'],
            ['Kinetic Energy', '\\(\\frac{1}{2}k(A^2 - x^2)\\)', '\\(\\frac{1}{2}C(\\theta_0^2 - \\theta^2)\\)'],
          ],
        },
      ],
      diagrams: [
        {
          caption: 'Linear vs Angular SHM & Compound Pendulum (PDF p. 87)',
          page: 87,
          box: [10, 10, 960, 985],
          kind: 'theory',
        },
        {
          caption: 'Simple Pendulum, Torsional Pendulum & Wall-Bounce Pendulum (PDF p. 88)',
          page: 88,
          box: [260, 10, 940, 985],
          kind: 'theory',
        },
      ],
    },
    {
      heading: '3. Geometrical Interpretation, Phasor & Superposition of SHM',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Circular Motion Projection:</strong> SHM is the projection of uniform circular motion on a diameter of radius \\(A\\) and angular speed \\(\\omega\\).</li>
          <li><strong>Superposition of Two Collinear SHMs (same \\(\\omega\\)):</strong>
            $$x_1 = A_1\\sin(\\omega t), \\quad x_2 = A_2\\sin(\\omega t + \\phi) \\implies x_{\\text{net}} = A_{\\text{net}}\\sin(\\omega t + \\alpha)$$
            $$A_{\\text{net}} = \\sqrt{A_1^2 + A_2^2 + 2A_1 A_2\\cos\\phi}$$
          </li>
          <li><strong>If \\(x = a\\sin\\omega t + b\\cos\\omega t\\):</strong> It is SHM with amplitude \\(A = \\sqrt{a^2 + b^2}\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Geometrical Interpretation & Phasor Diagram (PDF p. 93–94)',
          page: 93,
          box: [220, 505, 860, 985],
          kind: 'theory',
        },
        {
          caption: 'Superposition of SHM & Vector/Phasor Addition (PDF p. 95)',
          page: 95,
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
      questionHtml: 'A particle performs SHM from initial position \\(x = +A/2\\) moving away from Mean Position. Find the minimum time when it (1) comes to rest for the first time, and (2) passes through Mean Position for the first time.',
      diagram: {
        caption: 'SHM Phasor time-interval shortcut (PDF p. 81)',
        page: 81,
        box: [260, 10, 740, 495],
        kind: 'question',
      },
      answer: '(1) \\(t = \\dfrac{T}{6}\\); (2) \\(t = \\dfrac{5T}{12}\\)',
      solutionHtml: `
        <p>Using the SKC Phasor: \\(+A/2\\) moving away from MP is at angle \\(30^\\circ\\). (1) First rest (\\(+A\\)) is at \\(90^\\circ\\), so \\(\\Delta\\theta = 60^\\circ \\implies t = \\frac{60}{360}T = \\frac{T}{6}\\). (2) Passing MP back is at \\(180^\\circ\\), so \\(\\Delta\\theta = 150^\\circ \\implies t = \\frac{150}{360}T = \\frac{5T}{12}\\).</p>
      `,
    },
    {
      qNo: 2,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A spring-block system \\((m, k)\\) performs SHM with \\((\\omega_0, A_0, T_0)\\) on a smooth horizontal floor. When crossing MP, a particle of equal mass \\(m\\) is gently placed and sticks to it. Find the new angular frequency, amplitude, and equation of SHM.',
      diagram: {
        caption: 'Mass added at mean position SHM problem (PDF p. 85)',
        page: 85,
        box: [560, 10, 960, 495],
        kind: 'question',
      },
      answer: '\\(\\omega_{\\text{new}} = \\dfrac{\\omega_0}{\\sqrt{2}}\\), \\(A_{\\text{new}} = \\dfrac{A_0}{\\sqrt{2}}\\)',
      solutionHtml: `
        <p>Momentum conservation at MP: \\(m v_0 = 2m v_f \\implies v_f = \\frac{v_0}{2} = \\frac{A_0\\omega_0}{2}\\). Also \\(\\omega_{\\text{new}} = \\sqrt{\\frac{k}{2m}} = \\frac{\\omega_0}{\\sqrt{2}}\\). Equating \\(v_f = A_{\\text{new}}\\omega_{\\text{new}}\\) gives \\(A_{\\text{new}} = \\frac{A_0}{\\sqrt{2}}\\).</p>
      `,
    },
    {
      qNo: 3,
      tag: 'SSSQ',
      syllabusTag: 'JEE Adv Focus',
      questionHtml: 'A solid cylinder of mass \\(M\\) and radius \\(R\\) is attached at its centre to a spring of stiffness \\(k\\) and rolls without slipping on a rough horizontal floor. Find its time period of SHM.',
      diagram: {
        caption: 'Pure rolling solid cylinder attached to spring (PDF p. 89)',
        page: 89,
        box: [160, 10, 940, 985],
        kind: 'question',
      },
      answer: '\\(T = 2\\pi\\sqrt{\\dfrac{3M}{2k}}\\)',
      solutionHtml: `
        <p>Total mechanical energy \\(E = \\frac{1}{2}kx^2 + \\frac{1}{2}Mv^2 + \\frac{1}{2}\\left(\\frac{MR^2}{2}\\right)\\frac{v^2}{R^2} = \\frac{1}{2}kx^2 + \\frac{3}{4}Mv^2 = \\text{const.}\\). Differentiating w.r.t. \\(t\\): \\(kx + \\frac{3}{2}Ma = 0 \\implies a = -\\frac{2k}{3M}x \\implies T = 2\\pi\\sqrt{\\frac{3M}{2k}}\\).</p>
      `,
    },
    {
      qNo: 4,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find the time period of vertical oscillations of mass \\(m\\) suspended via a light pulley attached to a spring of stiffness \\(k\\) as shown (one end of string fixed to ceiling, other passes around pulley to block, spring holds pulley).',
      diagram: {
        caption: 'Pulley-spring SHM arrangements (PDF p. 91)',
        page: 91,
        box: [480, 10, 960, 985],
        kind: 'question',
      },
      answer: 'Block on string \\(T = 2\\pi\\sqrt{\\dfrac{4m}{k}}\\) (left); Block on pulley \\(T = 2\\pi\\sqrt{\\dfrac{m}{4k}}\\) (right)',
      solutionHtml: `
        <p>When block moves \\(x\\) in left setup, spring stretches \\(x/2\\) and tension \\(T = kx/4\\), giving \\(k_{\\text{eff}} = k/4 \\implies T = 2\\pi\\sqrt{4m/k}\\). When block moves \\(x\\) in right setup, spring stretches \\(2x\\) and restoring force is \\(4kx\\), giving \\(T = 2\\pi\\sqrt{m/(4k)}\\).</p>
      `,
    },
    {
      qNo: 5,
      tag: 'Q.',
      syllabusTag: 'JEE Adv Focus',
      questionHtml: 'A solid sphere of radius \\(R\\) rolls without slipping inside a fixed cylindrical trough of radius \\(5R\\). Find the time period of small oscillations.',
      diagram: {
        caption: 'Solid sphere rolling in cylindrical trough (PDF p. 92–93)',
        page: 92,
        box: [620, 505, 960, 985],
        kind: 'question',
      },
      answer: '\\(T = 2\\pi\\sqrt{\\dfrac{28R}{5g}}\\)',
      solutionHtml: `
        <p>Centre moves in circle of radius \\(5R - R = 4R\\). Rolling down incline at angle \\(\\theta\\): \\(a = \\frac{g\\sin\\theta}{1 + I/(mR^2)} = \\frac{5}{7}g\\sin\\theta\\). Angular acceleration about trough centre \\(\\alpha' = \\frac{a}{4R} \\approx \\frac{5g}{28R}\\theta \\implies T = 2\\pi\\sqrt{\\frac{28R}{5g}}\\).</p>
      `,
    },
  ],
  mnemonics: [
    {
      title: '#SKC: Speed-Up vs Speed-Down Rule at Mean Position',
      trick: 'Mean Position (MP) par ek khoobsurat object assume karo — jab bhi uski taraf bhagoge SPEED UP hote jaoge, aur jab usse door bhagoge SPEED DOWN hote jaoge!',
      mapping: 'Speed is always maximum at MP (Aω) and decreases to zero at both Extreme Positions (±A).',
      pageRef: 79,
      memeDiagram: {
        caption: '#SKC Mean position speed-up/speed-down trick (PDF p. 79)',
        page: 79,
        box: [160, 480, 620, 985],
        kind: 'meme',
      },
    },
    {
      title: '#SKC: Phasor Circle Shortcut for SHM Time Intervals',
      trick: '360° → T, 1° → T/360°. Bas initial aur final position ka phasor angle difference nikaalo aur direct time paao!',
      mapping: '0°/180° = MP; 90° = +A; 270° = -A; 30°/150° = +A/2; 210°/330° = -A/2.',
      pageRef: 80,
      memeDiagram: {
        caption: '#SKC Phasor angle table (PDF p. 80)',
        page: 80,
        box: [160, 505, 620, 985],
        kind: 'meme',
      },
    },
    {
      title: '#SKC: Energy Differentiation Method (Rolling / Complex SHM)',
      trick: 'Mushkil FBD chhodo! Total Energy E = constant likho aur dE/dt = 0 kar do — sara system hil jaata hai aur seedhe a = -ω²x mil jaata hai!',
      mapping: 'Ideal for pure rolling cylinders, pulley-spring systems, and multi-body oscillating constraints.',
      pageRef: 89,
      memeDiagram: {
        caption: '#SKC Total Energy differentiation method (PDF p. 89)',
        page: 89,
        box: [10, 505, 290, 985],
        kind: 'meme',
      },
    },
  ],
  importantPoints: [
    {
      title: '#काम का डब्बा: 4-Step SHM Time Period & Speed Formula',
      category: 'Formula',
      syllabusTag: 'JEE Main & Adv',
      detailHtml: `
        <p>Speed at any displacement \\(x\\): \\(v = \\omega\\sqrt{A^2 - x^2}\\). Symmetric points \\(+x\\) and \\(-x\\) always have equal speeds. Superposition: \\(A = \\sqrt{a^2 + b^2}\\) for \\(x = a\\sin\\omega t + b\\cos\\omega t\\).</p>
      `,
      diagram: {
        caption: '4-Step SHM Time Period Recipe (PDF p. 84)',
        page: 84,
        box: [620, 10, 960, 495],
        kind: 'dabba',
      },
    },
  ],
};
