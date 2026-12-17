import { Chapter } from '../../types/book';

export const ch3Kinematics: Chapter = {
  id: 'ch-3',
  number: 3,
  title: 'Kinematics',
  bookPageRange: 'pp. 38–72',
  pdfPageStart: 40,
  notes: [
    {
      heading: '1. Rest, Motion, Distance, Displacement, Speed & Velocity',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Rest & Motion:</strong> Relative terms depending on the observer (e.g., a passenger on a cart is in motion w.r.t. ground observer, but at rest w.r.t. the cart).</p>
        <ul>
          <li><strong>Distance:</strong> Actual path length travelled. Path-dependent, scalar, always \\(\\ge 0\\), never decreases, cannot be negative.</li>
          <li><strong>Displacement (\\(\\vec{d} = \\Delta\\vec{r} = \\vec{r}_f - \\vec{r}_i\\)):</strong> Shortest directed vector from initial to final position. Independent of path, vector, can be positive, negative, zero, increasing or decreasing.</li>
          <li><strong>Key Inequality:</strong> \\(\\text{Distance} \\ge |\\text{Displacement}| \\implies \\frac{\\text{Distance}}{|\\text{Displacement}|} \\ge 1\\). Equality holds <em>only</em> if particle moves along a straight line without reversing direction.</li>
        </ul>
        <div class="formula-callout">$$\\langle\\vec{v}\\rangle = \\frac{\\text{Total displacement}}{\\text{Total time}} = \\frac{\\Delta\\vec{x}}{\\Delta t}, \\quad \\vec{v}_{\\text{inst}} = \\frac{d\\vec{r}}{dt}, \\quad \\langle\\text{speed}\\rangle = \\frac{\\text{Total distance}}{\\text{Total time}}, \\quad |\\vec{v}_{\\text{inst}}| = \\text{Instantaneous speed}$$</div>
        <p><strong>Harmonic & Arithmetic Mean Average Speed Cases:</strong></p>
        <ul>
          <li>Equal distances \\(s\\) at speeds \\(v_1, v_2, \\dots, v_n\\): \\(\\frac{1}{v_{\\text{av}}} = \\frac{1}{n}\\sum\\frac{1}{v_i}\\). For two equal distances (e.g., going at \\(v_1\\) and returning at \\(v_2\\)): \\(v_{\\text{av}} = \\frac{2v_1 v_2}{v_1 + v_2}\\).</li>
          <li>Equal time intervals at speeds \\(v_1, v_2\\): \\(v_{\\text{av}} = \\frac{v_1 + v_2}{2}\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Distance vs Displacement & Valid Distance-Time Graphs (Book pp. 38–39)',
          page: 41,
          kind: 'graph',
          box: [635, 15, 975, 480]
        }
      ]
    },
    {
      heading: '2. Basic Calculus Toolkit: Differentiation, Chain Rule, Maxima/Minima & Integration',
      syllabusTag: 'Basic Maths',
      contentHtml: `
        <p><strong>Slope & Derivative:</strong> Slope of line joining \\((x_1,y_1)\\) and \\((x_2,y_2)\\) is \\(m = \\frac{\\Delta y}{\\Delta x} = \\tan\\theta\\). For \\(y = mx+c\\), \\(m>0\\) slopes up, \\(m<0\\) slopes down, horizontal line has slope \\(0\\), vertical line has slope \\(\\infty\\). As \\(\\Delta x \\to 0\\), secant slope becomes tangent slope \\(\\frac{dy}{dx}\\).</p>
        <p><strong>Product Rule & Chain Rule:</strong> \\((uv)' = uv' + vu'\\). For composite functions: \\(\\frac{d}{dx}\\sin(\\text{kaddu}) = \\cos(\\text{kaddu})\\cdot\\frac{d}{dx}(\\text{kaddu})\\), and \\(\\frac{d}{dx}\\sin(ax+b) = a\\cos(ax+b)\\).</p>
        <p><strong>Maxima & Minima (Second Derivative Test):</strong> Set \\(\\frac{dy}{dx} = 0\\) for stationary points. At that point, \\(\\frac{d^2y}{dx^2} < 0 \\implies\\) Local Maximum; \\(\\frac{d^2y}{dx^2} > 0 \\implies\\) Local Minimum.</p>
        <p><strong>Definite Integration & Area Under Curve:</strong> \\(\\int_a^b f(x)\\,dx = g(b) - g(a)\\) equals the algebraic area between \\(y = f(x)\\) and the \\(x\\)-axis from \\(a\\) to \\(b\\), and \\(y_{\\text{avg}} = \\frac{\\int_a^b f(x)\\,dx}{b-a}\\).</p>
      `,
      tables: [
        {
          headers: ['Function \\(f(x)\\)', 'Derivative \\(f\'(x)\\)', 'Indefinite Integral \\(\\int f(x)\\,dx\\)'],
          rows: [
            ['\\(x^n\\) (\\(n\\neq -1\\))', '\\(nx^{n-1}\\)', '\\(\\frac{x^{n+1}}{n+1} + C\\)'],
            ['\\(1/x\\)', '\\(-1/x^2\\)', '\\(\\ln|x| + C\\)'],
            ['\\(\\sin x\\)', '\\(\\cos x\\)', '\\(-\\cos x + C\\)'],
            ['\\(\\cos x\\)', '\\(-\\sin x\\)', '\\(\\sin x + C\\)'],
            ['\\(\\tan x\\)', '\\(\\sec^2 x\\)', '\\(\\ln|\\sec x| + C\\)'],
            ['\\(\\sec x\\)', '\\(\\sec x \\tan x\\)', '\\(\\ln|\\sec x + \\tan x| + C\\)'],
            ['\\(\\csc x\\)', '\\(-\\csc x \\cot x\\)', '\\(-\\ln|\\csc x + \\cot x| + C\\)'],
            ['\\(\\cot x\\)', '\\(-\\csc^2 x\\)', '\\(\\ln|\\sin x| + C\\)'],
            ['\\(e^x\\)', '\\(e^x\\)', '\\(e^x + C\\)'],
            ['\\(\\sin(ax+b)\\)', '\\(a\\cos(ax+b)\\)', '\\(-\\frac{1}{a}\\cos(ax+b) + C\\)'],
            ['\\(\\cos(ax+b)\\)', '\\(-a\\sin(ax+b)\\)', '\\(\\frac{1}{a}\\sin(ax+b) + C\\)'],
            ['\\(\\frac{1}{ax+b}\\)', '\\(-\\frac{a}{(ax+b)^2}\\)', '\\(\\frac{1}{a}\\ln(ax+b) + C\\)']
          ]
        }
      ],
      diagrams: [
        {
          caption: 'Slope of Line, Tangent & Maxima/Minima Curve (Book pp. 42 & 45)',
          page: 47,
          kind: 'graph',
          box: [10, 495, 705, 975]
        }
      ]
    },
    {
      heading: '3. Acceleration, Kinematics Graphs & Equations of Uniformly Accelerated Motion',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Instantaneous & Average Acceleration:</strong> \\(\\vec{a} = \\frac{d\\vec{v}}{dt} = \\frac{d^2\\vec{r}}{dt^2} = v\\frac{dv}{dx}\\), and \\(\\langle\\vec{a}\\rangle = \\frac{\\vec{v}_f - \\vec{v}_i}{\\Delta t}\\).</p>
        <ul>
          <li>If \\(\\vec{v}\\) and \\(\\vec{a}\\) have the <strong>same sign</strong> \\(\\implies\\) particle <strong>speeds up</strong>; <strong>opposite signs</strong> \\(\\implies\\) particle <strong>slows down</strong>.</li>
          <li><strong>Graph Rules:</strong> Slope of \\(x\\text{–}t\\) = velocity; Slope of \\(v\\text{–}t\\) = acceleration; Area of \\(a\\text{–}t\\) = \\(\\Delta v\\); Area of \\(v\\text{–}t\\) = displacement \\(\\Delta x = A_1 - A_2 + A_3\\) (while distance = \\(A_1 + A_2 + A_3\\)).</li>
        </ul>
        <p><strong>Constant-Acceleration Equations (Valid ONLY when \\(\\vec{a} = \\text{constant}\\)):</strong></p>
        <div class="formula-callout">$$v = u + at, \\qquad s = ut + \\frac{1}{2}at^2, \\qquad v^2 = u^2 + 2as, \\qquad s_{n\\text{th}} = u + \\frac{a}{2}(2n - 1)$$</div>
        <p>Midpoint velocity under uniform acceleration from \\(u\\) to \\(v\\): \\(v_{\\text{mid}} = \\sqrt{\\frac{u^2 + v^2}{2}}\\), and average velocity \\(= \\frac{u+v}{2}\\).</p>
      `,
      diagrams: [
        {
          caption: 'x–t and v–t graph slopes, turning points & concavity rules (Book pp. 48–49)',
          page: 51,
          kind: 'graph',
          box: [10, 495, 575, 965]
        }
      ]
    },
    {
      heading: '4. Motion Under Gravity (1D Vertical Motion)',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Assumptions:</strong> (1) Air resistance is neglected unless mentioned; (2) variation of \\(g\\) with height is neglected (\\(g \\approx 10\\,\\text{m/s}^2\\) or \\(9.8\\,\\text{m/s}^2\\) downward).</p>
        <ul>
          <li>Whether a particle moves upward or downward in air, its acceleration is always \\(g\\) vertically downward.</li>
          <li>For a particle projected upward from ground with speed \\(u\\): Time of ascent \\(= u/g\\), Time of flight \\(T = 2u/g\\), Maximum height \\(H_{\\max} = \\frac{u^2}{2g}\\).</li>
          <li>Distance covered in the last \\(t\\) seconds of ascent (independent of \\(u\\)): \\(h = \\frac{1}{2}gt^2\\).</li>
        </ul>
      `
    },
    {
      heading: '5. Projectile Motion (Ground-to-Ground, Tower & Inclined Plane)',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>Projectile motion splits into two independent motions: <strong>horizontal</strong> (\\(a_x = 0 \\implies v_x = u\\cos\\theta = \\text{constant}\\)) and <strong>vertical</strong> (\\(a_y = -g\\)).</p>
        <div class="formula-callout">$$T = \\frac{2u\\sin\\theta}{g} = \\frac{2u_y}{a_y}, \\qquad H_{\\max} = \\frac{u^2\\sin^2\\theta}{2g} = \\frac{u_y^2}{2a_y}, \\qquad R = \\frac{u^2\\sin 2\\theta}{g} = u_x T = \\frac{2u_x u_y}{a_y}$$</div>
        <ul>
          <li>For fixed speed \\(u\\), complementary angles \\(\\theta\\) and \\(90^\\circ - \\theta\\) yield the <strong>same Range</strong>; maximum range \\(R_{\\max} = u^2/g\\) occurs at \\(\\theta = 45^\\circ\\).</li>
          <li>Equal \\(H_{\\max} \\implies\\) equal \\(u_y\\) and equal Time of flight \\(T\\).</li>
          <li><strong>Equation of Trajectory:</strong> \\(y = x\\tan\\theta - \\frac{1}{2}g\\frac{x^2}{u^2\\cos^2\\theta} = x\\tan\\theta\\left(1 - \\frac{x}{R}\\right)\\).</li>
        </ul>
        <p><strong>Projection on an Inclined Plane (inclination \\(\\beta\\), projection angle \\(\\alpha\\) w.r.t. incline):</strong></p>
        <ul>
          <li><strong>Up the Incline:</strong> \\(a_x = -g\\sin\\beta,\\; a_y = -g\\cos\\beta\\). \\(T = \\frac{2u\\sin\\alpha}{g\\cos\\beta}\\), \\(H = \\frac{u^2\\sin^2\\alpha}{2g\\cos\\beta}\\), \\(R = \\frac{2u^2\\sin\\alpha\\cos(\\alpha+\\beta)}{g\\cos^2\\beta}\\). Max range at \\(\\alpha = \\frac{\\pi}{4} - \\frac{\\beta}{2}\\) with \\(R_{\\max} = \\frac{u^2}{g(1+\\sin\\beta)}\\).</li>
          <li><strong>Down the Incline:</strong> \\(a_x = +g\\sin\\beta,\\; a_y = -g\\cos\\beta\\). \\(T\\) and \\(H\\) formulas remain identical; \\(R = \\frac{2u^2\\sin\\alpha\\cos(\\alpha-\\beta)}{g\\cos^2\\beta}\\). Max range at \\(\\alpha = \\frac{\\pi}{4} + \\frac{\\beta}{2}\\) with \\(R_{\\max} = \\frac{u^2}{g(1-\\sin\\beta)}\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Projectile Trajectory, Hmax, Range & Complementary Angles (Book p. 60)',
          page: 62,
          kind: 'theory',
          box: [10, 15, 965, 975]
        },
        {
          caption: 'Projection Up & Down an Inclined Plane (Book pp. 70–71)',
          page: 72,
          kind: 'theory',
          box: [340, 15, 975, 965]
        }
      ]
    },
    {
      heading: '6. Relative Motion, Rain–Man, Lift Frames & River–Boat Problems',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <div class="formula-callout">$$\\vec{v}_{A/B} = \\vec{v}_A - \\vec{v}_B, \\qquad \\vec{a}_{A/B} = \\vec{a}_A - \\vec{a}_B, \\qquad \\vec{v}_{A/B} = -\\vec{v}_{B/A}$$</div>
        <p><strong>River–Boat–Man Problem (river width \\(d\\), river speed \\(u\\), swimmer speed \\(v = v_{m/r}\\) at angle \\(\\theta\\) from normal):</strong></p>
        <ul>
          <li><strong>Case I — Minimum Distance (Zero Drift, \\(v > u\\)):</strong> Swim upstream at \\(\\sin\\theta = \\frac{u}{v} = \\frac{\\text{chhoti } v}{\\text{badi } v}\\); crossing time \\(t = \\frac{d}{v\\cos\\theta}\\).</li>
          <li><strong>Case II — Minimum Time:</strong> Swim straight across perpendicular to river (\\(\\theta = 0^\\circ\\)): \\(t_{\\min} = \\frac{d}{v}\\), Drift \\(= u \\cdot t_{\\min}\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'River–Boat Crossing in Minimum Distance & Minimum Time (Book pp. 67–68)',
          page: 70,
          kind: 'theory',
          box: [10, 15, 480, 480]
        }
      ]
    }
  ],
  questions: [
    {
      qNo: 1,
      tag: 'Q.',
      syllabusTag: 'Distance & Displacement',
      questionHtml: '<p>A particle moves from \\(A(2,3,4)\\) to \\(B(7,5,9)\\). Also consider two paths connecting two points separated by diameter \\(2R\\): Path A (semicircle) and Path B (straight line). Find displacement in each case, plus distance & displacement when moving from \\(x=0\\) to \\(x=10\\) and back to \\(x=6\\).</p>',
      answer: '\\(\\vec{d} = 5\\hat{i}+2\\hat{j}+5\\hat{k}\\); Path A: dist \\(\\pi R\\), disp \\(2R\\); Path B: dist \\(2R\\), disp \\(2R\\); 1D return: dist \\(14\\), disp \\(6\\hat{i}\\)',
      solutionHtml: '<p>1. \\(\\vec{d} = (7-2)\\hat{i} + (5-3)\\hat{j} + (9-4)\\hat{k} = 5\\hat{i}+2\\hat{j}+5\\hat{k}\\).<br/>2. Semicircle A: distance \\(= \\pi R\\), displacement \\(= 2R\\); Straight line B: distance \\(= 2R\\), displacement \\(= 2R\\).<br/>3. \\(x=0 \\to 10 \\to 6\\): distance \\(= 10 + 4 = 14\\), displacement \\(= 6\\hat{i}\\).</p>'
    },
    {
      qNo: 2,
      tag: 'Q.',
      syllabusTag: '3D Displacement',
      questionHtml: '<p>(i) A particle moves \\(5\\,\\text{m}\\) East, \\(6\\,\\text{m}\\) North, and \\(10\\,\\text{m}\\) upward. Find distance and displacement.<br/>(ii) A particle moves \\(10\\,\\text{m}\\) East, \\(5\\,\\text{m}\\) North, \\(6\\,\\text{m}\\) South, \\(8\\,\\text{m}\\) West, \\(15\\,\\text{m}\\) East, and \\(20\\,\\text{m}\\) North. Find distance and net displacement.</p>',
      answer: '(i) Dist \\(= 21\\,\\text{m}\\), \\(\\vec{d} = 5\\hat{i}+6\\hat{j}+10\\hat{k}\\), \\(|\\vec{d}| = \\sqrt{161}\\,\\text{m}\\); (ii) Dist \\(= 64\\,\\text{m}\\), \\(\\vec{d} = 17\\hat{i}+19\\hat{j}\\,\\text{m}\\)',
      solutionHtml: '<p>(i) Distance \\(= 5+6+10 = 21\\,\\text{m}\\); Displacement \\(= 5\\hat{i}+6\\hat{j}+10\\hat{k}\\), magnitude \\(= \\sqrt{5^2+6^2+10^2} = \\sqrt{161}\\,\\text{m}\\).<br/>(ii) Total distance \\(= 10+5+6+8+15+20 = 64\\,\\text{m}\\); Displacement \\(= (10-8+15)\\hat{i} + (5-6+20)\\hat{j} = 17\\hat{i} + 19\\hat{j}\\,\\text{m}\\).</p>'
    },
    {
      qNo: 3,
      tag: 'Q.',
      syllabusTag: 'Graphs',
      questionHtml: '<p>Which of the given distance–time graphs (Book p. 39) are physically possible?</p>',
      answer: 'Graphs that stay non-negative and non-decreasing (at rest horizontal or increasing with time); decreasing or negative-distance graphs are impossible.',
      solutionHtml: '<p>Distance cannot be negative and cannot decrease with time; therefore a flat horizontal segment (at rest at \\(10\\,\\text{m}\\)) or increasing graph is possible, whereas decreasing or below-zero graphs are invalid.</p>',
      diagram: {
        caption: 'Possible vs impossible distance–time graphs (Book p. 39)',
        page: 41,
        kind: 'graph',
        box: [705, 15, 975, 480]
      }
    },
    {
      qNo: 4,
      tag: 'Q.',
      syllabusTag: 'Average Velocity & Speed',
      questionHtml: '<p>(i) A particle moves from origin \\(O\\) to \\(A\\) (\\(3\\,\\text{m}\\) East) in \\(2\\,\\text{s}\\), then to \\(B\\) (\\(4\\,\\text{m}\\) North) in \\(3\\,\\text{s}\\). Find displacement, average velocity, and average speed.<br/>(ii) A particle goes from \\(x=0\\) to \\(x=10\\) and back to \\(x=6\\) in \\(t=10\\,\\text{s}\\), and another goes straight from \\(x=0\\) to \\(x=10\\) in \\(t=5\\,\\text{s}\\). Find average speed and velocity for both.</p>',
      answer: '(i) \\(\\vec{d}=3\\hat{i}+4\\hat{j}\\), \\(\\langle\\vec{v}\\rangle=\\frac{3\\hat{i}+4\\hat{j}}{5}\\), \\(\\langle\\text{speed}\\rangle=7/5\\); (ii) \\(6/10\\) & \\(14/10\\); \\(2\\) & \\(2\\)',
      solutionHtml: '<p>(i) \\(\\vec{d} = 3\\hat{i}+4\\hat{j}\\), \\(\\langle\\vec{v}\\rangle = \\frac{3\\hat{i}+4\\hat{j}}{2+3}\\), \\(\\langle\\text{speed}\\rangle = \\frac{3+4}{5} = \\frac{7}{5}\\,\\text{m/s}\\).<br/>(ii) Return case: \\(\\langle v\\rangle = 6/10 = 0.6\\), \\(\\langle\\text{speed}\\rangle = 14/10 = 1.4\\). Straight case: both equal \\(10/5 = 2\\,\\text{m/s}\\).</p>',
      diagram: {
        caption: 'O → A → B path & 1D return examples (Book p. 39)',
        page: 41,
        kind: 'question',
        box: [525, 515, 975, 975]
      }
    },
    {
      qNo: 5,
      tag: 'Q.',
      syllabusTag: 'JEE Main PYQ Pattern',
      questionHtml: '<p>A small squirrel jumps from Pole 1 (height \\(20\\,\\text{m}\\) at \\((50,0,20)\\)) to Pole 2 (height \\(15\\,\\text{m}\\) at \\((0,50,15)\\)) in \\(3\\,\\text{s}\\). If its average velocity vector is \\(v_x\\hat{i} + v_y\\hat{j} + v_z\\hat{k}\\), find \\(|v_x| + |v_y| + |v_z|\\) in \\(\\text{m/s}\\).</p>',
      answer: '\\(35\\,\\text{m/s}\\)',
      solutionHtml: '<p>Initial: \\((50,0,20)\\); Final: \\((0,50,15)\\).<br/>Displacement \\(\\Delta\\vec{r} = -50\\hat{i} + 50\\hat{j} - 5\\hat{k}\\).<br/>$$\\langle\\vec{v}\\rangle = -\\frac{50}{3}\\hat{i} + \\frac{50}{3}\\hat{j} - \\frac{5}{3}\\hat{k} \\implies |v_x|+|v_y|+|v_z| = \\frac{50+50+5}{3} = \\frac{105}{3} = 35\\,\\text{m/s}$$</p>',
      diagram: {
        caption: 'Squirrel jumping between 3D poles (Book p. 40)',
        page: 42,
        kind: 'question',
        box: [410, 85, 975, 495]
      }
    },
    {
      qNo: 6,
      tag: 'Q.',
      syllabusTag: 'Uniform Circular Motion',
      questionHtml: '<p>A particle performs uniform circular motion with constant speed \\(v_1 = 2\\pi R / T\\) having time period \\(T\\) anticlockwise through quadrant points \\(A, B, C, D\\). Find average speed and magnitude of average velocity for: \\(A\\to B\\), \\(A\\to B\\to C\\), \\(A\\to B\\to C\\to D\\), and full circle \\(A\\to A\\).</p>',
      answer: 'Avg speed always \\(\\frac{2\\pi R}{T}\\); Avg velocity: \\(\\frac{R\\sqrt{2}}{T/4}\\), \\(\\frac{2R}{T/2}\\), \\(\\frac{R\\sqrt{2}}{3T/4}\\), \\(0\\)',
      solutionHtml: '<p>• \\(A\\to B\\): Avg speed \\(= \\frac{2\\pi R/4}{T/4} = \\frac{2\\pi R}{T}\\), Avg velocity \\(= \\frac{R\\sqrt{2}}{T/4}\\).<br/>• \\(A\\to B\\to C\\): Avg speed \\(= \\frac{\\pi R}{T/2} = \\frac{2\\pi R}{T}\\), Avg velocity \\(= \\frac{2R}{T/2}\\).<br/>• \\(A\\to B\\to C\\to D\\): Avg speed \\(= \\frac{2\\pi R}{T}\\), Avg velocity \\(= \\frac{R\\sqrt{2}}{3T/4}\\).<br/>• Full circle: Avg speed \\(= \\frac{2\\pi R}{T}\\), Avg velocity \\(= 0\\).</p>',
      diagram: {
        caption: 'Circular motion A-B-C-D average speed & velocity table (Book p. 40)',
        page: 42,
        kind: 'question',
        box: [185, 515, 720, 975]
      }
    },
    {
      qNo: 7,
      tag: 'Q.',
      syllabusTag: 'Average Speed',
      questionHtml: '<p>A car moves along \\(x\\)-axis: in first 4 hours at \\(50\\,\\text{km/hr}\\), in next 2 hours at \\(70\\,\\text{km/hr}\\), and in last 5 hours at \\(80\\,\\text{km/hr}\\). Find its average speed.</p>',
      answer: '\\(\\frac{740}{11}\\,\\text{km/hr}\\)',
      solutionHtml: '<p>$$\\langle\\text{speed}\\rangle = \\frac{d_1+d_2+d_3}{t_1+t_2+t_3} = \\frac{50\\times 4 + 70\\times 2 + 80\\times 5}{4+2+5} = \\frac{200+140+400}{11} = \\frac{740}{11}\\,\\text{km/hr}$$</p>'
    },
    {
      qNo: 8,
      tag: 'Q.',
      syllabusTag: 'x–t Graph Average Velocity/Speed',
      questionHtml: '<p>Solve from the three \\(x\\text{–}t\\) graphs (Book p. 41):<br/>(i) Triangle peaking at \\(x=10\\) at \\(t=2\\,\\text{s}\\), passing \\(x=5\\) at \\(t=3\\,\\text{s}\\): find avg velocity and avg speed for \\(t=0\\to 2\\,\\text{s}\\) and \\(t=0\\to 3\\,\\text{s}\\).<br/>(ii) Piecewise linear from \\((0,20)\\) to \\((5,-6)\\) to \\((10,10)\\): find avg velocity and avg speed for \\(t=0\\to 5\\,\\text{s}\\) and \\(t=0\\to 10\\,\\text{s}\\).<br/>(iii) Curve passing through \\((2,10)\\) and \\((4,30)\\): find avg velocity from \\(t=2\\to 4\\,\\text{s}\\).</p>',
      answer: '(i) \\(5\\) & \\(5\\); \\(5/3\\) & \\(5\\); (ii) \\(-26/5\\) & \\(26/5\\); \\(-1\\) & \\(4.2\\,\\text{m/s}\\); (iii) \\(10\\)',
      solutionHtml: '<p>(i) \\(0\\to 2\\,\\text{s}\\): \\(v_{\\text{avg}} = \\frac{10-0}{2} = 5\\), speed \\(=5\\). For \\(0\\to 3\\,\\text{s}\\): \\(v_{\\text{avg}} = \\frac{5-0}{3} = 5/3\\), distance \\(= 10+5=15 \\implies \\text{speed} = 15/3 = 5\\).<br/>(ii) \\(0\\to 5\\,\\text{s}\\): \\(v_{\\text{avg}} = \\frac{-6-20}{5} = -26/5\\), speed \\(= 26/5\\). \\(0\\to 10\\,\\text{s}\\): \\(v_{\\text{avg}} = \\frac{10-20}{10} = -1\\), distance \\(= 20+6+6+10 = 42 \\implies \\text{speed} = 42/10 = 4.2\\,\\text{m/s}\\).<br/>(iii) Slope of secant \\(= \\frac{30-10}{4-2} = 10\\).</p>',
      diagram: {
        caption: 'x–t graph problems on average velocity vs speed (Book p. 41)',
        page: 43,
        kind: 'graph',
        box: [10, 495, 975, 975]
      }
    },
    {
      qNo: 9,
      tag: 'Q.',
      syllabusTag: 'Basic Maths: Differentiation',
      questionHtml: '<p>Find \\(\\frac{dy}{dx}\\) (or \\(\\frac{dy}{dt}\\)) for all Basic Maths differentiation drills on Book pp. 43–44: \\(x^3\\), \\(t^3\\), \\(2x^5\\), \\(1/x^2\\), \\(x^2+x^5\\), \\(x^9+1/x^5\\), \\(x\\), \\(5\\), \\(x^3+\\sin x\\), \\(x^7+\\tan x+10\\), \\(3x^3+\\sin x+\\tan x\\), \\(2x^2+\\cos x+5\\), \\(3x^2+\\cos x+e^x-\\sin x+10\\), \\(x^2+4x^{-1/2}-3x^{-2}\\), \\(3y=4x^2-5\\), \\(\\sqrt{y}=x-1\\), \\(x^3\\sin x\\), \\(x^5\\tan x\\), \\(x^3 e^x\\), \\(e^x\\sin x\\), \\(x^4\\ln x\\), \\(\\sin(x^2+x^7)\\), \\(\\ln x^5\\), \\(\\ln x^4\\), \\(\\ln(\\sin x)\\), \\(\\tan^2 x\\), \\(\\sin^3 x\\), \\(\\sin^4 x\\), \\(\\sin(x^2+x^3)\\), \\(\\ln(\\sin x^3)\\), \\(\\sin(e^x)\\), \\(\\sin(ax+b)\\), \\(\\sin(2x+3)\\), \\(e^{2x+5}\\), \\(\\sin^2 x\\), \\(\\sin^2(3x+4)\\), \\([\\ln(3x^2)]^3\\), \\((x^3+4)^{1/2}\\); plus evaluate \\(x^3\\) at \\(x=2\\) and \\(x=t^2-4t+20\\) at \\(t=2\\).</p>',
      answer: 'All derivatives computed via Power, Product & Chain rules; at \\(x=2\\), \\(d(x^3)/dx = 12\\); at \\(t=2\\), \\(dx/dt = 0\\) & \\(d^2x/dt^2 = 2\\).',
      solutionHtml: '<p>Key highlights: \\(\\frac{d}{dx}(x^2+4x^{-1/2}-3x^{-2}) = 2x - 2x^{-3/2} + 6x^{-3}\\); \\(\\sqrt{y}=x-1 \\implies y = x^2-2x+1 \\implies y\'=2x-2\\); \\(\\frac{d}{dx}(x^4\\ln x) = x^3 + 4x^3\\ln x\\); \\(\\frac{d}{dx}\\sin(x^2+x^7) = \\cos(x^2+x^7)(2x+7x^6)\\); \\(\\frac{d}{dx}\\ln(\\sin x^3) = \\frac{3x^2\\cos(x^3)}{\\sin(x^3)}\\); \\(\\frac{d}{dx}\\sin^2(3x+4) = 6\\sin(3x+4)\\cos(3x+4)\\); for \\(x=t^2-4t+20\\), \\(\\dot{x}=2t-4=0\\) at \\(t=2\\) and \\(\\ddot{x}=2\\).</p>'
    },
    {
      qNo: 10,
      tag: 'Q.',
      syllabusTag: 'Rate of Change & Maxima/Minima',
      questionHtml: '<p>(i) Radius of a circle changes w.r.t. time at \\(+5\\,\\text{m/s}\\). Find rate of change of area when \\(r = 10\\,\\text{m}\\).<br/>(ii) If radius of a sphere increases at \\(10\\,\\text{m/s}\\), at what rate will its volume change when \\(r = 3\\,\\text{m}\\)?<br/>(iii) Find minimum of \\(y = x^2 - 4x + 20\\).<br/>(iv) Find \\(y_{\\max}\\) for \\(y = \\sqrt{3}\\sin\\theta + \\cos\\theta\\).<br/>(v) Find minimum value of \\(y = -8x^2 + x^4\\).<br/>(vi) Ball height \\(y = 10t - 5t^2\\): find maximum height attained.</p>',
      answer: '(i) \\(100\\pi\\,\\text{m}^2/\\text{s}\\); (ii) \\(360\\pi\\,\\text{m}^3/\\text{s}\\); (iii) \\(16\\) at \\(x=2\\); (iv) \\(2\\); (v) \\(-16\\) at \\(x=\\pm 2\\); (vi) \\(5\\,\\text{m}\\) at \\(t=1\\,\\text{s}\\)',
      solutionHtml: '<p>(i) \\(\\frac{dA}{dt} = 2\\pi r\\frac{dr}{dt} = 2\\pi(10)(5) = 100\\pi\\).<br/>(ii) \\(\\frac{dV}{dt} = 4\\pi r^2\\frac{dr}{dt} = 4\\pi(9)(10) = 360\\pi\\).<br/>(iii) \\(2x-4=0 \\implies x=2\\), \\(y\'\'=2>0 \\implies y_{\\min}=16\\).<br/>(iv) \\(y\'=\\sqrt{3}\\cos\\theta - \\sin\\theta = 0 \\implies \\theta=60^\\circ\\), \\(y_{\\max} = \\sqrt{(\\sqrt{3})^2 + 1^2} = 2\\).<br/>(v) \\(y\' = -16x + 4x^3 = 0 \\implies x=0,\\pm 2\\). At \\(x=\\pm 2\\), \\(y\'\' = 32 > 0 \\implies y_{\\min} = -16\\).<br/>(vi) \\(dy/dt = 10-10t = 0 \\implies t=1\\,\\text{s}\\), \\(y_{\\max} = 5\\,\\text{m}\\).</p>'
    },
    {
      qNo: 11,
      tag: 'Q.',
      syllabusTag: 'Turning Point & Avg Speed',
      questionHtml: '<p>(i) For \\(x = t^2 - 6t + 10\\), find velocity at \\(t = 0, 3, 6\\,\\text{s}\\) and average velocity between \\(t=0\\) and \\(t=3\\,\\text{s}\\).<br/>(ii) For \\(x = t^2 - 2t + 10\\), find average velocity and average speed from \\(t=0\\) to \\(t=3\\,\\text{s}\\).<br/>(iii) For \\(x = 2t^2 - 4t + 5\\), find average speed from \\(t=0\\) to \\(t=2\\,\\text{s}\\).</p>',
      answer: '(i) \\(v = -6, 0, +6\\); \\(\\langle v\\rangle = -3\\hat{i}\\); (ii) \\(\\langle v\\rangle = 1\\), \\(\\langle\\text{speed}\\rangle = 5/3\\); (iii) \\(\\langle\\text{speed}\\rangle = 1\\)',
      solutionHtml: '<p>(i) \\(v = 2t-6\\); \\(x(0)=10, x(3)=1 \\implies \\langle v\\rangle = \\frac{1-10}{3} = -3\\hat{i}\\).<br/>(ii) \\(x(0)=10, x(3)=13 \\implies \\langle v\\rangle = 1\\). Turning point: \\(v=2t-2=0 \\implies t=1\\), where \\(x(1)=9\\). Path: \\(10\\to 9\\to 13\\), distance \\(= 1+4=5 \\implies \\langle\\text{speed}\\rangle = 5/3\\).<br/>(iii) \\(x(0)=5, x(2)=5\\). Turning point at \\(t=1\\), \\(x(1)=3\\). Distance \\(= 2+2=4 \\implies \\langle\\text{speed}\\rangle = 4/4 = 1\\).</p>',
      diagram: {
        caption: 'Turning point number-line path diagrams (Book p. 47)',
        page: 49,
        kind: 'solution',
        box: [220, 505, 360, 965]
      }
    },
    {
      qNo: 12,
      tag: 'Q.',
      syllabusTag: 'Acceleration & Graphs',
      questionHtml: '<p>(i) Given \\(v = t^2 + 4t + 10\\), find acceleration at \\(t=3\\,\\text{s}\\) and avg acc from \\(t=0\\) to \\(t=3\\,\\text{s}\\).<br/>(ii) Given \\(x = t^3 + 2t^2 + 5t\\), find velocity and acceleration at \\(t=2\\,\\text{s}\\).<br/>(iii) From the \\(v\\text{–}t\\) curves on Book pp. 48–49 (points A, B and A–G, plus \\(x\\text{–}t\\) wave O–A–B–C–D), identify where the particle speeds up or slows down and signs of \\(v, a\\).</p>',
      answer: '(i) \\(10\\), avg acc \\(7\\); (ii) \\(v=25, a=16\\); (iii) Speed up iff \\(v\\) and \\(a\\) share the same sign',
      solutionHtml: '<p>(i) \\(a = 2t+4 = 10\\) at \\(t=3\\); \\(v(0)=10, v(3)=31 \\implies a_{\\text{avg}} = \\frac{31-10}{3} = 7\\).<br/>(ii) \\(v = 3t^2+4t+5 = 25\\) and \\(a = 6t+4 = 16\\) at \\(t=2\\).<br/>(iii) In \\(x\\text{–}t\\): \\(O\\to A\\) (\\(v>0, a<0\\), slows), \\(A\\to B\\) (\\(v<0, a<0\\), speeds up), \\(B\\to C\\) (\\(v<0, a>0\\), slows), \\(C\\to D\\) (\\(v>0, a>0\\), speeds up).</p>',
      diagram: {
        caption: 'x–t and v–t speeding-up vs slowing-down table & graphs (Book p. 49)',
        page: 51,
        kind: 'graph',
        box: [10, 505, 575, 965]
      }
    },
    {
      qNo: 13,
      tag: 'Q.',
      syllabusTag: 'Integration Applications',
      questionHtml: '<p>Solve the integration & area-under-curve drills (Book pp. 50–52):<br/>(i) 10 indefinite integrals + 4 definite integrals (\\(\\int_0^3 x^2 dx\\), \\(\\int_2^3 4x^3 dx\\), \\(\\int_0^{\\pi/2} \\cos x\\,dx\\), \\(\\int_2^3 e^x dx\\), \\(\\int_0^1 (3x^2+2x)dx\\)).<br/>(ii) Gas expands from \\(V\\) to \\(3V\\) along \\(P = 6/V\\); find work \\(W = \\int P\\,dV\\).<br/>(iii) Triangular current pulses peaking at \\(5\\,\\text{A}\\) over \\(0\\text{–}4\\,\\text{s}\\): find \\(I_{\\text{avg}}\\).<br/>(iv) \\(I = 5\\sin\\omega t\\): find \\(I_{\\text{avg}}\\) over full period \\(0\\) to \\(T\\).<br/>(v) Velocity \\(v = 3t^2+2t\\) with \\(x(0)=10\\): find \\(x(t)\\).<br/>(vi) \\(v = 2t\\): find displacement from \\(t=0\\) to \\(t=5\\,\\text{s}\\).<br/>(vii) Trapezoidal \\(v\\text{–}t\\) graph (O(0,0)–A(4,8)–B(10,8)–C(18,0)): find acceleration of each segment and total displacement.</p>',
      answer: '(i) \\(9, 65, 1, e^3-e^2, 2\\); (ii) \\(6\\ln 3\\); (iii) \\(2.5\\,\\text{A}\\); (iv) \\(0\\); (v) \\(t^3+t^2+10\\); (vi) \\(25\\); (vii) \\(2, 0, -1\\,\\text{m/s}^2\\), disp \\(96\\,\\text{m}\\)',
      solutionHtml: '<p>(ii) \\(W = \\int_V^{3V} \\frac{6}{V}dV = 6\\ln 3\\). (iii) Total triangle area \\(= 5+5 = 10\\), divided by \\(4\\,\\text{s} = 2.5\\,\\text{A}\\). (iv) Symmetrical sine wave over full cycle gives \\(0\\). (v) \\(x = t^3+t^2+10\\). (vi) Triangle area \\(= \\frac{1}{2}\\times 5\\times 10 = 25\\). (vii) Slopes: \\(OA: 8/4 = 2\\), \\(AB: 0\\), \\(BC: -8/8 = -1\\); trapezium area \\(= \\frac{1}{2}(18+6)\\times 8 = 96\\,\\text{m}\\).</p>',
      diagram: {
        caption: 'Area under P–V, I–t and v–t trapezium graphs (Book pp. 51–52)',
        page: 54,
        kind: 'graph',
        box: [200, 585, 965, 975]
      }
    },
    {
      qNo: 14,
      tag: 'Q.',
      syllabusTag: 'Uniform Acceleration',
      questionHtml: '<p>(i) A particle starts from rest, accelerates at \\(2\\,\\text{m/s}^2\\) for \\(10\\,\\text{s}\\), goes at constant velocity for \\(30\\,\\text{s}\\), then decelerates at \\(4\\,\\text{m/s}^2\\) until it stops. Find total distance travelled.<br/>(ii) Particle starts with \\(u = 20\\,\\text{m/s}\\), \\(a = 10\\,\\text{m/s}^2\\): find (1) velocity at \\(t=4\\,\\text{s}\\), (2) displacement from \\(t=0\\) to \\(t=4\\,\\text{s}\\), (3) displacement in 4th second.<br/>(iii) A truck with uniform acceleration crosses \\(A\\) and \\(B\\) with speeds \\(60\\,\\text{m/s}\\) and \\(40\\,\\text{m/s}\\). Find speed at midpoint \\(C\\).<br/>(iv) Particle with \\(u = 10\\,\\text{m/s}\\), \\(a = 5\\,\\text{m/s}^2\\) moves for \\(15\\,\\text{s}\\). Find displacement in last \\(2\\,\\text{s}\\).</p>',
      answer: '(i) \\(750\\,\\text{m}\\); (ii) \\(60\\,\\text{m/s}, 160\\,\\text{m}, 55\\,\\text{m}\\); (iii) \\(10\\sqrt{26}\\,\\text{m/s}\\); (iv) \\(160\\,\\text{m}\\)',
      solutionHtml: '<p>(i) Peak velocity \\(= 2\\times 10 = 20\\,\\text{m/s}\\); stopping time \\(= 20/4 = 5\\,\\text{s}\\), total time \\(45\\,\\text{s}\\). Area \\(= \\frac{1}{2}(30+45)\\times 20 = 750\\,\\text{m}\\).<br/>(ii) \\(v(4)=60\\), \\(s(4)=160\\), \\(s_{4\\text{th}} = 20 + \\frac{10}{2}(2\\times 4 - 1) = 55\\,\\text{m}\\).<br/>(iii) \\(v_C = \\sqrt{\\frac{60^2+40^2}{2}} = \\sqrt{2600} = 10\\sqrt{26}\\,\\text{m/s}\\) (note diagram signs show \\(\\sqrt{3600-1000}\\) if decelerating/reversing, giving same \\(10\\sqrt{26}\\)).<br/>(iv) \\(v(13)=75, v(15)=85 \\implies \\text{Area} = \\frac{1}{2}(75+85)\\times 2 = 160\\,\\text{m}\\).</p>',
      diagram: {
        caption: 'Trapezium distance & last-2s v–t graphs (Book p. 53)',
        page: 55,
        kind: 'graph',
        box: [200, 505, 535, 955]
      }
    },
    {
      qNo: 15,
      tag: 'Q.',
      syllabusTag: 'Uniform Deceleration',
      questionHtml: '<p>(i) A bullet moving at \\(200\\,\\text{cm/s}\\) (\\(2\\,\\text{m/s}\\)) penetrates a wooden block and stops after \\(4\\,\\text{cm}\\). What velocity is needed to penetrate \\(9\\,\\text{cm}\\) in the same block?<br/>(ii) A bullet at \\(350\\,\\text{m/s}\\) penetrates a concrete wall by \\(5.0\\,\\text{cm}\\) before stopping. Find its deceleration.<br/>(iii) A particle covers \\(100\\,\\text{m}\\) in first \\(10\\,\\text{s}\\) and \\(200\\,\\text{m}\\) in next \\(10\\,\\text{s}\\) with constant acceleration. Find distance travelled in the next \\(10\\,\\text{s}\\).<br/>(iv) A particle with \\(u = 10\\,\\text{m/s}\\) East has \\(a = 5\\,\\text{m/s}^2\\) West. Find displacement and distance in first \\(4\\,\\text{s}\\).</p>',
      answer: '(i) \\(3\\,\\text{m/s}\\); (ii) \\(-1.225\\times 10^6\\,\\text{m/s}^2\\); (iii) \\(300\\,\\text{m}\\); (iv) Displacement \\(= 0\\), Distance \\(= 20\\,\\text{m}\\)',
      solutionHtml: '<p>(i) \\(a = -\\frac{2^2}{2(0.04)} = -50\\,\\text{m/s}^2 \\implies u = \\sqrt{2(50)(0.09)} = 3\\,\\text{m/s}\\).<br/>(ii) \\(a = -\\frac{350^2}{2(0.05)} = -1225000\\,\\text{m/s}^2\\).<br/>(iii) \\(100 = 10u + 50a\\) and \\(300 = 20u + 200a \\implies a=1, u=5\\). In \\(30\\,\\text{s}\\): \\(s = 150+450 = 600\\), so \\(x_3 = 600 - 300 = 300\\,\\text{m}\\).<br/>(iv) Stops at \\(t=2\\,\\text{s}\\) after \\(10\\,\\text{m}\\), returns \\(10\\,\\text{m}\\) in next \\(2\\,\\text{s}\\): displacement \\(= 0\\), distance \\(= 20\\,\\text{m}\\).</p>'
    },
    {
      qNo: 16,
      tag: 'Q.',
      syllabusTag: 'v–t Graph Analysis',
      questionHtml: '<p>A particle moves along \\(x\\)-axis starting at \\(x=0\\) with \\(v(t)\\) as shown (Book p. 54): flat at \\(+6\\) for \\(0\\text{–}1\\,\\text{s}\\), drops linearly through \\((2,0)\\) to \\((3,-6)\\), then stays/rises back to \\((4,0)\\) (wait: segment from \\((3,-6)\\) to \\((4,0)\\) gives triangle). Find: (i) \\(x\\) at \\(t=1\\,\\text{s}\\), (ii) acceleration at \\(t=2\\,\\text{s}\\), (iii) \\(x\\) at \\(t=4\\,\\text{s}\\), (iv) average speed between \\(t=0\\) and \\(t=3\\,\\text{s}\\).</p>',
      answer: '(i) \\(6\\,\\text{m}\\); (ii) \\(-6\\,\\text{m/s}^2\\); (iii) \\(0\\,\\text{m}\\); (iv) \\(4\\,\\text{m/s}\\)',
      solutionHtml: '<p>(i) Area \\(0\\to 1 = 6\\times 1 = 6\\,\\text{m}\\). (ii) Slope at \\(t=2 = -6/1 = -6\\,\\text{m/s}^2\\). (iii) Net area \\(0\\to 4 = 6 + 3 - 3 - 6 = 0\\,\\text{m}\\). (iv) Distance \\(0\\to 3 = |9| + |-3| = 12\\,\\text{m} \\implies \\langle\\text{speed}\\rangle = 12/3 = 4\\,\\text{m/s}\\).</p>',
      diagram: {
        caption: 'Piecewise v–t graph (Book p. 54)',
        page: 56,
        kind: 'graph',
        box: [730, 125, 965, 360]
      }
    },
    {
      qNo: 17,
      tag: 'Q.',
      syllabusTag: 'Variable Acceleration (Utptang)',
      questionHtml: '<p>Solve all Variable Acceleration problems (Book pp. 54–57):<br/>1. \\(a = 6 - 2t\\), initially at \\(x=0, v=2\\,\\text{m/s}\\): find \\(v(t)\\) and \\(x(t)\\).<br/>2. Car engine off: \\(a = -\\alpha v\\) (\\(v_0=20\\,\\text{m/s}, \\alpha=0.5\\,\\text{s}^{-1}\\)): find stopping distance.<br/>3. Projected upward from Earth surface with \\(a = -GM/x^2\\) to reach height \\(R\\): find initial speed \\(u\\).<br/>4. \\(V = V_0 - Kx\\): plot acceleration vs time from \\(x=0\\) to \\(V_0/K\\).<br/>5. Block of mass \\(m\\) fired on oil with viscous force \\(-v^{3/2}\\), initial speed \\(v_0\\): find max distance.<br/>6. \\(a = 4 - 2x\\), at rest at \\(x=0\\): where does it come to rest again?<br/>7. Practice: (a) \\(v=4t^3+3t^2+2t,\\; x(0)=10 \\implies x(1)\\); (b) \\(v=t^2+t,\\; x(0)=5 \\implies x(6)\\); (c) \\(a=6t\\), starts from rest at origin \\(\\implies v,x\\) at \\(t=2\\); (d) \\(v=x^2+3x \\implies a(2)\\); (e) \\(v^2\\text{–}x\\) slope \\(16/4 \\implies a\\); (f) \\(v\\text{–}x\\) slope \\(16/4 \\implies a(x=4)\\); (g) \\(x=\\sqrt{v+1} \\implies a(5)\\); (h) \\(a=\\sqrt{x}\\), find \\(x\\) where \\(v=3v_0\\); (i) \\(x=a\\sin\\omega t,\\; y=a(1-\\cos\\omega t) \\implies \\vec{v}, |\\vec{v}|\\).</p>',
      answer: '1. \\(v=2+6t-t^2,\\; x=2t+3t^2-t^3/3\\); 2. \\(40\\,\\text{m}\\); 3. \\(\\sqrt{gR} \\approx 8\\,\\text{km/s}\\); 4. \\(a=-KV_0 e^{-Kt}\\); 5. \\(2m\\sqrt{v_0}\\); 6. \\(4\\,\\text{m}\\); 7. (a) \\(13\\), (b) \\(95\\), (c) \\(v=12, x=8\\), (d) \\(70\\), (e) \\(2\\), (f) \\(64\\), (g) \\(240\\), (h) \\((6v_0^2)^{2/3}\\), (i) \\(a\\omega\\)',
      solutionHtml: '<p>Key variable-acceleration identities: use \\(a = dv/dt\\) when \\(a(t)\\), \\(a = v\\,dv/dx\\) when \\(a(x)\\) or \\(a(v)\\). In (3): \\(\\int_u^0 v\\,dv = -GM\\int_R^{2R} x^{-2}dx \\implies u = \\sqrt{GM/R} = \\sqrt{gR}\\). In (4): \\(x = \\frac{V_0}{K}(1-e^{-Kt}) \\implies a = -KV_0 e^{-Kt}\\). In (5): \\(\\int_{v_0}^0 v^{-1/2}dv = -\\frac{1}{m}\\int_0^d dx \\implies d = 2mv_0^{1/2}\\). In (6): \\(v^2/2 = 4x - x^2 = 0 \\implies x=4\\,\\text{m}\\). In (7i): \\(|\\vec{v}| = a\\omega\\sqrt{\\cos^2\\omega t + \\sin^2\\omega t} = a\\omega\\).</p>',
      diagram: {
        caption: 'V = V0 - Kx and a vs t exponential plot & v² vs x graphs (Book pp. 55–56)',
        page: 57,
        kind: 'graph',
        box: [240, 515, 765, 955]
      }
    },
    {
      qNo: 18,
      tag: 'Q.',
      syllabusTag: 'Motion Under Gravity',
      questionHtml: '<p>Solve all 1D Gravity problems (Book pp. 57–59):<br/>(i) Projected upward at \\(60\\,\\text{m/s}\\): find velocity & position at \\(t=10\\,\\text{s}\\), time to rest, \\(h_{\\max}\\), time of flight.<br/>(ii) Thrown downward at \\(60\\,\\text{m/s}\\) from \\(320\\,\\text{m}\\) tower: find time and striking velocity.<br/>(iii) Thrown upward at \\(40\\,\\text{m/s}\\) from \\(240\\,\\text{m}\\) tower (and same for drop from balloon rising at \\(40\\,\\text{m/s}\\) at \\(240\\,\\text{m}\\)): find striking time and speed.<br/>(iv) Distance covered in last \\(t\\) seconds of ascent when thrown upward at \\(u\\).<br/>(v) Ball dropped from \\(400\\,\\text{m}\\) tower top while another thrown upward at \\(50\\,\\text{m/s}\\) from foot: where and when do they meet?<br/>(vi) Water drops fall at regular intervals from a tap \\(5\\,\\text{m}\\) above ground; 3rd drop leaves as 1st hits ground: height of 2nd drop?<br/>(vii) Balloon at \\(81\\,\\text{m}\\) rising at \\(12\\,\\text{m/s}\\) drops a \\(2\\,\\text{kg}\\) body: time to reach ground.<br/>(viii) Dropped ball crosses last \\(6\\,\\text{m}\\) in \\(0.2\\,\\text{s}\\): find total height \\(h\\).</p>',
      answer: '(i) \\(-40\\,\\text{m/s}, +100\\,\\text{m}, 6\\,\\text{s}, 180\\,\\text{m}, 12\\,\\text{s}\\); (ii) \\(4\\,\\text{s}, 100\\,\\text{m/s}\\); (iii) \\(12\\,\\text{s}, 80\\,\\text{m/s}\\); (iv) \\(\\frac{1}{2}gt^2\\); (v) \\(t=8\\,\\text{s}, h_2=80\\,\\text{m}\\) from foot; (vi) \\(3.75\\,\\text{m}\\); (vii) \\(5.4\\,\\text{s}\\); (viii) \\(h = 48.05\\,\\text{m}\\)',
      solutionHtml: '<p>(v) \\(h_1 + h_2 = ut = 400 \\implies t = 400/50 = 8\\,\\text{s}\\), \\(h_2 = 50(8) - 5(64) = 80\\,\\text{m}\\).<br/>(vi) \\(\\frac{1}{2}g(2t)^2 = 5 \\implies x = \\frac{1}{2}gt^2 = 5/4 = 1.25\\,\\text{m}\\) below tap, i.e., \\(5 - 1.25 = 3.75\\,\\text{m}\\) above ground.<br/>(vii) \\(-81 = 12t - 5t^2 \\implies t = \\frac{12 + \\sqrt{1764}}{10} = 5.4\\,\\text{s}\\).<br/>(viii) \\(\\sqrt{2h/g} - \\sqrt{2(h-6)/g} = 0.2 \\implies h = 48.05\\,\\text{m}\\).</p>',
      diagram: {
        caption: 'Tower, Balloon, Two-Balls & Water-Tap Gravity Diagrams (Book pp. 58–59)',
        page: 61,
        kind: 'question',
        box: [10, 15, 920, 965]
      }
    },
    {
      qNo: 19,
      tag: 'Q.',
      syllabusTag: 'Projectile Motion (Ground & Tower)',
      questionHtml: '<p>(i) A projectile’s maximum height is half its range: find angle of projection \\(\\theta\\).<br/>(ii) Ratio of \\(H_{\\max}, R, T\\) for same speed at \\(30^\\circ\\) and \\(60^\\circ\\).<br/>(iii) <strong>11-Part Master Projectile:</strong> Projected at \\(100\\,\\text{m/s}\\) at \\(53^\\circ\\): find (1) \\(\\vec{u}\\), (2) \\(\\vec{a}\\), (3) \\(T\\), (4) \\(R\\), (5) \\(\\vec{v}\\) at \\(t=2,8,10,16\\,\\text{s}\\), (6) \\(\\Delta\\vec{P}\\) for \\(m=1\\,\\text{kg}\\), (7) \\(h_{\\max}\\), (8) \\(\\vec{v}(t)\\), (9) time when \\(\\vec{v}\\perp\\vec{a}\\), (10) time when \\(\\vec{v}\\perp\\vec{u}\\), (11) \\((x,y)\\) at \\(t=8\\,\\text{s}\\).<br/>(iv) Horizontal throw \\(40\\,\\text{m/s}\\) from \\(500\\,\\text{m}\\) tower: find Range.<br/>(v) Dropped from plane flying horizontally at \\(50\\,\\text{m/s}\\) at height \\(125\\,\\text{m}\\): find Range.<br/>(vi) Thrown downward at \\(100\\,\\text{m/s}\\) at \\(37^\\circ\\) below horizontal from \\(320\\,\\text{m}\\) tower: find striking time & range.<br/>(vii) Thrown upward at \\(100\\,\\text{m/s}\\) at \\(37^\\circ\\) above horizontal from \\(320\\,\\text{m}\\) tower: find time, range, speed, and angle with horizontal at ground.</p>',
      answer: '(i) \\(\\tan^{-1}(2)\\); (ii) \\(1/3, 1, 1/\\sqrt{3}\\); (iii) \\(60\\hat{i}+80\\hat{j}\\), \\(-10\\hat{j}\\), \\(16\\,\\text{s}\\), \\(960\\,\\text{m}\\), \\(-160\\hat{j}\\), \\(320\\,\\text{m}\\), \\(t=8\\,\\text{s}\\), \\(t=12.5\\,\\text{s}\\), \\((480,320)\\); (iv) \\(400\\,\\text{m}\\); (v) \\(250\\,\\text{m}\\); (vi) \\(4\\,\\text{s}, 320\\,\\text{m}\\); (vii) \\(16\\,\\text{s}, 1280\\,\\text{m}, \\sqrt{80^2+100^2}, \\tan^{-1}(5/4)\\)',
      solutionHtml: '<p>(i) \\(\\frac{u^2\\sin^2\\theta}{2g} = \\frac{1}{2}\\frac{u^2(2\\sin\\theta\\cos\\theta)}{g} \\implies \\tan\\theta = 2\\).<br/>(iii) \\(\\vec{v}_i\\cdot\\vec{v}_f = 0 \\implies 60^2 + 80(80-10t) = 0 \\implies t = 10000/800 = 12.5\\,\\text{s}\\).<br/>(vi) \\(320 = 60t + 5t^2 \\implies t=4\\,\\text{s}, R = 80\\times 4 = 320\\,\\text{m}\\).<br/>(vii) \\(-320 = 60t - 5t^2 \\implies t=16\\,\\text{s}, R=80\\times 16 = 1280\\,\\text{m}, \\vec{v} = 80\\hat{i}-100\\hat{j}\\).</p>',
      diagram: {
        caption: 'Tower horizontal, downward & upward oblique projectiles (Book p. 62)',
        page: 64,
        kind: 'question',
        box: [200, 100, 965, 965]
      }
    },
    {
      qNo: 20,
      tag: 'Q.',
      syllabusTag: 'Equation of Trajectory',
      questionHtml: '<p>(i) Derive trajectory for \\(100\\,\\text{m/s}\\) at \\(53^\\circ\\).<br/>(ii) Given \\(y = x\\sqrt{3} - \\frac{x^2}{20}\\), find \\(u, \\theta\\), and range \\(R\\).<br/>(iii) Given \\(y = 4x - \\frac{x^2}{4}\\), find Range.<br/>(iv) Particle thrown at \\(50\\,\\text{m/s}\\) at \\(53^\\circ\\) strikes a \\(45^\\circ\\) inclined plane perpendicularly: find collision time and coordinates.<br/>(v) Particle thrown perpendicularly to a \\(30^\\circ\\) incline strikes a \\(60^\\circ\\) incline perpendicularly at \\(100\\,\\text{m/s}\\): find initial throw speed.</p>',
      answer: '(i) \\(y = \\frac{4x}{3} - \\frac{x^2}{720}\\); (ii) \\(\\theta=60^\\circ, u=20\\,\\text{m/s}, R=20\\sqrt{3}\\); (iii) \\(R=16\\); (iv) \\(T=7\\,\\text{s}, (210, 35)\\); (v) \\(v = \\frac{100}{\\sqrt{3}}\\text{m/s}\\) (horizontal check: \\(100\\sin 30^\\circ = v\\sin 60^\\circ\\))',
      solutionHtml: '<p>(iv) Horizontal velocity constant: \\(v\\sin 45^\\circ = 50\\cos 53^\\circ = 30 \\implies v = 30\\sqrt{2}\\). Vertical component at hit: \\(v_y = -30\\sqrt{2}\\cos 45^\\circ = -30 = 40 - 10T \\implies T = 7\\,\\text{s}\\). Coordinates: \\(x = 30\\times 7 = 210\\,\\text{m}\\) (note book print typo "2010"), \\(y = 40(7) - 5(49) = 35\\,\\text{m}\\).<br/>(v) Since \\(a_x=0\\), horizontal velocity conserved: \\(u\\sin 30^\\circ = 100\\sin 60^\\circ\\) or as labelled in book \\(100\\sin 30^\\circ = v\\sin 60^\\circ \\implies v = \\frac{100}{\\sqrt{3}}\\).</p>',
      diagram: {
        caption: 'Trajectory & Perpendicular Incline Strike Diagrams (Book p. 63)',
        page: 65,
        kind: 'question',
        box: [50, 505, 860, 965]
      }
    },
    {
      qNo: 21,
      tag: 'Q.',
      syllabusTag: '3D Motion & Relative Velocity',
      questionHtml: '<p>(i) Given \\(x=4t^2, y=2t^3, z=4t^4\\), find \\(\\vec{v}\\) and \\(\\vec{a}\\).<br/>(ii) Given \\(\\vec{r} = 3t^2\\hat{i} + 2t^3\\hat{j} + 10t\\hat{k}\\), find angle between \\(\\vec{v}\\) and \\(\\vec{a}\\) at \\(t=1\\,\\text{s}\\).<br/>(iii) Man moves East at \\(10\\,\\text{m/s}\\), rain falls vertically at \\(10\\sqrt{3}\\,\\text{m/s}\\): umbrella direction?<br/>(iv) Man moves East at \\(10\\,\\text{m/s}\\), bird flies South at \\(10\\sqrt{3}\\,\\text{m/s}\\): velocity of bird observed by man.<br/>(v) Rain falls at \\(10\\,\\text{m/s}\\) at \\(53^\\circ\\) with vertical, man walks East at \\(2\\,\\text{m/s}\\): (1) umbrella angle, (2) speed so rain looks vertical.<br/>(vi) Stationary man sees rain at \\(30^\\circ\\) with vertical; walking at \\(5\\,\\text{m/s}\\) makes it vertical: find speed of rain.<br/>(vii) Man runs East at \\(10\\,\\text{m/s}\\), wind blows South at \\(10\\sqrt{3}\\,\\text{m/s}\\): in which direction does his flag flutter?</p>',
      answer: '(i) \\(\\vec{v}=8t\\hat{i}+6t^2\\hat{j}+16t^3\\hat{k}\\); (ii) \\(\\cos\\theta = \\frac{108}{\\sqrt{180}\\sqrt{172}}\\); (iii) \\(30^\\circ\\) forward from vertical; (iv) \\(20\\,\\text{m/s}\\) at \\(60^\\circ\\) South of West; (v) \\(45^\\circ\\), \\(8\\,\\text{m/s}\\); (vi) \\(10\\,\\text{m/s}\\); (vii) \\(60^\\circ\\) South of West (\\(30^\\circ\\) West of South)',
      solutionHtml: '<p>(iii) \\(\\vec{v}_{r/m} = -10\\hat{i} - 10\\sqrt{3}\\hat{j}\\), hold umbrella \\(30^\\circ\\) East of vertical.<br/>(v) \\(\\vec{v}_r = 8\\hat{i}-6\\hat{j},\\; \\vec{v}_m=2\\hat{i} \\implies \\vec{v}_{r/m} = 6\\hat{i}-6\\hat{j}\\) (\\(45^\\circ\\)). To appear vertical, match horizontal speed \\(v = 8\\,\\text{m/s}\\).<br/>(vi) \\(v\\sin 30^\\circ = 5 \\implies v = 10\\,\\text{m/s}\\).<br/>(vii) Flag flutters along \\(\\vec{v}_{w/m} = -10\\hat{i} - 10\\sqrt{3}\\hat{j}\\): \\(60^\\circ\\) South of West.</p>',
      diagram: {
        caption: 'Rain–man umbrella & flag flutter diagrams (Book p. 65)',
        page: 67,
        kind: 'question',
        box: [10, 15, 965, 965]
      }
    },
    {
      qNo: 22,
      tag: 'Q.',
      syllabusTag: 'Lift Frame & Catching',
      questionHtml: '<p>(i) Balloon rises at \\(20\\,\\text{m/s}\\); at \\(320\\,\\text{m}\\) height a particle is projected at \\(40\\sqrt{2}\\,\\text{m/s}\\) at \\(45^\\circ\\) w.r.t. balloon: find \\(\\vec{v}_p\\) and time of flight.<br/>(ii) Coin dropped from ceiling of lift of height: (a) \\(32\\,\\text{m}\\) with \\(v=+15, a=+6\\); (b) \\(63\\,\\text{m}\\) with \\(v=19.7, a=4\\); (c) \\(100\\,\\text{m}\\) thrown down at \\(10\\,\\text{m/s}\\) w.r.t. lift with \\(a=2\\) downward; (d) \\(120\\,\\text{m}\\) dropped with \\(a=5, v=10\\) upward (also find lift & coin displacements in ground frame).<br/>(iii) Car A (\\(u=0, a=4\\)) is \\(10\\,\\text{m}\\) behind Car B (constant \\(v=1\\)): time to overtake.<br/>(iv) Boy (\\(u=10, a=20\\)) is \\(75\\,\\text{m}\\) behind Girl (\\(u=20, a=10\\)): when does boy catch girl?<br/>(v) Ball A dropped from \\(500\\,\\text{m}\\) with \\(20\\,\\text{m/s}\\) downward while B thrown upward at \\(80\\,\\text{m/s}\\) simultaneously: when do they meet?</p>',
      answer: '(i) \\(40\\hat{i}+60\\hat{j}\\), \\(t=16\\,\\text{s}\\); (ii)(a) \\(2\\,\\text{s}\\), (b) \\(3\\,\\text{s}\\), (c) \\(4\\,\\text{s}\\), (d) \\(4\\,\\text{s}\\), lift \\(80\\,\\text{m}\\), coin \\(-40\\,\\text{m}\\); (iii) \\(2.5\\,\\text{s}\\); (iv) \\(5\\,\\text{s}\\); (v) \\(5\\,\\text{s}\\)',
      solutionHtml: '<p>(ii)(a) \\(a_{c/l} = -10-6 = -16\\), \\(-32 = -\\frac{1}{2}(16)t^2 \\implies t=2\\,\\text{s}\\). (b) \\(-63 = -7t^2 \\implies t=3\\,\\text{s}\\). (c) \\(-100 = -10t - 4t^2 \\implies 2t^2+5t-50=0 \\implies t=4\\,\\text{s}\\). (d) \\(-120 = -\\frac{1}{2}(15)t^2 \\implies t=4\\,\\text{s}\\); lift moves \\(10(4)+\\frac{1}{2}(5)(16)=80\\,\\text{m}\\); coin moves \\(10(4)-5(16)=-40\\,\\text{m}\\).<br/>(iii) \\(10 = -t + 2t^2 \\implies t = 2.5\\,\\text{s}\\).<br/>(iv) \\(75 = -10t + 5t^2 \\implies t = 5\\,\\text{s}\\).<br/>(v) \\(v_{\\text{rel}} = 100, a_{\\text{rel}}=0 \\implies t = 500/100 = 5\\,\\text{s}\\).</p>',
      diagram: {
        caption: 'Lift-coin, overtaking cars & boy-girl catching setups (Book pp. 66–67)',
        page: 69,
        kind: 'question',
        box: [10, 505, 760, 965]
      }
    },
    {
      qNo: 23,
      tag: 'Q.',
      syllabusTag: 'River–Boat & Min Distance',
      questionHtml: '<p>(i) River flows at \\(6\\,\\text{m/s}\\), man swims at \\(10\\,\\text{m/s}\\) across \\(48\\,\\text{m}\\) downstream & back: find total time, avg speed, avg velocity.<br/>(ii) River \\(u=5\\,\\text{m/s}\\), \\(v_{m/r}=10\\,\\text{m/s}\\), width \\(100\\,\\text{m}\\): find direction & time for (1) minimum distance, (2) minimum time & drift.<br/>(iii) \\(u=10\\sqrt{3}, v_{m/r}=20\\): angle \\(\\theta\\) for min distance.<br/>(iv) Man swims at \\(10\\,\\text{m/s}\\) at \\(37^\\circ\\) to river speed \\(10\\,\\text{m/s}\\), width \\(30\\,\\text{m}\\): find crossing time and drift.<br/>(v) Particle A moves at \\(20\\,\\text{m/s}\\) East (\\(500\\,\\text{m}\\) from origin), Particle B moves North at \\(20\\,\\text{m/s}\\) (\\(400\\,\\text{m}\\) South): find minimum separation.<br/>(vi) Projectile A from \\(90\\,\\text{m}\\) tower at \\(10\\sqrt{2}\\) at \\(45^\\circ\\) and B from ground \\(110\\,\\text{m}\\) away at \\(70\\sqrt{2}\\) at \\(45^\\circ\\): find closest approach geometry.</p>',
      answer: '(i) \\(15\\,\\text{s}\\), \\(6.4\\,\\text{m/s}\\), \\(0\\); (ii) \\(30^\\circ, \\frac{10}{\\cos 30^\\circ}\\,\\text{s}\\); \\(t_{\\min}=10\\,\\text{s}, \\text{drift}=50\\,\\text{m}\\); (iii) \\(60^\\circ\\); (iv) \\(5\\,\\text{s}\\), \\(90\\,\\text{m}\\); (v) \\(100\\sin 45^\\circ = 50\\sqrt{2}\\,\\text{m}\\); (vi) \\(\\theta=37^\\circ, d_{\\min}\\) perpendicular to \\(\\vec{v}_{A/B}\\)',
      solutionHtml: '<p>(i) \\(t = 48/16 + 48/4 = 15\\,\\text{s}\\).<br/>(ii) \\(\\sin\\theta = 5/10 = 1/2 \\implies \\theta=30^\\circ\\), \\(t = 100/(10\\cos 30^\\circ)\\). Min time \\(= 100/10 = 10\\,\\text{s}\\), drift \\(= 5\\times 10 = 50\\,\\text{m}\\).<br/>(iv) \\(v_\\perp = 10\\sin 37^\\circ = 6\\,\\text{m/s} \\implies t = 30/6 = 5\\,\\text{s}\\), \\(v_\\parallel = 10+8 = 18 \\implies \\text{drift} = 18\\times 5 = 90\\,\\text{m}\\).<br/>(v) \\(\\vec{v}_{B/A} = -20\\hat{i}+20\\hat{j}\\) (at \\(45^\\circ\\)). Perpendicular from B’s shifted line gives \\(d_{\\min} = 100\\sin 45^\\circ\\).</p>',
      diagram: {
        caption: 'River crossing & Minimum distance between moving particles (Book p. 68)',
        page: 70,
        kind: 'question',
        box: [495, 505, 985, 975]
      }
    },
    {
      qNo: 24,
      tag: 'SSSQ',
      syllabusTag: 'Inclined Plane & Grazing Triangle',
      questionHtml: '<p>(i) A particle is projected with velocity \\(80\\sqrt{2}\\) at \\(45^\\circ\\) with an inclined plane of angle \\(37^\\circ\\) (a) up the incline, (b) down the incline. Find time of flight and range along the plane in both cases.<br/>(ii) Particle projected perpendicularly from incline of angle \\(\\theta\\) with speed \\(V\\) has time of flight \\(T\\): find distance \\(PQ\\) along the incline.<br/>(iii) <strong>Projectile Grazing Over a Triangle:</strong> Particle grazed top vertex \\(A(x,y)\\) of a triangle on horizontal base with base angles \\(\\alpha, \\beta\\) and projection angle \\(\\theta\\). Show that \\(\\tan\\theta = \\tan\\alpha + \\tan\\beta\\).</p>',
      answer: '(i)(a) \\(T=20\\,\\text{s}, R=400\\,\\text{m}\\); (b) \\(T=20\\,\\text{s}, R=2800\\,\\text{m}\\); (ii) \\(PQ = TV\\tan\\theta\\); (iii) Proof via trajectory equation',
      solutionHtml: '<p>(i) \\(u_\\perp = u_\\parallel = 80\\), \\(g\\cos 37^\\circ = 8\\), \\(g\\sin 37^\\circ = 6 \\implies T = \\frac{2\\times 80}{8} = 20\\,\\text{s}\\). Upward: \\(R = 80(20) - \\frac{1}{2}(6)(20)^2 = 400\\,\\text{m}\\); Downward: \\(R = 80(20) + \\frac{1}{2}(6)(20)^2 = 2800\\,\\text{m}\\).<br/>(ii) \\(PQ = \\frac{1}{2}g\\sin\\theta\\, T^2 = \\frac{1}{2}g\\sin\\theta\\, T \\left(\\frac{2V}{g\\cos\\theta}\\right) = TV\\tan\\theta\\).<br/>(iii) \\(y = x_1\\tan\\theta\\left(1 - \\frac{x_1}{x_1+x_2}\\right) = \\frac{x_1 x_2}{x_1+x_2}\\tan\\theta \\implies \\tan\\theta = \\frac{y}{x_2} + \\frac{y}{x_1} = \\tan\\alpha + \\tan\\beta\\).</p>',
      diagram: {
        caption: 'Inclined plane projectiles & Grazing-over-triangle figure (Book pp. 71–72)',
        page: 74,
        kind: 'question',
        box: [20, 120, 355, 515]
      }
    }
  ],
  mnemonics: [
    {
      title: 'SKC: Relative Rest & Motion (Babu Bhaiya Rickshaw)',
      trick: '"जैसे कि यहाँ बाबू भईया आपके respect में motion में हैं, but ठेले के respect में rest पर हैं!"',
      mapping: 'Rest and motion are frame-dependent; always specify the observer.',
      pageRef: 38,
      memeDiagram: {
        caption: 'Book p. 38 — Babu Bhaiya Relative Motion Meme',
        page: 40,
        kind: 'meme',
        box: [280, 125, 495, 515]
      }
    },
    {
      title: 'SKC: Average Speed Turning Point Trap ("Tune Kiya Na!")',
      trick: '"Avg speed हमेशा avg velocity के बराबर नहीं होती! पहले initial और final position निकालो, फिर velocity = 0 करके turning point निकालो और रास्ता बनाकर देखो particle कितना चला है!"',
      mapping: 'Set v = dx/dt = 0 inside [t_i, t_f] to catch reversals before computing total distance.',
      pageRef: 47,
      memeDiagram: {
        caption: 'Book p. 47 — Avg Speed Turning Point Meme & SKC Box',
        page: 49,
        kind: 'meme',
        box: [225, 15, 725, 490]
      }
    },
    {
      title: 'SKC: Smile vs Sad Graph Trick for Acceleration Sign',
      trick: '"x–t graph से direct acc का sign पता करना हो: Smile (concave up ∪) ⇒ a > 0; Sad (concave down ∩) ⇒ a < 0!"',
      mapping: 'Second derivative d²x/dt² determines concavity of the x–t curve.',
      pageRef: 49,
      memeDiagram: {
        caption: 'Book p. 49 — Smile (a>0) vs Sad (a<0) Concavity Trick',
        page: 51,
        kind: 'meme',
        box: [840, 15, 985, 450]
      }
    },
    {
      title: 'SKC: Sign Convention & Motion Under Gravity ("Jor Se Ghutna Lagao")',
      trick: '"सबसे पहले जो given है वो लिख लो, जो पूछा है वो भी लिख लो! +/− जहाँ मन करे ऊपर या नीचे मान सकते हो — बस u, s, a को with sign लिखना! और हवा में particle चाहे ऊपर जाए या नीचे, acceleration हमेशा g नीचे होगा!"',
      mapping: 'Choose one positive axis for the whole problem and substitute u, s, and a with consistent signs.',
      pageRef: 58,
      memeDiagram: {
        caption: 'Book pp. 57–58 — Kinematics Solver & Gravity Direction Memes',
        page: 60,
        kind: 'meme',
        box: [185, 85, 445, 550]
      }
    },
    {
      title: 'SKC: Drop From Moving Lift / Balloon',
      trick: '"अगर हम किसी चलती हुई गाड़ी, लिफ्ट या उड़ते हुए गुब्बारे से किसी particle को drop करें, तो drop के just बाद particle की velocity वही होगी जो उस गाड़ी/लिफ्ट/गुब्बारे की थी (पर acceleration सिर्फ g नीचे)!"',
      mapping: 'Dropped object inherits initial velocity of carrier, NOT carrier’s acceleration.',
      pageRef: 58,
      memeDiagram: {
        caption: 'Book p. 58 — SKC Drop From Moving Carrier Box',
        page: 60,
        kind: 'meme',
        box: [460, 515, 650, 965]
      }
    },
    {
      title: 'SKC: Projectile Independent Axes & Horizontal Weapon',
      trick: '"x और y दो independent axis हैं — जब x के साथ हो तो y को भूल जाओ और जब y के साथ हो तो x को भूल जाओ! Kinematics का सबसे बड़ा हथियार: aₓ = 0 ⇒ horizontal में velocity हमेशा constant रहेगी!"',
      mapping: 'v_x = u cos θ stays invariant across every point on a projectile’s trajectory, even when bouncing/striking planes.',
      pageRef: 60,
      memeDiagram: {
        caption: 'Book pp. 59–60 — Independent Axes Meme & θ=45° Max Range',
        page: 62,
        kind: 'meme',
        box: [750, 120, 980, 555]
      }
    },
    {
      title: 'SKC: Relative Frame, Rain–Man 4 Steps & Catching Box',
      trick: '"v_A/B ≡ B की खोपड़ी पर बैठकर A को देख! Rain-man: (1) v_m, v_r लिखो (2) v_r/m = v_r - v_m निकालो (3) draw करो (4) छाता लगा दो! Catching/Lift में आगे वाले (या lift) पर बैठ जाओ और relative eqns लगा दो!"',
      mapping: 'Moving into the observer’s frame turns chasing/lift/rain problems into one-body kinematics.',
      pageRef: 65,
      memeDiagram: {
        caption: 'Book pp. 65–66 — SKC Rain–Man 4-Step & Catching Boxes',
        page: 67,
        kind: 'meme',
        box: [670, 5, 925, 455]
      }
    }
  ],
  importantPoints: [
    {
      title: 'Kaam Ka Dabba: Calculus–Graph Master Summary',
      category: 'Kaam Ka Dabba',
      detailHtml: `
        <ul>
          <li>\\(x \\xrightarrow{\\text{diff}} v \\xrightarrow{\\text{diff}} a\\) &nbsp;|&nbsp; \\(a \\xrightarrow{\\text{int}} \\Delta v \\xrightarrow{\\text{int}} \\Delta x\\).</li>
          <li>Slope of \\(x\\text{–}t\\) = \\(v\\); Slope of \\(v\\text{–}t\\) = \\(a\\); Slope of \\(a\\text{–}t\\) = jerk.</li>
          <li>Area of \\(v\\text{–}t\\) = Displacement (signed \\(A_1-A_2+A_3\\)) vs Distance (\\(A_1+A_2+A_3\\)); Area of \\(a\\text{–}t\\) = Change in velocity.</li>
          <li>\\(v, a\\) same sign \\(\\implies\\) Speed up; opposite sign \\(\\implies\\) Speed down.</li>
        </ul>
      `,
      diagram: {
        caption: 'Book p. 51 — #काम का डब्बा Calculus & Graphs Master Summary',
        page: 54,
        kind: 'dabba',
        box: [15, 115, 975, 580]
      }
    },
    {
      title: 'Kaam Ka Dabba: Ground-to-Ground Projectile Master Box',
      category: 'Kaam Ka Dabba',
      detailHtml: `
        <ul>
          <li>\\(T = \\frac{2u\\sin\\theta}{g} = \\frac{2u_y}{a_y}\\), \\(H_{\\max} = \\frac{u_y^2}{2a_y}\\), \\(R = \\frac{u^2\\sin 2\\theta}{g} = u_x T = \\frac{2u_x u_y}{a_y}\\).</li>
          <li>Same vertical speed \\(u_y \\implies\\) same \\(T\\) and \\(H_{\\max}\\).</li>
          <li>Fixed \\(u\\) at \\(\\theta\\) and \\(90^\\circ-\\theta \\implies\\) same \\(R\\); \\(\\theta=45^\\circ \\implies R_{\\max}\\).</li>
        </ul>
      `,
      diagram: {
        caption: 'Book p. 60 — #काम का डब्बा Projectile Motion Box',
        page: 62,
        kind: 'dabba',
        box: [15, 585, 345, 975]
      }
    },
    {
      title: 'Important Formulas: Chain Rule, Integration & Equations of Motion Condition',
      category: 'Formula',
      detailHtml: `
        <p><strong>Constant Acceleration Only:</strong> \\(v=u+at\\), \\(s=ut+\\frac{1}{2}at^2\\), \\(v^2=u^2+2as\\) apply <em>strictly</em> when \\(\\vec{a}=\\text{constant}\\). When \\(a\\) varies with \\(t, x\\) or \\(v\\), always integrate \\(dv/dt = a\\) or \\(v\\,dv/dx = a\\).</p>
      `,
      diagram: {
        caption: 'Book p. 53 — Constant-Acceleration Equations Warning Box',
        page: 55,
        kind: 'dabba',
        box: [265, 10, 445, 455]
      }
    }
  ]
};
