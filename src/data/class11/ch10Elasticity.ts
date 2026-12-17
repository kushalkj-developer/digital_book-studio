import { Chapter } from '../../types/book';

const P = (p: number) => 267 + p;

export const ch10Elasticity: Chapter = {
  id: 'ch10-elasticity',
  number: 10,
  title: 'Mechanical Properties of Solid (Elasticity)',
  bookPageRange: 'pp. 268–276',
  pdfPageStart: P(1),
  notes: [
    {
      heading: '1. Elasticity, Stress, Strain & Hooke’s Law',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Elasticity:</strong> The property due to which a body regains its original shape and size after the removal of deforming forces. Within elastic limit, higher Young’s modulus (\\(Y\\)) means greater elasticity — hence <strong>steel is more elastic than rubber</strong>.</p>
        <ul>
          <li><strong>Restoring &amp; Deforming Force:</strong> At equilibrium, internal restoring force equals applied force: \\(F = f'\\).</li>
          <li><strong>Longitudinal / Normal Stress:</strong> Restoring force developed perpendicular to cross-sectional area \\(A\\):
            $$\\text{Stress} = \\frac{f'}{A} = \\frac{F}{A}$$
          </li>
          <li><strong>Longitudinal Strain:</strong> Fractional change in length (unitless and dimensionless):
            $$\\text{Strain} = \\frac{\\Delta l}{l} = \\frac{\\text{Change in length}}{\\text{Original length}}$$
          </li>
          <li><strong>Hooke’s Law (within proportional limit):</strong> \\(\\text{Stress} \\propto \\text{Strain} \\implies \\text{Stress} = Y\\cdot(\\text{Strain})\\), where \\(Y\\) depends only on the material:
            $$\\frac{F}{A} = Y\\left(\\frac{\\Delta l}{l}\\right) \\implies \\Delta l = \\frac{Fl}{AY} = \\frac{Fl}{\\pi r^2 Y}$$
          </li>
          <li><strong>Three Types of Stress &amp; Strain:</strong>
            <ul>
              <li><em>Longitudinal Stress</em> (\\(F_\\perp/A\\)): Tensile (stretching) &amp; Compressive (compression); Longitudinal strain \\(= \\Delta l / l\\).</li>
              <li><em>Tangential / Shear Stress</em> (\\(F_{\\parallel}/A\\)): Tangential strain \\(\\phi = \\Delta x / L = \\tan\\phi\\).</li>
              <li><em>Bulk / Volumetric Stress</em> (\\(\\Delta P = dF/dA\\)): Volumetric strain \\(= \\Delta V / V\\).</li>
            </ul>
          </li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Chapter 10 Intro, Elasticity, Hooke’s Law & Formula Box (PDF p. 268)',
          page: P(1),
          box: [95, 10, 910, 970],
          kind: 'theory',
        },
        {
          caption: 'Stress & Strain Classification + Tensile & Compressive Stress (PDF p. 273)',
          page: P(6),
          box: [340, 10, 960, 965],
          kind: 'theory',
        },
      ],
    },
    {
      heading: '2. Rod–Spring Analogy & Composite Elastic Rods',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Massless Rod as Ideal Spring:</strong> Comparing \\(F = \\left(\\dfrac{YA}{L}\\right)\\Delta L\\) with Hooke’s spring law \\(F = K\\Delta L\\), any elastic massless rod behaves like an ideal spring of effective spring constant:
            $$K = \\frac{YA}{L}$$
          </li>
          <li><strong>Series Combination of Rods:</strong> Same tension \\(T\\) acts through both segments \\((l_1, A_1, Y_1)\\) and \\((l_2, A_2, Y_2)\\):
            $$\\frac{1}{K_{\\text{eq}}} = \\frac{1}{K_1} + \\frac{1}{K_2} = \\frac{l_1}{A_1 Y_1} + \\frac{l_2}{A_2 Y_2}, \\qquad \\Delta l_{\\text{total}} = \\Delta l_1 + \\Delta l_2$$
          </li>
          <li><strong>Parallel Combination of Rods:</strong> Equal elongation \\(\\Delta l\\): \\(K_{\\text{eq}} = K_1 + K_2 = \\dfrac{A_1 Y_1}{l_1} + \\dfrac{A_2 Y_2}{l_2}\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Composite rod spring constants in series (PDF p. 271)',
          page: P(4),
          box: [10, 10, 145, 485],
          kind: 'theory',
        },
        {
          caption: 'Massless rod to ideal spring conversion K = YA/L (PDF p. 270)',
          page: P(3),
          box: [615, 495, 945, 965],
          kind: 'theory',
        },
      ],
    },
    {
      heading: '3. Elastic Potential Energy & Stress–Strain Curve',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Elastic Potential Energy Stored in a Stretched Wire:</strong></p>
        $$\\text{P.E.} = \\frac{1}{2}Kx^2 = \\frac{1}{2}\\left(\\frac{YA}{l}\\right)(\\Delta l)^2 = \\frac{1}{2}(\\text{Force})(\\Delta l) = \\frac{T^2 l}{2AY}$$
        <p><strong>Elastic Energy Density (P.E. per unit volume):</strong></p>
        $$\\frac{\\text{P.E.}}{\\text{Vol}^n} = \\frac{1}{2}Y(\\text{Strain})^2 = \\frac{1}{2}(\\text{Stress})(\\text{Strain}) = \\frac{(\\text{Stress})^2}{2Y}$$
        <h4>Stress–Strain Curve Key Regions</h4>
        <ul>
          <li><strong>\\(O \\to A\\) (Proportional Limit):</strong> Straight line (\\(y = mx\\)), \\(\\text{Stress} \\propto \\text{Strain}\\), slope \\(= \\tan\\theta = Y\\), Hooke’s law valid, body returns to original dimensions on unloading.</li>
          <li><strong>\\(A \\to B\\) (Elastic Limit / Yield Point \\(S_y\\)):</strong> Non-linear, Hooke’s law NOT valid, yet body still regains original dimensions when load is removed.</li>
          <li><strong>Beyond \\(B\\) (\\(B \\to D \\to E\\)):</strong> Plastic deformation (permanent set remains on unloading); \\(S_u\\) at \\(D\\) is <strong>Ultimate Tensile Strength</strong>; \\(E\\) is <strong>Fracture / Breaking Point</strong>.</li>
          <li><strong>Ductile vs Brittle Materials:</strong> Ductile materials stretch significantly beyond ultimate strength before breaking; brittle materials fracture almost immediately near the elastic limit.</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Elastic Potential Energy derivation & Stress–Strain Curve (PDF p. 271)',
          page: P(4),
          box: [145, 10, 965, 980],
          kind: 'graph',
        },
        {
          caption: 'O→A vs A→B comparison, definitions & Ductile vs Brittle curves (PDF p. 272)',
          page: P(5),
          box: [10, 5, 975, 955],
          kind: 'graph',
        },
      ],
    },
    {
      heading: '4. Shear Modulus (η), Bulk Modulus (B), Compressibility & Poisson’s Ratio',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Modulus of Rigidity / Shear Modulus (\\(\\eta\\)):</strong> For a cube with fixed lower face and tangential force \\(F\\) on upper face of area \\(A\\) shifting by \\(x\\) over height \\(L\\) through angle \\(\\phi\\):
            $$\\eta = \\frac{\\text{Tangential Stress}}{\\text{Shear Strain}} = \\frac{F/A}{\\phi} = \\frac{F}{A\\tan\\phi} \\qquad \\left(\\tan\\phi = \\frac{x}{L}\\right)$$
          </li>
          <li><strong>Bulk Modulus (\\(B\\)) &amp; Compressibility (\\(1/B\\)):</strong> When pressure changes by \\(\\Delta P = dF/dA\\) causing volumetric strain \\(\\Delta V / V\\):
            $$B = -\\frac{\\Delta P}{\\Delta V / V} = -\\frac{dP}{dV/V}, \\qquad \\text{Compressibility} = \\frac{1}{B}$$
            For an ideal gas: <strong>Isothermal Bulk Modulus</strong> \\(B = P\\); <strong>Adiabatic Bulk Modulus</strong> \\(B = \\gamma P\\) (\\(\\gamma = C_p/C_v\\)).
          </li>
          <li><strong>Poisson’s Ratio (\\(\\mu\\)):</strong> Ratio of lateral strain to longitudinal strain:
            $$\\mu = -\\frac{\\Delta r / r}{\\Delta l / l} = -\\frac{\\Delta d / d}{\\Delta l / l}$$
          </li>
          <li><strong>Relations Among Elastic Moduli:</strong>
            $$Y = 3B(1 - 2\\mu), \\quad Y = 2\\eta(1 + \\mu), \\quad Y = \\frac{9B\\eta}{3B + \\eta}, \\quad \\mu = \\frac{3B - 2\\eta}{6B + 2\\eta}$$
          </li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Shearing stress & Modulus of rigidity (PDF p. 273)',
          page: P(6),
          box: [260, 505, 960, 965],
          kind: 'theory',
        },
        {
          caption: 'Bulk Stress, Bulk Modulus, Compressibility & Poisson’s Ratio (PDF p. 274)',
          page: P(7),
          box: [290, 10, 965, 955],
          kind: 'theory',
        },
      ],
    },
    {
      heading: '5. Thermal Stress & Thermal Strain',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>When a rod fixed rigidly between two walls undergoes temperature change \\(\\Delta T\\), it tends to change length by \\(\\Delta L = \\alpha L \\Delta T\\). The supports prevent expansion/contraction, creating compressive stress on heating or tensile stress on cooling:</p>
        $$\\text{Thermal Strain } (E_T) = \\frac{\\Delta L}{L} = \\alpha\\Delta T, \\qquad \\text{Thermal Stress } (\\sigma_T) = Y\\alpha\\Delta T, \\qquad T = YA\\alpha\\Delta T$$
      `,
      diagrams: [
        {
          caption: 'Thermal Stress, Thermal Strain & Moduli Relations (PDF p. 275)',
          page: P(8),
          box: [20, 10, 725, 495],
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
      questionHtml: 'A block of mass \\(m\\) is suspended by an elastic massless wire \\((A, Y, l)\\). Find the elongation in the wire.',
      diagram: {
        caption: 'Block suspended by massless elastic wire (PDF p. 268)',
        page: P(1),
        box: [560, 500, 915, 960],
        kind: 'question',
      },
      answer: '\\(\\Delta l = \\dfrac{mgl}{AY} = \\dfrac{mgl}{\\pi r^2 Y}\\)',
      solutionHtml: `
        <p>Since wire is massless, tension everywhere is \\(T = mg\\). Using Hooke’s law \\(\\frac{F}{A} = Y\\frac{\\Delta l}{l} \\implies \\Delta l = \\frac{mgl}{AY} = \\frac{mgl}{\\pi r^2 Y}\\).</p>
      `,
    },
    {
      qNo: 2,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find the ratio of elongation in both wires in the figure if the wires are massless: Wire 1 \\((l, 2r, Y)\\) and Wire 2 \\((2l, r, 4Y)\\) holding mass \\(m\\).',
      diagram: {
        caption: 'Ratio of elongation in two series wires (PDF p. 269)',
        page: P(2),
        box: [15, 15, 295, 495],
        kind: 'question',
      },
      answer: '\\(\\dfrac{\\Delta l_1}{\\Delta l_2} = \\dfrac{1}{2}\\)',
      solutionHtml: `
        <p>Tension in both massless wires is \\(f = mg\\). \\(\\Delta l_1 = \\frac{fl}{\\pi (2r)^2 Y} = \\frac{fl}{4\\pi r^2 Y}\\) and \\(\\Delta l_2 = \\frac{f(2l)}{\\pi r^2 (4Y)} = \\frac{fl}{2\\pi r^2 Y}\\). Dividing gives \\(\\frac{\\Delta l_1}{\\Delta l_2} = \\frac{1}{2}\\).</p>
      `,
    },
    {
      qNo: 3,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find the elongation in each of the three massless wires in the pulley system: Wire 1 \\((Y, r, l)\\) supporting \\(2m\\), Wire 2 \\((4Y, 2r, l)\\) above mass \\(m\\), and Wire 3 \\((6Y, 3r, 2l)\\) below it holding another mass \\(m\\).',
      diagram: {
        caption: 'Elongation in 3 wires with pulley & multiple masses (PDF p. 269)',
        page: P(2),
        box: [295, 20, 675, 495],
        kind: 'question',
      },
      answer: '\\(\\Delta l_1 = \\dfrac{2mgl}{\\pi r^2 Y},\\; \\Delta l_2 = \\dfrac{2mgl}{\\pi (4r^2)(4Y)},\\; \\Delta l_3 = \\dfrac{2mgl}{\\pi (9r^2)(6Y)}\\)',
      solutionHtml: `
        <p>Check tension in each wire: Wire 1 carries \\(2mg\\), Wire 2 carries both lower masses (\\(m + m = 2mg\\)), Wire 3 carries the bottom \\(mg\\). Substituting \\(T, A = \\pi R^2, L, Y\\) into \\(\\Delta l = \\frac{TL}{AY}\\) gives all three elongations.</p>
      `,
    },
    {
      qNo: 4,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A light rod of length \\(2.00\\text{ m}\\) is suspended horizontally from the ceiling by two vertical wires of equal length at its ends: Steel (\\(A_S = 10^{-3}\\text{ m}^2, Y_S = 2\\times 10^{11}\\text{ N/m}^2\\)) and Brass (\\(A_B = 2\\times 10^{-3}\\text{ m}^2, Y_B = 10^{11}\\text{ N/m}^2\\)). Find the distance \\(x\\) from the steel wire where a weight should be hung to produce (a) equal stresses, and (b) equal strains in both wires.',
      diagram: {
        caption: 'Horizontal rod suspended by steel & brass wires (PDF p. 269)',
        page: P(2),
        box: [670, 20, 935, 495],
        kind: 'question',
      },
      solutionDiagram: {
        caption: 'Worked solution for steel & brass wires (PDF p. 269)',
        page: P(2),
        box: [15, 505, 595, 975],
        kind: 'solution',
      },
      answer: '(a) \\(x = 1.33\\text{ m}\\); (b) \\(x = 1.0\\text{ m}\\)',
      solutionHtml: `
        <p>Torque balance about hanging point \\(D\\): \\(T_S x = T_B(2 - x) \\implies \\frac{T_S}{T_B} = \\frac{2 - x}{x}\\).</p>
        <p>(a) Equal stress: \\(\\frac{T_S}{T_B} = \\frac{A_S}{A_B} = \\frac{1}{2} \\implies \\frac{2-x}{x} = \\frac{1}{2} \\implies x = 1.33\\text{ m}\\).</p>
        <p>(b) Equal strain: \\(\\frac{T_S}{T_B} = \\frac{A_S Y_S}{A_B Y_B} = 1 \\implies x = 1.0\\text{ m}\\).</p>
      `,
    },
    {
      qNo: 5,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find the elongation in a uniform heavy rod \\((m, A, L, Y)\\) hanging vertically under its own weight.',
      diagram: {
        caption: 'Elongation in rod due to its own weight (PDF p. 269)',
        page: P(2),
        box: [600, 505, 945, 980],
        kind: 'question',
      },
      solutionDiagram: {
        caption: 'Integration result Δl = mgL/(2AY) (PDF p. 270)',
        page: P(3),
        box: [10, 10, 130, 380],
        kind: 'solution',
      },
      answer: '\\(\\Delta l_{\\text{net}} = \\dfrac{mgL}{2AY}\\)',
      solutionHtml: `
        <p>Tension at distance \\(x\\) from the free bottom end is \\(T(x) = \\frac{m}{L}xg\\). For element \\(dx\\), \\(\\frac{T}{A} = Y\\frac{dz}{dx}\\). Integrating from \\(0\\) to \\(L\\) gives \\(\\Delta l_{\\text{net}} = \\frac{mgL}{2AY}\\).</p>
      `,
    },
    {
      qNo: 6,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A uniform rod \\((m, L, A, Y)\\) is pulled on a smooth horizontal surface by a force \\(f\\) at one end. Find the total elongation in the rod.',
      diagram: {
        caption: 'Accelerating rod pulled by force f (PDF p. 270)',
        page: P(3),
        box: [120, 10, 480, 470],
        kind: 'question',
      },
      answer: '\\(\\Delta l_{\\text{net}} = \\dfrac{fL}{2AY}\\)',
      solutionHtml: `
        <p>Acceleration \\(a = f/m\\). Tension at distance \\(x\\) from the free end is \\(T = \\left(\\frac{m}{L}x\\right)\\frac{f}{m} = \\frac{fx}{L}\\). Integrating \\(dz = \\frac{fx}{LAY}dx\\) from \\(0\\) to \\(L\\) gives \\(\\Delta l_{\\text{net}} = \\frac{fL}{2AY}\\).</p>
      `,
    },
    {
      qNo: 7,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A rod \\((m, L, Y, A)\\) is fixed at one end (\\(\\vec{a} = 0\\)) and pulled at the other end by force \\(f\\). Find the elongation in the rod.',
      diagram: {
        caption: 'Fixed rod pulled by force f (PDF p. 270)',
        page: P(3),
        box: [480, 10, 735, 465],
        kind: 'question',
      },
      answer: '\\(\\Delta l = \\dfrac{fL}{AY}\\)',
      solutionHtml: `
        <p>Because acceleration is zero, tension at every cross-section is constant and equal to \\(f\\). Hence directly \\(\\Delta l = \\frac{fL}{AY}\\) without needing integration!</p>
      `,
    },
    {
      qNo: 8,
      tag: 'SSSQ',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A uniform rod \\((m, A, L, Y)\\) rotates in a horizontal plane about one end with angular velocity \\(\\omega\\). Find the tension \\(T(x)\\) and stress at distance \\(x\\) from the pivot.',
      diagram: {
        caption: 'Rotating rod tension & stress derivation (PDF p. 270)',
        page: P(3),
        box: [730, 15, 965, 470],
        kind: 'question',
      },
      solutionDiagram: {
        caption: 'Calculus & COM shortcut methods for rotating rod (PDF p. 270)',
        page: P(3),
        box: [10, 500, 610, 955],
        kind: 'solution',
      },
      answer: '\\(T(x) = \\dfrac{m\\omega^2}{2L}(L^2 - x^2)\\); \\(\\text{Stress} = \\dfrac{m\\omega^2}{2LA}(L^2 - x^2)\\)',
      solutionHtml: `
        <p>Considering outer segment \\((L-x)\\), its COM is at distance \\(\\frac{L+x}{2}\\) from the pivot. Setting \\(T = m_{\\text{seg}}\\cdot a_{\\text{com}} = \\frac{m}{L}(L-x)\\left(\\frac{L+x}{2}\\right)\\omega^2\\) immediately yields \\(T(x) = \\frac{m\\omega^2}{2L}(L^2 - x^2)\\).</p>
      `,
    },
    {
      qNo: 9,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Mass \\(m\\) hangs from an elastic massless wire \\((A, Y, l)\\) of stiffness \\(K = YA/l\\) with elongation \\(x = \\Delta l\\). Derive the elastic potential energy stored and the energy density.',
      diagram: {
        caption: 'Elastic P.E. derivation from spring analogy (PDF p. 271)',
        page: P(4),
        box: [220, 15, 650, 495],
        kind: 'question',
      },
      answer: '\\(\\text{P.E.} = \\dfrac{1}{2}Kx^2\\); \\(\\dfrac{\\text{P.E.}}{\\text{Vol}^n} = \\dfrac{1}{2}\\dfrac{(\\text{Stress})^2}{Y} = \\dfrac{1}{2}Y(\\text{Strain})^2\\)',
      solutionHtml: `
        <p>\\(\\text{P.E.} = \\frac{1}{2}\\left(\\frac{YA}{l}\\right)(\\Delta l)^2 = \\frac{1}{2}Y(Al)\\left(\\frac{\\Delta l}{l}\\right)^2 = \\frac{1}{2}\\text{Vol}^n\\cdot Y(\\text{Strain})^2\\). Dividing by volume gives energy density \\(\\frac{1}{2}Y(\\text{Strain})^2 = \\frac{(\\text{Stress})^2}{2Y}\\).</p>
      `,
    },
    {
      qNo: 10,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find the ratio of elastic potential energy \\((\\text{P.E.})_1 / (\\text{P.E.})_2\\) stored in two rods hanging identical mass \\(m\\): Rod 1 \\((y, r, l, A)\\) and Rod 2 \\((2y, 2r, 2l, 4A)\\).',
      diagram: {
        caption: 'Ratio of P.E. stored in two different rods (PDF p. 271)',
        page: P(4),
        box: [655, 10, 955, 495],
        kind: 'question',
      },
      solutionDiagram: {
        caption: 'Solution: ratio of elastic P.E. = 4 (PDF p. 271)',
        page: P(4),
        box: [10, 515, 165, 895],
        kind: 'solution',
      },
      answer: '\\(\\dfrac{(\\text{P.E.})_1}{(\\text{P.E.})_2} = 4\\)',
      solutionHtml: `
        <p>\\(\\text{P.E.} = \\frac{T^2 l}{2AY}\\). With same tension \\(T = mg\\), \\(\\frac{(\\text{P.E.})_1}{(\\text{P.E.})_2} = \\frac{l_1}{l_2}\\cdot\\frac{A_2}{A_1}\\cdot\\frac{Y_2}{Y_1} = \\frac{1}{2}\\times 4\\times 2 = 4\\).</p>
      `,
    },
    {
      qNo: 11,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Find the total elastic potential energy stored in a uniform heavy rod \\((m, A, L, Y)\\) due to its own weight.',
      diagram: {
        caption: 'Total elastic P.E. stored in heavy rod (PDF p. 271)',
        page: P(4),
        box: [165, 515, 520, 980],
        kind: 'question',
      },
      answer: '\\(\\text{P.E.} = \\dfrac{m^2 g^2 L}{6AY}\\)',
      solutionHtml: `
        <p>Energy density \\(\\frac{d(\\text{PE})}{dV} = \\frac{\\sigma^2}{2Y} = \\frac{1}{2Y}\\left(\\frac{mgx}{LA}\\right)^2\\) with \\(dV = A\\,dx\\). Integrating from \\(0\\) to \\(L\\) yields \\(\\text{P.E.} = \\frac{1}{6}\\frac{m^2 g^2 L}{AY}\\).</p>
      `,
    },
    {
      qNo: 12,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'From the Stress vs Strain graph shown (line A at \\(53^\\circ\\) and line B at \\(37^\\circ\\)), which material (A or B) is more elastic?',
      diagram: {
        caption: 'Stress vs strain slope comparison for elasticity (PDF p. 272)',
        page: P(5),
        box: [450, 460, 705, 865],
        kind: 'question',
      },
      answer: 'Material A (\\(Y_A > Y_B\\))',
      solutionHtml: `
        <p>Slope of Stress–Strain curve gives Young’s modulus \\(Y = \\tan\\theta\\). Since \\(\\frac{Y_A}{Y_B} = \\frac{\\tan 53^\\circ}{\\tan 37^\\circ} > 1\\), \\(Y_A > Y_B\\), so material A is more elastic.</p>
      `,
    },
    {
      qNo: 13,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A light wire of length \\(4\\text{ m}\\) is suspended from the ceiling. If its cross-sectional area is \\(19.6\\text{ mm}^2\\), find its extension under a load of \\(10\\text{ kg}\\) given \\(Y_{\\text{steel}} = 2\\times 10^{11}\\text{ Pa}\\).',
      diagram: {
        caption: 'Extension of steel wire under 10 kg load (PDF p. 272)',
        page: P(5),
        box: [705, 455, 955, 975],
        kind: 'question',
      },
      answer: '\\(0.1\\text{ mm}\\) (\\(1\\times 10^{-4}\\text{ m}\\))',
      solutionHtml: `
        <p>\\(F = 10\\times 9.8 = 98\\text{ N}\\), \\(A = 19.6\\times 10^{-6}\\text{ m}^2\\). Hence \\(\\Delta l = \\frac{FL}{YA} = \\frac{98\\times 4}{2\\times 10^{11}\\times 19.6\\times 10^{-6}} = 1\\times 10^{-4}\\text{ m} = 0.1\\text{ mm}\\).</p>
      `,
    },
    {
      qNo: 14,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'From the Stress–Strain graph up to breaking point for materials A and B, which material is more ductile?',
      diagram: {
        caption: 'Stress–strain breaking point ductility comparison (PDF p. 273)',
        page: P(6),
        box: [35, 15, 345, 470],
        kind: 'question',
      },
      answer: 'Material B is more ductile (A is less ductile)',
      solutionHtml: `
        <p>Breaking strain of B exceeds breaking strain of A, so material B undergoes larger plastic elongation before fracture and is more ductile (\\(Y_A > Y_B\\), so A is stiffer but less ductile).</p>
      `,
    },
    {
      qNo: 15,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A cube fixed at its lower face has a force \\(f\\) applied at angle \\(\\theta\\) to the top surface of area \\(A\\). Find the shear stress and longitudinal stress.',
      diagram: {
        caption: 'Oblique force on fixed cube: shear vs normal stress (PDF p. 274)',
        page: P(7),
        box: [20, 15, 300, 340],
        kind: 'question',
      },
      answer: 'Shear Stress \\(= \\dfrac{f\\cos\\theta}{A}\\); Longitudinal Stress \\(= \\dfrac{f\\sin\\theta}{A}\\)',
      solutionHtml: `
        <p>Resolve \\(f\\) into tangential component \\(f\\cos\\theta\\) (gives shear stress \\(f\\cos\\theta/A\\)) and perpendicular component \\(f\\sin\\theta\\) (gives longitudinal stress \\(f\\sin\\theta/A\\)).</p>
      `,
    },
    {
      qNo: 16,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'The bulk modulus of rubber is \\(9.8\\times 10^8\\text{ N/m}^2\\). To what depth (approximately) should a rubber ball be taken in a lake so that its volume decreases by \\(0.1\\%\\)?',
      diagram: {
        caption: 'Bulk modulus depth in lake calculation (PDF p. 274)',
        page: P(7),
        box: [210, 505, 520, 965],
        kind: 'question',
      },
      answer: '\\(h = 100\\text{ m}\\)',
      solutionHtml: `
        <p>\\(P = h\\rho g = B\\frac{\\Delta V}{V} \\implies h = \\frac{9.8\\times 10^8}{1000\\times 9.8}\\times\\frac{0.1}{100} = 100\\text{ m}\\).</p>
      `,
    },
    {
      qNo: 17,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A cube of length \\(0.01\\text{ m}\\) has its upper face displaced by \\(0.001\\text{ m}\\) by applying a force of \\(5\\text{ N}\\) tangent to the surface. Find the modulus of rigidity.',
      diagram: {
        caption: 'Cube shear modulus calculation (PDF p. 274)',
        page: P(7),
        box: [520, 505, 765, 965],
        kind: 'question',
      },
      answer: '\\(\\eta = 5\\times 10^5\\text{ N/m}^2\\)',
      solutionHtml: `
        <p>Shear stress \\(= \\frac{5}{(0.01)^2} = 5\\times 10^4\\text{ N/m}^2\\). Shear strain \\(= \\frac{0.001}{0.01} = 0.1\\). Hence \\(\\eta = \\frac{5\\times 10^4}{0.1} = 5\\times 10^5\\text{ N/m}^2\\).</p>
      `,
    },
    {
      qNo: 18,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A steel wire of length \\(20\\text{ cm}\\) and uniform cross-section \\(1\\text{ mm}^2\\) is tied rigidly at both ends. Its temperature is altered from \\(40^\\circ\\text{C}\\) to \\(20^\\circ\\text{C}\\) (\\(\\alpha = 1.1\\times 10^{-5}/^\\circ\\text{C}\\), \\(Y = 2.0\\times 10^{11}\\text{ N/m}^2\\)). Find the change in tension of the wire.',
      diagram: {
        caption: 'Thermal stress tension in clamped steel wire (PDF p. 275)',
        page: P(8),
        box: [715, 10, 955, 495],
        kind: 'question',
      },
      answer: '\\(44\\text{ N}\\)',
      solutionHtml: `
        <p>\\(T = YA\\alpha\\Delta T = (2\\times 10^{11})(10^{-6})(1.1\\times 10^{-5})(20) = 44\\text{ N}\\).</p>
      `,
    },
    {
      qNo: 19,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: "Two rods of different metals having equal cross-sectional area \\(A\\) are placed end-to-end between two massive walls: \\((l_1, \\alpha_1, Y_1)\\) and \\((l_2, \\alpha_2, Y_2)\\). Temperature of both rods is raised by \\(t^\\circ\\text{C}\\). Find (a) the force with which the rods act on each other, and (b) the new lengths \\(l_1', l_2'\\).",
      diagram: {
        caption: 'Composite two-rod thermal stress between rigid walls (PDF p. 275)',
        page: P(8),
        box: [35, 505, 955, 985],
        kind: 'question',
      },
      answer: '\\(F = \\dfrac{At(l_1\\alpha_1 + l_2\\alpha_2)}{\\frac{l_1}{Y_1} + \\frac{l_2}{Y_2}}\\); \\(\\Delta l = \\dfrac{l_1 l_2 t(Y_1\\alpha_1 - Y_2\\alpha_2)}{Y_1 l_2 + Y_2 l_1}\\)',
      solutionHtml: `
        <p>Let junction shift right by \\(\\Delta l\\). Net compressions give \\(F_1 = Y_1 A\\frac{l_1\\alpha_1 t - \\Delta l}{l_1}\\) and \\(F_2 = Y_2 A\\frac{l_2\\alpha_2 t + \\Delta l}{l_2}\\). Equating \\(F_1 = F_2\\) yields both \\(\\Delta l\\) and \\(F\\), hence \\(l_1' = l_1 + \\Delta l\\) and \\(l_2' = l_2 - \\Delta l\\).</p>
      `,
    },
    {
      qNo: 20,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A sphere of radius \\(0.1\\text{ m}\\) and mass \\(8\\pi\\text{ kg}\\) is attached to the lower end of a steel wire of length \\(5.0\\text{ m}\\) and diameter \\(10^{-3}\\text{ m}\\) suspended from a \\(5.22\\text{ m}\\) high ceiling. At its lowest point during swing, it just grazes the floor. Calculate the sphere’s speed at the lowest point (\\(Y = 1.994\\times 10^{11}\\text{ N/m}^2\\)).',
      diagram: {
        caption: 'Swinging pendulum wire extension & speed (PDF p. 276)',
        page: P(9),
        box: [20, 10, 960, 465],
        kind: 'question',
      },
      answer: '\\(v = 8.8\\text{ m/s}\\)',
      solutionHtml: `
        <p>At lowest point, \\(l + \\Delta l + 2r = 5.22 \\implies \\Delta l = 5.22 - 5 - 0.2 = 0.02\\text{ m}\\). Tension \\(T = \\frac{Y\\pi r_{\\text{wire}}^2 \\Delta l}{l} = 626.43\\text{ N}\\). Radial equation \\(T - mg = \\frac{mv^2}{R}\\) with \\(R = 5.12\\text{ m}\\) gives \\(v = 8.8\\text{ m/s}\\).</p>
      `,
    },
    {
      qNo: 21,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A thin ring of radius \\(R\\), density \\(\\rho\\), and Young’s modulus \\(Y\\) rotates about its centre in its own plane with angular velocity \\(\\omega\\). Find the small increase in its radius \\(\\Delta R\\).',
      diagram: {
        caption: 'Rotating elastic ring radius expansion (PDF p. 276)',
        page: P(9),
        box: [45, 495, 955, 960],
        kind: 'question',
      },
      answer: '\\(\\Delta R = \\dfrac{\\rho\\omega^2 R^3}{Y}\\)',
      solutionHtml: `
        <p>For element \\(dl = R\\,d\\theta\\), radial inward force \\(T\\,d\\theta = (dm)R\\omega^2 = (R\\,d\\theta\\cdot S\\rho)R\\omega^2 \\implies \\frac{T}{S} = \\rho\\omega^2 R^2\\). Using strain \\(\\frac{\\Delta(2\\pi R)}{2\\pi R} = \\frac{\\Delta R}{R}\\), \\(\\Delta R = \\frac{\\rho\\omega^2 R^3}{Y}\\).</p>
      `,
    },
    {
      qNo: 22,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Two opposite forces \\(F_1\\) and \\(F_2\\) (\\(< F_1\\)) act on an elastic plank of modulus \\(Y\\), length \\(l\\), and cross-sectional area \\(S\\) on a smooth horizontal surface. Find the total change in length \\(\\Delta l\\) of the plank.',
      diagram: {
        caption: 'Elastic plank under unequal opposite forces F1 and F2 (PDF p. 277)',
        page: P(10),
        box: [15, 10, 705, 505],
        kind: 'question',
      },
      answer: '\\(\\Delta l = \\dfrac{(F_1 + F_2)l}{2SY}\\)',
      solutionHtml: `
        <p>Tension varies linearly from \\(F_1\\) at \\(x=0\\) to \\(F_2\\) at \\(x=l\\): \\(T(x) = F_1 - (F_1 - F_2)\\frac{x}{l}\\). Integrating \\(dl = \\frac{T(x)dx}{SY}\\) from \\(0\\) to \\(l\\) yields \\(\\Delta l = \\frac{(F_1 + F_2)l}{2SY}\\).</p>
      `,
    },
    {
      qNo: 23,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A long steel bar of cross-sectional area \\(A\\) is under tensile forces \\(F\\) at its ends. Consider a plane making angle \\(\\theta\\) with the bar’s length. Find the tensile and shearing stresses on this plane, and the angles for which each is maximum.',
      diagram: {
        caption: 'Tensile & shear stress on inclined plane of bar (PDF p. 277)',
        page: P(10),
        box: [705, 10, 955, 500],
        kind: 'question',
      },
      solutionDiagram: {
        caption: 'Inclined cross-section stress solution & maxima (PDF p. 277)',
        page: P(10),
        box: [20, 510, 500, 985],
        kind: 'solution',
      },
      answer: 'Tensile \\(= \\dfrac{F\\sin^2\\theta}{A}\\) (max at \\(\\theta = \\frac{\\pi}{2}\\)); Shear \\(= \\dfrac{F\\sin 2\\theta}{2A}\\) (max \\(\\dfrac{F}{2A}\\) at \\(\\theta = \\frac{\\pi}{4}\\))',
      solutionHtml: `
        <p>Inclined area \\(A' = \\frac{A}{\\sin\\theta}\\). Normal force \\(= F\\sin\\theta\\), tangential force \\(= F\\cos\\theta\\). Thus Tensile Stress \\(= \\frac{F\\sin^2\\theta}{A}\\) and Shear Stress \\(= \\frac{F\\sin 2\\theta}{2A}\\).</p>
      `,
    },
  ],
  mnemonics: [
    {
      title: '#SKC: Regain Karne Ki Property = Elasticity',
      trick: 'Khinchne ki nahi, Regain karne ki property ko Elasticity kehte hain! Isliye Steel is MORE elastic than Rubber.',
      mapping: 'Y↑ ⇒ elasticity↑ (more elastic). Always compare Young’s modulus Y, not how easily a material stretches.',
      pageRef: P(1),
      memeDiagram: {
        caption: '#SKC Elasticity definition & steel vs rubber note (PDF p. 268)',
        page: P(1),
        box: [610, 15, 760, 465],
        kind: 'meme',
      },
    },
    {
      title: '#SKC: Sabse Important Formula — Δl = Fl / (AY)',
      trick: 'Is chapter me sabse zyada important formula har saal is par question aate hain: F/A = Y(Δl/l) ⇒ Δl = Fl/(AY), A = πr².',
      mapping: 'Applies to almost every single-wire, stepped-rod, and heavy-rod problem in Elasticity.',
      pageRef: P(1),
      memeDiagram: {
        caption: 'SKC Teacher Note on Δl = Fl/(AY) (PDF p. 268)',
        page: P(1),
        box: [425, 480, 560, 955],
        kind: 'meme',
      },
    },
    {
      title: '#SKC: Pulley Wires Tension Check & Maal Wali Rassi (Variable Tension)',
      trick: 'Pulley wires me pehle dekho har wire me kitni tension hai; aur agar rassi/rod ka khud ka mass ho ("maal wali rassi"), toh x par jaake dx element pakdo!',
      mapping: 'Constant tension (massless wire or a=0) ⇒ direct Fl/(AY). Variable tension (self-weight or pulling acceleration) ⇒ integrate T(x)dx/(AY).',
      pageRef: P(2),
      memeDiagram: {
        caption: 'Teacher boxes: tension check & variable tension element (PDF p. 269)',
        page: P(2),
        box: [465, 325, 920, 975],
        kind: 'meme',
      },
    },
    {
      title: '#SKC: Direct Answer When Acceleration = 0 vs COM Shortcut',
      trick: 'Agar rod fixed hai (a = 0), har jagah tension same hai toh bina integration ke direct Fl/(AY) lagao! Aur rotating rod ke liye outer segment ka COM method lagao!',
      mapping: 'T(x) = m_outer × a_COM saves an entire page of integration for rotating rods.',
      pageRef: P(3),
      memeDiagram: {
        caption: 'No-integration shortcut & rotating rod COM method (PDF p. 270)',
        page: P(3),
        box: [275, 295, 705, 935],
        kind: 'meme',
      },
    },
    {
      title: '#SKC: Massless Rod = Ideal Spring (K = YA/L)',
      trick: 'Ek elastic massless rod ko main ek aise ideal spring se replace kar sakta hoon jiska spring constant K = YA / L hai!',
      mapping: 'Convert multi-rod arrangements immediately into equivalent series/parallel spring networks.',
      pageRef: P(3),
      memeDiagram: {
        caption: '#SKC Elastic rod to ideal spring conversion (PDF p. 270)',
        page: P(3),
        box: [655, 485, 945, 965],
        kind: 'meme',
      },
    },
    {
      title: '#SKC: Bhula Warning — Bulk Modulus Formula Yaad Rakhna',
      trick: 'Very Important Formula for Exam: B = -dP/(dV/V). Ise 5-10 baar rough copy par likh kar practice kar lena — pata chale tu exam me Bhula ban jaaye!',
      mapping: 'Always check whether compression is isothermal (B = P) or adiabatic (B = γP) for gases.',
      pageRef: P(7),
      memeDiagram: {
        caption: 'Bhula meme box: practice B = -dP/(dV/V) 5-10 times (PDF p. 274)',
        page: P(7),
        box: [755, 230, 955, 465],
        kind: 'meme',
      },
    },
    {
      title: '#SKC: Moduli Relations Meme (Dum Hai Toh Ratt Ke Dikha Shekhawat!)',
      trick: 'Y = 3B(1 - 2μ), Y = 2η(1 + μ), Y = 9Bη/(3B + η), μ = (3B - 2η)/(6B + 2η) — "Dum hai toh ise RATT ke dikha SHEKHAWAT!"',
      mapping: 'Memorize all 4 relations among Y, B, η, and μ for direct JEE Main single-step questions.',
      pageRef: P(8),
      memeDiagram: {
        caption: 'Moduli relations meme card (PDF p. 275)',
        page: P(8),
        box: [30, 15, 365, 485],
        kind: 'meme',
      },
    },
  ],
  importantPoints: [
    {
      title: '#काम का डब्बा: 80–90% Chapter Questions Master Formula Card',
      category: 'Kaam Ka Dabba',
      syllabusTag: 'JEE Main & Adv',
      detailHtml: `
        <ul>
          <li>\\(\\dfrac{F}{A} = Y\\dfrac{\\Delta l}{l} \\implies \\Delta l = \\dfrac{Fl}{AY}\\)</li>
          <li>Clamped rod heated by \\(\\Delta\\theta\\): \\(\\Delta l = l\\alpha\\Delta\\theta \\implies T = YA\\alpha\\Delta\\theta\\)</li>
          <li>Bulk modulus: \\(B = -\\dfrac{dP}{dV/V}\\); Poisson’s ratio: \\(\\mu = -\\dfrac{\\Delta r/r}{\\Delta l/l}\\)</li>
        </ul>
      `,
      diagram: {
        caption: '#काम का डब्बा — Elasticity 80–90% Questions Formula Box (PDF p. 277)',
        page: P(10),
        box: [490, 515, 905, 985],
        kind: 'dabba',
      },
    },
    {
      title: 'Formula: Elastic Energy Density ("Galti Se Bhi Mat Bhulna")',
      category: 'Formula',
      syllabusTag: 'JEE Main & Adv',
      detailHtml: `
        <p>$$\\frac{\\text{P.E.}}{\\text{Vol}^n} = \\frac{1}{2}\\frac{(\\text{Stress})^2}{Y} = \\frac{1}{2}Y(\\text{Strain})^2 = \\frac{1}{2}(\\text{Stress})(\\text{Strain})$$</p>
      `,
      diagram: {
        caption: 'Energy density key box (PDF p. 271)',
        page: P(4),
        box: [565, 95, 650, 445],
        kind: 'dabba',
      },
    },
    {
      title: 'Comparison: O→A (Hooke Valid) vs A→B (Elastic, Non-Linear)',
      category: 'Graph',
      syllabusTag: 'JEE Main & Adv',
      detailHtml: `
        <p><strong>O → A:</strong> Straight line, Stress ∝ Strain, slope = tan θ = Y, Hooke’s law valid.<br>
        <strong>A → B:</strong> Non-linear, Hooke’s law NOT valid, yet body still returns completely to its original dimensions when unloaded.</p>
      `,
      diagram: {
        caption: 'O→A vs A→B Stress–Strain comparison boxes (PDF p. 272)',
        page: P(5),
        box: [495, 10, 745, 435],
        kind: 'dabba',
      },
    },
  ],
};
