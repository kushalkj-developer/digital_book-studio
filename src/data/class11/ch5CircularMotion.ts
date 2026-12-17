import { Chapter } from '../../types/book';

export const ch5CircularMotion: Chapter = {
  id: 'ch-5',
  number: 5,
  title: 'Circular Motion',
  bookPageRange: 'pp. 116–130',
  pdfPageStart: 152,
  notes: [
    {
      heading: '1. Angular Variables, Radius-Vector Rotation & Relative Angular Velocity',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Angular Position (\\(\\theta\\)):</strong> Angle made by the position vector of a particle w.r.t. a chosen reference line and observer. <em>\\(\\theta, \\omega, \\alpha\\) all depend on the observer!</em></p>
        <div class="formula-callout">$$\\omega_{\\text{av}} = \\frac{\\Delta\\theta}{\\Delta t}, \\qquad \\vec{\\omega}_{\\text{inst}} = \\frac{d\\vec{\\theta}}{dt}, \\qquad \\alpha = \\frac{d\\omega}{dt} = \\frac{d^2\\theta}{dt^2}$$</div>
        <ul>
          <li><strong>Angular Velocity of a Position Vector:</strong> For any particle moving with velocity \\(\\vec{v}\\) at angle \\(\\theta\\) to its position vector \\(\\vec{r}\\) from origin \\(O\\):
            $$\\omega = \\frac{v\\sin\\theta}{r} = \\frac{v_{\\perp}}{r}$$
            (Only the component perpendicular to \\(\\vec{r}\\) rotates the radius vector; circular motion is just a special case of general curvilinear motion!)</li>
          <li><strong>Relative Angular Velocity (\\(\\omega_{A/B}\\)):</strong> Rate of rotation of position vector \\(\\vec{r}_{A/B}\\) connecting \\(B\\) and \\(A\\):
            $$\\omega_{A/B} = \\frac{(v_{AB})_{\\perp}}{r_{AB}} = \\frac{v_A\\sin\\theta_1 + v_B\\sin\\theta_2}{r}$$
          </li>
          <li><strong>Circle Geometry Result:</strong> For a particle \\(P\\) moving on a circle of centre \\(O\\) and a point \\(A\\) on the circumference, since inscribed angle \\(\\beta = \\alpha/2\\), \\(\\omega_{PA} = \\frac{d\\beta}{dt} = \\frac{\\omega_{PO}}{2}\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Angular Position & Angular Velocity for Any Curved Path (Book pp. 116–117)',
          page: 152,
          kind: 'theory',
          box: [365, 10, 680, 480]
        },
        {
          caption: 'Angular Velocity of Position Vector & Relative Angular Velocity (Book pp. 117–118)',
          page: 153,
          kind: 'theory',
          box: [10, 500, 345, 985]
        }
      ]
    },
    {
      heading: '2. Tangential & Normal Acceleration, UCM vs Non-UCM & Kinematics Analogy',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Tangential Acceleration (\\(\\vec{a}_t\\)):</strong> Component of acceleration along velocity \\(\\vec{v}\\), responsible for changing <em>speed</em>:
            $$a_t = a\\cos\\theta = \\frac{\\vec{a}\\cdot\\vec{v}}{v} = \\frac{d(\\text{speed})}{dt}, \\qquad \\vec{a}_t = \\left(\\frac{\\vec{a}\\cdot\\vec{v}}{v}\\right)\\hat{v}$$
            Same direction as \\(\\vec{v}\\implies\\) speed increases; opposite \\(\\implies\\) speed decreases; constant speed \\(\\implies a_t = 0\\).</li>
          <li><strong>Normal / Centripetal Acceleration (\\(\\vec{a}_N\\) or \\(\\vec{a}_c\\)):</strong> Component perpendicular to \\(\\vec{v}\\), responsible for changing <em>direction</em>:
            $$a_N = a\\sin\\theta = \\frac{v^2}{R} = R\\omega^2 \\text{ (towards centre)}, \\qquad \\vec{a}_N = \\vec{a} - \\vec{a}_t$$
          </li>
          <li><strong>Circular Motion Vector Relations:</strong> Direction of \\(\\vec{\\omega}\\) is along the axis via Right-Hand Thumb Rule (ACW \\(= +\\hat{k}\\), CW \\(= -\\hat{k}\\)). At every instant: \\(\\vec{v} = \\vec{\\omega}\\times\\vec{r}\\), \\(v = R\\omega\\), \\(\\vec{r}\\cdot\\vec{v} = 0\\). For UCM: \\(\\vec{v}\\cdot\\vec{a} = 0\\), \\(\\omega = \\frac{2\\pi}{T}\\), \\(a_t = 0, \\alpha = 0\\).</li>
          <li><strong>Net Acceleration in Non-UCM:</strong> \\(a_{\\text{net}} = \\sqrt{a_t^2 + a_c^2}\\), where \\(a_t = R\\alpha\\) and \\(a_c = \\frac{v^2}{R} = R\\omega^2\\).</li>
        </ul>
      `,
      tables: [
        {
          headers: ['Linear Kinematics', 'Circular Kinematics'],
          rows: [
            ['\\(v = \\frac{dx}{dt}\\)', '\\(\\omega = \\frac{d\\theta}{dt}\\)'],
            ['\\(\\vec{a} = \\frac{d\\vec{v}}{dt}\\)', '\\(\\vec{\\alpha} = \\frac{d\\vec{\\omega}}{dt}\\)'],
            ['Slope of \\(x\\text{–}t\\) = \\(v\\)', 'Slope of \\(\\theta\\text{–}t\\) = \\(\\omega\\)'],
            ['Slope of \\(v\\text{–}t\\) = \\(a\\)', 'Slope of \\(\\omega\\text{–}t\\) = \\(\\alpha\\)'],
            ['Area of \\(a\\text{–}t\\) = \\(\\Delta v\\)', 'Area of \\(\\alpha\\text{–}t\\) = \\(\\Delta\\omega\\)'],
            ['Area of \\(v\\text{–}t\\) = \\(\\Delta x\\)', 'Area of \\(\\omega\\text{–}t\\) = \\(\\Delta\\theta\\)'],
            ['Const \\(a\\): \\(v = u+at,\\; s=ut+\\frac{1}{2}at^2,\\; v^2=u^2+2as\\)', 'Const \\(\\alpha\\): \\(\\omega=\\omega_i+\\alpha t,\\; \\theta=\\omega_i t+\\frac{1}{2}\\alpha t^2,\\; \\omega^2=\\omega_i^2+2\\alpha\\theta\\)']
          ]
        }
      ],
      diagrams: [
        {
          caption: 'Linear vs Circular Kinematics Analogy & UCM/Non-UCM Table (Book pp. 122–124)',
          page: 158,
          kind: 'theory',
          box: [10, 495, 975, 985]
        }
      ]
    },
    {
      heading: '3. Dynamics of Circular Motion, Conical Pendulum, Death Well & Banking of Roads',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Centripetal Force:</strong> NOT a separate fundamental force—it is simply the <em>net vector sum of all real forces acting towards the centre</em>: \\(F_c = m a_c = \\frac{mv^2}{R} = mR\\omega^2\\).</p>
        <ul>
          <li><strong>Conical Pendulum:</strong> String of length \\(l\\) at angle \\(\\theta\\) sweeps horizontal circle of radius \\(R = l\\sin\\theta\\):
            $$T\\cos\\theta = mg, \\qquad T\\sin\\theta = mR\\omega^2 = \\frac{mv^2}{R} \\implies \\tan\\theta = \\frac{v^2}{Rg}$$</li>
          <li><strong>Death Well (Vertical Cylinder of radius \\(R\\)):</strong> Normal \\(N = \\frac{mv^2}{R}\\), upward friction balances weight \\(mg \\le \\mu N \\implies v_{\\min} = \\sqrt{\\frac{gR}{\\mu}}\\).</li>
          <li><strong>Rotating Disc (Block at radius \\(r\\)):</strong> Static friction provides centripetal force \\(f_s = mr\\omega^2 \\implies \\omega_{\\max} = \\sqrt{\\frac{\\mu_s g}{r}}\\). If accelerating angularly at \\(\\alpha\\), \\(f_{\\text{net}} = m\\sqrt{(r\\omega^2)^2 + (r\\alpha)^2} \\le \\mu_s mg\\).</li>
          <li><strong>Flat Circular Track:</strong> \\(V_{\\max} = \\sqrt{\\mu_s g R}\\).</li>
          <li><strong>Banked Road (angle \\(\\theta\\), angle of friction \\(\\phi = \\tan^{-1}\\mu_s\\)):</strong>
            $$V_{\\text{no-friction}} = \\sqrt{Rg\\tan\\theta}, \\qquad V_{\\max} = \\sqrt{Rg\\tan(\\theta + \\phi)}, \\qquad V_{\\min} = \\sqrt{Rg\\tan(\\theta - \\phi)}$$
          </li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Banking of Road — Frictionless, V_max & V_min Derivations (Book p. 129)',
          page: 165,
          kind: 'theory',
          box: [10, 495, 865, 985]
        },
        {
          caption: 'Vertical Curvature Normal Reactions & Rotating Disk Velocities (Book pp. 127–128)',
          page: 164,
          kind: 'theory',
          box: [80, 15, 610, 490]
        }
      ]
    },
    {
      heading: '4. Radius of Curvature (ROC)',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>Any curved path can be locally approximated as an osculating circular arc of radius \\(R\\) (Radius of Curvature):</p>
        <div class="formula-callout">$$R = \\frac{v^2}{a_{\\perp}} = \\frac{\\left[1 + \\left(\\frac{dy}{dx}\\right)^2\\right]^{3/2}}{\\left|\\frac{d^2 y}{dx^2}\\right|}$$</div>
        <p>To find ROC at any instant in 2D motion (such as projectile motion), find the instantaneous speed \\(v\\) and normal acceleration component \\(a_{\\perp}\\) perpendicular to \\(\\vec{v}\\), then compute \\(R = v^2 / a_{\\perp}\\).</p>
      `,
      diagrams: [
        {
          caption: 'Radius of Curvature Geometry & Formula (Book p. 130)',
          page: 166,
          kind: 'theory',
          box: [525, 10, 815, 485]
        }
      ]
    }
  ],
  questions: [
    {
      qNo: 1,
      tag: 'Q.',
      questionHtml: '<p>If angular displacement is given as \\(\\theta = 2t^2 + 3\\) (where \\(t\\) is time in seconds), find: (i) average angular speed up to \\(3\\text{ s}\\); (ii) instantaneous angular velocity and angular acceleration at \\(t = 3\\text{ s}\\).</p>',
      diagram: { caption: 'Angular Kinematics from θ(t) (Book pp. 116–117)', page: 152, kind: 'question', box: [835, 500, 975, 985] },
      answer: '(i) \\(\\omega_{\\text{avg}} = 6\\text{ rad/s}\\); (ii) \\(\\omega = 12\\text{ rad/s},\\; \\alpha = 4\\text{ rad/s}^2\\)',
      solutionHtml: '<p><strong>(i)</strong> \\(\\theta(0) = 3\\text{ rad},\\; \\theta(3) = 2(9)+3 = 21\\text{ rad} \\implies \\omega_{\\text{avg}} = \\frac{21-3}{3} = 6\\text{ rad/s}\\).</p><p><strong>(ii)</strong> \\(\\omega = \\frac{d\\theta}{dt} = 4t\\), so at \\(t=3\\), \\(\\omega = 12\\text{ rad/s}\\). And \\(\\alpha = \\frac{d\\omega}{dt} = 4\\text{ rad/s}^2\\).</p>'
    },
    {
      qNo: 2,
      tag: 'Q.',
      questionHtml: '<p>A particle moves with constant velocity \\(10\\text{ m/s}\\) along the positive \\(x\\)-axis. Find angular velocity \\(\\omega\\) of its radius vector about the origin when the particle is at \\((3, 4)\\).</p>',
      diagram: { caption: 'Radius Vector ω for Straight-Line Motion (Book p. 117)', page: 153, kind: 'question', box: [350, 495, 795, 985] },
      answer: '\\(\\omega = \\frac{8}{5}\\text{ rad/s} = 1.6\\text{ rad/s}\\)',
      solutionHtml: '<p>Position \\((3,4)\\) has \\(r = 5\\text{ m}\\) at angle \\(\\theta = 53^\\circ\\). Perpendicular velocity \\(v_{\\perp} = v\\sin 53^\\circ = 10 \\times \\frac{4}{5} = 8\\text{ m/s}\\). Hence \\(\\omega = \\frac{v_{\\perp}}{r} = \\frac{8}{5}\\text{ rad/s}\\).</p>'
    },
    {
      qNo: 3,
      tag: 'Q.',
      questionHtml: '<p>Find angular velocity \\(\\omega\\) of the radius vector about \\(O\\) (or observer) in the following cases: (a) Particle at \\((3,4)\\) moving radially outward at \\(20\\text{ m/s}\\) (\\(53^\\circ\\) to \\(+x\\)); (b) Particle at \\((0,2)\\) moving at \\(10\\sqrt{2}\\text{ m/s}\\) at \\(45^\\circ\\); (c) Particle at \\((0,5)\\) moving horizontally right at \\(20\\text{ m/s}\\); (d) Car \\(P\\) moving horizontally at \\(100\\text{ m/s}\\) along a bridge at heights \\(10\\text{ m}\\) above \\(A\\) and \\(20\\text{ m}\\) above \\(B\\) (directly below).</p>',
      diagram: { caption: 'Four Radius-Vector ω Cases (Book pp. 117–118)', page: 154, kind: 'question', box: [10, 10, 565, 480] },
      solutionDiagram: { caption: 'Case (a) Diagram (Book p. 117 Bottom Right)', page: 153, kind: 'solution', box: [795, 495, 985, 985] },
      answer: '(a) \\(0\\); (b) \\(5\\text{ rad/s}\\); (c) \\(4\\text{ rad/s}\\); (d) \\(\\omega_{P/A} = 10\\text{ rad/s},\\; \\omega_{P/B} = 5\\text{ rad/s}\\)',
      solutionHtml: '<p><strong>(a)</strong> Velocity is purely radial (\\(\\theta = 0^\\circ\\)), so \\(v_{\\perp} = 0 \\implies \\omega = 0\\).<br/><strong>(b)</strong> \\(v_{\\perp} = 10\\sqrt{2}\\sin 45^\\circ = 10 \\implies \\omega = 10/2 = 5\\text{ rad/s}\\).<br/><strong>(c)</strong> \\(v_{\\perp} = 20 \\implies \\omega = 20/5 = 4\\text{ rad/s}\\).<br/><strong>(d)</strong> \\(\\omega_{P/A} = 100/10 = 10\\text{ rad/s}\\); \\(\\omega_{P/B} = 100/20 = 5\\text{ rad/s}\\).</p>'
    },
    {
      qNo: 4,
      tag: 'Q.',
      questionHtml: '<p>Calculate the angular velocity \\(\\vec{\\omega}_{B/A}\\) of particle \\(B\\) w.r.t. \\(A\\) separated by \\(2\\text{ m}\\) horizontally if \\(A\\) moves at \\(10\\text{ m/s}\\) at \\(37^\\circ\\) above \\(AB\\) and \\(B\\) moves at \\(10/\\sqrt{2}\\text{ m/s}\\) (\\(10\\sqrt{2}\\) in horizontal/vertical components \\(10\\hat{i}+10\\hat{j}\\) orWait: diagram shows \\(10/\\sqrt{2}\\) with components \\(10\\) horizontal &amp; \\(10\\) vertical, wait: \\(10\\sqrt{2}\\) makes \\(45^\\circ\\) give \\(10\\) &amp; \\(10\\)!) Wait: \\(10/\\sqrt{2}\\) is printed, components shown as \\(10\\) and \\(10\\), giving relative perpendicular \\(10 - 6 = 4\\text{ m/s}\\). Find \\(\\vec{\\omega}_{B/A}\\).</p>',
      diagram: { caption: 'Relative Angular Velocity of B w.r.t. A (Book p. 118)', page: 154, kind: 'question', box: [220, 495, 725, 985] },
      answer: '\\(\\vec{\\omega}_{B/A} = 2\\hat{k}\\text{ rad/s}\\) (ACW)',
      solutionHtml: '<p>Taking components from the diagram: \\(v_{A\\perp} = 10\\sin 37^\\circ = 6\\text{ m/s}\\) upward and \\(v_{B\\perp} = 10\\text{ m/s}\\) upward (corresponding to speed \\(10\\sqrt{2}\\text{ m/s}\\) at \\(45^\\circ\\); note the diagram label printed \\(10/\\sqrt{2}\\) instead of \\(10\\sqrt{2}\\)). Relative perpendicular velocity of \\(B\\) w.r.t. \\(A\\) is \\(10 - 6 = 4\\text{ m/s}\\) upward, so \\(\\vec{\\omega}_{B/A} = \\frac{4}{2} = 2\\text{ rad/s (ACW)} = 2\\hat{k}\\).</p>'
    },
    {
      qNo: 5,
      tag: 'Q.',
      questionHtml: '<p>Find \\(\\omega_{B/A}\\) in the two cases: (a) \\(A\\) and \\(B\\) are \\(5\\text{ m}\\) apart; \\(A\\) moves at \\(10\\text{ m/s}\\) at \\(37^\\circ\\) above right, \\(B\\) moves at \\(10\\text{ m/s}\\) at \\(53^\\circ\\) above left. (b) \\(A\\) moves along \\(AB\\) with speed \\(V\\) and \\(B\\) moves at \\(60^\\circ\\) above left with speed \\(V\\), separation \\(r\\).</p>',
      diagram: { caption: 'Two Relative Angular Velocity Problems (Book p. 119)', page: 155, kind: 'question', box: [10, 10, 740, 480] },
      answer: '(a) \\(\\omega_{B/A} = \\frac{2}{5}\\text{ rad/s}\\) (ACW); (b) \\(\\omega_{B/A} = \\frac{V\\sqrt{3}}{2r}\\)',
      solutionHtml: '<p><strong>(a)</strong> \\(v_{A\\perp} = 6\\) up, \\(v_{B\\perp} = 8\\) up \\(\\implies v_{\\text{rel},\\perp} = 8 - 6 = 2\\text{ m/s} \\implies \\omega_{B/A} = \\frac{2}{5}\\text{ rad/s (ACW)}\\).</p><p><strong>(b)</strong> \\(A\\) moves purely along the line \\(AB\\) (\\(v_{A\\perp}=0\\)), while \\(v_{B\\perp} = V\\sin 60^\\circ = \\frac{V\\sqrt{3}}{2} \\implies \\omega_{B/A} = \\frac{V\\sqrt{3}}{2r}\\).</p>'
    },
    {
      qNo: 6,
      tag: 'PYQ',
      syllabusTag: 'Classic JEE / Irodov',
      questionHtml: '<p>Three particles \\(A, B, C\\) are situated at the vertices of an equilateral triangle \\(ABC\\) of side \\(\\ell\\) at \\(t = 0\\). Each moves with constant speed \\(v\\): \\(A\\) always heads towards \\(B\\), \\(B\\) towards \\(C\\), and \\(C\\) towards \\(A\\). At what time will the particles meet each other?</p>',
      diagram: { caption: 'Three-Particle Cyclic Pursuit on Equilateral Triangle (Book p. 119)', page: 155, kind: 'question', box: [745, 10, 975, 480] },
      solutionDiagram: { caption: 'Equilateral Pursuit Trajectory Diagram (Book p. 119 Top Right)', page: 155, kind: 'solution', box: [10, 495, 535, 985] },
      answer: '\\(t = \\frac{2\\ell}{3v}\\)',
      solutionHtml: '<p>Rate of decrease of separation between \\(A\\) and \\(B\\) = \\(v + v\\cos 60^\\circ = \\frac{3v}{2}\\) (constant). Total initial separation \\(\\ell\\) reduces to zero at \\(t = \\frac{\\ell}{3v/2} = \\frac{2\\ell}{3v}\\).</p>'
    },
    {
      qNo: 7,
      tag: 'Q.',
      questionHtml: '<p>If a particle moves with \\(\\vec{a} = 4\\hat{i} - 3\\hat{j}\\) and \\(\\vec{v} = \\hat{i} + \\hat{j}\\), find its tangential acceleration \\(\\vec{a}_t\\) and normal acceleration \\(\\vec{a}_N\\).</p>',
      diagram: { caption: 'Vector Form a_t and a_N Calculation (Book p. 120)', page: 156, kind: 'question', box: [455, 495, 725, 985] },
      answer: '\\(\\vec{a}_t = \\frac{\\hat{i} + \\hat{j}}{2},\\; \\vec{a}_N = \\frac{7\\hat{i} - 7\\hat{j}}{2}\\)',
      solutionHtml: '<p>\\(\\hat{v} = \\frac{\\hat{i}+\\hat{j}}{\\sqrt{2}}\\). \\(\\vec{a}_t = \\left(\\frac{\\vec{a}\\cdot\\vec{v}}{v}\\right)\\hat{v} = \\frac{4-3}{\\sqrt{2}}\\cdot\\frac{\\hat{i}+\\hat{j}}{\\sqrt{2}} = \\frac{\\hat{i}+\\hat{j}}{2}\\). Therefore \\(\\vec{a}_N = \\vec{a} - \\vec{a}_t = (4\\hat{i}-3\\hat{j}) - \\frac{\\hat{i}+\\hat{j}}{2} = \\frac{7\\hat{i}-7\\hat{j}}{2}\\).</p>'
    },
    {
      qNo: 8,
      tag: 'Q.',
      questionHtml: '<p>A projectile is thrown at \\(100\\text{ m/s}\\) at \\(53^\\circ\\) above horizontal. Find \\(\\vec{a}_t\\) and \\(\\vec{a}_N\\) at \\(t = 2\\text{ s}\\).</p>',
      diagram: { caption: 'Tangential & Normal Acceleration of Projectile at t = 2s (Book p. 121)', page: 157, kind: 'question', box: [10, 10, 385, 480] },
      answer: '\\(\\vec{a}_t = -5\\hat{i} - 5\\hat{j}\\text{ m/s}^2,\\; \\vec{a}_N = 5\\hat{i} - 5\\hat{j}\\text{ m/s}^2\\) (magnitudes both \\(10/\\sqrt{2} = 5\\sqrt{2}\\text{ m/s}^2\\))',
      solutionHtml: '<p>At \\(t=0\\), \\(u_x = 60,\\; u_y = 80\\). At \\(t=2\\), \\(\\vec{v} = 60\\hat{i} + 60\\hat{j}\\) and \\(\\vec{a} = -10\\hat{j}\\). Thus \\(\\vec{a}_t = \\frac{-600}{60\\sqrt{2}}\\cdot\\frac{60\\hat{i}+60\\hat{j}}{60\\sqrt{2}} = -5\\hat{i} - 5\\hat{j}\\), and \\(\\vec{a}_N = -10\\hat{j} - (-5\\hat{i}-5\\hat{j}) = 5\\hat{i} - 5\\hat{j}\\).</p>'
    },
    {
      qNo: 9,
      tag: 'Q.',
      questionHtml: '<p>If \\(\\vec{v} = 3t^2\\hat{i} + 4t\\hat{j}\\), find \\(\\vec{a}_t\\) and \\(\\vec{a}_N\\) at \\(t = 1\\text{ s}\\).</p>',
      diagram: { caption: 'a_t and a_N from Time-Varying Velocity Vector (Book p. 121)', page: 157, kind: 'question', box: [390, 10, 625, 480] },
      answer: '\\(\\vec{a}_t = \\frac{34}{25}(3\\hat{i} + 4\\hat{j}),\\; \\vec{a}_N = \\frac{48}{25}\\hat{i} - \\frac{36}{25}\\hat{j}\\)',
      solutionHtml: '<p>At \\(t=1\\): \\(\\vec{v} = 3\\hat{i}+4\\hat{j}\\) (\\(v=5\\)), \\(\\vec{a} = 6t\\hat{i}+4\\hat{j} = 6\\hat{i}+4\\hat{j}\\). \\(\\vec{a}_t = \\frac{18+16}{5}\\left(\\frac{3\\hat{i}+4\\hat{j}}{5}\\right) = \\frac{34}{25}(3\\hat{i}+4\\hat{j})\\), and \\(\\vec{a}_N = \\vec{a} - \\vec{a}_t = \\frac{48}{25}\\hat{i} - \\frac{36}{25}\\hat{j}\\).</p>'
    },
    {
      qNo: 10,
      tag: 'Q.',
      questionHtml: '<p>A ball is thrown horizontally at \\(20\\text{ m/s}\\) from a \\(500\\text{ m}\\) high cliff at \\(t = 0\\). Find its tangential acceleration \\(\\vec{a}_t\\) (and scalar \\(a_t\\)) at \\(t = 2\\text{ s}\\).</p>',
      diagram: { caption: 'Horizontal Projectile Tangential Acceleration at t = 2s (Book p. 121)', page: 157, kind: 'question', box: [630, 10, 980, 485] },
      answer: '\\(\\vec{a}_t = 5\\hat{i} - 5\\hat{j}\\text{ m/s}^2\\) (magnitude \\(a_t = \\frac{10}{\\sqrt{2}} = 5\\sqrt{2}\\text{ m/s}^2\\))',
      solutionHtml: '<p>At \\(t=2\\), \\(\\vec{v} = 20\\hat{i} - 20\\hat{j}\\) and \\(\\vec{a} = -10\\hat{j}\\). Thus \\(\\vec{a}_t = \\frac{200}{20\\sqrt{2}}\\left(\\frac{20\\hat{i}-20\\hat{j}}{20\\sqrt{2}}\\right) = 5\\hat{i} - 5\\hat{j}\\), with magnitude \\(g\\cos 45^\\circ = \\frac{10}{\\sqrt{2}}\\text{ m/s}^2\\).</p>'
    },
    {
      qNo: 11,
      tag: 'Q.',
      questionHtml: '<p>A particle moves in a circular path of radius \\(2\\text{ m}\\) such that its speed varies as \\(v = 2t^2\\). Find \\(\\omega, \\alpha, a_t, a_c, a_{\\text{net}}\\) at \\(t = 2\\text{ s}\\) and the angle \\(\\theta\\) made by \\(\\vec{a}_{\\text{net}}\\) with velocity at \\(t = 2\\text{ s}\\).</p>',
      diagram: { caption: 'Non-Uniform Circular Motion Full Breakdown (Book p. 123)', page: 159, kind: 'question', box: [280, 10, 685, 485] },
      answer: '\\(v = 8\\text{ m/s},\\; \\omega = 4\\text{ rad/s},\\; a_t = 8\\text{ m/s}^2,\\; \\alpha = 4\\text{ rad/s}^2,\\; a_c = 32\\text{ m/s}^2,\\; a_{\\text{net}} = \\sqrt{8^2+32^2}\\text{ m/s}^2,\\; \\tan\\theta = 4\\)',
      solutionHtml: '<p>At \\(t=2\\): \\(v = 2(4) = 8\\text{ m/s}\\), \\(\\omega = v/R = 4\\text{ rad/s}\\). Tangential \\(a_t = \\frac{dv}{dt} = 4t = 8\\text{ m/s}^2\\), \\(\\alpha = a_t/R = 4\\text{ rad/s}^2\\). Centripetal \\(a_c = \\frac{v^2}{R} = \\frac{64}{2} = 32\\text{ m/s}^2\\). Resultant \\(a_{\\text{net}} = \\sqrt{8^2 + 32^2}\\text{ m/s}^2\\) at \\(\\tan\\theta = \\frac{a_c}{a_t} = \\frac{32}{8} = 4\\).</p>'
    },
    {
      qNo: 12,
      tag: 'Q.',
      questionHtml: '<p>A particle rotates in a circular path of radius \\(2\\text{ m}\\) such that the angle rotated by the radius vector is \\(\\theta = t^3 / 6\\). Find \\(\\omega, \\alpha, a_t, a_c, a_{\\text{net}}, v\\) and angle \\(\\theta\\) of \\(\\vec{a}_{\\text{net}}\\) with velocity at \\(t = 2\\text{ s}\\).</p>',
      diagram: { caption: 'Circular Motion from θ = t³/6 (Book p. 123)', page: 159, kind: 'question', box: [885, 10, 975, 480] },
      solutionDiagram: { caption: 'Full Solution for θ = t³/6 (Book p. 123 Top Right)', page: 159, kind: 'solution', box: [10, 495, 345, 985] },
      answer: '\\(\\omega = 2\\text{ rad/s},\\; \\alpha = 2\\text{ rad/s}^2,\\; a_t = 4\\text{ m/s}^2,\\; a_c = 8\\text{ m/s}^2,\\; a_{\\text{net}} = \\sqrt{80}\\text{ m/s}^2,\\; v = 4\\text{ m/s},\\; \\tan\\theta = 2\\)',
      solutionHtml: '<p>\\(\\omega = \\frac{d\\theta}{dt} = \\frac{t^2}{2} = 2\\text{ rad/s}\\); \\(\\alpha = \\frac{d\\omega}{dt} = t = 2\\text{ rad/s}^2\\). Thus \\(a_t = R\\alpha = 4\\text{ m/s}^2\\), \\(a_c = R\\omega^2 = 8\\text{ m/s}^2\\), \\(a_{\\text{net}} = \\sqrt{4^2+8^2} = \\sqrt{80}\\text{ m/s}^2\\), \\(v = R\\omega = 4\\text{ m/s}\\), and \\(\\tan\\theta = a_c/a_t = 2\\).</p>'
    },
    {
      qNo: 13,
      tag: 'Q.',
      questionHtml: '<p>(1) A particle travels in a circle of radius \\(20\\text{ cm}\\) with uniformly increasing speed changing from \\(5\\text{ m/s}\\) to \\(6\\text{ m/s}\\) in \\(2\\text{ s}\\); find angular acceleration. (2) A particle moves in a circle of radius \\(2\\text{ cm}\\) with speed \\(v = 1.5t^2 + 2t\\); find angular acceleration at \\(t = 2\\text{ s}\\).</p>',
      diagram: { caption: 'Angular Acceleration Two Practice Qs (Book p. 123)', page: 159, kind: 'question', box: [350, 495, 975, 985] },
      answer: '(1) \\(2.5\\text{ rad/s}^2\\); (2) \\(400\\text{ rad/s}^2\\)',
      solutionHtml: '<p><strong>(1)</strong> \\(a_t = \\frac{6-5}{2} = 0.5\\text{ m/s}^2 \\implies \\alpha = \\frac{0.5}{0.2} = 2.5\\text{ rad/s}^2\\).</p><p><strong>(2)</strong> \\(a_t = 3t + 2\\); at \\(t=2\\), \\(a_t = 8\\text{ m/s}^2 \\implies \\alpha = \\frac{8}{0.02} = 400\\text{ rad/s}^2\\).</p>'
    },
    {
      qNo: 14,
      tag: 'Q.',
      questionHtml: '<p>A fan starts from rest with angular acceleration \\(\\alpha = 3t - t^2\\) during the first \\(2\\text{ s}\\), after which \\(\\alpha = 0\\). Find the angular velocity after \\(6\\text{ s}\\).</p>',
      diagram: { caption: 'Fan Angular Acceleration Piecewise Integration (Book p. 124)', page: 160, kind: 'question', box: [10, 10, 355, 480] },
      answer: '\\(\\omega = \\frac{10}{3}\\text{ rad/s}\\)',
      solutionHtml: '<p>\\(\\omega = \\int_0^t (3t - t^2)\\,dt = \\frac{3t^2}{2} - \\frac{t^3}{3}\\). At \\(t=2\\text{ s}\\), \\(\\omega = \\frac{3(4)}{2} - \\frac{8}{3} = 6 - \\frac{8}{3} = \\frac{10}{3}\\text{ rad/s}\\). Since \\(\\alpha = 0\\) after \\(2\\text{ s}\\), \\(\\omega\\) remains \\(\\frac{10}{3}\\text{ rad/s}\\) at \\(t = 6\\text{ s}\\).</p>'
    },
    {
      qNo: 15,
      tag: 'Q.',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: '<p>Two particles \\(A\\) and \\(B\\) move anticlockwise with the same speed \\(v\\) in a circle of radius \\(R\\) and are initially diametrically opposite. At \\(t = 0\\), \\(A\\) is imparted a constant tangential acceleration \\(a_t = \\frac{72v^2}{25\\pi R}\\). Calculate the time in which \\(A\\) collides with \\(B\\), the angle traced by \\(A\\), and its angular velocity and radial acceleration at collision.</p>',
      diagram: { caption: 'Two Particles Colliding on a Circle (Book p. 124)', page: 160, kind: 'question', box: [360, 10, 980, 485] },
      answer: '\\(t = \\frac{5\\pi R}{6v},\\; \\theta_A = \\frac{11\\pi}{6},\\; \\omega_A = \\frac{17v}{5R},\\; a_r = \\frac{289 v^2}{25 R}\\)',
      solutionHtml: '<p>\\(\\omega_{0,\\text{rel}} = 0,\\; \\theta_{\\text{rel}} = \\pi,\\; \\alpha_{\\text{rel}} = \\frac{a_t}{R} = \\frac{72v^2}{25\\pi R^2}\\). Using \\(\\pi = \\frac{1}{2}\\alpha_{\\text{rel}}t^2 \\implies t = \\frac{5\\pi R}{6v}\\). Angle traced by \\(A\\): \\(\\theta = \\frac{v}{R}t + \\pi = \\frac{5\\pi}{6} + \\pi = \\frac{11\\pi}{6}\\). At collision: \\(\\omega = \\frac{v}{R} + \\alpha t = \\frac{17v}{5R}\\), radial acceleration \\(a_r = \\omega^2 R = \\frac{289 v^2}{25 R}\\).</p>'
    },
    {
      qNo: 16,
      tag: 'Q.',
      questionHtml: '<p>Solve the 4 basic circular dynamics exercises on Book p. 125: (1) String tension on smooth horizontal floor (radius \\(R\\), constant speed \\(v\\)); (2) Spring of natural length \\(l_0\\) &amp; constant \\(K\\) rotating at speed \\(v\\) on smooth horizontal floor (find elongation \\(x\\)); (3) Vertical circle tension at lowest point; (4) String released from horizontal: find tension and tangential acceleration when string makes angle \\(\\theta\\) with vertical at speed \\(V\\).</p>',
      diagram: { caption: 'Four Circular Dynamics Exercises (Book p. 125)', page: 161, kind: 'question', box: [10, 10, 980, 485] },
      answer: '(1) \\(T = \\frac{mv^2}{R}\\); (2) \\(Kx = \\frac{mv^2}{l_0 + x}\\); (3) \\(T = mg + \\frac{mv^2}{r}\\); (4) \\(T = mg\\cos\\theta + \\frac{mv^2}{R},\\; a_t = g\\sin\\theta\\)',
      solutionHtml: '<p>Resolve forces radially towards centre (sum = \\(mv^2/R\\)) and tangentially: (1) \\(T = mv^2/R\\); (2) \\(Kx = mv^2/(l_0+x)\\); (3) \\(T - mg = mv^2/r\\); (4) \\(T - mg\\cos\\theta = mv^2/R\\) and \\(a_t = g\\sin\\theta\\).</p>'
    },
    {
      qNo: 17,
      tag: 'PYQ',
      syllabusTag: 'JEE Main Frequent',
      questionHtml: '<p>(1) A conical pendulum of string length \\(l\\) rotates horizontally with constant angular speed \\(\\omega\\) at angle \\(\\theta\\) to vertical. Relate \\(\\theta, \\omega, v, l\\). (2) A particle \\(m\\) is tied to two identical massless strings of length \\(l\\) attached to vertical axis points \\(A\\) and \\(C\\) making angle \\(\\theta\\) each, rotating at constant \\(\\omega\\). Write equations for \\(T_1\\) and \\(T_2\\).</p>',
      diagram: { caption: 'Double-String Conical Pendulum System (Book p. 126)', page: 162, kind: 'question', box: [10, 10, 885, 485] },
      solutionDiagram: { caption: 'Conical Pendulum FBD (Book p. 125 Bottom Right)', page: 161, kind: 'solution', box: [810, 495, 985, 985] },
      answer: '(1) \\(T\\cos\\theta = mg,\\; \\omega = \\sqrt{\\frac{g}{l\\cos\\theta}}\\); (2) \\(T_1\\cos\\theta = mg + T_2\\cos\\theta,\\; (T_1+T_2)\\sin\\theta = m(l\\sin\\theta)\\omega^2\\)',
      solutionHtml: '<p><strong>(1)</strong> \\(T\\cos\\theta = mg\\) and \\(T\\sin\\theta = m(l\\sin\\theta)\\omega^2 \\implies T = ml\\omega^2,\\; \\cos\\theta = \\frac{g}{l\\omega^2}\\).<br/><strong>(2)</strong> Vertical: \\(T_1\\cos\\theta = mg + T_2\\cos\\theta\\). Horizontal radial: \\((T_1 + T_2)\\sin\\theta = mr\\omega^2\\) where \\(r = l\\sin\\theta\\).</p>'
    },
    {
      qNo: 18,
      tag: 'Q.',
      questionHtml: '<p>(a) A ball \\(m\\) rests on a smooth horizontal rotating platform attached by a string/rod of length \\(l\\) at angle \\(\\theta\\) to the central axis rotating at \\(\\omega\\); write equations for normal \\(N\\) and tension \\(T\\). (b) Find \\(\\omega_{\\max}\\) so the particle does not lose contact with the platform.</p>',
      diagram: { caption: 'Rotating Platform + String Contact Loss (Book p. 126)', page: 162, kind: 'question', box: [10, 495, 725, 985] },
      answer: '(a) \\(T\\cos\\theta + N = mg,\\; T\\sin\\theta = m(l\\sin\\theta)\\omega^2\\); (b) \\(\\omega_{\\max} = \\sqrt{\\frac{g\\tan\\theta}{r}} = \\sqrt{\\frac{g}{l\\cos\\theta}}\\)',
      solutionHtml: '<p>\\(T = ml\\omega^2\\) and \\(N = mg - T\\cos\\theta = mg - ml\\omega^2\\cos\\theta\\). Contact is lost when \\(N = 0 \\implies \\omega_{\\max} = \\sqrt{\\frac{g\\tan\\theta}{r}} = \\sqrt{\\frac{g}{l\\cos\\theta}}\\).</p>'
    },
    {
      qNo: 19,
      tag: 'Q.',
      questionHtml: '<p>Write circular motion equations &amp; find normal reaction for: (1) A particle moving with constant speed \\(v\\) in a horizontal circle of radius \\(R\\) inside a smooth inverted cone of semi-vertical angle \\(\\theta\\); (2) A smooth hemispherical bowl of radius \\(R\\) rotating at constant \\(\\omega\\) with a particle at rest inside at angle \\(\\theta\\) from vertical; (3) A hollow cylinder rotating at constant \\(\\omega\\) with particle tied to axis by string of length \\(l\\) touching the inner cylinder wall.</p>',
      diagram: { caption: 'Conical Bowl, Hemisphere & Rotating Cylinder Qs (Book pp. 126–127)', page: 163, kind: 'question', box: [250, 10, 980, 485] },
      solutionDiagram: { caption: 'Smooth Cone FBD (Book p. 126 Bottom Right)', page: 162, kind: 'solution', box: [730, 495, 985, 985] },
      answer: '(1) \\(N\\cos\\theta = mg,\\; N\\sin\\theta = \\frac{mv^2}{R}\\) (wait: diagram shows \\(N\\cos\\theta = mg, N\\sin\\theta = mv^2/R\\)); (2) \\(N = mR\\omega^2\\); (3) \\(T\\cos\\theta = mg,\\; T\\sin\\theta + N = mR\\omega^2\\)',
      solutionHtml: '<p><strong>(1) Cone:</strong> Using angle \\(\\theta\\) as labelled on diagram, \\(N\\cos\\theta = mg\\) and \\(N\\sin\\theta = \\frac{mv^2}{R}\\).<br/><strong>(2) Hemisphere:</strong> \\(N\\cos\\theta = mg\\) and \\(N\\sin\\theta = m(R\\sin\\theta)\\omega^2 \\implies N = mR\\omega^2\\).<br/><strong>(3) Cylinder:</strong> Vertical \\(T\\cos\\theta = mg\\); inward radial \\(T\\sin\\theta + N = mR\\omega^2\\) where \\(R = l\\sin\\theta\\).</p>'
    },
    {
      qNo: 20,
      tag: 'Q.',
      questionHtml: '<p>A motorcyclist drives in a horizontal circle on the inner vertical wall of a cylinder of radius \\(R\\) (Death Well, friction \\(\\mu\\)). Find the minimum speed \\(v_{\\min}\\) so the motorcyclist does not slip down.</p>',
      diagram: { caption: 'Death Well Vertical Cylinder Problem (Book p. 127)', page: 163, kind: 'question', box: [70, 495, 420, 985] },
      answer: '\\(v \\ge \\sqrt{\\frac{gR}{\\mu}}\\)',
      solutionHtml: '<p>Normal force \\(N = \\frac{mv^2}{R}\\). To prevent falling, \\(f_{\\max} = \\mu N \\ge mg \\implies \\frac{\\mu m v^2}{R} \\ge mg \\implies v \\ge \\sqrt{\\frac{gR}{\\mu}}\\).</p>'
    },
    {
      qNo: 21,
      tag: 'Q.',
      questionHtml: '<p>(1) A particle moves along an undulating curved vertical track at speeds \\(V_1\\) (at crest \\(A\\), curvature radius \\(R_1\\)) and \\(V_2\\) (at trough \\(B\\), curvature radius \\(R_2\\)) without losing contact. Write normal force equations and compare \\(N_A\\) and \\(N_B\\). (2) Two masses \\(m\\) each are tied in series on a smooth horizontal floor by strings of lengths \\(l_1\\) and \\(l_2\\) rotating at angular speed \\(\\omega\\) around the pivot. Find tensions \\(T_1\\) and \\(T_2\\).</p>',
      diagram: { caption: 'Crest/Trough Normal Forces & Series Circular Masses (Book pp. 127–128)', page: 163, kind: 'question', box: [425, 495, 980, 985] },
      answer: '(1) \\(mg - N_A = \\frac{mV_1^2}{R_1},\\; N_B - mg = \\frac{mV_2^2}{R_2},\\; N_B > N_A\\); (2) \\(T_2 = m(l_1+l_2)\\omega^2,\\; T_1 = m(2l_1+l_2)\\omega^2\\)',
      solutionHtml: '<p><strong>(1)</strong> At crest \\(A\\), net inward force is \\(mg - N_A = mV_1^2/R_1\\) (so \\(N_A < mg\\)); at trough \\(B\\), \\(N_B - mg = mV_2^2/R_2\\) (so \\(N_B > mg\\)), hence \\(N_B > N_A\\).<br/><strong>(2)</strong> Outer mass: \\(T_2 = m(l_1+l_2)\\omega^2\\). Inner mass: \\(T_1 - T_2 = ml_1\\omega^2 \\implies T_1 = m(2l_1+l_2)\\omega^2\\).</p>'
    },
    {
      qNo: 22,
      tag: 'Q.',
      questionHtml: '<p>(1) A block of mass \\(m\\) is placed at distance \\(r\\) from the centre of a table rotating at constant \\(\\omega\\) (coefficient of friction \\(\\mu_s\\)). Find friction force acting on the block and \\(\\omega_{\\max}\\) so it does not slip. (2) If the disk starts from rest with constant angular acceleration \\(\\alpha\\), find the equation for time \\(t\\) when the block just starts to slip.</p>',
      diagram: { caption: 'Rotating Turn-Table Friction & Slipping Condition (Book p. 128)', page: 164, kind: 'question', box: [10, 495, 970, 985] },
      solutionDiagram: { caption: 'Rotating Table Side View FBD (Book p. 128 Bottom Left)', page: 164, kind: 'solution', box: [620, 10, 980, 485] },
      answer: '(1) \\(f_s = mr\\omega^2,\\; \\omega_{\\max} = \\sqrt{\\frac{\\mu_s g}{r}}\\); (2) \\(\\mu_s g = \\sqrt{(r\\alpha^2 t^2)^2 + (r\\alpha)^2}\\)',
      solutionHtml: '<p><strong>(1)</strong> Static friction supplies centripetal force \\(f_s = mr\\omega^2 \\le \\mu_s mg \\implies \\omega_{\\max} = \\sqrt{\\frac{\\mu_s g}{r}}\\).<br/><strong>(2)</strong> With \\(\\omega = \\alpha t\\), net acceleration is \\(\\sqrt{(r\\omega^2)^2 + (r\\alpha)^2}\\). Slip begins when \\(m a_{\\text{net}} = \\mu_s mg \\implies \\mu_s g = \\sqrt{(r\\alpha^2 t^2)^2 + (r\\alpha)^2}\\).</p>'
    },
    {
      qNo: 23,
      tag: 'Q.',
      questionHtml: '<p>(1) Find the maximum safe speed of a cyclist on a flat horizontal circular road of radius \\(R\\) and friction coefficient \\(\\mu\\). (2) On a banked circular road of radius \\(R = 20\\text{ m}\\), banking angle \\(\\theta = 45^\\circ\\), and \\(\\mu_s = 1/\\sqrt{3}\\): find (a) max and min safe turning speeds, and (b) the speed at which friction is not required.</p>',
      diagram: { caption: 'Flat Turn & Banked Road Numerical (Book pp. 129–130)', page: 165, kind: 'question', box: [10, 10, 975, 480] },
      solutionDiagram: { caption: 'Banked Road V_max / V_min & Part (b) (Book pp. 129–130)', page: 166, kind: 'solution', box: [10, 10, 175, 480] },
      answer: '(1) \\(V_{\\max} = \\sqrt{\\mu g R}\\); (2)(a) \\(V_{\\max} = \\sqrt{200\\tan 75^\\circ}\\text{ m/s},\\; V_{\\min} = \\sqrt{200\\tan 15^\\circ}\\text{ m/s}\\); (2)(b) \\(V = \\sqrt{200} = 10\\sqrt{2}\\text{ m/s}\\)',
      solutionHtml: '<p><strong>(1)</strong> \\(\\mu mg = mV_{\\max}^2/R \\implies V_{\\max} = \\sqrt{\\mu g R}\\).<br/><strong>(2)(a)</strong> Here \\(\\tan\\phi = \\mu_s = 1/\\sqrt{3} \\implies \\phi = 30^\\circ\\). So \\(V_{\\max} = \\sqrt{Rg\\tan(45^\\circ+30^\\circ)} = \\sqrt{200\\tan 75^\\circ}\\text{ m/s}\\) and \\(V_{\\min} = \\sqrt{200\\tan 15^\\circ}\\text{ m/s}\\).<br/><strong>(2)(b)</strong> No friction needed at \\(V = \\sqrt{Rg\\tan 45^\\circ} = \\sqrt{200}\\text{ m/s}\\).</p>'
    },
    {
      qNo: 24,
      tag: 'Q.',
      questionHtml: '<p>A stone is projected with speed \\(u\\) at angle of projection \\(\\theta\\). Find the Radius of Curvature (ROC): (a) at \\(t = 0\\) (point of projection); (b) at the highest point of trajectory.</p>',
      diagram: { caption: 'Projectile Radius of Curvature at t = 0 & Highest Point (Book p. 130)', page: 166, kind: 'question', box: [325, 495, 975, 985] },
      answer: '(a) \\(R = \\frac{u^2}{g\\cos\\theta}\\); (b) \\(R = \\frac{u^2\\cos^2\\theta}{g}\\)',
      solutionHtml: '<p><strong>(a)</strong> At \\(t=0\\), speed is \\(u\\) and component of \\(g\\) perpendicular to \\(\\vec{u}\\) is \\(a_{\\perp} = g\\cos\\theta \\implies R = \\frac{u^2}{g\\cos\\theta}\\).<br/><strong>(b)</strong> At highest point, velocity is horizontal \\(v_p = u\\cos\\theta\\) and \\(a_{\\perp} = g \\implies R = \\frac{u^2\\cos^2\\theta}{g}\\).</p>'
    }
  ],
  mnemonics: [
    {
      title: '#SKC — Chapter Hook & Mundi Rotation Trick',
      trick: 'Bhai teri mundi kitna angle ghumi = θ, kis rate se ghumi = ω',
      mapping: 'पूरी mechanics में Circular Motion सबसे ज्यादा important chapter है (WPE, COM, Rotation, Electrostatics, Magnetism सब में use होगा)। Simple intuition: किसी भी चलते particle को देखने के लिए तुम्हारी मुंडी जितना angle घूमी वही angular displacement (\\(\\theta\\)) है, और जिस rate से घूमी वही radius vector की angular velocity (\\(\\omega\\)) है!',
      pageRef: 152,
      memeDiagram: { caption: '#SKC: Mundi Ghumne Wala Angular Velocity Concept (Book p. 116)', page: 152, kind: 'meme', box: [680, 10, 975, 485] }
    },
    {
      title: 'Raju–Shyam Meme — Any Path vs Circular Path',
      trick: 'Circular motion is just a special case of general angular kinematics!',
      mapping: 'भले particle straight line या किसी random path पर चल रहा हो, \\(\\theta, \\omega, \\alpha\\) हर path के लिए defined हैं—circular motion तो इन सबका बस एक special case है! And remember: \\(\\theta, \\omega, \\alpha\\) follow the exact same calculus rules as \\(x, v, a\\).',
      pageRef: 153,
      memeDiagram: { caption: 'Raju–Shyam Meme on Random Path Angular Variables (Book p. 117)', page: 153, kind: 'meme', box: [450, 10, 975, 460] }
    },
    {
      title: '#SKC — 4-Step Mantra for Relative Angular Velocity ω_{B/A}',
      trick: 'Line se jodo → Components todo → Relative baitho → Ghumane wali vel / r',
      mapping: '1. सबसे पहले दोनों particles को एक straight line से जोड़ दो। 2. दोनों की velocity को line की तरफ और line के perpendicular तोड़ लो। 3. किसी एक particle के ऊपर बैठ जाओ (relative frame)। 4. घुमाने वाली relative perpendicular velocity को distance \\(r\\) से divide कर दो!',
      pageRef: 154,
      memeDiagram: { caption: '#SKC: 4 Steps for ω_{B/A} (Book p. 118)', page: 154, kind: 'meme', box: [730, 495, 975, 985] }
    },
    {
      title: '#SKC — Curve Velocity, Speed-Up/Down & Net Acceleration Trap',
      trick: 'Speed badli → a_t; Direction badli → a_N; "Acceleration" means NET acceleration!',
      mapping: '1. Curve पर velocity की direction के लिए tangent खींचो। 2. अगर speed constant है तो \\(a_t = 0\\) (चाहे 1D/2D/3D हो)। 3. Speed बदले तो \\(a_t\\) है; direction बदले तो \\(a_N\\) है। 4. Circular motion में जब भी "acceleration" पूछेगा मतलब NET acceleration (\\(\\sqrt{a_t^2 + a_c^2}\\)) पूछ रहा है! Also promise yourself to master vector \\(\\vec{a}_t\\) & \\(\\vec{a}_N\\) before moving on ("Bhooooolaaaa...").',
      pageRef: 156,
      memeDiagram: { caption: '#SKC: Speed vs Direction Acceleration & Bhooolaaaa Meme (Book pp. 120, 123)', page: 156, kind: 'meme', box: [180, 495, 975, 985] }
    },
    {
      title: '#SKC — Centripetal Force Myth-Buster & Kaleen Bhaiya WET Meme',
      trick: 'Centripetal force is NOT a new force — it is the net inward sum!',
      mapping: '"Centripetal force centre की तरफ लगता है" वाले गधे sentences कभी मत बोलना—just say centripetal force is the vector sum of all real forces acting towards the centre! And whenever speed \\(v\\) is missing in vertical circular motion to find tension, Work–Energy Theorem bolta hai: "Hum Karte Hain Prabandh, Aap Chinta Mat Kariye!"',
      pageRef: 160,
      memeDiagram: { caption: 'Kaleen Bhaiya Work-Energy Theorem Meme & Centripetal Note (Book pp. 124–125)', page: 161, kind: 'meme', box: [10, 495, 345, 985] }
    },
    {
      title: '#SKC — 4 Saleemians Khopcha Concepts for Circular Dynamics',
      trick: 'Centre dekho → FBD banao → Radial/Perp components → Sum = mv²/R',
      mapping: 'Circular motion की हर problem (12th तक!) इन 4 steps से solve हो जाएगी: (1) सबसे पहले देखो centre कहाँ है, (2) Particle की FBD बनाओ, (3) सारे forces को centre की तरफ और उसके perpendicular तोड़ लो, (4) Centre की तरफ वाले forces का sum \\(mv^2/r\\) (या \\(mr\\omega^2\\)) के बराबर कर दो! Contact loss के लिए बस \\(N = 0\\) put कर दो; और देखो Binod—conical pendulum का concept ही 5–6 सवालों में repeat होता है!',
      pageRef: 161,
      memeDiagram: { caption: '#SKC: 4 Saleemians Khopcha Concepts (Book p. 125)', page: 161, kind: 'meme', box: [350, 495, 765, 985] }
    },
    {
      title: '#SKC — Instant Radius of Curvature (ROC) Trick',
      trick: 'Find a_⊥ perpendicular to velocity, then R = v² / a_⊥',
      mapping: 'भाई कुछ नहीं करना, बस सबसे पहले velocity के perpendicular normal acceleration (\\(a_n = a_\\perp\\)) निकाल लो और \\(v^2 / a_n\\) कर दो—यही ROC है! And if trajectory equation \\(y = f(x)\\) is given, use \\(R = \\frac{[1 + (dy/dx)^2]^{3/2}}{|d^2y/dx^2|}\\).',
      pageRef: 166,
      memeDiagram: { caption: '#SKC: ROC Quick Formula & Cartesian Rule (Book p. 130)', page: 166, kind: 'meme', box: [15, 495, 315, 985] }
    }
  ],
  importantPoints: [
    {
      title: '#काम का डब्बा — Tangential Acceleration Rules',
      category: 'Kaam Ka Dabba',
      detailHtml: `
        <ul>
          <li>\\(a_t = a\\cos\\theta = \\frac{\\vec{a}\\cdot\\vec{v}}{v} = \\frac{d(\\text{speed})}{dt}\\), and in vector form \\(\\vec{a}_t = \\left(\\frac{\\vec{a}\\cdot\\vec{v}}{v}\\right)\\hat{v}\\).</li>
          <li>\\(\\vec{a}_t\\) along \\(\\vec{v} \\implies\\) speed up; opposite to \\(\\vec{v} \\implies\\) speed down; constant speed \\(\\implies a_t = 0\\).</li>
        </ul>
      `,
      diagram: { caption: '#काम का डब्बा — Tangential Acceleration Box (Book p. 120)', page: 156, kind: 'dabba', box: [295, 10, 975, 485] }
    },
    {
      title: '#काम का डब्बा — 4 Must-Know JEE Main Circular Road Formulas',
      category: 'Kaam Ka Dabba',
      detailHtml: `
        <ul>
          <li>Max speed on flat horizontal turn: \\(V_{\\max} = \\sqrt{\\mu g R}\\)</li>
          <li>Ideal banked road (\\(\\mu = 0\\)): \\(V = \\sqrt{R g \\tan\\theta}\\)</li>
          <li>Banked road with friction (\\(\\tan\\phi = \\mu_s\\)): \\(V_{\\max} = \\sqrt{R g \\tan(\\theta + \\phi)}\\) and \\(V_{\\min} = \\sqrt{R g \\tan(\\theta - \\phi)}\\)</li>
        </ul>
      `,
      diagram: { caption: '#काम का डब्बा — JEE Mains Road Turning & Banking Formulas (Book p. 130)', page: 166, kind: 'dabba', box: [185, 10, 520, 485] }
    },
    {
      title: 'Common Trap: Friction Role in Non-Uniform Turning & Centripetal Language',
      category: 'Trap',
      detailHtml: '<p><strong>Trap 1:</strong> In non-uniform circular motion on a rough horizontal disc (\\(\\alpha \\neq 0\\)), static friction provides <em>both</em> tangential acceleration (\\(mr\\alpha\\)) and centripetal force (\\(mr\\omega^2\\)), so you must bound the resultant \\(f = m\\sqrt{a_t^2 + a_c^2} \\le \\mu_s N\\).<br/><strong>Trap 2:</strong> Never treat centripetal force as an extra force on an FBD alongside \\(T, N, f\\)—it IS the radial resultant of those real forces.</p>'
    }
  ]
};
