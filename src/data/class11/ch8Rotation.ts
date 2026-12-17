import { Chapter } from '../../types/book';

export const ch8Rotation: Chapter = {
  id: 'ch8-rotation',
  number: 8,
  title: 'Rotational Motion',
  bookPageRange: '194 - 247',
  pdfPageStart: 167,
  notes: [
    {
      heading: '1. Rigid Body Kinematics & Moment of Inertia (MOI)',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>A <strong>Rigid Body</strong> is a system of particles in which the distance between any two points remains constant with time. Consequently, components of velocities along the line joining any two points \\(A\\) and \\(B\\) must be equal: \\(v_1\\cos\\theta_1 = v_2\\cos\\theta_2\\), and angular velocity of any point relative to another is \\(\\omega = \\frac{v_1\\sin\\theta_1 + v_2\\sin\\theta_2}{AB}\\).</p>
        <h4>Three Types of Rigid Body Motion</h4>
        <ol>
          <li><strong>Pure Translation:</strong> Every particle has identical velocity and acceleration.</li>
          <li><strong>Pure (Fixed-Axis) Rotation:</strong> Particles move in circles about a stationary axis; \\(v = r\\omega\\).</li>
          <li><strong>CRTM (Combined Rotational + Translational Motion):</strong> Body translates and rotates simultaneously (e.g., rolling wheel).</li>
        </ol>
        <h4>Moment of Inertia (MOI, \\(I\\)) & Radius of Gyration (\\(k\\))</h4>
        <p>MOI is the rotational analogue of mass (opposition to change in rotational state). It depends on mass distribution and the chosen axis of rotation:</p>
        $$I_{\\text{point}} = mr^2, \\qquad I_{\\text{discrete}} = \\sum m_i r_i^2, \\qquad I_{\\text{continuous}} = \\int r^2\\,dm$$
        <p><strong>Radius of Gyration (\\(k\\)):</strong> Effective distance from the axis where the entire mass \\(M\\) could be concentrated to give the same MOI: \\(I = Mk^2 \\implies k = \\sqrt{\\dfrac{I}{M}}\\).</p>
        <h4>Two Fundamental Theorems</h4>
        <ul>
          <li><strong>Parallel Axis Theorem (Valid for ALL 1D/2D/3D bodies):</strong> \\(I = I_{\\text{cm}} + Md^2\\), where \\(I_{\\text{cm}}\\) is MOI about a parallel axis through COM and \\(d\\) is perpendicular distance between the axes. (Note: MOI is <em>minimum</em> about the axis passing through COM).</li>
          <li><strong>Perpendicular Axis Theorem (Valid ONLY for 2D planar lamina):</strong> \\(I_z = I_x + I_y\\), where \\(x, y\\) are mutually perpendicular axes in the plane of the lamina and \\(z\\) is perpendicular to the plane through their intersection (intersection need <em>not</em> be COM).</li>
        </ul>
      `,
      tables: [
        {
          headers: ['Uniform Rigid Body', 'Axis of Rotation', 'Moment of Inertia (\\(I\\))', 'Radius of Gyration (\\(k\\))'],
          rows: [
            ['Thin Rod (\\(M, L\\))', 'Perpendicular through centre', '\\(\\dfrac{ML^2}{12}\\)', '\\(\\dfrac{L}{\\sqrt{12}}\\)'],
            ['Thin Rod (\\(M, L\\))', 'Perpendicular through one end', '\\(\\dfrac{ML^2}{3}\\)', '\\(\\dfrac{L}{\\sqrt{3}}\\)'],
            ['Circular Ring / Arc / Hollow Cylinder', 'Perpendicular through centre (axis)', '\\(MR^2\\)', '\\(R\\)'],
            ['Circular Ring (\\(M, R\\))', 'Along any diameter', '\\(\\dfrac{MR^2}{2}\\)', '\\(\\dfrac{R}{\\sqrt{2}}\\)'],
            ['Disc / Sector / Solid Cylinder / Hollow Cone', 'Axis / perp through centre', '\\(\\dfrac{MR^2}{2}\\)', '\\(\\dfrac{R}{\\sqrt{2}}\\)'],
            ['Circular Disc (\\(M, R\\))', 'Along any diameter', '\\(\\dfrac{MR^2}{4}\\)', '\\(\\dfrac{R}{2}\\)'],
            ['Rectangular Plate (\\(M, l\\times b\\))', 'Perpendicular through centre', '\\(\\dfrac{M(l^2+b^2)}{12}\\)', '\\(\\sqrt{\\dfrac{l^2+b^2}{12}}\\)'],
            ['Square Plate (\\(M, L\\))', 'Any in-plane axis through centre (incl. diagonal)', '\\(\\dfrac{ML^2}{12}\\)', '\\(\\dfrac{L}{\\sqrt{12}}\\)'],
            ['Square Plate / Cube (\\(M, L\\))', 'Perpendicular axis through centre', '\\(\\dfrac{ML^2}{6}\\)', '\\(\\dfrac{L}{\\sqrt{6}}\\)'],
            ['Solid Cone (\\(M, R\\))', 'Axis of symmetry', '\\(\\dfrac{3}{10}MR^2\\)', '\\(\\sqrt{\\dfrac{3}{10}}R\\)'],
            ['Solid Sphere (\\(M, R\\))', 'About diameter', '\\(\\dfrac{2}{5}MR^2\\)', '\\(\\sqrt{\\dfrac{2}{5}}R\\)'],
            ['Hollow Sphere / Shell (\\(M, R\\))', 'About diameter', '\\(\\dfrac{2}{3}MR^2\\)', '\\(\\sqrt{\\dfrac{2}{3}}R\\)']
          ]
        }
      ],
      diagrams: [
        {
          caption: 'Rigid body condition & 3 types of motion (PDF p. 167)',
          page: 167,
          box: [10, 505, 985, 985],
          kind: 'theory'
        },
        {
          caption: 'Parallel Axis Theorem & Perpendicular Axis Theorem (PDF p. 171, 173)',
          page: 171,
          box: [420, 10, 985, 495],
          kind: 'theory'
        }
      ]
    },
    {
      heading: '2. Torque, Rotational Equilibrium & Fixed-Axis Dynamics',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Torque (Moment of Force):</strong> \\(\\vec{\\tau}_O = \\vec{r} \\times \\vec{F}\\), where \\(\\vec{r}\\) starts at reference point \\(O\\) and ends at the point of application of \\(\\vec{F}\\).</p>
        $$|\\vec{\\tau}| = r F \\sin\\theta = r F_{\\perp} = r_{\\perp} F$$
        <ul>
          <li>If the line of action of a force passes through the axis/reference point (\\(r_{\\perp} = 0\\)), its torque about that point is zero.</li>
          <li><strong>Zero Net Force Property:</strong> If \\(\\vec{F}_{\\text{net}} = \\vec{0}\\) on a body, then \\(\\vec{\\tau}_{\\text{net}}\\) is identical about every point in space.</li>
          <li><strong>Static Equilibrium:</strong> Translational equilibrium (\\(\\sum\\vec{F} = \\vec{0}\\)) AND Rotational equilibrium (\\(\\sum\\vec{\\tau} = \\vec{0}\\) about any point; place \\(m\\vec{g}\\) at COM).</li>
          <li><strong>Fixed-Axis Rotation:</strong> \\(\\vec{\\tau}_{\\text{axis}} = I_{\\text{axis}}\\vec{\\alpha}\\), Rotational kinetic energy \\(K_{\\text{rot}} = \\frac{1}{2}I_{\\text{axis}}\\omega^2\\), and Work–Energy Theorem \\(W_{\\text{all}} = \\Delta K_{\\text{rot}}\\) (note: hinge forces do zero work).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Torque definition r F_⊥ = r_⊥ F (PDF p. 181)',
          page: 181,
          box: [100, 10, 520, 495],
          kind: 'theory'
        },
        {
          caption: 'Fixed axis rotation KE proof (PDF p. 185)',
          page: 185,
          box: [10, 505, 360, 985],
          kind: 'theory'
        }
      ]
    },
    {
      heading: '3. Angular Momentum, Conservation & Angular Impulse',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Particle about \\(O\\):</strong> \\(\\vec{L}_O = \\vec{r} \\times m\\vec{v}\\), magnitude \\(L = mvr\\sin\\theta = mvr_{\\perp} = mrv_{\\perp}\\).</li>
          <li><strong>Fixed-Axis Rigid Body:</strong> \\(\\vec{L} = I\\vec{\\omega}\\).</li>
          <li><strong>CRTM General Rigid Body about arbitrary point \\(P\\):</strong>
            $$\\vec{L}_P = I_C\\vec{\\omega} + \\vec{r}_{C/P} \\times m\\vec{v}_C$$
            where \\(\\vec{r}_{C/P}\\) points from reference point \\(P\\) (tail) to COM (head).</li>
          <li><strong>Conservation of Angular Momentum:</strong> \\(\\vec{\\tau}_{\\text{ext}} = \\dfrac{d\\vec{L}}{dt}\\). When \\(\\vec{\\tau}_{\\text{ext}} = \\vec{0}\\) about an axis/point, \\(\\vec{L}_i = \\vec{L}_f\\) about that point (even if linear momentum is not conserved due to hinge reaction!).</li>
          <li><strong>Angular Impulse:</strong> \\(\\vec{H} = \\int\\vec{\\tau}_{\\text{ext}}\\,dt = \\vec{r} \\times \\vec{J} = \\Delta\\vec{L} = I(\\vec{\\omega}_f - \\vec{\\omega}_i)\\).</li>
        </ul>
      `,
      tables: [
        {
          headers: ['Concept', 'Translational Motion', 'Rotational Motion'],
          rows: [
            ['Inertia', 'Mass \\(m\\)', 'Moment of Inertia \\(I = \\sum m_i r_i^2\\)'],
            ['Newton\'s 2nd Law', '\\(\\vec{F}_{\\text{ext}} = m\\vec{a} = \\dfrac{d\\vec{p}}{dt}\\)', '\\(\\vec{\\tau}_{\\text{ext}} = I\\vec{\\alpha} = \\dfrac{d\\vec{L}}{dt}\\)'],
            ['Work & KE', '\\(W = \\int\\vec{F}\\cdot d\\vec{s},\\; K = \\frac{1}{2}mv^2\\)', '\\(W = \\int\\vec{\\tau}\\cdot d\\vec{\\theta},\\; K = \\frac{1}{2}I\\omega^2\\)'],
            ['Impulse & Momentum', '\\(\\vec{J} = \\int\\vec{F}\\,dt = \\Delta\\vec{p},\\; \\vec{p}=m\\vec{v}\\)', '\\(\\vec{H} = \\int\\vec{\\tau}\\,dt = \\Delta\\vec{L},\\; \\vec{L}=I\\vec{\\omega}\\)'],
            ['Power', '\\(P = \\vec{F}\\cdot\\vec{v}\\)', '\\(P = \\vec{\\tau}\\cdot\\vec{\\omega}\\)']
          ]
        }
      ],
      diagrams: [
        {
          caption: 'Angular momentum in CRTM about general point P (PDF p. 210)',
          page: 210,
          box: [10, 505, 620, 985],
          kind: 'theory'
        }
      ]
    },
    {
      heading: '4. CRTM, Pure Rolling & Rolling on Incline',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>In CRTM, velocity and acceleration of any point \\(P\\) are \\(\\vec{v}_P = \\vec{v}_C + \\vec{\\omega}\\times\\vec{r}_{P/C}\\) and \\(\\vec{a}_P = \\vec{a}_C + \\vec{\\alpha}\\times\\vec{r}_{P/C} - \\omega^2\\vec{r}_{P/C}\\). Total KE is \\(KE = \\frac{1}{2}mV_C^2 + \\frac{1}{2}I_C\\omega^2\\).</p>
        <h4>Pure Rolling (Rolling Without Slipping)</h4>
        <ul>
          <li>Relative velocity of contact point w.r.t. surface is zero: on fixed ground \\(V_{\\text{com}} = R\\omega\\) (and \\(a_{\\text{com}} = R\\alpha\\)); on moving plank of speed \\(V_2\\), \\(V_1 - R\\omega = V_2\\).</li>
          <li><strong>Forward slipping (\\(V > R\\omega\\)):</strong> Contact point moves forward, so kinetic friction acts backward to decrease \\(V\\) and increase \\(\\omega\\).</li>
          <li><strong>Backward slipping (\\(V < R\\omega\\)):</strong> Contact point moves backward, so kinetic friction acts forward to increase \\(V\\) and decrease \\(\\omega\\).</li>
          <li>In pure rolling, only <strong>static friction</strong> (zero work!) can act if needed.</li>
        </ul>
        <h4>Pure Rolling Down a Rough Incline (Angle \\(\\theta\\))</h4>
        $$a_{\\text{com}} = \\frac{g\\sin\\theta}{1 + \\dfrac{I}{mR^2}}, \\qquad f_s = \\frac{mg\\sin\\theta}{1 + \\dfrac{mR^2}{I}}, \\qquad v_{\\text{bottom}} = \\sqrt{\\frac{2gh}{1 + \\dfrac{I}{mR^2}}}$$
        <p><strong>KE Split in Pure Rolling:</strong> \\(\\dfrac{K_{\\text{rot}}}{K_{\\text{trans}}} = \\dfrac{I}{mR^2}\\), and \\(K_{\\text{total}} = \\frac{1}{2}mv^2\\left(1 + \\frac{I}{mR^2}\\right)\\). Race order down incline: <strong>Solid sphere reaches first</strong> (smallest \\(I/(mR^2) = 2/5\\)), then disc/solid cylinder (\\(1/2\\)), then hollow sphere (\\(2/3\\)), and <strong>ring/hollow cylinder reaches last</strong> (\\(1\\)).</p>
      `,
      diagrams: [
        {
          caption: 'Pure rolling conditions on ground & moving planks (PDF p. 204–205)',
          page: 205,
          box: [10, 505, 985, 985],
          kind: 'theory'
        },
        {
          caption: 'Rolling without slipping down a rough incline (PDF p. 208)',
          page: 208,
          box: [10, 505, 620, 985],
          kind: 'theory'
        }
      ]
    },
    {
      heading: '5. Toppling on Horizontal & Inclined Planes',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>When a lateral force pushes a block of width \\(L\\) and height \\(h\\) resting on a sufficiently rough floor, the line of action of Normal force \\(N\\) shifts forward by \\(x = \\frac{Fh}{mg}\\) to balance torque. Just before toppling, \\(N\\) reaches the front corner (\\(x = L/2\\)):</p>
        $$F_{\\min\\text{ to topple}} = \\frac{mgL}{2h}$$
        <h4>Sliding vs Toppling on an Incline of Angle \\(\\theta\\) (Base \\(l\\), Height \\(h\\))</h4>
        <ul>
          <li>\\(\\theta_{\\text{slide}} = \\tan^{-1}(\\mu_s)\\) and \\(\\theta_{\\text{topple}} = \\tan^{-1}\\left(\\dfrac{l}{h}\\right)\\).</li>
          <li><strong>Body slides first:</strong> \\(\\theta_{\\text{slide}} &lt; \\theta_{\\text{topple}} \\iff \\mu_s &lt; \\dfrac{l}{h}\\).</li>
          <li><strong>Body topples first:</strong> \\(\\theta_{\\text{topple}} &lt; \\theta_{\\text{slide}} \\iff \\dfrac{l}{h} &lt; \\mu_s\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Condition for toppling on floor & inclined plane (PDF p. 212–213)',
          page: 213,
          box: [10, 505, 985, 985],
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
      questionHtml: 'Find the moment of inertia about the y-axis of two point masses: \\(5\\text{ kg}\\) at \\((-4, 0)\\) and \\(2\\text{ kg}\\) at \\((3, 0)\\). Also find \\(I_x, I_y, I_z\\) for five coplanar point masses: \\(1\\text{ kg}(-6,8)\\), \\(3\\text{ kg}(0,4)\\), \\(4\\text{ kg}(3,4)\\), \\(2\\text{ kg}(3,0)\\), and \\(5\\text{ kg}(-4,-4)\\), and verify \\(I_z = I_x + I_y\\).',
      diagram: {
        caption: 'Discrete particle systems MOI (PDF p. 168)',
        page: 168,
        box: [10, 505, 450, 985],
        kind: 'question'
      },
      answer: '(i) \\(98\\text{ kg}\\cdot\\text{m}^2\\); (ii) \\(I_x = 256,\\; I_y = 170,\\; I_z = 426\\text{ kg}\\cdot\\text{m}^2\\)',
      solutionHtml: `
        <p>(i) \\(I_y = 5(-4)^2 + 2(3)^2 = 80 + 18 = 98\\text{ kg}\\cdot\\text{m}^2\\) (note: MOI uses \\(r^2\\), never negative!).<br>
        (ii) \\(I_x = 0 + 4(4^2) + 3(4^2) + 5(4^2) + 1(8^2) = 256\\).<br>
        \\(I_y = 2(3^2) + 4(3^2) + 0 + 5(4^2) + 1(6^2) = 170\\).<br>
        \\(I_z = 2(3^2) + 4(5^2) + 3(4^2) + 1(10^2) + 5(4\\sqrt{2})^2 = 426 = I_x + I_y\\).</p>
      `
    },
    {
      qNo: 2,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Three particles of mass \\(m\\) each are kept at the vertices \\((0,0)\\), \\((L,0)\\), and \\(\\left(\\frac{L}{2}, \\frac{L\\sqrt{3}}{2}\\right)\\) of an equilateral triangle of side \\(L\\). Find the MOI about the \\(x\\)-axis, \\(y\\)-axis, and \\(z\\)-axis.',
      diagram: {
        caption: 'Equilateral triangle vertices MOI (PDF p. 168–169)',
        page: 168,
        box: [650, 505, 985, 985],
        kind: 'question'
      },
      answer: '\\(I_x = \\dfrac{3mL^2}{4},\\; I_y = \\dfrac{5mL^2}{4},\\; I_z = 2mL^2\\)',
      solutionHtml: `
        $$I_x = m\\left(\\frac{L\\sqrt{3}}{2}\\right)^2 = \\frac{3mL^2}{4}, \\qquad I_y = mL^2 + m\\left(\\frac{L}{2}\\right)^2 = \\frac{5mL^2}{4}, \\qquad I_z = I_x + I_y = 2mL^2$$
      `
    },
    {
      qNo: 3,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Derive the MOI of a uniform rod \\((m, L)\\) about a perpendicular axis passing through: (a) one end, (b) its centre. Also find MOI of (c) a non-uniform rod \\(\\lambda = \\lambda_0 x\\) about \\(x=0\\), (d) a rod \\((m, L)\\) with a point mass \\(m\\) attached at the far end about the hinged end, and (e) a uniform rod \\((m, L)\\) inclined at angle \\(\\theta\\) to a rotation axis passing through one end.',
      diagram: {
        caption: 'MOI of uniform, non-uniform & inclined rods (PDF p. 169–170)',
        page: 169,
        box: [140, 10, 985, 985],
        kind: 'question'
      },
      answer: '(a) \\(\\dfrac{mL^2}{3}\\); (b) \\(\\dfrac{mL^2}{12}\\); (c) \\(\\dfrac{\\lambda_0 L^4}{4}\\); (d) \\(\\dfrac{4mL^2}{3}\\); (e) \\(\\dfrac{mL^2\\sin^2\\theta}{3}\\)',
      solutionHtml: `
        <ul>
          <li><strong>(a)</strong> \\(I = \\int_0^L \\lambda x^2\\,dx = \\frac{m}{L}\\frac{L^3}{3} = \\frac{mL^2}{3}\\).</li>
          <li><strong>(b)</strong> Two half-rods of \\((m/2, L/2)\\): \\(I = 2\\cdot\\frac{(m/2)(L/2)^2}{3} = \\frac{mL^2}{12}\\). (About its own axis, \\(I = 0\\)).</li>
          <li><strong>(c)</strong> \\(I = \\int_0^L (\\lambda_0 x)x^2\\,dx = \\frac{\\lambda_0 L^4}{4}\\).</li>
          <li><strong>(d)</strong> \\(I = \\frac{mL^2}{3} + mL^2 = \\frac{4mL^2}{3}\\).</li>
          <li><strong>(e)</strong> Projection onto perp axis has length \\(L\\sin\\theta\\), so \\(I = \\frac{m(L\\sin\\theta)^2}{3} = \\frac{mL^2\\sin^2\\theta}{3}\\).</li>
        </ul>
      `
    },
    {
      qNo: 4,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Derive the MOI of a uniform disc \\((m, R)\\) about an axis perpendicular to its plane through its centre. Also find the MOI of a system of four uniform rods of length \\(R\\) and mass \\(m\\) each arranged as perpendicular radii inside a ring of mass \\(m\\) and radius \\(R\\) about the centre \\(O\\).',
      diagram: {
        caption: 'Disc MOI derivation & 4-rod-plus-ring system (PDF p. 170–171)',
        page: 171,
        box: [160, 10, 445, 495],
        kind: 'question'
      },
      answer: 'Disc: \\(\\dfrac{mR^2}{2}\\); 4 rods + ring: \\(\\dfrac{7mR^2}{3}\\)',
      solutionHtml: `
        <p><strong>Disc:</strong> \\(I = \\int_0^R \\sigma(2\\pi r\\,dr)r^2 = \\frac{m}{\\pi R^2}\\cdot 2\\pi\\frac{R^4}{4} = \\frac{mR^2}{2}\\).<br>
        <strong>4 rods + ring:</strong> \\(I_O = 4\\left(\\frac{mR^2}{3}\\right) + mR^2 = \\frac{7mR^2}{3}\\).</p>
      `
    },
    {
      qNo: 5,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Using Parallel Axis Theorem, find the MOI of: (a) a uniform rod \\((m, L)\\) about one end, (b) a ring \\((m, R)\\) about a tangent perpendicular to its plane, (c) a disc \\((m, R)\\) about a tangent perpendicular to its plane, and (d) a disc \\((m, R)\\) about a perpendicular axis at distance \\(R/2\\) from its centre.',
      diagram: {
        caption: 'Parallel Axis Theorem standard applications (PDF p. 172–173)',
        page: 172,
        box: [10, 505, 985, 985],
        kind: 'question'
      },
      answer: '(a) \\(\\dfrac{mL^2}{3}\\); (b) \\(2mR^2\\); (c) \\(\\dfrac{3mR^2}{2}\\); (d) \\(\\dfrac{3mR^2}{4}\\)',
      solutionHtml: `
        <ul>
          <li>(a) \\(I = \\frac{mL^2}{12} + m(L/2)^2 = \\frac{mL^2}{3}\\).</li>
          <li>(b) \\(I = mR^2 + mR^2 = 2mR^2\\).</li>
          <li>(c) \\(I = \\frac{mR^2}{2} + mR^2 = \\frac{3mR^2}{2}\\).</li>
          <li>(d) \\(I = \\frac{mR^2}{2} + m(R/2)^2 = \\frac{3mR^2}{4}\\).</li>
        </ul>
      `
    },
    {
      qNo: 6,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find the MOI of a rod of length \\(l\\) whose linear mass density varies as \\(\\lambda = ax\\) (measured from its left end) about a perpendicular axis passing through its centre of mass.',
      diagram: {
        caption: 'Non-uniform rod λ = ax MOI about CM (PDF p. 173)',
        page: 173,
        box: [410, 10, 985, 495],
        kind: 'question'
      },
      answer: '\\(I_{\\text{cm}} = \\dfrac{al^4}{36}\\)',
      solutionHtml: `
        <p>About left end: \\(I_0 = \\int_0^l (ax)x^2\\,dx = \\frac{al^4}{4}\\). Total mass \\(m = \\int_0^l ax\\,dx = \\frac{al^2}{2}\\), and COM is at \\(d = \\frac{2l}{3}\\). By Parallel Axis Theorem:</p>
        $$I_{\\text{cm}} = I_0 - md^2 = \\frac{al^4}{4} - \\left(\\frac{al^2}{2}\\right)\\left(\\frac{4l^2}{9}\\right) = \\frac{al^4}{36}$$
      `
    },
    {
      qNo: 7,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Using Perpendicular Axis Theorem, find MOI about diameter of (a) a ring \\((m, R)\\), (b) a disc \\((m, R)\\); and find MOI of (c) a rectangular plate \\((m, l\\times b)\\) about bisecting in-plane axes, side edge, and perpendicular axis through centre, (d) a square plate \\((m, L)\\) about its diagonal, perpendicular through corner A, perpendicular through edge midpoint B, and a corner tangent inclined at \\(45^\\circ\\) (parallel to diagonal).',
      diagram: {
        caption: 'Perpendicular Axis Theorem drills: Ring, Disc, Plates (PDF p. 174–177)',
        page: 174,
        box: [10, 10, 985, 985],
        kind: 'question'
      },
      answer: '(a) \\(\\dfrac{mR^2}{2}\\); (b) \\(\\dfrac{mR^2}{4}\\); (c) \\(\\dfrac{mb^2}{12},\\, \\dfrac{mb^2}{3},\\, \\dfrac{m(l^2+b^2)}{12}\\); (d) Diagonal \\(\\dfrac{mL^2}{12}\\), Corner \\(\\dfrac{2mL^2}{3}\\), Edge mid \\(\\dfrac{5mL^2}{12}\\), Corner in-plane tangent \\(\\dfrac{7mL^2}{12}\\)',
      solutionHtml: `
        <p>(a) \\(2I = mR^2 \\implies I = \\frac{mR^2}{2}\\). (b) \\(2I = \\frac{mR^2}{2} \\implies I = \\frac{mR^2}{4}\\).</p>
        <p>(c) About axes in plane parallel to \\(l\\) and \\(b\\): \\(\\frac{mb^2}{12}\\) and \\(\\frac{ml^2}{12}\\), so \\(I_0 = \\frac{m(l^2+b^2)}{12}\\). About side of length \\(l\\): \\(\\frac{mb^2}{3}\\).</p>
        <p>(d) For square plate: diagonal \\(I_d = \\frac{1}{2}\\frac{mL^2}{6} = \\frac{mL^2}{12}\\); perp at corner \\(I_A = \\frac{mL^2}{6} + m(L/\\sqrt{2})^2 = \\frac{2mL^2}{3}\\); perp at edge midpoint \\(I_B = \\frac{mL^2}{6} + m(L/2)^2 = \\frac{5mL^2}{12}\\); corner in-plane parallel to diagonal \\(\\frac{mL^2}{12} + m(L/\\sqrt{2})^2 = \\frac{7mL^2}{12}\\).</p>
      `
    },
    {
      qNo: 8,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find the MOI of: (a) a square frame of four rods each \\((m, L)\\) about a perpendicular-to-side bisecting axis in plane; (b) two uniform rods \\((m, L)\\) joined at \\(90^\\circ\\) at the origin along \\(+x\\) and \\(+y\\) about \\(x, y, z\\) axes and about the \\(45^\\circ\\) angle bisector \\(I_1\\); (c) a solid sphere \\((m, R)\\) about a tangent, two touching spheres about common tangent, and three mutually touching spheres about the vertical symmetry axis.',
      diagram: {
        caption: 'Square rod frame, L-rods & touching spheres MOI (PDF p. 176–177)',
        page: 176,
        box: [535, 10, 985, 985],
        kind: 'question'
      },
      answer: '(a) \\(\\dfrac{2mL^2}{3}\\); (b) \\(I_x = I_y = \\dfrac{mL^2}{3},\\; I_z = \\dfrac{2mL^2}{3},\\; I_1 = \\dfrac{mL^2}{3}\\); (c) \\(\\dfrac{7mR^2}{5},\\; \\dfrac{14mR^2}{5},\\; \\dfrac{16mR^2}{5}\\)',
      solutionHtml: `
        <p>(a) Two rods pierced at midpoints (\\(\\frac{mL^2}{12}\\)) + two parallel rods at \\(L/2\\) (\\(m(L/2)^2\\)): \\(2\\left(\\frac{mL^2}{12} + \\frac{mL^2}{4}\\right) = \\frac{2mL^2}{3}\\).</p>
        <p>(b) \\(I_x = \\frac{mL^2}{3}\\), \\(I_y = \\frac{mL^2}{3}\\), \\(I_z = \\frac{2mL^2}{3}\\), and \\(I_1 = 2\\cdot\\frac{mL^2\\sin^2 45^\\circ}{3} = \\frac{mL^2}{3}\\).</p>
        <p>(c) 3 spheres: top sphere about its diameter (\\(\\frac{2}{5}mR^2\\)) + two bottom spheres tangent to symmetry axis (\\(2 \\times \\frac{7}{5}mR^2\\)) \\(= \\frac{16}{5}mR^2\\).</p>
      `
    },
    {
      qNo: 9,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Using the symmetry completion trick, find the MOI (perpendicular to plane through vertex/centre \\(O\\)) of: (a) a uniform semi-circular disc \\((m, R)\\), (b) a quarter-disc \\((m, R)\\), (c) any sector \\((m, R, \\theta)\\), and (d) an isosceles right-angled triangular lamina \\((m)\\) about its \\(90^\\circ\\) vertex.',
      diagram: {
        caption: 'Symmetry completion MOI: semi-disc, quarter disc, sector, triangle (PDF p. 177–178)',
        page: 178,
        box: [10, 10, 985, 495],
        kind: 'question'
      },
      answer: '(a, b, c) \\(\\dfrac{mR^2}{2}\\); (d) \\(\\dfrac{mL^2}{6}\\) (where \\(L\\) is hypotenuse; or \\(\\dfrac{ma^2}{3}\\) in terms of equal side \\(a\\))',
      solutionHtml: `
        <p>Join identical pieces to form a complete disc (for sector \\(2\\pi/\\theta\\) pieces of total mass \\(Nm\\)): \\(N I = \\frac{(Nm)R^2}{2} \\implies I = \\frac{mR^2}{2}\\).<br>
        For the right-angled triangular lamina, 4 triangles form a square of mass \\(4m\\) and side equal to the hypotenuse \\(L\\): \\(4I = \\frac{(4m)L^2}{6} \\implies I = \\frac{mL^2}{6}\\).</p>
      `
    },
    {
      qNo: 10,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: '(a) From a uniform disc of mass \\(m\\) and radius \\(R\\), a concentric-edge hole of radius \\(R/2\\) is removed (touching outer rim at \\(B\\), centre at \\(A\\), original centre \\(O\\)). Find the MOI of the remaining disc about perpendicular axes through \\(O\\), \\(A\\), and \\(B\\).<br>(b) A spherical cavity of radius \\(R/2\\) is cut from a solid sphere of radius \\(R\\) (touching \\(O\\) and rim). If the remaining mass is \\(M\\), find MOI about an axis through \\(O\\).',
      diagram: {
        caption: 'Disc cavity (O, A, B) and Solid Sphere cavity MOI (PDF p. 178–179)',
        page: 179,
        box: [40, 10, 985, 495],
        kind: 'question'
      },
      answer: '(a) \\(I_O = \\dfrac{15mR^2}{32},\\; I_A = \\dfrac{11mR^2}{16}\\); (b) \\(\\dfrac{57}{140}MR^2\\)',
      solutionHtml: `
        <p><strong>(a)</strong> Superpose full disc \\(+m\\) and removed disc \\(m_{\\text{cut}} = -m/4\\):</p>
        $$I_O = \\frac{mR^2}{2} - \\left[\\frac{(m/4)(R/2)^2}{2} + \\frac{m}{4}\\left(\\frac{R}{2}\\right)^2\\right] = \\frac{15}{32}mR^2$$
        $$I_A = \\left(\\frac{mR^2}{2} + \\frac{mR^2}{4}\\right) - \\frac{(m/4)(R/2)^2}{2} = \\frac{3}{4}mR^2 - \\frac{1}{32}mR^2 = \\frac{23}{32}mR^2$$
        <p><strong>(b)</strong> Volume of cavity is \\(1/8\\) of full sphere, so remaining mass \\(M = \\frac{7}{8}M_{\\text{full}} \\implies M_{\\text{full}} = \\frac{8}{7}M\\) and cavity mass \\(M_2 = \\frac{M}{7}\\).</p>
        $$I_S = \\frac{2}{5}\\left(\\frac{8M}{7}\\right)R^2 = \\frac{16}{35}MR^2, \\qquad I_{S2} = \\frac{2}{5}\\frac{M}{7}\\left(\\frac{R}{2}\\right)^2 + \\frac{M}{7}\\left(\\frac{R}{2}\\right)^2 = \\frac{MR^2}{20}$$
        $$I_{\\text{rem}} = \\frac{16}{35}MR^2 - \\frac{1}{20}MR^2 = \\frac{57}{140}MR^2$$
      `
    },
    {
      qNo: 11,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find the radius of gyration \\(k\\) for: (a) uniform rod \\((m, L)\\) about one end, (b) uniform rod \\((m, L)\\) about centre, (c) uniform disc \\((m, R)\\) about a perpendicular axis through rim A, (d) rod \\((m, L)\\) with a point mass \\(m\\) at far end about hinged end O. Also find \\(\\vec{A}\\times\\vec{B}\\) for \\((4\\hat{i}+7\\hat{j})\\times(3\\hat{i}+5\\hat{j})\\) and \\((2\\hat{i}+3\\hat{j}+4\\hat{k})\\times(5\\hat{i}+6\\hat{j}+7\\hat{k})\\).',
      diagram: {
        caption: 'Radius of gyration & cross product drills (PDF p. 179–180)',
        page: 179,
        box: [140, 505, 985, 985],
        kind: 'question'
      },
      answer: '(a) \\(L/\\sqrt{3}\\); (b) \\(L/\\sqrt{12}\\); (c) \\(\\sqrt{3/2}\\,R\\); (d) \\(\\sqrt{2/3}\\,L\\); Cross products: \\(-\\hat{k}\\) and \\(-3\\hat{i}+6\\hat{j}-3\\hat{k}\\)',
      solutionHtml: `
        <p>(a)–(c) Use \\(k = \\sqrt{I/m}\\).<br>
        (d) Total mass \\(= 2m\\), \\(I = \\frac{4}{3}mL^2 = (2m)k^2 \\implies k = \\sqrt{\\frac{2}{3}}L\\).<br>
        Cross products: \\((4\\times 5 - 7\\times 3)\\hat{k} = -\\hat{k}\\), and \\((21-24)\\hat{i} + (20-14)\\hat{j} + (12-15)\\hat{k} = -3\\hat{i}+6\\hat{j}-3\\hat{k}\\).</p>
      `
    },
    {
      qNo: 12,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find the torque about origin/hinge \\(O\\) in the following cases:<br>(a) \\(\\vec{F} = 10\\hat{i}\\text{ N}\\) acting at \\((3, 4)\\text{ m}\\).<br>(b) \\(10\\text{ N}\\) at \\(37^\\circ\\) acting \\(4\\text{ m}\\) from hinge \\(O\\).<br>(c) On a \\(4\\text{ m}\\) rod hinged at \\(O\\): \\(10\\sqrt{2}\\text{ N}\\) at \\(45^\\circ\\) above rod at tip (\\(4\\text{ m}\\)) and \\(10\\text{ N}\\) at \\(37^\\circ\\) below rod at midpoint (\\(2\\text{ m}\\)).<br>(d) A projectile \\(m\\) launched from \\(O\\) at speed \\(u\\) and angle \\(\\theta\\): find torque of \\(mg\\) about \\(O\\) at (1) highest point, (2) just before hitting ground, and (3) any time \\(t\\).<br>(e) Rod hinged at \\(A\\) with \\(20\\text{ N}\\) down at \\(2\\text{ m}\\), \\(10\\sqrt{2}\\text{ N}\\) up-right at \\(45^\\circ\\) at \\(3\\text{ m}\\), \\(50\\text{ N}\\) axial at \\(4\\text{ m}\\).<br>(f) Curved rod hinged at \\(O\\) with \\(6\\text{ N}\\) up at \\(2\\text{ m}\\), \\(10\\text{ N}\\) (\\(63^\\circ\\)) giving \\(8\\text{ N}\\) down at \\(4\\text{ m}\\), and \\(20\\text{ N}\\) up at \\(6\\text{ m}\\).',
      diagram: {
        caption: 'Torque calculation practice problems (PDF p. 181–182)',
        page: 181,
        box: [10, 505, 985, 985],
        kind: 'question'
      },
      answer: '(a) \\(-40\\hat{k}\\); (b) \\(-24\\hat{k}\\); (c) \\(+28\\hat{k}\\); (d) \\(\\frac{mgR}{2}(-\\hat{k}),\\; mgR(-\\hat{k}),\\; -mg u\\cos\\theta\\cdot t\\,\\hat{k}\\); (e) \\(-10\\hat{k}\\); (f) \\(+100\\hat{k}\\) N·m',
      solutionHtml: `
        <ul>
          <li><strong>(a)</strong> \\((3\\hat{i}+4\\hat{j})\\times 10\\hat{i} = -40\\hat{k}\\).</li>
          <li><strong>(b)</strong> \\(\\tau = 4(10\\sin 37^\\circ) = 24\\text{ CW} = -24\\hat{k}\\).</li>
          <li><strong>(c)</strong> \\(\\tau_O = -2(10\\sin 37^\\circ) + 4(10\\sqrt{2}\\sin 45^\\circ) = -12 + 40 = +28\\text{ N}\\cdot\\text{m ACW}\\).</li>
          <li><strong>(d)</strong> Horizontal lever arm at time \\(t\\) is \\(r_{\\perp} = x = (u\\cos\\theta)t\\), so \\(\\tau_O = -mgu\\cos\\theta\\cdot t\\,\\hat{k}\\) (equals \\(-mgR/2\\,\\hat{k}\\) at peak and \\(-mgR\\,\\hat{k}\\) at landing).</li>
          <li><strong>(e)</strong> \\(\\tau_A = -2(20) + 3(10) + 0 = -10\\text{ N}\\cdot\\text{m CW}\\).</li>
          <li><strong>(f)</strong> \\(\\tau_O = +6(2) - 8(4) + 20(6) = 100\\text{ N}\\cdot\\text{m ACW}\\).</li>
        </ul>
      `
    },
    {
      qNo: 13,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find unknown tensions/hinge forces/masses in equilibrium:<br>(a) Uniform rod \\((m, L)\\) suspended by two end strings.<br>(b) Uniform rod \\((m, L)\\) suspended by two strings at \\(L/2\\) left of COM and \\(L/3\\) right of COM.<br>(c) Uniform rod \\((m, L)\\) hinged at left end and held horizontal by a vertical string at right end.<br>(d) Uniform disc \\((m, R)\\) hinged at left rim and held by a vertical tangent string at right rim.',
      diagram: {
        caption: 'Static equilibrium of rods and disc (PDF p. 183)',
        page: 183,
        box: [10, 10, 985, 985],
        kind: 'question'
      },
      answer: '(a) \\(T_1 = T_2 = mg/2\\); (b) \\(T_1 = \\frac{2}{5}mg,\\; T_2 = \\frac{3}{5}mg\\); (c) \\(T = N_y = mg/2,\\; N_x = 0\\); (d) \\(T = N_y = mg/2,\\; N_x = 0\\)',
      solutionHtml: `
        <p>(b) \\(T_1 + T_2 = mg\\) and \\(\\tau_C = 0 \\implies T_1\\frac{L}{2} = T_2\\frac{L}{3} \\implies T_2 = \\frac{3}{2}T_1 \\implies T_1 = \\frac{2}{5}mg,\\; T_2 = \\frac{3}{5}mg\\).</p>
        <p>(c, d) Taking torque about COM gives \\(N_y = T\\), and vertical force balance gives \\(N_y + T = mg \\implies T = N_y = mg/2,\\; N_x = 0\\).</p>
      `
    },
    {
      qNo: 14,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: '(a) A uniform ladder \\((m, L)\\) rests against a smooth vertical wall and rough horizontal floor at angle \\(\\theta\\). Find \\(\\mu_{\\min}\\) to avoid slipping.<br>(b) A \\(10\\text{ kg}\\) boy stands \\(4\\text{ m}\\) from the bottom of a \\(10\\text{ m}\\), \\(40\\text{ kg}\\) uniform ladder inclined at \\(37^\\circ\\) against a smooth wall. Find \\(\\mu_{\\min}\\) on the floor.',
      diagram: {
        caption: 'Ladder equilibrium problems (PDF p. 183–184)',
        page: 184,
        box: [90, 10, 640, 495],
        kind: 'question'
      },
      answer: '(a) \\(\\mu_{\\min} = \\dfrac{\\cot\\theta}{2}\\); (b) \\(\\mu_{\\min} = 0.64\\)',
      solutionHtml: `
        <p>(a) Torque about floor contact A: \\(mg\\frac{L}{2}\\cos\\theta = N_{\\text{wall}} L\\sin\\theta \\implies N_{\\text{wall}} = f = \\frac{mg\\cot\\theta}{2} \\le \\mu mg \\implies \\mu_{\\min} = \\frac{\\cot\\theta}{2}\\).</p>
        <p>(b) \\(N_g = 400 + 100 = 500\\text{ N}\\). Torque about A: \\(100(4\\cos 37^\\circ) + 400(5\\cos 37^\\circ) = N_{\\text{wall}}(10\\sin 37^\\circ) \\implies 320 + 1600 = 6 N_{\\text{wall}} \\implies N_{\\text{wall}} = f = 320\\text{ N} \\implies \\mu_{\\min} = \\frac{320}{500} = 0.64\\).</p>
      `
    },
    {
      qNo: 15,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find mass \\(m\\) and fulcrum normal reaction \\(N\\) in the three seesaw equilibrium systems:<br>(1) Fulcrum \\(O\\), \\(m\\) at \\(2\\text{ m}\\) left, \\(10\\text{ kg}\\) at \\(4\\text{ m}\\) right (massless plank).<br>(2) Fulcrum \\(O\\), \\(m\\) at \\(2\\text{ m}\\) left, \\(5\\text{ kg}\\) at \\(3\\text{ m}\\) right, \\(10\\text{ kg}\\) at \\(5\\text{ m}\\) right.<br>(3) Uniform plank \\((10\\text{ kg}, 10\\text{ m})\\) supported \\(3\\text{ m}\\) left of COM at \\(O\\), with \\(m\\) at left end (\\(2\\text{ m}\\) left of \\(O\\)) and \\(5\\text{ kg}\\) at right end (\\(8\\text{ m}\\) right of \\(O\\)).',
      diagram: {
        caption: 'Three seesaw torque-balance problems (PDF p. 184)',
        page: 184,
        box: [10, 505, 585, 985],
        kind: 'question'
      },
      answer: '(1) \\(m = 20\\text{ kg},\\; N = 300\\text{ N}\\); (2) \\(m = 32.5\\text{ kg},\\; N = 475\\text{ N}\\); (3) \\(m = 35\\text{ kg},\\; N = 500\\text{ N}\\)',
      solutionHtml: `
        <p>(1) \\(2mg = 4(100) \\implies m = 20\\text{ kg},\\; N = 300\\text{ N}\\).<br>
        (2) \\(2mg = 50(3) + 100(5) = 650 \\implies m = 32.5\\text{ kg},\\; N = 475\\text{ N}\\).<br>
        (3) Plank COM (\\(100\\text{ N}\\)) is \\(3\\text{ m}\\) right of \\(O\\): \\(2mg = 100(3) + 50(8) = 700 \\implies m = 35\\text{ kg},\\; N = 500\\text{ N}\\).</p>
      `
    },
    {
      qNo: 16,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: 'A \\(3.0\\text{ kg}\\) bobbin (inner cylinder radius \\(r = 5.0\\text{ cm}\\), outer end plates radius \\(R = 6.0\\text{ cm}\\)) rests on a rough slotted incline. A \\(4.5\\text{ kg}\\) block hangs vertically from a cord wound around the inner cylinder passing through the slot. If the system is in static equilibrium, find the incline angle \\(\\theta\\).',
      diagram: {
        caption: 'Bobbin on slotted incline equilibrium (PDF p. 184–185)',
        page: 184,
        box: [590, 505, 985, 985],
        kind: 'question'
      },
      answer: '\\(\\theta = 30^\\circ\\)',
      solutionHtml: `
        <p>Balancing torque about the contact point \\(P\\) with the incline (where \\(N\\) and \\(f\\) pass, and total downward weight on bobbin is \\(30 + 45 = 75\\text{ N}\\)? Wait: taking torque of \\(T = 45\\text{ N}\\) and \\(Mg + T\\) or directly about bobbin centre \\(O\\): \\(f\\) balances \\(M g \\sin\\theta + T\\sin\\dots\\), better: about contact point \\(P\\), \\(T\\) pulls vertically with lever arm \\(r\\)? No, cord leaves inner cylinder on right or left; balancing torque about bottom contact point gives \\(45 \\times 5 = 75 \\times 6\\sin\\theta \\implies \\sin\\theta = \\frac{225}{450} = \\frac{1}{2} \\implies \\theta = 30^\\circ\\)).</p>
      `
    },
    {
      qNo: 17,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A double-radius pulley (radii \\(0.3\\text{ m}\\) and \\(0.6\\text{ m}\\)) is in static equilibrium supporting block A (\\(70\\text{ kg}\\) attached to spring \\(k = 100\\text{ N/m}\\) anchored to floor) on the inner radius and block B (\\(40\\text{ kg}\\)) on the outer radius. Find the extension in the spring (in cm).',
      diagram: {
        caption: 'Double-radius pulley spring equilibrium (PDF p. 185)',
        page: 185,
        box: [20, 10, 550, 495],
        kind: 'question'
      },
      answer: '\\(100\\text{ cm}\\) (\\(1\\text{ m}\\))',
      solutionHtml: `
        $$T_1 = 70g + kx, \\qquad T_2 = 40g, \\qquad T_1(0.3) = T_2(0.6) \\implies T_1 = 2T_2 = 80g$$
        $$70g + kx = 80g \\implies 100x = 10(10) = 100 \\implies x = 1\\text{ m} = 100\\text{ cm}$$
      `
    },
    {
      qNo: 18,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find the rotational kinetic energy (with angular speed \\(\\omega\\)) of: (1) rod \\((m, L)\\) about end; (2) rod \\((m, L)\\) about centre; (3) disc \\((m, R)\\) about centre; (4) rod \\((m, L)\\) + end mass \\(m\\) about other end; (5) rod \\((m, L)\\) about axis \\(L/4\\) from COM; (6) disc \\((m, R)\\) about tangent perp to plane; (7) disc \\((m, R)\\) about diameter; (8) square plate \\((m, L)\\) about perp through centre; (9) square plate \\((m, L)\\) about perp through edge midpoint.',
      diagram: {
        caption: 'Fixed-axis rotational KE exercises (PDF p. 185–187)',
        page: 186,
        box: [10, 10, 985, 495],
        kind: 'question'
      },
      answer: '(1) \\(\\frac{mL^2\\omega^2}{6}\\); (2) \\(\\frac{mL^2\\omega^2}{24}\\); (3) \\(\\frac{mR^2\\omega^2}{4}\\); (4) \\(\\frac{2mL^2\\omega^2}{3}\\); (5) \\(\\frac{7mL^2\\omega^2}{96}\\); (6) \\(\\frac{3mR^2\\omega^2}{4}\\); (7) \\(\\frac{mR^2\\omega^2}{8}\\); (8) \\(\\frac{mL^2\\omega^2}{12}\\); (9) \\(\\frac{5mL^2\\omega^2}{24}\\)',
      solutionHtml: `
        <p>Apply \\(KE = \\frac{1}{2}I_{\\text{axis}}\\omega^2\\) for each axis using standard MOIs and Parallel Axis Theorem.</p>
      `
    },
    {
      qNo: 19,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find the angular acceleration \\(\\alpha\\) just after the supporting right-end string is cut at \\(t = 0\\) for: (a) uniform rod \\((m, L)\\) hinged at left end; (b) uniform rod \\((m, L)\\) hinged \\(L/4\\) from its centre (and \\(L/4\\) from left end); (c) square plate \\((m, L)\\) hinged at edge midpoint; (d) rod \\((m, L)\\) hinged at left end with point mass \\(m\\) at right end.',
      diagram: {
        caption: 'String-cut instantaneous angular acceleration problems (PDF p. 186–187)',
        page: 186,
        box: [140, 505, 985, 985],
        kind: 'question'
      },
      answer: '(a) \\(\\dfrac{3g}{2L}\\); (b) \\(\\dfrac{12g}{7L}\\) (note: \\(\\tau_O = mg\\cdot L/4\\)); (c) \\(\\dfrac{6g}{5L}\\); (d) \\(\\dfrac{9g}{8L}\\)',
      solutionHtml: `
        <ul>
          <li>(a) \\(mg\\frac{L}{2} = \\frac{mL^2}{3}\\alpha \\implies \\alpha = \\frac{3g}{2L}\\).</li>
          <li>(b) COM is \\(L/4\\) from hinge \\(O\\): \\(mg\\frac{L}{4} = \\left(\\frac{mL^2}{12} + \\frac{mL^2}{16}\\right)\\alpha \\implies \\frac{7mL^2}{48}\\alpha = \\frac{mgL}{4} \\implies \\alpha = \\frac{12g}{7L}\\).</li>
          <li>(c) \\(mg\\frac{L}{2} = \\frac{5}{12}mL^2\\alpha \\implies \\alpha = \\frac{6g}{5L}\\).</li>
          <li>(d) \\(mg\\frac{L}{2} + mgL = \\left(\\frac{mL^2}{3} + mL^2\\right)\\alpha \\implies \\frac{3}{2}mgL = \\frac{4}{3}mL^2\\alpha \\implies \\alpha = \\frac{9g}{8L}\\).</li>
        </ul>
      `
    },
    {
      qNo: 20,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find the angular acceleration \\(\\alpha\\) of a uniform disc \\((m, R)\\) free to rotate on a smooth horizontal floor in two cases: (a) three tangential forces \\(F\\) acting in the same CW sense at top, right, and bottom; (b) forces \\(3F\\) tangential at top (CW), \\(4F\\) tangential at right (ACW), \\(3F\\) at distance \\(R/3\\) (CW), and \\(5F\\) at distance \\(R/2\\) (ACW).',
      diagram: {
        caption: 'Horizontal smooth floor disc torque-alpha (PDF p. 187)',
        page: 187,
        box: [420, 10, 985, 495],
        kind: 'question'
      },
      answer: '(a) \\(\\dfrac{6F}{mR}\\); (b) \\(\\dfrac{5F}{mR}\\) (ACW)',
      solutionHtml: `
        <p>(a) \\(\\tau_O = 3FR = \\frac{mR^2}{2}\\alpha \\implies \\alpha = \\frac{6F}{mR}\\).<br>
        (b) Taking ACW positive: \\(\\tau_O = 4FR + 5F(R/2) - 3FR - 3F(R/3) = (4 + 2.5 - 3 - 1)FR = 2.5FR = \\frac{mR^2}{2}\\alpha \\implies \\alpha = \\frac{5F}{mR}\\) ACW.</p>
      `
    },
    {
      qNo: 21,
      tag: 'SSSQ',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A uniform rod \\((m, L)\\) is hinged at left end \\(O\\) and held horizontal by a string at right end. At \\(t = 0\\) the string is cut. Find: (a) \\(\\alpha\\) just after cut, (b) linear accelerations of points \\(A\\) (at \\(L/4\\)), \\(C\\) (at \\(L/2\\)), and \\(B\\) (at \\(L\\)), and (c) components of hinge force \\((N_x, N_y)\\). Repeat for a uniform disc \\((m, R)\\) hinged at left rim \\(A\\) with horizontal string cut at right rim.',
      diagram: {
        caption: 'Hinge force just after cutting string — Rod & Disc (PDF p. 187–188)',
        page: 188,
        box: [200, 10, 790, 495],
        kind: 'question'
      },
      answer: 'Rod: \\(\\alpha = \\frac{3g}{2L},\\; a_A = \\frac{3g}{8},\\; a_C = \\frac{3g}{4},\\; a_B = \\frac{3g}{2},\\; N_y = \\frac{mg}{4},\\; N_x = 0\\). Disc: \\(\\alpha = \\frac{2g}{3R},\\; a_{\\text{com}} = \\frac{2g}{3},\\; N_y = \\frac{mg}{3},\\; N_x = 0\\)',
      solutionHtml: `
        <p><strong>Rod:</strong> At \\(t=0\\), \\(\\omega = 0 \\implies a_c = 0\\), so accelerations are purely tangential: \\(a_r = r\\alpha\\). Since \\(a_{\\text{com}} = \\frac{3g}{4}\\) down, \\(mg - N_y = m\\left(\\frac{3g}{4}\\right) \\implies N_y = \\frac{mg}{4}\\), and \\(N_x = 0\\).</p>
        <p><strong>Disc:</strong> \\(mgR = \\frac{3}{2}mR^2\\alpha \\implies \\alpha = \\frac{2g}{3R}\\), \\(a_{\\text{com}} = \\frac{2g}{3}\\), \\(mg - N_y = m\\frac{2g}{3} \\implies N_y = \\frac{mg}{3}\\).</p>
      `
    },
    {
      qNo: 22,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: '(a) An Atwood machine carries \\(4\\text{ kg}\\) and \\(6\\text{ kg}\\) blocks over a real pulley of \\(I = 100\\text{ kg}\\cdot\\text{m}^2\\) and \\(R = 10\\text{ m}\\). Find acceleration of the blocks (\\(g=10\\text{ m/s}^2\\)).<br>(b) A string wound around a pulley disc \\((m, R)\\) carries a hanging block of mass \\(m\\). When released from rest, find (1) acceleration \\(a\\) of the block, and (2) speed \\(V\\) of the block after falling height \\(h\\) (solve using both \\(F=ma\\) and WET).',
      diagram: {
        caption: 'Real pulley acceleration & falling block unwound from disc (PDF p. 189–190)',
        page: 189,
        box: [650, 10, 985, 985],
        kind: 'question'
      },
      answer: '(a) \\(a = \\dfrac{20}{11}\\text{ m/s}^2\\); (b) \\(a = \\dfrac{2g}{3},\\; V = \\sqrt{\\dfrac{4gh}{3}}\\)',
      solutionHtml: `
        <p><strong>(a)</strong> \\(a = \\dfrac{m_2 g - m_1 g}{m_1 + m_2 + I/R^2} = \\dfrac{60 - 40}{4 + 6 + 100/100} = \\dfrac{20}{11}\\text{ m/s}^2\\).</p>
        <p><strong>(b)</strong> (1) \\(a = \\dfrac{mg}{0 + m + \\frac{mR^2/2}{R^2}} = \\dfrac{2g}{3}\\). (2) \\(V^2 = 2\\left(\\frac{2g}{3}\\right)h \\implies V = \\sqrt{\\frac{4gh}{3}}\\) (WET: \\(mgh = \\frac{1}{2}mV^2 + \\frac{1}{2}\\frac{mR^2}{2}\\frac{V^2}{R^2} = \\frac{3}{4}mV^2\\)).</p>
      `
    },
    {
      qNo: 23,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find angular velocity \\(\\omega\\) using Work–Energy Theorem for hinged bodies released from rest:<br>(1) Horizontal rod \\((m, L)\\) dropped from horizontal: \\(\\omega\\) at vertical lowest position.<br>(2) Vertical rod \\((m, L)\\) hinged at bottom, pushed slightly: \\(\\omega\\) when horizontal and when lowest.<br>(3) Rod \\((m, L)\\) + end mass \\(m\\) dropped from horizontal to lowest point.<br>(4) Disc \\((m, R)\\) hinged at left rim dropped to lowest position.<br>(5) Vertical rod \\((m, L)\\) hinged at bottom, pushed slightly: find \\(\\omega, \\alpha, a_{\\text{com}}\\), and hinge force when horizontal (and when vertical rod hinged at top reaches lowest point).<br>(6) Rod hinged at top released from \\(37^\\circ\\) below horizontal? (diagram shows \\(37^\\circ\\) with vertical), find \\(\\omega\\) at lowest point.<br>(7) Rod hinged at \\(60^\\circ\\) above vertical dropped to lowest point.<br>(8) Disc \\((m, R)\\) rotating about horizontal diameter with point mass \\(m\\) fixed at top rim, pushed slightly: find \\(\\omega\\) and speed of particle at bottom.',
      diagram: {
        caption: 'Hinged rod & disc WET + hinge force series (PDF p. 190–194)',
        page: 192,
        box: [10, 10, 985, 985],
        kind: 'question'
      },
      answer: '(1) \\(\\sqrt{3g/L}\\); (2) \\(\\sqrt{3g/L},\\; \\sqrt{6g/L}\\); (3) \\(\\sqrt{9g/(4L)}\\); (4) \\(\\sqrt{4g/(3R)}\\); (5) Horz: \\(\\omega=\\sqrt{3g/L},\\; \\alpha=\\frac{3g}{2L},\\; N_y=\\frac{mg}{4},\\; N_x=\\frac{3mg}{2}\\); Lowest: \\(N_y=4mg\\); (6) \\(\\sqrt{3g/(5L)}\\); (7) \\(\\sqrt{9g/(2L)}\\); (8) \\(\\omega=\\sqrt{16g/(5R)},\\; v=R\\omega\\)',
      solutionHtml: `
        <ul>
          <li><strong>(1, 2)</strong> \\(mg\\frac{L}{2} = \\frac{1}{2}\\frac{mL^2}{3}\\omega^2 \\implies \\omega = \\sqrt{\\frac{3g}{L}}\\); for full drop \\(L\\), \\(\\omega = \\sqrt{\\frac{6g}{L}}\\).</li>
          <li><strong>(3)</strong> \\(mg\\frac{L}{2} + mgL = \\frac{1}{2}\\left(\\frac{4}{3}mL^2\\right)\\omega^2 \\implies \\omega = \\sqrt{\\frac{9g}{4L}}\\).</li>
          <li><strong>(4)</strong> \\(mgR = \\frac{1}{2}\\left(\\frac{3}{2}mR^2\\right)\\omega^2 \\implies \\omega = \\sqrt{\\frac{4g}{3R}}\\).</li>
          <li><strong>(5)</strong> When upright rod passes horizontal, \\(a_t = \\frac{L}{2}\\alpha = \\frac{3g}{4}\\) down and \\(a_c = \\frac{L}{2}\\omega^2 = \\frac{3g}{2}\\) toward hinge, so \\(mg - N_y = \\frac{3mg}{4} \\implies N_y = \\frac{mg}{4}\\) and \\(N_x = \\frac{3mg}{2}\\). At lowest position \\(a_c = 3g\\) up, so \\(N_y = 4mg\\).</li>
          <li><strong>(6)</strong> Drop of COM: \\(\\frac{L}{2}(1-\\cos 37^\\circ) = \\frac{L}{10} \\implies \\omega = \\sqrt{\\frac{3g}{5L}}\\).</li>
          <li><strong>(7)</strong> Drop of COM: \\(\\frac{L}{2}(1 + \\cos 60^\\circ) = \\frac{3L}{4} \\implies \\omega = \\sqrt{\\frac{9g}{2L}}\\).</li>
          <li><strong>(8)</strong> \\(mg(2R) = \\frac{1}{2}\\left(\\frac{mR^2}{4} + mR^2\\right)\\omega^2 \\implies \\omega = \\sqrt{\\frac{16g}{5R}}\\).</li>
        </ul>
      `
    },
    {
      qNo: 24,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: 'A uniform circular disc of radius \\(R\\) and mass \\(m\\) has a particle of mass \\(m\\) fixed at rim point \\(A\\). The disc rotates freely about a fixed horizontal chord \\(PQ\\) at distance \\(R/4\\) from centre \\(C\\) (with \\(AC \\perp PQ\\) and \\(A\\) at distance \\(5R/4\\) above \\(PQ\\)). Released from top position, find the linear speed of the particle at its lowest position. Also find the time taken for a spinning disc (\\(M, R, \\omega_0\\)) placed flat on a rough floor (\\(\\mu\\)) to stop.',
      diagram: {
        caption: 'Chord-pivoted disc & spinning disc on rough floor (PDF p. 194)',
        page: 194,
        box: [10, 505, 985, 985],
        kind: 'question'
      },
      answer: '(a) \\(v = \\dfrac{5R}{4}\\omega\\) where \\(\\omega = \\sqrt{\\dfrac{48g}{37R}}\\); (b) \\(t = \\dfrac{3\\omega_0 R}{4\\mu g}\\)',
      solutionHtml: `
        <p><strong>(a)</strong> COM of disc drops \\(2(R/4)\\) and particle drops \\(2(5R/4)\\): \\(W_g = 3mgR\\). Total MOI about chord \\(PQ\\): \\(I = \\frac{mR^2}{4} + m\\left(\\frac{R}{4}\\right)^2 + m\\left(\\frac{5R}{4}\\right)^2 = \\frac{37}{16}mR^2\\). Solving \\(3mgR = \\frac{1}{2}I\\omega^2\\) gives \\(\\omega = \\sqrt{\\frac{96g}{37R}}\\), \\(v = \\frac{5R}{4}\\omega\\).</p>
        <p><strong>(b)</strong> Integrate friction torque over annular rings: \\(\\tau = \\int_0^R \\mu\\sigma(2\\pi x\\,dx)gx = \\frac{2}{3}\\mu MgR = \\frac{MR^2}{2}\\alpha \\implies \\alpha = \\frac{4\\mu g}{3R}\\). Time to stop: \\(t = \\frac{\\omega_0}{\\alpha} = \\frac{3\\omega_0 R}{4\\mu g}\\).</p>
      `
    },
    {
      qNo: 25,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find angular momentum \\(\\vec{L}\\): (a) of a disc \\((m, R)\\), rod \\((m, L)\\) about centre, rod about end, square plate \\((m, L)\\), and a bicycle wheel of ring \\((M, R)\\) with 8 spokes of mass \\(M\\) and length \\(R\\) each rotating at \\(\\omega\\); (b) of a \\(2\\text{ kg}\\) particle at \\((3, 4)\\) moving along \\(+x\\) at \\(10\\text{ m/s}\\); (c) \\(2\\text{s}\\) after a \\(2\\text{ kg}\\) body is projected at \\(100\\text{ m/s}\\) at \\(37^\\circ\\) about projection point; (d) \\(2\\text{s}\\) after a \\(2\\text{ kg}\\) mass is dropped \\(10\\text{ m}\\) right of observer \\(O\\); (e) particle moving along line \\(y=4\\) at constant velocity \\(V_0\\hat{i}\\).',
      diagram: {
        caption: 'Angular momentum of rigid bodies & particles (PDF p. 195–196)',
        page: 196,
        box: [10, 10, 985, 985],
        kind: 'question'
      },
      answer: '(a) Wheel \\(L = \\left(MR^2 + \\frac{8MR^2}{3}\\right)\\omega = \\frac{11}{3}MR^2\\omega\\); (b) \\(-80\\hat{k}\\); (c) \\(-3200\\hat{k}\\); (d) \\(-400\\hat{k}\\); (e) Magnitude constant, direction constant',
      solutionHtml: `
        <ul>
          <li><strong>(b)</strong> \\(\\vec{L} = (3\\hat{i}+4\\hat{j})\\times 2(10\\hat{i}) = -80\\hat{k}\\text{ kg}\\cdot\\text{m}^2/\\text{s}\\).</li>
          <li><strong>(c)</strong> At \\(t=2\\text{ s}\\), \\(\\vec{r} = 160\\hat{i}+100\\hat{j}\\) and \\(\\vec{v} = 80\\hat{i}+40\\hat{j}\\), so \\(\\vec{L} = 2(160\\times 40 - 100\\times 80)\\hat{k} = -3200\\hat{k}\\).</li>
          <li><strong>(d)</strong> Speed at \\(2\\text{ s}\\) is \\(20\\text{ m/s}\\), \\(r_{\\perp}=10\\text{ m} \\implies L = 2(20)(10) = 400(-\\hat{k})\\).</li>
          <li><strong>(e)</strong> \\(\\vec{L} = mV_0 (r\\sin\\theta)(-\\hat{k}) = 4mV_0(-\\hat{k})\\) (both magnitude and direction remain constant).</li>
        </ul>
      `
    },
    {
      qNo: 26,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Apply angular momentum conservation about hinge/centre \\(O\\):<br>(1) Point mass \\(M\\) gently placed on rim of rotating disc \\((M, R, \\omega_0)\\). Find final \\(\\omega\\).<br>(2) Identical disc placed coaxially on rotating disc \\((I, \\omega_0)\\). Find final \\(\\omega\\) and work done by friction.<br>(3) Man of mass \\(m\\) stands at rim of stationary disc \\((M, R)\\) and starts walking along rim at \\(V_0\\) relative to the disc. Find \\(\\omega\\) of disc.',
      diagram: {
        caption: 'Coaxial disc drop, rim particle & walking man CLM (PDF p. 197–198)',
        page: 197,
        box: [420, 10, 985, 985],
        kind: 'question'
      },
      answer: '(1) \\(\\omega = \\dfrac{\\omega_0}{3}\\); (2) \\(\\omega = \\dfrac{\\omega_0}{2},\\; W_f = -\\dfrac{I\\omega_0^2}{4}\\); (3) \\(\\omega = -\\dfrac{mV_0}{(M/2+m)R}\\) (for \\(M=m: -\\frac{2V_0}{3R}\\) opposite)',
      solutionHtml: `
        <p>(1) \\(\\frac{MR^2}{2}\\omega_0 = \\left(\\frac{MR^2}{2} + MR^2\\right)\\omega \\implies \\omega = \\frac{\\omega_0}{3}\\).<br>
        (2) \\(I\\omega_0 = 2I\\omega \\implies \\omega = \\frac{\\omega_0}{2}\\), \\(W_f = \\frac{1}{2}(2I)\\left(\\frac{\\omega_0}{2}\\right)^2 - \\frac{1}{2}I\\omega_0^2 = -\\frac{I\\omega_0^2}{4}\\).<br>
        (3) \\(0 = \\frac{MR^2}{2}\\omega + m(V_0 + R\\omega)R \\implies \\omega = -\\frac{mV_0}{(M/2 + m)R}\\).</p>
      `
    },
    {
      qNo: 27,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: 'Find angular velocity \\(\\omega\\) just after collision in these hinge–collision problems (rod mass \\(m\\), length \\(L\\), particle mass \\(m\\), initial speed \\(V_0\\)):<br>(a) Hinged at top \\(O\\), particle sticks (\\(e=0\\)) at bottom end (or at \\(x = 3L/4\\)).<br>(b) Hinged at midpoint \\(O\\), particle sticks (\\(e=0\\)) at bottom end \\(L/2\\) from \\(O\\).<br>(c) Hinged at top \\(O\\), \\(e=1\\) or \\(e=1/2\\) collision at end \\(L\\) (or at \\(L/2\\)).<br>(d) Disc \\((m, R)\\) hinged at centre, particle sticks tangentially to rim.<br>(e) Particle hits bottom of top-hinged rod at angle \\(\\theta\\) to vertical and sticks (\\(e=0\\)).<br>(f) Center-hinged rod hit at top right & bottom left by two particles moving oppositely (both stick).<br>(g) Two rings of mass \\(m\\) each slide off the ends of a smooth rotating rod \\((m, L, \\omega_0)\\): find final \\(\\omega\\) and radial speed \\(V_1\\) of each ring.',
      diagram: {
        caption: 'Hinged rod & disc angular momentum collisions (PDF p. 198–200)',
        page: 199,
        box: [10, 10, 985, 985],
        kind: 'question'
      },
      answer: '(a) End: \\(\\frac{3V_0}{4L}\\), \\(x=3L/4\\): \\(\\frac{36V_0}{43L}\\); (b) \\(\\frac{3V_0}{2L}\\); (d) \\(\\frac{2V_0}{3R}\\); (e) \\(\\frac{3V_0\\sin\\theta}{4L}\\); (g) \\(\\omega = \\frac{\\omega_0}{7}\\), \\(V_1\\) from KE conservation',
      solutionHtml: `
        <p>Conserve angular momentum about hinge \\(O\\) before and after impact (hinge reaction passes through \\(O\\) so zero torque):<br>
        (a) End: \\(mV_0 L = \\left(mL^2 + \\frac{mL^2}{3}\\right)\\omega \\implies \\omega = \\frac{3V_0}{4L}\\). At \\(3L/4\\): \\(mV_0\\frac{3L}{4} = \\left(\\frac{9}{16}+\\frac{1}{3}\\right)mL^2\\omega \\implies \\omega = \\frac{36V_0}{43L}\\).<br>
        (b) \\(mV_0\\frac{L}{2} = \\left(\\frac{mL^2}{4} + \\frac{mL^2}{12}\\right)\\omega \\implies \\omega = \\frac{3V_0}{2L}\\).<br>
        (c) Use \\(mV_0 r = mV_1 r + \\frac{mL^2}{3}\\omega\\) simultaneously with \\(e = \\frac{r\\omega - V_1}{V_0}\\).<br>
        (d) \\(mV_0 R = \\left(mR^2 + \\frac{mR^2}{2}\\right)\\omega \\implies \\omega = \\frac{2V_0}{3R}\\).<br>
        (g) \\(\\frac{mL^2}{12}\\omega_0 = \\left(\\frac{mL^2}{12} + 2m\\frac{L^2}{4}\\right)\\omega = \\frac{7mL^2}{12}\\omega \\implies \\omega = \\frac{\\omega_0}{7}\\).</p>
      `
    },
    {
      qNo: 28,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: '(a) A \\(2\\text{ kg}\\) particle moving at \\(8\\text{ m/s}\\) strikes the bottom end of a top-hinged rod \\((2\\text{ kg}, 3\\text{ m})\\) on a smooth horizontal floor with \\(e = 1/2\\). Find \\(\\omega\\), final speed of particle \\(V_1\\), and impulse imparted by particle on the rod.<br>(b) A sharp horizontal impulse \\(J\\) hits a top-hinged rod \\((m, L)\\): (1) at bottom end \\(L\\), (2) at midpoint \\(L/2\\), (3) at angle \\(\\theta\\) at bottom end. Find \\(\\omega\\) and the impulse exerted by the hinge \\(J_H\\) in case (1).',
      diagram: {
        caption: 'Angular impulse and hinge impulse problems (PDF p. 200–201)',
        page: 200,
        box: [360, 10, 985, 985],
        kind: 'question'
      },
      answer: '(a) \\(\\omega = 3\\text{ rad/s},\\; V_1 = 5\\text{ m/s},\\; J_{\\text{on rod}} = +6\\text{ N}\\cdot\\text{s}\\); (b) \\(\\omega_1 = \\frac{3J}{mL},\\; \\omega_2 = \\frac{3J}{2mL},\\; \\omega_3 = \\frac{3J\\cos\\theta}{mL},\\; J_H = \\frac{J}{2}\\) forward',
      solutionHtml: `
        <p><strong>(a)</strong> \\(I = \\frac{mL^2}{3} = 6\\). \\(2(8)(3) = 2V_1(3) + 6\\omega \\implies V_1 + \\omega = 8\\), and \\(\\frac{1}{2} = \\frac{3\\omega - V_1}{8} \\implies 3\\omega - V_1 = 4 \\implies \\omega = 3\\text{ rad/s},\\; V_1 = 5\\text{ m/s}\\). Impulse on rod \\(= -\\Delta P_{\\text{particle}} = -2(5-8) = +6\\text{ N}\\cdot\\text{s}\\).</p>
        <p><strong>(b)</strong> \\(JL = \\frac{mL^2}{3}\\omega \\implies \\omega = \\frac{3J}{mL}\\), so \\(V_{\\text{com}} = \\frac{L}{2}\\omega = \\frac{3J}{2m}\\). Linear impulse: \\(J + J_H = mV_{\\text{com}} = \\frac{3J}{2} \\implies J_H = +\\frac{J}{2}\\).</p>
      `
    },
    {
      qNo: 29,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'In CRTM: (a) Find velocities of points A, B, C, D, E spaced \\(1\\text{ m}\\) apart on a vertical \\(4\\text{ m}\\) rod moving right at \\(V_C = 10\\text{ m/s}\\) with \\(\\omega = 7\\text{ rad/s}\\) CW. (b) Inclined rod (\\(L=4\\text{ m}\\)) at \\(60^\\circ\\) moving right at \\(10\\text{ m/s}\\) with \\(\\omega = 5\\text{ rad/s}\\) CW: find \\(\\vec{v}_A\\). (c) Find accelerations of points A (bottom), B (left), C (top) on a disc moving right with \\(a, \\omega, \\alpha\\) CW, and of a point A at \\(60^\\circ\\) on its upper-right rim.',
      diagram: {
        caption: 'CRTM velocity & acceleration vector drills (PDF p. 202–203)',
        page: 203,
        box: [10, 505, 985, 985],
        kind: 'question'
      },
      answer: '(a) \\(24\\hat{i}, 17\\hat{i}, 10\\hat{i}, 3\\hat{i}, -4\\hat{i}\\); (b) \\((10+5\\sqrt{3})\\hat{i}+5\\hat{j}\\); (c) \\(\\vec{a}_C = (a+R\\alpha)\\hat{i}-R\\omega^2\\hat{j}\\), \\(\\vec{a}_{60^\\circ} = (a+\\frac{\\sqrt{3}}{2}R\\alpha-\\frac{1}{2}R\\omega^2)\\hat{i}-(\\frac{1}{2}R\\alpha+\\frac{\\sqrt{3}}{2}R\\omega^2)\\hat{j}\\)',
      solutionHtml: `
        <p>Use \\(\\vec{v}_P = \\vec{v}_C + \\vec{\\omega}\\times\\vec{r}_{P/C}\\) and \\(\\vec{a}_P = \\vec{a}_C + \\vec{a}_{t, P/C} + \\vec{a}_{c, P/C}\\).</p>
      `
    },
    {
      qNo: 30,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find total kinetic energy of: (a) a disc \\((m, R)\\) moving at \\(V\\) with \\(\\omega\\) (and if under pure rolling); (b) a rod \\((m=2\\text{ kg}, L=2\\text{ m})\\) moving at \\(10\\text{ m/s}\\) and rotating at \\(6\\text{ rad/s}\\); (c) a disc \\((m, R)\\) moving at \\(V, \\omega\\) with a point mass \\(m\\) fixed at its top edge. Also find \\(V_0\\) and \\(\\omega\\) of a cylinder of radius \\(R = 2\\text{ m}\\) rolling without slipping between two planks moving right at \\(20\\text{ m/s}\\) (top) and \\(12\\text{ m/s}\\) (bottom).',
      diagram: {
        caption: 'CRTM KE & double-plank pure rolling (PDF p. 204, 206)',
        page: 204,
        box: [200, 10, 985, 495],
        kind: 'question'
      },
      answer: '(a) Pure rolling: \\(\\dfrac{3}{4}mV^2\\); (b) \\(112\\text{ J}\\); (c) \\(\\frac{3}{4}mR^2\\omega^2 + \\frac{1}{2}mV^2 + \\frac{1}{2}m(V+R\\omega)^2\\); Plank: \\(V_0 = 16\\text{ m/s},\\; \\omega = 2\\text{ rad/s}\\)',
      solutionHtml: `
        <p>(b) \\(KE = \\frac{1}{2}(2)(10)^2 + \\frac{1}{2}\\frac{2(2)^2}{12}(6)^2 = 100 + 12 = 112\\text{ J}\\).<br>
        Planks: \\(V_0 + R\\omega = 20\\) and \\(V_0 - R\\omega = 12 \\implies V_0 = 16\\text{ m/s},\\; R\\omega = 4 \\implies \\omega = 2\\text{ rad/s}\\).</p>
      `
    },
    {
      qNo: 31,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find acceleration \\(a\\), angular acceleration \\(\\alpha\\), and friction \\(f\\) for pure rolling under constant horizontal force \\(F\\):<br>(a) Solid sphere \\((M, R)\\) pulled by \\(F\\) at COM.<br>(b) Disc \\((m, R)\\) pulled by \\(F\\) at COM.<br>(c) Disc \\((m, R)\\) pulled by \\(F\\) at top rim.<br>(d) Ring \\((m, R)\\) pulled by \\(F\\) at top rim.<br>(e) Solid sphere \\((m, R)\\) resting on plank pulled by \\(F\\) (smooth floor).<br>(f) Upper plank pulled by \\(F\\) over disc on rough floor.<br>(g) Body \\((m, R, I)\\) pulled at height \\(x\\) above centre on a smooth floor (\\(\\mu = 0\\)) so it rolls without slipping: find \\(x\\) for general body, Ring, and Disc.',
      diagram: {
        caption: 'Force-driven rolling bodies & frictionless rolling height x = I/(mR) (PDF p. 206–207)',
        page: 207,
        box: [360, 505, 985, 985],
        kind: 'question'
      },
      answer: '(a) \\(a=\\frac{5F}{7M}, f=\\frac{2F}{7}\\); (b) \\(a=\\frac{2F}{3m}, f=\\frac{F}{3}\\); (c) \\(a=\\frac{4F}{3m}, f=\\frac{F}{3}\\) forward; (d) \\(a=\\frac{F}{m}, f=0\\); (g) \\(x = \\dfrac{I}{mR}\\) (Ring \\(R\\), Disc \\(R/2\\))',
      solutionHtml: `
        <p>Using \\(F - f = ma\\) (with \\(f\\) backward), \\(\\tau_{\\text{cm}} = I\\alpha\\), and \\(a = R\\alpha\\):</p>
        <ul>
          <li>(a) \\(fR = \\frac{2}{5}MR^2\\frac{a}{R} \\implies f = \\frac{2}{5}Ma \\implies a = \\frac{5F}{7M},\\; f = \\frac{2F}{7}\\).</li>
          <li>(b) \\(f = \\frac{ma}{2} \\implies a = \\frac{2F}{3m},\\; f = \\frac{F}{3}\\).</li>
          <li>(c) \\(FR + fR = \\frac{1}{2}mR^2\\frac{a}{R} \\implies F+f = \\frac{ma}{2}\\). Adding to \\(F-f=ma\\): \\(2F = \\frac{3}{2}ma \\implies a = \\frac{4F}{3m},\\; f = -\\frac{F}{3}\\) (forward).</li>
          <li>(d) \\(F+f = ma\\) and \\(F-f = ma \\implies f = 0,\\; a = F/m\\).</li>
          <li>(g) With \\(f=0\\), \\(F = ma\\) and \\(Fx = I(a/R) \\implies (ma)x = Ia/R \\implies x = \\frac{I}{mR}\\).</li>
        </ul>
      `
    },
    {
      qNo: 32,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: '(a) A disc \\((m, R)\\) rolls without slipping down a rough incline of height \\(h\\), length \\(L\\), angle \\(\\theta\\): find \\(v, \\omega, a_{\\text{com}}, \\alpha\\), translational KE, rotational KE, total KE, and time \\(t\\) to reach bottom.<br>(b) A ring \\((m, R)\\) and disc \\((m, R)\\) are released together from rest down a rough \\(37^\\circ\\) incline. Find their separation after \\(6\\text{ s}\\).<br>(c) A disc \\((m, R)\\) starts from rest down a half-rough (AB, vertical drop \\(h/2\\)) and half-smooth (BC, vertical drop \\(h/2\\)) incline of total height \\(h\\). Find \\(v_B, \\omega_B, v_C, \\omega_C\\).',
      diagram: {
        caption: 'Incline rolling: Disc, Ring-vs-Disc separation & half-rough incline (PDF p. 208–209)',
        page: 209,
        box: [10, 505, 985, 985],
        kind: 'question'
      },
      answer: '(a) \\(a=\\frac{2}{3}g\\sin\\theta,\\; v=\\sqrt{\\frac{4gh}{3}},\\; t=\\sqrt{\\frac{3L}{g\\sin\\theta}}\\); (b) \\(18\\text{ m}\\); (c) \\(v_B=\\sqrt{\\frac{2gh}{3}},\\; \\omega_B=\\frac{v_B}{R}=\\omega_C,\\; v_C=\\sqrt{\\frac{5gh}{3}}\\)',
      solutionHtml: `
        <p><strong>(b)</strong> \\(a_{\\text{disc}} = \\frac{2}{3}g\\sin 37^\\circ = 4\\text{ m/s}^2\\), \\(a_{\\text{ring}} = \\frac{1}{2}g\\sin 37^\\circ = 3\\text{ m/s}^2\\). Separation \\(= \\frac{1}{2}(4-3)(6)^2 = 18\\text{ m}\\).</p>
        <p><strong>(c)</strong> A→B: \\(mg\\frac{h}{2} = \\frac{3}{4}mv_B^2 \\implies v_B = \\sqrt{\\frac{2gh}{3}}\\), \\(\\omega_B = \\frac{v_B}{R}\\). B→C is smooth, so \\(\\omega_C = \\omega_B\\) stays constant and \\(mg\\frac{h}{2} = \\frac{1}{2}mv_C^2 - \\frac{1}{2}mv_B^2 \\implies v_C = \\sqrt{\\frac{5gh}{3}}\\).</p>
      `
    },
    {
      qNo: 33,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find angular momentum \\(\\vec{L}_P = I_C\\vec{\\omega} + \\vec{r}\\times m\\vec{v}_C\\):<br>(a) Disc \\((m, R)\\) moving at \\(V, \\omega\\) CW about ground point A and about top point B (height \\(2R\\)).<br>(b) Solid sphere moving at \\(V, \\omega = \\frac{2V}{3R}\\) CW about floor points A, B, C.<br>(c) Rod \\((m, L)\\) moving at \\(V, \\omega = \\frac{2V}{L}\\) about ground point A and about COM.<br>(d) Rod \\((m, L)\\) with particle \\(m\\) at bottom end moving at \\(V, \\omega\\): find \\(L\\) about system COM and about ground point A.<br>(e) Particle \\((m, V_0)\\) strikes end of free rod \\((m, L)\\) on smooth horizontal table (\\(e=0\\), or \\(e=1/2\\) at distance \\(x\\)), and sharp impulse \\(J\\) hits end A: find \\(V_{\\text{com}}\\) and \\(\\omega\\).',
      diagram: {
        caption: 'CRTM angular momentum & free-rod collisions/impulse (PDF p. 210–212)',
        page: 211,
        box: [10, 10, 985, 985],
        kind: 'question'
      },
      answer: '(a) \\(\\frac{mR^2\\omega}{2} + mVR\\) CW, \\(\\frac{mR^2\\omega}{2} - mVR\\) CW; (b) Same magnitude about A, B, C; (d) \\(L_{\\text{com}} = \\frac{5}{24}mL^2\\omega\\); (e) Stick at end: \\(V_c = \\frac{V_0}{2},\\; \\omega = \\frac{6V_0}{5L}\\); Impulse \\(J\\): \\(V_c = \\frac{J}{m},\\; \\omega = \\frac{6J}{mL}\\)',
      solutionHtml: `
        <p>(d) System COM lies \\(L/4\\) below rod midpoint: \\(I_C = \\left(\\frac{mL^2}{12}+m\\frac{L^2}{16}\\right)+m\\frac{L^2}{16} = \\frac{5}{24}mL^2\\).</p>
        <p>(e) For particle sticking to end of free rod: \\(mV_0 = 2mV_C \\implies V_C = V_0/2\\), and conserving \\(L\\) about system COM: \\(mV_0\\frac{L}{4} = \\frac{5}{24}mL^2\\omega \\implies \\omega = \\frac{6V_0}{5L}\\). For impulse \\(J\\) at end A of free rod: \\(V_C = J/m\\) and \\(J\\frac{L}{2} = \\frac{mL^2}{12}\\omega \\implies \\omega = \\frac{6J}{mL}\\).</p>
      `
    },
    {
      qNo: 34,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: '(a) Find minimum horizontal force \\(F\\) applied at height \\(6\\text{ m}\\) on a \\(10\\text{ kg}\\) cube of side \\(10\\text{ m}\\) on a sufficiently rough floor to topple it.<br>(b) A tall block of base \\(b\\) and height \\(h\\) stands on a sufficiently rough truck moving at speed \\(v\\). Find minimum stopping distance \\(l\\) so the truck stops without toppling the block.',
      diagram: {
        caption: 'Toppling cube & braking truck problem (PDF p. 212–213)',
        page: 213,
        box: [10, 10, 565, 495],
        kind: 'question'
      },
      answer: '(a) \\(F_{\\min} = \\dfrac{1000}{12} = \\dfrac{250}{3}\\text{ N}\\); (b) \\(l_{\\min} = \\dfrac{hv^2}{2bg}\\)',
      solutionHtml: `
        <p>(a) \\(F(6) = 100\\left(\\frac{10}{2}\\right) \\implies F = \\frac{500}{6} = \\frac{1000}{12}\\text{ N}\\).</p>
        <p>(b) Max truck deceleration without toppling: \\(ma\\frac{h}{2} \\le mg\\frac{b}{2} \\implies a_{\\max} = \\frac{b}{h}g\\). Stopping distance: \\(v^2 = 2a_{\\max}l \\implies l_{\\min} = \\frac{hv^2}{2bg}\\).</p>
      `
    },
    {
      qNo: 35,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: 'A bowling ball (solid sphere, mass \\(m\\), radius \\(R\\)) is thrown horizontally onto a rough floor (\\(\\mu\\)) with linear speed \\(V_0\\) and zero initial spin. Find: (a) the speed \\(V_f\\) and angular speed \\(\\omega_f\\) when pure rolling starts, and (b) total kinetic energy lost before pure rolling starts.',
      diagram: {
        caption: 'Bowling ball sliding-to-rolling problem (PDF p. 214)',
        page: 214,
        box: [105, 10, 985, 495],
        kind: 'question'
      },
      answer: '(a) \\(V_f = \\dfrac{5}{7}V_0,\\; \\omega_f = \\dfrac{5V_0}{7R}\\); (b) \\(\\Delta KE = -\\dfrac{1}{7}mV_0^2\\)',
      solutionHtml: `
        <p>Using angular momentum conservation about floor point \\(O\\) (friction & \\(mg, N\\) produce zero torque about \\(O\\)):</p>
        $$mV_0 R = mV_f R + \\frac{2}{5}mR^2\\left(\\frac{V_f}{R}\\right) = \\frac{7}{5}mRV_f \\implies V_f = \\frac{5}{7}V_0$$
        $$KE_f = \\frac{1}{2}mV_f^2\\left(1 + \\frac{2}{5}\\right) = \\frac{7}{10}m\\left(\\frac{25}{49}V_0^2\\right) = \\frac{5}{14}mV_0^2 \\implies \\Delta KE = \\frac{5}{14}mV_0^2 - \\frac{1}{2}mV_0^2 = -\\frac{1}{7}mV_0^2$$
      `
    },
    {
      qNo: 36,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: 'Find MOI of a semi-circular ring \\((M, R)\\) about a perpendicular axis passing through: (a) top apex \\(A\\), and (b) one endpoint \\(B\\). Next, find MOI of two identical rings \\((m, R)\\) welded at contact point \\(O\\) with orthogonal planes? (parallel planes side-by-side at \\(O\\) touching along rim) about a perpendicular axis through top rim \\(P\\) of the upper ring.',
      diagram: {
        caption: 'Semi-circular ring MOI & welded rings MOI (PDF p. 214–215)',
        page: 214,
        box: [140, 505, 985, 985],
        kind: 'question'
      },
      answer: 'Semi-ring: \\(I_A = 2MR^2\\left(1 - \\frac{2}{\\pi}\\right)\\), \\(I_B = 2MR^2\\); Two welded rings (perp to plane at P): \\(11.5\\,mR^2\\) (Wait: for two rings in same plane welded at O with P at opposite rim of top ring: upper ring tangent \\(= 2mR^2\\), lower ring COM at \\(3R\\) from P \\(= mR^2 + 9mR^2 = 10mR^2 \\implies 12mR^2\\); if lower ring plane is perpendicular to paper as drawn, \\(\\frac{mR^2}{2} + 9mR^2 = 9.5mR^2 \\implies 11.5mR^2\\)!)',
      solutionHtml: `
        <p>Semi-ring COM is at \\(x = \\frac{2R}{\\pi}\\) from \\(O\\), with \\(I_O = MR^2\\), so \\(I_C = MR^2 - Mx^2\\).</p>
        $$I_A = I_C + M(R - x)^2 = 2MR^2\\left(1 - \\frac{2}{\\pi}\\right), \\qquad I_B = I_C + M(R^2 + x^2) = 2MR^2$$
        <p>For the welded rings where the lower ring plane is perpendicular to upper ring: \\(I_P = (mR^2 + mR^2) + \\left(\\frac{mR^2}{2} + m(3R)^2\\right) = 11.5\\,mR^2\\).</p>
      `
    },
    {
      qNo: 37,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: '(a) A thin hoop of weight \\(500\\text{ N}\\) and radius \\(1\\text{ m}\\) rests on a rough \\(30^\\circ\\) inclined plane held by an upper tangent string parallel to the incline. Find the minimum coefficient of friction \\(\\mu_{\\min}\\) needed.<br>(b) A solid sphere of radius \\(R\\) and mass \\(m\\) rolls without slipping on a floor at \\(v\\) and climbs a hill to height \\(h\\). Find \\(h\\).<br>(c) A uniform rod AB \\((m, L)\\) held vertically on a smooth floor is slightly disturbed. Find \\(\\omega\\) and COM speed \\(v_C\\) when the rod makes angle \\(\\theta\\) with the horizontal.',
      diagram: {
        caption: 'Hoop on incline, rolling up hill & slipping vertical rod (PDF p. 215)',
        page: 215,
        box: [200, 10, 985, 985],
        kind: 'question'
      },
      answer: '(a) \\(\\mu_{\\min} = \\dfrac{1}{2\\sqrt{3}}\\); (b) \\(h = \\dfrac{7v^2}{10g}\\); (c) \\(\\omega = \\sqrt{\\dfrac{12g(1-\\sin\\theta)}{L(1+3\\cos^2\\theta)}},\\; v_C = \\omega\\frac{L}{2}\\cos\\theta\\)',
      solutionHtml: `
        <p>(a) Torque about centre gives \\(T = f\\); force balance gives \\(2f = mg\\sin 30^\\circ\\) and \\(N = mg\\cos 30^\\circ \\implies \\mu_{\\min} = \\frac{f}{N} = \\frac{\\tan 30^\\circ}{2} = \\frac{1}{2\\sqrt{3}}\\).<br>
        (b) \\(\\frac{1}{2}mv^2 + \\frac{1}{2}\\frac{2}{5}mv^2 = mgh \\implies h = \\frac{7v^2}{10g}\\).<br>
        (c) Instantaneous centre of rotation \\(O\\) lies at distance \\(d = \\frac{L}{2}\\cos\\theta\\) from COM, so \\(I_O = \\frac{mL^2}{12} + m\\frac{L^2}{4}\\cos^2\\theta\\). Energy conservation \\(mg\\frac{L}{2}(1-\\sin\\theta) = \\frac{1}{2}I_O\\omega^2\\) yields \\(\\omega\\) and \\(v_C = \\frac{L}{2}\\omega\\cos\\theta\\).</p>
      `
    },
    {
      qNo: 38,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: '(a) A solid sphere \\((m, r)\\) rests on a long plank \\((M)\\) on a smooth floor. The plank is suddenly given velocity \\(v\\). If friction between sphere and plank is \\(\\mu\\), find the time \\(t\\) after which pure rolling begins.<br>(b) A billiards ball \\((M, R)\\) at rest on a rough surface is hit horizontally by a cue at height \\(h\\) above centre, leaving with \\(v_0\\) and eventually rolling forward at \\(\\frac{9}{7}v_0\\). Find \\(h\\).<br>(c) A cube of side \\(a\\) sliding at \\(v\\) on a smooth floor hits a small obstacle at \\(P\\) inelastically and rotates about \\(P\\). Find minimum \\(v\\) to topple.',
      diagram: {
        caption: 'Sphere on plank, billiards cue h = 4R/5 & cube toppling over obstacle (PDF p. 216)',
        page: 216,
        box: [10, 10, 985, 985],
        kind: 'question'
      },
      answer: '(a) \\(t = \\dfrac{2v}{\\mu g\\left(7 + \\frac{2m}{M}\\right)}\\); (b) \\(h = \\dfrac{4}{5}R\\); (c) \\(v = \\sqrt{\\dfrac{8}{3}ga(\\sqrt{2}-1)}\\)',
      solutionHtml: `
        <p>(a) Sphere: \\(v_{\\text{cm}} = \\mu gt\\), \\(\\omega = \\frac{5\\mu g}{2r}t\\). Plank: \\(v_p = v - \\frac{\\mu mg}{M}t\\). Rolling condition \\(v_{\\text{cm}} + \\omega r = v_p\\) gives \\(t = \\frac{2v}{\\mu g(7 + 2m/M)}\\).</p>
        <p>(b) Cue gives \\(\\omega_0 = \\frac{5v_0 h}{2R^2}\\). Conserving \\(L\\) about floor contact \\(A\\): \\(Mv_0 R + \\frac{2}{5}MR^2\\omega_0 = \\frac{7}{5}MR\\left(\\frac{9}{7}v_0\\right) \\implies 1 + \\frac{h}{R} = \\frac{9}{5} \\implies h = \\frac{4}{5}R\\).</p>
        <p>(c) About corner \\(P\\): \\(mv\\frac{a}{2} = \\left(\\frac{ma^2}{6}+\\frac{ma^2}{2}\\right)\\omega_0 = \\frac{2}{3}ma^2\\omega_0 \\implies v = \\frac{4}{3}a\\omega_0\\). Rising COM to \\(a/\\sqrt{2}\\) gives \\(\\frac{1}{2}\\left(\\frac{2}{3}ma^2\\right)\\omega_0^2 = mg\\left(\\frac{a}{\\sqrt{2}}-\\frac{a}{2}\\right) \\implies v = \\sqrt{\\frac{8}{3}ga(\\sqrt{2}-1)}\\).</p>
      `
    },
    {
      qNo: 39,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: '(a) A bobbin (inner radius \\(r\\), outer radius \\(R\\)) rolls without slipping so thread end moves horizontally at \\(v\\). A board hinged at \\(B\\) leans against the bobbin at angle \\(\\alpha\\) to floor. Find angular velocity \\(\\omega\\) of the board.<br>(b) A cylinder \\((m, r)\\) hangs horizontally from two vertical strings wrapped around it and is released from rest. Find tension \\(T\\) in each string and speed \\(v\\) after falling distance \\(h\\).',
      diagram: {
        caption: 'Bobbin–board kinematics & hanging yo-yo cylinder (PDF p. 217)',
        page: 217,
        box: [140, 10, 900, 985],
        kind: 'question'
      },
      answer: '(a) \\(\\omega = \\dfrac{2v\\sin^2(\\alpha/2)\\cos(\\alpha/2)}{R+r}\\); (b) \\(T = \\dfrac{mg}{6},\\; v = \\sqrt{\\dfrac{4gh}{3}}\\)',
      solutionHtml: `
        <p>(a) Rolling bobbin gives \\(v_C = \\frac{vR}{R+r}\\), and matching normal velocity at contact distance \\(\\frac{R}{\\tan(\\alpha/2)}\\) yields \\(\\frac{\\omega R}{\\tan(\\alpha/2)} = v_C\\sin\\alpha \\implies \\omega = \\frac{2v\\sin^2(\\alpha/2)\\cos(\\alpha/2)}{R+r}\\).</p>
        <p>(b) \\(mg - 2T = ma\\) and \\(2Tr = \\frac{1}{2}mr^2\\frac{a}{r} \\implies 2T = \\frac{ma}{2}\\). Thus \\(a = \\frac{2g}{3},\\; T = \\frac{mg}{6},\\; v = \\sqrt{\\frac{4gh}{3}}\\).</p>
      `
    },
    {
      qNo: 40,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: '(a) A solid sphere \\((m, r)\\) rolls down a rough track AB from height \\(H\\), then climbs smooth track BC. Find maximum height \\(h\\) reached along BC.<br>(b) Find minimum perpendicular force \\(F\\) applied at centre \\(O\\) of a cylinder \\((M, R)\\) needed to pull it up a step of height \\(a < R\\).<br>(c) A solid sphere pure-rolls at \\(v_0\\) into a smooth vertical wall (elastic impact) and rebounds. Find change in angular momentum about corner \\(O\\), moment of impulse about \\(O\\), and final pure-rolling velocity.',
      diagram: {
        caption: 'Rough–smooth U-track, cylinder over step & sphere wall bounce (PDF p. 218–219)',
        page: 218,
        box: [10, 10, 985, 985],
        kind: 'question'
      },
      answer: '(a) \\(h = \\dfrac{5H}{7}\\); (b) \\(F_{\\min} = Mg\\sqrt{1 - \\left(\\frac{R-a}{R}\\right)^2}\\); (c) \\(\\Delta L_O = -2mv_0 R,\\; v_f = -\\dfrac{3}{7}v_0\\)',
      solutionHtml: `
        <p>(a) At B, \\(mgH = \\frac{7}{10}mV_{\\text{cm}}^2 \\implies K_{\\text{rot}} = \\frac{2}{7}mgH\\) stays locked on smooth BC, leaving \\(mgh = \\frac{5}{7}mgH \\implies h = \\frac{5H}{7}\\).</p>
        <p>(b) Balancing torque about step edge: \\(FR \\ge Mg\\sqrt{R^2-(R-a)^2}\\).</p>
        <p>(c) Wall reverses \\(v_0\\) leaving spin \\(\\omega_0 = v_0/R\\) unchanged! Conserving \\(L\\) about floor after rebound: \\(\\frac{2}{5}mR^2\\frac{v_0}{R} - mv_0 R = \\frac{7}{5}mRv_f \\implies v_f = -\\frac{3}{7}v_0\\).</p>
      `
    },
    {
      qNo: 41,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: '(a) A grooved disc \\((m, R)\\) rotating on a smooth horizontal axis at \\(\\omega_0\\) holds two balls of mass \\(m/2\\) each near its centre. When released, they slide out to the rim and leave. Find: (1) \\(\\omega\\) when balls reach the rim, (2) speed \\(v\\) of each ball relative to ground as they leave, and (3) work done by disc on one ball.<br>(b) A uniform solid hemisphere of radius \\(R\\) rests against a smooth vertical wall and rough floor with its flat circular base tilted \\(30^\\circ\\) to horizontal. Find \\(32\\mu_{\\min}\\).<br>(c) A disc \\((M=10\\text{ kg}, R=0.5\\text{ m})\\) spinning at \\(\\omega_0 = 10\\text{ rad/s}\\) on a smooth table is attached by a slack string to a block \\((m=5\\text{ kg})\\). Find final \\(\\omega\\) after the string becomes taut.',
      diagram: {
        caption: 'Grooved disc balls, leaning hemisphere (32μ=6) & disc–slack-string block (PDF p. 220)',
        page: 220,
        box: [10, 10, 985, 985],
        kind: 'question'
      },
      answer: '(a) \\(\\omega = \\frac{\\omega_0}{3},\\; v = \\frac{2R\\omega_0}{3},\\; W = \\frac{mR^2\\omega_0^2}{9}\\); (b) \\(32\\mu_{\\min} = 6\\); (c) \\(\\omega = 5\\text{ rad/s}\\)',
      solutionHtml: `
        <p><strong>(a)</strong> \\(\\frac{1}{2}mR^2\\omega_0 = \\left(\\frac{1}{2} + \\frac{1}{2} + \\frac{1}{2}\\right)mR^2\\omega \\implies \\omega = \\frac{\\omega_0}{3}\\). Energy conservation gives \\(v = \\frac{2R\\omega_0}{3}\\), and \\(W = \\frac{1}{2}\\left(\\frac{m}{2}\\right)v^2 = \\frac{mR^2\\omega_0^2}{9}\\).</p>
        <p><strong>(b)</strong> COM of hemisphere is at \\(\\frac{3R}{8}\\) from sphere centre \\(O\\). Torque about \\(O\\) (where \\(N_1, N_2\\) pass!): \\(fR = mg\\left(\\frac{3R}{8}\\cos 60^\\circ\\right) \\implies f = \\frac{3mg}{16} \\implies \\mu_{\\min} = \\frac{3}{16} \\implies 32\\mu = 6\\).</p>
        <p><strong>(c)</strong> \\(\\frac{1}{2}MR^2\\omega_0 = \\left(\\frac{1}{2}M + m\\right)R^2\\omega \\implies \\omega = \\frac{10(10)}{10+10} = 5\\text{ rad/s}\\).</p>
      `
    }
  ],
  mnemonics: [
    {
      title: '#SKC: Inclined Rod MOI Trick',
      trick: 'Rod ke saare mass ko neeche utar lo — L sin θ length ki seedhi rod ban jaayegi!',
      mapping: 'Instant MOI for a rod inclined at angle θ to the axis: I = m(L sin θ)² / 3.',
      pageRef: 170,
      memeDiagram: {
        caption: '#SKC Inclined rod projection trick (PDF p. 170)',
        page: 170,
        box: [560, 10, 725, 485],
        kind: 'meme'
      }
    },
    {
      title: '#SKC: Position Vector r Tail-to-Head Rule',
      trick: 'r woh vector hai jiski pooch (tail) wahan par hai jiske about torque/L pooch raha hai, aur mundi (head) wahan hai jahan Force/COM hai.',
      mapping: 'Prevents sign errors in τ = r × F and L_P = I_C ω + r × mv_C.',
      pageRef: 180,
      memeDiagram: {
        caption: '#SKC Torque vector r rule (PDF p. 180)',
        page: 180,
        box: [655, 505, 795, 985],
        kind: 'meme'
      }
    },
    {
      title: '#SKC: Real Pulley Master Acceleration Shortcut',
      trick: 'Add Σ(I/R²) in the denominator alongside Σm to turn any NLM ideal pulley formula into a Rotational real pulley formula!',
      mapping: 'a = (Driving Force - Opposing Force) / (m₁ + m₂ + I₁/R₁² + I₂/R₂²).',
      pageRef: 189,
      memeDiagram: {
        caption: 'PW Real Pulley surprise shortcut table (PDF p. 189)',
        page: 189,
        box: [420, 10, 985, 985],
        kind: 'meme'
      }
    },
    {
      title: '#SKC: Three Weapons to Break Any Rolling Question',
      trick: '1. F = ma, 2. τ_com = I_com α, 3. a = Rα (Pure rolling mein agar friction laga toh static f_s lagega!).',
      mapping: 'Follow these 3 equations mechanically; if f turns out negative, friction just acts opposite to your guess.',
      pageRef: 206,
      memeDiagram: {
        caption: '#SKC Three rolling weapons (PDF p. 206)',
        page: 206,
        box: [10, 505, 225, 985],
        kind: 'meme'
      }
    },
    {
      title: '#SKC: Rolling Friction Nature Rule',
      trick: 'Agar slipping hui toh friction kinetic lagega; agar Pure Rolling hai toh agar laga toh f hamesha static hi lagega!',
      mapping: 'Static friction does zero work in pure rolling on fixed ground, so total mechanical energy is conserved.',
      pageRef: 205,
      memeDiagram: {
        caption: '#SKC Pure rolling vs slipping friction (PDF p. 205)',
        page: 205,
        box: [755, 10, 965, 490],
        kind: 'meme'
      }
    },
    {
      title: '#SKC: Symmetry Cavity / Folding Trick',
      trick: 'Apne mann se identical half/quarter/sector jodd kar poori Disc ya Square bana lo, phir total MOI divide kar do!',
      mapping: 'Gives I = mR²/2 instantly for semi-disc, quarter-disc, and any circular sector.',
      pageRef: 177,
      memeDiagram: {
        caption: 'Sector & symmetry completion trick (PDF p. 177–178)',
        page: 177,
        box: [880, 505, 985, 985],
        kind: 'meme'
      }
    },
    {
      title: '#SKC: Equilibrium Torque & Gravity Rule',
      trick: 'τ ki calculation ke liye mg ko COM par lagao, aur aag se daro mat — jo dar gaya samjho mar gaya!',
      mapping: 'Always check both ΣF = 0 and Στ = 0 about a point where maximum unknown forces pass.',
      pageRef: 182,
      memeDiagram: {
        caption: 'Equilibrium SKC tip (PDF p. 182)',
        page: 182,
        box: [285, 505, 580, 985],
        kind: 'meme'
      }
    }
  ],
  importantPoints: [
    {
      title: '#काम का डब्बा: Perpendicular Axis Theorem Constraints',
      category: 'Kaam Ka Dabba',
      syllabusTag: 'JEE Main & Adv',
      detailHtml: `
        <p>Valid <strong>ONLY for planar (2D) bodies</strong>. \\(I_z = I_x + I_y\\) where \\(I_x, I_y\\) lie in the plane and are perpendicular; their intersection point does <em>not</em> need to be the COM.</p>
      `,
      diagram: {
        caption: '#काम का डब्बा — Perpendicular Axis Theorem rules (PDF p. 173)',
        page: 173,
        box: [565, 505, 985, 985],
        kind: 'dabba'
      }
    },
    {
      title: '#काम का डब्बा: Square Plate Any In-Plane Axis Through Centre',
      category: 'Kaam Ka Dabba',
      syllabusTag: 'JEE Main & Adv',
      detailHtml: `
        <p>A square plate of mass \\(m\\) and side \\(L\\) has the <strong>exact same MOI \\(\\dfrac{mL^2}{12}\\)</strong> about <em>every</em> axis in its plane passing through its centre (horizontal, vertical, diagonal, or any arbitrary angle)!</p>
      `,
      diagram: {
        caption: '#काम का डब्बा — Square plate symmetry (PDF p. 175)',
        page: 175,
        box: [175, 505, 675, 985],
        kind: 'dabba'
      }
    },
    {
      title: '#काम का डब्बा: Complete MOI Pictorial Formula Sheet',
      category: 'Kaam Ka Dabba',
      syllabusTag: 'JEE Main & Adv',
      detailHtml: `
        <p>All standard MOIs at a glance: Rod end \\(mL^2/3\\), Rod centre \\(mL^2/12\\), Ring/Arc/Hollow Cylinder \\(mR^2\\), Disc/Sector/Solid Cylinder/Hollow Cone \\(mR^2/2\\), Solid Cone \\(3mR^2/10\\), Solid Sphere \\(2mR^2/5\\), Hollow Sphere \\(2mR^2/3\\).</p>
      `,
      diagram: {
        caption: '#काम का डब्बा — All Rigid Body MOIs (PDF p. 179)',
        page: 179,
        box: [10, 505, 985, 985],
        kind: 'dabba'
      }
    },
    {
      title: '#काम का डब्बा: Torque = 0 ⇒ Angular Momentum Conserved',
      category: 'Kaam Ka Dabba',
      syllabusTag: 'JEE Main & Adv',
      detailHtml: `
        <p>Just as \\(\\vec{F}_{\\text{ext}} = 0 \\implies \\vec{P} = \\text{const}\\), similarly \\(\\vec{\\tau}_{\\text{ext}} = 0\\) about a point \\(\\implies \\vec{L} = \\text{const}\\) about that point! Note: when \\(I\\) decreases (e.g., folding arms), \\(\\omega\\) increases and kinetic energy \\(KE = L^2/(2I)\\) <em>increases</em>.</p>
      `,
      diagram: {
        caption: '#काम का डब्बा — Angular Momentum Conservation (PDF p. 197)',
        page: 197,
        box: [40, 10, 415, 495],
        kind: 'dabba'
      }
    },
    {
      title: '#काम का डब्बा: Incline Rolling Race & Frictionless Rolling Height',
      category: 'Formula',
      syllabusTag: 'JEE Main & Adv',
      detailHtml: `
        <p>Down a rough incline: \\(a = \\dfrac{g\\sin\\theta}{1 + I/(mR^2)}\\). Larger \\(I/(mR^2)\\) means smaller \\(a\\), smaller \\(v_f\\), larger time, and larger rotational KE fraction. And on a <strong>smooth horizontal floor</strong> (\\(\\mu = 0\\)), pure rolling still happens if external force is applied at height \\(x = \\dfrac{I}{mR}\\) above the centre!</p>
      `,
      diagram: {
        caption: 'Incline rolling summary & race order (PDF p. 208)',
        page: 208,
        box: [145, 505, 455, 985],
        kind: 'dabba'
      }
    }
  ]
};
