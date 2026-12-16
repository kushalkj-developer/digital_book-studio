import { Chapter } from '../types/book';

export const ch5EMI: Chapter = {
  id: 'ch-5',
  number: 5,
  title: 'Electromagnetic Induction (EMI)',
  bookPageRange: 'pp. 163–194',
  pdfPageStart: 168,
  notes: [
    {
      heading: '1. Magnetic Flux & Faraday’s / Lenz’s Laws',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><em>"Dekh bhai, Faraday ne observe kiya jab magnetic flux badlega toh EMF induce hoga..."</em></p>
        <p><strong>Magnetic Flux (\\(\\phi\\)):</strong> Total number of magnetic field lines crossing a surface perpendicularly.</p>
        <div class="formula-callout">$$\\phi = \\int \\vec{B}\\cdot d\\vec{A} = BA\\cos\\theta \\qquad (\\text{scalar, unit: Weber or } \\text{T}\\cdot\\text{m}^2, \\; [ML^2T^{-2}A^{-1}])$$</div>
        <ul>
          <li>\\(\\theta\\) is always the angle between \\(\\vec{B}\\) and the <strong>area normal \\(\\hat{n}\\)</strong> (not the plane of the loop!).</li>
          <li><strong>Faraday’s Laws of EMI:</strong> Whenever magnetic flux linked with a closed loop changes, an EMF is induced whose magnitude equals the rate of change of flux:
            $$|\\text{emf}| = \\left|\\frac{d\\phi}{dt}\\right|, \\qquad i = \\frac{|\\text{emf}|}{R} = \\frac{1}{R}\\left|\\frac{d\\phi}{dt}\\right|, \\qquad |\\Delta q| = \\frac{|\\Delta\\phi|}{R}$$
          </li>
          <li><strong>Lenz’s Law (Energy Conservation):</strong> Induced current always opposes the <em>cause</em> (increase or decrease of flux) that produces it:
            $$\\text{emf} = -\\frac{d\\phi}{dt} = -N\\frac{d\\phi_{\\text{1 turn}}}{dt}$$
          </li>
          <li><strong>ACW vs CW Magnetic Pole Equivalent:</strong> Loop carrying ACW current behaves like a North pole (\\(+m\\)); CW current behaves like a South pole (\\(-m\\)).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Faraday observation & magnetic flux through surfaces (Book pp. 163–164)',
          page: 168,
          kind: 'theory',
          box: [145, 35, 305, 460]
        },
        {
          caption: 'Induced current polarity & Lenz Law drill overview (Book pp. 165–166)',
          page: 170,
          kind: 'theory',
          box: [55, 35, 480, 960]
        }
      ]
    },
    {
      heading: '2. Average EMF, Charge Flow & AC Generator',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Average Induced EMF & Total Charge Flow:</strong></p>
        <div class="formula-callout">$$\\langle \\text{emf} \\rangle = \\frac{|\\Delta \\phi|}{\\Delta t}, \\qquad |\\Delta q| = \\int i\\,dt = \\frac{|\\Delta\\phi|}{R} \\;\\;(\\text{independent of how fast flux changes!})$$</div>
        <p><strong>AC Generator (Coil rotating with constant \\(\\omega\\) about diameter perpendicular to \\(\\vec{B}\\)):</strong></p>
        <div class="formula-callout">$$\\phi(t) = NBA\\cos(\\omega t), \\qquad \\text{emf}(t) = -\\frac{d\\phi}{dt} = NBA\\omega\\sin(\\omega t), \\qquad \\text{emf}_{\\max} = NBA\\omega \\;(\\text{नवाब})$$</div>
        <p>Over one complete revolution, average EMF is zero while peak EMF is \\(NBA\\omega\\).</p>
      `,
      diagrams: [
        {
          caption: 'AC Generator flux and EMF sinusoidal waveforms (Book p. 172)',
          page: 177,
          kind: 'graph',
          box: [575, 565, 875, 985]
        }
      ]
    },
    {
      heading: '3. Motional EMF — Translating & Rotating Conductors',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>When a conductor moves through a magnetic field, free electrons experience magnetic Lorentz force \\(\\vec{F}_m = -e(\\vec{v} \\times \\vec{B})\\), creating an electrostatic potential difference across its ends until \\(eE = evB\\):</p>
        <div class="formula-callout">$$\\text{emf} = \\int (\\vec{v} \\times \\vec{B})\\cdot d\\vec{l} = B v l_{\\perp}$$</div>
        <ul>
          <li><strong>Zero EMF condition:</strong> If any two of \\(\\vec{v}, \\vec{B}, \\vec{l}\\) are parallel or antiparallel, scalar triple product \\([\\vec{v}\\;\\vec{B}\\;\\vec{l}] = 0 \\implies \\text{emf} = 0\\).</li>
          <li><strong>Effective Length (\\(\\vec{l}_{\\text{eff}}\\)):</strong> For an arbitrarily shaped curved wire moving translationally in uniform \\(\\vec{B}\\), replace the curve by the straight vector joining its endpoints.</li>
          <li><strong>Rotating Rod / Spoke about Pivot \\(O\\) (length \\(l\\), angular speed \\(\\omega\\)):</strong>
            $$|V_O - V_A| = \\frac{1}{2} B \\omega l^2, \\qquad |V_{\\text{outer}} - V_{\\text{inner}}| = \\frac{1}{2} B \\omega (r_2^2 - r_1^2)$$
          </li>
          <li><strong>Rotating Solid Conducting Disc (radius \\(r\\)):</strong> Radial segments behave as parallel identical cells, so centre-to-rim potential difference is \\(\\frac{1}{2}B\\omega r^2\\).</li>
        </ul>
      `,
      derivationHtml: `
        <p><strong>Derivation — Rotating Rod & Disc EMF (Book pp. 178, 180):</strong></p>
        <p>Take an element \\(dx\\) at distance \\(x\\) from pivot \\(O\\). Its speed is \\(v = \\omega x\\), so \\(d(\\text{emf}) = B(\\omega x)\\,dx\\). Integrating from \\(x = 0\\) to \\(x = r\\) yields \\(\\text{emf} = \\int_0^r B\\omega x\\,dx = \\frac{1}{2}B\\omega r^2\\). Using \\(\\vec{v} \\times \\vec{B}\\), identify which end accumulates positive charge.</p>
      `,
      diagrams: [
        {
          caption: 'Motional EMF sign, effective length & parallel rail splitting (Book pp. 176–177)',
          page: 181,
          kind: 'theory',
          box: [270, 35, 920, 520]
        },
        {
          caption: 'Rotating disc element derivation (Book p. 180)',
          page: 185,
          kind: 'theory',
          box: [365, 540, 690, 960]
        }
      ]
    },
    {
      heading: '4. Induced Electric Field (Non-Conservative \\(\\vec{E}_{\\text{ind}}\\))',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>A time-varying magnetic field \\(B(t)\\) generates a non-conservative <strong>induced electric field</strong> forming closed loops up to \\(\\infty\\):</p>
        <div class="formula-callout">$$\\oint \\vec{E}_{\\text{ind}}\\cdot d\\vec{l} = -\\frac{d\\phi}{dt} = -A_{\\text{flux}}\\frac{dB}{dt}$$</div>
        <p>For a cylindrical uniform field region of radius \\(R\\) with \\(B = B(t)\\):</p>
        <ul>
          <li><strong>Inside (\\(r < R\\)):</strong> \\(E(2\\pi r) = \\pi r^2 \\frac{dB}{dt} \\implies E = \\frac{r}{2}\\frac{dB}{dt}\\) (\\(E \\propto r\\)).</li>
          <li><strong>Outside (\\(r > R\\)):</strong> Flux exists only inside \\(R\\), so \\(E(2\\pi r) = \\pi R^2 \\frac{dB}{dt} \\implies E = \\frac{R^2}{2r}\\frac{dB}{dt}\\) (\\(E \\propto 1/r\\)).</li>
          <li><strong>Radial Path Property:</strong> Along any straight line passing through the symmetry centre \\(O\\), \\(\\vec{E}_{\\text{ind}} \\perp d\\vec{r} \\implies \\text{emf}_{OA} = 0\\). For any triangle \\(OAB\\), \\(\\text{emf}_{A\\to B} = \\text{Area}(\\Delta OAB)\\cdot \\frac{dB}{dt}\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Circular induced electric field pattern (Book p. 181)',
          page: 186,
          kind: 'theory',
          box: [560, 545, 765, 895]
        },
        {
          caption: 'Induced E vs r graph inside and outside cylindrical B-field (Book p. 182)',
          page: 187,
          kind: 'graph',
          box: [260, 585, 425, 920]
        }
      ]
    },
    {
      heading: '5. Mutual Inductance & Self Inductance',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Mutual Inductance (\\(M\\)):</strong> Changing current \\(i_p\\) in primary induces flux \\(\\phi_s = M i_p\\) and EMF \\(\\text{emf}_s = -M\\frac{di_p}{dt}\\) in secondary. Reciprocity holds: \\(M_{12} = M_{21} = M\\). Depends only on geometry, separation, orientation, and medium (SI unit: Henry, \\(\\text{H}\\)).</p>
        <ul>
          <li><strong>Concentric Coplanar Loops (\\(R_1 \\gg R_2\\)):</strong> \\(M = \\frac{\\mu_0 \\pi R_2^2}{2R_1}\\).</li>
          <li><strong>Coaxial Loops at axial separation \\(x\\) (\\(R_1 \\gg R_2\\)):</strong> \\(M = \\frac{\\mu_0 \\pi R_1^2 R_2^2}{2(R_1^2 + x^2)^{3/2}}\\).</li>
          <li><strong>Two Coaxial Solenoids (inner radius \\(r_1\\), length \\(l\\), \\(N_1, N_2\\)):</strong> \\(M = \\frac{\\mu_0 N_1 N_2 (\\pi r_1^2)}{l} = \\mu_0 n_1 n_2 l A_{\\text{inner}}\\).</li>
          <li><strong>Coupling Factor \\(k\\):</strong> \\(M = k\\sqrt{L_1 L_2}\\) where \\(0 \\le k \\le 1\\) (ideal coupling \\(k=1\\); perpendicular/non-overlapping \\(k=0\\)).</li>
        </ul>
        <p><strong>Self Inductance (\\(L\\)) & Magnetic Energy:</strong></p>
        <div class="formula-callout">$$\\phi_{\\text{self}} = Li, \\qquad V_A - V_B = L\\frac{di}{dt}, \\qquad L_{\\text{solenoid}} = \\frac{\\mu_0 N^2}{l}(\\pi r^2) = \\mu_0 n^2 (\\text{Volume})$$</div>
        <div class="formula-callout">$$U = \\frac{1}{2}Li^2, \\qquad u = \\frac{U}{\\text{Volume}} = \\frac{B^2}{2\\mu_0}$$</div>
        <p><strong>Combination of Inductors:</strong> Series: \\(L_{\\text{eq}} = L_1 + L_2 \\pm 2M\\) (\\(+2M\\) same current sense, \\(-2M\\) opposite sense). Parallel (\\(M=0\\)): \\(\\frac{1}{L_{\\text{eq}}} = \\frac{1}{L_1} + \\frac{1}{L_2}\\).</p>
      `,
      diagrams: [
        {
          caption: 'Two coaxial solenoids mutual inductance geometry (Book p. 185)',
          page: 190,
          kind: 'theory',
          box: [580, 480, 915, 965]
        },
        {
          caption: 'Magnetic coupling factor k cases (Book p. 192)',
          page: 197,
          kind: 'theory',
          box: [95, 545, 455, 985]
        }
      ]
    },
    {
      heading: '6. Growth & Decay of Current in R–L Circuits',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Growth of Current (switch closed at \\(t=0\\) with battery \\(E\\)):</strong></p>
        <div class="formula-callout">$$i(t) = \\frac{E}{R}\\left(1 - e^{-t/\\tau}\\right), \\qquad \\tau = \\frac{L}{R}, \\qquad V_R = E(1 - e^{-t/\\tau}), \\qquad V_L = E e^{-t/\\tau}$$</div>
        <ul>
          <li>At \\(t = 0^+\\): \\(i = 0\\) (inductor acts as an <strong>open circuit / broken wire</strong>).</li>
          <li>At \\(t = \\infty\\) (steady state): \\(di/dt = 0\\), \\(i = E/R\\) (ideal inductor acts as a <strong>closed zero-resistance wire</strong>).</li>
          <li>Notice \\(V_L + V_R = E\\) at every instant. At \\(t = \\tau\\), \\(i = 0.632\\, i_0\\).</li>
        </ul>
        <p><strong>Decay of Current (initial current \\(i_0\\) through \\(L\\) and \\(R\\)):</strong></p>
        <div class="formula-callout">$$i(t) = i_0 e^{-t/\\tau}, \\qquad \\tau = \\frac{L}{R_{\\text{eq}}}, \\qquad H_{\\text{total}} = \\int_0^{\\infty} i^2 R\\,dt = \\frac{1}{2}L i_0^2$$</div>
      `,
      diagrams: [
        {
          caption: 'R-L circuit growth derivation & t=0 vs t=∞ equivalent (Book p. 188)',
          page: 193,
          kind: 'theory',
          box: [295, 45, 910, 965]
        },
        {
          caption: 'V_L, V_R and current i growth curves in RL circuit (Book p. 189)',
          page: 194,
          kind: 'graph',
          box: [45, 515, 340, 745]
        }
      ]
    }
  ],
  questions: [
    {
      qNo: 1,
      tag: 'Q.',
      questionHtml: `<p>Find the magnetic flux \\(\\phi\\) through each surface in a uniform magnetic field \\(\\vec{B} = B_0\\hat{k}\\):<br>(a) Rectangular loop \\(l \\times b\\) in the \\(xy\\)-plane.<br>(b) Circular disc of radius \\(R\\) perpendicular to \\(\\vec{B}\\).<br>(c) Loop whose plane is tilted at \\(30^\\circ\\) with \\(\\vec{B}\\) along its plane.<br>(d) Circular ring of area \\(A\\) whose plane makes \\(30^\\circ\\) with \\(\\vec{B}\\) (normal at \\(60^\\circ\\)).<br>(e) Full disc of radius \\(R\\) where uniform field \\(B_0\\) exists only over its upper semicircular half.</p>`,
      diagram: {
        caption: 'Five magnetic flux geometries (Book p. 163)',
        page: 168,
        kind: 'question',
        box: [310, 35, 920, 960]
      },
      answer: `(a) B_0 lb, (b) B_0 πR², (c) 0, (d) B_0 A cos 60° = B_0 A/2, (e) B_0 πR² / 2`,
      solutionHtml: `<p>(a) \\(\\phi = B_0 l b\\cos 0^\\circ = B_0 lb\\).<br>(b) \\(\\phi = B_0 \\pi R^2\\).<br>(c) Field is parallel to the surface (\\(\\theta = 90^\\circ\\) with normal) \\(\\implies \\phi = 0\\).<br>(d) Angle with normal is \\(90^\\circ - 30^\\circ = 60^\\circ \\implies \\phi = B_0 A\\cos 60^\\circ = \\frac{1}{2}B_0 A\\).<br>(e) Effective area containing field lines is only the semicircle \\(\\pi R^2/2 \\implies \\phi = \\frac{B_0 \\pi R^2}{2}\\).</p>`
    },
    {
      qNo: 2,
      tag: 'Q.',
      questionHtml: `<p>A circular ring of radius \\(R\\) with uniform field \\(B_0\\) confined strictly inside it is surrounded by a square loop of side \\(L\\). Find flux through the square. Also find flux through a rectangular loop \\((l \\times b)\\) placed coplanarly at distance \\(a\\) from an infinite wire carrying (i) steady current \\(i\\), (ii) time-varying current \\(i = 2t + 3\\).</p>`,
      diagram: {
        caption: 'Flux through square & infinite-wire rectangle (Book p. 164)',
        page: 169,
        kind: 'question',
        box: [45, 35, 550, 515]
      },
      answer: `ϕ_sq = B_0 πR²; ϕ_rect = (μ₀ i b / 2π) ln((a+l)/a)`,
      solutionHtml: `<p>For the square enclosing the circular field region, field lines cross only \\(\\pi R^2\\), so \\(\\phi_{\\text{sq}} = B_0\\pi R^2\\).<br>For the rectangle near the infinite wire, take a strip \\(dx\\) at distance \\(x\\): \\(d\\phi = \\frac{2Ki}{x}(b\\,dx)\\). Integrating \\(a \\to a+l\\):<br>$$\\phi = 2K i b \\ln\\left(\\frac{a+l}{a}\\right) = \\frac{\\mu_0 i b}{2\\pi}\\ln\\left(\\frac{a+l}{a}\\right)$$If \\(i = 2t + 3\\), substitute \\(i(t) = 2t+3\\) directly.</p>`
    },
    {
      qNo: 3,
      tag: 'Q.',
      questionHtml: `<p>Determine the direction of induced current (CW / ACW / zero) in each of the 15+ Lenz’s Law configurations (Book pp. 165–168): increasing/decreasing uniform \\(\\otimes\\) or \\(\\odot\\) \\(B\\), loop near \\(\\infty\\) wire with \\(i\\uparrow / i\\downarrow\\), square moving toward/away from \\(\\infty\\) wire, N/S bar magnet moving toward/away, concentric keyhole double-ring, figure-8 twin loops, C-shaped cutout, moving rod on rails, loop entering/inside/exiting uniform \\(B\\), bar magnet falling through ring, and wire moving parallel to \\(\\infty\\) wire.</p>`,
      diagram: {
        caption: 'Lenz Law master practice set (Book pp. 165–167)',
        page: 171,
        kind: 'question',
        box: [50, 35, 920, 960]
      },
      answer: `Always oppose the change in flux (see breakdown for all cases)`,
      solutionHtml: `<p>Key outcomes: (1) \\(\\otimes B\\uparrow \\implies\\) ACW (\\(\\odot\\)); \\(\\otimes B\\downarrow \\implies\\) CW; \\(\\odot B\\uparrow \\implies\\) CW. (2) Loop near \\(\\infty\\) wire with \\(i\\uparrow \\implies\\) opposes flux change; square moving toward \\(\\infty\\) wire \\(\\implies\\) repelled, moving away \\(\\implies\\) attracted. (3) Bar magnet N/S approaching \\(\\implies\\) loop face develops same pole (repels), receding \\(\\implies\\) opposite pole (attracts). (4) Keyhole & figure-8 unequal loops: larger area loop dominates (<em>"bade bhai ka kehna manna hai"</em>). (5) C-frame, expanding loop (\\(\\otimes B \\implies\\) ACW), and moving rod on rails oppose flux change. (6) Zero current (\\(i=0\\)): uniform \\(B\\), coaxial wire/ring (\\(\\phi=0\\)), in-plane \\(B\\) or \\(\\vec{B}=3t^2\\hat{j}\\) in \\(xy\\)-plane, split half-\\(\\odot\\)/half-\\(\\otimes\\) ring with diameter wire, and loop moving parallel to \\(\\infty\\) wire. (7) Magnet falling vertically through fixed ring experiences upward opposition both while entering and leaving (\\(a < g\\)).</p>`
    },
    {
      qNo: 4,
      tag: 'Q.',
      questionHtml: `<p>A circular loop of radius \\(R\\) and resistance \\(R_{\\text{loop}}\\) sits perpendicular to \\(B = 2t + 3\\). Find the induced EMF and current. Also find induced EMF in a circular loop when its radius expands at \\(dr/dt = 2\\,\\text{m/s}\\) at instant \\(r = 4\\,\\text{m}\\) in uniform \\(B = 10\\,\\text{T}\\), and for a rectangle \\((l \\times b)\\) at distance \\(a\\) from an infinite wire carrying \\(i = 2t+3\\).</p>`,
      diagram: {
        caption: 'Time-varying B, expanding loop & time-varying wire-rect flux (Book p. 169)',
        page: 174,
        kind: 'question',
        box: [60, 45, 535, 945]
      },
      answer: `emf = 2πR²; expanding loop: emf = 160π V; wire-rect: emf = 4Kb ln((a+l)/a)`,
      solutionHtml: `<p>(1) \\(\\phi = (2t+3)\\pi R^2 \\implies |\\text{emf}| = 2\\pi R^2\\), \\(i = 2\\pi R^2 / R_{\\text{loop}}\\).<br>(2) \\(\\phi = B\\pi r^2 \\implies \\text{emf} = B\\pi (2r)\\frac{dr}{dt} = 10\\pi(2\\times 4)(2) = 160\\pi\\,\\text{V}\\).<br>(3) \\(\\phi = 2K b (2t+3)\\ln\\left(\\frac{a+l}{a}\\right) \\implies \\text{emf} = \\frac{d\\phi}{dt} = 4Kb\\ln\\left(\\frac{a+l}{a}\\right) = \\frac{\\mu_0 b}{\\pi}\\ln\\left(\\frac{a+l}{a}\\right)\\).</p>`
    },
    {
      qNo: 5,
      tag: 'Q.',
      questionHtml: `<p>A concentric inner circular loop of radius \\(R_1 \\ll R_2\\) lies inside a large loop of radius \\(R_2\\) carrying \\(i = 3t^2\\). Find the induced EMF in the inner loop. Also repeat when the small loop of radius \\(R_2\\) sits on the axis at distance \\(x\\) from loop \\(R_1\\).</p>`,
      diagram: {
        caption: 'Coplanar & coaxial time-varying loop flux problems (Book p. 170)',
        page: 175,
        kind: 'question',
        box: [55, 35, 435, 495]
      },
      answer: `Concentric: 3μ₀πR₁²t / R₂; Axial: 3μ₀πR₁²R₂²t / (R₁²+x²)^(3/2)`,
      solutionHtml: `<p>Concentric: \\(\\phi = \\frac{\\mu_0(3t^2)}{2R_2}\\pi R_1^2 \\implies \\text{emf} = \\frac{d\\phi}{dt} = \\frac{3\\mu_0\\pi R_1^2 t}{R_2}\\).<br>Axial: \\(\\phi = \\frac{\\mu_0(3t^2)R_1^2}{2(R_1^2+x^2)^{3/2}}\\pi R_2^2 \\implies \\text{emf} = \\frac{3\\mu_0\\pi R_1^2 R_2^2 t}{(R_1^2+x^2)^{3/2}}\\).</p>`
    },
    {
      qNo: 6,
      tag: 'Homework',
      questionHtml: `<p>A circular loop of radius \\(R\\) lies in the \\(xy\\)-plane centred at the origin carrying current \\(I\\). A tiny 2-turn square loop of side \\(a \\ll R\\) is placed on the \\(z\\)-axis at \\(z = \\sqrt{3}R\\) with its plane tilted at \\(45^\\circ\\) to the \\(z\\)-axis. Find the magnetic flux linked with the square loop.</p>`,
      diagram: {
        caption: 'Homework: tilted tiny 2-turn square loop on axis (Book p. 170)',
        page: 175,
        kind: 'question',
        box: [425, 35, 675, 495]
      },
      answer: `ϕ = μ₀ I a² / (8√2 R) (2 turns); single turn: μ₀ I a² / (2^(9/2) R)`,
      solutionHtml: `<p>At \\(z = \\sqrt{3}R\\), \\(B_z = \\frac{\\mu_0 I R^2}{2(R^2 + 3R^2)^{3/2}} = \\frac{\\mu_0 I}{16 R}\\). Since normal makes \\(45^\\circ\\) with \\(z\\)-axis, \\(\\phi = N B_z a^2 \\cos 45^\\circ = 2\\left(\\frac{\\mu_0 I}{16R}\\right)a^2\\frac{1}{\\sqrt{2}} = \\frac{\\mu_0 I a^2}{8\\sqrt{2}R}\\) (for 1 turn, \\(\\frac{\\mu_0 I a^2}{2^{9/2}R}\\)).</p>`
    },
    {
      qNo: 7,
      tag: 'SSSQ',
      questionHtml: `<p>A square loop of side \\(L\\) and resistance \\(R\\) initially at \\(x = 0, t = 0\\) moves at constant velocity \\(v\\) across a uniform outward magnetic field region \\(B\\odot\\) of width \\(4L\\). Find and sketch \\(\\phi(t)\\), \\(|\\text{emf}|(t)\\), and \\(i(t)\\) (with CW/ACW polarity) across all time intervals.</p>`,
      diagram: {
        caption: 'Square loop crossing outward B-field of width 4L: φ(t), emf(t), i(t) graphs (Book p. 171)',
        page: 176,
        kind: 'question',
        box: [55, 35, 920, 955]
      },
      answer: `Non-zero emf = BLv during entry (L/v to 2L/v, CW) and exit (5L/v to 6L/v, ACW)`,
      solutionHtml: `<p>1. \\(0 < t < L/v\\): outside field \\(\\implies \\phi=0, i=0\\).<br>2. \\(L/v < t < 2L/v\\): entering outward \\(B\\odot\\) \\(\\implies\\) outward flux increases, so induced field points inward (\\(\\otimes\\)) \\(\\implies\\) current is <strong>CW</strong>, \\(\\phi = BLv(t - L/v)\\), \\(\\text{emf} = BLv\\).<br>3. \\(2L/v < t < 5L/v\\): completely inside \\(\\implies \\phi = BL^2\\) (constant), \\(\\text{emf} = 0, i = 0\\).<br>4. \\(5L/v < t < 6L/v\\): exiting outward \\(B\\odot\\) \\(\\implies\\) outward flux decreases, so induced field points outward (\\(\\odot\\)) \\(\\implies\\) current is <strong>ACW</strong>, \\(\\text{emf} = BLv\\).<br>5. \\(t > 6L/v\\): \\(\\phi=0, i=0\\).</p>`
    },
    {
      qNo: 8,
      tag: 'Q.',
      questionHtml: `<p>An equilateral triangle loop of side \\(l\\) enters a uniform \\(B\\)-field at constant speed \\(v\\) (vertex first). Also, a semicircular wire loop of radius \\(r\\) rotates with constant angular speed \\(\\omega\\) about its straight diameter inside/out of a half-plane uniform \\(B\\). Find \\(\\phi(t)\\) and \\(\\text{emf}(t)\\) for both.</p>`,
      diagram: {
        caption: 'Equilateral triangle & rotating semicircular loop waveforms (Book pp. 172–173)',
        page: 177,
        kind: 'question',
        box: [50, 35, 585, 535]
      },
      answer: `Triangle: emf = (2/√3) B v² t; Semicircle: |emf| = ½ B ω r² (square wave)`,
      solutionHtml: `<p><strong>Triangle:</strong> At penetration \\(x = vt\\), base inside field is \\(2x\\tan 30^\\circ = \\frac{2vt}{\\sqrt{3}}\\), area \\(= \\frac{v^2 t^2}{\\sqrt{3}}\\), so \\(\\phi = \\frac{Bv^2 t^2}{\\sqrt{3}}\\) and \\(\\text{emf} = \\frac{2}{\\sqrt{3}}Bv^2 t\\) (linear up to \\(t = \\frac{l\\sqrt{3}}{2v}\\)).<br><strong>Semicircle:</strong> Sector area swept is \\(\\frac{1}{2}r^2\\theta = \\frac{1}{2}r^2\\omega t\\), so \\(\\phi = \\frac{1}{2}B\\omega r^2 t\\) (triangular wave) and \\(|\\text{emf}| = \\frac{1}{2}B\\omega r^2\\) (square wave reversing every \\(\\pi/\\omega\\)).</p>`
    },
    {
      qNo: 9,
      tag: 'Q.',
      questionHtml: `<p>A square loop of side \\(L\\) moves perpendicular to a long straight wire carrying current \\(i\\) with constant speed \\(v\\) when its near edge is at distance \\(a\\). Find the instantaneous induced EMF in the square loop.</p>`,
      diagram: {
        caption: 'Square loop moving radially away from infinite wire (Book pp. 173–174)',
        page: 178,
        kind: 'question',
        box: [730, 505, 920, 955]
      },
      answer: `emf = (μ₀ i L² v) / [2π a (a + L)]`,
      solutionHtml: `<p>Flux \\(\\phi = \\frac{\\mu_0 i L}{2\\pi}[\\ln(a+L) - \\ln a]\\). Differentiating wrt \\(t\\) with \\(da/dt = v\\):<br>$$|\\text{emf}| = \\frac{\\mu_0 i L}{2\\pi}\\left(\\frac{1}{a} - \\frac{1}{a+L}\\right)v = \\frac{\\mu_0 i L^2 v}{2\\pi a(a+L)}$$</p>`
    },
    {
      qNo: 10,
      tag: 'SSSQ',
      questionHtml: `<p><strong>Rail Wala Sawal (Very Important):</strong><br>(a) A rod of length \\(l\\), mass \\(m\\), resistance \\(R\\) slides frictionlessly on conducting rails in uniform \\(B\\) with initial speed \\(v_0\\). Find \\(v(t)\\).<br>(b) What external force and power keep \\(v = v_0\\) constant?<br>(c) A mass \\(m\\) hangs via pulley from the massless rod of resistance \\(R\\). Find terminal velocity \\(v_{\\text{term}}\\).<br>(d) Find induced EMF in a flat spiral coil of \\(N\\) tightly wound turns from inner radius \\(a\\) to outer radius \\(b\\) in a changing \\(B(t)\\).</p>`,
      diagram: {
        caption: 'Sliding rod rails, hanging pulley & spiral coil (Book pp. 174–175)',
        page: 180,
        kind: 'question',
        box: [50, 35, 915, 960]
      },
      answer: `(a) v(t) = v₀ e^(-(B²l²/Rm)t); (b) F = B²l²v₀/R; (c) mgR/(B²l²); (d) [Nπ(b³−a³)/(3(b−a))] dB/dt`,
      solutionHtml: `<p>(a) Magnetic braking force \\(F_m = B i l = \\frac{B^2l^2 v}{R}\\), so \\(-m\\frac{dv}{dt} = \\frac{B^2l^2}{R}v \\implies v(t) = v_0 e^{-\\frac{B^2l^2}{Rm}t}\\).<br>(b) \\(F_{\\text{ext}} = \\frac{B^2l^2v_0}{R}\\), \\(P = F_{\\text{ext}}v_0 = \\frac{B^2l^2v_0^2}{R}\\).<br>(c) At terminal speed, \\(mg = \\frac{B^2l^2v_0}{R} \\implies v_0 = \\frac{mgR}{B^2l^2}\\).<br>(d) Turn density \\(n = \\frac{N}{b-a}\\); \\(\\text{emf} = \\int_a^b \\pi r^2 n\\,dr\\,\\frac{dB}{dt} = \\frac{N\\pi(b^3-a^3)}{3(b-a)}\\frac{dB}{dt}\\).</p>`
    },
    {
      qNo: 11,
      tag: 'Q.',
      questionHtml: `<p>A conducting rod of length \\(l\\) rotates with angular speed \\(\\omega\\) about pivot \\(O\\) dividing it into \\(l/3\\) (to \\(A\\)) and \\(2l/3\\) (to \\(B\\)) in uniform \\(B\\). Find \\(|V_A - V_B|\\). Next, in a circular conducting rim (zero resistance) with bridge resistors \\(2\\Omega, 4\\Omega, 10\\Omega, 20\\Omega, 5\\Omega\\) and ammeters \\(A_1, A_2\\), find readings of \\(A_1\\) and \\(A_2\\). Also find current in \\(R\\) when 2 or 6 identical zero-resistance spokes rotate together.</p>`,
      diagram: {
        caption: 'Pivoted rod, Wheatstone bridge ammeters & multi-spoke wheel (Book pp. 179–180)',
        page: 184,
        kind: 'question',
        box: [65, 495, 915, 960]
      },
      answer: `|V_A − V_B| = (1/6)Bωl²; A₁ = 0; multi-spoke i = Bωl²/(2R)`,
      solutionHtml: `<p>1. \\(V_O - V_A = \\frac{1}{2}B\\omega(l/3)^2\\) and \\(V_O - V_B = \\frac{1}{2}B\\omega(2l/3)^2 \\implies V_A - V_B = \\frac{1}{2}B\\omega\\left(\\frac{4l^2}{9} - \\frac{l^2}{9}\\right) = \\frac{1}{6}B\\omega l^2\\).<br>2. Rotating rod generates \\(E = \\frac{1}{2}B\\omega l^2\\) across the Wheatstone bridge where \\(2/10 = 4/20\\) (balanced!) \\(\\implies A_1 = 0\\), \\(R_{\\text{eq}} = (6\\parallel 30) = 5\\Omega \\implies A_2 = \\frac{B\\omega l^2}{10}\\).<br>3. Multiple zero-resistance spokes act as ideal identical cells in <strong>parallel</strong>, so current in \\(R\\) remains \\(\\frac{B\\omega l^2}{2R}\\) (independent of number of spokes).</p>`
    },
    {
      qNo: 12,
      tag: 'Q.',
      questionHtml: `<p>A rod of length \\(l\\) rotates with angular speed \\(\\omega\\) perpendicular to a long wire carrying current \\(i\\) at closest distance \\(a\\). Find the EMF developed across the rod. Also, a connector slides up a parabolic wire \\(y = kx^2\\) from apex \\(t=0\\) with constant acceleration \\(a\\) along \\(y\\)-axis in uniform \\(B\\). Find EMF as a function of \\(y\\).</p>`,
      diagram: {
        caption: 'Rotating rod near infinite wire & parabolic wire connector (Book pp. 180–181)',
        page: 185,
        kind: 'question',
        box: [55, 515, 360, 965]
      },
      answer: `Wire-rod: emf = (μ₀ i ω / 2π)[l − a ln((a+l)/a)]; Parabola: emf = B y √(8a/k)`,
      solutionHtml: `<p><strong>Rotating rod:</strong> Element \\(dx\\) at distance \\(x\\) from wire has speed \\(v = (x-a)\\omega\\) and field \\(B = \\frac{2Ki}{x}\\). Thus \\(\\text{emf} = \\int_a^{a+l} \\frac{2Ki}{x}(x-a)\\omega\\,dx = 2Ki\\omega\\left[l - a\\ln\\left(\\frac{a+l}{a}\\right)\\right]\\).<br><strong>Parabola:</strong> Speed at height \\(y\\) is \\(v = \\sqrt{2ay}\\); total width is \\(2x = 2\\sqrt{y/k}\\). Hence \\(\\text{emf} = B(2x)v = B\\cdot 2\\sqrt{y/k}\\cdot\\sqrt{2ay} = B y\\sqrt{8a/k}\\).</p>`
    },
    {
      qNo: 13,
      tag: 'Homework',
      questionHtml: `<p>1. A massless rod of resistance \\(R\\) on frictionless rails of separation \\(L\\) is pulled by hanging mass \\(m\\) over a pulley in uniform perpendicular \\(B\\). Calculate terminal speed.<br>2. A bicycle rear wheel with \\(30.0\\,\\text{cm}\\) spokes rotates at \\(50\\,\\text{rpm}\\) in horizontal Earth field \\(4 \\times 10^{-5}\\,\\text{T}\\). Find EMF between axle and rim (Ans: \\(9.4\\,\\mu\\text{V}\\)).<br>3. A 100-turn coil (area \\(0.1\\,\\text{m}^2\\)) rotates at \\(50\\,\\text{rpm}\\) in \\(B = 0.01\\,\\text{T}\\). Find (i) max EMF, (ii) full-cycle average EMF.</p>`,
      diagram: {
        caption: 'Homework rails pulley, bicycle spoke & stationary pedal coil (Book p. 181)',
        page: 186,
        kind: 'question',
        box: [365, 25, 920, 495]
      },
      answer: `1. mgR/(B²L²); 2. 9.4 μV; 3. (i) 0.52 V, (ii) 0`,
      solutionHtml: `<p>1. \\(v_{\\text{term}} = \\frac{mgR}{B^2L^2}\\).<br>2. \\(\\text{emf} = \\frac{1}{2}B(2\\pi f)r^2 = \\frac{1}{2}(4\\times 10^{-5})(2\\pi\\frac{50}{60})(0.3)^2 \\approx 9.4\\,\\mu\\text{V}\\).<br>3. \\(\\varepsilon_0 = NBA(2\\pi f) = 100(0.01)(0.1)(2\\pi\\frac{5}{6}) = \\frac{\\pi}{6} \\approx 0.52\\,\\text{V}\\); full cycle average = \\(0\\).</p>`
    },
    {
      qNo: 14,
      tag: 'SSSQ',
      questionHtml: `<p>A uniform cylindrical magnetic field \\(B = 3t^2 + 4\\) fills radius \\(2R\\). A non-conducting ring of charge \\(Q\\), mass \\(M\\), and radius \\(R\\) rests concentrically on a rough horizontal table (friction coefficient \\(\\mu_s\\)). Find: (a) induced \\(E\\) at \\(r = R\\), (b) torque on the ring and angular acceleration \\(\\alpha\\), (c) \\(\\omega\\) after \\(10\\,\\text{s}\\) (if constant \\(\\alpha\\), else integrate), (d) time \\(t\\) when the ring starts rotating.</p>`,
      diagram: {
        caption: 'Non-conducting charged ring in time-varying cylindrical B-field (Book p. 183)',
        page: 188,
        kind: 'question',
        box: [50, 35, 920, 495]
      },
      answer: `(a) E = 3Rt; (b) τ = 3QR²t, α = 3Qt/M; (d) t ≥ μ_s mg / (3QR)`,
      solutionHtml: `<p>(a) Inside \\(2R\\): \\(E(2\\pi R) = \\pi R^2\\frac{dB}{dt} \\implies E = \\frac{R}{2}(6t) = 3Rt\\).<br>(b) Tangential force \\(dF = dq\\cdot E\\) gives torque \\(\\tau = QER = 3QR^2t\\), so \\(\\alpha = \\frac{QER}{MR^2} = \\frac{QE}{MR} = \\frac{3Qt}{M}\\).<br>(c) Integrate \\(\\omega = \\int_0^{10} \\alpha(t)\\,dt\\) (if \\(\\alpha\\) were constant, \\(\\omega = \\alpha t\\)).<br>(d) Starts rotating when \\(QER \\ge \\mu_s mgR \\implies Q(3Rt)R \\ge \\mu_s mgR \\implies t \\ge \\frac{\\mu_s mg}{3QR}\\).</p>`
    },
    {
      qNo: 15,
      tag: 'Q.',
      questionHtml: `<p>Find the coefficient of Mutual Inductance \\(M\\) for:<br>(a) Infinite wire & coplanar square of side \\(l\\) at distance \\(a\\).<br>(b) Two concentric coplanar rings \\(R_1 \\gg R_2\\).<br>(c) Two coaxial rings \\(R_1 \\gg R_2\\) separated by axial distance \\(x\\).<br>(d) Large square loop of side \\(L\\) and tiny concentric coplanar square loop of side \\(l \\ll L\\).</p>`,
      diagram: {
        caption: 'Four classic Mutual Inductance geometries (Book pp. 184–185)',
        page: 189,
        kind: 'question',
        box: [45, 515, 920, 985]
      },
      answer: `(a) (μ₀l/2π)ln((a+l)/a); (b) μ₀πR₂²/(2R₁); (c) μ₀πR₁²R₂²/[2(R₁²+x²)^(3/2)]; (d) (2√2 μ₀ l²)/(πL)`,
      solutionHtml: `<p>(a) \\(M = 2Kl\\ln\\left(\\frac{a+l}{a}\\right)\\).<br>(b) \\(\\phi = \\frac{\\mu_0 i}{2R_1}(\\pi R_2^2) \\implies M = \\frac{\\mu_0 \\pi R_2^2}{2R_1}\\).<br>(c) \\(M = \\frac{\\mu_0 \\pi R_1^2 R_2^2}{2(R_1^2+x^2)^{3/2}}\\).<br>(d) At center of large square \\(L\\), 4 wires give \\(B = 4\\cdot\\frac{Ki}{L/2}(\\sin 45^\\circ + \\sin 45^\\circ) = \\frac{8\\sqrt{2}Ki}{L}\\). Multiplying by \\(l^2\\) gives \\(M = \\frac{8\\sqrt{2}K l^2}{L} = \\frac{2\\sqrt{2}\\mu_0 l^2}{\\pi L}\\).</p>`
    },
    {
      qNo: 16,
      tag: 'Q.',
      questionHtml: `<p>1. Find \\(V_A - V_B\\) across an inductor \\(L = 10\\,\\text{H}\\) when \\(i = 10\\,\\text{A}\\) and (a) \\(di/dt = +5\\,\\text{A/s}\\), (b) \\(di/dt = -4\\,\\text{A/s}\\).<br>2. Find \\(V_A - V_B\\) in the series branch: \\(A \\to 10\\Omega \\to (20\\text{V}, +|-) \\to 5\\Omega \\to L=10\\text{H} \\to (20\\text{V}, -|+) \\to B\\) with \\(i = 6\\,\\text{A}\\), \\(di/dt = +3\\,\\text{A/s}\\).<br>3. Find \\(V_A - V_B\\) in the branch: \\(A \\to 2\\Omega \\to (40\\text{V}, -|+) \\to L=10\\text{H} \\to C=10\\text{F}(q=+40\\text{C}) \\to 5\\Omega \\to (20\\text{V}, +|-) \\to B\\) with \\(i=10\\,\\text{A}\\), \\(di/dt=+2\\,\\text{A/s}\\).</p>`,
      diagram: {
        caption: 'Inductor KVL potential difference problems (Book pp. 186–187)',
        page: 192,
        kind: 'question',
        box: [50, 45, 515, 945]
      },
      answer: `1(a) +50 V, 1(b) −40 V; 2. 80 V; 3. +74 V`,
      solutionHtml: `<p>1(a) Increasing current \\(\\implies\\) inductor opposes rise (+ on A): \\(V_A - V_B = +50\\,\\text{V}\\). (b) Decreasing current \\(\\implies\\) opposes drop (+ on B): \\(V_B - V_A = 40\\,\\text{V}\\) (so \\(V_A - V_B = -40\\,\\text{V}\\)).<br>2. KVL from \\(A\\) to \\(B\\): \\(V_A - 60 + 20 - 30 - 30 + 20 = V_B \\implies V_A - V_B = 80\\,\\text{V}\\).<br>3. KVL from \\(A\\) to \\(B\\): \\(V_A - 10(2) + 40 - 10(2) - \\frac{40}{10} - 10(5) - 20 = V_B \\implies V_A - V_B = +74\\,\\text{V}\\).</p>`
    },
    {
      qNo: 17,
      tag: 'Q.',
      questionHtml: `<p>At \\(t=0\\), a switch closes in a series circuit with \\(R = 10\\Omega\\), \\(L = 20\\,\\text{H}\\), and \\(E = 20\\,\\text{V}\\). Find: (a) time constant \\(\\tau\\), (b) \\(i(t)\\), (c) \\(i_{\\max}\\), (d) \\(i\\) at \\(t=\\tau\\), (e) charge flow \\(\\Delta q\\) from \\(t=0 \\to \\tau\\), (f) heat loss from \\(0 \\to \\tau\\), (g) time when current reaches half of max.</p>`,
      diagram: {
        caption: 'RL growth 7-part drill (Book pp. 189–190)',
        page: 194,
        kind: 'question',
        box: [345, 510, 920, 960]
      },
      answer: `(a) 2 s; (b) 2(1−e^(−t/2)); (c) 2 A; (d) 1.26 A; (g) τ ln 2 = 2 ln 2`,
      solutionHtml: `<p>(a) \\(\\tau = L/R = 20/10 = 2\\,\\text{s}\\).<br>(b) \\(i(t) = \\frac{20}{10}(1 - e^{-t/2}) = 2(1 - e^{-t/2})\\).<br>(c) \\(i_{\\max} = 2\\,\\text{A}\\).<br>(d) \\(i(\\tau) = 2(1 - 1/e) \\approx 1.26\\,\\text{A}\\).<br>(e) \\(\\Delta q = \\int_0^\\tau 2(1 - e^{-t/\\tau})\\,dt = 2\\tau/e = 4/e\\,\\text{C}\\).<br>(f) \\(H = \\int_0^\\tau i^2 R\\,dt\\).<br>(g) \\(1 - e^{-t/\\tau} = 1/2 \\implies t = \\tau\\ln 2\\).</p>`
    },
    {
      qNo: 18,
      tag: 'Circuit',
      questionHtml: `<p>Parallel RL/RC circuit problems (Book pp. 190–191):<br>1. Find battery current in parallel branches with \\(60\\,\\text{V}\\): \\(30\\Omega\\), \\((20\\Omega, 60\\text{H})\\), \\((10\\Omega, 20\\text{H})\\), and extra \\((10\\Omega, C=2\\text{F})\\).<br>2. Find \\(i_1, i_2, i_3, (i_4)\\) just after closing switch (\\(t=0^+\\)) and at steady state (\\(t=\\infty\\)) for the three multi-branch RL/RLC circuits shown.</p>`,
      diagram: {
        caption: 'Multi-branch t=0+ vs steady state RL/RC circuits (Book pp. 190–191)',
        page: 195,
        kind: 'question',
        box: [55, 510, 920, 965]
      },
      answer: `See truth tables for t=0+ (L open, C shorted) and t=∞ (L shorted, C open)`,
      solutionHtml: `<p>At \\(t = 0^+\\), replace every uncharged capacitor with a closed wire and every inductor (with zero initial current) with an open wire. At \\(t = \\infty\\), replace inductors with closed wires and capacitors with open wires.<br>0. For two independent branches \\((R_1, L_1)\\) and \\((R_2, L_2)\\) across battery \\(E\\): \\(i_1 = \\frac{E}{R_1}(1-e^{-t/\\tau_1})\\), \\(i_2 = \\frac{E}{R_2}(1-e^{-t/\\tau_2})\\) with \\(\\tau_1 = L_1/R_1, \\tau_2 = L_2/R_2\\).<br>1. Parallel branches act independently across ideal battery: \\(i = 2 + 3(1-e^{-t/3}) + 6(1-e^{-t/2}) + 6e^{-t/20}\\).<br>2. Middle-right circuit (40V): at \\(t=0^+\\), \\(i_1=0, i_2=4, i_3=4\\); at \\(t=\\infty\\), \\(i_1=4, i_2=4, i_3=8\\).<br>3. Bottom-right circuit (60V, 10Ω series with parallel 20Ω+5H & 20Ω): at \\(t=0^+\\): \\((0, 2, 2)\\); at \\(t=\\infty\\): \\((1.5, 1.5, 3)\\).<br>4. Top-left p.191 (120V, 30Ω || 60Ω+10H || 60Ω+5F): at \\(t=0^+\\): \\((4, 0, 2, 6)\\); at \\(t=\\infty\\): \\((4, 2, 0, 6)\\).</p>`
    },
    {
      qNo: 19,
      tag: 'Q.',
      questionHtml: `<p>(a) Decay loop with \\(i_0 = 10\\,\\text{A}, R = 5\\Omega, L = 10\\,\\text{H}\\): find \\(\\tau\\), \\(i(t)\\), and total heat dissipated.<br>(b) Dual-switch circuit (100V, \\(S_1\\) closed at \\(t=0\\), then after long time \\(S_1\\) opened & \\(S_2\\) closed with two \\(10\\Omega\\) resistors and \\(L = 20\\,\\text{H}\\)): find \\(i(t)\\) in both phases and heat dissipated in phase 2.<br>(c) Find time constant \\(\\tau\\) of the network with \\(3\\Omega, (5\\Omega + L=3\\text{H}), 6\\Omega\\) across a \\(10\\,\\text{V}\\) battery.</p>`,
      diagram: {
        caption: 'Current decay, dual-switch circuit & R_eq across inductor (Book pp. 191–192)',
        page: 197,
        kind: 'question',
        box: [160, 45, 535, 485]
      },
      answer: `(a) τ=2 s, H=500 J; (b) 10(1−e^(−t/2)), then 10e^(−t), H=1000 J; (c) τ = 3/7 s`,
      solutionHtml: `<p>(a) \\(\\tau = 10/5 = 2\\,\\text{s}\\), \\(i = 10e^{-t/2}\\), \\(H = \\frac{1}{2}(10)(10)^2 = 500\\,\\text{J}\\).<br>(b) Phase 1: \\(\\tau_1 = 20/10 = 2\\,\\text{s}\\), \\(i = 10(1-e^{-t/2})\\). Phase 2: \\(R_{\\text{eq}} = 10+10 = 20\\Omega\\), \\(\\tau_2 = 20/20 = 1\\,\\text{s}\\), \\(i = 10e^{-t}\\), \\(H = \\frac{1}{2}(20)(10)^2 = 1000\\,\\text{J}\\).<br>(c) Short battery \\(\\implies 3\\Omega \\parallel 6\\Omega = 2\\Omega\\) in series with \\(5\\Omega \\implies R_{\\text{eq}} = 7\\Omega\\), so \\(\\tau = L/R_{\\text{eq}} = 3/7\\,\\text{s}\\).</p>`
    },
    {
      qNo: 20,
      tag: 'Irodov',
      questionHtml: `<p>1. Two identical coils of inductance \\(L\\) connected closely in series (\\(k=1\\)) in aiding sense: find \\(L_{\\text{eq}}\\).<br>2. A rod \\(AD\\) of length \\(l\\), mass \\(m\\) slides frictionlessly on inclined rails at angle \\(\\theta\\) connected at top to capacitor \\(C\\) in perpendicular \\(B\\). Show acceleration is \\(a = \\frac{mg\\sin\\theta}{m + B^2 l^2 C}\\).<br>3. Find inductance per unit length of a coaxial cable (solid inner conductor radius \\(a\\) with uniform current, thin outer tube radius \\(b\\)).<br>4. Inclined copper rails at angle \\(\\alpha\\) with resistor \\(R\\) at top in perpendicular \\(B\\): find steady-state speed of sliding rod \\(m\\).</p>`,
      diagram: {
        caption: 'Inclined rails with C or R & coaxial cable inductance (Book pp. 193–194)',
        page: 198,
        kind: 'question',
        box: [55, 35, 920, 965]
      },
      answer: `1. 4L; 2. mg sinθ / (m + B²l²C); 3. (μ₀/2π)[1/4 + ln(b/a)]; 4. mgR sinα / (B²l²)`,
      solutionHtml: `<p>1. \\(M = L \\implies L_{\\text{eq}} = L + L + 2L = 4L\\).<br>2. \\(Q = CBlv \\implies I = CBl a\\). From Newton's law, \\(mg\\sin\\theta - BIl = ma \\implies a = \\frac{mg\\sin\\theta}{m + B^2l^2C}\\).<br>3. Integrate magnetic energy density \\(\\frac{B^2}{2\\mu_0}(2\\pi r\\,dr)\\) from \\(0\\to a\\) and \\(a\\to b\\) and equate to \\(\\frac{1}{2}LI^2 \\implies L = \\frac{\\mu_0}{2\\pi}\\left(\\frac{1}{4} + \\ln\\frac{b}{a}\\right)\\).<br>4. Terminal balance: \\(mg\\sin\\alpha = B i l = \\frac{B^2l^2v}{R} \\implies v = \\frac{mgR\\sin\\alpha}{B^2l^2}\\).</p>`
    },
    {
      qNo: 21,
      tag: 'Q.',
      questionHtml: `<p>A rectangular loop of dimensions \\(l \\times b\\) moves with constant velocity \\(v\\) into a uniform perpendicular magnetic field \\(B\\otimes\\). Find the magnitude of the induced EMF while it is entering the field.</p>`,
      diagram: {
        caption: 'Rectangular loop entering uniform B-field (Book p. 170)',
        page: 175,
        kind: 'question',
        box: [525, 515, 860, 960]
      },
      answer: `emf = B v b`,
      solutionHtml: `<p>At time \\(t\\), let length \\(x = vt\\) be inside the magnetic field. Flux is \\(\\phi = B b x = B b v t\\), so \\(\\text{emf} = \\frac{d\\phi}{dt} = Bvb\\).</p>`
    },
    {
      qNo: 22,
      tag: 'Q.',
      questionHtml: `<p>1. If magnetic flux is \\(\\phi = 2t^2 + 3\\) Wb, find the average induced EMF from \\(t = 2\\,\\text{s}\\) to \\(t = 3\\,\\text{s}\\).<br>2. A circular loop of area \\(A\\) rotates about its diameter with angular speed \\(\\omega\\) (period \\(T\\)) in uniform \\(B\\), so \\(\\phi = BA\\cos(\\omega t)\\). Find the average EMF over: (a) \\(t = 0\\) to \\(T/4\\), (b) \\(t = 0\\) to \\(T/2\\), (c) \\(t = 0\\) to \\(T\\).</p>`,
      diagram: {
        caption: 'Average EMF numerical & rotating circular loop intervals (Book p. 173)',
        page: 178,
        kind: 'question',
        box: [55, 515, 575, 965]
      },
      answer: `1. 10 V; 2(a) 4BA/T, 2(b) 4BA/T, 2(c) 0`,
      solutionHtml: `<p>1. \\(\\phi(2) = 11\\,\\text{Wb}\\), \\(\\phi(3) = 21\\,\\text{Wb}\\), so \\(\\langle \\text{emf}\\rangle = \\frac{21 - 11}{3 - 2} = 10\\,\\text{V}\\).<br>2(a) \\(\\phi(0) = BA\\), \\(\\phi(T/4) = 0 \\implies |\\langle \\text{emf}\\rangle| = \\frac{BA}{T/4} = \\frac{4BA}{T}\\).<br>2(b) \\(\\phi(T/2) = -BA \\implies |\\langle \\text{emf}\\rangle| = \\frac{2BA}{T/2} = \\frac{4BA}{T}\\).<br>2(c) \\(\\phi(T) = BA \\implies \\Delta\\phi = 0 \\implies \\langle \\text{emf}\\rangle = 0\\).</p>`
    },
    {
      qNo: 23,
      tag: 'Q.',
      questionHtml: `<p>A conducting rod of mass \\(m\\), length \\(l\\), and resistance \\(R\\) slides down smooth inclined rails at angle \\(\\theta\\) to the horizontal in a <strong>vertically upward</strong> uniform magnetic field \\(B\\). Find its constant terminal velocity \\(v_0\\) (Book p. 175 top-right).</p>`,
      diagram: {
        caption: 'Sliding rod on inclined rails in vertical magnetic field B↑ (Book p. 175)',
        page: 180,
        kind: 'question',
        box: [45, 510, 445, 960]
      },
      answer: `v₀ = mgR sinθ / (B² l² cos²θ)`,
      solutionHtml: `<p>Horizontal magnetic force opposes motion: \\(\\vec{F}_m = ilB(-\\hat{i})\\). Along the incline, \\(mg\\sin\\theta = ilB\\cos\\theta\\). Since motional EMF uses velocity component perpendicular to \\(\\vec{B}\\), \\(\\text{emf} = Blv_0\\cos\\theta \\implies i = \\frac{Blv_0\\cos\\theta}{R}\\). Substituting gives \\(v_0 = \\frac{mgR\\sin\\theta}{B^2l^2\\cos^2\\theta}\\).</p>`
    },
    {
      qNo: 24,
      tag: 'Q.',
      questionHtml: `<p>Motional EMF fundamental & circuit cases (Book pp. 176–178):<br>(a) Find EMF across moving rods in orientations: \\(\\perp\\), aligned \\(\\vec{B}\\parallel\\vec{v}\\), \\(\\vec{l}\\parallel\\vec{v}\\), velocity at angle \\(\\theta\\) to normal, and \\(\\vec{v} = v_1\\hat{i} + v_2\\hat{j}\\), \\(\\vec{B} = B_1\\hat{i} - B_2\\hat{k}\\).<br>(b) A rod of resistance \\(r\\) moves at speed \\(v\\) on zero-resistance rails connected to resistor \\(R\\) and also between two side resistors \\(R_1, R_2\\) (when rod resistance \\(= 0\\)). Find currents.<br>(c) Find motional EMF for curved/bent wires moving in uniform \\(B\\⊗\\): (i) semicircle of radius \\(R\\), (ii) sine wave of wavelength \\(\\lambda\\) moving with \\(\\vec{v} = v_1\\hat{i}+v_2\\hat{j}\\), (iii) V-shaped wire of arm \\(l\\) and half-angle \\(\\theta\\), (iv) straight rod of length \\(l\\) at distance \\(a\\) from infinite wire carrying \\(i\\).</p>`,
      diagram: {
        caption: 'Motional EMF orientations, parallel R1/R2 & random-shape wires (Book pp. 177–178)',
        page: 182,
        kind: 'question',
        box: [45, 35, 920, 960]
      },
      answer: `(a) B₂lv₂; (b) Blv/(R+r); i₁=Blv/R₁, i₂=Blv/R₂; (c) 2BRv; Bλv₂; B(2l sinθ)v; (μ₀iv/2π)ln((a+l)/a)`,
      solutionHtml: `<p>(a) Using \\(\\text{emf} = (\\vec{v}\\times\\vec{B})\\cdot\\vec{l}\\), parallel cases give \\(0\\), tilted velocity gives \\(Blv\\cos\\theta\\), and vector case gives \\(B_2 l v_2\\).<br>(b) Single resistor: \\(i = \\frac{Blv}{R+r}\\). Zero-resistance rod between \\(R_1\\) and \\(R_2\\): rod acts as ideal battery \\(Blv\\), so \\(i_1 = \\frac{Blv}{R_1}\\) and \\(i_2 = \\frac{Blv}{R_2}\\).<br>(c) Using \\(\\vec{l}_{\\text{eff}}\\): semicircle \\(2R \\implies 2BRv\\); sine wave \\(\\lambda\\hat{i} \\implies B\\lambda v_2\\); V-wire \\(2l\\sin\\theta \\implies B(2l\\sin\\theta)v\\); near infinite wire: \\(\\int_a^{a+l} \\frac{2Ki}{x}v\\,dx = \\frac{\\mu_0 i v}{2\\pi}\\ln\\left(\\frac{a+l}{a}\\right)\\).</p>`
    },
    {
      qNo: 25,
      tag: 'Q.',
      questionHtml: `<p>Uniform cylindrical magnetic field \\(B = 3t^2 + 4\\) is confined inside a circle of radius \\(R\\). Find the magnitude of the induced electric field at:<br>(a) \\(r = 3R\\) (outside),<br>(b) \\(r = R/2\\) (inside).</p>`,
      diagram: {
        caption: 'Induced electric field inside and outside cylinder for B=3t²+4 (Book p. 182)',
        page: 187,
        kind: 'question',
        box: [245, 515, 610, 960]
      },
      answer: `(a) E = Rt; (b) E = (3/2) Rt`,
      solutionHtml: `<p>(a) Outside (\\(r = 3R\\)): flux area is \\(\\pi R^2\\), so \\(E = \\frac{\\pi R^2}{2\\pi(3R)}(6t) = Rt\\).<br>(b) Inside (\\(r = R/2\\)): flux area is \\(\\pi(R/2)^2\\), so \\(E = \\frac{R/2}{2}(6t) = \\frac{3}{2}Rt\\).</p>`
    }
  ],
  mnemonics: [
    {
      title: '#SKC — Flux Line Entry & Normal Angle Rules',
      trick: 'Line ka area mein ghuskar doosri taraf bahar nikalna zaroori hai! Aur angle hamesha normal ke saath lena hai, plane ke saath nahi.',
      mapping: 'Ensures \\(\\theta\\) in \\(\\phi = BA\\cos\\theta\\) is measured from area normal \\(\\hat{n}\\) and only intersected field area contributes.',
      pageRef: 168,
      memeDiagram: {
        caption: '#SKC hearts + semicircle trap meme (Book p. 163)',
        page: 168,
        kind: 'meme',
        box: [455, 645, 915, 945]
      }
    },
    {
      title: '#SKC — Lenz Law Opposition Mantra',
      trick: 'Current aise flow karao ki ϕ badhe toh badhne mat do (ghatao), ghate toh ghatne mat do (badhao)!',
      mapping: 'Induced magnetic field opposes any change \\(d\\phi/dt\\) — never blindly cancels \\(\\phi\\) itself.',
      pageRef: 169,
      memeDiagram: {
        caption: '#SKC Lenz Law orange heart + Saleem Sir (Book p. 164)',
        page: 169,
        kind: 'meme',
        box: [495, 550, 685, 950]
      }
    },
    {
      title: '#SKC — Bade Bhai Ka Kehna Manna Hai (Keyhole / Figure-8)',
      trick: 'Bade bhai ka kehna manna hai (unpaid servant)! Jab do connected loops hon toh bade area wale loop ka flux change decide karega current direction.',
      mapping: 'Net induced EMF \\(= |\\text{emf}_1 - \\text{emf}_2|\\); larger area loop dominates net current sense.',
      pageRef: 171,
      memeDiagram: {
        caption: '#SKC unequal double loop rule (Book p. 166)',
        page: 171,
        kind: 'meme',
        box: [110, 330, 225, 575]
      }
    },
    {
      title: '#SKC — Time t Par Flux Nikaal Ke Differentiate Kar Do',
      trick: 'Kabhi bhi kisi loop mein EMF nikaalna ho => time t par flux ϕ(t) nikaalo aur seedha differentiate kar do! (Squaring vs rect memory check)',
      mapping: 'Universal calculus recipe for variable \\(B(t)\\), expanding radius \\(r(t)\\), or moving boundaries.',
      pageRef: 174,
      memeDiagram: {
        caption: '#SKC flux differentiation trick & meme (Book p. 169)',
        page: 174,
        kind: 'meme',
        box: [525, 60, 790, 920]
      }
    },
    {
      title: '#SKC — Δq = Δϕ / R Shortcut',
      trick: 'Agar Δt time mein Δϕ flux change hua toh charge flow seedha Δq = Δϕ / R — chahe speed fast ho ya slow!',
      mapping: 'Total induced charge depends only on initial and final flux, independent of resistance-free time profile.',
      pageRef: 178,
      memeDiagram: {
        caption: '#SKC charge flow shortcut (Book p. 173)',
        page: 178,
        kind: 'meme',
        box: [585, 515, 725, 895]
      }
    },
    {
      title: '#SKC — Motional EMF as Moving Battery (Dagga Bhaiya)',
      trick: 'Moving rod in magnetic field becomes a moving battery of EMF = Blv (use v × B for positive terminal) with internal resistance equal to rod resistance!',
      mapping: 'Converts any sliding/rotating conductor problem into a simple DC circuit with batteries and resistors.',
      pageRef: 181,
      memeDiagram: {
        caption: '#SKC Dagga Bhaiya & battery rule (Book pp. 176, 179–180)',
        page: 181,
        kind: 'meme',
        box: [265, 555, 515, 975]
      }
    },
    {
      title: '#SKC — Rotating Rod V_bada − V_chota Trick',
      trick: 'Agar rod a aur b radii ke beech ghoome: V_bada − V_chota = ½ B ω (r_bada² − r_chota²). Aur circle ke andar ghoomti rod ek Wheatstone / parallel battery ban jaati hai!',
      mapping: 'Instant potential difference across any rotating segment or spoke network.',
      pageRef: 184,
      memeDiagram: {
        caption: '#SKC rotating segment & Wheatstone bridge heart (Book p. 179)',
        page: 184,
        kind: 'meme',
        box: [60, 55, 295, 435]
      }
    },
    {
      title: '#SKC — Electrostatic vs EMI Induced Electric Field',
      trick: 'Dono alag-alag hote hain kya? Haan! Electrostat wali E conservative (open loop, closed WD = 0); EMI wali E non-conservative (closed loop, closed WD ≠ 0)! Radial line OA par induced E ka WD = 0!',
      mapping: 'Compare \\(\\oint \\vec{E}\\cdot d\\vec{l} = 0\\) (electrostatics) vs \\(= -d\\phi/dt\\) (EMI).',
      pageRef: 187,
      memeDiagram: {
        caption: '#SKC comparison + meme (Book p. 182)',
        page: 187,
        kind: 'meme',
        box: [55, 45, 420, 565]
      }
    },
    {
      title: '#SKC — Mutual Inductance "Kuch-Kuch Hona" Trick',
      trick: 'Ek wire mein kuch-kuch karne par bagal ke loop mein kuch-kuch (current) hua — yahi Mutual Inductance hai! Primary mein 1 A current flow karao, secondary mein jo flux aaye wahi M hai.',
      mapping: 'Set \\(i_p = 1\\,\\text{A}\\) in whichever coil produces an easier field (usually outer/larger coil), compute \\(\\phi_s\\).',
      pageRef: 189,
      memeDiagram: {
        caption: '#SKC Mutual Inductance Bollywood meme (Book p. 184)',
        page: 189,
        kind: 'meme',
        box: [240, 175, 495, 555]
      }
    },
    {
      title: '#SKC — Inductor Battery Trick & RL Switch Rule (RC ka Ulta)',
      trick: 'Agar solenoid mein current badal raha hai toh usko battery (L di/dt) maan lo — current badhe toh rokne wali polarity, ghate toh badhane wali! Aur t=0 par inductor toota wire, t=∞ par closed wire (RC ka just ulta!).',
      mapping: 'Instant nodal analysis for RL/RC circuits at \\(t=0^+\\) and \\(t=\\infty\\); also short batteries to find \\(R_{\\text{eq}}\\) for \\(\\tau = L/R_{\\text{eq}}\\).',
      pageRef: 193,
      memeDiagram: {
        caption: '#SKC RL t=0 vs t=∞ & Saleem Sir photo (Book p. 188)',
        page: 193,
        kind: 'meme',
        box: [45, 545, 290, 985]
      }
    },
    {
      title: '#SKC — AC Generator "नवाब = NBAω" (JEE Mains Favorite)',
      trick: 'Ye JEE Mains ka favorite बाबू hai jo har saal exam mein aata hai! Peak EMF yaad rakhna: नवाब = NBAω, aur ϕ = NBA cos(ωt)!',
      mapping: 'Instant flux \\(\\phi = NBA\\cos\\omega t\\) and induced EMF \\(\\text{emf} = NBA\\omega\\sin\\omega t\\).',
      pageRef: 177,
      memeDiagram: {
        caption: '#SKC नवाब = NBAω JEE Mains favorite heart (Book p. 172)',
        page: 177,
        kind: 'meme',
        box: [45, 550, 325, 975]
      }
    },
    {
      title: '#SKC — Radial Line OA Par Induced E Work Done = 0',
      trick: 'Agar kisi point charge q ko radial line OA par chalao toh induced E.F ka work done = 0 hoga, kyunki field displacement ke perpendicular hai! Triangle OAB mein emf = Area(ΔOAB) × dB/dt.',
      mapping: 'Zero radial EMF makes loop calculation around sectors/triangles equal to simply \\(\\text{Area}(\\Delta OAB)\\cdot \\frac{dB}{dt}\\).',
      pageRef: 188,
      memeDiagram: {
        caption: '#SKC radial line zero EMF & ΔOAB area rule (Book p. 183)',
        page: 188,
        kind: 'meme',
        box: [705, 555, 925, 935]
      }
    },
    {
      title: '#SKC — Battery Wire Banao & R_eq Across Inductor Nikalo',
      trick: 'RL circuit ka time constant τ nikaalne ke liye saari ideal batteries ko wire banao aur inductor terminals ke across R_eq nikaalo: τ = L / R_eq!',
      mapping: 'Thevenin resistance across \\(L\\) directly gives the exponential time constant \\(\\tau = L/R_{\\text{eq}}\\).',
      pageRef: 197,
      memeDiagram: {
        caption: '#SKC battery shorting & τ = L/R_eq heart (Book p. 192)',
        page: 197,
        kind: 'meme',
        box: [285, 220, 505, 455]
      }
    }
  ],
  importantPoints: [
    {
      title: 'Rotating Segment & Disc #काम का डब्बा',
      category: 'Kaam Ka Dabba',
      detailHtml: `<p>For a rod rotating about \\(O\\), potential difference between any two points at radii \\(r_1, r_2\\) on the same side is \\(\\frac{1}{2}B\\omega(r_2^2 - r_1^2)\\). If on opposite sides of \\(O\\), compute \\(V_O - V_A\\) and \\(V_O - V_B\\) separately and subtract.</p>`,
      diagram: {
        caption: '#काम का डब्बा rotating segment potentials (Book p. 178)',
        page: 183,
        kind: 'dabba',
        box: [495, 545, 710, 965]
      }
    },
    {
      title: 'Induced Electric Field Result & Graph (r < R vs r > R)',
      category: 'Graph',
      detailHtml: `<p>For a cylindrical \\(B(t)\\) of radius \\(R\\): inside (\\(r < R\\)), \\(E = \\frac{r}{2}\\frac{dB}{dt}\\) increases linearly; outside (\\(r > R\\)), \\(E = \\frac{\\pi R^2}{2\\pi r}\\frac{dB}{dt} = \\frac{R^2}{2r}\\frac{dB}{dt}\\) decays hyperbolically. Always take \\(A_{\\text{flux}} = \\pi R^2\\) for \\(r > R\\).</p>`,
      diagram: {
        caption: 'Blue heart result box for Induced Electric Field (Book p. 182)',
        page: 187,
        kind: 'dabba',
        box: [615, 575, 920, 955]
      }
    },
    {
      title: 'Resistor vs Capacitor vs Inductor #काम का डब्बा',
      category: 'Kaam Ka Dabba',
      detailHtml: `<p>KVL drops across elements with current \\(i\\) entering \\(A\\) and leaving \\(B\\):<br>• Resistor: \\(V_A - V_B = iR\\), heat loss \\(P = i^2R\\).<br>• Capacitor: \\(V_A - V_B = q/C\\), energy stored \\(U = \\frac{q^2}{2C} = \\frac{1}{2}CV^2\\).<br>• Inductor: \\(V_A - V_B = L\\frac{di}{dt}\\), magnetic energy stored \\(U = \\frac{1}{2}Li^2\\).</p>`,
      diagram: {
        caption: 'R vs C vs L comparison #काम का डब्बा (Book pp. 187–188)',
        page: 192,
        kind: 'dabba',
        box: [525, 505, 915, 960]
      }
    },
    {
      title: 'RL vs RC Transient Graph & Time Constant Trap',
      category: 'Trap',
      detailHtml: `<p>In an RL circuit, \\(i(t)\\) and \\(V_R(t)\\) grow exponentially \\((1 - e^{-t/\\tau})\\) while \\(V_L(t) = Ee^{-t/\\tau}\\) decays exponentially — exact opposite of RC charging current! For arbitrary resistor networks, short all ideal batteries and find \\(R_{\\text{eq}}\\) across the inductor terminals to get \\(\\tau = L/R_{\\text{eq}}\\).</p>`,
      diagram: {
        caption: 'V_L, V_R & i(t) curves in RL circuit (Book p. 189)',
        page: 194,
        kind: 'graph',
        box: [45, 515, 340, 745]
      }
    }
  ]
};
