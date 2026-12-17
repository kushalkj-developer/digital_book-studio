import { Chapter } from '../../types/book';

export const ch9Gravitation: Chapter = {
  id: 'ch9-gravitation',
  number: 9,
  title: 'Gravitation',
  bookPageRange: '248 - 266',
  pdfPageStart: 250,
  notes: [
    {
      heading: '1. Newton\'s Law of Gravitation & Superposition',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>Every pair of point masses \\(m_1, m_2\\) separated by distance \\(r\\) attracts each other with equal and opposite gravitational force along the line joining them:</p>
        $$F = \\frac{Gm_1 m_2}{r^2}, \\qquad G = 6.67\\times 10^{-11}\\text{ N}\\cdot\\text{m}^2/\\text{kg}^2$$
        <ul>
          <li>Always attractive, acts along the line joining the two masses, forms an action–reaction pair (\\(|\\vec{F}_{12}| = |\\vec{F}_{21}|\\)), and is a <strong>conservative central force</strong>.</li>
          <li><strong>Superposition Principle:</strong> Net gravitational force on a mass due to multiple point masses is the vector sum \\(\\vec{F}_{\\text{net}} = \\sum \\vec{F}_i\\).</li>
          <li><strong>Uniform Rod & Point Mass:</strong> Force between point mass \\(m_1\\) at distance \\(a\\) from the near end of a uniform rod \\((m_2, L)\\) along its axis:
            $$F = \\frac{Gm_1 m_2}{a(a+L)}$$</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Newton Law of Gravitation & Superposition (PDF p. 250)',
          page: 250,
          box: [280, 10, 820, 495],
          kind: 'theory'
        },
        {
          caption: 'Symmetric Zero-Field Cases (PDF p. 253)',
          page: 253,
          box: [560, 505, 985, 985],
          kind: 'theory'
        }
      ]
    },
    {
      heading: '2. Gravitational Field (E_g) & Variation of g',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Gravitational Field Intensity (\\(\\vec{E}_g\\)):</strong> Gravitational force per unit test mass, always directed <em>towards</em> the source mass:</p>
        $$\\vec{E}_g = \\lim_{m_0\\to 0}\\frac{\\vec{F}_{\\text{net}}}{m_0}, \\qquad E_{g,\\text{point}} = \\frac{Gm}{r^2}$$
        <h4>Standard Field Distributions & Graphs</h4>
        <ul>
          <li><strong>Uniform Rod (\\(m, L\\)) along axis at distance \\(a\\):</strong> \\(E_g = \\dfrac{Gm}{a(a+L)}\\).</li>
          <li><strong>Circular Arc (angle \\(\\theta\\), radius \\(r\\)):</strong> \\(E_g = \\dfrac{2G\\lambda}{r}\\sin\\left(\\frac{\\theta}{2}\\right)\\); for semi-circular ring \\(\\frac{2G\\lambda}{R} = \\frac{2Gm}{\\pi R^2}\\).</li>
          <li><strong>Uniform Ring (\\(m, R\\)) on axis at \\(x\\):</strong> \\(E_g = \\dfrac{Gmx}{(R^2+x^2)^{3/2}}\\) (max at \\(x = \\pm R/\\sqrt{2}\\)).</li>
          <li><strong>Hollow Sphere (Shell \\(m, R\\)):</strong> Inside (\\(r&lt;R\\)) \\(E_g = 0\\); Outside/Surface (\\(r\\ge R\\)) \\(E_g = \\dfrac{Gm}{r^2}\\).</li>
          <li><strong>Hollow Hemisphere (\\(m, R\\)) at base centre \\(O\\):</strong> \\(E_g = \\dfrac{Gm}{2R^2}\\).</li>
          <li><strong>Solid Sphere (\\(m, R\\)):</strong> Outside \\(E_g = \\dfrac{Gm}{r^2}\\); Inside (\\(r&lt;R\\)) \\(E_g = \\dfrac{Gmr}{R^3}\\).</li>
        </ul>
        <h4>Variation of Acceleration Due to Gravity (\\(g\\))</h4>
        <ul>
          <li><strong>Surface:</strong> \\(g_0 = \\dfrac{GM}{R^2} = \\dfrac{4}{3}\\pi G\\rho R \\approx 9.8\\text{ m/s}^2\\).</li>
          <li><strong>Altitude \\(h\\):</strong> \\(g_h = \\dfrac{g_0}{(1+h/R)^2}\\); for \\(h \\ll R\\), \\(g_h \\approx g_0\\left(1 - \\dfrac{2h}{R}\\right)\\).</li>
          <li><strong>Depth \\(d\\):</strong> \\(g_d = g_0\\left(1 - \\dfrac{d}{R}\\right) = \\dfrac{GM(R-d)}{R^3}\\).</li>
          <li><strong>Earth\'s Rotation at latitude \\(\\theta\\):</strong> \\(g\' = g_0 - R\\omega^2\\cos^2\\theta\\) (minimum at equator \\(g_0 - R\\omega^2\\), unchanged at poles \\(g_0\\)).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Gravitational field formulas & Eg–r graphs (PDF p. 259)',
          page: 259,
          box: [10, 10, 985, 985],
          kind: 'graph'
        },
        {
          caption: 'Variation of g with altitude, depth & latitude (PDF p. 260–261)',
          page: 260,
          box: [10, 10, 620, 495],
          kind: 'theory'
        }
      ]
    },
    {
      heading: '3. Gravitational Potential Energy (U), Potential (V) & Field Relation',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>Taking \\(U(\\infty) = 0\\), the gravitational potential energy of two point masses \\(m_1, m_2\\) at separation \\(r\\) is strictly negative:</p>
        $$U(r) = -\\frac{Gm_1 m_2}{r}, \\qquad W_{\\text{ext}} = \\Delta U = U_f - U_i = -W_{\\text{grav}}$$
        <p><strong>Gravitational Potential (\\(V\\))</strong> is a <em>scalar</em> (work done per unit mass by an external agent slowly bringing a unit mass from \\(\\infty\\)):</p>
        <ul>
          <li><strong>Point Mass:</strong> \\(V = -\\dfrac{Gm}{r}\\).</li>
          <li><strong>Uniform Ring (\\(m, R\\)) at axial distance \\(x\\):</strong> \\(V = -\\dfrac{Gm}{\\sqrt{R^2 + x^2}}\\) (at centre \\(-\\frac{Gm}{R}\\)).</li>
          <li><strong>Thin Rod (\\(m, L\\)) along axis at distance \\(a\\):</strong> \\(V = -\\dfrac{Gm}{L}\\ln\\left(\\dfrac{a+L}{a}\\right)\\).</li>
          <li><strong>Hollow Sphere (\\(m, R\\)):</strong> Outside \\(-\\dfrac{Gm}{r}\\); Surface &amp; Inside (constant!) \\(V = -\\dfrac{Gm}{R}\\).</li>
          <li><strong>Solid Sphere (\\(m, R\\)):</strong> Outside \\(-\\dfrac{Gm}{r}\\); Inside (\\(r&lt;R\\)) \\(V = -\\dfrac{Gm(3R^2 - r^2)}{2R^3}\\); at centre \\(V_0 = -\\dfrac{3Gm}{2R}\\) (non-zero even though \\(E_g = 0\\)!).</li>
        </ul>
        <h4>Field–Potential Differential &amp; Integral Relations</h4>
        $$E_x = -\\frac{\\partial V}{\\partial x},\\; E_y = -\\frac{\\partial V}{\\partial y},\\; E_z = -\\frac{\\partial V}{\\partial z}; \\qquad \\Delta V = V_f - V_i = -\\int \\vec{E}_g\\cdot d\\vec{r}$$
      `,
      diagrams: [
        {
          caption: 'Potential due to ring, rod, hollow sphere & solid sphere (PDF p. 262–263)',
          page: 262,
          box: [360, 505, 985, 985],
          kind: 'theory'
        }
      ]
    },
    {
      heading: '4. Satellite Motion, Escape Velocity & Kepler\'s Laws',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <h4>Circular Satellite Orbit (Planet \\(M\\), Satellite \\(m\\), Orbit Radius \\(r\\))</h4>
        $$v_{\\text{orb}} = \\sqrt{\\frac{GM}{r}}, \\qquad T = \\frac{2\\pi r}{v_{\\text{orb}}} = 2\\pi\\sqrt{\\frac{r^3}{GM}} \\; (T^2 \\propto r^3), \\qquad \\omega = \\sqrt{\\frac{GM}{r^3}}$$
        $$K = +\\frac{GMm}{2r}, \\qquad U = -\\frac{GMm}{r}, \\qquad E_{\\text{total}} = K + U = -\\frac{GMm}{2r}$$
        <p><strong>Magnitude relation:</strong> \\(|E_{\\text{total}}| = K = \\dfrac{|U|}{2}\\).</p>
        <h4>Geostationary Satellites</h4>
        <ul>
          <li>\\(T = 24\\text{ hours}\\), revolves west-to-east in the <strong>equatorial plane</strong> (only planes passing through Earth\'s centre are valid orbits!), at \\(r \\approx 42500\\text{ km}\\) (altitude \\(h \\approx 36000\\text{ km}\\)).</li>
        </ul>
        <h4>Escape Speed</h4>
        $$v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2g_0 R} \\approx 11.2\\text{ km/s (Earth)}$$
        <p>Independent of projected object's mass and projection angle; depends only on planet's mass, radius, and launch location.</p>
        <h4>Kepler\'s Laws of Planetary Motion</h4>
        <ol>
          <li><strong>Law of Orbits:</strong> Planets move in elliptical orbits with the Sun at one focus.</li>
          <li><strong>Law of Areas:</strong> Areal velocity \\(\\dfrac{dA}{dt} = \\dfrac{L}{2m} = \\text{constant}\\) (equivalent to conservation of angular momentum about Sun: \\(m v_1 r_1 = m v_2 r_2\\)).</li>
          <li><strong>Law of Periods:</strong> \\(T^2 \\propto a^3\\), where \\(a\\) is the semi-major axis.</li>
        </ol>
      `,
      diagrams: [
        {
          caption: 'Satellite K, U, E vs r energy graph & geostationary orbit (PDF p. 255–256)',
          page: 255,
          box: [10, 505, 520, 985],
          kind: 'graph'
        },
        {
          caption: 'Kepler Second Law areal velocity & angular momentum (PDF p. 258)',
          page: 258,
          box: [340, 505, 985, 985],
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
      questionHtml: 'Find the net gravitational force on the mass placed at vertex \\(C\\) of an equilateral triangle of side \\(l\\) in two cases:<br>(a) \\(m\\) at A, \\(m\\) at B, \\(m\\) at C.<br>(b) \\(2m\\) at top vertex, \\(3m\\) at left vertex, and \\(m\\) at right vertex.',
      diagram: {
        caption: 'Equilateral triangle net gravitational force (PDF p. 250)',
        page: 250,
        box: [100, 505, 985, 985],
        kind: 'question'
      },
      answer: '(a) \\(\\dfrac{\\sqrt{3}\\,Gm^2}{l^2}\\); (b) \\(\\dfrac{\\sqrt{19}\\,Gm^2}{l^2}\\)',
      solutionHtml: `
        <p>(a) Two equal forces \\(F = \\frac{Gm^2}{l^2}\\) at \\(60^\\circ\\): \\(F_{\\text{net}} = \\sqrt{F^2+F^2+2F^2\\cos 60^\\circ} = F\\sqrt{3}\\).</p>
        <p>(b) Forces \\(2F\\) and \\(3F\\) at \\(60^\\circ\\): \\(F_{\\text{net}} = \\sqrt{(2F)^2 + (3F)^2 + 2(2F)(3F)\\cos 60^\\circ} = F\\sqrt{4+9+6} = \\sqrt{19}\\,F\\).</p>
      `
    },
    {
      qNo: 2,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find net gravitational force on point mass \\(m\\) in these square arrangements of side \\(l\\):<br>(a) \\(m\\) at all four corners (force on corner D).<br>(b) Corners clockwise from top-left: \\(4m, 2m, m\\) at bottom-left? (specifically bottom-left \\(m\\), top-left \\(4m\\), top-right \\(2m\\), bottom-right \\(3m\\) — PDF p. 251 shows \\(4m\\) top-left, \\(2m\\) top-right, \\(3m\\) bottom-right, \\(m\\) bottom-left).<br>(c) Mass \\(m\\) at centre of square with \\(6m\\) top-left, \\(3m\\) bottom-left, \\(2m\\) bottom-right (Wait: top-right also \\(m\\)? Vector arrows show \\(6F, 3F, 2F\\) giving \\(5F\\) along diagonal).<br>(d) Symmetric square & equilateral triangle with \\(m\\) at centre.',
      diagram: {
        caption: 'Square corner & centre superposition problems (PDF p. 251)',
        page: 251,
        box: [10, 10, 985, 985],
        kind: 'question'
      },
      answer: '(a) \\(\\frac{Gm^2}{l^2}\\left(\\sqrt{2}+\\frac{1}{2}\\right)\\); (b) \\(\\left(3+\\frac{1}{\\sqrt{2}}\\right)\\hat{i} + \\left(4+\\frac{1}{\\sqrt{2}}\\right)\\hat{j}\\) times \\(\\frac{Gm^2}{l^2}\\); (c) \\(\\dfrac{10Gm^2}{l^2}\\); (d) \\(0\\)',
      solutionHtml: `
        <p>(a) Side forces \\(F, F\\) give \\(F\\sqrt{2}\\) along diagonal + opposite corner force \\(\\frac{F}{2}\\): \\(F(\\sqrt{2}+1/2)\\).</p>
        <p>(b) Do NOT wrongly add \\(5F + F = 6F\\)! Resultant of \\(3F\\hat{i}\\) and \\(4F\\hat{j}\\) is not along \\(45^\\circ\\), so add vectorially: \\(\\vec{F}_{\\text{net}} = \\left(3+\\frac{1}{\\sqrt{2}}\\right)F\\hat{i} + \\left(4+\\frac{1}{\\sqrt{2}}\\right)F\\hat{j}\\).</p>
        <p>(c) Opposite \\(6F\\) and \\(2F\\) net to \\(4F\\) perpendicular to \\(3F\\), giving resultant \\(\\sqrt{4^2+3^2}F = 5F\\), where \\(F = \\frac{Gm^2}{(l/\\sqrt{2})^2} = \\frac{2Gm^2}{l^2} \\implies F_{\\text{net}} = \\frac{10Gm^2}{l^2}\\).</p>
      `
    },
    {
      qNo: 3,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: '(a) Mass \\(m_1\\) moves in a circular orbit of radius \\(r\\) around fixed \\(m_2\\): find orbital speed.<br>(b) Find net force on \\(m\\) placed midway between fixed \\(4m\\) and \\(9m\\) separated by \\(2l\\).<br>(c) Where should \\(m\\) be placed between fixed \\(16m\\) and \\(9m\\) separated by \\(2l\\) so net force on \\(m\\) is zero (null point)?',
      diagram: {
        caption: 'Null point & 1D collinear force questions (PDF p. 252)',
        page: 252,
        box: [100, 10, 985, 495],
        kind: 'question'
      },
      answer: '(a) \\(v = \\sqrt{\\dfrac{Gm_2}{r}}\\); (b) \\(\\dfrac{5Gm^2}{l^2}\\) toward \\(9m\\); (c) \\(x = \\dfrac{8l}{7}\\) from \\(16m\\) (\\(\\dfrac{6l}{7}\\) from \\(9m\\))',
      solutionHtml: `
        <p>(b) \\(F_{\\text{net}} = \\frac{G(9m)m}{l^2} - \\frac{G(4m)m}{l^2} = \\frac{5Gm^2}{l^2}\\).<br>
        (c) \\(\\frac{16}{x^2} = \\frac{9}{(2l-x)^2} \\implies \\frac{4}{x} = \\frac{3}{2l-x} \\implies 8l - 4x = 3x \\implies x = \\frac{8l}{7}\\) from \\(16m\\).</p>
      `
    },
    {
      qNo: 4,
      tag: 'SSSQ',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: '(a) Two point masses \\(m\\) each separated by \\(2r\\) revolve in circular paths about their common COM under mutual gravity. Find their speed.<br>(b) Four equal masses \\(m\\) at the corners of a square of side \\(l\\) revolve in a circle under mutual gravitational attraction. Find their angular speed \\(\\omega\\).<br>(c) Derive the gravitational force between a uniform rod \\((m_2, l)\\) and a collinear point mass \\(m_1\\) at distance \\(a\\) from the near end.',
      diagram: {
        caption: 'Binary star, 4-mass revolving square & rod–mass force (PDF p. 252–253)',
        page: 252,
        box: [70, 505, 985, 985],
        kind: 'question'
      },
      answer: '(a) \\(v = \\sqrt{\\dfrac{Gm}{4r}}\\); (b) \\(\\omega = \\sqrt{\\dfrac{Gm}{l^3/\\sqrt{2}}\\left(\\sqrt{2}+\\frac{1}{2}\\right)}\\); (c) \\(F = \\dfrac{Gm_1 m_2}{a(a+l)}\\)',
      solutionHtml: `
        <p>(a) \\(\\frac{Gm^2}{(2r)^2} = \\frac{mv^2}{r} \\implies v = \\sqrt{\\frac{Gm}{4r}}\\).</p>
        <p>(b) Radius \\(r = \\frac{l}{\\sqrt{2}}\\). Centripetal force \\(\\frac{Gm^2}{l^2}\\left(\\sqrt{2}+\\frac{1}{2}\\right) = mr\\omega^2 \\implies \\omega = \\sqrt{\\frac{Gm\\sqrt{2}}{l^3}\\left(\\sqrt{2}+\\frac{1}{2}\\right)}\\).</p>
        <p>(c) Integrate \\(dF = \\frac{Gm_1(m_2/l)dx}{x^2}\\) from \\(a\\) to \\(a+l\\): \\(F = \\frac{Gm_1 m_2}{a(a+l)}\\).</p>
      `
    },
    {
      qNo: 5,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find net gravitational field \\(\\vec{E}_g\\) at point A in the cases shown:<br>(1) Point mass \\(m\\) at distance \\(r\\).<br>(2) Two fixed \\(m\\) at corners of equilateral triangle of side \\(l\\).<br>(3) \\(2m\\) and \\(3m\\) fixed at corners of equilateral triangle of side \\(l\\).<br>(4) Three equal \\(m\\) at corners of square of side \\(l\\).<br>(5) \\(4m, 2m, 3m\\) at the other three corners of a square of side \\(l\\) (A has \\(m\\)? Find field at A).<br>(6) Uniform rod \\((m, L)\\) along its axis at distance \\(a\\) from near end.<br>(7) Centre of regular hexagon with one vertex mass missing (remaining 5 vertices have \\(m\\) each, side \\(a\\)).',
      diagram: {
        caption: 'Gravitational field superposition & hexagon symmetry (PDF p. 254–255)',
        page: 254,
        box: [10, 10, 985, 985],
        kind: 'question'
      },
      answer: '(1) \\(\\frac{Gm}{r^2}\\); (2) \\(\\frac{\\sqrt{3}Gm}{l^2}\\); (3) \\(\\frac{\\sqrt{19}Gm}{l^2}\\); (4) \\(\\frac{Gm}{l^2}\\left(\\sqrt{2}+\\frac{1}{2}\\right)\\); (5) \\(\\left(3+\\frac{1}{\\sqrt{2}}\\right)\\hat{i}+\\left(4+\\frac{1}{\\sqrt{2}}\\right)\\hat{j}\\) times \\(\\frac{Gm}{l^2}\\); (6) \\(\\frac{Gm}{a(a+L)}\\); (7) \\(\\dfrac{Gm}{a^2}\\) toward empty corner',
      solutionHtml: `
        <p>(1)–(6) Identical vector algebra to force with \\(F = Gm^2/l^2\\) replaced by \\(E = Gm/l^2\\).<br>
        (7) By symmetry, full 6-mass hexagon gives \\(E_O = 0\\). Removing one mass leaves an unbalanced attraction equal and opposite to the missing mass, giving \\(E_O = \\frac{Gm}{a^2}\\) opposite to the empty vertex? Wait: toward the remaining opposite mass! (Since vector sum of 5 + missing = 0, sum of 5 = -(field toward missing) = field away from missing, i.e., toward the diametrically opposite mass).</p>
      `
    },
    {
      qNo: 6,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find gravitational potential energy \\(U\\) of the point-mass systems shown: (1) two masses \\(m_1, m_2\\) at \\(r\\); (2) three masses \\(m_1, m_2, m_3\\) on triangle of side \\(l\\); (3) three equal masses \\(m\\) on equilateral triangle of side \\(l\\); (4) four masses \\(m_1, m_2, m_3, m_4\\) on square of side \\(l\\); (5) four equal masses \\(m\\) on square of side \\(l\\). Also find external work done to expand an equilateral triangle of side \\(l\\) (masses \\(m\\) each) to side \\(2l\\).',
      diagram: {
        caption: 'System potential energy & external work done (PDF p. 254–255)',
        page: 254,
        box: [245, 505, 985, 985],
        kind: 'question'
      },
      answer: '(3) \\(-\\dfrac{3Gm^2}{l}\\); (5) \\(-\\dfrac{Gm^2}{l}(4 + \\sqrt{2})\\); Work done to expand triangle \\(= +\\dfrac{3Gm^2}{2l}\\)',
      solutionHtml: `
        <p>Count all unique pairs \\(\\binom{n}{2}\\): for square (5), 4 sides (\\(l\\)) and 2 diagonals (\\(l\\sqrt{2}\\)), giving \\(U = -\\frac{4Gm^2}{l} - \\frac{2Gm^2}{l\\sqrt{2}} = -\\frac{Gm^2}{l}(4+\\sqrt{2})\\).<br>
        For expanding triangle \\(l \\to 2l\\): \\(W_{\\text{ext}} = U_f - U_i = -\\frac{3Gm^2}{2l} - \\left(-\\frac{3Gm^2}{l}\\right) = +\\frac{3Gm^2}{2l}\\).</p>
      `
    },
    {
      qNo: 7,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: '(a) Find external work required to increase a satellite\'s circular orbit radius from \\(r_1\\) to \\(r_2\\).<br>(b) What extra energy is required to lift a satellite of mass \\(m\\) from circular orbit radius \\(3R\\) to \\(4R\\)?<br>(c) What minimum energy is required to launch a satellite of mass \\(m_2\\) from Earth\'s surface (radius \\(R\\), mass \\(m_1\\)) into a circular orbit at altitude \\(R\\) (orbit radius \\(2R\\))?<br>(d) Two satellites \\(S_1, S_2\\) of equal mass revolve in coplanar circular orbits of radii \\(R\\) and \\(4R\\): find ratios of \\(v, T, L, KE\\).',
      diagram: {
        caption: 'Satellite orbit transfer & comparison ratios (PDF p. 256)',
        page: 256,
        box: [240, 10, 985, 985],
        kind: 'question'
      },
      answer: '(a) \\(\\frac{Gm_1 m_2}{2}\\left(\\frac{1}{r_1}-\\frac{1}{r_2}\\right)\\); (b) \\(\\dfrac{GmM}{24R}\\); (c) \\(\\dfrac{3Gm_1 m_2}{4R}\\); (d) \\(v_1/v_2 = 2,\\; T_1/T_2 = 1/8,\\; L_1/L_2 = 1/2,\\; K_1/K_2 = 4\\)',
      solutionHtml: `
        <p>(a, b) \\(\\Delta E = \\left(-\\frac{GMm}{2r_2}\\right) - \\left(-\\frac{GMm}{2r_1}\\right)\\); for \\(3R \\to 4R\\), \\(\\frac{GMm}{2R}\\left(\\frac{1}{3}-\\frac{1}{4}\\right) = \\frac{GMm}{24R}\\).<br>
        (c) Surface \\(E_i = -\\frac{Gm_1 m_2}{R}\\), orbit \\(2R\\): \\(E_f = -\\frac{Gm_1 m_2}{4R} \\implies \\Delta E = \\frac{3Gm_1 m_2}{4R}\\).<br>
        (d) \\(v \\propto r^{-1/2} \\implies 2:1\\); \\(T \\propto r^{3/2} \\implies 1:8\\); \\(L = mvr \\propto r^{1/2} \\implies 1:2\\); \\(K \\propto r^{-1} \\implies 4:1\\).</p>
      `
    },
    {
      qNo: 8,
      tag: 'PYQ',
      syllabusTag: 'JEE Main 2024',
      questionHtml: '(a) Find escape speed on a planet having radius \\(\\alpha\\) times Earth\'s radius and density \\(\\beta\\) times Earth\'s density (in terms of Earth\'s \\(v_e\\)).<br>(b) [JEE Main 30 Jan 2024 Shift-II] Escape velocity from Earth is \\(11.2\\text{ km/s}\\). If a planet has radius \\(R_E/3\\) and mass \\(M_E/6\\), find escape velocity from the planet.',
      diagram: {
        caption: 'Escape speed scaling & JEE Main 2024 PYQ (PDF p. 257–258)',
        page: 257,
        box: [220, 10, 985, 495],
        kind: 'question'
      },
      answer: '(a) \\((\\alpha\\sqrt{\\beta})\\,v_e\\); (b) \\(7.9\\text{ km/s}\\)',
      solutionHtml: `
        <p>(a) \\(v_e = \\sqrt{\\frac{2G(\\frac{4}{3}\\pi R^3\\rho)}{R}} \\propto R\\sqrt{\\rho} \\implies v_p = \\alpha\\sqrt{\\beta}\\,v_e\\).<br>
        (b) \\(\\frac{v_p}{v_e} = \\sqrt{\\frac{M_p/M_E}{R_p/R_E}} = \\sqrt{\\frac{1/6}{1/3}} = \\frac{1}{\\sqrt{2}} \\implies v_p = \\frac{11.2}{\\sqrt{2}} \\approx 7.9\\text{ km/s}\\).</p>
      `
    },
    {
      qNo: 9,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: '(a) Find \\(g\\) at height \\(h = R/100\\) and at \\(h = R/2\\) above Earth\'s surface (in terms of \\(g_0\\)).<br>(b) Planet 1 has \\((m, R)\\) and Planet 2 has \\((4m, 3R)\\): find \\(g_1/g_2\\).<br>(c) Find gravitational field inside a sphere of mass \\(m\\) and radius \\(R\\) at distance \\(R/3\\) from centre if the sphere is (1) hollow shell, (2) solid uniform.<br>(d) At what rotation rate \\(\\omega\\) would apparent \\(g\\) at Earth\'s equator become zero, and what would be the length of the day?',
      diagram: {
        caption: 'Variation of g and apparent weightlessness at equator (PDF p. 260–261)',
        page: 260,
        box: [650, 10, 985, 985],
        kind: 'question'
      },
      answer: '(a) \\(0.98\\,g_0,\\; \\frac{4}{9}g_0\\); (b) \\(\\frac{9}{4}\\); (c) (1) \\(0\\), (2) \\(\\frac{Gm}{3R^2}\\); (d) \\(\\omega = \\sqrt{\\frac{g_s}{R_e}},\\; T \\approx 84.5\\text{ min}\\)',
      solutionHtml: `
        <p>(a) At \\(R/100\\): \\(g_0(1 - 2/100) = 0.98g_0\\). At \\(R/2\\): \\(g_0/(1+1/2)^2 = \\frac{4}{9}g_0\\).<br>
        (b) \\(g_1/g_2 = (m/4m)(3R/R)^2 = 9/4\\).<br>
        (d) \\(g_s - \\omega^2 R_e = 0 \\implies T = 2\\pi\\sqrt{R_e/g_s} \\approx 5075\\text{ s} \\approx 84.5\\text{ min}\\).</p>
      `
    },
    {
      qNo: 10,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find gravitational potential \\(V_A\\) at point A for all 9 symmetric configurations on PDF p. 262: point mass at \\(r\\); equilateral triangle of side \\(l\\) (at A vertex); square of side \\(L\\) (corner A with \\(m_1, m_2, m_3\\)); centre \\(O\\) of square of side \\(l\\); midpoint between two \\(m\\) separated by \\(2l\\); centre of 5-mass regular hexagon (side \\(l\\)); centre of 3-mass circle (radius \\(R\\)); centre of uniform ring \\((m, R)\\); axial point \\(x\\) of ring; axial point \\(a\\) of thin rod \\((m, L)\\); and inside/surface/outside a hollow &amp; solid sphere.',
      diagram: {
        caption: 'Gravitational potential standard configurations (PDF p. 262)',
        page: 262,
        box: [360, 10, 985, 985],
        kind: 'question'
      },
      answer: 'Hexagon centre: \\(-\\frac{5Gm}{l}\\); Square centre: \\(-\\frac{4\\sqrt{2}Gm}{l}\\); Rod: \\(-\\frac{Gm}{L}\\ln\\left(\\frac{a+L}{a}\\right)\\); Ring axis: \\(-\\frac{Gm}{\\sqrt{R^2+x^2}}\\)',
      solutionHtml: `
        <p>Because gravitational potential is a scalar, simply sum \\(-Gm_i / r_i\\) algebraically over every mass element without components.</p>
      `
    },
    {
      qNo: 11,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Apply \\(\\vec{E}_g = -\\nabla V\\) and \\(\\Delta V = -\\int\\vec{E}_g\\cdot d\\vec{r}\\):<br>(a) \\(\\vec{E}_g = 2\\hat{i}+3\\hat{j}+4\\hat{k}\\): find potential difference between \\((0,2,3)\\) and \\((3,6,8)\\).<br>(b) \\(V = x^2 y\\): find \\(\\vec{E}_g\\) at \\((2,3)\\), and find gravitational force on a \\(2\\text{ kg}\\) mass placed at \\((2,3)\\).<br>(c) \\(V = x^2+y^2+z\\): find \\(\\vec{E}_g\\) and \\(|\\vec{E}_g|\\) at \\((1,2,3)\\).<br>(d) \\(\\vec{E}_g = 2x\\hat{i}+10y\\hat{j}+3z^2\\hat{k}\\), and \\(V(0,0,0) = 10\\text{ J/kg}\\): find potential at \\((2,3,1)\\).',
      diagram: {
        caption: 'Field–potential calculus problems (PDF p. 263)',
        page: 263,
        box: [580, 10, 985, 985],
        kind: 'question'
      },
      answer: '(a) \\(-38\\text{ J/kg}\\); (b) \\(\\vec{E}_g = -12\\hat{i}-4\\hat{j},\\; \\vec{F} = -24\\hat{i}-8\\hat{j}\\); (c) \\(\\vec{E}_g = -2\\hat{i}-4\\hat{j}-\\hat{k},\\; \\sqrt{21}\\); (d) \\(-40\\text{ J/kg}\\)',
      solutionHtml: `
        <ul>
          <li><strong>(a)</strong> \\(\\Delta V = -[(2)(3)+(3)(4)+(4)(5)] = -(6+12+20) = -38\\text{ J/kg}\\).</li>
          <li><strong>(b)</strong> \\(E_x = -2xy = -12,\\; E_y = -x^2 = -4\\). For \\(2\\text{ kg}\\), \\(\\vec{F} = 2\\vec{E}_g = -24\\hat{i}-8\\hat{j}\\).</li>
          <li><strong>(c)</strong> \\(\\vec{E}_g = -2x\\hat{i}-2y\\hat{j}-\\hat{k} = -2\\hat{i}-4\\hat{j}-\\hat{k}\\), magnitude \\(\\sqrt{4+16+1} = \\sqrt{21}\\).</li>
          <li><strong>(d)</strong> \\(V_f - 10 = -\\left([x^2]_0^2 + [5y^2]_0^3 + [z^3]_0^1\\right) = -(4+45+1) = -50 \\implies V_f = -40\\text{ J/kg}\\).</li>
        </ul>
      `
    },
    {
      qNo: 12,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Apply mechanical energy conservation (\\(K_i + U_i = K_f + U_f\\)):<br>(a) Fixed mass \\(m\\) at A, identical mass \\(m\\) at distance \\(r\\) projected away at \\(v_0\\): write equation for distance \\(r_f\\) where it stops.<br>(b) Particle projected radially from Earth\'s surface at \\(v_0 < v_e\\): find equation for max height \\(h\\).<br>(c) With what minimum velocity \\(v_0\\) must a particle be thrown from Earth\'s surface to reach a height equal to Earth\'s diameter (\\(h = 2R\\))?<br>(d) A particle is dropped from height \\(h = R\\) above Earth\'s surface: find its speed when it hits the ground, and when it reaches the centre of the Earth through a radial tunnel.',
      diagram: {
        caption: 'Mechanical energy conservation vertical launch & drop (PDF p. 263–264)',
        page: 264,
        box: [10, 10, 985, 495],
        kind: 'question'
      },
      answer: '(c) \\(v_0 = \\sqrt{\\dfrac{4}{3}g_0 R}\\); (d) Surface: \\(\\sqrt{\\dfrac{GM_e}{R}}\\), Centre: \\(\\sqrt{\\dfrac{2GM_e}{R}}\\)',
      solutionHtml: `
        <p>(c) \\(\\frac{1}{2}mv_0^2 - \\frac{GM_e m}{R} = -\\frac{GM_e m}{3R} \\implies v_0 = \\sqrt{\\frac{4GM_e}{3R}} = \\sqrt{\\frac{4}{3}g_0 R}\\).</p>
        <p>(d) Dropped from \\(r = 2R\\): at surface (\\(r=R\\)), \\(\\frac{1}{2}mv^2 = \\frac{GMm}{2R} \\implies v = \\sqrt{\\frac{GM_e}{R}}\\). At centre (\\(V_0 = -\\frac{3GM}{2R}\\)): \\(\\frac{1}{2}mv_0^2 = \\frac{GMm}{R} \\implies v_{\\text{centre}} = \\sqrt{\\frac{2GM_e}{R}}\\).</p>
      `
    },
    {
      qNo: 13,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find the time period of oscillation of a particle of mass \\(m\\) dropped inside a smooth straight tunnel through a uniform solid Earth: (i) passing through Earth\'s centre, and (ii) a chord tunnel not passing through the centre.',
      diagram: {
        caption: 'Earth tunnel SHM time period (PDF p. 264)',
        page: 264,
        box: [120, 505, 985, 985],
        kind: 'question'
      },
      answer: '\\(T = 2\\pi\\sqrt{\\dfrac{R}{g}}\\) in both cases (\\(\\approx 84.6\\text{ min}\\))',
      solutionHtml: `
        <p>Inside solid sphere, restoring force along the tunnel at displacement \\(x\\) from midpoint is \\(F_{\\text{net}} = \\left(\\frac{GMmr}{R^3}\\right)\\sin\\theta = -\\frac{GMm}{R^3}x = -kx\\), independent of perpendicular chord distance. Thus in both cases it executes SHM with \\(T = 2\\pi\\sqrt{\\frac{R^3}{GM}} = 2\\pi\\sqrt{\\frac{R}{g}}\\).</p>
      `
    },
    {
      qNo: 14,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: 'A small satellite of mass \\(m\\) revolves around Earth in a circular orbit of radius \\(r_0\\) at speed \\(v_0\\). Suddenly its velocity vector is turned in the same plane by angle \\(\\theta = \\cos^{-1}(3/5)\\) keeping speed \\(v_0\\) constant, putting it into an elliptical orbit. Find the ratio of speed at perigee to speed at apogee (\\(v_p/v_A\\)).',
      diagram: {
        caption: 'Circular to elliptical orbit velocity deflection (PDF p. 265–266)',
        page: 265,
        box: [560, 505, 985, 985],
        kind: 'question'
      },
      answer: '\\(\\dfrac{v_p}{v_A} = 9\\)',
      solutionHtml: `
        <p>Note \\(v_0^2 = \\frac{GM}{r_0}\\). Angular momentum: \\(v_A r_A = v_p r_p = v_0 r_0\\cos\\theta = \\frac{3}{5}v_0 r_0\\). Energy conservation:</p>
        $$\\frac{1}{2}m\\left(\\frac{3v_0 r_0}{5r}\\right)^2 - \\frac{GMm}{r} = -\\frac{GMm}{2r_0}$$
        <p>Setting \\(x = r_0/r\\) gives \\(9x^2 - 50x + 25 = 0 \\implies x = 5\\) or \\(\\frac{5}{9}\\), so \\(r_p = \\frac{r_0}{5}\\) and \\(r_A = \\frac{9r_0}{5}\\). Hence \\(\\frac{v_p}{v_A} = \\frac{r_A}{r_p} = 9\\).</p>
      `
    },
    {
      qNo: 15,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: '(a) A spaceship motionless at distance \\(5R\\) from the centre of a planet \\((M, R)\\) fires a small probe at speed \\(v_0\\) at angle \\(\\theta = 53^\\circ\\) to the line of centres? (Wait: diagram shows \\(\\theta = 53^\\circ\\) or \\(\\sin\\theta = 4/5\\)? Using \\(v_0 = \\sqrt{\\frac{xGM}{75R}}\\) from grazing planet surface). Find \\(x\\).<br>(b) A satellite of mass \\(m\\) in circular orbit of radius \\(r\\) loses energy at constant rate \\(C\\text{ J/s}\\) due to small air drag. Find the time taken to reach Earth\'s surface (radius \\(R_e\\)).<br>(c) A uniform rod of length \\(R\\) is inserted into a radial hole from Earth\'s centre to surface. Find the distance of the centre of gravity of the rod from Earth\'s centre.',
      diagram: {
        caption: 'Grazing probe, decaying orbit & radial rod centre of gravity (PDF p. 266–267)',
        page: 266,
        box: [20, 10, 985, 985],
        kind: 'question'
      },
      answer: '(a) \\(x = 8\\) (\\(v_0 = \\sqrt{\\frac{8GM}{75R}}\\)); (b) \\(t = \\dfrac{GMm}{2C}\\left(\\dfrac{1}{R_e}-\\dfrac{1}{r}\\right)\\); (c) \\(x_{\\text{cg}} = \\dfrac{2R}{3}\\)',
      solutionHtml: `
        <p><strong>(a)</strong> Angular momentum: \\(v_0\\sin 53^\\circ (5R) = vR \\implies v = 4v_0\\). Energy: \\(\\frac{v_0^2}{2} - \\frac{GM}{5R} = \\frac{16v_0^2}{2} - \\frac{GM}{R} \\implies \\frac{15}{2}v_0^2 = \\frac{4GM}{5R} \\implies v_0 = \\sqrt{\\frac{8GM}{75R}}\\) (so \\(x=8\\)).</p>
        <p><strong>(b)</strong> \\(\\Delta E = E_{\\text{orbit}} - E_{\\text{surface}} = \\frac{GMm}{2}\\left(\\frac{1}{R_e}-\\frac{1}{r}\\right)\\), so \\(t = \\frac{\\Delta E}{C}\\).</p>
        <p><strong>(c)</strong> Weight of element \\(dx\\) at \\(x\\) is \\(dw = (\\lambda\\,dx)\\left(g\\frac{x}{R}\\right) \\implies x_{\\text{cg}} = \\frac{\\int_0^R x^2\\,dx}{\\int_0^R x\\,dx} = \\frac{R^3/3}{R^2/2} = \\frac{2R}{3}\\).</p>
      `
    },
    {
      qNo: 16,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: '(a) Find distance \\(h\\) above and below Earth\'s surface where acceleration due to gravity is identical (without assuming \\(h\\ll R\\)). Also find \\(\\alpha\\) if \\(g_h = g_{\\alpha h}\\) for \\(h \\ll R\\).<br>(b) If Earth\'s diameter shrinks to half while mass remains constant, find new surface \\(g\\).<br>(c) Find length of a second\'s pendulum at height \\(h = 2R\\) above Earth\'s surface (\\(g_{\\text{surface}} = \\pi^2\\text{ m/s}^2\\)).<br>(d) A body weighs \\(300\\text{ N}\\) on Earth\'s surface; find its weight at depth \\(R/4\\).<br>(e) A circular ring \\((M, R)\\) lies in the xy-plane centred at origin. A particle \\(m\\) is released from rest on the z-axis at \\(z = 3R\\); find its speed when passing the centre of the ring.',
      diagram: {
        caption: 'Variation of g problems & axial ring fall (PDF p. 267)',
        page: 267,
        box: [20, 10, 985, 985],
        kind: 'question'
      },
      answer: '(a) \\(h = \\frac{R}{2}(\\sqrt{5}-1)\\), small \\(h\\): \\(\\alpha = 2\\); (b) \\(4g\\); (c) \\(l = \\frac{1}{9}\\text{ m}\\); (d) \\(225\\text{ N}\\); (e) \\(v = \\sqrt{\\dfrac{2GM}{R}\\left(1 - \\dfrac{1}{\\sqrt{10}}\\right)}\\)',
      solutionHtml: `
        <p>(a) \\(\\frac{g}{(1+h/R)^2} = g\\left(1-\\frac{h}{R}\\right) \\implies x^3 - x + x^2 = 0\\) (wait: \\((1+x)^2(1-x) = 1 \\implies x^3+x^2-x=0\\)), giving \\(x = \\frac{\\sqrt{5}-1}{2}\\). For \\(h\\ll R\\), \\(1 - 2h/R = 1 - \\alpha h/R \\implies \\alpha = 2\\).</p>
        <p>(b) \\(g \\propto 1/R^2 \\implies 4g\\). (c) At \\(h=2R\\) (\\(r=3R\\)), \\(g\' = \\pi^2/9\\); \\(T=2=2\\pi\\sqrt{l/(\\pi^2/9)} \\implies l = 1/9\\text{ m}\\). (d) \\(W_d = 300(1 - 1/4) = 225\\text{ N}\\).</p>
        <p>(e) \\(-\\frac{GMm}{\\sqrt{R^2 + (3R)^2}} = \\frac{1}{2}mv^2 - \\frac{GMm}{R} \\implies v = \\sqrt{\\frac{2GM}{R}\\left(1 - \\frac{1}{\\sqrt{10}}\\right)}\\).</p>
      `
    }
  ],
  mnemonics: [
    {
      title: '#SKC: Universal Gravitational Constant & Electrostatics Analogy',
      trick: 'Gravitation 12th ke Electrostatics ka chhota bhai hai — bas Q ki jagah M, 1/(4πε₀) ki jagah G, aur minus sign kabhi mat bhoolna!',
      mapping: 'Remember G = 6.67 × 10⁻¹¹ N·m²/kg² and that Gravitational Potential V = -Gm/r is a scalar (no direction!).',
      pageRef: 250,
      memeDiagram: {
        caption: '#SKC Gravitational field & scalar potential rule (PDF p. 254, 262)',
        page: 262,
        box: [165, 10, 350, 495],
        kind: 'meme'
      }
    },
    {
      title: '#SKC: Vector Addition Warning (Cheating Karta Hai Tu)',
      trick: '3F aur 4F ka resultant 5F zaroor hota hai par woh diagonal 45° wale F ke along nahi hota — isliye kabhi 5F + F = 6F mat jod dena!',
      mapping: 'Always resolve gravitational forces and fields into î and ĵ components before adding diagonal forces.',
      pageRef: 251,
      memeDiagram: {
        caption: 'Vector superposition warning meme (PDF p. 251)',
        page: 251,
        box: [10, 505, 270, 985],
        kind: 'meme'
      }
    },
    {
      title: '#SKC: Null Point Rule (Between Two Masses)',
      trick: 'Null point hamesha dono masses ke beech mein aur CHHOTE wale mass ke kareeb hota hai!',
      mapping: 'Quick sanity check: between 16m and 9m, null point distance from 9m (6l/7) is smaller than from 16m (8l/7).',
      pageRef: 252,
      memeDiagram: {
        caption: '#SKC Null point placement rule (PDF p. 252)',
        page: 252,
        box: [10, 505, 70, 985],
        kind: 'meme'
      }
    },
    {
      title: '#SKC: Solid Sphere Model for Earth & Centre Potential',
      trick: 'Is chapter mein Earth ko uniform solid sphere maante hain — centre par E_g = 0 hota hai, par Potential V_0 = -3GM/(2R) ≠ 0!',
      mapping: 'Do not assume V = 0 where E_g = 0; V at Earth centre is 1.5 times the surface potential.',
      pageRef: 263,
      memeDiagram: {
        caption: '#SKC Solid sphere Earth note (PDF p. 263)',
        page: 263,
        box: [145, 210, 325, 495],
        kind: 'meme'
      }
    }
  ],
  importantPoints: [
    {
      title: '#काम का डब्बा: Field & Potential Master Table (Point, Hollow & Solid Sphere)',
      category: 'Kaam Ka Dabba',
      syllabusTag: 'JEE Main & Adv',
      detailHtml: `
        <p>Compare inside, surface, and outside values at one glance: Hollow sphere has \\(E_g = 0\\) and constant \\(V = -GM/R\\) inside; Solid sphere has \\(E_g = Gmr/R^3\\) and \\(V = -\\frac{Gm}{2R^3}(3R^2 - r^2)\\) inside.</p>
      `,
      diagram: {
        caption: '#काम का डब्बा — Grav. Field & Potential Master Table (PDF p. 265)',
        page: 265,
        box: [10, 10, 470, 985],
        kind: 'dabba'
      }
    },
    {
      title: '#काम का डब्बा: Variation of g & Escape Speed Formula Card',
      category: 'Kaam Ka Dabba',
      syllabusTag: 'JEE Main & Adv',
      detailHtml: `
        <p>Surface \\(g_0 = \\frac{GM}{R^2} = \\frac{4}{3}\\pi G\\rho R\\); height \\(g = \\frac{GM}{(R+h)^2}\\); depth \\(g = g_0(1 - d/R)\\); latitude \\(g\' = g_0 - R\\omega^2\\cos^2\\theta\\); Escape speed \\(v_e = \\sqrt{2g_0 R} = \\sqrt{2GM/R}\\).</p>
      `,
      diagram: {
        caption: '#काम का डब्बा — Variation of g & Escape velocity (PDF p. 261)',
        page: 261,
        box: [10, 505, 415, 985],
        kind: 'dabba'
      }
    },
    {
      title: '#काम का डब्बा: Satellite Energy Relation & Area Scanned',
      category: 'Formula',
      syllabusTag: 'JEE Main & Adv',
      detailHtml: `
        <p>For any circular satellite orbit: \\(|T.E.| = K.E. = \\frac{|P.E.|}{2} = \\frac{GMm}{2r}\\). And solid-angle surface area visible from a satellite subtending half-angle \\(\\theta\\) is \\(A_{\\text{scan}} = 2\\pi R^2(1 - \\cos\\theta)\\).</p>
      `,
      diagram: {
        caption: 'Satellite energy graph & area scanned geometry (PDF p. 255, 265)',
        page: 265,
        box: [490, 10, 900, 495],
        kind: 'dabba'
      }
    }
  ]
};
