import { Chapter } from '../../types/book';

export const ch6WorkPowerEnergy: Chapter = {
  id: 'ch-6',
  number: 6,
  title: 'Work, Power and Energy',
  bookPageRange: 'pp. 131–159',
  pdfPageStart: 221,
  notes: [
    {
      heading: '1. Work Done by Constant & Variable Forces and Spring Work',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Elemental Work:</strong> \\(dW = \\vec{F}\\cdot d\\vec{s}\\), where \\(\\vec{F}\\) is the force and \\(d\\vec{s}\\) is the displacement of the <em>point of application</em> of the force.</p>
        <div class="formula-callout">$$W = \\int \\vec{F}\\cdot d\\vec{s} = \\int F_x\\,dx + \\int F_y\\,dy + \\int F_z\\,dz = \\int \\vec{F}\\cdot\\vec{v}\\,dt$$</div>
        <ul>
          <li><strong>Constant Force (constant in BOTH magnitude and direction):</strong> \\(W = \\vec{F}\\cdot\\vec{d} = Fd\\cos\\theta\\).
            (\\(+Fd\\) for \\(\\theta=0^\\circ\\); \\(0\\) for \\(\\theta=90^\\circ\\); \\(-Fd\\) for \\(\\theta=180^\\circ\\); positive for \\(\\theta < 90^\\circ\\); negative for \\(\\theta > 90^\\circ\\)).</li>
          <li><strong>Work by Gravity:</strong> Path-independent! If a particle descends by vertical height \\(h\\), \\(W_g = +mgh\\); if it ascends by \\(h\\), \\(W_g = -mgh\\).</li>
          <li><strong>Work by Internal Tension:</strong> Net work done by tension acting within a system connected by an inextensible constant-length string is always <strong>zero</strong>.</li>
          <li><strong>Graphical Meaning:</strong> Area under \\(F\\text{–}s\\) curve gives work done.</li>
          <li><strong>Force Always Tangent/Parallel to Path:</strong> If \\(|\\vec{F}|\\) is constant and always along displacement (\\(\\theta=0^\\circ\\)), \\(W = +F\\times\\text{path length}\\); if always anti-parallel (\\(\\theta=180^\\circ\\), e.g., kinetic friction), \\(W = -f\\times\\text{path length}\\).</li>
          <li><strong>Work Done by Spring Force:</strong> Since \\(F_{\\text{sp}} = -kx\\),
            $$W_{\\text{sp}} = -\\frac{1}{2}k(x_f^2 - x_i^2) = \\frac{1}{2}k(x_i^2 - x_f^2)$$
            where \\(x_i, x_f\\) are deformations measured strictly from the <em>Natural Length</em> (works identically for compression or elongation).</li>
          <li><strong>Frame Dependence of Work:</strong> Since displacement \\(\\vec{d}\\) depends on the reference frame, work done by individual forces is <strong>frame-dependent</strong>.</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Work Done Definition & Constant Force Dot Product (Book p. 131)',
          page: 221,
          kind: 'theory',
          box: [150, 10, 810, 985]
        },
        {
          caption: 'Work Done by Spring Force & Variable Force Area (Book pp. 133, 135)',
          page: 225,
          kind: 'theory',
          box: [10, 10, 390, 480]
        }
      ]
    },
    {
      heading: '2. Work–Energy Theorem (WET) & Vertical Circular Motion (VCM)',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <div class="formula-callout">$$W_{\\text{all forces}} = W_{\\text{ext}} + W_{\\text{icf}} + W_{\\text{inc}} = \\Delta KE = KE_f - KE_i$$</div>
        <p><strong>Vertical Circular Motion (Particle given horizontal velocity \\(V_A\\) at lowest point \\(A\\) of radius \\(R\\)):</strong></p>
        <ul>
          <li>\\(V_A < \\sqrt{2gR}\\): Particle oscillates and comes to rest before reaching horizontal position \\(B\\).</li>
          <li>\\(V_A = \\sqrt{2gR}\\): Particle stops exactly at horizontal position \\(B\\).</li>
          <li>\\(\\sqrt{2gR} < V_A < \\sqrt{5gR}\\): String goes slack (or normal \\(N \\to 0\\)) somewhere between \\(B\\) and top \\(C\\), and motion becomes projectile!</li>
          <li>\\(V_A = \\sqrt{5gR}\\): Just completes vertical circular motion with \\(T_C = 0\\) (or \\(N_C = 0\\)) and \\(V_C = \\sqrt{gR}\\).</li>
          <li>\\(V_A > \\sqrt{5gR}\\): Smoothly completes vertical circular motion with non-zero \\(T_C\\) (or \\(N_C\\)).</li>
          <li><strong>Under-root Minus-2 Shortcut:</strong> If \\(V_A = \\sqrt{n\\,gR}\\), then at horizontal \\(B\\) speed is \\(\\sqrt{(n-2)gR}\\), and at top \\(C\\) speed is \\(\\sqrt{(n-4)gR}\\).</li>
        </ul>
      `,
      tables: [
        {
          headers: ['Quantity', 'Bottom \\(A\\)', 'Horizontal \\(B, D\\)', 'Top \\(C\\)', 'General Angle \\(\\theta\\) from Bottom'],
          rows: [
            ['Velocity', '\\(\\sqrt{5gl}\\)', '\\(\\sqrt{3gl}\\)', '\\(\\sqrt{gl}\\)', '\\(\\sqrt{gl(3 + 2\\cos\\theta)}\\)'],
            ['Tension', '\\(6mg\\)', '\\(3mg\\)', '\\(0\\)', '\\(3mg(1 + \\cos\\theta)\\)'],
            ['Potential Energy', '\\(0\\)', '\\(mgl\\)', '\\(2mgl\\)', '\\(mgl(1 - \\cos\\theta)\\)'],
            ['Radial Acc. (\\(a_c\\))', '\\(5g\\)', '\\(3g\\)', '\\(g\\)', '\\(g(3 + 2\\cos\\theta)\\)'],
            ['Tangential Acc. (\\(a_t\\))', '\\(0\\)', '\\(g\\)', '\\(0\\)', '\\(g\\sin\\theta\\)']
          ]
        }
      ],
      diagrams: [
        {
          caption: 'Critical Vertical Circular Motion Velocities (Book p. 142)',
          page: 232,
          kind: 'theory',
          box: [10, 495, 920, 985]
        },
        {
          caption: 'VCM Point-by-Point Summary Table (Book p. 143)',
          page: 233,
          kind: 'theory',
          box: [340, 495, 705, 985]
        }
      ]
    },
    {
      heading: '3. Conservative Forces, Potential Energy, Force–PE Relation & Equilibrium',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Conservative Force:</strong> Work depends only on initial and final positions (independent of path); work in any closed loop is zero (e.g., gravity, spring force, Coulomb electrostatic force).</li>
          <li><strong>Non-Conservative Force:</strong> Work is path-dependent (e.g., friction, viscous drag).</li>
          <li><strong>Potential Energy (\\(U\\)):</strong> Defined only for systems and conservative forces as negative of work done by <em>internal conservative forces</em>:
            $$\\Delta U = U_f - U_i = -(W_{\\text{icf}}) = -\\int_i^f \\vec{F}\\cdot d\\vec{r}$$
            (While \\(U\\) at a point depends on reference choice, \\(\\Delta U\\) is frame- and reference-independent! Gravitational \\(U = mgh\\), Spring \\(U = \\frac{1}{2}kx^2\\)).</li>
          <li><strong>Finding Conservative Force from \\(U(x,y,z)\\):</strong>
            $$\\vec{F} = -\\nabla U = -\\left(\\frac{\\partial U}{\\partial x}\\hat{i} + \\frac{\\partial U}{\\partial y}\\hat{j} + \\frac{\\partial U}{\\partial z}\\hat{k}\\right), \\qquad F_x = -\\frac{dU}{dx} = -(\\text{slope of } U\\text{–}x \\text{ graph})$$
          </li>
          <li><strong>Types of Equilibrium (\\(F = -\\frac{dU}{dx} = 0\\)):</strong>
            <strong>Stable</strong> if \\(\\frac{d^2U}{dx^2} > 0\\) (\\(U\\) min, \\(\\frac{dF}{dx} < 0\\));
            <strong>Unstable</strong> if \\(\\frac{d^2U}{dx^2} < 0\\) (\\(U\\) max, \\(\\frac{dF}{dx} > 0\\));
            <strong>Neutral</strong> if \\(\\frac{d^2U}{dx^2} = 0\\) (\\(U\\) constant).</li>
          <li><strong>Mechanical Energy Conservation:</strong> Special case of WET when \\(W_{\\text{ext}} = 0\\) and \\(W_{\\text{inc}} = 0 \\implies K_i + U_i = K_f + U_f\\). Otherwise, \\(W_{\\text{ext}} = \\Delta(K + U)\\) when internal forces are conservative.</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Conservative vs Non-Conservative Forces & Potential Energy (Book p. 139)',
          page: 229,
          kind: 'theory',
          box: [10, 495, 975, 985]
        },
        {
          caption: 'Force from PE Partial Derivatives & Types of Equilibrium (Book p. 149)',
          page: 239,
          kind: 'theory',
          box: [50, 10, 975, 480]
        }
      ]
    },
    {
      heading: '4. Power & Mechanical Efficiency',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <div class="formula-callout">$$P_{\\text{inst}} = \\frac{dW}{dt} = \\vec{F}\\cdot\\vec{v}, \\qquad W = \\int P\\,dt = \\text{Area under } P\\text{–}t \\text{ graph}, \\qquad P_{\\text{avg}} = \\frac{\\int P\\,dt}{\\int dt} = \\frac{W_{\\text{total}}}{\\Delta t}$$</div>
        <ul>
          <li>Unit of power: \\(\\text{J/s}\\) or Watt (\\(\\text{W}\\)).</li>
          <li><strong>Efficiency:</strong> \\(\\eta = \\frac{\\text{Output Power}}{\\text{Input Power}}\\).</li>
          <li><strong>Water Pump Raising Mass:</strong> \\(P = gh\\frac{dm}{dt} \\implies \\frac{dm}{dt} = \\frac{P}{gh}\\).</li>
          <li><strong>Windmill Incident Power:</strong> \\(P_{\\text{in}} = \\frac{d}{dt}\\left(\\frac{1}{2}mv^2\\right) = \\frac{1}{2}\\rho A v^3\\).</li>
          <li><strong>Constant Power Rectilinear Motion:</strong> \\(P = Fv = mv\\frac{dv}{dt} = \\text{const} \\implies v \\propto t^{1/2}\\) and displacement \\(s \\propto t^{3/2}\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Power Definitions, Area Under P–t Graph & Efficiency (Book pp. 153–154)',
          page: 243,
          kind: 'theory',
          box: [10, 495, 420, 985]
        }
      ]
    }
  ],
  questions: [
    {
      qNo: 1,
      tag: 'Q.',
      questionHtml: '<p>(1) A force \\(\\vec{F} = 3\\hat{i} + 4\\hat{j} + 6\\hat{k}\\) acts on a particle moving from \\((1, 2, 3)\\) to \\((7, 8, 5)\\); find work done. (2) A constant force of \\(100\\text{ N}\\) acts at \\(37^\\circ\\) above horizontal on a \\(10\\text{ kg}\\) block moving \\(10\\text{ m}\\) horizontally; find work done by \\(\\vec{F}\\) and gravity.</p>',
      diagram: { caption: 'Constant Force Dot Product Questions (Book pp. 131–132)', page: 221, kind: 'question', box: [600, 495, 985, 985] },
      solutionDiagram: { caption: '100 N at 37° Block Work Done (Book p. 132 Top Left)', page: 222, kind: 'solution', box: [10, 10, 180, 480] },
      answer: '(1) \\(54\\text{ J}\\); (2) \\(W_F = 800\\text{ J},\\; W_g = 0\\)',
      solutionHtml: '<p><strong>(1)</strong> \\(\\vec{d} = 6\\hat{i} + 6\\hat{j} + 2\\hat{k} \\implies W = 18 + 24 + 12 = 54\\text{ J}\\).<br/><strong>(2)</strong> \\(\\vec{F} = 80\\hat{i} + 60\\hat{j},\\; \\vec{d} = 10\\hat{i} \\implies W_F = 800\\text{ J}\\); gravity is perpendicular so \\(W_g = 0\\).</p>'
    },
    {
      qNo: 2,
      tag: 'Q.',
      questionHtml: '<p>A \\(10\\text{ kg}\\) block is pulled \\(20\\text{ m}\\) along \\(+x\\)-axis by \\(F = 100\\text{ N}\\) on a rough horizontal floor (\\(\\mu = 0.6\\)). Find work done by \\(F\\), friction \\(f\\), gravity \\(mg\\), normal \\(N\\), and total/net work.</p>',
      diagram: { caption: 'Work Done by F, f, mg and N on Rough Floor (Book p. 132)', page: 222, kind: 'question', box: [185, 10, 625, 480] },
      answer: '\\(W_F = 2000\\text{ J},\\; W_g = 0,\\; W_N = 0,\\; W_f = -1200\\text{ J},\\; W_{\\text{net}} = 800\\text{ J}\\)',
      solutionHtml: '<p>\\(W_F = 100 \\times 20 = 2000\\text{ J}\\), \\(W_g = 0\\), \\(W_N = 0\\), \\(W_f = -\\mu mg d = -60 \\times 20 = -1200\\text{ J}\\). Total work \\(= 2000 - 1200 = +800\\text{ J} = (F - f)d\\).</p>'
    },
    {
      qNo: 3,
      tag: 'Q.',
      questionHtml: '<p>An Atwood machine with \\(5\\text{ kg}\\) and \\(10\\text{ kg}\\) masses is released from rest with \\(10\\text{ kg}\\) at height \\(2\\text{ m}\\) above ground. When \\(10\\text{ kg}\\) hits the ground, find work done by: (i) gravity on \\(10\\text{ kg}\\); (ii) gravity on \\(5\\text{ kg}\\); (iii) tension on \\(10\\text{ kg}\\); (iv) tension on \\(5\\text{ kg}\\).</p>',
      diagram: { caption: 'Work Done by Gravity & Tension in Atwood Machine (Book p. 132)', page: 222, kind: 'question', box: [10, 495, 570, 985] },
      answer: '(i) \\(200\\text{ J}\\); (ii) \\(-100\\text{ J}\\); (iii) \\(-\\frac{400}{3}\\text{ J}\\); (iv) \\(+\\frac{400}{3}\\text{ J}\\) (net \\(W_T = 0\\))',
      solutionHtml: '<p>\\(T = \\frac{2(5)(10)}{15}(10) = \\frac{200}{3}\\text{ N}\\). (i) \\(100 \\times 2 = 200\\text{ J}\\); (ii) \\(-50 \\times 2 = -100\\text{ J}\\); (iii) \\(-\\frac{200}{3}\\times 2 = -\\frac{400}{3}\\text{ J}\\); (iv) \\(+\\frac{200}{3}\\times 2 = +\\frac{400}{3}\\text{ J}\\).</p>'
    },
    {
      qNo: 4,
      tag: 'Q.',
      questionHtml: '<p>Force \\(F(x)\\) varies with position \\(x\\) as shown: constant \\(10\\text{ N}\\) from \\(x=0\\) to \\(5\\text{ m}\\), dropping linearly to \\(0\\) at \\(x=10\\text{ m}\\), and linearly to \\(-10\\text{ N}\\) at \\(x=15\\text{ m}\\). Find work done from (a) \\(x=0\\) to \\(10\\text{ m}\\), and (b) \\(x=0\\) to \\(15\\text{ m}\\).</p>',
      diagram: { caption: 'Work Done from F vs x Graph (Book p. 133)', page: 223, kind: 'graph', box: [10, 495, 505, 985] },
      answer: '(a) \\(75\\text{ J}\\); (b) \\(50\\text{ J}\\)',
      solutionHtml: '<p><strong>(a)</strong> Area of trapezium \\(OABC = \\frac{1}{2}(5 + 10)\\times 10 = 75\\text{ J}\\).<br/><strong>(b)</strong> Subtract negative triangle \\(CDE\\): \\(75 - \\frac{1}{2}(5)(10) = 75 - 25 = 50\\text{ J}\\).</p>'
    },
    {
      qNo: 5,
      tag: 'Q.',
      questionHtml: '<p>Evaluate variable-force work by integration: (1) \\(F = 3x^2\\) from \\(x=0\\) to \\(2\\); (2) \\(\\vec{F} = 2x\\hat{i} + 2y\\hat{j} + 4z^3\\hat{k}\\) from \\((0,0,0)\\) to \\((1,2,2)\\); (3) Force \\(2x\\hat{i} + y\\hat{j}\\) moving along line \\(y=5\\) from \\((0,5)\\) to \\((10,5)\\); (4) \\(\\vec{F} = 2x\\hat{i} + x^2 y\\hat{j}\\) along straight line \\(y = \\frac{4x}{3}\\) from \\((0,0)\\) to \\((3,4)\\); (5) \\(\\vec{F} = 4x\\hat{i} + y^2 x\\hat{j}\\) along \\(y^2 = x\\) from \\((0,0)\\) to \\((2,5)\\) (Wait: note book path \\(\\int_0^2 4x\\,dx + \\int_0^5 y^4\\,dy\\)); (6) \\(\\vec{F} = xy\\hat{i} + y\\hat{j}\\) along \\(y = x^2\\) from \\((0,0)\\) to \\((1,1)\\); (7) \\(\\vec{F} = (3t\\hat{i} + 5\\hat{j})\\text{ N}\\) with position \\(\\vec{S} = (2t^2\\hat{i} - 5\\hat{j})\\text{ m}\\) for first \\(2\\text{ s}\\).</p>',
      diagram: { caption: 'Variable Force Line Integral Set (Book pp. 133–134)', page: 224, kind: 'question', box: [10, 10, 985, 985] },
      solutionDiagram: { caption: 'Problems (1) & (2) Solutions (Book p. 133 Bottom Right)', page: 223, kind: 'solution', box: [680, 495, 980, 985] },
      answer: '(1) \\(8\\text{ J}\\); (2) \\(21\\text{ J}\\); (3) \\(100\\text{ J}\\); (4) \\(45\\text{ J}\\); (5) \\(633\\text{ J}\\); (6) \\(\\frac{3}{4}\\text{ J}\\); (7) \\(32\\text{ J}\\)',
      solutionHtml: '<ul><li><strong>(1)</strong> \\(\\int_0^2 3x^2\\,dx = 8\\text{ J}\\).</li><li><strong>(2)</strong> \\([x^2]_0^1 + [y^2]_0^2 + [z^4]_0^2 = 1 + 4 + 16 = 21\\text{ J}\\).</li><li><strong>(3)</strong> \\(dy = 0 \\implies \\int_0^{10} 2x\\,dx = 100\\text{ J}\\).</li><li><strong>(4)</strong> \\(\\int_0^3 2x\\,dx + \\int_0^4 (\\frac{3}{4}y)^2 y\\,dy = 9 + \\frac{9}{16}\\cdot\\frac{256}{4} = 45\\text{ J}\\).</li><li><strong>(5)</strong> Substituting \\(x = y^2\\): \\(\\int_0^2 4x\\,dx + \\int_0^5 y^4\\,dy = 8 + 625 = 633\\text{ J}\\).</li><li><strong>(6)</strong> \\(\\int_0^1 x^3\\,dx + \\int_0^1 x^2(2x\\,dx) = \\frac{1}{4} + \\frac{2}{4} = \\frac{3}{4}\\text{ J}\\).</li><li><strong>(7)</strong> \\(d\\vec{S} = 4t\\,dt\\hat{i} \\implies W = \\int_0^2 12t^2\\,dt = 32\\text{ J}\\).</li></ul>'
    },
    {
      qNo: 6,
      tag: 'Q.',
      questionHtml: '<p>(1) Initial compression in a spring (\\(k = 1000\\text{ N/m}\\)) is \\(2\\text{ m}\\) and final compression is \\(5\\text{ m}\\); find work done by spring force. (2) Find work done by spring force if compressed by \\(x_0\\) from natural length.</p>',
      diagram: { caption: 'Work Done by Spring Force Exercises (Book p. 135)', page: 225, kind: 'question', box: [395, 10, 725, 480] },
      answer: '(1) \\(-10500\\text{ J}\\); (2) \\(-\\frac{1}{2}kx_0^2\\)',
      solutionHtml: '<p><strong>(1)</strong> \\(W_{\\text{sp}} = -\\frac{1}{2}(1000)(5^2 - 2^2) = -500(21) = -10500\\text{ J}\\).<br/><strong>(2)</strong> \\(W_{\\text{sp}} = -\\frac{1}{2}k(x_0^2 - 0) = -\\frac{1}{2}kx_0^2\\).</p>'
    },
    {
      qNo: 7,
      tag: 'Q.',
      questionHtml: '<p>Solve using Work–Energy Theorem (Book pp. 135–136): (1) Free fall from height \\(h\\) with speed \\(u\\); (2) Block slides down rough incline (height \\(h\\), length \\(l\\), angle \\(\\theta\\), \\(\\mu_k\\)) from rest: find \\(v_f\\); (3) \\(10\\text{ kg}\\) block moving at \\(10\\text{ m/s}\\) on rough floor (\\(\\mu=0.2\\)): find stopping distance; (4) Block of mass \\(m\\) hits unattached spring \\(k\\) at \\(v_0\\) on smooth floor: find max compression \\(x_0\\); (5) Block slides on rough floor (\\(\\mu\\), gap \\(l\\)) at \\(v_0\\) into spring \\(k\\): find max compression \\(x_0\\); (6) Block initially at rest at natural length pulled by constant force \\(F_0\\) on rough floor (\\(\\mu\\)) connected to spring \\(k\\): find max elongation \\(x_0\\); (7) Block slides down smooth incline of height \\(h\\) onto rough horizontal surface (\\(\\mu\\)): find speed \\(v_B\\) at bottom and stopping distance \\(x_0\\); (8) Block slides down smooth incline of height \\(h\\) into spring \\(k\\) on smooth floor: find max compression \\(x_0\\).</p>',
      diagram: { caption: 'WET Core Mechanics Problems (Book p. 135 Right)', page: 225, kind: 'question', box: [10, 495, 985, 985] },
      solutionDiagram: { caption: 'Spring Compression with Friction & Forces (Book p. 136)', page: 226, kind: 'solution', box: [10, 10, 985, 985] },
      answer: '(1) \\(v_f = \\sqrt{u^2 + 2gh}\\); (2) \\(\\sqrt{2g(h - \\mu_k l\\cos\\theta)}\\); (3) \\(25\\text{ m}\\); (4) \\(v_0\\sqrt{\\frac{m}{k}}\\); (5) \\(\\mu mg(l+x_0)+\\frac{1}{2}kx_0^2 = \\frac{1}{2}mv_0^2\\); (6) \\(x_0 = \\frac{2(F_0 - \\mu mg)}{k}\\); (7) \\(v_B = \\sqrt{2gh},\\; x_0 = h/\\mu\\); (8) \\(x_0 = \\sqrt{\\frac{2mgh}{k}}\\)',
      solutionHtml: '<p>Applying \\(W_g + W_N + W_f + W_{\\text{sp}} + W_F = \\Delta KE\\): (3) \\(-0.2(100)x = -\\frac{1}{2}(10)(100) \\implies x = 25\\text{ m}\\); (4) \\(-\\frac{1}{2}kx_0^2 = -\\frac{1}{2}mv_0^2 \\implies x_0 = v_0\\sqrt{m/k}\\); (6) \\(F_0 x_0 - \\mu mg x_0 - \\frac{1}{2}kx_0^2 = 0 \\implies x_0 = \\frac{2(F_0-\\mu mg)}{k}\\); (7) \\(mgh - \\mu mg x_0 = 0 \\implies x_0 = h/\\mu\\); (8) \\(mgh = \\frac{1}{2}kx_0^2 \\implies x_0 = \\sqrt{2mgh/k}\\).</p>'
    },
    {
      qNo: 8,
      tag: 'Q.',
      questionHtml: '<p>Solve all 6 Spring-Gravity & Horizontal Release WET problems on Book pp. 137–138: (1) Block \\(m\\) attached to vertical ceiling spring \\(k\\) released from N.L. (max elongation \\(x\\)); (2) Block \\(m\\) dropped from height \\(h\\) onto vertical floor spring \\(k\\); (3) Block \\(m\\) released from rest on rough incline (\\(\\theta, \\mu\\)) distance \\(l_0\\) above unattached spring \\(k\\); (4) Block released from vertical ceiling spring (max elongation \\(h\\)); (5) Block released from compressed unattached spring (\\(x_0\\)) on smooth floor: find speed &amp; KE; (6) Same compressed spring (\\(x_0\\)) at distance \\(l\\) from smooth/rough (\\(\\mu\\)) table cliff of height \\(h\\): find landing speed \\(V_f\\).</p>',
      diagram: { caption: 'Vertical & Inclined Spring WET Set (Book p. 137)', page: 227, kind: 'question', box: [10, 10, 985, 985] },
      solutionDiagram: { caption: 'Table Cliff Spring Release Equation (Book p. 138 Top Left)', page: 228, kind: 'solution', box: [10, 10, 160, 480] },
      answer: '(1) \\(x = \\frac{2mg}{k}\\); (2) \\(mg(h+x_0) = \\frac{1}{2}kx_0^2\\); (3) \\(mg(l_0+x_0)\\sin\\theta - \\mu mg\\cos\\theta(l_0+x_0) = \\frac{1}{2}kx_0^2\\); (4) \\(h = \\frac{2mg}{k}\\) (max vel at \\(mg/k\\)); (5) \\(V = x_0\\sqrt{\\frac{k}{m}}\\), \\(KE = \\frac{1}{2}kx_0^2\\); (6) \\(V_f = \\sqrt{\\frac{k x_0^2}{m} + 2gh - 2\\mu g(x_0 + l)}\\)',
      solutionHtml: '<p>Note in (1) &amp; (4), maximum elongation is \\(\\frac{2mg}{k}\\) while maximum velocity occurs at equilibrium extension \\(\\frac{mg}{k}\\). In (6), \\(mgh - \\mu mg(x_0 + l) + \\frac{1}{2}kx_0^2 = \\frac{1}{2}mV_f^2\\).</p>'
    },
    {
      qNo: 9,
      tag: 'Q.',
      questionHtml: '<p>(1) A particle of mass \\(m\\) attached to a spring (natural length \\(2\\text{ m}\\), constant \\(k\\)) is released from rest when the spring is horizontal and stretched to \\(3\\text{ m}\\); when it swings vertically downward its length is \\(5\\text{ m}\\). Find speed \\(V_f\\). (2) A bead slides along a smooth horizontal rod from \\(A\\) (spring length \\(5\\text{ m}\\), at \\(53^\\circ\\) to vertical) to \\(B\\) directly under the peg (length \\(3\\text{ m}\\)), where spring N.L. is \\(2\\text{ m}\\). Find speed \\(V_B\\).</p>',
      diagram: { caption: 'Swinging Spring Pendulum (True Natural Length Trap!) (Book p. 138)', page: 228, kind: 'question', box: [165, 10, 985, 480] },
      solutionDiagram: { caption: 'Horizontal Rod Bead with Spring (Book p. 138 Top Right)', page: 228, kind: 'solution', box: [10, 495, 385, 985] },
      answer: '(1) \\(5mg - \\frac{1}{2}k(3^2 - 1^2) = \\frac{1}{2}mV_f^2 \\implies V_f = \\sqrt{10g - \\frac{8k}{m}}\\); (2) \\(V_B = \\sqrt{\\frac{8k}{m}}\\)',
      solutionHtml: '<p>Always measure \\(x_i, x_f\\) from <strong>Natural Length</strong> (\\(2\\text{ m}\\)): <strong>(1)</strong> \\(x_i = 3-2 = 1\\text{ m},\\; x_f = 5-2 = 3\\text{ m} \\implies 5mg - \\frac{1}{2}k(3^2 - 1^2) = \\frac{1}{2}mV_f^2\\).<br/><strong>(2)</strong> \\(x_i = 5-2 = 3\\text{ m},\\; x_f = 3-2 = 1\\text{ m} \\implies -\\frac{1}{2}k(1^2 - 3^2) = \\frac{1}{2}mV_B^2 \\implies V_B = \\sqrt{\\frac{8k}{m}}\\).</p>'
    },
    {
      qNo: 10,
      tag: 'Q.',
      questionHtml: '<p>Find speeds after displacement \\(h\\) using WET: (1) Atwood \\(m\\) &amp; \\(2m\\) released from rest; (2) Block \\(m\\) on rough horizontal table (\\(\\mu\\)) connected to spring \\(k\\) (at N.L.) and hanging block \\(m\\); (3) Pulley-constraint block \\(m\\) on table (left) pulled by hanging \\(4m\\) over movable pulley as \\(4m\\) descends by \\(h\\) (\\(m\\) moves \\(2h\\)).</p>',
      diagram: { caption: 'Coupled Pulley & Spring Systems via WET (Book pp. 138–139)', page: 228, kind: 'question', box: [390, 495, 985, 985] },
      solutionDiagram: { caption: 'Movable Pulley 4m–m System Solution (Book p. 139 Top Left)', page: 229, kind: 'solution', box: [10, 10, 500, 480] },
      answer: '(1) \\(v = \\sqrt{\\frac{2gh}{3}}\\); (2) \\(mgh - \\mu mgh - \\frac{1}{2}kh^2 = mv^2\\); (3) \\(V_B = \\sqrt{\\frac{gh}{2}},\\; V_A = \\sqrt{2gh}\\)',
      solutionHtml: '<p><strong>(1)</strong> \\((2mgh - mgh) = \\frac{1}{2}(3m)v^2 \\implies v = \\sqrt{\\frac{2gh}{3}}\\).<br/><strong>(2)</strong> \\(-\\frac{1}{2}kh^2 - \\mu mgh + mgh = \\frac{1}{2}(2m)v^2\\).<br/><strong>(3)</strong> As \\(B\\) (\\(4m\\)) drops \\(h\\), \\(A\\) (\\(m\\)) moves \\(2h\\) and \\(V_A = 2V_B = 2V_0\\): \\(4mgh - mg(2h) = \\frac{1}{2}(4m)V_0^2 + \\frac{1}{2}m(2V_0)^2 \\implies 2mgh = 4mV_0^2 \\implies V_B = \\sqrt{gh/2},\\; V_A = \\sqrt{2gh}\\).</p>'
    },
    {
      qNo: 11,
      tag: 'Q.',
      questionHtml: '<p>(1) A ring of mass \\(2\\text{ kg}\\) on a smooth horizontal curved track starting from \\(A\\) (\\(6\\text{ m}\\) from peg, spring N.L. \\(1\\text{ m},\\; k=10\\text{ N/m}\\)) reaches \\(B\\) (\\(3\\text{ m}\\) from peg) with speed \\(5\\text{ m/s}\\) under an unknown variable force \\(F\\); find \\(W_F\\). (2) Block \\(m_1\\) rests on \\(m_2\\) moved together by distance \\(x\\); find net work by static friction. (3) Find work done by constant-magnitude tangential force \\(F\\) from \\(A\\) to \\(B\\), and by kinetic friction around circle of radius \\(R\\). (4) A body of mass \\(m\\) is slowly hauled up a rough curved hill (height \\(h\\), horizontal base \\(x\\), coefficient \\(\\mu\\)) by tangential force \\(F\\); find \\(W_F\\).</p>',
      diagram: { caption: 'Curved Ring, Friction Pair & Rough Hill Haul Qs (Book pp. 139–140)', page: 229, kind: 'question', box: [505, 10, 985, 985] },
      solutionDiagram: { caption: 'Rough Hill Slowly Hauled Derivation (Book p. 140 Left)', page: 230, kind: 'solution', box: [10, 10, 625, 485] },
      answer: '(1) \\(W_F = -80\\text{ J}\\); (2) Net \\(W_{f_s} = 0\\); (3) \\(\\pm F\\times\\text{path length},\\; W_f = -2\\pi R\\mu mg\\); (4) \\(W_F = mgh + \\mu mgx\\)',
      solutionHtml: '<p><strong>(1)</strong> \\(x_i = 6-1 = 5,\\; x_f = 3-1 = 2 \\implies -\\frac{1}{2}(10)(2^2 - 5^2) + W_F = \\frac{1}{2}(2)(25) \\implies 105 + W_F = 25 \\implies W_F = -80\\text{ J}\\).<br/><strong>(4)</strong> Since \\(\\Delta KE = 0\\), \\(-mgh - \\int \\mu mg\\cos\\theta\\,ds + W_F = 0\\). Using \\(ds\\cos\\theta = dx\\), \\(\\int \\mu mg\\cos\\theta\\,ds = \\mu mgx \\implies W_F = mgh + \\mu mgx\\).</p>'
    },
    {
      qNo: 12,
      tag: 'PYQ',
      syllabusTag: 'JEE Main Frequent',
      questionHtml: '<p>Solve using WET (\\(W_{\\text{all}} = \\Delta KE\\)): (1) \\(m = 2\\text{ kg}\\), \\(x = t^4\\), find work done from \\(t=0\\) to \\(t=2\\text{ s}\\); (2) \\(m = 2\\text{ kg}\\), \\(v = 2t^2\\), find work done from \\(t=0\\) to \\(t=3\\text{ s}\\) (note book printed \\(t=2\\) next to \\(2\\times 3^2=18\\)); (3) \\(m = 2\\text{ kg}\\) starts from rest at \\(x=0\\) with \\(v = 4x^{3/2}\\), find work done from \\(x=0\\) to \\(x=4\\text{ m}\\); (4) \\(m = 1\\text{ kg}\\) moves as \\(x = \\sqrt{t} - 2\\), find work done from \\(t=1\\) to \\(t=2\\text{ s}\\).</p>',
      diagram: { caption: 'Calculus Kinematics Work-Energy Theorem Set (Book p. 140)', page: 230, kind: 'question', box: [10, 495, 985, 985] },
      answer: '(1) \\(1024\\text{ J}\\); (2) \\(324\\text{ J}\\); (3) \\(1024\\text{ J}\\); (4) \\(-\\frac{1}{16}\\text{ J}\\)',
      solutionHtml: '<p>Instead of messy integration, simply use \\(W = \\frac{1}{2}m(v_f^2 - v_i^2)\\): (1) \\(v(2) = 32 \\implies \\frac{1}{2}(2)(32^2) = 1024\\text{ J}\\); (2) \\(v(3)=18 \\implies \\frac{1}{2}(2)(18^2) = 324\\text{ J}\\); (3) \\(v(4) = 4(4^{3/2}) = 32 \\implies 1024\\text{ J}\\); (4) \\(v(1)=1/2,\\; v(2)=1/(2\\sqrt{2}) \\implies \\frac{1}{2}(1)(\\frac{1}{8} - \\frac{1}{4}) = -\\frac{1}{16}\\text{ J}\\).</p>'
    },
    {
      qNo: 13,
      tag: 'Q.',
      questionHtml: '<p>(1) A pendulum bob of length \\(R\\) is released from horizontal position; find speed \\(V_A\\), tension \\(T_A\\), \\(a_c\\), and \\(a_t\\) at lowest point \\(A\\). (2) Find speed \\(V\\), \\(a_t\\), and tension \\(T\\) when string makes angle \\(\\theta = 60^\\circ\\) with vertical (take \\(m=2\\text{ kg},\\; R=10\\text{ m}\\)). (3) A particle dropped from rim inside a smooth fixed hemisphere of radius \\(R\\) reaches bottom: find speed \\(V\\) and normal \\(N\\). (4) A particle dropped from height \\(8R\\) above a smooth semicircular bowl of radius \\(R\\) (total drop \\(9R\\)) reaches lowest point \\(A\\): find \\(V_A\\).</p>',
      diagram: { caption: 'Pendulum & Smooth Bowl Vertical Circle Qs (Book p. 141)', page: 231, kind: 'question', box: [100, 10, 985, 985] },
      solutionDiagram: { caption: 'Height 8R Above Bowl Solution (Book p. 142 Top Left)', page: 232, kind: 'solution', box: [10, 10, 260, 480] },
      answer: '(1) \\(V_A=\\sqrt{2gR},\\; T_A=3mg,\\; a_c=2g,\\; a_t=0\\); (2) \\(V=10\\text{ m/s},\\; a_t=g\\sin 60^\\circ,\\; T=30\\text{ N}\\); (3) \\(V=\\sqrt{2gR},\\; N=3mg\\); (4) \\(V_A = \\sqrt{18gR}\\)',
      solutionHtml: '<p><strong>(1)</strong> \\(mgR = \\frac{1}{2}mV_A^2 \\implies V_A = \\sqrt{2gR}\\), \\(T_A = mg + m(2gR)/R = 3mg\\).<br/><strong>(2)</strong> \\(h = R\\cos 60^\\circ = 5\\text{ m} \\implies V = \\sqrt{2g(5)} = 10\\text{ m/s}\\); \\(T - 20\\cos 60^\\circ = \\frac{2(100)}{10} \\implies T = 30\\text{ N}\\).<br/><strong>(3)</strong> \\(V=\\sqrt{2gR},\\; N=3mg\\).<br/><strong>(4)</strong> Total vertical drop is \\(8R + R = 9R \\implies V_A = \\sqrt{2g(9R)} = \\sqrt{18gR}\\).</p>'
    },
    {
      qNo: 14,
      tag: 'Q.',
      questionHtml: '<p>Solve the Vertical Circular Motion (VCM) set (Book pp. 142–145): (1) Lowest velocity \\(V_A\\) so string reaches horizontal \\(B\\) and stops; (2) Given \\(V_A = \\sqrt{gR}\\), find max height and max angle \\(\\theta\\) (also if \\(V_A = \\sqrt{1.5gR}\\)); (3) Given \\(V_A = \\sqrt{10gR}\\), find \\(v, T\\) at \\(A, B, C\\) and \\(T_{\\max}/T_{\\min}\\); (4) A small bob on \\(1\\text{ m}\\) string has \\(T_{\\max} : T_{\\min} = 5 : 1\\); find speed at highest point; (5) Stationary pendulum hit horizontally at \\(u = \\sqrt{3gl}\\); find angle \\(\\theta\\) above horizontal where string slacks.</p>',
      diagram: { caption: 'VCM Velocity, Tension & Slack Angle Problems (Book pp. 144–145)', page: 234, kind: 'question', box: [10, 495, 920, 985] },
      solutionDiagram: { caption: '5:1 Ratio, Slack Angle & Pin Pendulum (Book p. 145)', page: 235, kind: 'solution', box: [10, 10, 985, 985] },
      answer: '(1) \\(V_A = \\sqrt{2gR}\\); (2) \\(h_{\\max}=R/2,\\; \\theta=60^\\circ\\) (for \\(\\sqrt{1.5gR}\\), \\(\\theta=\\cos^{-1}(1/4)\\)); (3) \\(T_A=11mg, T_B=8mg, T_C=5mg\\), ratio \\(11:5\\); (4) \\(5\\text{ m/s}\\); (5) \\(\\cos\\theta = 1/3\\)',
      solutionHtml: '<p><strong>(2)</strong> \\(mgR(1-\\cos\\theta) = \\frac{1}{2}m(gR) \\implies \\cos\\theta = 1/2 \\implies \\theta=60^\\circ\\).<br/><strong>(3)</strong> \\(V_A=\\sqrt{10gR},\\; V_B=\\sqrt{8gR},\\; V_C=\\sqrt{6gR} \\implies T_A=11mg,\\; T_B=8mg,\\; T_C=5mg\\).<br/><strong>(4)</strong> \\(\\frac{mg + m(v^2+4gl)/l}{mv^2/l - mg} = 5 \\implies 4v^2/l = 10g \\implies v = \\sqrt{2.5(10)(1)} = 5\\text{ m/s}\\).<br/><strong>(5)</strong> Slack (\\(T=0\\)) at \\(v^2 = gl\\cos\\theta\\); WET gives \\(gl\\cos\\theta = 3gl - 2gl(1+\\cos\\theta) \\implies 3\\cos\\theta = 1 \\implies \\cos\\theta = 1/3\\).</p>'
    },
    {
      qNo: 15,
      tag: 'Q.',
      questionHtml: '<p>A simple pendulum of mass \\(M\\) and length \\(L = 7\\text{ m}\\) is released from rest at angle \\(\\alpha = 37^\\circ\\). A pin is located \\(l = 4\\text{ m}\\) below the pivot. After hitting the pin, find \\(\\cos\\theta\\) where \\(\\theta\\) is the maximum angle on the other side.</p>',
      diagram: { caption: 'Pendulum Hitting Pin Below Pivot (Book p. 145)', page: 235, kind: 'question', box: [470, 495, 985, 985] },
      answer: '\\(\\cos\\theta = \\frac{L\\cos\\alpha - l}{L - l} = \\frac{7(0.8) - 4}{7 - 4} = \\frac{1.6}{3} = \\frac{8}{15}\\)',
      solutionHtml: '<p>By conservation of mechanical energy, the bob rises to the same vertical depth below the pivot: \\(L\\cos\\alpha = l + (L - l)\\cos\\theta \\implies \\cos\\theta = \\frac{L\\cos\\alpha - l}{L - l} = \\frac{5.6 - 4}{3} = \\frac{8}{15}\\).</p>'
    },
    {
      qNo: 16,
      tag: 'Homework',
      questionHtml: '<p>Solve the vertical circular track problems on Book p. 146: (1) Find minimum spring compression \\(x\\) so unattached block completes vertical circle of radius \\(R\\); (2) Find minimum drop height \\(h_{\\min}\\) on smooth loop-the-loop of radius \\(R\\); (3) Find angle \\(\\theta\\) from vertical where particle loses contact if dropped from \\(h = 3R/2\\) [H.W.: also if \\(h = 7R/4\\)]; (4) Find normal force applied by track at \\(A\\) and \\(C\\) if dropped from \\(h = 5R\\).</p>',
      diagram: { caption: 'Loop-the-Loop Track & Spring Launch Problems (Book p. 146)', page: 236, kind: 'question', box: [10, 495, 975, 985] },
      solutionDiagram: { caption: 'Spring Launch to Complete Circle (Book p. 146 Bottom Left)', page: 236, kind: 'solution', box: [600, 10, 985, 485] },
      answer: '(1) \\(x = \\sqrt{\\frac{5gRm}{k}}\\); (2) \\(h_{\\min} = \\frac{5R}{2}\\); (3) \\(\\cos\\theta = 1/3\\) [H.W.: \\(\\theta = 60^\\circ\\)]; (4) \\(N_A = 11mg,\\; N_C = 5mg\\)',
      solutionHtml: '<p><strong>(1)</strong> \\(\\frac{1}{2}kx^2 = \\frac{1}{2}m(5gR) \\implies x = \\sqrt{5mgR/k}\\).<br/><strong>(2)</strong> \\(mgh = \\frac{5}{2}mgR \\implies h_{\\min} = 5R/2\\).<br/><strong>(3)</strong> \\(mg(\\frac{3R}{2}) - mgR(1+\\cos\\theta) = \\frac{1}{2}m(gR\\cos\\theta) \\implies \\cos\\theta = 1/3\\). (For \\(h=7R/4\\), \\(\\frac{3}{4} = \\frac{3}{2}\\cos\\theta \\implies \\theta = 60^\\circ\\)).<br/><strong>(4)</strong> \\(V_A=\\sqrt{10gR},\\; V_C=\\sqrt{6gR} \\implies N_A = 11mg,\\; N_C = 5mg\\).</p>'
    },
    {
      qNo: 17,
      tag: 'Homework',
      questionHtml: '<p>A particle starts from rest at the top of a fixed smooth hemisphere of radius \\(R\\). Find \\(\\cos\\theta\\) where it loses contact. [H.W. Challenge: Find horizontal distance from the centre of hemisphere where it strikes the ground!]</p>',
      diagram: { caption: 'Sliding Off Top of Smooth Hemisphere (Book p. 147)', page: 237, kind: 'question', box: [10, 10, 625, 485] },
      answer: '\\(\\cos\\theta = 2/3\\) (strikes ground at \\(\\approx 1.46\\,R\\) from centre)',
      solutionHtml: '<p>\\(mg(R - R\\cos\\theta) = \\frac{1}{2}mv^2\\) and \\(mg\\cos\\theta = \\frac{mv^2}{R} \\implies 2(1-\\cos\\theta) = \\cos\\theta \\implies \\cos\\theta = 2/3\\). Using subsequent projectile motion from height \\(2R/3\\) at speed \\(\\sqrt{2gR/3}\\) gives horizontal strike distance \\(\\approx 1.46\\,R\\).</p>'
    },
    {
      qNo: 18,
      tag: 'Q.',
      questionHtml: '<p>(1) Two particles \\(A\\) and \\(B\\) (each mass \\(m\\)) are connected by a massless string over a smooth peg with \\(A\\) on a rough table and \\(B\\) released from angle \\(\\theta\\) with vertical. Find minimum \\(\\mu\\) so \\(A\\) does not slip during \\(B\\)’s swing. (2) A small sphere \\(m\\) connected to nail \\(O\\) moves in a circle of radius \\(r\\) on a smooth \\(37^\\circ\\) inclined plane. If it just completes the circle with speed \\(u\\) at top \\(A\\), find \\(u\\) and tension at lowest point \\(C\\).</p>',
      diagram: { caption: 'Peg-Table Friction & Inclined Plane Vertical Circle (Book p. 147)', page: 237, kind: 'question', box: [10, 495, 985, 985] },
      solutionDiagram: { caption: 'Peg-Table Block Problem Statement (Book p. 147 Bottom Left)', page: 237, kind: 'solution', box: [645, 10, 985, 485] },
      answer: '(1) \\(\\mu_{\\min} = 3 - 2\\cos\\theta\\); (2) \\(u = \\sqrt{\\frac{3gr}{5}},\\; T_C = \\frac{18mg}{5}\\)',
      solutionHtml: '<p><strong>(1)</strong> Maximum tension occurs at lowest point of \\(B\\): \\(T_{\\max} = mg + 2mg(1-\\cos\\theta) = mg(3-2\\cos\\theta) \\le \\mu mg \\implies \\mu_{\\min} = 3 - 2\\cos\\theta\\).<br/><strong>(2)</strong> Effective gravity along incline is \\(g_{\\text{eff}} = g\\sin 37^\\circ = \\frac{3g}{5}\\). Thus critical top speed \\(u = \\sqrt{g_{\\text{eff}} r} = \\sqrt{\\frac{3gr}{5}}\\), and bottom tension \\(T_C = 6mg_{\\text{eff}} = \\frac{18mg}{5}\\).</p>'
    },
    {
      qNo: 19,
      tag: 'Q.',
      questionHtml: '<p>Conservative Force &amp; Potential Energy set (Book p. 149): (1) For \\(\\vec{F} = -4x\\hat{i} + 10\\hat{j} + 20\\hat{k}\\), if \\(U(0,0,0) = 20\\text{ J}\\), find \\(U(1,2,3)\\); (2) Given \\(U = x^2 y^2\\), find \\(\\vec{F}\\) at \\((2,3)\\); (3) Given \\(U = 5xy\\), find \\(\\vec{F}\\) at \\((2,3)\\); (4) Given \\(U = ax^2 - bxy^2\\), find \\(\\vec{F}\\); (5) Given \\(U = x^2 + y^2 + z^2\\), find \\(\\vec{F}\\); (6) Given \\(U = x^2 - 8x\\), find equilibrium position \\(x\\).</p>',
      diagram: { caption: 'Force–Potential Energy Conversion Questions (Book p. 149)', page: 239, kind: 'question', box: [10, 495, 675, 985] },
      solutionDiagram: { caption: 'U at (1,2,3) Integral Setup (Book p. 149 Middle Left)', page: 239, kind: 'solution', box: [320, 10, 560, 480] },
      answer: '(1) \\(-58\\text{ J}\\); (2) \\(-36\\hat{i} - 24\\hat{j}\\); (3) \\(-15\\hat{i} - 10\\hat{j}\\); (4) \\((-2ax + by^2)\\hat{i} + (2bxy)\\hat{j}\\); (5) \\(-2x\\hat{i} - 2y\\hat{j} - 2z\\hat{k}\\); (6) \\(x = 4\\)',
      solutionHtml: '<p><strong>(1)</strong> \\(U_f - 20 = -(\\int_0^1 -4x\\,dx + \\int_0^2 10\\,dy + \\int_0^3 20\\,dz) = -(-2 + 20 + 60) = -78 \\implies U_f = -58\\text{ J}\\).<br/><strong>(2)–(5)</strong> Use \\(\\vec{F} = -\\nabla U\\) (note for (3) \\(U=5xy\\) gives \\(F_x = -5y = -15,\\; F_y = -5x = -10\\)).<br/><strong>(6)</strong> \\(dU/dx = 2x - 8 = 0 \\implies x = 4\\).</p>'
    },
    {
      qNo: 20,
      tag: 'Q.',
      questionHtml: '<p>Equilibrium &amp; Potential Energy Graphs (Book pp. 150–152): (1) Classify \\(x=4\\) for \\(U = x^2 - 8x\\); (2) Find and classify equilibrium points for \\(U = \\frac{x^3}{3} - 9x\\); (3) From given \\(U\\text{–}x\\) curve, identify unstable (\\(B, F\\)), stable (\\(D, H\\)), neutral (\\(J, K\\)); (4) From given \\(F\\text{–}x\\) curve, identify stable (\\(A, E\\)) and unstable (\\(C, G\\)) points; (5) Interatomic potential \\(U(x) = \\frac{a}{x^{12}} - \\frac{b}{x^6}\\): find stable equilibrium separation; (6) \\(U = ax^2 - bx\\): find equilibrium position &amp; type; (7) \\(U = 15 + (x-3)^2\\text{ J}\\) with \\(KE = 50\\text{ J}\\) at \\(x=5\\text{ m}\\): find \\(KE_{\\max}\\); (8) Comprehension (\\(m=2\\text{ kg}\\) on \\(U\\text{–}x\\) graph with \\(U(2)=15\\text{ J},\\; U(5)=-15\\text{ J},\\; U_{\\text{rel}}=10\\text{ J}\\) at \\(x=2+\\Delta x\\)): find motion direction at origin, \\(v_{\\max}\\) after release from \\(x=2+\\Delta x\\), and nature at \\(x=-5, x=10\\).</p>',
      diagram: { caption: 'Equilibrium Points on U–x and F–x Graphs (Book p. 151)', page: 241, kind: 'graph', box: [10, 10, 975, 985] },
      solutionDiagram: { caption: 'Comprehension U–x Graph & Energy Conservation (Book p. 152)', page: 242, kind: 'graph', box: [10, 10, 690, 480] },
      answer: '(1) Stable; (2) \\(x=3\\) stable, \\(x=-3\\) unstable; (3) \\(B,F\\) unstable, \\(D,H\\) stable, \\(J,K\\) neutral; (4) \\(A,E\\) stable, \\(C,G\\) unstable; (5) \\(x = (2a/b)^{1/6}\\); (6) \\(x = b/(2a)\\) stable; (7) \\(54\\text{ J}\\); (8)(a) \\(-x\\), (b) \\(5\\text{ m/s}\\), (c) \\(x=-5\\) stable, \\(x=10\\) unstable',
      solutionHtml: '<p>Note in (2) for \\(U = x^3/3 - 9x\\), \\(U\'\'(3) = +6 > 0\\) so \\(x=+3\\) is <em>stable</em> (correcting the book’s typo) and \\(x=-3\\) is unstable. In (8)(b), released from \\(U_i = 10\\text{ J}\\) it reaches \\(U_{\\min} = -15\\text{ J}\\) so \\(KE_{\\max} = 10 - (-15) = 25\\text{ J} \\implies v_{\\max} = \\sqrt{2(25)/2} = 5\\text{ m/s}\\).</p>'
    },
    {
      qNo: 21,
      tag: 'Q.',
      questionHtml: '<p>Solve via Mechanical Energy Conservation: (1) Ball dropped down smooth curved track of height \\(h\\) hits spring \\(k\\): find \\(x_{\\max}\\) and bottom speed \\(V\\); (2) Find speed \\(V_A\\) at lowest point of vertical circle if speed at top \\(C\\) is \\(\\sqrt{gR}\\); (3) Blocks \\(M_A = 5\\text{ kg}\\) (on smooth \\(37^\\circ\\) incline) and \\(M_B = 4\\text{ kg}\\) (hanging on movable pulley) are released from rest: find speed of \\(B\\) after \\(A\\) slides \\(1\\text{ m}\\) down the incline.</p>',
      diagram: { caption: 'Coupled Incline-Pulley Energy Conservation (Book pp. 152–153)', page: 243, kind: 'question', box: [350, 10, 985, 480] },
      solutionDiagram: { caption: 'Smooth Track Spring Compression & Speed (Book p. 152 Right)', page: 242, kind: 'solution', box: [250, 495, 920, 985] },
      answer: '(1) \\(x_{\\max} = \\sqrt{\\frac{2mgh}{k}},\\; V = \\sqrt{2gh}\\); (2) \\(V_A = \\sqrt{5gR}\\); (3) \\(v_B = \\frac{1}{2}\\sqrt{\\frac{g}{3}}\\)',
      solutionHtml: '<p><strong>(3)</strong> When \\(A\\) moves \\(1\\text{ m}\\) down incline, \\(B\\) rises \\(1/2\\text{ m}\\), so \\(v_A = 2v_B = 2v\\). Gain in KE = Loss in PE: \\(\\frac{1}{2}(5)(2v)^2 + \\frac{1}{2}(4)v^2 = 5g\\sin 37^\\circ (1) - 4g(1/2) \\implies 12v^2 = 3g - 2g = g \\implies v = \\frac{1}{2}\\sqrt{\\frac{g}{3}}\\).</p>'
    },
    {
      qNo: 22,
      tag: 'PYQ',
      syllabusTag: 'JEE Main Frequent',
      questionHtml: '<p>Solve the Power &amp; Efficiency problems (Book pp. 153–155): (1) \\(W = 4t^2 + 3t\\): find power at \\(t=2\\text{ s}\\); (2) \\(10\\text{ kg}\\) block moving at \\(100\\text{ m/s}\\) on rough floor (\\(\\mu=0.2\\)): find power of friction &amp; gravity at \\(t=5\\text{ s}\\) (also instantaneous gravity power for a projectile); (3) \\(P = 2t^2 + t\\): find \\(P_{\\text{inst}}\\) at \\(t=2\\text{ s}\\) and \\(P_{\\text{avg}}\\) from \\(t=0\\) to \\(2\\text{ s}\\); (4) Body moves unidirectionally under constant power \\(P\\): find time-dependence of displacement \\(S\\); (5) Lift of \\(a = 2\\text{ m/s}^2\\) upward from rest carries \\(2\\text{ kg}\\) block: find power supplied by tension &amp; gravity at \\(t=5\\text{ s}\\) in ground frame; (6) Water pump rated \\(600\\text{ W}\\) at \\(75\\%\\) efficiency lifts water \\(40\\text{ m}\\): find mass drawn in \\(2\\text{ hours}\\); (7) Windmill of facing area \\(10\\text{ m}^2\\) receives air (\\(\\rho = 1.2\\text{ kg/m}^3\\)) at \\(20\\text{ m/s}\\) with \\(33.3\\%\\) efficiency: find electrical power output in kW.</p>',
      diagram: { caption: 'Power, Constant-Power Motion & Water Pump Qs (Book p. 154)', page: 244, kind: 'question', box: [10, 10, 985, 985] },
      solutionDiagram: { caption: 'Windmill Power Derivation (Book p. 155 Top Left)', page: 245, kind: 'solution', box: [10, 10, 405, 480] },
      answer: '(1) \\(19\\text{ W}\\); (2) \\(-1800\\text{ W},\\; 0\\); (3) \\(10\\text{ W},\\; \\frac{11}{3}\\text{ W}\\); (4) \\(S \\propto t^{3/2}\\); (5) \\(P_T=240\\text{ W},\\; P_g=-200\\text{ W}\\); (6) \\(8100\\text{ kg}\\); (7) \\(16\\text{ kW}\\)',
      solutionHtml: '<ul><li><strong>(1)</strong> \\(P = 8t+3 = 19\\text{ W}\\). <strong>(2)</strong> \\(v(5) = 100 - 2(5) = 90\\text{ m/s} \\implies P_f = -20 \\times 90 = -1800\\text{ W},\\; P_g = 0\\).</li><li><strong>(3)</strong> \\(P(2) = 10\\text{ W}\\); \\(P_{\\text{avg}} = \\frac{1}{2}\\int_0^2 (2t^2+t)\\,dt = \\frac{1}{2}(\\frac{16}{3}+2) = \\frac{11}{3}\\text{ W}\\).</li><li><strong>(4)</strong> \\(mv\\frac{dv}{dt} = P \\implies v \\propto t^{1/2} \\implies S \\propto t^{3/2}\\).</li><li><strong>(5)</strong> \\(v(5) = 10\\text{ m/s},\\; T = 24\\text{ N} \\implies P_T = 240\\text{ W},\\; P_g = -200\\text{ W}\\).</li><li><strong>(6)</strong> \\(P_{\\text{out}} = 450\\text{ W} \\implies m = \\frac{450}{10\\times 40}\\times 7200 = 8100\\text{ kg}\\).</li><li><strong>(7)</strong> \\(P_{\\text{out}} = \\frac{1}{3}\\left(\\frac{1}{2}\\rho A v^3\\right) = \\frac{1}{6}(1.2)(10)(20^3) = 16000\\text{ W} = 16\\text{ kW}\\).</li></ul>'
    },
    {
      qNo: 23,
      tag: 'Q.',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: '<p>Adv. Q1: Masses \\(A = 3\\text{ kg}\\) and \\(B = 6\\text{ kg}\\) are connected over fixed pulleys with springs \\(S_1\\) (\\(160\\text{ N/m}\\)) and \\(S_2\\) (\\(40\\text{ N/m}\\)) anchored below at natural length. Find maximum elongation of \\(S_1\\) after release from rest (\\(g = 9.8\\text{ m/s}^2\\)).</p>',
      diagram: { caption: 'Adv: Coupled Pulley-Double Spring Maximum Elongation (Book pp. 155–156)', page: 245, kind: 'question', box: [290, 495, 985, 985] },
      answer: '\\(x = 0.294\\text{ m}\\)',
      solutionHtml: '<p>At max elongation \\(x\\), \\(\\Delta K = 0\\). Loss in gravity PE = gain in spring PE: \\(6gx - 3gx = \\frac{1}{2}(k_1 + k_2)x^2 \\implies 3g = \\frac{1}{2}(200)x \\implies x = \\frac{3\\times 9.8}{100} = 0.294\\text{ m}\\).</p>'
    },
    {
      qNo: 24,
      tag: 'Q.',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: '<p>Adv. Q2: A block of mass \\(m\\) rests on a rough floor (\\(\\mu_k\\)) attached to a nonlinear spring \\(F = kx^3\\) (initially unstretched). A constant force \\(P = \\frac{5\\mu_k mg}{4}\\) starts pulling it. Find maximum extension in the spring.</p>',
      diagram: { caption: 'Adv: Nonlinear Spring F = kx³ with Friction (Book p. 156)', page: 246, kind: 'question', box: [70, 10, 740, 480] },
      answer: '\\(x = \\left(\\frac{\\mu_k mg}{k}\\right)^{1/3}\\)',
      solutionHtml: '<p>WET from rest to rest: \\(Px - \\int_0^x kx^3\\,dx - \\mu_k mg x = 0 \\implies \\frac{5}{4}\\mu_k mg x - \\frac{kx^4}{4} - \\mu_k mg x = 0 \\implies \\frac{\\mu_k mg}{4} = \\frac{kx^3}{4} \\implies x = \\left(\\frac{\\mu_k mg}{k}\\right)^{1/3}\\).</p>'
    },
    {
      qNo: 25,
      tag: 'Q.',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: '<p>Adv. Q3: A particle of mass \\(m\\) starts from rest at origin with kinetic energy changing as \\(dK/dt = \\gamma t\\). What are \\(v(t), a(t), x(t)\\)? Also Adv. Q4: Two identical particles \\(m\\) connected by a light string sit symmetrically on opposite sides of a smooth fixed cylinder of radius \\(R\\) and are slightly displaced. Find (a) speed \\(v(\\theta)\\); (b) relation for \\(\\theta\\) when the rising particle loses contact; (c) tangential acceleration \\(a_t(\\theta)\\) while in contact.</p>',
      diagram: { caption: 'Adv: Smooth Cylinder Sliding Chain of Two Particles (Book p. 156)', page: 246, kind: 'question', box: [10, 495, 985, 985] },
      answer: 'Q3: \\(v \\propto t,\\; F = \\text{const},\\; x \\propto t^2\\); Q4: (a) \\(v = \\sqrt{gR(\\theta - \\sin\\theta)}\\), (b) \\(\\sin\\theta = \\theta/2\\), (c) \\(a_t = g\\sin^2(\\theta/2)\\)',
      solutionHtml: '<p><strong>Q3:</strong> \\(mv\\frac{dv}{dt} = \\gamma t \\implies v^2 = \\frac{\\gamma}{m}t^2 \\implies v \\propto t\\), \\(F = \\text{const}\\), \\(x \\propto t^2\\).<br/><strong>Q4:</strong> (a) \\(mgR\\theta - mgR\\sin\\theta = \\frac{1}{2}(2m)v^2 \\implies v^2 = gR(\\theta - \\sin\\theta)\\).<br/>(b) Breakaway (\\(N=0\\)): \\(v^2 = gR\\cos(\\theta - \\pi/2) = gR\\sin\\theta \\implies \\theta - \\sin\\theta = \\sin\\theta \\implies \\sin\\theta = \\theta/2\\).<br/>(c) Adding \\(T + mg\\sin(\\theta-\\pi/2) = ma\\) and \\(mg - T = ma\\) gives \\(mg(1-\\cos\\theta) = 2ma \\implies a = g\\sin^2(\\theta/2)\\).</p>'
    },
    {
      qNo: 26,
      tag: 'Q.',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: '<p>Adv. Q5 (Matrix Match): A particle moves along quarter-circle \\(AB\\) of radius \\(R\\) under constant-magnitude force \\(F\\): \\(\\vec{F}_1\\) always along \\(+y\\); \\(\\vec{F}_2\\) always towards point \\(B\\); \\(\\vec{F}_3\\) always tangent to arc \\(AB\\); \\(\\vec{F}_4\\) always along \\(+x\\). Match work done A, B, C, D with p (\\(\\sqrt{2}FR\\)), q (\\(FR/\\sqrt{2}\\)), r (\\(FR\\)), s (\\(\\pi FR/2\\)).</p>',
      diagram: { caption: 'Adv: Matrix Match Work Done on Quarter Circle (Book p. 157)', page: 247, kind: 'question', box: [10, 10, 985, 480] },
      answer: 'A–(r), B–(p), C–(s), D–(r)',
      solutionHtml: '<p>\\(W_{F_1} = FR\\) (r); \\(W_{F_2} = \\int_0^{\\pi/2} FR\\cos(45^\\circ - \\theta/2)\\,d\\theta = \\sqrt{2}FR\\) (p, notice \\(F_2\\) always points along chord \\(PB\\), whose length at start is \\(\\sqrt{2}R\\)); \\(W_{F_3} = F(\\pi R/2)\\) (s); \\(W_{F_4} = FR\\) (r).</p>'
    },
    {
      qNo: 27,
      tag: 'Q.',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: '<p>Adv. Q6: Two blocks \\(m_1 = 3\\text{ kg}\\) and \\(m_2 = 5\\text{ kg}\\) connected by a spring (\\(k=200\\text{ N/m}\\), initially N.L.) sit on a rough floor (\\(\\mu = 0.2\\)). Find the minimum constant horizontal force \\(F\\) on \\(m_1\\) to make \\(m_2\\) slide.</p>',
      diagram: { caption: 'Adv: Minimum Constant Force to Slide Rear Block via Spring (Book p. 157)', page: 247, kind: 'question', box: [10, 495, 535, 985] },
      answer: '\\(F = \\mu m_1 g + \\frac{\\mu m_2 g}{2} = 11\\text{ N}\\)',
      solutionHtml: '<p>At max extension \\(x\\) of \\(m_1\\) (just before \\(m_2\\) moves, \\(\\Delta K = 0\\)): \\(Fx - \\frac{1}{2}kx^2 - \\mu m_1 g x = 0 \\implies F = \\frac{1}{2}kx + \\mu m_1 g\\). For \\(m_2\\) to just slip, \\(kx = \\mu m_2 g \\implies F = \\mu m_1 g + \\frac{\\mu m_2 g}{2} = 0.2(30) + 0.2(25) = 11\\text{ N}\\).</p>'
    },
    {
      qNo: 28,
      tag: 'Q.',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: '<p>Adv. Q7: A collar \\(B\\) of mass \\(2\\text{ kg}\\) moves on a smooth vertical circular track of radius \\(5\\text{ m}\\) attached to a spring (\\(k = 200\\text{ N/m}\\), undeformed when collar is at \\(A\\), wall \\(7\\text{ m}\\) left of \\(A\\)). Released from rest at \\(B\\), find normal force exerted by track at \\(A\\).</p>',
      diagram: { caption: 'Adv: Collar on Vertical Ring Attached to Spring (Book pp. 157–158)', page: 247, kind: 'question', box: [540, 495, 985, 985] },
      solutionDiagram: { caption: 'Collar Normal Reaction at A Solution (Book p. 158 Top Left)', page: 248, kind: 'solution', box: [10, 10, 210, 480] },
      answer: '\\(N = 1480\\text{ N}\\)',
      solutionHtml: '<p>Initial spring length at \\(B\\): \\(\\sqrt{5^2 + 12^2} = 13\\text{ m}\\), while N.L. (at \\(A\\)) is \\(7\\text{ m}\\), so \\(x_i = 6\\text{ m}\\). Energy at \\(A\\): \\(mg(5) + \\frac{1}{2}k(6^2) = \\frac{1}{2}mv^2 \\implies 100 + 3600 = v^2 = 3700\\). At \\(A\\) (spring horizontal &amp; unstretched): \\(N = \\frac{mv^2}{R} = \\frac{2\\times 3700}{5} = 1480\\text{ N}\\).</p>'
    },
    {
      qNo: 29,
      tag: 'Q.',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: '<p>Adv. Q8: Upper disc \\(m\\) and lower disc \\(3m\\) are connected by a vertical spring \\(k\\) resting on ground. The upper disc is pressed down by \\(\\delta = 5mg/k\\) from its equilibrium position and released at \\(t=0\\). Find velocity of \\(m\\) when normal reaction on \\(3m\\) becomes \\(mg\\).</p>',
      diagram: { caption: 'Adv: Spring-Disc Normal Reduction Energy Problem (Book p. 158)', page: 248, kind: 'question', box: [215, 10, 965, 480] },
      answer: '\\(v = 4g\\sqrt{\\frac{m}{k}}\\)',
      solutionHtml: '<p>Initial equilibrium compression = \\(mg/k\\), so total initial compression \\(= 6mg/k\\). When \\(N = mg\\) on \\(3m\\), spring pulls up with tension \\(kx = 3mg - mg = 2mg \\implies x = 2mg/k\\) (total rise \\(= 8mg/k\\)). Energy: \\(\\frac{1}{2}k(6mg/k)^2 - \\frac{1}{2}k(2mg/k)^2 - mg(8mg/k) = \\frac{1}{2}mv^2 \\implies \\frac{8m^2g^2}{k} = \\frac{1}{2}mv^2 \\implies v = 4g\\sqrt{\\frac{m}{k}}\\).</p>'
    },
    {
      qNo: 30,
      tag: 'Q.',
      questionHtml: '<p>(1) A particle of mass \\(m\\) moves in a circle of constant radius \\(r\\) with centripetal acceleration \\(a_c = k^2 r t^2\\); find power delivered by the net force. (2) A particle moves in a circular track with gravitational PE \\(U = -k/r\\); find its speed, KE, and total energy. (3) A block \\(m\\) rests on the floor of a lift accelerating upward at constant \\(a\\); find work done by normal, gravity, and pseudo force in both ground frame and lift frame in time \\(t_0\\).</p>',
      diagram: { caption: 'Centripetal Power, Circular Orbit Energy & Frame-Dependence of Work (Book pp. 158–159)', page: 248, kind: 'question', box: [70, 495, 985, 985] },
      solutionDiagram: { caption: 'Work Done in Ground vs Lift Frame (Book p. 159)', page: 249, kind: 'solution', box: [10, 10, 315, 985] },
      answer: '(1) \\(P = mk^2 r^2 t\\); (2) \\(v = \\sqrt{\\frac{k}{mr}},\\; KE = \\frac{k}{2r},\\; TE = -\\frac{k}{2r}\\); (3) Lift frame: all WDs \\(= 0\\); Ground frame: \\(W_N = +\\frac{1}{2}m(g+a)at_0^2,\\; W_g = -\\frac{1}{2}mgat_0^2,\\; W_{\\text{pseudo}} = 0\\)',
      solutionHtml: '<p><strong>(1)</strong> \\(v^2/r = k^2 r t^2 \\implies v = krt \\implies a_t = dv/dt = kr\\). Since centripetal force does zero power, \\(P = F_t v = (mkr)(krt) = mk^2 r^2 t\\).<br/><strong>(2)</strong> \\(F = k/r^2 = mv^2/r \\implies v = \\sqrt{\\frac{k}{mr}},\\; KE = \\frac{k}{2r},\\; TE = -\\frac{k}{r} + \\frac{k}{2r} = -\\frac{k}{2r}\\).<br/><strong>(3)</strong> In lift frame displacement is zero, so all works are zero; in ground frame \\(h = \\frac{1}{2}at_0^2\\) and \\(N = m(g+a)\\), proving work depends on reference frame.</p>'
    }
  ],
  mnemonics: [
    {
      title: 'No NSP ("Nayan Sukh Prapti") While Calculating Work Done',
      trick: 'Focus only on the force whose WD is asked + Constant force means const magnitude AND direction!',
      mapping: '1. Constant force का मतलब magnitude के साथ direction भी constant होना ध्यान रखना! 2. #SKC: चाहो तो WD by all forces निकालो या WD by net force, दोनों same हैं। 3. जब किसी force का work done लिख रहे हों तो NSP (ताड़ा-ताड़ी) नहीं करनी—जिस force का WD निकाल रहे हो उसी पर focus करो, दूसरी तरफ देखना भी नहीं है!',
      pageRef: 222,
      memeDiagram: { caption: '#SKC & No-NSP Warning for Work Done (Book p. 132)', page: 222, kind: 'meme', box: [625, 10, 975, 485] }
    },
    {
      title: 'Naagin (Integration) vs Natural Length Meme (Pankaj Tripathi)',
      trick: 'W_sp = -½k(x_f² - x_i²) uses x from Natural Length ONLY!',
      mapping: '1. Variable force में maths का दिमाग on करके Sachin Sir का नाम लेकर नाagin (integration) याद करो (EX को नहीं!)। 2. Spring work \\(-\\frac{1}{2}k(x_f^2 - x_i^2)\\) में compression या elongation से फर्क नहीं पड़ता, पर "Chup! Ekdam Chup Rahiye"—\\(x_i, x_f\\) हमेशा Natural Length से नापने हैं वरना "Bahut taklif hoti hai!"',
      pageRef: 228,
      memeDiagram: { caption: 'Spring Natural Length Measurement Meme (Book p. 138)', page: 228, kind: 'meme', box: [415, 10, 985, 480] }
    },
    {
      title: '#SKC — Static vs Kinetic Friction Work Done Rule',
      trick: 'Net WD by internal static friction = 0; Net WD by kinetic friction < 0!',
      mapping: 'WD by static friction अकेली body पर positive/negative/zero हो सकती है, पर दो bodies के बीच net WD by internal static friction हमेशा zero होता है। Kinetic friction का WD भी एक body पर positive/negative/zero हो सकता है, पर system पर net WD by kinetic friction हमेशा negative (heat loss) होता है!',
      pageRef: 229,
      memeDiagram: { caption: '#SKC: Static vs Kinetic Friction Work Done Box (Book p. 139)', page: 229, kind: 'meme', box: [295, 495, 585, 985] }
    },
    {
      title: 'Use WET Directly Instead of Integrating F dx + VCM "Minus Two" Trick',
      trick: 'W_all = ΔKE skips messy calculus; in VCM subtract 2 inside √(ngR)!',
      mapping: '1. जब \\(x(t)\\) या \\(v(x)\\) दिया हो तो लम्बे integration के बजाय सीधा WET (\\(\\Delta KE\\)) लगाओ ("Shabash Beta Bahut Badhiya")। 2. Vertical circle में दो eqns से खेलना है: WET + Centripetal Force (\\(W_T = 0\\) और \\(W_N = 0\\))। 3. Shortcut: अगर bottom पर speed \\(\\sqrt{10gR}\\) है तो B पर \\(\\sqrt{8gR}\\) और C पर \\(\\sqrt{6gR}\\)—under-root के अंदर की digit बस 2 कम होती जा रही है ("Mast plan hai!")!',
      pageRef: 235,
      memeDiagram: { caption: 'VCM Minus-Two Shortcut & Mast Plan Hai Meme (Book pp. 144–145)', page: 235, kind: 'meme', box: [10, 10, 460, 475] }
    },
    {
      title: 'Potential Energy & Equilibrium "Happy vs Sad" Trick (#SKC)',
      trick: 'Dont forget minus sign in dU = -F·dr! Stable = Happy (comes back); Unstable = Sad (leaves!)',
      mapping: '1. \\(h\\) ऊपर PE \\(mgh\\) तभी होगी जब जमीन पर PE = 0 मानोगे, पर spring \\(x\\) दबे या खिंचे तो उसके पेट में \\(\\frac{1}{2}kx^2\\) PE होगी! 2. \\(\\vec{F} = -\\nabla U\\) में definition का minus भूल मत जाना वरना पिटाई होगी! 3. #SKC Equilibrium: अगर displace करने पर वह वापस आ जाए तो Stable (Happy, \\(U^{\\prime\\prime} > 0\\)), और छोड़ कर चली जाए तो Unstable (Sad, \\(U^{\\prime\\prime} < 0\\))—बस \\(\\frac{dU}{dx}=0\\) करके \\(\\frac{d^2U}{dx^2}\\) check करो!',
      pageRef: 240,
      memeDiagram: { caption: '#SKC: Equilibrium Happy vs Sad Meme (Book p. 150)', page: 240, kind: 'meme', box: [10, 10, 215, 485] }
    }
  ],
  importantPoints: [
    {
      title: '#काम का डब्बा — Gravity Path-Independence & WET Vertical Circle Cases',
      category: 'Kaam Ka Dabba',
      detailHtml: '<p>Gravity work depends ONLY on vertical height difference (\\(+mgh\\) down, \\(-mgh\\) up) along any curved track, incline, or spring path. In Vertical Circular Motion (both string and normal track), critical speeds at bottom \\(A\\) are \\(\\sqrt{2gR}\\) (stops at horizontal \\(B\\)) and \\(\\sqrt{5gR}\\) (just completes full circle).</p>',
      diagram: { caption: '#काम का डब्बा — VCM Horizontal Velocity Cases (Book pp. 144 & 146)', page: 234, kind: 'dabba', box: [10, 10, 560, 485] }
    },
    {
      title: '#काम का डब्बा — Slope of U–x Curve & Equilibrium Conditions',
      category: 'Kaam Ka Dabba',
      detailHtml: '<p>\\(F = -\\frac{dU}{dx} = -(\\text{slope of } U\\text{–}x)\\). At equilibrium (\\(\\frac{dU}{dx}=0\\)): Stable \\(\\iff \\frac{d^2U}{dx^2}>0\\) (valley); Unstable \\(\\iff \\frac{d^2U}{dx^2}<0\\) (hilltop); Neutral \\(\\iff \\frac{d^2U}{dx^2}=0\\) (flat).</p>',
      diagram: { caption: '#काम का डब्बा — Stable, Unstable & Neutral Equilibrium Table (Book p. 150)', page: 240, kind: 'dabba', box: [265, 10, 895, 485] }
    },
    {
      title: '#काम का डब्बा — Power & Chapter Summary Rules',
      category: 'Kaam Ka Dabba',
      detailHtml: '<p>\\(P = \\vec{F}\\cdot\\vec{v} = \\frac{dW}{dt}\\), \\(W = \\int P\\,dt\\) (area under \\(P\\text{–}t\\) graph), Efficiency \\(= \\frac{P_{\\text{out}}}{P_{\\text{in}}}\\). Also remember: \\(W_{\\text{all}} = \\Delta KE\\) holds in all inertial frames (and in NIFs if pseudo force work is included); conservative internal forces have \\(\\Delta U = -W_{\\text{icf}}\\).</p>',
      diagram: { caption: '#काम का डब्बा — Power Formulas & WPE Chapter Summary (Book pp. 154–155)', page: 244, kind: 'dabba', box: [10, 495, 455, 985] }
    },
    {
      title: 'Common Traps: Minus Sign in F = -∇U, String vs Rod VCM & Reference Frame Work',
      category: 'Trap',
      detailHtml: '<p><strong>Trap 1:</strong> Minimum velocity at bottom to complete a vertical circle with a <em>massless rigid rod</em> (or tube) is \\(\\sqrt{4gR}\\) (just reaches top with \\(v_C=0\\)), NOT \\(\\sqrt{5gR}\\) (string/track)!<br/><strong>Trap 2:</strong> Work done by friction, normal, and even constant gravity changes when switching between inertial/accelerated reference frames, though \\(W_{\\text{all}} = \\Delta KE\\) remains valid in every frame when pseudo force is accounted for.</p>'
    }
  ]
};
