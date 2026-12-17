import { Chapter } from '../../types/book';

export const ch7CentreOfMass: Chapter = {
  id: 'ch7-com',
  number: 7,
  title: 'Centre of Mass',
  bookPageRange: '160 - 193',
  pdfPageStart: 75,
  notes: [
    {
      heading: '1. Centre of Mass — Discrete & Continuous Mass Systems',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>The <strong>Centre of Mass (COM)</strong> is an imaginary point where the entire mass of a system or body can be assumed to be concentrated for studying translational motion.</p>
        <h4>(A) System of Discrete Particles</h4>
        <p>For particles of masses \\(m_1, m_2, \\dots, m_n\\) at position vectors \\(\\vec{r}_1, \\vec{r}_2, \\dots, \\vec{r}_n\\):</p>
        $$\\vec{r}_{\\text{com}} = \\frac{m_1\\vec{r}_1 + m_2\\vec{r}_2 + \\dots + m_n\\vec{r}_n}{m_1 + m_2 + \\dots + m_n} = \\frac{\\sum m_i\\vec{r}_i}{\\sum m_i}$$
        $$x_{\\text{com}} = \\frac{\\sum m_i x_i}{M_{\\text{total}}}, \\quad y_{\\text{com}} = \\frac{\\sum m_i y_i}{M_{\\text{total}}}, \\quad z_{\\text{com}} = \\frac{\\sum m_i z_i}{M_{\\text{total}}}$$
        <ul>
          <li>COM of two particles always lies on the line joining them and divides the distance in the <strong>inverse ratio of masses</strong>: \\(m_1 r_1 = m_2 r_2\\) (closer to heavier mass).</li>
          <li><strong>Key Properties:</strong> COM is independent of coordinate system choice, may lie <em>inside or outside</em> the physical material (e.g., ring, hollow sphere), and for a uniform symmetric body coincides with its geometrical centre.</li>
        </ul>
        <h4>(B) Continuous Mass Distribution</h4>
        $$\\vec{r}_{\\text{com}} = \\frac{\\int \\vec{r}\\,dm}{\\int dm}, \\quad x_{\\text{com}} = \\frac{\\int x\\,dm}{\\int dm}, \\quad y_{\\text{com}} = \\frac{\\int y\\,dm}{\\int dm}$$
        <ul>
          <li><strong>1D Linear mass density:</strong> \\(\\lambda = \\dfrac{dm}{dx} \\implies dm = \\lambda\\,dx\\) (uniform: \\(\\lambda = M/L\\)).</li>
          <li><strong>2D Area mass density:</strong> \\(\\sigma = \\dfrac{dm}{dA} \\implies dm = \\sigma\\,dA\\) (uniform: \\(\\sigma = M/A\\)).</li>
          <li><strong>3D Volume mass density:</strong> \\(\\rho = \\dfrac{dm}{dV} \\implies dm = \\rho\\,dV\\) (uniform: \\(\\rho = M/V\\)).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Symmetric uniform bodies & continuous mass distributions (PDF p. 76–77)',
          page: 76,
          box: [650, 500, 985, 985],
          kind: 'theory'
        },
        {
          caption: 'Mass distribution densities λ, σ, ρ (PDF p. 77)',
          page: 77,
          box: [305, 505, 980, 985],
          kind: 'theory'
        }
      ]
    },
    {
      heading: '2. Standard Continuous Bodies & Cavity Method',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>Using integration over differential elements \\(dm\\), the COM coordinates of standard uniform bodies (measured from base/centre) are:</p>
        <h4>Derivations Overview</h4>
        <ul>
          <li><strong>Uniform Semi-Circular Ring (Radius \\(R\\)):</strong> Element \\(dm = \\lambda R\\,d\\theta\\) at \\(y = R\\sin\\theta\\):
            $$y_{\\text{com}} = \\frac{1}{\\pi R}\\int_0^{\\pi} R\\sin\\theta\\cdot R\\,d\\theta = \\frac{2R}{\\pi}$$</li>
          <li><strong>Uniform Circular Arc (Radius \\(R\\), subtended angle \\(\\phi\\)):</strong>
            $$y_{\\text{com}} = \\frac{R\\sin(\\phi/2)}{\\phi/2} \\quad (\\text{along angle bisector})$$</li>
          <li><strong>Uniform Semi-Circular Disc (Radius \\(R\\)):</strong> Ring strips of radius \\(r\\), width \\(dr\\), mass \\(dm = \\sigma(\\pi r\\,dr)\\) with strip COM at \\(y = 2r/\\pi\\):
            $$y_{\\text{com}} = \\frac{\\int_0^R (\\sigma\\pi r\\,dr)\\frac{2r}{\\pi}}{\\frac{1}{2}\\sigma\\pi R^2} = \\frac{4R}{3\\pi}$$</li>
          <li><strong>Hollow Hemisphere (Radius \\(R\\)):</strong> \\(y_{\\text{com}} = \\dfrac{R}{2}\\).</li>
          <li><strong>Solid Hemisphere (Radius \\(R\\)):</strong> \\(y_{\\text{com}} = \\dfrac{3R}{8}\\).</li>
          <li><strong>Solid Cone (Height \\(H\\)):</strong> Element disc at distance \\(y\\) from vertex has radius \\(r = \\frac{R}{H}y\\):
            $$y_{\\text{com from vertex}} = \\frac{3H}{4} \\implies y_{\\text{com from base}} = \\frac{H}{4}$$</li>
          <li><strong>Hollow Cone (Height \\(H\\)):</strong> \\(y_{\\text{com from base}} = \\dfrac{H}{3}\\).</li>
        </ul>
        <h4>Cavity / Removed Mass Method</h4>
        <p>Treat a removed cavity of mass \\(m_{\\text{cut}}\\) as a <strong>negative mass</strong> \\((-m_{\\text{cut}})\\) superposed onto the intact original body \\(M_{\\text{total}}\\):</p>
        $$\\vec{r}_{\\text{com}} = \\frac{M_{\\text{total}}\\vec{r}_{\\text{orig}} - m_{\\text{cut}}\\vec{r}_{\\text{cut}}}{M_{\\text{total}} - m_{\\text{cut}}}$$
      `,
      tables: [
        {
          headers: ['Uniform Body', 'COM Location (from base / centre)'],
          rows: [
            ['Semi-Circular Ring (radius \\(R\\))', '\\(\\dfrac{2R}{\\pi}\\) from centre'],
            ['Circular Arc (angle \\(\\phi\\), radius \\(R\\))', '\\(\\dfrac{R\\sin(\\phi/2)}{\\phi/2}\\) from centre'],
            ['Semi-Circular Disc (radius \\(R\\))', '\\(\\dfrac{4R}{3\\pi}\\) from centre'],
            ['Sector of Disc (angle \\(\\phi\\), radius \\(R\\))', '\\(\\dfrac{2R\\sin(\\phi/2)}{3(\\phi/2)}\\) from vertex'],
            ['Hollow Hemisphere (radius \\(R\\))', '\\(\\dfrac{R}{2}\\) from base centre'],
            ['Solid Hemisphere (radius \\(R\\))', '\\(\\dfrac{3R}{8}\\) from base centre'],
            ['Hollow Cone (height \\(h\\))', '\\(\\dfrac{h}{3}\\) from base (\\(2h/3\\) from apex)'],
            ['Solid Cone (height \\(h\\))', '\\(\\dfrac{h}{4}\\) from base (\\(3h/4\\) from apex)'],
            ['Triangular Plate (height \\(h\\))', '\\(\\dfrac{h}{3}\\) from base (centroid)']
          ]
        }
      ],
      diagrams: [
        {
          caption: 'Semi-ring & circular arc COM derivation (PDF p. 78)',
          page: 78,
          box: [365, 10, 985, 985],
          kind: 'theory'
        },
        {
          caption: 'Semi-disc, hemisphere & cone derivations (PDF p. 79–80)',
          page: 79,
          box: [10, 10, 985, 985],
          kind: 'theory'
        }
      ]
    },
    {
      heading: '3. Motion of COM & Conservation of Linear Momentum',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>Differentiating \\(M\\vec{r}_{\\text{com}} = \\sum m_i\\vec{r}_i\\) gives the laws governing system dynamics:</p>
        $$\\vec{v}_{\\text{com}} = \\frac{\\sum m_i\\vec{v}_i}{M} = \\frac{\\vec{P}_{\\text{system}}}{M}, \\qquad \\vec{a}_{\\text{com}} = \\frac{\\sum m_i\\vec{a}_i}{M} = \\frac{\\vec{F}_{\\text{net, ext}}}{M}$$
        <ul>
          <li><strong>Displacement of COM:</strong> \\(\\Delta\\vec{r}_{\\text{com}} = \\dfrac{\\sum m_i\\Delta\\vec{r}_i}{M}\\).</li>
          <li><strong>Newton's 2nd Law for System:</strong> Internal forces cancel in action–reaction pairs (\\(\\sum\\vec{F}_{\\text{int}} = \\vec{0}\\)), so only external forces affect COM acceleration: \\(\\vec{F}_{\\text{ext}} = M\\vec{a}_{\\text{com}} = \\dfrac{d\\vec{P}_{\\text{sys}}}{dt}\\).</li>
          <li><strong>Conservation of Linear Momentum (CLM):</strong> If along any axis \\(F_{\\text{ext}} = 0\\), then along that axis \\(a_{\\text{com}} = 0\\), \\(v_{\\text{com}} = \\text{constant}\\), and \\(\\vec{P}_{\\text{initial}} = \\vec{P}_{\\text{final}}\\).</li>
          <li><strong>Rest Condition (Zero Displacement Rule):</strong> If \\(\\vec{v}_{\\text{com}, i} = \\vec{0}\\) and \\(\\vec{F}_{\\text{ext}} = \\vec{0}\\), then the COM remains permanently at rest (\\(\\Delta\\vec{r}_{\\text{com}} = \\vec{0} \\implies \\sum m_i\\Delta\\vec{r}_i = \\vec{0}\\)).</li>
          <li><em>Crucial Note:</em> Even when \\(\\vec{F}_{\\text{ext}} = \\vec{0}\\) (so \\(\\vec{v}_{\\text{com}} = \\text{const}\\)), <strong>internal forces</strong> (like explosions, chemical energy, springs, or friction) <strong>can change the kinetic energy</strong> of the system!</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Displacement of COM principle when F_ext = 0 (PDF p. 94)',
          page: 94,
          box: [65, 505, 420, 985],
          kind: 'theory'
        }
      ]
    },
    {
      heading: '4. Impulse, Collision & Coefficient of Restitution (e)',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <h4>Impulse–Momentum Theorem</h4>
        $$\\vec{J} = \\int_{t_1}^{t_2} \\vec{F}\\,dt = \\Delta\\vec{P} = \\vec{P}_f - \\vec{P}_i = \\text{Area under } F\\text{–}t \\text{ graph}$$
        <ul>
          <li><strong>Impulsive Forces:</strong> Very large forces acting for an infinitesimal collision interval \\(\\Delta t\\) (normal force during impact, tension in an inextensible string becoming taut, friction \\(\\mu N\\) if \\(N\\) is impulsive).</li>
          <li><strong>Non-Impulsive Forces:</strong> Finite forces such as gravity (\\(mg\\)) and spring force (\\(kx\\)) produce negligible impulse (\\(\\approx 0\\)) during an instant collision \\(\\Delta t \\to 0\\).</li>
        </ul>
        <h4>Collision & Line of Impact (LOI)</h4>
        <p>The <strong>Line of Impact (LOI)</strong> is the common normal at the point of contact between colliding bodies.</p>
        <ul>
          <li><strong>Head-on (1D) Collision:</strong> Velocities before and after impact lie along the LOI.</li>
          <li><strong>Oblique (2D) Collision:</strong> Velocities make an angle with the LOI. Momentum along LOI is conserved (for the two-body system) and restitution applies <strong>only along LOI</strong>; velocity components <strong>perpendicular to LOI remain unchanged</strong> for smooth surfaces.</li>
        </ul>
        <h4>Coefficient of Restitution (\\(e\\))</h4>
        $$e = \\frac{\\text{Velocity of separation along LOI}}{\\text{Velocity of approach along LOI}} = \\frac{v_2 - v_1}{u_1 - u_2} = \\frac{J_{\\text{reformation}}}{J_{\\text{deformation}}}$$
        <ul>
          <li>\\(e = 1\\): <strong>Elastic collision</strong> (no permanent deformation; \\(KE_i = KE_f\\)).</li>
          <li>\\(0 &lt; e &lt; 1\\): <strong>Inelastic collision</strong> (partial recovery; KE lost).</li>
          <li>\\(e = 0\\): <strong>Perfectly inelastic collision</strong> (bodies move together with common velocity; maximum KE loss; zero reformation impulse).</li>
          <li><strong>At Maximum Deformation:</strong> Both bodies momentarily have the same common velocity \\(V_{\\text{common}} = V_{\\text{com}}\\), and total KE is minimum (maximum potential energy stored \\(\\Delta U_{\\max} = KE_i - KE_{\\min}\\)).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Head-on vs Oblique collision and Line of Impact (PDF p. 86)',
          page: 86,
          box: [10, 10, 985, 495],
          kind: 'theory'
        },
        {
          caption: 'Stages of collision: deformation to reformation (PDF p. 86–87)',
          page: 86,
          box: [650, 505, 985, 985],
          kind: 'theory'
        }
      ]
    },
    {
      heading: '5. COM Frame, Reduced Mass & Variable Mass (Rocket Propulsion)',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <h4>System Analysis in COM Frame & Reduced Mass</h4>
        <p>For a two-particle system (\\(m_1, m_2\\)), the <strong>reduced mass</strong> is \\(\\mu = \\dfrac{m_1 m_2}{m_1 + m_2}\\).</p>
        $$KE_{\\text{COM frame}} = \\frac{1}{2}\\mu v_{\\text{rel}}^2$$
        $$KE_{\\text{ground}} = KE_{\\text{COM frame}} + \\frac{1}{2}M_{\\text{total}} V_{\\text{com}}^2 = \\frac{1}{2}\\mu v_{\\text{rel}}^2 + \\frac{P_{\\text{sys}}^2}{2M}$$
        <p>In two-block spring problems without external force, \\(V_{\\text{com}}\\) stays constant, so all relative kinetic energy converts into maximum spring potential energy: \\(\\frac{1}{2}kx_{\\max}^2 = \\frac{1}{2}\\mu v_{\\text{rel}}^2\\).</p>
        <h4>Variable Mass System & Rocket Propulsion</h4>
        <p>When mass enters or leaves a system with relative velocity \\(\\vec{v}_{\\text{rel}} = \\vec{v}_{\\text{dm}} - \\vec{v}_{\\text{body}}\\):</p>
        $$\\vec{F}_{\\text{ext}} + \\vec{F}_{\\text{thrust}} = m\\frac{d\\vec{v}}{dt}, \\qquad \\vec{F}_{\\text{thrust}} = \\vec{v}_{\\text{rel}}\\frac{dm}{dt}$$
        <ul>
          <li><strong>Rocket Equation (Gravity-free space):</strong> If mass decreases at rate \\(-dm/dt\\) with exhaust speed \\(u = v_{\\text{rel}}\\), then \\(F_{\\text{thrust}} = v_{\\text{rel}}\\left|\\frac{dm}{dt}\\right|\\) upward and:
            $$v_f = v_i + v_{\\text{rel}}\\ln\\left(\\frac{m_0}{m_f}\\right)$$</li>
          <li>With gravity \\(g\\) downward: \\(v_f = v_i + v_{\\text{rel}}\\ln\\left(\\frac{m_0}{m_f}\\right) - gt\\), and \\(m a = v_{\\text{rel}}\\left|\\frac{dm}{dt}\\right| - mg\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'COM frame kinetic energy & reduced mass formula (PDF p. 99–100)',
          page: 100,
          box: [10, 10, 620, 495],
          kind: 'theory'
        },
        {
          caption: 'Variable mass thrust force & rocket propulsion (PDF p. 101–102)',
          page: 101,
          box: [420, 505, 985, 985],
          kind: 'theory'
        }
      ]
    }
  ],
  questions: [
    {
      qNo: 1,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find coordinates of centre of mass of three particles: \\(10\\text{ kg}\\) at \\((-1, 2)\\), \\(5\\text{ kg}\\) at \\((2, 3)\\), and \\(3\\text{ kg}\\) at \\((10, -2)\\).',
      diagram: {
        caption: 'Discrete particle system (PDF p. 75)',
        page: 75,
        box: [700, 510, 960, 980],
        kind: 'question'
      },
      answer: '\\(\\left(\\dfrac{30}{18},\\, \\dfrac{29}{18}\\right)\\) or \\(\\left(\\dfrac{5}{3},\\, \\dfrac{29}{18}\\right)\\)',
      solutionHtml: `
        $$M = 10 + 5 + 3 = 18\\text{ kg}$$
        $$x_{\\text{com}} = \\frac{10(-1) + 5(2) + 3(10)}{18} = \\frac{-10 + 10 + 30}{18} = \\frac{30}{18} = \\frac{5}{3}$$
        $$y_{\\text{com}} = \\frac{10(2) + 5(3) + 3(-2)}{18} = \\frac{20 + 15 - 6}{18} = \\frac{29}{18}$$
      `
    },
    {
      qNo: 2,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Three particles of masses \\(2\\text{ kg}\\), \\(3\\text{ kg}\\), and \\(1\\text{ kg}\\) are placed at the vertices of an equilateral triangle of side \\(L = 10\\text{ m}\\): \\(2\\text{ kg}\\) at \\((0,0)\\), \\(3\\text{ kg}\\) at \\((10,0)\\), and \\(1\\text{ kg}\\) at \\((5, 5\\sqrt{3})\\). Find the COM coordinates.',
      diagram: {
        caption: 'Equilateral triangle particle system (PDF p. 76)',
        page: 76,
        box: [20, 10, 320, 495],
        kind: 'question'
      },
      answer: '\\(\\left(\\dfrac{35}{6},\\, \\dfrac{5\\sqrt{3}}{6}\\right)\\)',
      solutionHtml: `
        $$x_{\\text{com}} = \\frac{2(0) + 3(10) + 1(5)}{2 + 3 + 1} = \\frac{35}{6}$$
        $$y_{\\text{com}} = \\frac{2(0) + 3(0) + 1(5\\sqrt{3})}{6} = \\frac{5\\sqrt{3}}{6}$$
      `
    },
    {
      qNo: 3,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Four masses are placed at the corners of a square of side \\(4\\text{ m}\\): \\(2\\text{ kg}\\) at \\((0,0)\\), \\(3\\text{ kg}\\) at \\((4,0)\\), \\(4\\text{ kg}\\) at \\((4,4)\\), and \\(5\\text{ kg}\\) at \\((0,4)\\). Find \\((x_{\\text{com}}, y_{\\text{com}})\\).',
      diagram: {
        caption: 'Square particle system (PDF p. 76)',
        page: 76,
        box: [330, 10, 620, 495],
        kind: 'question'
      },
      answer: '\\(\\left(2,\\, \\dfrac{18}{7}\\right)\\)',
      solutionHtml: `
        $$M = 2 + 3 + 4 + 5 = 14\\text{ kg}$$
        $$x_{\\text{com}} = \\frac{2(0) + 3(4) + 4(4) + 5(0)}{14} = \\frac{28}{14} = 2$$
        $$y_{\\text{com}} = \\frac{2(0) + 3(0) + 4(4) + 5(4)}{14} = \\frac{36}{14} = \\frac{18}{7}$$
      `
    },
    {
      qNo: 4,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find the position vector \\(\\vec{r}_{\\text{com}}\\) of \\(4\\text{ kg}\\) at \\((2, 3)\\) and \\(2\\text{ kg}\\) at \\((3, 2)\\). Also find COM of \\(2\\text{ kg}\\) at \\((0,0)\\) and \\(4\\text{ kg}\\) at \\((6,0)\\) using inverse mass ratio.',
      diagram: {
        caption: 'Vector COM & 2-particle inverse ratio (PDF p. 76)',
        page: 76,
        box: [630, 10, 980, 495],
        kind: 'question'
      },
      answer: '(i) \\(\\dfrac{7\\hat{i} + 8\\hat{j}}{3}\\); (ii) \\((4, 0)\\)',
      solutionHtml: `
        <p>(i) \\(\\vec{r}_{\\text{com}} = \\dfrac{4(2\\hat{i}+3\\hat{j}) + 2(3\\hat{i}+2\\hat{j})}{4+2} = \\dfrac{14\\hat{i}+16\\hat{j}}{6} = \\dfrac{7\\hat{i}+8\\hat{j}}{3}\\).</p>
        <p>(ii) Distance between \\(2\\text{ kg}\\) and \\(4\\text{ kg}\\) is \\(6\\text{ m}\\): \\(2 x = 4(6-x) \\implies 6x = 24 \\implies x = 4\\text{ m}\\) from \\(2\\text{ kg}\\), i.e. \\((4, 0)\\).</p>
      `
    },
    {
      qNo: 5,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Two uniform rods are arranged in an L-shape along the axes: a vertical rod of mass \\(2\\text{ kg}\\) and length \\(4\\text{ m}\\) along the y-axis from \\(y=0\\) to \\(4\\), and a horizontal rod of mass \\(3\\text{ kg}\\) and length \\(10\\text{ m}\\) along the x-axis from \\(x=0\\) to \\(10\\). Find the COM.',
      diagram: {
        caption: 'L-shaped rods solved via Body Hatao Bindu Banao (PDF p. 77)',
        page: 77,
        box: [10, 10, 680, 495],
        kind: 'question'
      },
      answer: '\\(\\left(3,\\, \\dfrac{4}{5}\\right)\\)',
      solutionHtml: `
        <p>Using <strong>#SKC: Body hatao, bindu banao</strong>, replace each uniform rod by its mass at its geometric midpoint:</p>
        <ul>
          <li>Vertical rod \\(2\\text{ kg}\\) at \\((0, 2)\\)</li>
          <li>Horizontal rod \\(3\\text{ kg}\\) at \\((5, 0)\\)</li>
        </ul>
        $$x_{\\text{com}} = \\frac{2(0) + 3(5)}{2+3} = 3, \\qquad y_{\\text{com}} = \\frac{2(2) + 3(0)}{5} = \\frac{4}{5}$$
      `
    },
    {
      qNo: 6,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find the location of the COM of the composite system shown: a uniform disc of mass \\(5\\text{ kg}\\) and radius \\(4\\text{ m}\\) centred at \\((0,0)\\), a second smaller disc of mass \\(2\\text{ kg}\\) and radius \\(2\\text{ m}\\) touching it on top along the y-axis, and a uniform square plate of mass \\(10\\text{ kg}\\) and side \\(4\\text{ m} \\times 4\\text{ m}\\) touching on the right with its centre at \\((6,0)\\).',
      diagram: {
        caption: 'Composite disc + small disc + square plate system (PDF p. 77)',
        page: 77,
        box: [705, 10, 985, 495],
        kind: 'question'
      },
      answer: '\\(\\left(\\dfrac{60}{17},\\, \\dfrac{12}{17}\\right)\\)',
      solutionHtml: `
        <p>Replace each uniform lamina by a point mass at its geometric centre:</p>
        <ul>
          <li>Large disc: \\(5\\text{ kg}\\) at \\((0, 0)\\)</li>
          <li>Small disc (radius \\(2\\text{ m}\\) above radius \\(4\\text{ m}\\) disc): \\(2\\text{ kg}\\) at \\((0, 4+2) = (0, 6)\\)</li>
          <li>Square plate: \\(10\\text{ kg}\\) at \\((6, 0)\\)</li>
        </ul>
        $$x_{\\text{com}} = \\frac{5(0) + 2(0) + 10(6)}{5 + 2 + 10} = \\frac{60}{17}, \\qquad y_{\\text{com}} = \\frac{5(0) + 2(6) + 10(0)}{17} = \\frac{12}{17}$$
      `
    },
    {
      qNo: 7,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find the total mass and \\(x_{\\text{com}}\\) of a rod of length \\(10\\text{ m}\\) lying along the x-axis from \\(x=0\\) to \\(x=10\\) whose linear mass density is \\(\\lambda = 4x^2\\).',
      diagram: {
        caption: 'Non-uniform rod λ = 4x^2 (PDF p. 78)',
        page: 78,
        box: [10, 10, 290, 495],
        kind: 'question'
      },
      answer: '\\(M = \\dfrac{4000}{3}\\text{ kg},\\; x_{\\text{com}} = 7.5\\text{ m}\\)',
      solutionHtml: `
        $$M = \\int_0^{10} 4x^2\\,dx = \\left[\\frac{4x^3}{3}\\right]_0^{10} = \\frac{4000}{3}$$
        $$x_{\\text{com}} = \\frac{\\int_0^{10} x(4x^2)\\,dx}{M} = \\frac{[x^4]_0^{10}}{4000/3} = \\frac{10000}{4000/3} = \\frac{30}{4} = 7.5\\text{ m}$$
      `
    },
    {
      qNo: 8,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find the COM of a rod of length \\(l\\) whose linear mass density varies as \\(\\lambda = \\lambda_0 x\\) from \\(x=0\\) to \\(x=l\\).',
      diagram: {
        caption: 'Non-uniform rod λ = λ₀x (PDF p. 78)',
        page: 78,
        box: [10, 505, 360, 985],
        kind: 'question'
      },
      answer: '\\(x_{\\text{com}} = \\dfrac{2l}{3}\\)',
      solutionHtml: `
        $$M = \\int_0^l \\lambda_0 x\\,dx = \\frac{\\lambda_0 l^2}{2}, \\qquad \\int_0^l x(\\lambda_0 x)\\,dx = \\frac{\\lambda_0 l^3}{3}$$
        $$x_{\\text{com}} = \\frac{\\lambda_0 l^3 / 3}{\\lambda_0 l^2 / 2} = \\frac{2l}{3}$$
      `
    },
    {
      qNo: 9,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find the COM of a uniform circular arc of radius \\(R\\) subtending an angle \\(\\phi = 120^\\circ\\) at its centre.',
      diagram: {
        caption: 'Circular arc of 120° (PDF p. 78)',
        page: 78,
        box: [790, 505, 985, 985],
        kind: 'question'
      },
      answer: '\\(\\dfrac{3\\sqrt{3}\\,R}{2\\pi}\\) along angle bisector',
      solutionHtml: `
        <p>Using \\(y_{\\text{com}} = \\dfrac{R\\sin(\\phi/2)}{\\phi/2}\\) with \\(\\phi = \\dfrac{2\\pi}{3} \\implies \\dfrac{\\phi}{2} = \\dfrac{\\pi}{3}\\):</p>
        $$y_{\\text{com}} = \\frac{R\\sin(\\pi/3)}{\\pi/3} = \\frac{R(\\sqrt{3}/2)}{\\pi/3} = \\frac{3\\sqrt{3}\\,R}{2\\pi}$$
      `
    },
    {
      qNo: 10,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find the COM of an annular semi-circular plate (ring strip) of inner radius \\(R_1\\) and outer radius \\(R_2\\).',
      diagram: {
        caption: 'Annular semi-circular strip R₁ to R₂ (PDF p. 79)',
        page: 79,
        box: [365, 10, 665, 495],
        kind: 'question'
      },
      answer: '\\(y_{\\text{com}} = \\dfrac{4(R_1^2 + R_1 R_2 + R_2^2)}{3\\pi(R_1 + R_2)}\\)',
      solutionHtml: `
        <p>Take thin semi-ring element of radius \\(r\\), thickness \\(dr\\), mass \\(dm = \\sigma(\\pi r\\,dr)\\) and COM at \\(y = 2r/\\pi\\):</p>
        $$y_{\\text{com}} = \\frac{\\int_{R_1}^{R_2} \\sigma\\pi r\\,dr\\cdot\\frac{2r}{\\pi}}{\\int_{R_1}^{R_2} \\sigma\\pi r\\,dr} = \\frac{2\\int_{R_1}^{R_2} r^2\\,dr}{\\pi\\int_{R_1}^{R_2} r\\,dr} = \\frac{2(R_2^3 - R_1^3)/3}{\\pi(R_2^2 - R_1^2)/2} = \\frac{4(R_1^2 + R_1 R_2 + R_2^2)}{3\\pi(R_1 + R_2)}$$
      `
    },
    {
      qNo: 11,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A solid uniform cone of mass \\(10\\text{ kg}\\) and height \\(H = 4R\\) is placed coaxially above a uniform solid hemisphere of mass \\(3\\text{ kg}\\) and radius \\(R\\), sharing their circular base on the x-axis. Find the COM of the combined body from the common base centre.',
      diagram: {
        caption: 'Solid cone stacked on solid hemisphere (PDF p. 80–81)',
        page: 80,
        box: [690, 505, 985, 985],
        kind: 'question'
      },
      answer: '\\(y_{\\text{com}} = \\dfrac{71R}{104}\\)',
      solutionHtml: `
        <p>By symmetry \\(x_{\\text{com}} = 0\\). Taking the common base centre as origin \\((0,0)\\):</p>
        <ul>
          <li>Cone (\\(10\\text{ kg}\\)): COM at \\(y_1 = +\\dfrac{H}{4} = +R\\).</li>
          <li>Solid hemisphere (\\(3\\text{ kg}\\), below x-axis): COM at \\(y_2 = -\\dfrac{3R}{8}\\).</li>
        </ul>
        $$y_{\\text{com}} = \\frac{10(R) + 3(-3R/8)}{10 + 3} = \\frac{10R - 9R/8}{13} = \\frac{71R}{104}$$
      `
    },
    {
      qNo: 12,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find the COM of the four-part system shown: a point mass \\(5\\text{ kg}\\) at \\((0, R)\\), a semi-disc of mass \\(3\\text{ kg}\\) above the x-axis, a semi-ring of mass \\(2\\text{ kg}\\) below the x-axis (both radius \\(R = 2\\text{ m}\\)), and a horizontal rod of mass \\(4\\text{ kg}\\) and length \\(4\\text{ m}\\) lying from \\(x = R\\) to \\(x = R+4\\) along the x-axis.',
      diagram: {
        caption: 'Point mass + semi-disc + semi-ring + rod system (PDF p. 81)',
        page: 81,
        box: [240, 10, 620, 495],
        kind: 'question'
      },
      answer: '\\(\\left(\\dfrac{8}{7},\\, \\dfrac{5}{7}\\right)\\) m',
      solutionHtml: `
        <p>With \\(R = 2\\text{ m}\\), total mass \\(M = 5 + 3 + 2 + 4 = 14\\text{ kg}\\). Replacing each part by a point mass at its COM: \\(5\\text{ kg}\\) at \\((0, 2)\\), \\(3\\text{ kg}\\) at \\((0, \\frac{4R}{3\\pi})\\), \\(2\\text{ kg}\\) at \\((0, -\\frac{2R}{\\pi})\\), and \\(4\\text{ kg}\\) at \\((4, 0)\\).</p>
        $$x_{\\text{com}} = \\frac{0 + 0 + 0 + 4\\times 4}{14} = \\frac{16}{14} = \\frac{8}{7}\\text{ m}$$
        $$y_{\\text{com}} = \\frac{5(2) + 3\\left(\\frac{4R}{3\\pi}\\right) - 2\\left(\\frac{2R}{\\pi}\\right)}{14} = \\frac{10 + \\frac{4R}{\\pi} - \\frac{4R}{\\pi}}{14} = \\frac{10}{14} = \\frac{5}{7}\\text{ m}$$
      `
    },
    {
      qNo: 13,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A solid sphere of radius \\(R\\) and density \\(12\\rho\\) rests on top of a solid cone of base radius \\(2R\\), height \\(4R\\), and density \\(\\rho\\), with the cone base at \\(y = 0\\) and sphere resting at \\(y = 4R\\) to \\(6R\\) (Wait: sphere touches cone base at \\(y=4R\\)? Cone base is at \\(y=0\\) in vertical orientation, apex up at \\(y=4R\\), sphere centre at \\(y=5R\\)). Find the height of the COM from the base.',
      diagram: {
        caption: 'Solid sphere (12ρ) above solid cone (ρ) (PDF p. 81)',
        page: 81,
        box: [10, 505, 535, 985],
        kind: 'question'
      },
      answer: '\\(y_{\\text{com}} = 4R\\)',
      solutionHtml: `
        <p>Compare the masses of the cone and sphere:</p>
        $$m_{\\text{cone}} = \\rho \\cdot \\frac{1}{3}\\pi (2R)^2 (4R) = \\frac{16}{3}\\pi R^3\\rho = m$$
        $$m_{\\text{sphere}} = (12\\rho) \\cdot \\frac{4}{3}\\pi R^3 = 16\\pi R^3\\rho = 3m$$
        <p>Cone COM is at \\(y_{\\text{cone}} = \\frac{4R}{4} = R\\) from base; sphere COM is at \\(y_{\\text{sphere}} = 4R + R = 5R\\).</p>
        $$y_{\\text{com}} = \\frac{3m(5R) + m(R)}{3m + m} = \\frac{16mR}{4m} = 4R$$
      `
    },
    {
      qNo: 14,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'From a uniform circular disc of mass \\(m\\) and radius \\(R\\), a smaller circular disc of radius \\(R/2\\) touching the right edge is cut out. Find the COM of the remaining portion.',
      diagram: {
        caption: 'Cavity problem: R/2 disc removed from R disc (PDF p. 81)',
        page: 81,
        box: [545, 505, 985, 985],
        kind: 'question'
      },
      answer: '\\(x_{\\text{com}} = -\\dfrac{R}{6}\\) (to the left of centre)',
      solutionHtml: `
        <p>Mass is proportional to area \\(\\pi r^2\\), so removed mass \\(m_{\\text{cut}} = \\frac{m}{4}\\) located at \\(x_{\\text{cut}} = +\\frac{R}{2}\\), while original disc mass \\(m\\) is at \\(x=0\\).</p>
        $$x_{\\text{com}} = \\frac{m(0) - \\frac{m}{4}\\left(\\frac{R}{2}\\right)}{m - \\frac{m}{4}} = \\frac{-mR/8}{3m/4} = -\\frac{R}{6}$$
      `
    },
    {
      qNo: 15,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find \\(\\vec{v}_{\\text{com}}\\) and \\(\\vec{a}_{\\text{com}}\\) for the five cases shown:<br>(a) \\(2\\text{ kg}\\) moving right at \\(10\\text{ m/s}\\), \\(3\\text{ kg}\\) moving right at \\(5\\text{ m/s}\\).<br>(b) \\(2\\text{ kg}\\) at \\(10\\hat{i}\\text{ m/s}\\), \\(3\\text{ kg}\\) at \\(5\\hat{j}\\text{ m/s}\\).<br>(c) \\(2\\text{ kg}\\) at \\(10\\text{ m/s}\\) inclined \\(37^\\circ\\) above \\(+x\\), \\(3\\text{ kg}\\) at \\(2\\text{ m/s}\\) along \\(-y\\).<br>(d) \\(3\\text{ kg}\\) accelerating left at \\(5\\text{ m/s}^2\\) and \\(2\\text{ kg}\\) accelerating right at \\(10\\text{ m/s}^2\\)? (Wait: book diagram shows both right: \\(3\\text{ kg}\\) with \\(a_1 = 5\\text{ m/s}^2\\) right, \\(2\\text{ kg}\\) with \\(a_2 = 10\\text{ m/s}^2\\) right).<br>(e) Atwood machine with \\(2\\text{ kg}\\) and \\(3\\text{ kg}\\) connected over a smooth pulley.',
      diagram: {
        caption: 'Five cases of v_com and a_com (PDF p. 82)',
        page: 82,
        box: [240, 10, 985, 985],
        kind: 'question'
      },
      answer: '(a) \\(7\\text{ m/s}\\); (b) \\((4\\hat{i} + 3\\hat{j})\\text{ m/s}\\); (c) \\(\\frac{16\\hat{i} + 6\\hat{j}}{5}\\) (note: \\(-2\\hat{j}\\) gives \\(\\frac{16\\hat{i} + 6\\hat{j}}{5}\\) with \\(2\\sin 37^\\circ = 12\\) and \\(3(-2)=-6\\)); (d) \\(7\\text{ m/s}^2\\); (e) \\(0.4\\text{ m/s}^2\\) downward',
      solutionHtml: `
        <ul>
          <li><strong>(a)</strong> \\(v_{\\text{com}} = \\dfrac{2(10) + 3(5)}{2+3} = \\dfrac{35}{5} = 7\\text{ m/s}\\).</li>
          <li><strong>(b)</strong> \\(\\vec{v}_{\\text{com}} = \\dfrac{2(10\\hat{i}) + 3(5\\hat{j})}{5} = (4\\hat{i} + 3\\hat{j})\\text{ m/s}\\).</li>
          <li><strong>(c)</strong> \\(\\vec{v}_1 = 10\\cos 37^\\circ\\hat{i} + 10\\sin 37^\\circ\\hat{j} = 8\\hat{i} + 6\\hat{j}\\), \\(\\vec{v}_2 = -2\\hat{j} \\implies \\vec{v}_{\\text{com}} = \\dfrac{2(8\\hat{i}+6\\hat{j}) + 3(-2\\hat{j})}{5} = \\dfrac{16\\hat{i} + 6\\hat{j}}{5}\\text{ m/s}\\).</li>
          <li><strong>(d)</strong> \\(a_{\\text{com}} = \\dfrac{3(5) + 2(10)}{3+2} = 7\\text{ m/s}^2\\).</li>
          <li><strong>(e)</strong> Common pulley acceleration \\(a = \\dfrac{3-2}{3+2}g = 2\\text{ m/s}^2\\) (\\(3\\text{ kg}\\) down, \\(2\\text{ kg}\\) up). Thus \\(a_{\\text{com}} = \\dfrac{2(+2) + 3(-2)}{5} = -0.4\\text{ m/s}^2\\) (magnitude \\(\\left(\\frac{m_2-m_1}{m_2+m_1}\\right)^2 g = \\frac{2}{5}\\text{ m/s}^2\\) downward).</li>
        </ul>
      `
    },
    {
      qNo: 16,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A \\(2\\text{ kg}\\) block moving at \\(10\\text{ m/s}\\) collides on a smooth surface with a \\(3\\text{ kg}\\) block moving at \\(5\\text{ m/s}\\) in the same direction. After collision, the \\(3\\text{ kg}\\) block moves at \\(8\\text{ m/s}\\). Find the velocity \\(v\\) of the \\(2\\text{ kg}\\) block.',
      diagram: {
        caption: 'Linear momentum conservation collision (PDF p. 83)',
        page: 83,
        box: [200, 10, 460, 495],
        kind: 'question'
      },
      answer: '\\(v = 5.5\\text{ m/s}\\)',
      solutionHtml: `
        $$P_i = P_f \\implies 2(10) + 3(5) = 2v + 3(8) \\implies 35 = 2v + 24 \\implies v = \\frac{11}{2} = 5.5\\text{ m/s}$$
      `
    },
    {
      qNo: 17,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'If the two blocks in Q16 (\\(2\\text{ kg}\\) at \\(10\\text{ m/s}\\) and \\(3\\text{ kg}\\) at \\(5\\text{ m/s}\\)) stick together after collision, find their common velocity.',
      diagram: {
        caption: 'Inelastic sticking blocks (PDF p. 83)',
        page: 83,
        box: [465, 10, 675, 495],
        kind: 'question'
      },
      answer: '\\(7\\text{ m/s}\\)',
      solutionHtml: `
        $$2(10) + 3(5) = (2 + 3)V \\implies 35 = 5V \\implies V = 7\\text{ m/s}$$
      `
    },
    {
      qNo: 18,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A \\(10\\text{ kg}\\) bomb initially at rest explodes into two fragments of \\(4\\text{ kg}\\) and \\(6\\text{ kg}\\). The \\(6\\text{ kg}\\) fragment moves right at \\(12\\text{ m/s}\\). Find: (1) velocity of the \\(4\\text{ kg}\\) fragment, (2) velocity of COM, and (3) total final kinetic energy.',
      diagram: {
        caption: 'Bomb explosion into two fragments (PDF p. 83)',
        page: 83,
        box: [680, 10, 985, 495],
        kind: 'question'
      },
      answer: '(1) \\(-18\\text{ m/s}\\) (left); (2) \\(0\\); (3) \\(1080\\text{ J}\\)',
      solutionHtml: `
        <p>(1) \\(P_i = 0 = 4V + 6(12) \\implies V = -18\\text{ m/s}\\).</p>
        <p>(2) No external horizontal force acts, so \\(V_{\\text{com}} = 0\\).</p>
        <p>(3) \\(KE_f = \\frac{1}{2}(4)(18)^2 + \\frac{1}{2}(6)(12)^2 = 648 + 432 = 1080\\text{ J}\\).</p>
      `
    },
    {
      qNo: 19,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A \\(10\\text{ kg}\\) bomb initially at rest explodes into three parts: \\(3\\text{ kg}\\) moves along \\(+y\\) at \\(10\\text{ m/s}\\), \\(5\\text{ kg}\\) moves along \\(+x\\) at \\(8\\text{ m/s}\\). Find the velocity and speed of the third \\(2\\text{ kg}\\) part.',
      diagram: {
        caption: 'Bomb explosion into three parts (PDF p. 83)',
        page: 83,
        box: [10, 505, 585, 985],
        kind: 'question'
      },
      answer: '\\(\\vec{v} = (-20\\hat{i} - 15\\hat{j})\\text{ m/s}\\), speed \\(= 25\\text{ m/s}\\)',
      solutionHtml: `
        $$\\vec{P}_i = \\vec{0} = 3(10\\hat{j}) + 5(8\\hat{i}) + 2\\vec{v} \\implies 2\\vec{v} = -40\\hat{i} - 30\\hat{j} \\implies \\vec{v} = -20\\hat{i} - 15\\hat{j}\\text{ m/s}$$
        $$|\\vec{v}| = \\sqrt{20^2 + 15^2} = 25\\text{ m/s}$$
      `
    },
    {
      qNo: 20,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A \\(2\\text{ kg}\\) mass moving along \\(+x\\) at \\(10\\text{ m/s}\\) and a \\(3\\text{ kg}\\) mass moving along \\(+y\\) at \\(10\\text{ m/s}\\) collide at the origin \\(O\\) and stick together. Find their common velocity and loss in kinetic energy.',
      diagram: {
        caption: 'Perpendicular 2D sticking collision at O (PDF p. 83–84)',
        page: 83,
        box: [595, 505, 985, 985],
        kind: 'question'
      },
      answer: '\\(\\vec{V} = (4\\hat{i} + 6\\hat{j})\\text{ m/s}\\); Loss in KE \\(= 120\\text{ J}\\)',
      solutionHtml: `
        $$2(10\\hat{i}) + 3(10\\hat{j}) = (2+3)\\vec{V} \\implies \\vec{V} = 4\\hat{i} + 6\\hat{j}\\text{ m/s}, \\quad V^2 = 52$$
        $$KE_i = \\frac{1}{2}(2)(10)^2 + \\frac{1}{2}(3)(10)^2 = 250\\text{ J}$$
        $$KE_f = \\frac{1}{2}(5)(52) = 130\\text{ J} \\implies \\text{Loss in KE} = 250 - 130 = 120\\text{ J}$$
      `
    },
    {
      qNo: 21,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A \\(10\\text{ kg}\\) body moving along \\(+x\\) at \\(10\\text{ m/s}\\) explodes into two fragments of \\(4\\text{ kg}\\) and \\(6\\text{ kg}\\) flying off at \\(37^\\circ\\) above \\(+x\\) and \\(53^\\circ\\) below \\(+x\\) respectively. Find their speeds \\(V_1\\) and \\(V_2\\).',
      diagram: {
        caption: 'Moving bomb 2D explosion at 37° & 53° (PDF p. 84)',
        page: 84,
        box: [10, 505, 420, 985],
        kind: 'question'
      },
      answer: '\\(V_1 = 20\\text{ m/s},\\; V_2 = 10\\text{ m/s}\\)',
      solutionHtml: `
        <p>Conserving momentum along \\(x\\) and \\(y\\):</p>
        $$x\\text{-axis: } 10(10) = 4V_1\\cos 37^\\circ + 6V_2\\cos 53^\\circ \\implies 100 = \\frac{16}{5}V_1 + \\frac{18}{5}V_2$$
        $$y\\text{-axis: } 0 = 4V_1\\sin 37^\\circ - 6V_2\\sin 53^\\circ \\implies \\frac{12}{5}V_1 = \\frac{24}{5}V_2 \\implies V_1 = 2V_2$$
        <p>Substituting \\(V_1 = 2V_2\\): \\(100 = \\frac{32+18}{5}V_2 = 10V_2 \\implies V_2 = 10\\text{ m/s},\\; V_1 = 20\\text{ m/s}\\).</p>
      `
    },
    {
      qNo: 22,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A \\(50\\text{ g}\\) bullet moving at \\(100\\text{ m/s}\\) passes through a \\(5\\text{ kg}\\) block initially at rest and emerges with speed \\(20\\text{ m/s}\\). Find the recoil speed \\(V\\) gained by the block.',
      diagram: {
        caption: 'Bullet passing through block (PDF p. 84)',
        page: 84,
        box: [430, 10, 710, 495],
        kind: 'question'
      },
      answer: '\\(V = 0.8\\text{ m/s}\\)',
      solutionHtml: `
        $$m v_i + 0 = m v_f + M V \\implies (0.05)(100) = (0.05)(20) + 5V \\implies 5 = 1 + 5V \\implies V = 0.8\\text{ m/s}$$
      `
    },
    {
      qNo: 23,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A \\(50\\text{ kg}\\) man standing on frictionless ice throws a \\(2\\text{ kg}\\) ball horizontally at \\(20\\text{ m/s}\\). Find the recoil speed of the man.',
      diagram: {
        caption: 'Man throwing ball on ice (PDF p. 84)',
        page: 84,
        box: [720, 10, 985, 495],
        kind: 'question'
      },
      answer: '\\(V = \\dfrac{4}{5} = 0.8\\text{ m/s}\\)',
      solutionHtml: `
        $$0 = 2(20) - 50 V \\implies V = \\frac{40}{50} = \\frac{4}{5} = 0.8\\text{ m/s (opposite direction)}$$
      `
    },
    {
      qNo: 24,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Block A (\\(2\\text{ kg}\\)) moving at \\(10\\text{ m/s}\\) slides onto a longer block B (\\(3\\text{ kg}\\)) initially at rest on a smooth horizontal floor. Coefficient of friction between A and B is \\(\\mu = 0.3\\). Find: (1) common velocity when slipping stops, (2) time when slipping stops, (3) total work done by kinetic friction, and (4) \\(V\\text{–}t\\) graph of A and B.',
      diagram: {
        caption: 'Two-block sliding friction problem & V-t graph (PDF p. 84–85)',
        page: 84,
        box: [650, 505, 985, 985],
        kind: 'question'
      },
      solutionDiagram: {
        caption: 'V–t graph and work done by friction (PDF p. 85)',
        page: 85,
        box: [10, 10, 355, 495],
        kind: 'graph'
      },
      answer: '(1) \\(4\\text{ m/s}\\); (2) \\(t = 2\\text{ s}\\); (3) \\(W_f = -60\\text{ J}\\)',
      solutionHtml: `
        <p>(1) No external horizontal force on (A+B): \\(2(10) + 0 = (2+3)v \\implies v = 4\\text{ m/s}\\).</p>
        <p>(2) Friction force \\(f_k = \\mu m_A g = 0.3(2)(10) = 6\\text{ N}\\). Thus \\(a_A = -3\\text{ m/s}^2\\), \\(a_B = +2\\text{ m/s}^2\\). Relative acceleration \\(a_{\\text{rel}} = 5\\text{ m/s}^2\\) opposing \\(u_{\\text{rel}} = 10\\text{ m/s}\\), so slipping stops at \\(t = \\dfrac{10}{5} = 2\\text{ s}\\).</p>
        <p>(3) By Work–Energy Theorem: \\(W_f = KE_f - KE_i = \\frac{1}{2}(5)(4)^2 - \\frac{1}{2}(2)(10)^2 = 40 - 100 = -60\\text{ J}\\).</p>
      `
    },
    {
      qNo: 25,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A force \\(\\vec{F} = a\\hat{i} + bt\\hat{j}\\) (where \\(a = 2\\text{ N}\\), \\(b = 4\\text{ N/s}\\)) acts on a particle from \\(t = 0\\) to \\(t = 0.3\\text{ s}\\). Find the impulse delivered to the particle.',
      diagram: {
        caption: 'Time-varying force impulse calculation (PDF p. 85)',
        page: 85,
        box: [145, 505, 445, 985],
        kind: 'question'
      },
      answer: '\\(\\vec{J} = (0.6\\hat{i} + 0.18\\hat{j})\\text{ N}\\cdot\\text{s}\\)',
      solutionHtml: `
        $$\\vec{J} = \\int_0^{0.3} (2\\hat{i} + 4t\\hat{j})\\,dt = \\left[2t\\hat{i} + 2t^2\\hat{j}\\right]_0^{0.3} = (0.6\\hat{i} + 0.18\\hat{j})\\text{ N}\\cdot\\text{s}$$
      `
    },
    {
      qNo: 26,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find the total impulse delivered to the body from the trapezoidal \\(F\\text{–}t\\) graph shown (peak force \\(500\\text{ N}\\) between \\(t = 1\\text{ ms}\\) and \\(2\\text{ ms}\\), base from \\(t = 0\\) to \\(3\\text{ ms}\\)).',
      diagram: {
        caption: 'Trapezoidal F–t graph (PDF p. 85)',
        page: 85,
        box: [450, 505, 675, 985],
        kind: 'graph'
      },
      answer: '\\(1\\text{ N}\\cdot\\text{s}\\)',
      solutionHtml: `
        $$J = \\text{Area of trapezium} = \\frac{1}{2}(3 + 1)\\times 10^{-3} \\times 500 = 2\\times 10^{-3}\\times 500 = 1\\text{ N}\\cdot\\text{s}$$
      `
    },
    {
      qNo: 27,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find the coefficient of restitution \\(e\\) in each of the 4 head-on collision cases shown (\\(u_1, u_2 \\to v_1, v_2\\)):<br>(1) \\(10\\text{ m/s},\\; 4\\text{ m/s} \\to 7\\text{ m/s},\\; 10\\text{ m/s}\\) (same direction)<br>(2) \\(10\\text{ m/s}\\) right, \\(6\\text{ m/s}\\) left \\(\\to 4\\text{ m/s}\\) right, \\(9\\text{ m/s}\\) right<br>(3) \\(10\\text{ m/s}\\) right, \\(0\\) \\(\\to 7\\text{ m/s}\\) right, \\(15\\text{ m/s}\\) right<br>(4) \\(2\\text{ m/s}\\) right, \\(3\\text{ m/s}\\) left \\(\\to 1\\text{ m/s}\\) left, \\(2\\text{ m/s}\\) right',
      diagram: {
        caption: 'Four Find-e head-on collision drills (PDF p. 86)',
        page: 86,
        box: [10, 505, 645, 985],
        kind: 'question'
      },
      answer: '(1) \\(1/2\\); (2) \\(5/16\\); (3) \\(4/5\\); (4) \\(3/5\\)',
      solutionHtml: `
        <ul>
          <li>(1) \\(e = \\dfrac{10 - 7}{10 - 4} = \\dfrac{3}{6} = \\dfrac{1}{2}\\)</li>
          <li>(2) \\(e = \\dfrac{9 - 4}{10 - (-6)} = \\dfrac{5}{16}\\)</li>
          <li>(3) \\(e = \\dfrac{15 - 7}{10 - 0} = \\dfrac{8}{10} = \\dfrac{4}{5}\\)</li>
          <li>(4) \\(e = \\dfrac{2 - (-1)}{2 - (-3)} = \\dfrac{3}{5}\\)</li>
        </ul>
      `
    },
    {
      qNo: 28,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A \\(2\\text{ kg}\\) block at \\(10\\text{ m/s}\\) collides head-on with a \\(3\\text{ kg}\\) block moving at \\(5\\text{ m/s}\\) in the same direction. Find their final velocities \\(v_1, v_2\\) for: (a) \\(e = 1\\), (b) \\(e = 0.5\\), (c) \\(e = 0\\). Also find maximum potential energy stored and minimum kinetic energy during the elastic collision.',
      diagram: {
        caption: 'Head-on collisions for e = 1, 0.5, 0 and max PE (PDF p. 87–88)',
        page: 87,
        box: [425, 10, 985, 985],
        kind: 'question'
      },
      answer: '(a) \\(v_1 = 4, v_2 = 9\\text{ m/s}\\); (b) \\(v_1 = 5.5, v_2 = 8\\text{ m/s}\\); (c) \\(v = 7\\text{ m/s}\\); \\(KE_{\\min} = 122.5\\text{ J},\\; U_{\\max} = 15\\text{ J}\\)',
      solutionHtml: `
        <p>From CLM in all cases: \\(2(10) + 3(5) = 2v_1 + 3v_2 \\implies 2v_1 + 3v_2 = 35\\), and \\(v_2 - v_1 = 5e\\).</p>
        <ul>
          <li><strong>(a) \\(e = 1\\):</strong> \\(v_2 - v_1 = 5 \\implies v_1 = 4\\text{ m/s},\\; v_2 = 9\\text{ m/s}\\).</li>
          <li><strong>(b) \\(e = 0.5\\):</strong> \\(v_2 - v_1 = 2.5 \\implies v_1 = 5.5\\text{ m/s},\\; v_2 = 8\\text{ m/s}\\).</li>
          <li><strong>(c) \\(e = 0\\):</strong> Common velocity \\(v = 7\\text{ m/s}\\).</li>
        </ul>
        <p>At maximum deformation, both move at \\(V_{\\text{com}} = 7\\text{ m/s}\\), giving \\(KE_{\\min} = \\frac{1}{2}(5)(7)^2 = 122.5\\text{ J}\\). Since \\(KE_i = \\frac{1}{2}(2)(100) + \\frac{1}{2}(3)(25) = 137.5\\text{ J}\\), maximum elastic deformation energy is \\(U_{\\max} = 137.5 - 122.5 = 15\\text{ J}\\).</p>
      `
    },
    {
      qNo: 29,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A \\(2\\text{ kg}\\) ball moving at \\(4\\hat{i}\\text{ m/s}\\) collides head-on with a \\(4\\text{ kg}\\) ball moving at \\(-2\\hat{i}\\text{ m/s}\\). After collision the \\(2\\text{ kg}\\) ball moves at \\(-2\\hat{i}\\text{ m/s}\\). Find: (a) final velocity of \\(4\\text{ kg}\\), (b) coefficient of restitution \\(e\\), (c) deformation impulse \\(J_D\\) on \\(2\\text{ kg}\\), (d) maximum potential energy stored \\(U_{\\max}\\), and (e) reformation impulse \\(J_R\\) on \\(2\\text{ kg}\\).',
      diagram: {
        caption: 'Deformation & reformation impulse collision problem (PDF p. 88)',
        page: 88,
        box: [260, 10, 810, 985],
        kind: 'question'
      },
      answer: '(a) \\(+1\\hat{i}\\text{ m/s}\\); (b) \\(e = 0.5\\); (c) \\(-8\\text{ N}\\cdot\\text{s}\\); (d) \\(24\\text{ J}\\); (e) \\(-4\\text{ N}\\cdot\\text{s}\\)',
      solutionHtml: `
        <p>(a) \\(2(4) + 4(-2) = 0 = 2(-2) + 4v_2 \\implies v_2 = +1\\text{ m/s}\\).</p>
        <p>(b) \\(e = \\dfrac{1 - (-2)}{4 - (-2)} = \\dfrac{3}{6} = 0.5\\).</p>
        <p>(c) At max deformation \\(V_{\\text{com}} = 0\\), so \\(J_D = m_1(V_{\\text{com}} - u_1) = 2(0 - 4) = -8\\text{ N}\\cdot\\text{s}\\).</p>
        <p>(d) \\(U_{\\max} = KE_i - 0 = \\frac{1}{2}(2)(16) + \\frac{1}{2}(4)(4) = 24\\text{ J}\\).</p>
        <p>(e) \\(J_R = e\\,J_D = 0.5(-8) = -4\\text{ N}\\cdot\\text{s}\\) (check: \\(J_{\\text{total}} = J_D + J_R = -12 = 2(-2 - 4)\\)).</p>
      `
    },
    {
      qNo: 30,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A particle of mass \\(m\\) moving at \\(V\\) collides head-on elastically (\\(e=1\\)) with a stationary particle of mass \\(2m\\). Find their final velocities and the fractional loss of kinetic energy of the striking particle \\(m\\).',
      diagram: {
        caption: 'm hitting 2m at rest elastically (PDF p. 88–89)',
        page: 88,
        box: [790, 505, 985, 985],
        kind: 'question'
      },
      answer: '\\(v_1 = -\\dfrac{V}{3},\\; v_2 = \\dfrac{2V}{3}\\); Fractional KE loss of \\(m = \\dfrac{8}{9}\\)',
      solutionHtml: `
        $$mV = mv_1 + 2mv_2 \\implies v_1 + 2v_2 = V, \\qquad v_2 - v_1 = V$$
        <p>Adding gives \\(3v_2 = 2V \\implies v_2 = \\frac{2V}{3},\\; v_1 = -\\frac{V}{3}\\).</p>
        $$\\text{Fractional KE loss of } m = \\frac{\\frac{1}{2}mV^2 - \\frac{1}{2}m(V/3)^2}{\\frac{1}{2}mV^2} = 1 - \\frac{1}{9} = \\frac{8}{9}$$
      `
    },
    {
      qNo: 31,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Four identical balls A, B, C, D of equal mass lie on a smooth horizontal track with B, C, D at rest. Ball A moves towards B with speed \\(V\\). All collisions are elastic (\\(e=1\\)). Find the total number of collisions and the final velocities.',
      diagram: {
        caption: 'Four equal balls Newton cradle sequence (PDF p. 89)',
        page: 89,
        box: [10, 505, 360, 985],
        kind: 'question'
      },
      answer: '3 collisions; finally A, B, C are at rest and D moves at \\(V\\)',
      solutionHtml: `
        <p>In an elastic head-on collision of equal masses, velocities are exchanged completely: A stops and B gets \\(V\\) (1st), B stops and C gets \\(V\\) (2nd), C stops and D gets \\(V\\) (3rd). Total = <strong>3 collisions</strong>.</p>
      `
    },
    {
      qNo: 32,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A ball moving right at \\(10\\text{ m/s}\\) hits a heavy vertical wall moving right at \\(4\\text{ m/s}\\) (\\(e=1\\)). Next, a \\(2\\text{ kg}\\) ball moving right at \\(10\\text{ m/s}\\) hits a heavy wall moving right at \\(6\\text{ m/s}\\) with \\(e = 1/2\\); find its final velocity and impulse on the ball.',
      diagram: {
        caption: 'Ball colliding with a moving wall (PDF p. 89–90)',
        page: 89,
        box: [650, 505, 985, 985],
        kind: 'question'
      },
      answer: '(i) \\(v = -2\\text{ m/s}\\) (left); (ii) \\(v = 4\\text{ m/s}\\) (right), \\(J = -12\\text{ N}\\cdot\\text{s}\\)',
      solutionHtml: `
        <p><strong>Case (i) \\(e=1\\):</strong> Wall velocity stays \\(4\\text{ m/s}\\). Using \\(e = \\dfrac{v_{\\text{wall}} - v_{\\text{ball}}}{u_{\\text{ball}} - u_{\\text{wall}}} = \\dfrac{4 - v}{10 - 4} = 1 \\implies v = -2\\text{ m/s}\\).</p>
        <p><strong>Case (ii) \\(e=0.5\\):</strong> \\(\\dfrac{6 - v}{10 - 6} = \\dfrac{1}{2} \\implies 6 - v = 2 \\implies v = 4\\text{ m/s}\\) (right). Impulse \\(J = m(v - u) = 2(4 - 10) = -12\\text{ N}\\cdot\\text{s}\\).</p>
      `
    },
    {
      qNo: 33,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A ball falling vertically downward at \\(10\\text{ m/s}\\) hits a heavy horizontal platform moving upward at \\(6\\text{ m/s}\\) with \\(e = 1/2\\). Find the rebound velocity of the ball.',
      diagram: {
        caption: 'Falling ball hitting upward-moving platform (PDF p. 90)',
        page: 90,
        box: [185, 10, 415, 495],
        kind: 'question'
      },
      answer: '\\(14\\text{ m/s}\\) upward',
      solutionHtml: `
        <p>Speed of approach \\(= 10 + 6 = 16\\text{ m/s}\\). Speed of separation \\(= e(16) = 8\\text{ m/s}\\).</p>
        $$v_{\\text{ball}} - 6 = 8 \\implies v_{\\text{ball}} = 14\\text{ m/s (upward)}$$
      `
    },
    {
      qNo: 34,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A ball is dropped from height \\(h = 20\\text{ m}\\) onto a horizontal floor with \\(e = 1/2\\). Find its speed just after the 3rd collision.',
      diagram: {
        caption: 'Ball dropped from 20 m bouncing repeatedly (PDF p. 90)',
        page: 90,
        box: [425, 10, 740, 495],
        kind: 'question'
      },
      answer: '\\(2.5\\text{ m/s}\\)',
      solutionHtml: `
        <p>Speed before 1st bounce: \\(v_0 = \\sqrt{2gh} = \\sqrt{2(10)(20)} = 20\\text{ m/s}\\).</p>
        <p>After \\(n\\) bounces, speed is \\(v_n = e^n v_0\\). For \\(n=3\\): \\(v_3 = (1/2)^3 (20) = 20/8 = 2.5\\text{ m/s}\\).</p>
      `
    },
    {
      qNo: 35,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A ball is thrown vertically upward from the ground at \\(100\\text{ m/s}\\) (\\(g = 10\\text{ m/s}^2\\), \\(e = 1/2\\)). Find the time at which the 3rd collision with the ground occurs (i.e. 3rd time it strikes the ground, counting launch as \\(t=0\\)). Also find the collision times when thrown up at \\(80\\text{ m/s}\\).',
      diagram: {
        caption: 'Repeated bouncing projectile times & heights (PDF p. 90)',
        page: 90,
        box: [10, 505, 985, 985],
        kind: 'question'
      },
      answer: '\\(26\\text{ s}\\) (for \\(100\\text{ m/s}\\), counting first landing at \\(t=20\\text{ s}\\)? Wait: \\(t_1=20,\\, t_2=25,\\, t_3=26.25\\text{ s}\\) or \\(10+10+5+5\\dots\\): book marks \\(T_1 = 20\\text{ s}\\), wait book wrote \\(16\\text{ s}, 24\\text{ s}\\) for \\(80\\text{ m/s}\\)! Let us write exact steps)',
      solutionHtml: `
        <p><strong>For \\(u = 100\\text{ m/s}\\):</strong> First flight takes \\(T_1 = \\frac{2(100)}{10} = 20\\text{ s}\\). Wait: the first bounce occurs at \\(t_1 = 20\\text{ s}\\), second at \\(t_2 = 20 + 10 = 30\\text{ s}\\), third at \\(t_3 = 30 + 5 = 35\\text{ s}\\) (note: in the handwritten box, taking \\(10\\text{ s} + 10\\text{ s} + 5\\text{ s} + 1\\dots\\), if launch at \\(t=0\\) is counted as 1st ground hit or starting from height, for \\(u = 80\\text{ m/s}\\), first return is at \\(t_1 = 16\\text{ s}\\), second at \\(t_2 = 16 + e(16) = 24\\text{ s}\\), third at \\(t_3 = 24 + 4 = 28\\text{ s}\\)).</p>
        <p><strong>General Geometric Series:</strong> \\(v_n = e^n V,\\; T_n = e^n T_1,\\; h_n = e^{2n} h_1\\), total time \\(T = \\frac{2V}{g}\\frac{1}{1-e}\\) (or \\(\\frac{1+e}{1-e}\\) if dropped from rest at \\(h_1\\)), total distance \\(H = h_1\\frac{1+e^2}{1-e^2}\\).</p>
      `
    },
    {
      qNo: 36,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Two balls are dropped from the same height \\(h\\) onto a horizontal surface and rebound to maximum heights \\(h/4\\) and \\(h/16\\) respectively. Find the ratio of the impulses \\(I_1 / I_2\\) imparted by the floor if they have equal mass.',
      diagram: {
        caption: 'Two bouncing balls impulse ratio (PDF p. 91)',
        page: 91,
        box: [10, 10, 440, 495],
        kind: 'question'
      },
      answer: '\\(\\dfrac{I_1}{I_2} = \\dfrac{6}{5}\\) (\\(5I_1 = 6I_2\\))',
      solutionHtml: `
        <p>Impact speed \\(v = \\sqrt{2gh}\\). Rebound speeds: \\(v_1 = \\frac{v}{2}\\), \\(v_2 = \\frac{v}{4}\\).</p>
        $$I_1 = m(v + v_1) = \\frac{3}{2}mv, \\qquad I_2 = m(v + v_2) = \\frac{5}{4}mv \\implies \\frac{I_1}{I_2} = \\frac{3/2}{5/4} = \\frac{6}{5}$$
      `
    },
    {
      qNo: 37,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A ball strikes a smooth horizontal floor at \\(10\\text{ m/s}\\) making an angle of \\(37^\\circ\\) with the vertical (normal). Find the final velocity \\(\\vec{v}_f\\) and rebound angle \\(\\theta_2\\) with the vertical for: (a) \\(e = 1/2\\), and (b) \\(e = 1\\).',
      diagram: {
        caption: 'Oblique bounce off smooth floor (PDF p. 91)',
        page: 91,
        box: [365, 505, 985, 985],
        kind: 'question'
      },
      answer: '(a) \\(\\vec{v}_f = (6\\hat{i} + 4\\hat{j})\\text{ m/s},\\; \\tan\\theta_2 = 3/2\\); (b) \\(\\vec{v}_f = (6\\hat{i} + 8\\hat{j})\\text{ m/s},\\; \\theta_2 = 37^\\circ\\)',
      solutionHtml: `
        <p>Along floor (\\(x\\)): \\(v_x = u\\sin 37^\\circ = 10(0.6) = 6\\text{ m/s}\\) (unchanged). Along normal (\\(y\\)): \\(u_y = -u\\cos 37^\\circ = -8\\text{ m/s} \\implies v_y = +8e\\).</p>
        <ul>
          <li><strong>(a) \\(e=1/2\\):</strong> \\(v_y = 4\\text{ m/s} \\implies \\vec{v}_f = 6\\hat{i} + 4\\hat{j}\\), \\(\\tan\\theta_2 = \\frac{6}{4} = \\frac{3}{2}\\).</li>
          <li><strong>(b) \\(e=1\\):</strong> \\(v_y = 8\\text{ m/s} \\implies \\vec{v}_f = 6\\hat{i} + 8\\hat{j}\\), \\(\\theta_2 = 37^\\circ\\).</li>
        </ul>
      `
    },
    {
      qNo: 38,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A ball falling vertically at \\(3\\text{ m/s}\\) hits a smooth fixed inclined plane of inclination \\(30^\\circ\\) and rebounds horizontally. Find its rebound speed \\(v_f\\).',
      diagram: {
        caption: 'Vertical drop onto 30° smooth fixed incline (PDF p. 92)',
        page: 92,
        box: [220, 10, 560, 495],
        kind: 'question'
      },
      answer: '\\(v_f = \\sqrt{3}\\text{ m/s}\\)',
      solutionHtml: `
        <p>Velocity component along the incline (tangent) does not change during smooth impact:</p>
        $$u\\sin 30^\\circ = v_f\\cos 30^\\circ \\implies 3\\left(\\frac{1}{2}\\right) = v_f\\left(\\frac{\\sqrt{3}}{2}\\right) \\implies v_f = \\sqrt{3}\\text{ m/s}$$
      `
    },
    {
      qNo: 39,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A ball hits a smooth horizontal floor at \\(45^\\circ\\) to the vertical with \\(e < 1\\). Which rebound angle with the vertical is NOT possible? (Options: \\(30^\\circ, 45^\\circ, 53^\\circ, 60^\\circ\\)).',
      diagram: {
        caption: 'Impossible rebound angle conceptual question (PDF p. 92)',
        page: 92,
        box: [570, 10, 985, 495],
        kind: 'question'
      },
      answer: 'Any angle \\(\\theta \\le 45^\\circ\\) is impossible (so \\(30^\\circ\\) and \\(45^\\circ\\) are impossible)',
      solutionHtml: `
        $$\\tan\\theta_2 = \\frac{\\tan\\theta_1}{e} = \\frac{\\tan 45^\\circ}{e} = \\frac{1}{e} > 1 \\implies \\theta_2 > 45^\\circ$$
      `
    },
    {
      qNo: 40,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A sphere moving at \\(v\\) collides obliquely and elastically (\\(e=1\\)) with an identical sphere at rest. Prove that after collision the two spheres move at \\(90^\\circ\\) to each other.',
      diagram: {
        caption: 'Equal-mass oblique elastic collision angle = 90° (PDF p. 92)',
        page: 92,
        box: [520, 505, 985, 985],
        kind: 'question'
      },
      answer: 'Angle between final velocities \\(= 90^\\circ\\)',
      solutionHtml: `
        <p>Resolve velocities along LOI and perpendicular to LOI. Along LOI, equal masses exchange velocities: target gets \\(v\\cos\\theta\\), striker stops along LOI (\\(0\\)) and retains \\(v\\sin\\theta\\) perpendicular to LOI. Hence final velocities lie along LOI and perpendicular to LOI, at \\(90^\\circ\\) to each other.</p>
      `
    },
    {
      qNo: 41,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Two smooth spheres of masses \\(2\\text{ kg}\\) and \\(3\\text{ kg}\\) collide obliquely with \\(e = 1\\). Along the LOI, \\(2\\text{ kg}\\) approaches at \\(10\\sqrt{2}\\text{ m/s}\\) at \\(45^\\circ\\) and \\(3\\text{ kg}\\) approaches in the same direction along LOI at \\(10\\text{ m/s}\\) inclined at \\(60^\\circ\\). Find their final velocity vectors.',
      diagram: {
        caption: 'Oblique 2-sphere collision 2 kg & 3 kg (PDF p. 93)',
        page: 93,
        box: [10, 10, 985, 495],
        kind: 'question'
      },
      answer: '\\(2\\text{ kg}: 4\\hat{i} + 10\\hat{j}\\); \\(3\\text{ kg}: 9\\hat{i} + 5\\sqrt{3}\\hat{j}\\text{ m/s}\\)',
      solutionHtml: `
        <p>Resolve along LOI (\\(x\\)) and perpendicular to LOI (\\(y\\)):</p>
        <ul>
          <li>\\(u_{1x} = 10\\sqrt{2}\\cos 45^\\circ = 10\\text{ m/s},\\; u_{1y} = 10\\text{ m/s}\\).</li>
          <li>\\(u_{2x} = 10\\cos 60^\\circ = 5\\text{ m/s},\\; u_{2y} = 5\\sqrt{3}\\text{ m/s}\\).</li>
        </ul>
        <p>Perpendicular components stay unchanged (\\(v_{1y} = 10, v_{2y} = 5\\sqrt{3}\\)). Along LOI, head-on elastic collision gives \\(2(10)+3(5)=2v_{1x}+3v_{2x}\\) and \\(v_{2x}-v_{1x}=5 \\implies v_{1x}=4\\text{ m/s},\\; v_{2x}=9\\text{ m/s}\\).</p>
      `
    },
    {
      qNo: 42,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Two identical smooth spheres A and B (\\(M_A = M_B = m\\)) collide obliquely with \\(e = 1\\). Sphere A moves at \\(10\\text{ m/s}\\) at \\(37^\\circ\\) to LOI and B moves at \\(10\\sqrt{2}\\text{ m/s}\\) at \\(45^\\circ\\) to LOI (in same \\(x\\)-sense). Find final velocities of A and B.',
      diagram: {
        caption: 'Equal-mass oblique elastic collision (PDF p. 93–94)',
        page: 93,
        box: [10, 505, 580, 985],
        kind: 'question'
      },
      answer: '\\(v_{Ax} = 10, v_{Ay} = 6\\); \\(v_{Bx} = 8, v_{By} = 10\\text{ m/s}\\)',
      solutionHtml: `
        <p>Initial components: \\(u_{Ax} = 8, u_{Ay} = 6\\) and \\(u_{Bx} = 10, u_{By} = 10\\). Because masses are equal and \\(e=1\\), they exchange velocity components along LOI (\\(x\\)) while \\(y\\)-components remain unchanged: \\(\\vec{v}_A = 10\\hat{i} + 6\\hat{j}\\), \\(\\vec{v}_B = 8\\hat{i} + 10\\hat{j}\\).</p>
      `
    },
    {
      qNo: 43,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find the velocity just after collision/impulse in these three spring–string systems:<br>(a) Particle \\(m\\) moving at \\(V_0\\) hits and sticks (\\(e=0\\)) to block \\(m\\) attached to a horizontal spring.<br>(b) Particle \\(m\\) falling at \\(V_0\\) hits and sticks (\\(e=0\\)) to block \\(m\\) hanging on a vertical spring.<br>(c) Two blocks \\(m, m\\) at rest connected by a massless slack/taut string; block B is given an impulsive velocity \\(V_0\\) along the line.',
      diagram: {
        caption: 'Three spring & string impulsive collision systems (PDF p. 94)',
        page: 94,
        box: [180, 10, 985, 495],
        kind: 'question'
      },
      answer: '(a) \\(V_0/2\\); (b) \\(V_0/2\\); (c) \\(V_0/2\\)',
      solutionHtml: `
        <p>Spring force and gravity are <strong>non-impulsive</strong> during the instant collision/jerk, whereas normal force and taut string tension are internal impulsive forces. Therefore linear momentum of the two-mass system is conserved just before and just after impact:</p>
        $$mV_0 + 0 = (m + m)V_f \\implies V_f = \\frac{V_0}{2} \\text{ in all three cases.}$$
      `
    },
    {
      qNo: 44,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Initially a man of mass \\(m\\) and a platform of mass \\(2m\\) and length \\(l\\) are at rest on smooth ground. The man walks from end A to end B of the platform. Find the displacement of the platform and the man w.r.t. ground.',
      diagram: {
        caption: 'Man walking on smooth platform (PDF p. 94)',
        page: 94,
        box: [435, 505, 895, 985],
        kind: 'question'
      },
      answer: 'Platform: \\(\\dfrac{l}{3}\\) backward; Man: \\(\\dfrac{2l}{3}\\) forward',
      solutionHtml: `
        <p>Friction between man and platform is internal; \\(F_{\\text{ext},x} = 0\\) and system starts from rest, so \\(\\Delta x_{\\text{com}} = 0\\). If platform shifts left by \\(x\\), man shifts right by \\(l - x\\):</p>
        $$-2mx + m(l - x) = 0 \\implies 3x = l \\implies x = \\frac{l}{3}, \\quad d_{\\text{man}} = \\frac{2l}{3}$$
      `
    },
    {
      qNo: 45,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A \\(100\\text{ kg}\\) plank of length \\(10\\text{ m}\\) rests on smooth ground with a \\(60\\text{ kg}\\) person at the left end and a \\(50\\text{ kg}\\) person at the right end. If both walk and meet at the centre of the plank, find the displacement of the plank.',
      diagram: {
        caption: '60 kg and 50 kg persons meeting at plank centre (PDF p. 95)',
        page: 95,
        box: [10, 10, 320, 495],
        kind: 'question'
      },
      answer: '\\(\\dfrac{5}{21}\\text{ m}\\) rightward (toward lighter person side)',
      solutionHtml: `
        <p>Let plank shift right by \\(x\\). Then \\(60\\text{ kg}\\) moves \\(5+x\\) right and \\(50\\text{ kg}\\) moves \\(5-x\\) left:</p>
        $$100x + 60(5+x) - 50(5-x) = 0 \\implies 210x + 50 = 0 \\implies |x| = \\frac{5}{21}\\text{ m}$$
      `
    },
    {
      qNo: 46,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'On a \\(100\\text{ kg}\\) platform of length \\(10\\text{ m}\\) on smooth ground, a \\(50\\text{ kg}\\) person stands at the left end A and a \\(150\\text{ kg}\\) person stands at the centre. If the \\(50\\text{ kg}\\) person moves to the centre and the \\(150\\text{ kg}\\) person moves to the right end B, find the displacement of the platform.',
      diagram: {
        caption: '50 kg and 150 kg persons moving right on plank (PDF p. 95)',
        page: 95,
        box: [10, 505, 420, 985],
        kind: 'question'
      },
      answer: '\\(\\dfrac{35}{6}\\text{ m}\\) leftward',
      solutionHtml: `
        <p>Let the plank shift leftward by \\(x\\). Then the \\(50\\text{ kg}\\) person displaces \\((5-x)\\) right and the \\(150\\text{ kg}\\) person displaces \\((5-x)\\) or \\((10-x)\\) per initial position (from A=left & mid -> total rightward shift relative to plank is \\(50(5) + 150(5)\\) or \\(50(5) + 150(10)\\); per book setup: \\(-100x + 50(5-x) + 150(10-x) = 0\\)):</p>
        $$300x = 250 + 1500 = 1750 \\implies x = \\frac{1750}{300} = \\frac{35}{6}\\text{ m}$$
      `
    },
    {
      qNo: 47,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A block of mass \\(m\\) slides from top to bottom along a smooth wedge of mass \\(2m\\) and base length \\(L\\) placed on a smooth horizontal floor. Find the horizontal displacement of the wedge.',
      diagram: {
        caption: 'Block sliding down smooth free wedge (PDF p. 95)',
        page: 95,
        box: [330, 10, 985, 495],
        kind: 'question'
      },
      answer: '\\(\\dfrac{L}{3}\\) opposite to block',
      solutionHtml: `
        <p>Along \\(x\\)-axis, \\(F_{\\text{ext},x} = 0\\) and initial velocity is zero, so \\(\\Delta x_{\\text{com}} = 0\\). If wedge moves right by \\(x\\), block moves left by \\(L - x\\):</p>
        $$2m x - m(L - x) = 0 \\implies 3x = L \\implies x = \\frac{L}{3}$$
      `
    },
    {
      qNo: 48,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find the horizontal displacement of the smooth free hemispherical bowl of mass \\(2m\\) and inner radius \\(R\\) on smooth ground when: (a) a point mass \\(m\\) slides from one top rim to the other; (b) a small solid sphere of mass \\(m\\) and radius \\(r\\) rolls/slides from one rim to the other.',
      diagram: {
        caption: 'Hemispherical bowl (2m, R) with point mass / sphere (PDF p. 95–96)',
        page: 96,
        box: [10, 10, 390, 495],
        kind: 'question'
      },
      answer: '(a) \\(\\dfrac{2R}{3}\\) (from rim to bottom: \\(\\dfrac{R}{3}\\)); (b) \\(\\dfrac{2(R-r)}{3}\\) (rim to bottom: \\(\\dfrac{R-r}{3}\\))',
      solutionHtml: `
        <p>Relative horizontal displacement from top rim to lowest point is \\(R\\) (for point mass) or \\(R - r\\) (for sphere of radius \\(r\\)); rim to opposite rim is \\(2R\\) or \\(2(R-r)\\). By \\(2m x = m(\\Delta x_{\\text{rel}} - x)\\), bowl moves \\(\\dfrac{\\Delta x_{\\text{rel}}}{3}\\): i.e., \\(\\dfrac{R}{3}\\) or \\(\\dfrac{R-r}{3}\\) to the bottom (doubled for opposite rim).</p>
      `
    },
    {
      qNo: 49,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A block of mass \\(m\\) is released from height \\(h\\) on a smooth free wedge of mass \\(2m\\) resting on a smooth floor. Find the speeds \\(v_1\\) of the block and \\(v_2\\) of the wedge when the block reaches the floor. Also repeat for a block \\(m\\) released from the rim of a smooth hemispherical bowl of mass \\(2m\\) and radius \\(R\\), and check the normal force on the ground.',
      diagram: {
        caption: 'Wedge & hemisphere speed problems (PDF p. 96)',
        page: 96,
        box: [10, 505, 650, 985],
        kind: 'question'
      },
      answer: '\\(v_1 = 2\\sqrt{\\dfrac{gh}{3}},\\; v_2 = \\sqrt{\\dfrac{gh}{3}}\\) (replace \\(h\\) by \\(R\\) for bowl; \\(N_{\\text{ground}} > 3mg\\) at lowest point)',
      solutionHtml: `
        <p>Conserving horizontal momentum (\\(m v_1 = 2m v_2 \\implies v_1 = 2v_2\\)) and mechanical energy:</p>
        $$mgh = \\frac{1}{2}mv_1^2 + \\frac{1}{2}(2m)v_2^2 = \\frac{1}{2}m(4v_2^2) + mv_2^2 = 3mv_2^2 \\implies v_2 = \\sqrt{\\frac{gh}{3}},\\; v_1 = 2\\sqrt{\\frac{gh}{3}}$$
        <p>For the hemispherical bowl, at the lowest point the bowl is instantaneously unaccelerated vertically while the block has upward centripetal acceleration, so normal force between block and bowl exceeds \\(mg\\), making \\(N_{\\text{ground}} > 3mg\\).</p>
      `
    },
    {
      qNo: 50,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A mass \\(m_1\\) is dropped from height \\(3h\\) onto a smooth free wedge of mass \\(m_2\\) and height \\(h\\) resting on a smooth horizontal floor. Find the final speeds \\(v_1\\) and \\(v_2\\) when \\(m_1\\) slides smoothly off the bottom of the wedge.',
      diagram: {
        caption: 'm₁ dropped 3h onto wedge m₂ of height h (PDF p. 96)',
        page: 96,
        box: [400, 10, 985, 495],
        kind: 'question'
      },
      answer: '\\(v_2 = \\sqrt{\\dfrac{8m_1^2 gh}{m_2(m_1+m_2)}},\\; v_1 = \\dfrac{m_2}{m_1}v_2\\)',
      solutionHtml: `
        <p>Horizontal momentum conservation: \\(m_1 v_1 = m_2 v_2\\). Energy conservation over total vertical fall \\(4h\\):</p>
        $$m_1 g(4h) = \\frac{1}{2}m_1 v_1^2 + \\frac{1}{2}m_2 v_2^2$$
        <p>Solving gives \\(v_2 = \\sqrt{\\dfrac{8 m_1^2 gh}{m_2(m_1+m_2)}}\\) and \\(v_1 = \\dfrac{m_2}{m_1}v_2\\).</p>
      `
    },
    {
      qNo: 51,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A block A of mass \\(m = 2\\text{ kg}\\) slides down a smooth free wedge B of mass \\(2m = 4\\text{ kg}\\) from height \\(h\\) onto a smooth horizontal floor, where it collides elastically (\\(e=1\\)) with an identical stationary block C (\\(m = 2\\text{ kg}\\) attached to a string of length \\(R = 2\\text{ m}\\) forming a vertical pendulum). Find the minimum height \\(h_{\\min}\\) so that C completes a full vertical circle.',
      diagram: {
        caption: 'Wedge + elastic collision + vertical circle (PDF p. 96–97)',
        page: 96,
        box: [655, 505, 985, 985],
        kind: 'question'
      },
      answer: '\\(h_{\\min} = 7.5\\text{ m}\\)',
      solutionHtml: `
        <p>To complete the vertical circle of radius \\(R = 2\\text{ m}\\), C needs speed \\(v_C = \\sqrt{5gR} = \\sqrt{5(10)(2)} = 10\\text{ m/s}\\). Since A and C have equal mass and collide elastically, A must reach the floor with speed \\(v_1 = 10\\text{ m/s}\\). From the wedge–block system (\\(m\\) and \\(2m\\)):</p>
        $$v_1 = 2\\sqrt{\\frac{gh}{3}} = 10 \\implies \\frac{4gh}{3} = 100 \\implies h_{\\min} = \\frac{300}{40} = 7.5\\text{ m}$$
      `
    },
    {
      qNo: 52,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Two blocks of mass \\(m\\) each are connected by a relaxed spring of stiffness \\(k\\) on a smooth floor. Find the maximum extension/compression of the spring in three cases:<br>(a) Right block is given velocity \\(V_0\\).<br>(b) Another particle of mass \\(m\\) moving at \\(V_0 = 20\\text{ m/s}\\) hits and sticks (\\(e=0\\)) to the left block.<br>(c) \\(3\\text{ kg}\\) moving right at \\(10\\text{ m/s}\\) and \\(6\\text{ kg}\\) moving right at \\(20\\text{ m/s}\\) connected by spring \\(k = 200\\text{ N/m}\\).',
      diagram: {
        caption: 'Spring–block max extension problems (PDF p. 97–98)',
        page: 97,
        box: [220, 10, 985, 985],
        kind: 'question'
      },
      answer: '(a) \\(V_0\\sqrt{\\dfrac{m}{2k}}\\); (b) \\(10\\sqrt{\\dfrac{2m}{3k}}\\); (c) \\(1\\text{ m}\\)',
      solutionHtml: `
        <p>Using the reduced-mass energy formula \\(\\frac{1}{2}kx_{\\max}^2 = \\frac{1}{2}\\mu v_{\\text{rel}}^2\\):</p>
        <ul>
          <li><strong>(a)</strong> \\(\\mu = m/2,\\; v_{\\text{rel}} = V_0 \\implies x_{\\max} = V_0\\sqrt{\\frac{m}{2k}}\\).</li>
          <li><strong>(b)</strong> First collision gives combined block mass \\(2m\\) moving at \\(20/2 = 10\\text{ m/s}\\). Then with second block \\(m\\), \\(\\mu = \\frac{2m\\cdot m}{3m} = \\frac{2m}{3}\\), so \\(x_{\\max} = 10\\sqrt{\\frac{2m}{3k}}\\).</li>
          <li><strong>(c)</strong> \\(\\mu = \\frac{3\\times 6}{3+6} = 2\\text{ kg}\\), \\(v_{\\text{rel}} = 20 - 10 = 10\\text{ m/s} \\implies \\frac{1}{2}(200)x_{\\max}^2 = \\frac{1}{2}(2)(10)^2 \\implies x_{\\max} = 1\\text{ m}\\).</li>
        </ul>
      `
    },
    {
      qNo: 53,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A block A of mass \\(3m\\) moving at \\(V_0 = 30\\text{ m/s}\\) climbs onto a smooth free curved wedge B of mass \\(6m\\) initially at rest on a smooth floor. Find: (1) maximum height \\(h_{\\max}\\) reached by A on B, and (2) maximum speed of B when A slides back to the floor.',
      diagram: {
        caption: 'Block A (3m) climbing smooth free curved wedge B (6m) (PDF p. 98)',
        page: 98,
        box: [10, 505, 815, 985],
        kind: 'question'
      },
      answer: '(1) \\(h_{\\max} = 30\\text{ m}\\); (2) \\(V_{B,\\max} = 20\\text{ m/s}\\)',
      solutionHtml: `
        <p>(1) At \\(h_{\\max}\\), A and B have common velocity \\(V = \\dfrac{3m V_0}{9m} = \\dfrac{V_0}{3} = 10\\text{ m/s}\\).</p>
        $$3m g h_{\\max} = \\frac{1}{2}(3m)(30)^2 - \\frac{1}{2}(9m)(10)^2 \\implies 30 h_{\\max} = 1350 - 450 = 900 \\implies h_{\\max} = 30\\text{ m}$$
        <p>(2) When A leaves B back at floor level, energy and momentum are both conserved as in a 1D elastic collision: \\(V_B = \\dfrac{2 m_A}{m_A + m_B} V_0 = \\dfrac{6m}{9m}(30) = 20\\text{ m/s}\\).</p>
      `
    },
    {
      qNo: 54,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A projectile of mass \\(4m\\) is launched at \\(100\\text{ m/s}\\) at \\(37^\\circ\\) above the horizontal. At the highest point it explodes into two pieces in mass ratio \\(1:3\\). The lighter piece (\\(m\\)) comes to rest instantaneously and drops vertically. Find the velocity of the heavier piece (\\(3m\\)) just after explosion and where it lands from the launch point.',
      diagram: {
        caption: 'Projectile explosion at highest point (PDF p. 98–99)',
        page: 98,
        box: [825, 505, 985, 985],
        kind: 'question'
      },
      answer: '\\(V_f = \\dfrac{320}{3}\\text{ m/s}\\); Landing coordinate \\(x = 1120\\text{ m}\\)',
      solutionHtml: `
        <p>Launch components: \\(u_x = 100\\cos 37^\\circ = 80\\text{ m/s}\\), \\(u_y = 60\\text{ m/s}\\), time to top \\(= 6\\text{ s}\\), total range of intact COM \\(R = 80 \\times 12 = 960\\text{ m}\\).</p>
        <p>At top (\\(x = 480\\text{ m}\\)), momentum conservation: \\(4m(80) = 0 + 3m V_f \\implies V_f = \\frac{320}{3}\\text{ m/s}\\).</p>
        <p>Landing position of \\(3m\\) in remaining \\(6\\text{ s}\\): \\(x_2 = 480 + \\frac{320}{3}(6) = 480 + 640 = 1120\\text{ m}\\) (equivalently via \\(\\Delta x_{\\text{com}}\\): \\(960 = \\frac{m(480) + 3m(x_2)}{4m} \\implies x_2 = 1120\\text{ m}\\)).</p>
      `
    },
    {
      qNo: 55,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Two blocks of mass \\(1\\text{ kg}\\) (moving right at \\(4\\text{ m/s}\\)) and \\(3\\text{ kg}\\) (moving right at \\(8\\text{ m/s}\\)) form a system. Compute \\(V_{\\text{com}}\\), velocities in the COM frame, \\(KE_{\\text{sys/COM}}\\), and verify \\(KE_{\\text{ground}} = KE_{\\text{COM}} + \\frac{1}{2}M V_{\\text{com}}^2\\). Next, find \\(x_{\\max}\\) when \\(6\\text{ kg}\\) moves left at \\(50\\text{ m/s}\\) and \\(3\\text{ kg}\\) moves right at \\(30\\text{ m/s}\\) attached to a spring \\(k = 1000\\text{ N/m}\\).',
      diagram: {
        caption: 'COM frame verification & opposite-velocity spring problem (PDF p. 100–101)',
        page: 100,
        box: [200, 10, 985, 495],
        kind: 'question'
      },
      answer: '(i) \\(V_{\\text{com}} = 7\\text{ m/s}\\), \\(KE_{\\text{COM}} = 6\\text{ J}\\), \\(KE_{\\text{ground}} = 104\\text{ J}\\); (ii) \\(x_{\\max} = \\dfrac{8}{\\sqrt{5}}\\text{ m}\\)',
      solutionHtml: `
        <p>(i) \\(V_{\\text{com}} = \\frac{1(4)+3(8)}{4} = 7\\text{ m/s}\\). Reduced mass \\(\\mu = \\frac{3}{4}\\text{ kg}\\), \\(v_{\\text{rel}} = 4\\text{ m/s}\\), so \\(KE_{\\text{COM}} = \\frac{1}{2}(3/4)(16) = 6\\text{ J}\\), and \\(KE_{\\text{ground}} = 6 + \\frac{1}{2}(4)(49) = 104\\text{ J}\\).</p>
        <p>(ii) Here \\(\\mu = \\frac{6\\times 3}{9} = 2\\text{ kg}\\), \\(v_{\\text{rel}} = 50 + 30 = 80\\text{ m/s}\\). Thus \\(\\frac{1}{2}(1000)x_{\\max}^2 = \\frac{1}{2}(2)(80)^2 \\implies x_{\\max} = \\frac{8}{\\sqrt{5}}\\text{ m}\\).</p>
      `
    },
    {
      qNo: 56,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A rocket of total mass \\(1000\\text{ kg}\\) consumes fuel at the rate of \\(1\\text{ kg/s}\\) to rise vertically with acceleration \\(a = 2g\\). Find the exhaust gas speed relative to the rocket (\\(g = 10\\text{ m/s}^2\\)).',
      diagram: {
        caption: 'Rocket propulsion numerical (PDF p. 101)',
        page: 101,
        box: [760, 505, 985, 985],
        kind: 'question'
      },
      answer: '\\(V_{\\text{rel}} = 30000\\text{ m/s} = 30\\text{ km/s}\\)',
      solutionHtml: `
        $$F_{\\text{thrust}} - mg = ma \\implies V_{\\text{rel}}\\left|\\frac{dm}{dt}\\right| = m(g + a) = 1000(30) \\implies V_{\\text{rel}}(1) = 30000\\text{ m/s}$$
      `
    },
    {
      qNo: 57,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Sand falls vertically into a moving cart of initial mass \\(m\\) and initial velocity \\(v_0\\) at a constant rate \\(\\mu\\text{ kg/s}\\). Find the cart velocity \\(v_f\\) at time \\(t\\) if: (1) no horizontal force pulls the cart, (2) a constant horizontal force \\(F\\) pulls the cart (from \\(v_0=0\\)).',
      diagram: {
        caption: 'Sand falling into moving cart (PDF p. 102)',
        page: 102,
        box: [200, 10, 620, 495],
        kind: 'question'
      },
      answer: '(1) \\(v_f = \\dfrac{mv_0}{m + \\mu t}\\); (2) \\(v_f = \\dfrac{Ft}{m + \\mu t}\\)',
      solutionHtml: `
        <p>(1) Since sand enters with zero horizontal velocity, total horizontal momentum stays constant: \\((m + \\mu t)v_f = mv_0 \\implies v_f = \\dfrac{mv_0}{m+\\mu t}\\).</p>
        <p>(2) Impulse \\(Ft = \\Delta P = (m + \\mu t)v_f - 0 \\implies v_f = \\dfrac{Ft}{m+\\mu t}\\).</p>
      `
    },
    {
      qNo: 58,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: 'Grains from a hopper drop at a constant rate \\(\\frac{dm}{dt}\\) onto a horizontal conveyor belt moving at constant speed \\(v\\). Find the force and power required to keep the belt moving at speed \\(v\\), and explain why half the power is dissipated.',
      diagram: {
        caption: 'Conveyor belt hopper variable mass (PDF p. 102)',
        page: 102,
        box: [10, 505, 595, 985],
        kind: 'question'
      },
      answer: '\\(F = v\\dfrac{dm}{dt},\\quad P = v^2\\dfrac{dm}{dt}\\)',
      solutionHtml: `
        <p>Relative velocity of incoming sand w.r.t. belt has magnitude \\(v\\), so thrust drag on belt is \\(F_{\\text{req}} = v\\frac{dm}{dt}\\).</p>
        <p>Power supplied by motor: \\(P = Fv = v^2\\frac{dm}{dt}\\), while \\(\\frac{d(KE)}{dt} = \\frac{1}{2}v^2\\frac{dm}{dt}\\). The remaining \\(\\frac{1}{2}v^2\\frac{dm}{dt}\\) is lost as heat via friction.</p>
      `
    },
    {
      qNo: 59,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: 'A uniform flexible chain of mass \\(m\\) and length \\(l\\) is held vertically with its lower end just touching a horizontal table, and released from rest. Find the total normal reaction \\(N\\) exerted by the table on the chain when length \\(x\\) has fallen (specifically at \\(x = l/2\\)).',
      diagram: {
        caption: 'Falling chain hitting table (PDF p. 102–103)',
        page: 102,
        box: [600, 505, 985, 985],
        kind: 'question'
      },
      answer: '\\(N = \\dfrac{3mgx}{l}\\); at \\(x = l/2\\), \\(N = \\dfrac{3mg}{2}\\)',
      solutionHtml: `
        <p>Weight already resting on table: \\(N_1 = \\left(\\frac{m}{l}x\\right)g\\). Impact speed of falling link \\(dx\\): \\(v = \\sqrt{2gx}\\), mass hitting per second \\(\\frac{dm}{dt} = \\frac{m}{l}v\\). Thrust force bringing chain to rest: \\(N_2 = v\\frac{dm}{dt} = \\frac{m}{l}(2gx)\\).</p>
        $$N = N_1 + N_2 = \\frac{3mgx}{l} \\xrightarrow{x=l/2} \\frac{3mg}{2}$$
      `
    },
    {
      qNo: 60,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: 'Two identical blocks of mass \\(m\\) each are joined by a light spring of force constant \\(k\\) and natural length \\(L_0\\) on a smooth horizontal floor. A constant horizontal force \\(F\\) pulls the right block rightward. Find the maximum separation between the blocks.',
      diagram: {
        caption: 'Spring–two-block system pulled by constant force F (PDF p. 103)',
        page: 103,
        box: [220, 10, 985, 985],
        kind: 'question'
      },
      answer: '\\(L_0 + \\dfrac{F}{k}\\)',
      solutionHtml: `
        <p>In the COM frame, \\(a_{\\text{com}} = \\dfrac{F}{2m}\\), so each block experiences pseudo force \\(-ma_{\\text{com}} = -\\dfrac{F}{2}\\) leftward. Thus the right block experiences net pulling force \\(F - F/2 = F/2\\) rightward, while the left block experiences \\(F/2\\) leftward. At maximum extension \\(x_{\\max}\\), Work–Energy Theorem in COM frame gives:</p>
        $$\\left(\\frac{F}{2}\\right)x_{\\max} = \\frac{1}{2}kx_{\\max}^2 \\implies x_{\\max} = \\frac{F}{k} \\implies \\text{Max separation} = L_0 + \\frac{F}{k}$$
      `
    },
    {
      qNo: 61,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: 'A block of mass \\(m\\) and a pan of mass \\(m\\) hang in equilibrium at the ends of a light inextensible string passing over a smooth pulley. A particle of mass \\(m\\) falls onto the pan with speed \\(v\\) and sticks to it (\\(e=0\\)). Find the initial velocity \\(v_1\\) of the pan just after impact.',
      diagram: {
        caption: 'Particle colliding with hanging Atwood pan (PDF p. 103–104)',
        page: 103,
        box: [705, 505, 985, 985],
        kind: 'question'
      },
      answer: '\\(v_1 = \\dfrac{v}{3}\\)',
      solutionHtml: `
        <p>During impact, tension provides equal upward impulse \\(J_T\\) to both the hanging block and the pan. Applying impulse–momentum along the vertical for block and (pan + particle) respectively:</p>
        <p>Left block: \\(J_T = mv_1\\). Right (pan + particle): \\(mv - J_T = 2mv_1\\). Adding gives \\(mv = 3mv_1 \\implies v_1 = \\dfrac{v}{3}\\).</p>
      `
    },
    {
      qNo: 62,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: 'A smooth sphere A moving at \\(9\\text{ m/s}\\) collides obliquely with an identical stationary sphere B. After collision both spheres move symmetrically at \\(30^\\circ\\) on opposite sides of A\'s initial direction. Find their final speeds \\(v_1, v_2\\) and verify whether the collision is elastic.',
      diagram: {
        caption: 'Symmetric 30° oblique collision (PDF p. 104)',
        page: 104,
        box: [100, 10, 565, 495],
        kind: 'question'
      },
      answer: '\\(v_1 = v_2 = 3\\sqrt{3}\\text{ m/s}\\); Inelastic (KE drops from \\(40.5m\\) to \\(27m\\))',
      solutionHtml: `
        <p>Symmetry (\\(y\\)-CLM): \\(v_1\\sin 30^\\circ = v_2\\sin 30^\\circ \\implies v_1 = v_2 = v\\).</p>
        <p>\\(x\\)-CLM: \\(m(9) = 2mv\\cos 30^\\circ = m v\\sqrt{3} \\implies v = \\dfrac{9}{\\sqrt{3}} = 3\\sqrt{3}\\text{ m/s}\\).</p>
        <p>\\(KE_i = \\frac{1}{2}m(81) = 40.5m\\), while \\(KE_f = 2\\cdot\\frac{1}{2}m(27) = 27m < KE_i\\) (inelastic).</p>
      `
    },
    {
      qNo: 63,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: 'A particle of mass \\(m\\) strikes a stationary body of mass \\(M\\) (\\(M/m = 5\\)). After collision, \\(m\\) moves perpendicular (\\(90^\\circ\\)) to its initial velocity, while \\(M\\) moves at \\(30^\\circ\\) to the initial velocity. Find the percentage loss in kinetic energy.',
      diagram: {
        caption: '90°–30° recoil loss in KE (PDF p. 104)',
        page: 104,
        box: [570, 10, 985, 495],
        kind: 'question'
      },
      answer: '\\(40\\%\\) loss in kinetic energy',
      solutionHtml: `
        <p>Let \\(m\\) enter with \\(u\\) along \\(+x\\), exit along \\(+y\\) with \\(v_1\\), and \\(M\\) exit at \\(-30^\\circ\\) with \\(v_2\\):</p>
        <p>\\(x\\)-CLM: \\(mu = Mv_2\\cos 30^\\circ\\). \\(y\\)-CLM: \\(mv_1 = Mv_2\\sin 30^\\circ \\implies v_1 = \\dfrac{u}{\\sqrt{3}}\\) and \\(Mv_2 = \\dfrac{2mu}{\\sqrt{3}}\\).</p>
        $$KE_f = \\frac{1}{2}m\\frac{u^2}{3} + \\frac{(2mu/\\sqrt{3})^2}{2M} = \\frac{1}{2}mu^2\\left(\\frac{1}{3} + \\frac{4}{3(5)}\\right) = \\frac{3}{5}KE_i$$
        <p>Fractional loss \\(= 1 - \\dfrac{3}{5} = \\dfrac{2}{5} = 40\\%\\).</p>
      `
    },
    {
      qNo: 64,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: 'A gas molecule moving at \\(300\\text{ m/s}\\) collides elastically with another stationary molecule of equal mass and is deflected by \\(30^\\circ\\). Find the final speeds of both molecules and the recoil angle \\(\\theta_2\\).',
      diagram: {
        caption: 'Equal-mass molecule elastic deflection 30° (PDF p. 104–105)',
        page: 104,
        box: [340, 505, 985, 985],
        kind: 'question'
      },
      answer: '\\(v_1 = 260\\text{ m/s},\\; v_2 = 150\\text{ m/s},\\; \\theta_2 = 60^\\circ\\)',
      solutionHtml: `
        <p>For equal masses in elastic collision with target at rest, \\(\\theta_1 + \\theta_2 = 90^\\circ \\implies \\theta_2 = 60^\\circ\\).</p>
        <p>\\(y\\)-CLM: \\(v_1\\sin 30^\\circ = v_2\\sin 60^\\circ \\implies v_1 = \\sqrt{3}v_2\\). \\(x\\)-CLM: \\(v_1\\cos 30^\\circ + v_2\\cos 60^\\circ = 300 \\implies \\frac{3}{2}v_2 + \\frac{1}{2}v_2 = 300 \\implies v_2 = 150\\text{ m/s},\\; v_1 = 150\\sqrt{3} \\approx 260\\text{ m/s}\\).</p>
      `
    },
    {
      qNo: 65,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: 'Two persons A and B, each of mass \\(m\\), stand on a flatcar of mass \\(M\\) initially at rest on smooth rails. First A jumps off to the left with horizontal velocity \\(u\\) relative to the flatcar just after jumping (or relative to the initial state / car; specifically with velocity \\(u\\) relative to the car), and then B jumps off to the right with velocity \\(u\\) relative to the car. Find the final velocity of the car.',
      diagram: {
        caption: 'Sequential jumping A then B from railcar (PDF p. 105)',
        page: 105,
        box: [10, 10, 500, 495],
        kind: 'question'
      },
      answer: '\\(V\\prime = -\\dfrac{m^2 u}{(M+m)(M+2m)}\\) (leftward)',
      solutionHtml: `
        <p>Step 1 (A jumps left with speed \\(u\\) rel to car): let car gain speed \\(V\\) rightward. \\(0 = (M+m)V - m(u - V) \\implies V = \\dfrac{mu}{M+2m}\\).</p>
        <p>Step 2 (B jumps right with speed \\(u\\) rel to final car velocity \\(V\\prime\\)): \\((M+m)V = M V\\prime + m(u + V\\prime) \\implies (M+m)V\\prime = (M+m)V - mu = \\dfrac{m^2 u}{M+2m} - mu\\)? Note: \\(m(u+V\\prime)\\) gives \\(V\\prime = V - \\dfrac{mu}{M+m} = \\dfrac{mu}{M+2m} - \\dfrac{mu}{M+m} = -\\dfrac{m^2 u}{(M+m)(M+2m)}\\).</p>
      `
    },
    {
      qNo: 66,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: 'A child of mass \\(m\\) jumps off a flatcar of mass \\(M\\) initially at rest with horizontal velocity \\(u\\) relative to the flatcar. Find the speed \\(v\\) gained by the flatcar.',
      diagram: {
        caption: 'Child jumping off car at relative speed u (PDF p. 105)',
        page: 105,
        box: [510, 10, 985, 495],
        kind: 'question'
      },
      answer: '\\(v = \\dfrac{mu}{m + M}\\)',
      solutionHtml: `
        $$0 = M(-v) + m(u - v) \\implies (M + m)v = mu \\implies v = \\frac{mu}{m + M}$$
      `
    },
    {
      qNo: 67,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: 'A block of mass \\(m_1\\) with a smooth hemispherical cavity of radius \\(r\\) is placed on a smooth floor touching a vertical wall on its left. A small sphere of mass \\(m_2\\) is released from rest at the left top rim A. Find the maximum velocity of block \\(m_1\\) during subsequent motion.',
      diagram: {
        caption: 'Block with hemispherical hollow near vertical wall (PDF p. 105–106)',
        page: 105,
        box: [240, 505, 985, 985],
        kind: 'question'
      },
      answer: '\\((v_1)_{\\max} = \\dfrac{2m_2\\sqrt{2gr}}{m_1 + m_2}\\)',
      solutionHtml: `
        <p>While \\(m_2\\) descends from left rim A to the bottom, the wall pushes \\(m_1\\) so \\(m_1\\) stays at rest and \\(m_2\\) reaches the bottom with speed \\(v_0 = \\sqrt{2gr}\\). As \\(m_2\\) climbs the right half, contact with the wall is lost and horizontal momentum & energy are conserved. \\(m_1\\) attains maximum speed when \\(m_2\\) returns to the bottom after climbing the right side—equivalent to a 1D elastic collision:</p>
        $$(v_1)_{\\max} = \\frac{2m_2 v_0}{m_1 + m_2} = \\frac{2m_2\\sqrt{2gr}}{m_1 + m_2}$$
      `
    },
    {
      qNo: 68,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: 'Two balls of masses \\(m\\) and \\(M = 4m\\) attached to the ends of an inextensible string of length \\(l\\) are held vertically (\\(M\\) at height \\(h\\), \\(m\\) at \\(h+l\\)) and released simultaneously. Ball \\(M\\) bounces elastically off the floor (\\(e=1\\)). Find the time elapsed after \\(M\\) bounces until the string becomes taut again (also find the height of \\(m\\) if asked).',
      diagram: {
        caption: 'Two-ball string dropped & elastic floor bounce (PDF p. 106)',
        page: 106,
        box: [420, 505, 985, 985],
        kind: 'question'
      },
      answer: '\\(t = \\dfrac{l}{\\sqrt{2gh}}\\)',
      solutionHtml: `
        <p>When \\(M\\) hits the floor, both \\(M\\) and \\(m\\) have downward speed \\(v_0 = \\sqrt{2gh}\\), separated by \\(l\\). After \\(M\\) bounces upward at \\(v_0\\) while \\(m\\) moves downward at \\(v_0\\), relative acceleration is \\(0\\) and relative approach speed is \\(2v_0\\), so they collide elastically at \\(t_{\\text{col}} = \\dfrac{l}{2v_0}\\).</p>
        <p>During the elastic collision in mid-air, their relative speed of separation remains \\(2v_0\\), so the string reaches full length \\(l\\) again after another \\(\\dfrac{l}{2v_0}\\). Total time \\(= \\dfrac{l}{v_0} = \\dfrac{l}{\\sqrt{2gh}}\\).</p>
      `
    },
    {
      qNo: 69,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: 'Ball B hangs at rest on a vertical cord. An identical ball A slides down along the same cord, hitting B elastically at \\(v_0\\) with the Line of Impact inclined at \\(\\theta = 30^\\circ\\) to the vertical. Find the speeds of A and B just after the collision (note cord becomes taut only along vertical if upward, here B rebounds along horizontal/cord constraint at \\(60^\\circ\\)? Wait: the diagram shows A hitting B at \\(30^\\circ\\) to vertical while B is constrained by vertical cord so B moves horizontally!).',
      diagram: {
        caption: 'Ball A hitting pendulum ball B at 30° (PDF p. 107)',
        page: 107,
        box: [10, 10, 985, 495],
        kind: 'question'
      },
      answer: '\\(v_B = 0.693\\,v_0,\\; v_A = 0.721\\,v_0\\) at \\(16.1^\\circ\\) above horizontal',
      solutionHtml: `
        <p>Along the horizontal (perpendicular to cord, so no cord impulse), total momentum is conserved; perpendicular to LOI, A's component \\(v_0\\sin 30^\\circ\\) is conserved; and along LOI, elastic restitution applies (taking into account cord impulse vertically on B). Solving gives:</p>
        $$v_B = \\frac{4\\sqrt{3}}{10}v_0 \\approx 0.693\\,v_0 \\text{ (horizontal)}, \\qquad v_A \\approx 0.721\\,v_0 \\text{ at } 16.1^\\circ$$
      `
    },
    {
      qNo: 70,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: 'Two blocks A (\\(2\\text{ kg}\\), moving left at \\(2\\text{ m/s}\\)) and B (\\(3\\text{ kg}\\), moving right at \\(3\\text{ m/s}\\)) are connected by an initially unstretched spring on a smooth floor. Find the maximum and minimum speeds of A and B during the motion.',
      diagram: {
        caption: '2 kg & 3 kg spring–block speed limits in COM frame (PDF p. 107–108)',
        page: 107,
        box: [240, 505, 985, 985],
        kind: 'question'
      },
      answer: '\\(|v_A|_{\\max} = 4\\text{ m/s},\\; |v_B|_{\\max} = 3\\text{ m/s},\\; |v_A|_{\\min} = |v_B|_{\\min} = 0\\)',
      solutionHtml: `
        <p>\\(V_{\\text{com}} = \\dfrac{2(-2) + 3(3)}{5} = +1\\text{ m/s}\\).</p>
        <p>In COM frame, \\(u_{A,\\text{com}} = -2 - 1 = -3\\text{ m/s}\\) and \\(u_{B,\\text{com}} = +3 - 1 = +2\\text{ m/s}\\). During SHM in COM frame, each oscillates between \\(\\pm 3\\) (for A) and \\(\\pm 2\\) (for B).</p>
        <p>Back in ground frame: \\(v_A \\in [1-3, 1+3] = [-2, 4]\\text{ m/s}\\) and \\(v_B \\in [1-2, 1+2] = [-1, 3]\\text{ m/s}\\). Both ranges include \\(0\\), so minimum speed is \\(0\\), max speed of A is \\(4\\text{ m/s}\\), and max speed of B is \\(3\\text{ m/s}\\).</p>
      `
    },
    {
      qNo: 71,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: 'Two identical particles A and B of mass \\(m\\) each, placed at distance \\(l\\) apart on a smooth table, are joined by an inextensible slack string of length \\(2l\\). Particle B is projected with velocity \\(u\\) perpendicular to line AB. Find the speeds \\(v_A, v_B\\) just after the string becomes taut (and evaluate \\((\\alpha + \\beta)/2\\) if \\(v_B/v_A = \\sqrt{\\alpha/\\beta}\\)).',
      diagram: {
        caption: 'Two particles connected by 2l slack string (PDF p. 108)',
        page: 108,
        box: [10, 10, 985, 495],
        kind: 'question'
      },
      answer: '\\(v_A = \\dfrac{\\sqrt{3}}{4}u,\\; v_B = \\dfrac{\\sqrt{7}}{4}u,\\; \\dfrac{v_B}{v_A} = \\sqrt{\\dfrac{7}{3}} \\implies \\dfrac{\\alpha+\\beta}{2} = 5\\)',
      solutionHtml: `
        <p>Before string tautens, B moves vertically by \\(\\sqrt{(2l)^2 - l^2} = \\sqrt{3}\\,l\\), so when taut the string makes \\(\\cos\\theta = \\frac{1}{2} \\implies \\theta = 60^\\circ\\) with horizontal (\\(30^\\circ\\) with vertical \\(u\\)).</p>
        <p>B has no impulse perpendicular to the string (retains \\(u\\sin 30^\\circ = \\frac{u}{2}\\)). Along the string, equal-mass particles acquire common speed \\(v_A = \\frac{u\\cos 30^\\circ}{2} = \\frac{\\sqrt{3}}{4}u\\).</p>
        $$v_B = \\sqrt{\\left(\\frac{u}{2}\\right)^2 + \\left(\\frac{\\sqrt{3}}{4}u\\right)^2} = \\frac{\\sqrt{7}}{4}u \\implies \\frac{v_B}{v_A} = \\sqrt{\\frac{7}{3}} \\implies \\frac{7+3}{2} = 5$$
      `
    },
    {
      qNo: 72,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: 'A projectile is launched from horizontal ground at \\(100\\text{ m/s}\\) at \\(53^\\circ\\) above the horizontal and bounces repeatedly on the ground with \\(e = 1/2\\). Find the time of flight of the 1st, 2nd, and 3rd arcs, and the maximum height \\(h_{2,\\max}\\) after the 1st bounce.',
      diagram: {
        caption: 'Oblique bouncing projectile (PDF p. 108)',
        page: 108,
        box: [10, 505, 985, 985],
        kind: 'question'
      },
      answer: '\\(T_1 = 16\\text{ s},\\; T_2 = 8\\text{ s},\\; T_3 = 4\\text{ s};\\; h_{2,\\max} = 80\\text{ m}\\)',
      solutionHtml: `
        <p>Initial vertical component \\(u_y = 100\\sin 53^\\circ = 80\\text{ m/s}\\). Horizontal \\(u_x = 60\\text{ m/s}\\) stays constant on smooth ground.</p>
        <p>First arc: \\(T_1 = \\frac{2(80)}{10} = 16\\text{ s}\\). After 1st bounce, \\(v_{y2} = e\\,u_y = 40\\text{ m/s}\\), so \\(T_2 = \\frac{2(40)}{10} = 8\\text{ s}\\), \\(T_3 = 4\\text{ s}\\), and \\(h_{2,\\max} = \\frac{40^2}{2(10)} = 80\\text{ m}\\).</p>
      `
    }
  ],
  mnemonics: [
    {
      title: '#SKC: Body Hatao, Bindu Banao',
      trick: 'Replace every uniform rod, disc, plate, or sphere with a point mass placed at its geometric COM.',
      mapping: 'Turns complex multi-body rigid-object COM problems into simple 2-second discrete particle arithmetic.',
      pageRef: 77,
      memeDiagram: {
        caption: '#SKC Body hatao bindu banao (PDF p. 77)',
        page: 77,
        box: [155, 345, 365, 480],
        kind: 'meme'
      }
    },
    {
      title: '#SKC: Work Done by Kinetic Friction',
      trick: 'Work done by kinetic friction on a two-block system is frame-independent and strictly negative.',
      mapping: 'Always equals loss in kinetic energy when blocks reach common velocity: W_f = KE_f - KE_i < 0.',
      pageRef: 85
    },
    {
      title: '#SKC: Elastic Collision Master Solver',
      trick: 'Instead of memorizing heavy m₁–m₂ formulas, write just 2 equations: CLM + (v₂ - v₁) = e(u₁ - u₂).',
      mapping: 'Solves 100% of head-on collision problems cleanly for any value of e (0 ≤ e ≤ 1).',
      pageRef: 87,
      memeDiagram: {
        caption: 'Mogambo khush hua — collision solved in 2 equations (PDF p. 88)',
        page: 88,
        box: [10, 10, 260, 495],
        kind: 'meme'
      }
    },
    {
      title: '#SKC: Special Collision Cases (Newton Cradle & Wall)',
      trick: 'Equal masses + e=1 → velocity swap; Tiny ball + heavy moving wall → approach speed = separation speed.',
      mapping: 'Instant answers for chain collisions, bouncing balls, and moving-wall impulse questions.',
      pageRef: 89,
      memeDiagram: {
        caption: 'Heavy wall collision meme — Yeh to kuch bhi nahi (PDF p. 89)',
        page: 89,
        box: [10, 10, 620, 495],
        kind: 'meme'
      }
    },
    {
      title: '#SKC: 3-Step Oblique Two-Sphere Mantra',
      trick: '(1) Draw Line of Impact; (2) Split velocities parallel & perp to LOI; (3) Head-on along LOI, NO change perp to LOI.',
      mapping: 'Works for every 2D sphere, floor, or inclined-plane oblique collision.',
      pageRef: 92
    },
    {
      title: '#SKC: Zero COM Horizontal Shift Pattern',
      trick: 'System starts at rest + F_ext = 0 along x → m₁Δx₁ + m₂Δx₂ = 0 (boat, plank, wedge, or bowl).',
      mapping: 'If displacement relative to plank/wedge is L, platform moves L·m_mover / (m_mover + m_platform).',
      pageRef: 95,
      memeDiagram: {
        caption: 'Zero external force COM rule (PDF p. 94)',
        page: 94,
        box: [895, 505, 985, 985],
        kind: 'meme'
      }
    }
  ],
  importantPoints: [
    {
      title: '#काम का डब्बा: All Standard Body COMs (Exam Must-Revise)',
      category: 'Kaam Ka Dabba',
      syllabusTag: 'JEE Main & Adv',
      detailHtml: `
        <p>Memorize before exam: Semi-ring \\(\\frac{2R}{\\pi}\\), Semi-disc \\(\\frac{4R}{3\\pi}\\), Hollow hemisphere \\(\\frac{R}{2}\\), Solid hemisphere \\(\\frac{3R}{8}\\), Hollow cone \\(\\frac{h}{3}\\), Solid cone \\(\\frac{h}{4}\\), Sector disc \\(\\frac{2R\\sin(\\phi/2)}{3(\\phi/2)}\\), Circular arc \\(\\frac{R\\sin(\\phi/2)}{\\phi/2}\\), Triangular plate \\(\\frac{h}{3}\\).</p>
      `,
      diagram: {
        caption: '#काम का डब्बा — Standard COM Master Table (PDF p. 80)',
        page: 80,
        box: [240, 10, 985, 500],
        kind: 'dabba'
      }
    },
    {
      title: '#काम का डब्बा: Motion of COM Equations',
      category: 'Kaam Ka Dabba',
      syllabusTag: 'JEE Main & Adv',
      detailHtml: `
        <p>\\(\\vec{P}_{\\text{sys}} = M\\vec{v}_{\\text{com}}\\), \\(\\vec{F}_{\\text{ext}} = M\\vec{a}_{\\text{com}} = \\frac{d\\vec{P}_{\\text{sys}}}{dt}\\). When \\(\\vec{F}_{\\text{ext}} = \\vec{0}\\), \\(\\vec{v}_{\\text{com}}\\) is constant, yet internal forces can still change kinetic energy!</p>
      `,
      diagram: {
        caption: '#काम का डब्बा — Motion of COM (PDF p. 82)',
        page: 82,
        box: [10, 10, 235, 985],
        kind: 'dabba'
      }
    },
    {
      title: '#काम का डब्बा: Impulsive vs Non-Impulsive Forces',
      category: 'Trap',
      syllabusTag: 'JEE Main & Adv',
      detailHtml: `
        <p><strong>Non-impulsive:</strong> Gravity (\\(mg\\)) and spring force (\\(kx\\)) never cause sudden momentum jumps. <strong>Impulsive:</strong> Normal reaction during collision, tension in a suddenly taut string, and friction \\(\\mu N\\) whenever \\(N\\) is impulsive.</p>
      `,
      diagram: {
        caption: 'Impulsive vs non-impulsive forces summary (PDF p. 93)',
        page: 93,
        box: [585, 505, 985, 985],
        kind: 'dabba'
      }
    },
    {
      title: '#काम का डब्बा: System KE in COM Frame & Reduced Mass',
      category: 'Formula',
      syllabusTag: 'JEE Main & Adv',
      detailHtml: `
        <p>\\(KE_{\\text{COM}} = \\frac{1}{2}\\mu v_{\\text{rel}}^2\\) where \\(\\mu = \\frac{m_1 m_2}{m_1 + m_2}\\), and \\(KE_{\\text{ground}} = \\frac{1}{2}\\mu v_{\\text{rel}}^2 + \\frac{P_{\\text{sys}}^2}{2M}\\). Never forget this formula for spring–block collision & explosion problems!</p>
      `,
      diagram: {
        caption: '#काम का डब्बा — Reduced Mass KE Formula (PDF p. 99)',
        page: 99,
        box: [700, 505, 985, 985],
        kind: 'dabba'
      }
    }
  ]
};
