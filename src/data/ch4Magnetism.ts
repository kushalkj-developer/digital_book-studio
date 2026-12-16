import { Chapter } from '../types/book';

export const ch4Magnetism: Chapter = {
  id: 'ch-4',
  number: 4,
  title: 'Magnetism',
  bookPageRange: 'pp. 126–162',
  pdfPageStart: 131,
  notes: [
    {
      heading: '1. Biot–Savart Law & Right Hand Thumb Rule',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>Magnetic field \\(d\\vec{B}\\) at position \\(\\vec{r}\\) from a small current element \\(i\\,d\\vec{l}\\):</p>
        <div class="formula-callout">$$d\\vec{B} = \\frac{\\mu_0}{4\\pi}\\frac{i(d\\vec{l} \\times \\vec{r})}{r^3}, \\qquad K = \\frac{\\mu_0}{4\\pi} = 10^{-7}\\,\\text{T}\\cdot\\text{m/A}, \\qquad \\mu_0 = 4\\pi \\times 10^{-7}\\,\\text{T}\\cdot\\text{m/A}$$</div>
        <ul>
          <li>Symbol notation: \\(\\otimes\\) means perpendicularly <strong>into</strong> the plane; \\(\\odot\\) means perpendicularly <strong>out of</strong> the plane.</li>
          <li><strong>Right Hand Thumb Rule:</strong> Point thumb along conventional current \\(i\\); curled fingers show the direction of magnetic field lines \\(\\vec{B}\\) (circular concentric loops around a straight wire).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Biot–Savart Law & Right Hand Thumb Rule (Book pp. 126–127)',
          page: 131,
          kind: 'theory',
          box: [515, 35, 920, 495]
        }
      ]
    },
    {
      heading: '2. Magnetic Field Due to Straight Wire, Circular Loop & Circular Arc',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Finite Straight Current-Carrying Wire</strong> (perpendicular distance \\(r\\), angles \\(\\theta_1, \\theta_2\\) on opposite sides):</p>
        <div class="formula-callout">$$B_P = \\frac{Ki}{r}(\\sin\\theta_1 + \\sin\\theta_2) = \\frac{\\mu_0 i}{4\\pi r}(\\sin\\theta_1 + \\sin\\theta_2)$$</div>
        <ul>
          <li><strong>Infinite straight wire (\\(\\theta_1 = \\theta_2 = 90^\\circ\\)):</strong> \\(B_P = \\frac{2Ki}{r} = \\frac{\\mu_0 i}{2\\pi r}\\).</li>
          <li><strong>Semi-infinite straight wire (\\(\\theta_1 = 90^\\circ, \\theta_2 = 0^\\circ\\)):</strong> \\(B_P = \\frac{Ki}{r} = \\frac{\\mu_0 i}{4\\pi r}\\).</li>
          <li><strong>Point on the line of the wire:</strong> \\(d\\vec{l} \\parallel \\vec{r} \\implies B = 0\\).</li>
        </ul>
        <p><strong>Circular Loop & Circular Arc (radius \\(R\\)):</strong></p>
        <div class="formula-callout">$$B_{\\text{centre (full loop)}} = \\frac{\\mu_0 i}{2R} \\;\\;(\\text{ACW: } \\odot \\text{ out},\\; \\text{CW: } \\otimes \\text{ in}), \\qquad B_{\\text{arc}} = \\frac{Ki}{R}\\theta = \\frac{\\mu_0 i \\theta}{4\\pi R} \\;\\;(\\theta\\text{ in rad})$$</div>
        <p><strong>Circular Ring on Axis (at distance \\(x\\), \\(N\\) turns):</strong></p>
        <div class="formula-callout">$$B_A = \\frac{\\mu_0 i R^2 N}{2(R^2 + x^2)^{3/2}}, \\qquad B_{\\max} \\text{ occurs at } x = 0 \\;\\;(\\text{slope} = 0)$$</div>
      `,
      derivationHtml: `
        <p><strong>Proof — B at Centre of Circular Loop & Arc (Book p. 130):</strong></p>
        <p>Every element \\(d\\vec{l}\\) is perpendicular to \\(\\vec{r}\\) (\\(\\sin 90^\\circ = 1\\)), so \\(dB = \\frac{Ki\\,dl}{r^2}\\). Integrating over arc length \\(L = r\\theta\\) gives \\(B_{\\text{net}} = \\frac{Ki}{r^2}(r\\theta) = \\frac{Ki}{r}\\theta\\). For a full circle (\\(\\theta = 2\\pi\\)): \\(B = \\frac{Ki}{r}(2\\pi) = \\frac{\\mu_0 i}{2r}\\).</p>
      `,
      diagrams: [
        {
          caption: 'Magnetic field on axis of circular coil & B vs x curve (Book p. 134)',
          page: 139,
          kind: 'graph',
          box: [340, 65, 800, 485]
        }
      ]
    },
    {
      heading: '3. Ampere’s Circuital Law — Cylinders, Cavity, Solenoid, Toroid & Sheet',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <div class="formula-callout">$$\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{\\text{enclosed}}$$</div>
        <p>Valid only for magnetostatics (steady current) and highly symmetric paths where \\(\\theta = 0^\\circ, 90^\\circ, 180^\\circ\\). Note that \\(\\vec{B}\\) in the integral is due to <em>all currents</em>, while \\(I_{\\text{enclosed}}\\) is only the net current threading the Amperian loop.</p>
      `,
      tables: [
        {
          headers: ['Current Configuration', 'Inside Field', 'Outside / Notes'],
          rows: [
            ['Long Thin Hollow Cylinder (\\(i, R\\))', '\\(B = 0\\) (\\(r < R\\))', '\\(B = \\frac{2Ki}{r} = \\frac{\\mu_0 i}{2\\pi r}\\) (\\(r > R\\))'],
            ['Long Solid Cylinder (\\(i, R\\), uniform \\(J = i/\\pi R^2\\))', '\\(B = \\frac{2Kir}{R^2} = \\frac{\\mu_0}{2}(\\vec{J}\\times\\vec{r})\\)', '\\(B = \\frac{2Ki}{r}\\) (\\(r > R\\)); peak at \\(r = R\\)'],
            ['Thick Hollow Pipe (\\(R_1 < r < R_2\\))', '\\(B = 0\\) for \\(r < R_1\\); \\(B = \\frac{\\mu_0 i (r^2 - R_1^2)}{2\\pi r(R_2^2 - R_1^2)}\\)', '\\(B = \\frac{2Ki}{r}\\) for \\(r > R_2\\)'],
            ['Cylindrical Cavity in Solid Cylinder (\\(O_1 O_2\\))', '\\(\\vec{B}_{\\text{cavity}} = \\frac{\\mu_0(\\vec{J} \\times \\vec{O_1 O_2})}{2}\\) (uniform!)', 'If concentric (\\(O_1 = O_2\\)), \\(B_{\\text{cavity}} = 0\\)'],
            ['Ideal / Infinite Solenoid (\\(n = N/L\\))', '\\(B = \\mu_0 n i\\) (well inside); \\(B_{\\text{end}} = \\frac{\\mu_0 n i}{2}\\)', 'Finite solenoid: \\(B = \\frac{\\mu_0 n i}{2}(\\cos\\theta_1 + \\cos\\theta_2)\\)'],
            ['Toroid (\\(N\\) turns, mean radius \\(r\\))', '\\(B = \\mu_0\\frac{N}{2\\pi r}i = \\mu_0 n i\\)', 'Outside & inner core space: \\(B = 0\\)'],
            ['Infinite Current Sheet (linear current density \\(K\\) A/m)', '\\(B = \\frac{\\mu_0 K}{2}\\) on both sides', 'Two opposite sheets: between \\(\\mu_0 K\\), outside \\(0\\)']
          ]
        }
      ],
      diagrams: [
        {
          caption: 'Cylinders B vs r summary & cavity formula (Book pp. 135, 139)',
          page: 144,
          kind: 'graph',
          box: [65, 35, 310, 475]
        },
        {
          caption: 'Solenoid, Toroid & Infinite Sheet Ampere loops (Book pp. 137–138)',
          page: 142,
          kind: 'theory',
          box: [110, 480, 915, 955]
        }
      ]
    },
    {
      heading: '4. Motion of Charged Particle in Magnetic Field & Lorentz Force',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Magnetic Force on Moving Charge:</strong> \\(\\vec{F}_m = q(\\vec{v}\\times\\vec{B})\\) (put \\(q\\) with sign!). Direction by <strong>Fleming’s Left Hand Rule ("Pistole Method")</strong>: Index \\(\\to \\vec{B}\\), Middle \\(\\to \\vec{v}\\), Thumb \\(\\to \\vec{F}\\) (reverse for \\(-q\\)). Magnetic force is always perpendicular to \\(\\vec{v}\\), so it performs <strong>zero work</strong> and never changes speed.</p>
        <ul>
          <li><strong>\\(\\theta = 0^\\circ, 180^\\circ\\):</strong> \\(F = 0 \\implies\\) Straight line at constant velocity.</li>
          <li><strong>\\(\\theta = 90^\\circ\\):</strong> Uniform Circular Motion:
            $$R = \\frac{mv}{qB} = \\frac{p}{qB} = \\frac{\\sqrt{2mK}}{qB}, \\qquad T = \\frac{2\\pi m}{qB}, \\qquad \\omega = \\frac{qB}{m}$$
          </li>
          <li><strong>General angle \\(\\theta\\):</strong> Helical path (spring-like) with \\(r = \\frac{mv\\sin\\theta}{qB}\\) and Pitch \\(= v\\cos\\theta \\cdot T = \\frac{2\\pi m v\\cos\\theta}{qB}\\).</li>
        </ul>
        <p><strong>Lorentz Force (Both \\(\\vec{E}\\) and \\(\\vec{B}\\) present):</strong></p>
        <div class="formula-callout">$$\\vec{F}_{\\text{net}} = \\vec{F}_e + \\vec{F}_m = q\\vec{E} + q(\\vec{v}\\times\\vec{B})$$</div>
        <ul>
          <li><strong>Velocity Selector (Undeviated Straight Line in \\(\\vec{E} \\perp \\vec{B}\\)):</strong> \\(\\vec{E} = -(\\vec{v}\\times\\vec{B}) \\implies v = \\frac{E}{B}\\).</li>
          <li><strong>Parallel \\(\\vec{E} \\parallel \\vec{B}\\) with velocity at angle \\(\\theta\\):</strong> Accelerated helix with increasing pitch: \\((\\text{pitch})_n = v\\cos\\theta\\cdot T + \\frac{1}{2}\\left(\\frac{qE}{m}\\right)\\left[(nT)^2 - ((n-1)T)^2\\right]\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Helical path, Lorentz force & Fleming Left Hand Rule (Book pp. 139, 141–142)',
          page: 147,
          kind: 'theory',
          box: [90, 65, 290, 495]
        }
      ]
    },
    {
      heading: '5. Magnetic Force on Current-Carrying Wire & Parallel Wires',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>For a straight segment \\(\\vec{l}\\) or arbitrary curved wire (in <strong>uniform</strong> \\(\\vec{B}\\)):</p>
        <div class="formula-callout">$$d\\vec{F} = i(d\\vec{l}\\times\\vec{B}) \\implies \\vec{F}_{\\text{net}} = i(\\vec{l}_{\\text{eff}} \\times \\vec{B}) \\quad (\\text{Closed loop in uniform } \\vec{B}: \\vec{l}_{\\text{eff}} = 0 \\implies \\vec{F}_{\\text{net}} = 0)$$</div>
        <p><strong>Force Between Two Long Parallel Wires:</strong></p>
        <div class="formula-callout">$$\\frac{F}{l} = \\frac{2K i_1 i_2}{r} = \\frac{\\mu_0 i_1 i_2}{2\\pi r} \\quad (\\text{Same direction: Attract; Opposite direction: Repel})$$</div>
      `,
      diagrams: [
        {
          caption: 'Effective length l_eff vector rule for arbitrary wires (Book pp. 146–147)',
          page: 151,
          kind: 'theory',
          box: [170, 55, 360, 490]
        }
      ]
    },
    {
      heading: '6. Magnetic Dipole Moment, Torque on Loop & Moving Coil Galvanometer',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Magnetic Dipole Moment of Current Loop:</strong> \\(\\vec{M} = i N \\vec{A}\\) (CW loop: inward \\(-\\hat{k}\\) South Pole; ACW loop: outward \\(+\\hat{k}\\) North Pole).</p>
        <p><strong>Gyromagnetic Ratio for Rotating Uniformly Charged Body \\((q, m)\\):</strong></p>
        <div class="formula-callout">$$\\vec{M} = \\frac{q}{2m}\\vec{L} \\quad (\\text{with sign!})$$</div>
        <p>Ring: \\(M = \\frac{qR^2\\omega}{2}\\); Disc: \\(M = \\frac{QR^2\\omega}{4}\\); Rod (about end): \\(M = \\frac{q\\omega l^2}{6}\\); Solid Sphere: \\(M = \\frac{q\\omega R^2}{5}\\).</p>
        <p><strong>Loop / Bar Magnet in Uniform \\(\\vec{B}\\):</strong></p>
        <div class="formula-callout">$$\\vec{\\tau} = \\vec{M}\\times\\vec{B}, \\qquad U = -\\vec{M}\\cdot\\vec{B} = -MB\\cos\\theta, \\qquad T = 2\\pi\\sqrt{\\frac{I}{MB}}, \\qquad W_{\\text{ext}} = MB(\\cos\\theta_1 - \\cos\\theta_2)$$</div>
        <p><strong>Moving Coil Galvanometer (radial magnetic field):</strong> Magnetic torque \\(N i B A\\) balances torsional wire torque \\(C\\theta\\):</p>
        <div class="formula-callout">$$\\text{Current Sensitivity: } \\frac{\\theta}{i} = \\frac{NBA}{C}, \\qquad \\text{Voltage Sensitivity: } \\frac{\\theta}{V} = \\frac{NBA}{CR}$$</div>
        <p>If turns \\(N \\to 2N\\), current sensitivity doubles, whereas voltage sensitivity remains <em>same</em> (since wire length and hence \\(R\\) also doubles).</p>
      `,
      diagrams: [
        {
          caption: 'Electrostatics vs Magnetism Dipole Analogy & MCG Box (Book pp. 155–156)',
          page: 160,
          kind: 'theory',
          box: [365, 50, 725, 495]
        }
      ]
    },
    {
      heading: '7. Bar Magnet, Gauss’s Law in Magnetism & Magnetic Materials',
      syllabusTag: 'Partially Removed Mains 2025',
      contentHtml: `
        <p><strong>Bar Magnet (pole strength \\(m\\), magnetic length \\(l\\)):</strong> \\(\\vec{M} = m\\vec{l}\\) (South to North). Axial field \\(\\vec{B}_{\\text{axis}} = \\frac{2K\\vec{M}}{r^3}\\); Equatorial field \\(\\vec{B}_{\\text{eq}} = -\\frac{K\\vec{M}}{r^3}\\); General point \\(B = \\frac{KM}{r^3}\\sqrt{1 + 3\\cos^2\\theta}\\).</p>
        <p><strong>Gauss’s Law in Magnetism:</strong> \\(\\oint \\vec{B}\\cdot d\\vec{s} = 0\\) (magnetic monopoles do not exist; field lines always form closed loops).</p>
        <p><strong>Magnetic Material Quantities</strong> <em>(SKC Note p. 158: "Majority part removed from JEE Mains 2025, not in Advance — still review Dia/Para/Ferro essentials")</em>:</p>
        <ul>
          <li>Magnetizing field \\(H = \\frac{B_0}{\\mu_0} = n i_0\\) (A/m); Intensity of magnetization \\(I = \\frac{M_{\\text{net}}}{V}\\); Susceptibility \\(\\chi_m = \\frac{I}{H}\\).</li>
          <li>Relative permeability: \\(\\mu_r = 1 + \\chi_m\\), and \\(B = \\mu_0(H + I) = \\mu H\\).</li>
          <li><strong>Curie Law (Para):</strong> \\(\\chi_m = \\frac{C}{T}\\). <strong>Curie–Weiss Law (Ferro above \\(T_C\\)):</strong> \\(\\chi_m \\propto \\frac{1}{T - T_C}\\).</li>
          <li><strong>Superconductors (Meissner Effect):</strong> Perfect diamagnets with \\(B_{\\text{inside}} = 0\\), \\(\\chi_m = -1\\), \\(\\mu_r = 0\\).</li>
        </ul>
      `,
      tables: [
        {
          headers: ['Property', 'Diamagnetic', 'Paramagnetic', 'Ferromagnetic'],
          rows: [
            ['Cause', 'Orbital motion of electrons', 'Orbital + spin magnetic moment', 'Domain formation'],
            ['Behavior in \\(\\vec{B}\\)', 'Weakly repelled; moves strong → weak', 'Weakly attracted; moves weak → strong', 'Strongly attracted; domains align'],
            ['\\(\\chi_m\\) and \\(\\mu_r\\)', '\\(-1 < \\chi_m < 0\\), \\(0 < \\mu_r < 1\\)', 'Small positive, \\(\\mu_r > 1\\)', 'Very large positive, \\(\\mu_r \\gg 1\\)'],
            ['Temp dependence', 'Independent (\\(\\chi_m \\propto T^0\\))', '\\(\\chi_m \\propto 1/T\\) (Curie Law)', '\\(\\chi_m \\propto 1/(T - T_C)\\) above \\(T_C\\)']
          ]
        }
      ],
      diagrams: [
        {
          caption: 'Dia / Para / Ferro comparison table & Hysteresis Loop (Book pp. 160–161)',
          page: 166,
          kind: 'graph',
          box: [330, 35, 915, 955]
        }
      ]
    }
  ],
  questions: [
    {
      qNo: 1,
      tag: 'Q.',
      questionHtml: `<p>Find the magnetic field due to a small element \\(d\\vec{l} = (3\\hat{i} + 4\\hat{j})\\,\\text{mm}\\) carrying \\(10\\,\\text{A}\\) current at a point whose position vector is \\(\\vec{r} = (5\\hat{i} - 12\\hat{j})\\,\\text{m}\\) from the element (Book p. 126).</p>`,
      diagram: {
        caption: 'Biot–Savart vector element problem (Book p. 126)',
        page: 131,
        box: [55, 510, 480, 955]
      },
      answer: '\\(d\\vec{B} = -\\frac{56\\times 10^{-9}}{2197}\\hat{k}\\,\\text{T}\\) (into plane)',
      solutionHtml: `
        <p>Remember units! \\(d\\vec{l} = (3\\hat{i} + 4\\hat{j})\\times 10^{-3}\\,\\text{m}\\), \\(|\\vec{r}| = \\sqrt{5^2 + 12^2} = 13\\,\\text{m}\\).</p>
        <p>$$d\\vec{B} = \\frac{10^{-7} \\times 10 \\times [(3\\hat{i}+4\\hat{j})\\times(5\\hat{i}-12\\hat{j})]\\times 10^{-3}}{13^3} = \\frac{10^{-9}(-36 - 20)\\hat{k}}{2197} = \\frac{56\\times 10^{-9}}{2197}(-\\hat{k})\\,\\text{T}$$</p>
      `
    },
    {
      qNo: 2,
      tag: 'Q.',
      questionHtml: `<p><strong>Magnetic Field Calculation Drill Q. 1–19 (Straight Wires, L-wires, Squares, Triangles & Intersections, Book pp. 128–130):</strong> Find net \\(\\vec{B}\\) at point \\(P\\) or \\(O\\) for: (a) finite wire with \\(37^\\circ, 53^\\circ\\) & \\(45^\\circ, 45^\\circ\\); (b) semi-infinite wires; (c) two parallel wires (same & opposite currents); (d) Square of side \\(L\\); (e) Equilateral triangle of side \\(l\\); (f) Crossed \\(12\\,\\text{A}\\) & \\(4\\,\\text{A}\\) wires at \\((3,4)\\).</p>`,
      diagram: {
        caption: 'Straight wire magnetic field calculation problems Q. 1–16 (Book p. 129)',
        page: 134,
        box: [65, 35, 920, 955]
      },
      answer: 'Square: \\(\\frac{4\\sqrt{2}Ki}{L/2}\\); Triangle: \\(\\frac{6\\sqrt{3}Ki}{l}\\); Crossed (3,4): \\(\\frac{2K(12)}{3} + \\frac{2K(4)}{4} = 10K\\,\\otimes\\)',
      solutionHtml: `
        <p>Apply \\(B = \\frac{Ki}{r}(\\sin\\theta_1 + \\sin\\theta_2)\\) with inward/outward sign for every straight segment; collinear wires passing through \\(P\\) give zero contribution!</p>
      `
    },
    {
      qNo: 3,
      tag: 'Q.',
      questionHtml: `<p><strong>Arc, Bent-Wire & Split-Ring Drill Q. 20–38 (Book pp. 130–133):</strong> Find \\(\\vec{B}_O\\) for: (a) U-shaped semi-infinite+semicircle wire; (b) Concentric \\(60^\\circ\\) & \\(180^\\circ\\) arcs \\(R_1, R_2\\); (c) 3D \\(z\\)-axis + semicircle + \\(x\\)-axis wire (Q. 32); (d) Square of 3 wires \\(R\\) and 1 wire \\(3R\\) (Q. 33); (e) Infinite wire at distance \\(x\\) tangent/near ring \\((R, 2i)\\) with \\(B_A = 0\\) (Q. 36).</p>`,
      diagram: {
        caption: '3D semicircle wire, square branch & zero-field ring+wire Q. 31–36 (Book p. 132)',
        page: 137,
        box: [65, 35, 920, 955]
      },
      answer: 'Q. 32: \\(\\frac{Ki}{R}(-2\\hat{j} - \\pi\\hat{k})\\); Q. 33 & 34: \\(B_O = 0\\); Q. 36: \\(x = \\frac{R}{2\\pi}\\)',
      solutionHtml: `
        <p><strong>Q. 33 (Square Resistance Split):</strong> Top 3 arms have total resistance \\(3R\\) carrying \\(i_2 = i/4\\), bottom arm has \\(R\\) carrying \\(i_1 = 3i/4\\). Total inward field \\(3B(i/4)\\otimes\\) exactly cancels outward field \\(B(3i/4)\\odot\\), so \\(B_O = 0\\)!</p><p><strong>Q. 36:</strong> \\(\\frac{2Ki}{x} = \\frac{\\mu_0 (2i)}{2R} \\implies x = \\frac{R}{2\\pi}\\).</p>
      `
    },
    {
      qNo: 4,
      tag: 'Q.',
      questionHtml: `<p><strong>Direction, Orthogonal Rings & Axial Point Q. 39–46 (Book pp. 133–134):</strong> (a) Wire W→E below point (Q. 39), S→N above point (Q. 40); (b) Two perpendicular same-radius rings (Q. 43) and 3 mutually perpendicular rings; (c) Concentric \\(R, 2R\\) loops (Q. 42); (d) Slanted wire cross at angle \\(\\theta\\) (Q. 45); (e) Axial point at \\(x = R\\sqrt{3}\\) (Q. 46).</p>`,
      diagram: {
        caption: 'Orthogonal rings & magnetic direction problems Q. 37–44 (Book p. 133)',
        page: 138,
        box: [65, 35, 920, 955]
      },
      answer: '2 perp rings: \\(\\frac{\\mu_0 i\\sqrt{2}}{2R}\\); 3 perp rings: \\(B_0\\sqrt{3}\\); Q. 46 at \\(x=R\\sqrt{3}\\): \\(\\frac{\\mu_0 i}{16R}\\)',
      solutionHtml: `
        <p>Magnetic field vectors from two perpendicular coils are mutually perpendicular, giving resultant \\(B\\sqrt{2}\\) (and \\(B\\sqrt{3}\\) for three mutually orthogonal coils).</p>
      `
    },
    {
      qNo: 5,
      tag: 'Q.',
      questionHtml: `<p><strong>Non-Uniform Cylinder & Long Solenoid (Book pp. 136–137):</strong> (a) A long solid cylinder of radius \\(R\\) has current density \\(J = J_0 r\\). Find total current and \\(B\\) at \\(r = R/2\\) and \\(r > R\\). (b) In a long solenoid, current is doubled and turns per cm is halved; what happens to axial \\(B\\)?</p>`,
      answer: '(a) \\(I = \\frac{2\\pi J_0 R^3}{3}\\), \\(B(R/2) = \\frac{\\mu_0 J_0 R^2}{12}\\); (b) \\(B\' = \\mu_0(n/2)(2i) = B\\) (unchanged)',
      solutionHtml: `
        <p>(a) Integrate concentric thin rings: \\(i_{\\text{in}}(r) = \\int_0^r (J_0 r\')(2\\pi r\'\\,dr\') = \\frac{2\\pi J_0 r^3}{3}\\). Then \\(B(2\\pi r) = \\mu_0 i_{\\text{in}} \\implies B = \\frac{\\mu_0 J_0 r^2}{3}\\).</p>
      `
    },
    {
      qNo: 6,
      tag: 'Q.',
      questionHtml: `<p><strong>Magnetic Force Direction & Circular Kinematics (Book pp. 139–141):</strong> (a) Determine direction of \\(\\vec{F}_m\\) in all 8 configurations (Q. 1–8). (b) A particle \\((q = +2\\,\\text{C}, m = 3\\,\\text{kg})\\) is projected with \\(8\\,\\text{m/s}\\) along \\(+x\\) at origin into \\(\\vec{B} = 4\\,\\text{T}\\,\\otimes\\); find radius, time period, and position vector \\(\\vec{r}(t)\\). (c) Magnetic field above \\(x\\)-axis is \\(B_0\\) and below \\(x\\)-axis is \\(2B_0\\); particle \\(-q\\) enters upward from origin. Find when it crosses \\(x\\)-axis a 2nd time, average speed, and average velocity.</p>`,
      diagram: {
        caption: 'Circular motion in B₀ / 2B₀ split region (Book p. 141)',
        page: 146,
        box: [240, 35, 920, 485]
      },
      answer: '(b) \\(R = 3\\,\\text{m},\\; T = \\frac{3\\pi}{4}\\,\\text{s},\\; \\vec{r} = (3\\sin\\frac{8t}{3})\\hat{i} + (3 - 3\\cos\\frac{8t}{3})\\hat{j}\\); (c) \\(t_2 = \\frac{3\\pi m}{2qB_0}\\), \\(\\langle v\\rangle = v\\), \\(\\langle \\vec{v}\\rangle = \\frac{2v}{3\\pi}\\hat{i}\\)',
      solutionHtml: `
        <p>(c) Above \\(x\\)-axis it traces a semicircle of radius \\(R\\) in time \\(T_1/2 = \\frac{\\pi m}{qB_0}\\); below \\(x\\)-axis it traces a semicircle of radius \\(R/2\\) in time \\(T_2/2 = \\frac{\\pi m}{2qB_0}\\). Net displacement after 2 crossings is \\(2R - R = R\\hat{i}\\)!</p>
      `
    },
    {
      qNo: 7,
      tag: 'SSSQ',
      questionHtml: `<p><strong>Lorentz Vector, Velocity Selector & Finite Slab Entry/Exit (Book pp. 142–144):</strong> (a) \\(\\vec{E} = 10\\hat{i},\\; \\vec{B} = 20\\hat{j},\\; \\vec{v} = 3\\hat{i}+4\\hat{j},\\; q = +2\\,\\text{C}\\), find \\(\\vec{F}_{\\text{net}}\\). (b) Particle enters perpendicular \\(\\vec{B}\\) slab of width \\(d\\) at angle \\(\\theta = 60^\\circ\\) (and Case 2 with \\(v\\) parallel to slab boundary & reflecting wall \\(e=1\\) or \\(e=1/2\\)). (c) <em>"Besharam Questions" (JEE Adv 5 times!):</em> Deviation angle \\(\\theta\\) when \\(d < R\\), \\(d = R\\), \\(d > R\\) (\\(180^\\circ\\) return).</p>`,
      diagram: {
        caption: 'Finite magnetic field slab deviations ("Besharam Ques", Book p. 144)',
        page: 149,
        box: [65, 505, 915, 955]
      },
      answer: '(a) \\(40\\hat{i} + 120\\hat{k}\\); (b) Time in \\(60^\\circ\\) slab \\(= T/3\\), \\(\\Delta\\vec{p} = 2mv\\sin 60^\\circ(-\\hat{i})\\); (c) \\(\\sin\\theta = \\frac{d}{R}\\)',
      solutionHtml: `
        <p>From circular arc geometry inside a slab of width \\(d < R\\), deviation angle \\(\\theta\\) satisfies \\(\\sin\\theta = \\frac{d}{R} = \\frac{qdB}{mv}\\), time spent is \\(t = \\frac{\\theta}{\\omega} = \\frac{m\\theta}{qB}\\), and momentum change magnitude is \\(2mv\\sin(\\theta/2)\\) (Wait: for normal entry, deviation is \\(\\theta\\), arc subtends \\(\\theta\\), so \\(\\Delta v = 2v\\sin(\\theta/2)\\)).</p>
      `
    },
    {
      qNo: 8,
      tag: 'Q.',
      questionHtml: `<p><strong>Incline Contact-Loss & Force on Current Wires (Book pp. 145–146):</strong> (a) Block \\((+q, m)\\) is released on a smooth incline \\(\\theta\\) in outward \\(\\vec{B}\\); find time \\(t\\) when it loses contact. (b) Find magnetic force on the 8 straight wires (Q. 1–8) and arbitrary curved wires (semicircle, U-loop, sine wave, \\(60^\\circ\\) arc, right-angle triangle, closed loops, Book p. 146).</p>`,
      diagram: {
        caption: 'Incline contact loss & l_eff wire force variations (Book p. 145)',
        page: 150,
        box: [65, 35, 480, 480]
      },
      answer: '(a) \\(t = \\frac{m\\cot\\theta}{qB}\\); (b) Semicircle \\(2iRB\\), Sine wave \\(ilB\\), \\(60^\\circ\\) arc \\(iRB\\), Closed loop \\(0\\)',
      solutionHtml: `
        <p>(a) Downward speed along smooth incline is \\(v = g\\sin\\theta\\,t\\). Magnetic force \\(qvB\\) acts perpendicular out of the incline, opposing \\(mg\\cos\\theta\\). Contact breaks when \\(N = 0 \\implies q(g\\sin\\theta\\,t)B = mg\\cos\\theta \\implies t = \\frac{m\\cot\\theta}{qB}\\).</p>
      `
    },
    {
      qNo: 9,
      tag: 'Irodov',
      questionHtml: `<p><strong>Non-Uniform \\(\\vec{B}\\) Interactions: Infinite Wire + Rod, Sector PQRS, Long Sheet (Irodov), & Rectangular Loop (Book pp. 145–149):</strong> (a) Infinite wire \\(i_1\\) exerts force on perpendicular rod of length \\(l\\) at distance \\(a\\); (b) Force on closed sector \\(PQRS\\) near infinite wire; (c) Force per unit length between infinite wire \\(i_1\\) and long flat strip/sheet of width \\(b\\) carrying \\(i_2\\) at gap \\(a\\) (Irodov); (d) Net attractive force on rectangular loop \\((L\\times b)\\) near wire.</p>`,
      diagram: {
        caption: 'Irodov infinite wire + long current sheet & sector PQRS (Book p. 147)',
        page: 152,
        box: [340, 505, 920, 955]
      },
      answer: '(a) \\(2Ki_1 i_2\\ln\\left(\\frac{a+l}{a}\\right)\\); (b) \\(F_{\\text{net}} = 0\\); (c) \\(\\frac{F}{L} = \\frac{2Ki_1 i_2}{b}\\ln\\left(\\frac{a+b}{a}\\right)\\); (d) \\(2Ki_1 i_2 b\\left(\\frac{1}{a} - \\frac{1}{a+L}\\right)\\)',
      solutionHtml: `
        <p><strong>Trap Alert (#SKC):</strong> You CANNOT use \\(\\vec{l}_{\\text{eff}}\\) for sector \\(PQRS\\) or loops near an infinite wire because \\(\\vec{B}\\) is <em>non-uniform</em>! Integrate thin strips of width \\(dx\\) instead.</p>
      `
    },
    {
      qNo: 10,
      tag: 'Q.',
      questionHtml: `<p><strong>Hinged Rod, Sliding Rail, Spring Balance & Radial Field Loop (Book pp. 148–150):</strong> (a) Rod \\((m, L, i)\\) hinged at ground at angle \\(\\theta\\) in \\(B\\otimes\\); find hinge force. (b) Horizontal rails \\((E, r)\\) with smooth/rough rod \\((m, l)\\) in \\(B\\otimes\\); find \\(\\mu_{\\min}\\), acceleration if \\(\\mu = \\mu_{\\min}/2\\), and speed. (c) Spring balance holding hanging square loop \\((m, L, i)\\) partially inside \\(B\\). (d) Circular loop in 2D radial field \\(B_0\\) AND at \\((0,0,d)\\) in 3D radial field \\(\\vec{B} = B_0\\hat{e}_r\\). (e) Tension developed in circular loop \\((i, R, B)\\).</p>`,
      diagram: {
        caption: 'Rail question, spring balance & 3D radial field circular loop (Book pp. 148–149)',
        page: 154,
        box: [240, 505, 920, 955]
      },
      answer: '(b) \\(\\mu_{\\min} = \\frac{ilB}{mg},\\; a = \\frac{ilB}{2m}\\); (c) \\(T = mg \\mp ilB\\); (d) 2D: \\(2\\pi R i B_0\\), 3D: \\(\\frac{2\\pi R^2 i B_0}{\\sqrt{R^2 + d^2}}\\); (e) \\(T = iRB\\)',
      solutionHtml: `
        <p>For the loop in 3D radial field \\(B_0\\hat{e}_r\\), the axial component \\(B\\sin\\theta\\) gives zero net force (by \\(\\vec{l}_{\\text{eff}} = 0\\) in uniform axial \\(B\\)), while the radial component \\(B\\cos\\theta = B_0\\frac{R}{\\sqrt{R^2+d^2}}\\) produces net axial force \\(2\\pi R i B\\cos\\theta\\).</p>
      `
    },
    {
      qNo: 11,
      tag: 'Q.',
      questionHtml: `<p><strong>Magnetic Moment, 3D Bent Loop, Torque, Toppling, Ring \\(\\alpha\\), & Rotating Charged Bodies (Book pp. 151–155):</strong> (a) Find \\(\\vec{M}\\) for circle, square, semicircle, annular semi-rings, and 3D bent \\(L\\)-loop (\\(a, b, c\\)). (b) Find SHM time period of suspended square loop \\((4m, L, i)\\) in \\(B\\). (c) Square loop \\((m, L, i)\\) lying on horizontal ground in \\(B_0\\hat{i}\\); find \\(B_{\\min}\\) to lift edge. (d) Angular acceleration \\(\\alpha\\) of vertical ring on smooth floor. (e) Revolving charge \\((+q, m)\\) and rotating Ring, Disc, Rod (end & centre), and Solid Sphere magnetic moments.</p>`,
      diagram: {
        caption: 'Magnetic moment 3D loop, SHM square loop & lifting edge problems (Book p. 153)',
        page: 158,
        box: [65, 35, 580, 955]
      },
      answer: '3D loop: \\(ia\\sqrt{b^2+c^2}\\); Lift \\(B_{\\min} = \\frac{mg}{2Li}\\); Ring \\(\\alpha = \\frac{2i\\pi B_0}{m}\\); Suspended square \\(T = 2\\pi\\sqrt{\\frac{2m}{3iB}}\\)',
      solutionHtml: `
        <p>Break the 3D bent loop into two orthogonal planar loops by adding canceling opposite virtual currents along the fold edge: \\(\\vec{M} = iab\\hat{k} + iac\\hat{j}\\).</p><p>To lift the horizontal square loop about \\(PQ\\): \\(\\tau_{B} \\ge \\tau_{mg} \\implies (iLB)L \\ge mg(L/2) \\implies B \\ge \\frac{mg}{2Li}\\).</p>
      `
    },
    {
      qNo: 12,
      tag: 'Q.',
      questionHtml: `<p><strong>Bar Magnet Cutting, Short Dipole Energy/KE, Dipole–Dipole Force & Hysteresis Numerical (Book pp. 156–162):</strong> (a) Magnet released from \\(120^\\circ\\): find KE at \\(90^\\circ\\) and \\(\\text{KE}_{\\max}\\). (b) Magnet \\((m, L, T_0)\\) cut into \\(n\\) equal parts perpendicular vs along length: find new time period \\(T\'\\). (c) Two short magnets \\(2\\,\\text{A}\\cdot\\text{m}^2\\) and \\(5\\,\\text{A}\\cdot\\text{m}^2\\) at \\(0.3\\,\\text{m}, 0.4\\,\\text{m}\\). (d) Solenoid \\(n = 8\\,\\text{cm}^{-1}, H = 1.6\\times 10^3\\,\\text{A/m}\\) (JEE Main 08 Apr 2023) and Hysteresis B–H plot retentivity/coercivity/saturation.</p>`,
      diagram: {
        caption: 'Hysteresis B–H loop numerical & Bar Magnet cutting/oscillation (Book p. 162)',
        page: 167,
        box: [165, 505, 580, 955]
      },
      answer: '(a) \\(\\frac{MB}{2},\\; \\frac{3MB}{2}\\); (b) Perp cut: \\(T_0/n\\), Along cut: \\(T_0\\); (d) \\(i = 2\\,\\text{A}\\); Retentivity \\(1.0\\,\\text{T}\\), Coercivity \\(50\\,\\text{A/m}\\), Saturation \\(1.5\\,\\text{T}\\)',
      solutionHtml: `
        <p>When cut perpendicularly into \\(n\\) pieces, \\(l\' = l/n, M\' = M/n, I\' = I/n^3 \\implies T\' = \\sqrt{\\frac{I/n^3}{(M/n)B}} = \\frac{T_0}{n}\\). When cut lengthwise into \\(n\\) strips, \\(I\' = I/n, M\' = M/n \\implies T\' = T_0\\)!</p>
      `
    }
  ],
  mnemonics: [
    {
      title: 'Chapter Roadmap & Unit Alert — Saleem Bhaiya Intro',
      trick: '"Chhote 5 tukde mein chapter khatam karenge: (1) Point par B, (2) Charge in MF, (3) Wire in MF, (4) Loop in MF, (5) Bar Magnet! Aur Biot–Savart mein dl ke units (mm → m) ka vishesh dhyan dena!"',
      mapping: 'Follow this 5-pillar sequence when revising Magnetism so zero formula gets mixed up.',
      pageRef: 126,
      memeDiagram: {
        caption: 'Book p. 126 — Ch 4 Saleem Bhaiya Intro & 5-Part Roadmap',
        page: 131,
        kind: 'meme',
        box: [140, 85, 505, 505]
      }
    },
    {
      title: 'Direction Nikalne Ki Aadat + Straight Wire Mukka Alert',
      trick: '"MF ki direction nikalna bahut important hai, har question mein aadat daalo! Aur jo 46 straight/arc B questions hain sab solve karo, nahi toh book se bahar aake mukka maarunga!"',
      mapping: 'Never write magnitude of B without checking inward (⊗) vs outward (⊙) via Right Hand Thumb Rule.',
      pageRef: 128,
      memeDiagram: {
        caption: 'Book p. 128 — "Book se bahar aake mukka maarunga" + Semi-infinite wire #SKC heart',
        page: 133,
        kind: 'meme',
        box: [565, 75, 705, 505]
      }
    },
    {
      title: 'SKC: Wire Line Par Zero & Vector Direction (î, ĵ, k̂) Rule',
      trick: '"Agar point wire wali line par aa gaya toh us point par us wire ki wajah se B = 0! Aur jab question direction mein khele toh B ko ±î, ±ĵ, ±k̂ likhkar solve karo — hawa hawa mein mat karna!"',
      mapping: 'Break 3D wire arrangements into segments along axes and write unit vectors explicitly.',
      pageRef: 129,
      memeDiagram: {
        caption: 'Book p. 129 — #SKC Zero on wire line heart & photo',
        page: 134,
        kind: 'meme',
        box: [425, 35, 575, 420]
      }
    },
    {
      title: 'Ampere Law Meme ("Lio Lio Lio Suna Kya — Ye Bhi Meri Galti Hai")',
      trick: '"Ampere bhai har jagah B nikalne ki guarantee nahi deta (sirf closed integral deta hai)! Jahaan math phanse wahaan symmetry / Kaddu banao. Aur Solenoid mein n = turns per unit LENGTH hai, total turns nahi!"',
      mapping: 'Just like Gauss Law, Ampere Law gives closed path integral ∮B·dl, not B directly unless symmetry holds. Always double-check n = N/L vs N.',
      pageRef: 134,
      memeDiagram: {
        caption: 'Book p. 134 — Ampere Law "Ye Bhi Meri Galti Hai" meme box',
        page: 139,
        kind: 'meme',
        box: [535, 515, 920, 965]
      }
    },
    {
      title: 'SKC: Solenoid "n = N/L" Trap & Pistole Method (F.L.H.)',
      trick: '"Yahaan galti ho jaati hai — n number of turns nahi, number of turns per unit LENGTH hai! Aur Moving charge par F = q(v⃗ × B⃗): Index B, Middle v, Thumb F (agar −ve charge ho toh reverse kar do)!"',
      mapping: 'Use Pistole Left Hand Rule for positive charges; flip thumb 180° for electrons or negative charges.',
      pageRef: 137,
      memeDiagram: {
        caption: 'Book p. 137 — #SKC Solenoid "n" warning heart & photo',
        page: 142,
        kind: 'meme',
        box: [200, 145, 355, 445]
      }
    },
    {
      title: 'SKC: Deviation Slab "Ruk Bhai Ja Kaha Raha Hai" & JEE Adv 5-Bar Alert',
      trick: '"Ruk bhai ja kaha raha hai, pehle iski achhe se practice kar aur JA ke Questions laga! Slab mein sinθ = d/R yaad rakhna!"',
      mapping: 'Magnetic field finite-slab deflection and reflecting-wall problems are repeated JEE Advanced favorites.',
      pageRef: 144,
      memeDiagram: {
        caption: 'Book p. 144 — "Ruk bhai ja kaha raha hai" finite slab meme',
        page: 149,
        kind: 'meme',
        box: [515, 765, 775, 960]
      }
    },
    {
      title: 'SKC: Wire Force = Moving Charge + l_eff Trick + Baburao Meme',
      trick: '"Current ko bhaagta hua +ve charge maan lo (v → i)! Uniform B mein random curved wire par F = i(l_eff × B) lagao — PAR non-uniform B mein utpatang l_eff wala method MAT LAGA DENA (Baburao meme)!"',
      mapping: 'l_eff vector shortcut strictly holds ONLY when magnetic field B⃗ is spatially uniform everywhere along the wire.',
      pageRef: 147,
      memeDiagram: {
        caption: 'Book p. 147 — "Ye Baburao ka style hai" & #SKC Non-uniform B warning',
        page: 152,
        kind: 'meme',
        box: [610, 25, 795, 485]
      }
    },
    {
      title: 'SKC: Parallel Wires Attract/Repel & Wire Tension / Classroom Demo',
      trick: '"Agar currents ki disha SAME hogi toh wires ATTRACT karengi, opposite toh REPEL! Aur circular wire in B mein tension T = iRB (just like T = λR²ω² & Kq₀λ/R)!"',
      mapping: 'Note that parallel currents attract (opposite of like charges repelling!).',
      pageRef: 147,
      memeDiagram: {
        caption: 'Book p. 147 — #SKC Parallel wires Attract/Repel heart',
        page: 152,
        kind: 'meme',
        box: [65, 505, 340, 935]
      }
    },
    {
      title: 'SKC: Moving Charge Circular Loop & Gyromagnetic M = (q/2m)L',
      trick: '"Agar charge particle circular motion mein daud raha hai toh usko i = q/T ka current loop maan lo! Aur kisi bhi uniform rotating charged body ke liye M⃗ = (q / 2m) L⃗ (q with sign)!"',
      mapping: 'Avoids all rotational integration for Ring, Disc, Rod, Hollow/Solid Spheres when q/m is uniform.',
      pageRef: 154,
      memeDiagram: {
        caption: 'Book p. 154 — Red box M = (q/2m)L with sign & photo',
        page: 159,
        kind: 'meme',
        box: [800, 45, 925, 495]
      }
    }
  ],
  importantPoints: [
    {
      title: 'Kaam Ka Baatein — Exam Se Pehle Ye Box Zaroor Dekh Kar Jaaye',
      category: 'Kaam Ka Dabba',
      detailHtml: `
        <ul>
          <li>Straight wire: \\(B = \\frac{Ki}{r}(\\sin\\theta_1 + \\sin\\theta_2)\\)</li>
          <li>Loop centre: \\(B = \\frac{\\mu_0 i}{2R}\\); Arc centre: \\(B = \\frac{Ki}{R}\\theta\\)</li>
          <li>Solenoid & Toroid inside: \\(B = \\mu_0 n i\\) (\\(n = N/2\\pi r\\) for toroid)</li>
          <li>Infinite current sheet: \\(B = \\frac{\\mu_0 K}{2}\\)</li>
          <li>Circular loop axis: \\(B = \\frac{\\mu_0 i R^2 N}{2(R^2+x^2)^{3/2}}\\)</li>
        </ul>
      `,
      diagram: {
        caption: 'Book p. 138 — Exam Se Pehle Ye Box Zaroor Dekh Kar Jaaye (#Kaam Ki Baatein)',
        page: 143,
        kind: 'dabba',
        box: [45, 515, 925, 965]
      }
    },
    {
      title: 'Kaam Ki Baatein — Moving Coil Galvanometer & Sensitivity Box',
      category: 'Kaam Ka Dabba',
      detailHtml: `
        <ul>
          <li>Deflecting torque balanced by restoring torque: \\(\\tau = N i B A = C\\theta\\)</li>
          <li>Current Sensitivity: \\(\\frac{\\theta}{i} = \\frac{BNA}{C}\\)</li>
          <li>Voltage Sensitivity: \\(\\frac{\\theta}{V} = \\frac{BNA}{CR}\\)</li>
        </ul>
      `,
      diagram: {
        caption: 'Book p. 155 — Moving Coil Galvanometer Kaam Ki Baatein box',
        page: 160,
        kind: 'dabba',
        box: [790, 25, 915, 455]
      }
    },
    {
      title: 'Electric Dipole vs Magnetic Dipole Master Analogy Box',
      category: 'Formula',
      detailHtml: `
        <p>Every electrostatic dipole formula transfers directly to magnetism by replacing \\(\\vec{P} \\to \\vec{M}\\) and \\(\\vec{E} \\to \\vec{B}\\): \\(\\vec{\\tau} = \\vec{M}\\times\\vec{B}\\), \\(U = -\\vec{M}\\cdot\\vec{B}\\), \\(T = 2\\pi\\sqrt{I/(MB)}\\), \\(F_{\\text{axial}} = \\frac{6Km_1 m_2}{r^4}\\).</p>
      `,
      diagram: {
        caption: 'Book p. 152 & 158 — Dipole Analogy & Short Dipole Force Table',
        page: 157,
        kind: 'dabba',
        box: [65, 85, 300, 530]
      }
    },
    {
      title: 'Magnetic Materials Table, Hysteresis Loop & Temperature Curves',
      category: 'Graph',
      detailHtml: `
        <p><strong>Soft Iron</strong> (high \\(\\chi_m, \\mu_r\\), narrow hysteresis loop, low retentivity/coercivity/loss) is used for <strong>electromagnets & transformer cores</strong>; <strong>Steel / Alnico / Cobalt</strong> (wide loop, high retentivity & coercivity) is used for <strong>permanent magnets</strong>.</p>
      `,
      diagram: {
        caption: 'Book p. 160–161 — Hysteresis Loop, Soft vs Hard curves & χ_m vs T plots',
        page: 165,
        kind: 'graph',
        box: [60, 515, 445, 915]
      }
    },
    {
      title: 'JEE Mains 2025 Removed Syllabus Notice (Magnetism)',
      category: 'Syllabus',
      syllabusTag: 'Partially Removed Mains 2025',
      detailHtml: `
        <p>Book p. 158 explicitly notes: <em>"Magnetic Material — Majority part removed from JEE Mains 2025 so least priority Topic, not in Advance."</em> Earth’s Magnetism (dip angle, declination) & Hysteresis details are reduced, while Dia/Para/Ferro basic definitions and Curie Law remain helpful.</p>
      `
    }
  ]
};
