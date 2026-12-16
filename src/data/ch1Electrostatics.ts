import { Chapter } from '../types/book';

export const ch1Electrostatics: Chapter = {
  id: 'ch-1',
  number: 1,
  title: 'Electrostatics',
  bookPageRange: 'pp. 1–63',
  pdfPageStart: 8,
  notes: [
    {
      heading: '1. Electric Charge & Its Fundamental Properties',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>States of Charge & Produced Fields:</strong></p>
        <ul>
          <li><strong>At rest (\\(v = 0\\)):</strong> Produces Electric Field (\\(\\vec{E}\\)) only.</li>
          <li><strong>Moving with constant velocity (\\(v = \\text{const.}\\)):</strong> Produces both Electric Field (\\(\\vec{E}\\)) and Magnetic Field (\\(\\vec{B}\\)).</li>
          <li><strong>Moving with acceleration (\\(a \\neq 0\\)):</strong> Produces \\(\\vec{E}\\), \\(\\vec{B}\\), and radiates energy as Electromagnetic Waves (EMW).</li>
        </ul>
        <p><strong>Core Properties of Charge:</strong></p>
        <ul>
          <li><strong>Scalar & Invariant:</strong> Charge does not change with speed of reference frame (unlike relativistic mass). Two types: positive and negative.</li>
          <li><strong>Conservation:</strong> For an isolated system, total algebraic charge remains constant.</li>
          <li><strong>Mass Association:</strong> Charge cannot exist without mass (though mass can exist without charge).</li>
          <li><strong>Quantization:</strong> \\(Q = \\pm ne\\), where \\(n \\in \\mathbb{Z}\\) and elementary charge \\(e = 1.6 \\times 10^{-19}\\,\\text{C}\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Charge motion states & field generation (Book p. 1)',
          page: 8,
          box: [380, 95, 535, 480],
          fallbackSvg: `<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="150" fill="none"/><rect x="10" y="55" width="76" height="36" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><text x="48" y="77" text-anchor="middle" font-size="13" font-weight="600" fill="#1e3a8a">Charge q</text><path d="M86 73 L140 28 M86 73 L140 73 M86 73 L140 120" stroke="#db2777" stroke-width="1.5" fill="none"/><text x="148" y="32" font-size="11.5" fill="#1e293b">At rest → E only</text><text x="148" y="77" font-size="11.5" fill="#1e293b">Const. velocity → E &amp; B both</text><text x="148" y="124" font-size="11.5" fill="#1e293b">Accelerated → E, B &amp; radiates EMW</text></svg>`
        }
      ]
    },
    {
      heading: '2. Coulomb’s Law, Vector Form & Effect of Medium',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>Electrostatic interaction force between two stationary point charges \\(q_1\\) and \\(q_2\\) separated by distance \\(r\\):</p>
        <div class="formula-callout">$$F = \\frac{k q_1 q_2}{r^2}, \\quad k = \\frac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\,\\text{N}\\cdot\\text{m}^2/\\text{C}^2$$</div>
        <p>where \\(\\varepsilon_0 = 8.854 \\times 10^{-12}\\,\\text{C}^2/(\\text{N}\\cdot\\text{m}^2)\\) is permittivity of free space.</p>
        <ul>
          <li>Always acts along the line joining the two point charges (<strong>Central Force</strong> & <strong>Conservative Force</strong>).</li>
          <li>Forms an <strong>action-reaction pair</strong>: \\(\\vec{F}_{12} = -\\vec{F}_{21}\\).</li>
          <li><strong>Two-body independence:</strong> Force between two charges is independent of the presence or absence of other charges.</li>
          <li><strong>Principle of Superposition:</strong> Net force on a charge is the vector sum of individual forces due to all other charges.</li>
        </ul>
        <p><strong>Vector Form of Coulomb’s Law:</strong></p>
        <div class="formula-callout">$$\\vec{F}_{21} = \\frac{k q_1 q_2}{|\\vec{r}_2 - \\vec{r}_1|^3}(\\vec{r}_2 - \\vec{r}_1) = \\frac{k q_1 q_2}{r^2}\\hat{r}$$</div>
        <p><strong>Effect of Dielectric Medium (up to \\(\\infty\\)):</strong></p>
        <div class="formula-callout">$$F_{\\text{medium}} = \\frac{1}{4\\pi\\varepsilon}\\frac{q_1 q_2}{r^2} = \\frac{1}{4\\pi\\varepsilon_0 K}\\frac{q_1 q_2}{r^2} = \\frac{F_0}{K}, \\quad \\varepsilon = \\varepsilon_0 \\varepsilon_r$$</div>
      `,
      diagrams: [
        {
          caption: 'Vector form of Coulomb’s Law (Book p. 8)',
          page: 15,
          box: [765, 95, 910, 480],
          fallbackSvg: `<svg viewBox="0 0 320 150" xmlns="http://www.w3.org/2000/svg"><line x1="35" y1="125" x2="290" y2="125" stroke="#0284c7" stroke-width="1.5"/><line x1="35" y1="125" x2="35" y2="18" stroke="#0284c7" stroke-width="1.5"/><circle cx="105" cy="40" r="4" fill="#2563eb"/><text x="95" y="30" font-size="11" fill="#1e293b">+q₁</text><circle cx="215" cy="68" r="4" fill="#2563eb"/><text x="220" y="64" font-size="11" fill="#1e293b">+q₂</text><line x1="35" y1="125" x2="103" y2="43" stroke="#e11d48" stroke-width="1.5"/><text x="54" y="84" font-size="11" fill="#e11d48">r₁</text><line x1="35" y1="125" x2="212" y2="69" stroke="#e11d48" stroke-width="1.5"/><text x="135" y="112" font-size="11" fill="#e11d48">r₂</text><line x1="108" y1="41" x2="211" y2="67" stroke="#2563eb" stroke-width="1.8"/><text x="155" y="45" font-size="11" fill="#2563eb">r = r₂ - r₁</text><line x1="218" y1="69" x2="275" y2="83" stroke="#059669" stroke-width="2"/><text x="275" y="96" font-size="11" font-weight="600" fill="#059669">F</text></svg>`
        }
      ]
    },
    {
      heading: '3. Electric Field Strength & Force on a Charge',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>Electric field \\(\\vec{E}\\) at a point is the electrostatic force experienced per unit positive test charge:</p>
        <div class="formula-callout">$$\\vec{E} = \\lim_{q_0 \\to 0} \\frac{\\vec{F}}{q_0} \\quad \\left(\\text{Unit: N/C or V/m}\\right)$$</div>
        <ul>
          <li>Due to a point charge \\(Q\\) at position vector \\(\\vec{r}\\): \\(\\vec{E} = \\frac{kQ}{r^2}\\hat{r}\\). Radially outward if \\(Q > 0\\), radially inward if \\(Q < 0\\).</li>
          <li><strong>Force on charge \\(q\\) placed in external field \\(\\vec{E}\\):</strong> \\(\\vec{F} = q\\vec{E}\\). Force is along \\(\\vec{E}\\) for \\(+q\\) and opposite to \\(\\vec{E}\\) for \\(-q\\).</li>
        </ul>
        <p><strong>Continuous Charge Distributions:</strong></p>
        <ul>
          <li>Linear Charge Density: \\(\\lambda = \\frac{dq}{dx} \\implies Q = \\int \\lambda\\,dx\\)</li>
          <li>Surface Charge Density: \\(\\sigma = \\frac{dq}{dA} \\implies Q = \\int \\sigma\\,dA\\)</li>
          <li>Volume Charge Density: \\(\\rho = \\frac{dq}{dV} \\implies Q = \\int \\rho\\,dV\\)</li>
        </ul>
      `
    },
    {
      heading: '4. Standard Electric Field Results (Ring, Disc, Arc & Wire)',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>Master these standard continuous-body results for both JEE Main and Advanced:</p>
      `,
      tables: [
        {
          headers: ['Charge Configuration', 'Electric Field Formula', 'Key Notes / Special Cases'],
          rows: [
            ['Uniform Ring (Q, R) on axis at x', '\\(E = \\frac{kQx}{(R^2 + x^2)^{3/2}}\\)', 'At center \\(x = 0 \\implies E = 0\\); Max at \\(x = \\pm \\frac{R}{\\sqrt{2}}\\) with \\(E_{\\max} = \\frac{2kQ}{3\\sqrt{3}R^2}\\)'],
            ['Uniform Disc (σ, R) on axis at x', '\\(E = \\frac{\\sigma}{2\\varepsilon_0}\\left(1 - \\frac{x}{\\sqrt{R^2+x^2}}\\right) = \\frac{\\sigma}{2\\varepsilon_0}(1 - \\cos\\theta)\\)', 'Near center (\\(x \\to 0\\)) or \\(\\infty\\) sheet (\\(\\theta = 90^\\circ\\)): \\(E = \\frac{\\sigma}{2\\varepsilon_0}\\)'],
            ['Infinite Non-conducting Sheet (σ)', '\\(E = \\frac{\\sigma}{2\\varepsilon_0}\\)', 'Uniform & independent of distance from sheet'],
            ['Uniform Charged Arc (λ, R, angle θ)', '\\(E = \\frac{2k\\lambda}{R}\\sin\\left(\\frac{\\theta}{2}\\right)\\)', 'Directed along angle bisector away from arc (for \\(+\\lambda\\)); semicircle: \\(\\frac{2k\\lambda}{R}\\)'],
            ['Finite Straight Wire (λ, perp dist r)', '\\(E_\\perp = \\frac{k\\lambda}{r}(\\sin\\theta_1 + \\sin\\theta_2),\\; E_\\parallel = \\frac{k\\lambda}{r}(\\cos\\theta_2 - \\cos\\theta_1)\\)', 'Angles \\(\\theta_1, \\theta_2\\) measured on opposite sides of perpendicular'],
            ['Semi-Infinite Wire (θ₁ = 90°, θ₂ = 0°)', '\\(E_\\perp = \\frac{k\\lambda}{r},\\; E_\\parallel = \\frac{k\\lambda}{r} \\implies E_{\\text{net}} = \\frac{\\sqrt{2}k\\lambda}{r}\\)', 'At \\(45^\\circ\\) to the wire'],
            ['Infinite Straight Wire (θ₁ = θ₂ = 90°)', '\\(E = \\frac{2k\\lambda}{r} = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}\\)', 'Directed radially perpendicular to wire']
          ]
        }
      ],
      derivationHtml: `
        <p><strong>Derivation — Axial Electric Field of Uniform Ring:</strong></p>
        <p>Take an element \\(dq\\) on the ring of radius \\(R\\). Distance to axial point \\(A(x)\\) is \\(r = \\sqrt{R^2 + x^2}\\). Vertical components \\(dE\\sin\\theta\\) cancel by symmetry.</p>
        <p>$$E_{\\text{net}} = \\int dE\\cos\\theta = \\int \\frac{k\\,dq}{r^2}\\cdot\\frac{x}{r} = \\frac{kx}{(R^2+x^2)^{3/2}}\\int dq = \\frac{kQx}{(R^2+x^2)^{3/2}}$$</p>
        <p>Setting \\(\\frac{dE}{dx} = 0\\) yields \\(x = \\pm\\frac{R}{\\sqrt{2}}\\) for maximum electric field.</p>
      `,
      diagrams: [
        {
          caption: 'Charged Ring axial electric field & Ex vs x graph (Book p. 15)',
          page: 22,
          box: [225, 100, 775, 485],
          fallbackSvg: `<svg viewBox="0 0 360 175" xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="90" x2="340" y2="90" stroke="#64748b" stroke-width="1.2"/><line x1="180" y1="18" x2="180" y2="162" stroke="#64748b" stroke-width="1.2"/><path d="M 35 102 C 85 118, 105 142, 130 142 C 155 142, 170 112, 180 90 C 190 68, 205 38, 230 38 C 255 38, 275 62, 325 78" fill="none" stroke="#db2777" stroke-width="2.2"/><line x1="230" y1="38" x2="230" y2="90" stroke="#94a3b8" stroke-dasharray="3 3"/><line x1="130" y1="90" x2="130" y2="142" stroke="#94a3b8" stroke-dasharray="3 3"/><text x="230" y="106" text-anchor="middle" font-size="11" fill="#0f172a">R/√2</text><text x="130" y="82" text-anchor="middle" font-size="11" fill="#0f172a">-R/√2</text><text x="188" y="25" font-size="11" font-weight="600" fill="#db2777">E_max</text><text x="332" y="103" font-size="11" fill="#64748b">x</text></svg>`
        },
        {
          caption: 'Straight wire & charged arc electric field geometry (Book p. 16–17)',
          page: 24,
          box: [450, 95, 700, 490],
          fallbackSvg: `<svg viewBox="0 0 340 140" xmlns="http://www.w3.org/2000/svg"><line x1="55" y1="20" x2="55" y2="120" stroke="#2563eb" stroke-width="3"/><line x1="55" y1="70" x2="195" y2="70" stroke="#94a3b8" stroke-dasharray="4 3"/><line x1="55" y1="20" x2="195" y2="70" stroke="#db2777" stroke-dasharray="3 2"/><line x1="55" y1="120" x2="195" y2="70" stroke="#db2777" stroke-dasharray="3 2"/><circle cx="195" cy="70" r="3.5" fill="#2563eb"/><line x1="195" y1="70" x2="260" y2="70" stroke="#059669" stroke-width="2"/><line x1="195" y1="70" x2="195" y2="25" stroke="#059669" stroke-width="2"/><text x="150" y="64" font-size="10.5" fill="#1e293b">θ₁</text><text x="150" y="83" font-size="10.5" fill="#1e293b">θ₂</text><text x="265" y="74" font-size="11" fill="#059669">E⊥</text><text x="202" y="30" font-size="11" fill="#059669">E∥</text></svg>`
        }
      ]
    },
    {
      heading: '5. Electric Field Lines (EFL) & Electric Flux',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Properties of Electric Field Lines (EFL):</strong></p>
        <ul>
          <li>Imaginary curve whose tangent at any point gives the direction of net \\(\\vec{E}\\).</li>
          <li>Line density (number of lines per unit normal area) is proportional to field magnitude \\(E\\).</li>
          <li>Number of lines originating/terminating is proportional to \\(|q|\\). Originate on \\(+q\\), terminate on \\(-q\\).</li>
          <li>Two EFLs <strong>never intersect</strong> (otherwise two tangents = two directions of net \\(\\vec{E}\\) at one point).</li>
          <li>Electrostatic EFLs <strong>never form closed loops</strong> because electrostatic field is conservative.</li>
          <li>A released \\(+q\\) moves along EFL only if the EFL is straight (otherwise inertia carries it off the tangent).</li>
        </ul>
        <p><strong>Electric Flux (\\(\\Phi\\)):</strong> Measure of field lines crossing an area perpendicularly.</p>
        <div class="formula-callout">$$d\\Phi = \\vec{E}\\cdot d\\vec{A}, \\quad \\Phi_{\\text{net}} = \\int \\vec{E}\\cdot d\\vec{A} \\quad (\\text{For uniform } \\vec{E}: \\Phi = \\vec{E}\\cdot\\vec{A} = EA\\cos\\theta)$$</div>
        <p>For a closed surface, outward normal is positive: \\(\\Phi_{\\text{in}} < 0\\), \\(\\Phi_{\\text{out}} > 0\\), and \\(\\Phi_{\\text{net}} = |\\Phi_{\\text{out}}| - |\\Phi_{\\text{in}}|\\).</p>
      `,
      diagrams: [
        {
          caption: 'Closed body flux & solid angle cone flux (Book p. 22 & 26)',
          page: 33,
          box: [365, 95, 550, 480],
          fallbackSvg: `<svg viewBox="0 0 340 130" xmlns="http://www.w3.org/2000/svg"><circle cx="55" cy="65" r="4" fill="#2563eb"/><text x="42" y="69" font-size="12" fill="#2563eb">q</text><ellipse cx="220" cy="65" rx="20" ry="44" fill="#eff6ff" stroke="#db2777" stroke-width="1.8"/><line x1="55" y1="65" x2="220" y2="21" stroke="#2563eb" stroke-dasharray="4 3"/><line x1="55" y1="65" x2="220" y2="109" stroke="#2563eb" stroke-dasharray="4 3"/><line x1="55" y1="65" x2="265" y2="65" stroke="#64748b" stroke-dasharray="3 3"/><text x="115" y="59" font-size="11" fill="#1e293b">θ</text><text x="115" y="79" font-size="11" fill="#1e293b">θ</text><text x="195" y="124" font-size="11.5" font-weight="600" fill="#059669">Φ = q(1 - cosθ) / 2ε₀</text></svg>`
        }
      ]
    },
    {
      heading: '6. Gauss’s Law & Symmetric Electric Field Results',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>Net electric flux through any closed Gaussian surface equals \\(\\frac{1}{\\varepsilon_0}\\) times the net charge enclosed inside:</p>
        <div class="formula-callout">$$\\Phi_{\\text{net}} = \\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{in}}}{\\varepsilon_0}$$</div>
        <p><strong>Crucial distinction:</strong> \\(\\vec{E}\\) inside the integral is due to <em>all charges</em> (both inside and outside the Gaussian surface), whereas \\(q_{\\text{in}}\\) includes <em>only enclosed charges</em>.</p>
      `,
      tables: [
        {
          headers: ['Symmetric Body', 'Inside Field (r < R)', 'Outside Field (r > R)'],
          rows: [
            ['Hollow Sphere / Conducting Shell (Q, R)', '\\(E = 0\\)', '\\(E = \\frac{kQ}{r^2}\\)'],
            ['Solid Non-Conducting Sphere (Q, R, uniform ρ)', '\\(E = \\frac{\\rho r}{3\\varepsilon_0} = \\frac{kQr}{R^3} \\propto r\\)', '\\(E = \\frac{kQ}{r^2} \\propto \\frac{1}{r^2}\\)'],
            ['Spherical Cavity inside Solid Sphere (offset O₁O₂)', '\\(\\vec{E}_{\\text{cavity}} = \\frac{\\rho \\vec{O_1 O_2}}{3\\varepsilon_0}\\) (uniform!)', 'Superposition of full \\(+\\rho\\) & cavity \\(-\\rho\\)'],
            ['Long Hollow Cylinder (σ, R)', '\\(E = 0\\)', '\\(E = \\frac{\\sigma R}{\\varepsilon_0 r} \\propto \\frac{1}{r}\\)'],
            ['Long Solid Non-Conducting Cylinder (ρ, R)', '\\(E = \\frac{\\rho r}{2\\varepsilon_0} \\propto r\\)', '\\(E = \\frac{\\rho R^2}{2\\varepsilon_0 r} \\propto \\frac{1}{r}\\)']
          ]
        }
      ],
      diagrams: [
        {
          caption: 'Solid sphere E vs r graph & cavity field superposition (Book p. 28 & 30–31)',
          page: 35,
          box: [615, 165, 760, 420],
          fallbackSvg: `<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg"><line x1="36" y1="120" x2="295" y2="120" stroke="#0284c7" stroke-width="1.5"/><line x1="36" y1="120" x2="36" y2="15" stroke="#0284c7" stroke-width="1.5"/><line x1="36" y1="120" x2="120" y2="38" stroke="#db2777" stroke-width="2.4"/><path d="M 120 38 Q 160 95, 280 112" fill="none" stroke="#db2777" stroke-width="2.4"/><line x1="120" y1="38" x2="120" y2="120" stroke="#94a3b8" stroke-dasharray="3 3"/><text x="120" y="134" text-anchor="middle" font-size="11">R</text><text x="72" y="68" font-size="11" fill="#0284c7">E ∝ r</text><text x="195" y="78" font-size="11" fill="#0284c7">E ∝ 1/r²</text><text x="20" y="24" font-size="11" font-weight="600">E</text><text x="296" y="124" font-size="11">r</text></svg>`
        }
      ]
    },
    {
      heading: '7. Electrostatic Potential Energy, Self-Energy & Electric Potential',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Electrostatic Potential Energy (U):</strong> External work done in bringing charges slowly from \\(\\infty\\) to separation \\(r\\) without changing kinetic energy:</p>
        <div class="formula-callout">$$U = \\frac{k q_1 q_2}{r} \\quad (\\text{put } q_1, q_2 \\text{ with sign};\\; U_\\infty = 0)$$</div>
        <p>For \\(n\\) point charges, total interaction pairs = \\({}^nC_2 = \\frac{n(n-1)}{2}\\). External work done in changing configuration slowly: \\(W_{\\text{ext}} = U_f - U_i = -W_{\\text{electric}}\\).</p>
        <p><strong>Self-Potential Energy (S.P.E.):</strong> Point charge = \\(0\\); Charged conducting/hollow shell = \\(\\frac{kQ^2}{2R}\\); Uniform solid non-conducting sphere = \\(\\frac{3kQ^2}{5R}\\).</p>
        <p><strong>Electric Potential (V):</strong> Interaction energy per unit positive charge (\\(U = qV\\), \\(\\Delta U = q\\Delta V\\)).</p>
      `,
      tables: [
        {
          headers: ['Source', 'Potential V Formula', 'Remarks'],
          rows: [
            ['Point Charge Q', '\\(V = \\frac{kQ}{r}\\)', 'Scalar, put Q with sign'],
            ['Uniform / Non-Uniform Ring (Q, R) on axis', '\\(V = \\frac{kQ}{\\sqrt{R^2 + x^2}}\\)', 'At center: \\(V = \\frac{kQ}{R}\\) (even if non-uniform!)'],
            ['Uniform Disc (σ, R) on axis', '\\(V = \\frac{\\sigma}{2\\varepsilon_0}\\left(\\sqrt{R^2 + x^2} - x\\right) = \\frac{\\sigma}{2\\varepsilon_0}(1-\\cos\\theta)\\sqrt{R^2+x^2}\\)', 'At center (\\(x=0\\)): \\(V = \\frac{\\sigma R}{2\\varepsilon_0}\\)'],
            ['Infinite Line Charge (λ)', '\\(V_A - V_B = 2k\\lambda \\ln\\left(\\frac{r_B}{r_A}\\right)\\)', 'Absolute V at ∞ not 0; only ΔV defined'],
            ['Infinite Sheet (σ)', '\\(V_A - V_B = \\frac{\\sigma}{2\\varepsilon_0}(r_B - r_A)\\)', 'Perpendicular distances from sheet'],
            ['Hollow / Conducting Sphere (Q, R)', '\\(V_{\\text{in}} = V_{\\text{surface}} = \\frac{kQ}{R},\\; V_{\\text{out}} = \\frac{kQ}{r}\\)', 'Constant inside because E = 0'],
            ['Solid Non-Conducting Sphere (Q, R)', '\\(V_{\\text{in}} = \\frac{kQ}{2R^3}(3R^2 - r^2),\\; V_{\\text{out}} = \\frac{kQ}{r}\\)', '\\(V_{\\text{centre}} = \\frac{3}{2}\\frac{kQ}{R} = 1.5\\,V_{\\text{surface}}\\)']
          ]
        }
      ],
      diagrams: [
        {
          caption: 'Potential V vs r for Hollow Sphere and Solid Sphere (Book p. 40)',
          page: 47,
          box: [65, 110, 195, 290],
          fallbackSvg: `<svg viewBox="0 0 340 135" xmlns="http://www.w3.org/2000/svg"><g transform="translate(0,0)"><line x1="25" y1="115" x2="155" y2="115" stroke="#0284c7" stroke-width="1.4"/><line x1="25" y1="115" x2="25" y2="15" stroke="#0284c7" stroke-width="1.4"/><line x1="25" y1="45" x2="72" y2="45" stroke="#db2777" stroke-width="2.2"/><path d="M 72 45 Q 100 92, 148 106" fill="none" stroke="#db2777" stroke-width="2.2"/><line x1="72" y1="45" x2="72" y2="115" stroke="#94a3b8" stroke-dasharray="3 3"/><text x="72" y="128" text-anchor="middle" font-size="10">R (Shell)</text><text x="8" y="48" font-size="10">kQ/R</text></g><g transform="translate(175,0)"><line x1="25" y1="115" x2="155" y2="115" stroke="#0284c7" stroke-width="1.4"/><line x1="25" y1="115" x2="25" y2="15" stroke="#0284c7" stroke-width="1.4"/><path d="M 25 25 Q 58 28, 72 52 Q 100 92, 148 106" fill="none" stroke="#2563eb" stroke-width="2.2"/><line x1="72" y1="52" x2="72" y2="115" stroke="#94a3b8" stroke-dasharray="3 3"/><text x="72" y="128" text-anchor="middle" font-size="10">R (Solid)</text><text x="2" y="28" font-size="9.5">1.5kQ/R</text></g></svg>`
        }
      ]
    },
    {
      heading: '8. Relation Between E & V and Equipotential Surfaces',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>Differential and integral relation between Electric Field and Potential:</p>
        <div class="formula-callout">$$dV = -\\vec{E}\\cdot d\\vec{r} \\implies \\Delta V = -\\int_{r_i}^{r_f} \\vec{E}\\cdot d\\vec{r}$$</div>
        <div class="formula-callout">$$\\vec{E} = -\\left(\\frac{\\partial V}{\\partial x}\\hat{i} + \\frac{\\partial V}{\\partial y}\\hat{j} + \\frac{\\partial V}{\\partial z}\\hat{k}\\right)$$</div>
        <ul>
          <li>If \\(\\vec{E} = 0\\) in a region, \\(\\Delta V = 0 \\implies V = \\text{constant}\\).</li>
          <li><strong>Direction rule:</strong> Moving along \\(\\vec{E}\\), potential <strong>decreases</strong> (\\(\\vec{E}\\) points from High Potential to Low Potential).</li>
          <li><strong>Charge release rule:</strong> Released \\(+q\\) moves from HP to LP; released \\(-q\\) moves from LP to HP. Both always move from <em>high potential energy</em> to <em>low potential energy</em>!</li>
          <li><strong>Equipotential Surface:</strong> Locus of points at identical potential. Always perpendicular to \\(\\vec{E}\\) (\\(dV = -E\\,dr\\cos 90^\\circ = 0\\)). Work done moving a charge on it is zero, and two equipotential surfaces never cross.</li>
        </ul>
      `
    },
    {
      heading: '9. Electric Dipole: Field, Potential, Torque & Energy',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>System of two equal and opposite charges \\(-q\\) and \\(+q\\) separated by small vector \\(\\vec{d}\\) (from \\(-q\\) to \\(+q\\)). Dipole moment: \\(\\vec{p} = q\\vec{d}\\).</p>
        <p><strong>Field & Potential of a Short Dipole (\\(l \\ll r\\)):</strong></p>
        <ul>
          <li><strong>Axial point:</strong> \\(\\vec{E}_{\\text{axis}} = \\frac{2k\\vec{p}}{r^3}\\) (along \\(\\vec{p}\\)), \\(V_{\\text{axis}} = \\frac{kp}{r^2}\\)</li>
          <li><strong>Equatorial point:</strong> \\(\\vec{E}_{\\text{eq}} = -\\frac{k\\vec{p}}{r^3}\\) (opposite to \\(\\vec{p}\\)), \\(V_{\\text{eq}} = 0\\)</li>
          <li><strong>General point \\((r, \\theta)\\):</strong> \\(E = \\frac{kp}{r^3}\\sqrt{1 + 3\\cos^2\\theta}\\), \\(V = \\frac{kp\\cos\\theta}{r^2}\\), angle with \\(\\vec{r}\\) satisfies \\(\\tan\\alpha = \\frac{1}{2}\\tan\\theta\\).</li>
        </ul>
        <p><strong>Dipole in Uniform Electric Field:</strong></p>
        <div class="formula-callout">$$\\vec{F}_{\\text{net}} = 0, \\quad \\vec{\\tau} = \\vec{p}\\times\\vec{E}\\;(\\tau = pE\\sin\\theta), \\quad U = -\\vec{p}\\cdot\\vec{E} = -pE\\cos\\theta$$</div>
        <ul>
          <li>External work to rotate slowly from \\(\\theta_1\\) to \\(\\theta_2\\): \\(W_{\\text{ext}} = U_f - U_i = pE(\\cos\\theta_1 - \\cos\\theta_2)\\).</li>
          <li>\\(\\theta = 0^\\circ\\): Stable equilibrium (\\(U_{\\min} = -pE, \\tau = 0\\)); small oscillation time period \\(T = 2\\pi\\sqrt{\\frac{I}{pE}}\\).</li>
          <li>\\(\\theta = 180^\\circ\\): Unstable equilibrium (\\(U_{\\max} = +pE, \\tau = 0\\)).</li>
          <li><strong>Non-uniform field:</strong> Net force is non-zero, computed via \\(F_x = -\\frac{\\partial U}{\\partial x}\\) where \\(U = -\\vec{p}\\cdot\\vec{E}(x,y,z)\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'General point dipole field components & Dipole in uniform E (Book p. 46 & 48)',
          page: 53,
          box: [690, 520, 915, 875],
          fallbackSvg: `<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg"><line x1="60" y1="110" x2="230" y2="110" stroke="#94a3b8" stroke-dasharray="3 3"/><line x1="80" y1="110" x2="205" y2="35" stroke="#db2777" stroke-dasharray="4 3"/><line x1="80" y1="110" x2="145" y2="110" stroke="#2563eb" stroke-width="2.2"/><text x="148" y="124" font-size="11" fill="#2563eb">p</text><text x="115" y="103" font-size="11">θ</text><circle cx="205" cy="35" r="3.5" fill="#db2777"/><line x1="205" y1="35" x2="255" y2="5" stroke="#059669" stroke-width="1.8"/><line x1="205" y1="35" x2="178" y2="15" stroke="#059669" stroke-width="1.8"/><line x1="205" y1="35" x2="225" y2="2" stroke="#db2777" stroke-width="2.2"/><text x="230" y="16" font-size="11" font-weight="600" fill="#db2777">E_net</text><text x="255" y="20" font-size="10" fill="#059669">2kp cosθ / r³</text></svg>`
        }
      ]
    },
    {
      heading: '10. Conductors, Earthing, Parallel Plates & Electrostatic Pressure',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Electrostatic Properties of Conductors:</strong></p>
        <ul>
          <li>Free electrons redistribute instantaneously in an external field until \\(E_{\\text{inside}} = 0\\) (in bulk material).</li>
          <li>Surface of a conductor is an <strong>equipotential surface</strong>; \\(\\vec{E}\\) just outside is always perpendicular to the surface: \\(E_{\\text{vicinity}} = \\frac{\\sigma}{\\varepsilon_0}\\).</li>
          <li>Charge density on an irregular conductor is inversely proportional to local radius of curvature: \\(\\sigma \\propto \\frac{1}{r}\\) (sharp points have high \\(\\sigma\\)).</li>
          <li><strong>Earthing:</strong> Grounding any conductor sets its potential \\(V = 0\\). Connecting two conductors with a conducting wire equalizes their potentials (\\(V_A = V_B\\)).</li>
        </ul>
        <p><strong>Parallel Conducting Plates (Close to each other):</strong></p>
        <ul>
          <li>Charges on facing inner surfaces are always <strong>equal and opposite</strong> (\\(+q, -q\\)) because \\(E = 0\\) inside the metal thickness.</li>
          <li>Charges on the two outermost surfaces are always equal: \\(Q_{\\text{outer}} = \\frac{Q_{\\text{total}}}{2}\\).</li>
          <li>Electric field between two plates depends only on the facing inner charge: \\(E_{\\text{between}} = \\frac{\\sigma_{\\text{inner}}}{\\varepsilon_0}\\).</li>
        </ul>
        <p><strong>Electrostatic Pressure on Charged Conductor Surface:</strong></p>
        <div class="formula-callout">$$P_{\\text{electrostatic}} = \\frac{\\sigma^2}{2\\varepsilon_0} = \\frac{1}{2}\\varepsilon_0 E^2 \\quad (\\text{always radially outward})$$</div>
      `,
      diagrams: [
        {
          caption: 'Parallel plate outer/inner charge distribution & V vs x graph (Book p. 56–57)',
          page: 64,
          box: [320, 125, 610, 465],
          fallbackSvg: `<svg viewBox="0 0 340 150" xmlns="http://www.w3.org/2000/svg"><rect x="95" y="20" width="22" height="58" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><rect x="175" y="20" width="22" height="58" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><text x="84" y="16" font-size="10.5">4Q</text><text x="122" y="16" font-size="10.5">+Q</text><text x="160" y="16" font-size="10.5">-Q</text><text x="195" y="16" font-size="10.5">+4Q</text><line x1="25" y1="138" x2="310" y2="138" stroke="#64748b" stroke-width="1.2"/><line x1="25" y1="138" x2="25" y2="85" stroke="#64748b" stroke-width="1.2"/><polyline points="25,126 95,100 117,100 175,112 197,112 295,134" fill="none" stroke="#db2777" stroke-width="2"/><text x="15" y="96" font-size="10">V</text><text x="312" y="141" font-size="10">x</text></svg>`
        }
      ]
    }
  ],
  questions: [
    {
      qNo: 1,
      tag: 'Q.',
      questionHtml: 'Two blocks of mass \\(m\\) carrying charges \\(+q_1\\) and \\(+q_2\\) are connected by a spring of natural length \\(l_0\\) and spring constant \\(k\\) on a smooth horizontal floor. Find the elongation \\(x\\) in equilibrium.',
      diagram: {
        caption: 'Spring-mass-charge equilibrium (Book p. 1)',
        page: 8,
        box: [740, 565, 815, 820],
        fallbackSvg: `<svg viewBox="0 0 300 80" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="20" width="38" height="28" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/><text x="49" y="38" text-anchor="middle" font-size="12">m</text><text x="49" y="64" text-anchor="middle" font-size="11" fill="#2563eb">+q₁</text><path d="M68 34 L82 34 L88 22 L96 46 L104 22 L112 46 L120 22 L128 46 L136 22 L144 46 L152 22 L160 46 L166 34 L196 34" fill="none" stroke="#0284c7" stroke-width="1.6"/><text x="132" y="64" text-anchor="middle" font-size="11">k, l₀</text><rect x="196" y="20" width="38" height="28" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/><text x="215" y="38" text-anchor="middle" font-size="12">m</text><text x="215" y="64" text-anchor="middle" font-size="11" fill="#2563eb">+q₂</text></svg>`
      },
      answer: '\\(kx = \\frac{kq_1 q_2}{(l_0 + x)^2}\\)',
      solutionHtml: '<p>In equilibrium, the outward Coulomb repulsion balances the inward spring restoring force:</p><p>$$kx = \\frac{k_e q_1 q_2}{(l_0 + x)^2}$$</p><p>Substitute numerical values and solve the resulting cubic/quadratic equation for elongation \\(x\\).</p>'
    },
    {
      qNo: 2,
      tag: 'Q.',
      questionHtml: 'A block \\((m, +q_1)\\) rests on the ground while a charge \\(-q_2\\) is held fixed at height \\(h\\) vertically above it. What is the minimum value of \\(q_2\\) so that the block lifts off?',
      diagram: {
        caption: 'Lift-off due to vertical electrostatic attraction (Book p. 2)',
        page: 9,
        box: [105, 195, 195, 385],
        fallbackSvg: `<svg viewBox="0 0 220 110" xmlns="http://www.w3.org/2000/svg"><line x1="30" y1="90" x2="190" y2="90" stroke="#0284c7" stroke-width="1.5"/><rect x="85" y="64" width="34" height="26" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/><text x="102" y="81" text-anchor="middle" font-size="11">m</text><text x="150" y="81" font-size="11">(m, +q₁)</text><circle cx="102" cy="22" r="4" fill="#2563eb"/><text x="112" y="25" font-size="11" fill="#2563eb">-q₂</text><line x1="65" y1="22" x2="65" y2="88" stroke="#64748b" stroke-dasharray="3 2"/><text x="52" y="58" font-size="11">h</text></svg>`
      },
      answer: '\\(q_{2,\\min} = \\frac{mgh^2}{kq_1}\\)',
      solutionHtml: '<p>For lift-off, upward electrostatic attraction must equal or exceed weight \\(mg\\) (normal reaction \\(N \\to 0\\)):</p><p>$$\\frac{kq_1 q_2}{h^2} \\ge mg \\implies q_2 \\ge \\frac{mgh^2}{kq_1}$$</p>'
    },
    {
      qNo: 3,
      tag: 'Q.',
      questionHtml: 'Two spheres \\((m, +q)\\) and \\((2m, -q)\\) are suspended vertically by two strings with separation \\(r\\) between them. Find the value of \\(q\\) so that tension in the lower string becomes zero.',
      answer: '\\(q = r\\sqrt{\\frac{2mg}{k}}\\)',
      solutionHtml: '<p>Taking FBD of the lower block \\((2m, -q)\\) with \\(T_2 = 0\\):</p><p>Upward electrostatic attraction equals weight \\(2mg\\):</p><p>$$\\frac{kq^2}{r^2} = 2mg \\implies q = r\\sqrt{\\frac{2mg}{k}}$$</p>'
    },
    {
      qNo: 4,
      tag: 'Q.',
      questionHtml: 'A charge \\((-q_1, m)\\) revolves in a circular path of radius \\(r\\) around a stationary positive charge \\(+q_2\\) with constant speed. Find its orbital speed \\(v\\).',
      answer: '\\(v = \\sqrt{\\frac{kq_1 q_2}{mr}}\\)',
      solutionHtml: '<p>Just like Bohr’s first postulate, electrostatic attraction provides the centripetal force:</p><p>$$F_e = \\frac{kq_1 q_2}{r^2} = \\frac{mv^2}{r} \\implies v = \\sqrt{\\frac{kq_1 q_2}{mr}}$$</p>'
    },
    {
      qNo: 5,
      tag: 'Q.',
      questionHtml: 'A block \\((m, +q)\\) lies on an incline of angle \\(\\theta\\) with friction coefficient \\(\\mu_s\\). A fixed charge \\(-Q\\) is placed at distance \\(l\\) up the incline. Find the minimum value of \\(Q\\) so that the block starts sliding up.',
      answer: '\\(Q_{\\min} = \\frac{mgl^2(\\sin\\theta + \\mu_s\\cos\\theta)}{kq}\\)',
      solutionHtml: '<p>To just start sliding up, upward electric force \\(F_e\\) must overcome both \\(mg\\sin\\theta\\) and maximum static friction \\((f_s)_{\\max} = \\mu_s mg\\cos\\theta\\):</p><p>$$\\frac{kQq}{l^2} \\ge mg\\sin\\theta + \\mu_s mg\\cos\\theta \\implies Q \\ge \\frac{mgl^2(\\sin\\theta + \\mu_s\\cos\\theta)}{kq}$$</p>'
    },
    {
      qNo: 6,
      tag: 'Q.',
      questionHtml: 'Charges \\(+4q, +2q, +3q, +q\\) are placed at the four corners of a square of side \\(l\\). Find the net force on the corner charge \\(+q\\) (located at bottom-left, with \\(+4q\\) top-left, \\(+2q\\) diagonally opposite, \\(+3q\\) bottom-right).',
      diagram: {
        caption: 'Square corner forces — 3F, 4F, and diagonal F\' (Book p. 3)',
        page: 10,
        box: [730, 140, 895, 485],
        fallbackSvg: `<svg viewBox="0 0 240 165" xmlns="http://www.w3.org/2000/svg"><rect x="65" y="25" width="90" height="90" fill="none" stroke="#0284c7" stroke-width="1.6"/><line x1="65" y1="115" x2="155" y2="25" stroke="#db2777" stroke-width="1.5"/><text x="45" y="24" font-size="11">+4q</text><text x="160" y="24" font-size="11">+2q</text><text x="160" y="122" font-size="11">+3q</text><text x="72" y="110" font-size="11">+q</text><line x1="65" y1="115" x2="30" y2="115" stroke="#db2777" stroke-width="2"/><text x="18" y="118" font-size="10.5" fill="#db2777">3F</text><line x1="65" y1="115" x2="65" y2="150" stroke="#db2777" stroke-width="2"/><text x="58" y="162" font-size="10.5" fill="#db2777">4F</text><line x1="65" y1="115" x2="40" y2="140" stroke="#db2777" stroke-width="2"/><text x="20" y="148" font-size="10.5" fill="#db2777">F'=F</text></svg>`
      },
      answer: '\\(\\vec{F}_{\\text{net}} = \\frac{kq^2}{l^2}\\left[-\\left(3 + \\frac{1}{\\sqrt{2}}\\right)\\hat{i} - \\left(4 + \\frac{1}{\\sqrt{2}}\\right)\\hat{j}\\right]\\)',
      solutionHtml: '<p>Let \\(F = \\frac{kq^2}{l^2}\\). Force due to \\(+3q\\) is \\(3F(-\\hat{i})\\), due to \\(+4q\\) is \\(4F(-\\hat{j})\\), and due to \\(+2q\\) along diagonal \\(l\\sqrt{2}\\) is \\(F\' = \\frac{2kq^2}{(l\\sqrt{2})^2} = F\\) at \\(45^\\circ\\) below \\(-x\\) axis.</p><p><strong>Trap Alert:</strong> Resultant of \\(3F\\) and \\(4F\\) is \\(5F\\) at \\(53^\\circ\\) (not along \\(45^\\circ\\)!), so you CANNOT just add \\(5F + F = 6F\\)! Add components vectorially:</p><p>$$\\vec{F}_{\\text{net}} = -3F\\hat{i} - 4F\\hat{j} - \\frac{F}{\\sqrt{2}}\\hat{i} - \\frac{F}{\\sqrt{2}}\\hat{j}$$</p>'
    },
    {
      qNo: 7,
      tag: 'Q.',
      questionHtml: 'Find the net force on \\(+Q\\) placed at the centre of a regular hexagon of side \\(l\\) whose 5 vertices carry \\(+q\\) each and 1 vertex is empty.',
      answer: '\\(F_{\\text{net}} = \\frac{kQq}{l^2}\\) (towards the empty vertex)',
      solutionHtml: '<p><strong>#SKC Setting Method:</strong> Place \\(+q\\) and \\(-q\\) at the empty vertex. All six \\(+q\\) charges cancel out by hexagonal symmetry (\\(F = 0\\)). Only the extra \\(-q\\) remains, attracting \\(+Q\\) toward the empty vertex with force \\(F = \\frac{kQq}{l^2}\\).</p>'
    },
    {
      qNo: 8,
      tag: 'Q.',
      questionHtml: 'From a uniform ring of charge \\(Q\\) and radius \\(R\\), a small element \\(dl\\) is removed. Find the net electric field at the centre \\(O\\) (and force if \\(+Q_0\\) is placed at \\(O\\)).',
      answer: '\\(E_{\\text{net}} = \\frac{kQ\\,dl}{2\\pi R^3}\\) (towards the gap)',
      solutionHtml: '<p>By symmetry, all remaining opposite elements cancel except the element diametrically opposite to the removed \\(dl\\). Charge on \\(dl\\) is \\(dq = \\frac{Q}{2\\pi R}dl\\).</p><p>$$E_{\\text{net}} = \\frac{k\\,dq}{R^2} = \\frac{kQ\\,dl}{2\\pi R^3}$$</p>'
    },
    {
      qNo: 9,
      tag: 'Q.',
      questionHtml: 'A thin wire ring of radius \\(R\\), cross-section area \\(A\\), Young’s modulus \\(Y\\), and uniform charge \\(Q\\) has a point charge \\(q_0\\) placed at its centre. Find the tension \\(T\\) developed in the ring and the increase in radius \\(\\Delta R\\).',
      diagram: {
        caption: 'Charged ring tension FBD (Book p. 5)',
        page: 12,
        box: [560, 145, 765, 480],
        fallbackSvg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg"><path d="M 40 70 Q 140 20 240 70" fill="none" stroke="#2563eb" stroke-width="2.5"/><line x1="140" y1="45" x2="140" y2="15" stroke="#db2777" stroke-width="2"/><text x="148" y="25" font-size="11" fill="#db2777">dFe</text><line x1="40" y1="70" x2="18" y2="85" stroke="#059669" stroke-width="2"/><text x="10" y="96" font-size="11" fill="#059669">T</text><line x1="240" y1="70" x2="262" y2="85" stroke="#059669" stroke-width="2"/><text x="260" y="96" font-size="11" fill="#059669">T</text><text x="140" y="95" text-anchor="middle" font-size="11">2T sin(dθ/2) = dFe</text></svg>`
      },
      answer: '\\(T = \\frac{kQq_0}{2\\pi R^2},\\; \\Delta R = \\frac{kQq_0}{2\\pi R A Y}\\)',
      solutionHtml: '<p>Consider small arc \\(dx = R\\,d\\theta\\) carrying \\(dq = \\lambda\\,dx\\). Radial balance gives \\(2T\\sin(d\\theta/2) = \\frac{k\\,dq\\,q_0}{R^2}\\).</p><p>Using \\(\\sin(d\\theta/2) \\approx d\\theta/2 = \\frac{dx}{2R}\\):</p><p>$$T\\frac{dx}{R} = \\frac{k\\lambda\\,dx\\,q_0}{R^2} \\implies T = \\frac{k\\lambda q_0}{R} = \\frac{Qq_0}{8\\pi^2\\varepsilon_0 R^2}$$</p><p>From Hooke’s law \\(\\frac{T}{A} = Y\\frac{\\Delta(2\\pi R)}{2\\pi R} = Y\\frac{\\Delta R}{R}\\), we get \\(\\Delta R = \\frac{TR}{AY}\\).</p>'
    },
    {
      qNo: 10,
      tag: 'Q.',
      questionHtml: 'Find the null point (where \\(E_{\\text{net}} = 0\\)) for: (a) \\(+q\\) and \\(+4q\\) separated by \\(l\\); (b) \\(+4q\\) and \\(-9q\\) separated by \\(l\\).',
      answer: '(a) \\(x = l/3\\) from \\(+q\\) (between charges); (b) \\(x = 2l\\) to the left of \\(+4q\\)',
      solutionHtml: '<p>(a) Like charges: null point lies between them, closer to smaller \\(|q|\\): \\(\\frac{kq}{x^2} = \\frac{k(4q)}{(l-x)^2} \\implies x = l/3\\).</p><p>(b) Opposite charges ("Ladka-Ladki ke beech mein kabhi nahi aana"): lies outside, closer to smaller \\(|+4q|\\): \\(\\frac{4}{x^2} = \\frac{9}{(x+l)^2} \\implies \\frac{2}{x} = \\frac{3}{x+l} \\implies x = 2l\\).</p>'
    },
    {
      qNo: 11,
      tag: 'Q.',
      questionHtml: 'Two charges \\(+q\\) are fixed at \\((\\pm l, 0)\\). A charge \\(+Q_0\\) (mass \\(m\\)) at \\((0,0)\\) is slightly displaced along the \\(x\\)-axis, and a charge \\(-Q\\) (mass \\(m\\)) at \\((0,0)\\) is slightly displaced along the \\(y\\)-axis. Find the SHM time period in each case.',
      answer: 'Along \\(x\\): \\(T = 2\\pi\\sqrt{\\frac{\\pi\\varepsilon_0 m l^3}{Qq}}\\); Along \\(y\\): \\(T = 2\\pi\\sqrt{\\frac{m l^3}{2kqQ}}\\)',
      solutionHtml: '<p><strong>Case 1 (Axial displacement \\(x \\ll l\\)):</strong> \\(F_{\\text{net}} = \\frac{kQq}{(l+x)^2} - \\frac{kQq}{(l-x)^2} = -\\frac{4kQq\\,l\\,x}{(l^2-x^2)^2} \\approx -\\frac{4kQq}{l^3}x = -\\frac{Qq}{\\pi\\varepsilon_0 l^3}x\\).</p><p><strong>Case 2 (Transverse displacement \\(y \\ll l\\)):</strong> \\(F_{\\text{net}} = -2F\\cos\\theta = -\\frac{2kQq\\,y}{(l^2+y^2)^{3/2}} \\approx -\\frac{2kQq}{l^3}y\\).</p>'
    },
    {
      qNo: 12,
      tag: 'Irodov',
      questionHtml: 'Two small identical balls of mass \\(m\\) are suspended by threads of length \\(l\\) from a common point. Charge leaks off each ball at a constant rate \\(dq/dt\\) such that their approach velocity varies as \\(v = \\frac{a}{\\sqrt{x}}\\), where \\(x \\ll l\\) is their separation. Find the constant rate of charge leakage \\(\\left|\\frac{dq}{dt}\\right|\\). (Irodov Q. 3)',
      answer: '\\(\\left|\\frac{dq}{dt}\\right| = \\frac{3a}{2}\\sqrt{\\frac{2\\pi\\varepsilon_0 mg}{l}}\\)',
      solutionHtml: '<p>From equilibrium \\(\\tan\\theta = \\frac{F_e}{mg} = \\frac{kq^2}{x^2 mg}\\) and small-angle geometry \\(\\tan\\theta \\approx \\sin\\theta = \\frac{x}{2l}\\):</p><p>$$\\frac{q^2}{4\\pi\\varepsilon_0 x^2 mg} = \\frac{x}{2l} \\implies q = x^{3/2}\\sqrt{\\frac{2\\pi\\varepsilon_0 mg}{l}}$$</p><p>Differentiating w.r.t. time \\(t\\): \\(\\frac{dq}{dt} = \\frac{3}{2}\\sqrt{x}\\frac{dx}{dt}\\sqrt{\\frac{2\\pi\\varepsilon_0 mg}{l}}\\). Substituting relative approach speed \\(\\left|\\frac{dx}{dt}\\right| = \\frac{a}{\\sqrt{x}}\\), \\(\\sqrt{x}\\) cancels cleanly to give \\(\\left|\\frac{dq}{dt}\\right| = \\frac{3a}{2}\\sqrt{\\frac{2\\pi\\varepsilon_0 mg}{l}}\\).</p>'
    },
    {
      qNo: 13,
      tag: 'Q.',
      questionHtml: 'Three identical charges \\(+q\\) are placed at the vertices of an equilateral triangle of side \\(a\\), and four charges \\(+q\\) at the corners of a square of side \\(a\\). Find the electric field at height \\(h = a\\) above the triangle centroid, and at \\(h = a/\\sqrt{2}\\) above the square centre.',
      answer: 'Triangle: \\(E = \\frac{9\\sqrt{3}\\,kq}{16a^2}\\); Square: \\(E = \\frac{2\\sqrt{2}\\,kq}{a^2}\\)',
      solutionHtml: '<p><strong>Triangle:</strong> Centroid distance \\(OC = \\frac{a}{\\sqrt{3}}\\), slant distance \\(r = \\sqrt{a^2 + a^2/3} = \\frac{2a}{\\sqrt{3}}\\), \\(\\tan\\theta = \\sqrt{3} \\implies \\theta = 60^\\circ\\). Horizontal components cancel; \\(E_A = 3E\\sin 60^\\circ = \\frac{3\\sqrt{3}}{2}\\frac{kq}{4a^2/3}\\).</p><p><strong>Square:</strong> Centre-to-corner \\(x = \\frac{a}{\\sqrt{2}} = h \\implies \\theta = 45^\\circ\\), \\(r = a\\). \\(E_A = 4E\\sin 45^\\circ = 4\\frac{kq}{a^2}\\frac{1}{\\sqrt{2}}\\).</p><p><strong>Ring Equivalence Hack (p. 63):</strong> Treat \\(N\\) symmetric charges as a ring of total charge \\(Nq\\) and radius \\(R_{\\text{circum}} = x\\), giving \\(E = \\frac{k(Nq)h}{(x^2+h^2)^{3/2}}\\) directly!</p>'
    },
    {
      qNo: 14,
      tag: 'Q.',
      questionHtml: 'Find the net electric field at the centre \\(O\\) of a clock-face ring where 12 charges \\(+q, +2q, +3q, \\dots, +12q\\) are placed at hours \\(1, 2, 3, \\dots, 12\\) respectively on a circle of radius \\(r\\).',
      diagram: {
        caption: 'Clock-face 12-charge symmetry problem (Book p. 11)',
        page: 18,
        box: [615, 105, 890, 480],
        fallbackSvg: `<svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg"><circle cx="110" cy="110" r="78" fill="none" stroke="#0284c7" stroke-width="1.6"/><circle cx="110" cy="110" r="3" fill="#0284c7"/><text x="110" y="24" text-anchor="middle" font-size="10">+12q</text><text x="154" y="36" text-anchor="middle" font-size="10">+q</text><text x="186" y="68" text-anchor="middle" font-size="10">+2q</text><text x="200" y="114" text-anchor="middle" font-size="10">+3q</text><text x="186" y="158" text-anchor="middle" font-size="10">+4q</text><text x="154" y="190" text-anchor="middle" font-size="10">+5q</text><text x="110" y="203" text-anchor="middle" font-size="10">+6q</text><text x="66" y="190" text-anchor="middle" font-size="10">+7q</text><text x="34" y="158" text-anchor="middle" font-size="10">+8q</text><text x="20" y="114" text-anchor="middle" font-size="10">+9q</text><text x="34" y="68" text-anchor="middle" font-size="10">+10q</text><text x="66" y="36" text-anchor="middle" font-size="10">+11q</text></svg>`
      },
      answer: '\\(\\vec{E}_{\\text{net}} = (12E + 6\\sqrt{3}E)\\hat{i} - 6E\\hat{j}\\), with angle \\(\\tan\\alpha = 2 - \\sqrt{3}\\) below \\(+x\\)-axis (\\(\\alpha = 15^\\circ\\), pointing toward 3:30)',
      solutionHtml: '<p>Pair diametrically opposite charges along each diameter (let \\(E = kq/r^2\\)): every larger charge exceeds its opposite by \\(6q\\). Thus \\((9q, 3q)\\) gives \\(6E\\) along 3 o’clock (\\(+x\\)); \\((12q, 6q)\\) gives \\(6E\\) along 6 o’clock (\\(-y\\)); \\((8q, 2q)\\) & \\((7q, q)\\) give \\(6E\\) at \\(+30^\\circ, +60^\\circ\\); \\((10q, 4q)\\) & \\((11q, 5q)\\) give \\(6E\\) at \\(-30^\\circ, -60^\\circ\\).</p><p>Summing components: \\(E_x = 6E(1 + 2\\cos 30^\\circ + 2\\cos 60^\\circ) = 6E(2 + \\sqrt{3}) = (12 + 6\\sqrt{3})E\\), and \\(E_y = -6E\\). Hence \\(\\tan\\alpha = \\frac{6E}{6E(2+\\sqrt{3})} = 2 - \\sqrt{3}\\).</p>'
    },
    {
      qNo: 15,
      tag: 'Q.',
      questionHtml: 'Find the force applied by an infinite charged wire (linear density \\(\\lambda\\)) on a perpendicular rod of length \\(L\\) and uniform charge \\(Q\\) whose near end is at distance \\(a\\) from the wire.',
      answer: '\\(F = \\frac{2k\\lambda Q}{L}\\ln\\left(\\frac{a+L}{a}\\right)\\)',
      solutionHtml: '<p>Take element \\(dx\\) at distance \\(x\\) carrying \\(dq = \\frac{Q}{L}dx\\). Electric field of \\(\\infty\\) wire is \\(E = \\frac{2k\\lambda}{x}\\).</p><p>$$F = \\int_a^{a+L} \\frac{Q}{L}dx \\cdot \\frac{2k\\lambda}{x} = \\frac{2k\\lambda Q}{L}\\ln\\left(\\frac{a+L}{a}\\right)$$</p>'
    },
    {
      qNo: 16,
      tag: 'Q.',
      questionHtml: 'Find the force between a uniform charged ring \\((Q, R)\\) and a semi-infinite charged line \\((\\lambda)\\) starting from the centre of the ring along its axis.',
      answer: '\\(F = \\frac{\\lambda k Q}{R}\\)',
      solutionHtml: '<p>Take element \\(dq = \\lambda\\,dx\\) on the semi-infinite wire at distance \\(x\\) from ring centre:</p><p>$$F = \\int_0^\\infty \\lambda\\,dx \\cdot \\frac{kQx}{(R^2+x^2)^{3/2}}$$</p><p>Substitute \\(t = R^2+x^2 \\implies x\\,dx = \\frac{1}{2}dt\\): \\(F = \\left[-\\frac{\\lambda kQ}{\\sqrt{R^2+x^2}}\\right]_0^\\infty = \\frac{\\lambda kQ}{R}\\).</p>'
    },
    {
      qNo: 17,
      tag: 'Q.',
      questionHtml: 'A particle \\((+q, m)\\) is released from the top of a smooth hemisphere of radius \\(R\\) in a uniform horizontal electric field \\(E\\). Find the condition/equation for the angle \\(\\theta\\) (from vertical) where it loses contact.',
      diagram: {
        caption: 'Hemisphere contact loss in horizontal E field (Book p. 14)',
        page: 21,
        box: [680, 175, 895, 420],
        fallbackSvg: `<svg viewBox="0 0 260 130" xmlns="http://www.w3.org/2000/svg"><path d="M 50 110 A 80 80 0 0 1 210 110" fill="none" stroke="#db2777" stroke-width="2" stroke-dasharray="4 2"/><line x1="130" y1="110" x2="178" y2="45" stroke="#db2777" stroke-dasharray="3 2"/><circle cx="178" cy="45" r="4" fill="#2563eb"/><line x1="178" y1="45" x2="225" y2="45" stroke="#059669" stroke-width="1.8"/><text x="228" y="48" font-size="11" fill="#059669">qE</text><line x1="178" y1="45" x2="178" y2="95" stroke="#e11d48" stroke-width="1.8"/><text x="182" y="96" font-size="11" fill="#e11d48">mg</text><text x="140" y="82" font-size="11">θ</text></svg>`
      },
      answer: '\\(mg\\cos\\theta - qE\\sin\\theta = \\frac{mv_f^2}{R}\\) with \\(mgR(1-\\cos\\theta) + qER\\sin\\theta = \\frac{1}{2}mv_f^2\\)',
      solutionHtml: '<p>Apply Work-Energy Theorem from top to angle \\(\\theta\\): \\(mgR(1-\\cos\\theta) + qER\\sin\\theta = \\frac{1}{2}mv_f^2\\).</p><p>Radial equation with Normal \\(N = 0\\) at breakaway: \\(mg\\cos\\theta - qE\\sin\\theta = \\frac{mv_f^2}{R}\\). Eliminate \\(v_f^2\\) to get \\(3mg\\cos\\theta - 3qE\\sin\\theta = 2mg\\).</p>'
    },
    {
      qNo: 18,
      tag: 'Q.',
      questionHtml: 'From an infinite charged sheet \\((+\\sigma)\\), a circular disc of radius \\(R\\) is removed. Find the electric field at an axial point \\(A\\) at distance \\(R/\\sqrt{3}\\) from the centre of the hole.',
      answer: '\\(E_A = \\frac{\\sigma}{4\\varepsilon_0}\\)',
      solutionHtml: '<p>Treat the sheet with hole as: <strong>Full sheet \\((+\\sigma)\\) + Disc \\((-\\sigma)\\)</strong>.</p><p>Here \\(\\tan\\theta = \\frac{R}{R/\\sqrt{3}} = \\sqrt{3} \\implies \\theta = 60^\\circ\\). Thus:</p><p>$$E_A = \\frac{\\sigma}{2\\varepsilon_0} - \\frac{\\sigma}{2\\varepsilon_0}(1 - \\cos 60^\\circ) = \\frac{\\sigma}{2\\varepsilon_0}\\cos 60^\\circ = \\frac{\\sigma}{4\\varepsilon_0}$$</p>'
    },
    {
      qNo: 19,
      tag: 'Q.',
      questionHtml: 'Two concentric rings of radii \\(a\\) and \\(b\\) carry charges \\(+q\\) and \\(-(2/5)^{-3/2}q\\) respectively. Find \\(b/a\\) if a test charge on the axis at \\(z = a\\) is in equilibrium.',
      answer: '\\(\\frac{b}{a} = 2\\)',
      solutionHtml: '<p>Equating electric field magnitudes at \\(x = a\\): \\(\\frac{kq\\cdot a}{(a^2+a^2)^{3/2}} = \\frac{k(2/5)^{-3/2}q\\cdot a}{(b^2+a^2)^{3/2}}\\).</p><p>Simplifying: \\((2a^2)^{3/2} = (2/5)^{3/2}(b^2+a^2)^{3/2} \\implies 2a^2 = \\frac{2}{5}(b^2+a^2) \\implies b^2 = 4a^2 \\implies b/a = 2\\).</p>'
    },
    {
      qNo: 20,
      tag: 'Q.',
      questionHtml: 'Find electric flux through the rectangle \\(ABCD\\) (sides \\(l\\) along \\(x\\), \\(b\\) along \\(y\\) in \\(xy\\)-plane) if: (a) \\(\\vec{E} = 10x\\,\\hat{k}\\); (b) \\(\\vec{E} = 5\\hat{i} + 10\\hat{j} + 10x\\hat{k}\\); (c) \\(\\vec{E} = 3x^2y\\hat{i} + 4y^3x\\hat{j} + 3x^2\\hat{k}\\).',
      answer: '(a) \\(5bl^2\\); (b) \\(5bl^2\\); (c) \\(bl^3\\)',
      solutionHtml: '<p>Area vector is \\(d\\vec{A} = (b\\,dx)\\hat{k}\\), so \\(\\hat{i}\\) and \\(\\hat{j}\\) components contribute zero flux!</p><p>(a) & (b): \\(\\Phi = \\int_0^l 10x\\cdot b\\,dx = 5bl^2\\).</p><p>(c): \\(\\Phi = \\int_0^l 3x^2\\cdot b\\,dx = bl^3\\).</p>'
    },
    {
      qNo: 21,
      tag: 'Q.',
      questionHtml: 'A point charge \\(q\\) is placed at one corner of a cube of side \\(L\\). Find: (a) flux through the whole cube; (b) flux through each of the 3 faces touching \\(q\\); (c) flux through each of the 3 opposite faces.',
      answer: '(a) \\(\\frac{q}{8\\varepsilon_0}\\); (b) \\(0\\); (c) \\(\\frac{q}{24\\varepsilon_0}\\)',
      solutionHtml: '<p>Place 8 identical cubes around the corner to enclose \\(q\\) symmetrically. Total flux through 8 cubes = \\(q/\\varepsilon_0\\), so 1 cube gets \\(\\frac{q}{8\\varepsilon_0}\\).</p><p>For the 3 faces meeting at \\(q\\), \\(\\vec{E}\\) grazes parallel to the faces (\\(\\theta = 90^\\circ\\)) so flux = \\(0\\). Remaining 3 opposite faces share \\(\\frac{q}{8\\varepsilon_0}\\) equally: \\(\\frac{q}{24\\varepsilon_0}\\) each.</p>'
    },
    {
      qNo: 22,
      tag: 'Q.',
      questionHtml: 'Inside a cylinder of radius \\(R\\) and height \\(2R\\sqrt{3}\\), a charge \\(q\\) is placed on the axis at distance \\(R\\sqrt{3}\\) from both flat circular ends. Find the flux through each circular face and through the curved surface area.',
      diagram: {
        caption: 'Point charge inside cylinder solid-angle flux (Book p. 26)',
        page: 33,
        box: [185, 535, 395, 760],
        fallbackSvg: `<svg viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg"><ellipse cx="110" cy="25" rx="45" ry="12" fill="none" stroke="#0284c7" stroke-width="1.6"/><ellipse cx="110" cy="115" rx="45" ry="12" fill="none" stroke="#0284c7" stroke-width="1.6"/><line x1="65" y1="25" x2="65" y2="115" stroke="#0284c7" stroke-width="1.6"/><line x1="155" y1="25" x2="155" y2="115" stroke="#0284c7" stroke-width="1.6"/><circle cx="110" cy="70" r="3.5" fill="#db2777"/><text x="118" y="73" font-size="11">q</text><line x1="110" y1="70" x2="65" y2="25" stroke="#db2777" stroke-dasharray="3 2"/><line x1="110" y1="70" x2="155" y2="25" stroke="#db2777" stroke-dasharray="3 2"/><text x="165" y="74" font-size="10.5">2R√3</text></svg>`
      },
      answer: '\\(\\Phi_{\\text{top}} = \\Phi_{\\text{bottom}} = \\frac{q}{2\\varepsilon_0}\\left(1 - \\frac{\\sqrt{3}}{2}\\right)\\); \\(\\Phi_{\\text{curved}} = \\frac{\\sqrt{3}\\,q}{2\\varepsilon_0}\\)',
      solutionHtml: '<p>Half-angle subtended at top/bottom disc: \\(\\tan\\theta = \\frac{R}{R\\sqrt{3}} = \\frac{1}{\\sqrt{3}} \\implies \\theta = 30^\\circ\\).</p><p>So \\(\\Phi_1 = \\Phi_2 = \\frac{q}{2\\varepsilon_0}(1 - \\cos 30^\\circ)\\). By Gauss’s law, \\(\\Phi_{\\text{curved}} = \\frac{q}{\\varepsilon_0} - (\\Phi_1 + \\Phi_2) = \\frac{q}{\\varepsilon_0}\\cos 30^\\circ = \\frac{\\sqrt{3}q}{2\\varepsilon_0}\\).</p>'
    },
    {
      qNo: 23,
      tag: 'Q.',
      questionHtml: 'A solid sphere of radius \\(R\\) has non-uniform volume charge density \\(\\rho = \\rho_0 r\\) (\\(r \\le R\\)). Find: (1) Total charge \\(Q\\); (2) Charge inside \\(r = R/2\\); (3) \\(E\\) outside; (4) \\(E\\) inside at \\(r = R/2\\).',
      answer: '(1) \\(\\pi\\rho_0 R^4\\); (2) \\(\\frac{\\pi\\rho_0 R^4}{16}\\); (3) \\(\\frac{\\rho_0 R^4}{4\\varepsilon_0 r^2}\\); (4) \\(\\frac{\\rho_0 R^2}{16\\varepsilon_0}\\)',
      solutionHtml: '<p>Use thin spherical shell element \\(dV = 4\\pi r^2\\,dr\\):</p><p>$$Q = \\int_0^R (\\rho_0 r)(4\\pi r^2\\,dr) = \\pi\\rho_0 R^4$$</p><p>At \\(r = R/2\\): \\(q_{\\text{in}} = \\int_0^{R/2} \\rho_0 r \\cdot 4\\pi r^2\\,dr = \\frac{\\pi\\rho_0 R^4}{16}\\). Then \\(E(4\\pi (R/2)^2) = \\frac{q_{\\text{in}}}{\\varepsilon_0} \\implies E = \\frac{\\rho_0 R^2}{16\\varepsilon_0}\\).</p>'
    },
    {
      qNo: 24,
      tag: 'Q.',
      questionHtml: 'A system consists of a uniformly charged sphere of radius \\(R\\) (charge \\(Q\\)) surrounded by a medium of charge density \\(\\rho = \\alpha/r\\). Find \\(Q\\) so that electric field outside (\\(r > R\\)) is independent of \\(r\\).',
      answer: '\\(Q = 2\\pi\\alpha R^2\\), giving \\(E = \\frac{\\alpha}{2\\varepsilon_0}\\)',
      solutionHtml: '<p>By Gauss’s law at radius \\(r > R\\): \\(E(4\\pi r^2) = \\frac{1}{\\varepsilon_0}\\left[Q + \\int_R^r \\frac{\\alpha}{r}(4\\pi r^2\\,dr)\\right] = \\frac{Q + 2\\pi\\alpha(r^2 - R^2)}{\\varepsilon_0}\\).</p><p>For \\(E\\) to be independent of \\(r\\), the constant term \\(Q - 2\\pi\\alpha R^2 = 0 \\implies Q = 2\\pi\\alpha R^2\\).</p>'
    },
    {
      qNo: 25,
      tag: 'Q.',
      questionHtml: 'A narrow tunnel is drilled through a uniform solid sphere \\((\\rho, R)\\) (along a diameter OR along a chord). A charge \\(-q\\) (mass \\(m\\)) is displaced slightly from the midpoint of the tunnel and released. Find the time period of oscillation.',
      answer: '\\(T = 2\\pi\\sqrt{\\frac{3\\varepsilon_0 m}{q\\rho}}\\) (same for both diametric and chord tunnels!)',
      solutionHtml: '<p>Inside a uniform sphere, \\(\\vec{E} = \\frac{\\rho\\vec{r}}{3\\varepsilon_0}\\). Force on \\(-q\\) is \\(\\vec{F} = -\\frac{q\\rho}{3\\varepsilon_0}\\vec{r}\\). Along any chord tunnel at distance \\(x\\) from midpoint, the tangential restoring component is \\(F_{\\text{tunnel}} = -\\frac{q\\rho}{3\\varepsilon_0}x = -kx\\).</p><p>Hence \\(T = 2\\pi\\sqrt{\\frac{m}{k}} = 2\\pi\\sqrt{\\frac{3\\varepsilon_0 m}{q\\rho}}\\).</p>'
    },
    {
      qNo: 26,
      tag: 'Thanos',
      questionHtml: 'A charge \\(q_1\\) is fixed, and another charge \\((q_2, m)\\) is projected directly toward \\(q_1\\) from \\(\\infty\\) with speed \\(v_0\\). Also find \\(r_{\\min}\\) if \\(q_1\\) (mass \\(m\\)) is free to move instead of fixed!',
      answer: 'Fixed \\(q_1\\): \\(r_{\\min} = \\frac{2kq_1 q_2}{mv_0^2}\\); Free \\(q_1\\): \\(r_{\\min} = \\frac{4kq_1 q_2}{mv_0^2}\\)',
      solutionHtml: '<p><strong>Thanos Mechanical Energy Conservation:</strong> \\(K_i + U_i = K_f + U_f\\).</p><p><strong>Fixed \\(q_1\\):</strong> \\(\\frac{1}{2}mv_0^2 + 0 = 0 + \\frac{kq_1 q_2}{r_{\\min}} \\implies r_{\\min} = \\frac{2kq_1 q_2}{mv_0^2}\\).</p><p><strong>Free \\(q_1\\):</strong> At minimum separation, both have equal velocity \\(v = v_0/2\\) by momentum conservation. Thus \\(\\frac{1}{2}mv_0^2 = 2\\left(\\frac{1}{2}m(v_0/2)^2\\right) + \\frac{kq_1 q_2}{r_{\\min}} \\implies r_{\\min} = \\frac{4kq_1 q_2}{mv_0^2}\\).</p>'
    },
    {
      qNo: 27,
      tag: 'Thanos',
      questionHtml: 'A fixed charge \\(+q_1\\) is at origin \\(O\\). Charge \\((+q_2, m)\\) is projected from \\(\\infty\\) with speed \\(v_0\\) along a line with impact parameter \\(d\\) (perpendicular distance from \\(O\\)). Set up the equations to find minimum separation \\(r_{\\min}\\).',
      answer: '\\(\\frac{1}{2}mv_0^2 = \\frac{1}{2}mv_f^2 + \\frac{kq_1 q_2}{r_{\\min}}\\) and \\(mv_0 d = mv_f r_{\\min}\\)',
      solutionHtml: '<p>At closest approach, \\(\\vec{v}_f \\perp \\vec{r}_{\\min}\\). Conserve both Mechanical Energy (Thanos) and Angular Momentum about fixed \\(O\\) (\\(\\tau = 0\\)):</p><p>1) \\(\\frac{1}{2}mv_0^2 = \\frac{1}{2}mv_f^2 + \\frac{kq_1 q_2}{r_{\\min}}\\)</p><p>2) \\(mv_0 d = mv_f r_{\\min} \\implies v_f = \\frac{v_0 d}{r_{\\min}}\\). Solve the quadratic for \\(r_{\\min}\\).</p>'
    },
    {
      qNo: 28,
      tag: 'SSSQ',
      questionHtml: 'Find the electric potential at centre \\(O\\) due to a flat semicircular annular sheet of inner radius \\(R\\), outer radius \\(2R\\), and uniform surface charge density \\(+\\sigma\\).',
      diagram: {
        caption: 'Semicircular annular disc potential at O (Book p. 36)',
        page: 43,
        box: [500, 565, 635, 845],
        fallbackSvg: `<svg viewBox="0 0 240 120" xmlns="http://www.w3.org/2000/svg"><path d="M 30 95 A 90 90 0 0 1 210 95 L 165 95 A 45 45 0 0 0 75 95 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/><path d="M 55 95 A 65 65 0 0 1 185 95" fill="none" stroke="#e11d48" stroke-width="5"/><circle cx="120" cy="95" r="3.5" fill="#0284c7"/><text x="120" y="112" text-anchor="middle" font-size="11">O (R to 2R, +σ)</text></svg>`
      },
      answer: '\\(V_O = k\\sigma\\pi R = \\frac{\\sigma R}{4\\varepsilon_0}\\)',
      solutionHtml: '<p>Take a semicircular strip of radius \\(r\\) and thickness \\(dr\\). Area \\(dA = \\pi r\\,dr\\), so \\(dq = \\sigma\\pi r\\,dr\\).</p><p>$$V_O = \\int_R^{2R} \\frac{k\\,dq}{r} = \\int_R^{2R} \\frac{k\\sigma\\pi r\\,dr}{r} = k\\sigma\\pi(2R - R) = k\\sigma\\pi R$$</p>'
    },
    {
      qNo: 29,
      tag: 'Thanos',
      questionHtml: 'A non-conducting disc of radius \\(R\\) and uniform surface charge density \\(+\\sigma\\) is placed horizontally on the ground. A particle \\((q, m)\\) with \\(q/m = \\frac{4\\varepsilon_0 g}{\\sigma}\\) is dropped from height \\(H\\) along the axis with zero initial velocity. Find \\(H\\) if the particle just reaches the centre \\(O\\) of the disc.',
      answer: '\\(H = \\frac{4R}{3}\\)',
      solutionHtml: '<p>Apply Thanos Energy Conservation between drop point \\(A\\) (height \\(H\\)) and centre \\(O\\):</p><p>$$mgH + q\\frac{\\sigma}{2\\varepsilon_0}\\left(\\sqrt{R^2+H^2} - H\\right) = 0 + q\\frac{\\sigma R}{2\\varepsilon_0}$$</p><p>Substitute \\(\\frac{q\\sigma}{2\\varepsilon_0} = 2mg\\): \\(mgH + 2mg(\\sqrt{R^2+H^2} - H) = 2mgR \\implies 2\\sqrt{R^2+H^2} = 2R + H\\). Squaring gives \\(4R^2 + 4H^2 = 4R^2 + 4RH + H^2 \\implies 3H^2 = 4RH \\implies H = \\frac{4R}{3}\\).</p>'
    },
    {
      qNo: 30,
      tag: 'Q.',
      questionHtml: 'A charge \\((-q, m)\\) is dropped from a height \\(R\\) above the surface of a fixed uniformly charged solid sphere \\((+Q, R)\\) directly into a narrow diametric tunnel. Find its speed \\(v_0\\) when it reaches the centre \\(O\\).',
      answer: '\\(v_0 = \\sqrt{\\frac{2kQq}{mR}}\\)',
      solutionHtml: '<p>Initial distance from centre is \\(r_i = 2R\\), so \\(U_i = -q\\frac{kQ}{2R}\\). At centre, \\(V_{\\text{centre}} = \\frac{3kQ}{2R}\\), so \\(U_f = -q\\frac{3kQ}{2R}\\).</p><p>By Thanos Energy Conservation: \\(0 - \\frac{kQq}{2R} = \\frac{1}{2}mv_0^2 - \\frac{3kQq}{2R} \\implies \\frac{1}{2}mv_0^2 = \\frac{kQq}{R} \\implies v_0 = \\sqrt{\\frac{2kQq}{mR}}\\).</p>'
    },
    {
      qNo: 31,
      tag: 'Q.',
      questionHtml: 'Equipotential lines of \\(10\\,\\text{V}, 20\\,\\text{V}, 30\\,\\text{V}\\) pass through \\(x = 10\\,\\text{cm}, 20\\,\\text{cm}, 30\\,\\text{cm}\\) respectively, each inclined at \\(30^\\circ\\) above the \\(+x\\)-axis. Find the magnitude and direction of the uniform electric field \\(\\vec{E}\\).',
      diagram: {
        caption: 'Inclined equipotential lines (Book p. 45)',
        page: 52,
        box: [345, 130, 475, 480],
        fallbackSvg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg"><line x1="25" y1="100" x2="265" y2="100" stroke="#0284c7" stroke-width="1.4"/><line x1="25" y1="100" x2="25" y2="12" stroke="#0284c7" stroke-width="1.4"/><line x1="40" y1="108" x2="145" y2="35" stroke="#db2777" stroke-width="1.8"/><line x1="95" y1="108" x2="200" y2="35" stroke="#db2777" stroke-width="1.8"/><line x1="150" y1="108" x2="255" y2="35" stroke="#db2777" stroke-width="1.8"/><text x="148" y="30" font-size="10.5" fill="#db2777">10V</text><text x="202" y="30" font-size="10.5" fill="#db2777">20V</text><text x="255" y="30" font-size="10.5" fill="#db2777">30V</text><text x="68" y="96" font-size="10">10</text><text x="123" y="96" font-size="10">20</text><text x="178" y="96" font-size="10">30 (cm)</text><text x="82" y="84" font-size="10">30°</text></svg>`
      },
      answer: '\\(E = 200\\,\\text{V/m}\\), at \\(120^\\circ\\) with \\(+x\\)-axis (i.e. \\(-100\\hat{i} + 100\\sqrt{3}\\hat{j}\\,\\text{V/m}\\))',
      solutionHtml: '<p>Perpendicular distance between adjacent equipotentials is \\(d = (10\\,\\text{cm})\\sin 30^\\circ = 5\\,\\text{cm} = 0.05\\,\\text{m}\\).</p><p>Magnitude: \\(E = \\frac{\\Delta V}{d} = \\frac{10}{0.05} = 200\\,\\text{V/m}\\). Electric field points perpendicular to equipotentials from High Potential (\\(30\\,\\text{V}\\)) to Low Potential (\\(10\\,\\text{V}\\)), which is \\(90^\\circ + 30^\\circ = 120^\\circ\\) from \\(+x\\) axis.</p>'
    },
    {
      qNo: 32,
      tag: 'Q.',
      questionHtml: 'Find the force between two short dipoles \\(\\vec{p}_1\\) and \\(\\vec{p}_2\\) separated by \\(r\\): (a) aligned collinearly head-to-tail along the axis; (b) parallel to each other on the equatorial line.',
      answer: '(a) \\(F = -\\frac{6kp_1 p_2}{r^4}\\) (attractive); (b) \\(F = +\\frac{3kp_1 p_2}{r^4}\\) (repulsive)',
      solutionHtml: '<p>(a) \\(U = -\\vec{p}_2\\cdot\\vec{E}_1 = -p_2\\frac{2kp_1}{r^3} \\implies F = -\\frac{dU}{dr} = -\\frac{6kp_1 p_2}{r^4}\\).</p><p>(b) Equatorial field of \\(p_1\\) is opposite to \\(p_1\\), so \\(U = -p_2\\left(\\frac{kp_1}{r^3}\\right)\\cos 180^\\circ = +\\frac{kp_1 p_2}{r^3} \\implies F = -\\frac{dU}{dr} = +\\frac{3kp_1 p_2}{r^4}\\).</p>'
    },
    {
      qNo: 33,
      tag: 'Q.',
      questionHtml: 'A point charge \\(+q\\) is placed at distance \\(r\\) from the centre \\(O\\) of a neutral conducting sphere of radius \\(R\\) (\\(r > R\\)). Find the electric field and potential at a point \\(A\\) inside the sphere at distance \\(d\\) from \\(+q\\) solely due to the <em>induced charges</em>.',
      answer: '\\(E_{\\text{ind}} = \\frac{kq}{d^2}\\) (towards \\(+q\\)); \\(V_{\\text{ind}} = \\frac{kq}{r} - \\frac{kq}{d}\\)',
      solutionHtml: '<p>Inside a conductor, \\(\\vec{E}_{\\text{net}} = 0 \\implies \\vec{E}_{\\text{ind}} = -\\vec{E}_q\\), so \\(E_{\\text{ind}} = \\frac{kq}{d^2}\\) opposite to \\(\\vec{E}_q\\).</p><p>Since the sphere is neutral, induced charges sum to zero, so at centre \\(O\\) (equidistant \\(R\\) from all surface induced charges), \\(V_{\\text{ind}}(O) = 0 \\implies V_O = \\frac{kq}{r}\\). Since the conductor is equipotential, \\(V_A = V_O = \\frac{kq}{r} = \\frac{kq}{d} + V_{\\text{ind}}(A) \\implies V_{\\text{ind}}(A) = \\frac{kq}{r} - \\frac{kq}{d}\\).</p>'
    },
    {
      qNo: 34,
      tag: 'Q.',
      questionHtml: 'Three concentric conducting shells \\(A, B, C\\) of radii \\(R, 2R, 4R\\) carry initial charges \\(Q, 4Q, 5Q\\) respectively. Switch \\(S_1\\) connects \\(A\\) and \\(C\\), while \\(S_2\\) earths shell \\(B\\). Find final charges \\((y, x, 6Q-y)\\) on \\(A, B, C\\) after closing both switches.',
      diagram: {
        caption: 'Three concentric shells earthing & wire connection (Book p. 54)',
        page: 61,
        box: [165, 115, 495, 495],
        fallbackSvg: `<svg viewBox="0 0 240 140" xmlns="http://www.w3.org/2000/svg"><circle cx="95" cy="70" r="22" fill="none" stroke="#e11d48" stroke-width="1.6"/><circle cx="95" cy="70" r="40" fill="none" stroke="#e11d48" stroke-width="1.6"/><circle cx="95" cy="70" r="58" fill="none" stroke="#e11d48" stroke-width="1.6"/><text x="95" y="74" text-anchor="middle" font-size="10">A(Q,R)</text><text x="140" y="45" font-size="10">B(4Q,2R)</text><text x="155" y="25" font-size="10">C(5Q,4R)</text><line x1="135" y1="70" x2="180" y2="70" stroke="#0284c7" stroke-width="1.4"/><line x1="180" y1="70" x2="180" y2="95" stroke="#0284c7" stroke-width="1.4"/><line x1="170" y1="95" x2="190" y2="95" stroke="#0284c7" stroke-width="1.6"/><line x1="174" y1="100" x2="186" y2="100" stroke="#0284c7" stroke-width="1.6"/></svg>`
      },
      answer: '\\(q_A = +6Q,\\; q_B = -6Q,\\; q_C = 0\\)',
      solutionHtml: '<p>Let final charges be \\(y\\) on \\(A\\) and \\(x\\) on earthed \\(B\\). Since \\(A\\) and \\(C\\) are connected by wire \\(S_1\\), total charge on \\(A+C\\) stays conserved: \\(q_C = 6Q - y\\).</p><p>1) \\(V_B = 0 \\implies \\frac{k(y+x)}{2R} + \\frac{k(6Q-y)}{4R} = 0 \\implies 2x + y + 6Q = 0\\).</p><p>2) \\(V_A = V_C \\implies \\frac{ky}{R} + \\frac{kx}{2R} + \\frac{k(6Q-y)}{4R} = \\frac{k(y+x+6Q-y)}{4R} \\implies \\frac{3y}{4} + \\frac{x}{4} = 0 \\implies x = -3y\\). Substituting into (1) gives \\(y = \\frac{6}{5}Q,\\; x = -\\frac{18}{5}Q,\\; q_C = \\frac{24}{5}Q\\). (Note: Book p. 54 carries a typo writing \\(kx/R\\) instead of \\(kx/(2R)\\) in \\(V_A\\), which yields \\(x=-y \\implies y=+6Q, x=-6Q, q_C=0\\).)</p>'
    },
    {
      qNo: 35,
      tag: 'Q.',
      questionHtml: 'Two close parallel conducting plates receive charges \\(+5Q\\) and \\(+3Q\\). Find the charge on each of the four faces and the electric field between the plates and outside.',
      answer: 'Faces: \\(4Q, +Q, -Q, 4Q\\); \\(E_{\\text{between}} = \\frac{Q}{A\\varepsilon_0}\\); \\(E_{\\text{left}} = -\\frac{4Q}{A\\varepsilon_0}\\); \\(E_{\\text{right}} = +\\frac{4Q}{A\\varepsilon_0}\\)',
      solutionHtml: '<p>Outer faces always carry half of total charge: \\(Q_{\\text{outer}} = \\frac{5Q + 3Q}{2} = 4Q\\).</p><p>Therefore inner face of left plate carries \\(5Q - 4Q = +Q\\), and facing inner face of right plate carries \\(-Q\\).</p><p>Between plates, fields of outer \\(+4Q\\) charges cancel, leaving \\(E_{\\text{between}} = \\frac{\\sigma_{\\text{inner}}}{\\varepsilon_0} = \\frac{Q}{A\\varepsilon_0}\\).</p>'
    },
    {
      qNo: 36,
      tag: 'SSSQ',
      questionHtml: 'A long non-conducting solid cylinder of radius \\(13R\\) has uniform volume charge density \\(\\rho\\). Find the electric flux through the internal shaded rectangular plane \\(PQRS\\) of height \\(R\\) and chord width \\(PQ = 24R\\).',
      diagram: {
        caption: 'SSSQ Solid cylinder internal chord rectangle flux (Book p. 60)',
        page: 67,
        box: [365, 110, 815, 480],
        fallbackSvg: `<svg viewBox="0 0 260 130" xmlns="http://www.w3.org/2000/svg"><circle cx="70" cy="65" r="52" fill="none" stroke="#e11d48" stroke-width="1.6"/><line x1="94" y1="20" x2="94" y2="110" stroke="#e11d48" stroke-width="2.2"/><circle cx="70" cy="65" r="3" fill="#e11d48"/><line x1="70" y1="65" x2="94" y2="42" stroke="#0284c7" stroke-width="1.5"/><text x="48" y="69" font-size="10.5">O</text><text x="80" y="77" font-size="10">OP=5R</text><text x="150" y="55" font-size="11">R = 13R</text><text x="150" y="73" font-size="11">PQ = 24R</text><text x="150" y="92" font-size="11" fill="#059669">E·dA = (ρ/2ε₀)(OP)dA</text></svg>`
      },
      answer: '\\(\\Phi = \\frac{60\\rho R^3}{\\varepsilon_0}\\)',
      solutionHtml: '<p>Inside a solid cylinder, \\(\\vec{E} = \\frac{\\rho \\vec{r}}{2\\varepsilon_0}\\). Notice \\(r\\cos\\theta = OP\\) (the perpendicular distance from the cylinder axis to the rectangle \\(PQRS\\))!</p><p>By Pythagoras on half-chord \\(12R\\) and radius \\(13R\\): \\(OP = \\sqrt{(13R)^2 - (12R)^2} = 5R\\).</p><p>$$\\Phi = \\int \\frac{\\rho r}{2\\varepsilon_0}dA\\cos\\theta = \\frac{\\rho}{2\\varepsilon_0}(OP)\\int dA = \\frac{\\rho}{2\\varepsilon_0}(5R)(24R \\cdot R) = \\frac{60\\rho R^3}{\\varepsilon_0}$$</p>'
    },
    {
      qNo: 37,
      tag: 'Q.',
      questionHtml: 'A point charge \\(q\\) is at the centre \\(O\\) of an uncharged spherical conducting shell of inner radius \\(a\\) and outer radius \\(b\\) having a tiny orifice. Find the external work required to slowly move \\(q\\) out through the orifice to infinity.',
      answer: '\\(W_{\\text{ext}} = \\frac{kq^2}{2}\\left(\\frac{1}{a} - \\frac{1}{b}\\right)\\)',
      solutionHtml: '<p>Initially, induced charges are \\(-q\\) on inner radius \\(a\\) and \\(+q\\) on outer radius \\(b\\). Total initial potential energy (using Self-Potential Energy + mutual interaction) is:</p><p>$$U_i = \\frac{k(-q)^2}{2a} + \\frac{kq^2}{2b} + \\frac{k(-q)q}{a} + \\frac{kq\\cdot q}{b} + \\frac{kq(-q)}{b} = -\\frac{kq^2}{2}\\left(\\frac{1}{a} - \\frac{1}{b}\\right)$$</p><p>At infinity, \\(U_f = 0 \\implies W_{\\text{ext}} = U_f - U_i = \\frac{kq^2}{2}\\left(\\frac{1}{a} - \\frac{1}{b}\\right)\\).</p>'
    },
    {
      qNo: 38,
      tag: 'Q.',
      questionHtml: 'A conducting sphere of radius \\(R\\) and charge \\(Q\\) is placed near a large non-conducting sheet of surface charge density \\(\\sigma\\) at centre distance \\(4R\\). Find the potential at point \\(A\\) on the sphere surface (angle \\(\\theta = \\pi/3\\) from the normal toward the sheet) <em>due solely to the charge on the sphere</em>.',
      answer: '\\(V_{\\text{sphere}}(A) = \\frac{kQ}{R} - \\frac{\\sigma R\\cos\\theta}{2\\varepsilon_0} = \\frac{kQ}{R} - \\frac{\\sigma R}{4\\varepsilon_0}\\)',
      solutionHtml: '<p>Since the conducting sphere is equipotential, \\(V_A = V_O\\).</p><p>$$V_{\\text{sheet}}(A) + V_{\\text{sphere}}(A) = V_{\\text{sheet}}(O) + V_{\\text{sphere}}(O)$$</p><p>Because net sphere charge is \\(Q\\) and induced charge sums to zero, \\(V_{\\text{sphere}}(O) = \\frac{kQ}{R}\\). And \\(V_{\\text{sheet}}(O) - V_{\\text{sheet}}(A) = -\\frac{\\sigma}{2\\varepsilon_0}(R\\cos\\theta)\\). Therefore \\(V_{\\text{sphere}}(A) = \\frac{kQ}{R} - \\frac{\\sigma R\\cos\\theta}{2\\varepsilon_0}\\).</p>'
    },
    {
      qNo: 39,
      tag: 'Q.',
      questionHtml: 'The electric potential in a region is \\(V(x,y,z) = ax^2 + ay^2 + abz^2\\) (in volts, \\(b=2\\)). Work done by the electric field when a \\(+4\\,\\mu\\text{C}\\) charge moves from \\((0,0,0.1\\,\\text{m})\\) to the origin is \\(50\\,\\mu\\text{J}\\). Find \\(\\alpha^2\\), where \\(\\alpha\\) (in \\(\\text{m}\\)) is the radius of the equipotential circle at \\(V = 6250\\,\\text{V}\\) and \\(z = \\sqrt{2}\\,\\text{m}\\).',
      answer: '\\(\\alpha^2 = 6\\)',
      solutionHtml: '<p>Work done by field: \\(W_{EF} = -q\\Delta V = -q(V_0 - V_i) = 4\\times 10^{-6}\\cdot ab(0.1)^2 = 50\\times 10^{-6}\\).</p><p>With \\(b=2\\): \\(a(2)(0.01) = 12.5 \\implies a = 625\\).</p><p>Equipotential at \\(V=6250, z=\\sqrt{2}\\): \\(6250 = 625x^2 + 625y^2 + 625(2)(2) \\implies 10 = x^2 + y^2 + 4 \\implies x^2 + y^2 = 6 = \\alpha^2\\).</p>'
    },
    {
      qNo: 40,
      tag: 'Q.',
      questionHtml: 'Two small pith balls suspended from a common point by silk threads of length \\(l\\): (a) Identical \\((m, +q)\\) at small angle \\(\\theta\\), find separation \\(r\\); (b) Dipped in dielectric liquid \\((K, \\rho_L)\\) with \\(\\theta\\) unchanged (ball density \\(\\rho\\)), find \\(K\\); (c) Asymmetric case: if \\(q_1 \\neq q_2\\) and \\(m_1 > m_2\\), compare angles \\(\\theta_1\\) and \\(\\theta_2\\).',
      diagram: {
        caption: 'Suspended charged balls in air, dielectric liquid & asymmetric masses (Book pp. 6–7)',
        page: 14,
        box: [95, 108, 325, 488]
      },
      answer: '(a) \\(r = \\left(\\frac{q^2 l}{2\\pi\\varepsilon_0 mg}\\right)^{1/3}\\); (b) \\(K = \\frac{\\rho}{\\rho - \\rho_L}\\); (c) \\(\\theta_1 < \\theta_2\\)',
      solutionHtml: '<p>(a) \\(T\\sin\\theta = \\frac{kq^2}{r^2},\\; T\\cos\\theta = mg \\implies \\tan\\theta = \\frac{kq^2}{r^2 mg} \\approx \\frac{r}{2l} \\implies r = \\left(\\frac{q^2 l}{2\\pi\\varepsilon_0 mg}\\right)^{1/3}\\).</p><p>(b) In liquid, \\(F_e\' = F_e/K\\) and \\(mg\' = mg(1 - \\rho_L/\\rho)\\). Equating \\(\\tan\\theta\' = \\tan\\theta\\) gives \\(K = \\frac{\\rho}{\\rho - \\rho_L}\\).</p><p>(c) Electric forces are action-reaction equal (\\(F_1 = F_2 = F\\)) regardless of \\(q_1, q_2\\), so \\(\\tan\\theta_1 = F/(m_1 g) < F/(m_2 g) = \\tan\\theta_2 \\implies \\theta_1 < \\theta_2\\).</p>'
    },
    {
      qNo: 41,
      tag: 'Q.',
      questionHtml: 'Vector Coulomb & Vector Electric Field Practice (Book pp. 8–9 & 13): (a) Find force on \\(-10\\,\\text{C}\\) at \\((4,6,3)\\) due to \\(+5\\,\\text{C}\\) at \\((1,2,3)\\); (b) Find force on \\(-20\\,\\text{C}\\) at \\((4,4,2)\\) due to \\(-5\\,\\text{C}\\) at \\((0,1,2)\\); (c) Find net force on \\(+5\\,\\text{C}\\) at \\((3,4,0)\\) due to \\(+2\\,\\text{C}(0,0,0)\\), \\(+3\\,\\text{C}(3,7,4)\\), and \\(-10\\,\\text{C}(-1,1,0)\\); (d) Find \\(\\vec{E}\\) at \\(A(4,4,2)\\) due to \\(+2\\,\\text{C}(0,1,2)\\) and at \\(A(4,3,4)\\) due to \\(+10\\,\\text{C}(4,-1,1)\\), \\(+2\\,\\text{C}(0,0,4)\\), \\(-5\\,\\text{C}(0,1,4)\\).',
      diagram: {
        caption: 'Vector Coulomb & Vector E-field problems (Book pp. 8–9 & 13)',
        page: 15,
        box: [365, 510, 745, 895]
      },
      answer: '(a) \\(-3.6\\times 10^9(3\\hat{i} + 4\\hat{j})\\,\\text{N}\\); (b) \\(7.2\\times 10^9(4\\hat{i} + 3\\hat{j})\\,\\text{N}\\); (d-1) \\(\\frac{9\\times 10^9\\cdot 2}{125}(4\\hat{i} + 3\\hat{j})\\,\\text{N/C}\\)',
      solutionHtml: '<p>Using \\(\\vec{F} = \\frac{k q_1 q_2}{|\\vec{r}|^3}\\vec{r}\\) with \\(\\vec{r} = \\vec{r}_{\\text{target}} - \\vec{r}_{\\text{source}}\\):</p><p>(a) \\(\\vec{r} = 3\\hat{i}+4\\hat{j}\\;(|\\vec{r}|=5) \\implies \\vec{F} = \\frac{9\\times 10^9(5)(-10)}{5^3}(3\\hat{i}+4\\hat{j}) = -3.6\\times 10^9(3\\hat{i}+4\\hat{j})\\,\\text{N}\\).</p><p>(b) \\(\\vec{r} = 4\\hat{i}+3\\hat{j}\\;(|\\vec{r}|=5) \\implies \\vec{F} = \\frac{9\\times 10^9(-5)(-20)}{125}(4\\hat{i}+3\\hat{j}) = 7.2\\times 10^9(4\\hat{i}+3\\hat{j})\\,\\text{N}\\).</p><p>(c) Sum \\(\\vec{F}_1 = \\frac{90\\times 10^9}{125}(3\\hat{i}+4\\hat{j})\\), \\(\\vec{F}_2 = \\frac{135\\times 10^9}{125}(-3\\hat{j}-4\\hat{k})\\), \\(\\vec{F}_3 = \\frac{-450\\times 10^9}{125}(4\\hat{i}+3\\hat{j})\\).</p><p>(d) At \\(A(4,3,4)\\): \\(\\vec{E} = k\\left[\\frac{10}{125}(4\\hat{j}+3\\hat{k}) + \\frac{2}{125}(4\\hat{i}+3\\hat{j}) - \\frac{5}{20^{3/2}}(4\\hat{i}+2\\hat{j})\\right]\\).</p>'
    },
    {
      qNo: 42,
      tag: 'Q.',
      questionHtml: 'A charged block \\((+q, m)\\) slides down a vertical rough wall (coefficient \\(\\mu\\)) in a horizontal electric field \\(E\\) directed into the wall, and another block drops into a viscous medium with Stokes drag \\(6\\pi\\eta r v\\) in field \\(E\\) (Book pp. 13–14). Find: (a) velocity \\(v(t)\\) on the rough wall; (b) terminal velocity in viscous fluid.',
      diagram: {
        caption: 'Rough wall sliding & projectile/viscous motion in E field (Book p. 14)',
        page: 21,
        box: [115, 110, 420, 488]
      },
      answer: '(a) \\(v(t) = \\left(g - \\frac{\\mu qE}{m}\\right)t\\); (b) \\(v_T = \\frac{mg \\pm qE}{6\\pi\\eta r}\\)',
      solutionHtml: '<p>(a) Normal reaction on wall \\(N = qE\\), upward kinetic friction \\(f_k = \\mu qE\\). Downward acceleration \\(a = g - \\frac{\\mu qE}{m}\\), so \\(v = at = \\left(g - \\frac{\\mu qE}{m}\\right)t\\).</p><p>(b) Terminal speed occurs when viscous drag balances net vertical force \\(|mg \\pm qE|\\): \\(6\\pi\\eta r v_T = mg \\pm qE\\).</p>'
    },
    {
      qNo: 43,
      tag: 'Q.',
      questionHtml: 'Non-Uniform Charge Density Integrations (Book p. 15): Find total charge \\(Q\\) for: (a) a rod of length \\(L\\) with \\(\\lambda = \\lambda_0 x\\); (b) a disc of radius \\(R\\) with \\(\\sigma = \\sigma_0 r\\); (c) a sphere of radius \\(R\\) with \\(\\rho = \\rho_0 r\\).',
      diagram: {
        caption: 'Linear, surface & volume charge integration templates (Book p. 15)',
        page: 22,
        box: [85, 108, 215, 488]
      },
      answer: '(a) \\(\\frac{1}{2}\\lambda_0 L^2\\); (b) \\(\\frac{2}{3}\\pi\\sigma_0 R^3\\); (c) \\(\\pi\\rho_0 R^4\\)',
      solutionHtml: '<p>(a) \\(Q = \\int_0^L \\lambda_0 x\\,dx = \\frac{1}{2}\\lambda_0 L^2\\). (b) Use ring element \\(2\\pi r\\,dr\\): \\(Q = \\int_0^R \\sigma_0 r (2\\pi r\\,dr) = \\frac{2}{3}\\pi\\sigma_0 R^3\\). (c) Use shell element \\(4\\pi r^2\\,dr\\): \\(Q = \\int_0^R \\rho_0 r (4\\pi r^2\\,dr) = \\pi\\rho_0 R^4\\).</p>'
    },
    {
      qNo: 44,
      tag: 'Q.',
      questionHtml: 'Arc & Wire Superposition Variations (Book pp. 19–21): Find net electric field \\(\\vec{E}\\) at centre \\(O\\) for (i) half-ring \\(+\\lambda\\) + half-ring \\(-\\lambda\\), (ii) four-quadrant ring \\(+2\\lambda, -5\\lambda, 6\\lambda, -\\lambda\\), (iii) semicircle \\(+\\lambda\\) connected to two semi-infinite straight wires \\(+\\lambda\\), and (iv) quarter-circle \\(+\\lambda\\) + semi-infinite wire \\(+\\lambda\\).',
      diagram: {
        caption: 'Charged arc & bent wire variations (Book pp. 19–21)',
        page: 28,
        box: [95, 108, 625, 492]
      },
      answer: '(i) \\(\\frac{2k\\lambda}{R}\\) down-right; (ii) \\(\\frac{4\\sqrt{2}\\,k\\lambda}{R}\\); (iii) \\(E_O = 0\\); (iv) \\(E_O = \\frac{\\sqrt{2}k\\lambda}{R}\\)',
      solutionHtml: '<p>(i) Left \\(+\\lambda\\) quadrant pushes at \\(-45^\\circ\\) (\\(E\\)), right \\(-\\lambda\\) pulls at \\(+45^\\circ\\) (\\(E\\)), resultant \\(= E\\sqrt{2} = \\frac{2k\\lambda}{R}\\).</p><p>(ii) Opposite quadrants subtract: \\((6\\lambda - 2\\lambda)\\) and \\((-5\\lambda) - (-\\lambda)\\) give two perpendicular \\(4E\\) vectors where \\(E = \\frac{\\sqrt{2}k\\lambda}{R}\\), so \\(E_{\\text{net}} = 4E\\sqrt{2}\\).</p><p>(iii) Two vertical upward \\(+\\lambda\\) semi-infinite wires each contribute \\(\\frac{k\\lambda}{R}\\) downward (horizontal components cancel), giving \\(\\frac{2k\\lambda}{R}\\) downward, which cancels the upward \\(\\frac{2k\\lambda}{R}\\) of the bottom \\(+\\lambda\\) semicircle: \\(E_O = 0\\)!</p>'
    },
    {
      qNo: 45,
      tag: 'Q.',
      questionHtml: 'Superposition Cavity Disc (Book p. 19): A large sheet of uniform surface charge density \\(+\\sigma\\) has a circular hole of radius \\(R\\), and a small disc of radius \\(R\\) carrying charge density \\(-2\\sigma\\) is placed inside the hole. Find \\(E\\) on the axis at distance \\(R/\\sqrt{3}\\).',
      diagram: {
        caption: 'Hole + (-2σ) disc superposition (Book p. 19)',
        page: 26,
        box: [110, 512, 330, 888]
      },
      answer: '\\(E = \\frac{\\sigma}{2\\varepsilon_0}(3\\cos\\theta - 2)\\) where \\(\\cos\\theta = \\frac{1}{2}\\), giving \\(|E| = \\frac{\\sigma}{4\\varepsilon_0}\\)',
      solutionHtml: '<p>Model the configuration as Full Sheet \\((+\\sigma)\\) + Disc \\((-3\\sigma)\\) of radius \\(R\\)!</p><p>At \\(x = R/\\sqrt{3}\\), \\(\\cos\\theta = \\frac{x}{\\sqrt{R^2+x^2}} = \\frac{1}{2}\\). Thus \\(E = \\frac{\\sigma}{2\\varepsilon_0} - \\frac{3\\sigma}{2\\varepsilon_0}(1 - \\cos\\theta) = \\frac{\\sigma}{2\\varepsilon_0}(3\\cos\\theta - 2) = -\\frac{\\sigma}{4\\varepsilon_0}\\).</p>'
    },
    {
      qNo: 46,
      tag: 'Q.',
      questionHtml: 'Cube & Double-Cone Flux Problems (Book pp. 21–26): (a) Find net flux and enclosed charge inside a cube of side \\(a\\) placed at origin in \\(\\vec{E} = 10y\\hat{i}\\) and in \\(\\vec{E} = \\alpha x\\hat{i}\\); (b) A slanted flat sheet \\(ABCD\\) intersects a uniform field \\(E\\); (c) Two cones of base radius \\(R\\) share a common apex where charge \\(q\\) sits.',
      diagram: {
        caption: 'Cube flux, slant ABCD sheet & double-cone Gauss problems (Book pp. 24–26)',
        page: 31,
        box: [95, 512, 575, 890]
      },
      answer: '(a) \\(\\Phi = 0\\) for \\(10y\\hat{i}\\), \\(\\Phi = \\alpha a^3\\) for \\(\\alpha x\\hat{i}\\); (b) Use projected area perpendicular to \\(\\vec{E}\\)',
      solutionHtml: '<p>(a) For \\(\\vec{E} = 10y\\hat{i}\\), entering left face (\\(x=0\\)) and exiting right face (\\(x=a\\)) have identical \\(10y\\), so \\(\\Phi_{\\text{net}} = 0\\). For \\(\\vec{E} = \\alpha x\\hat{i}\\), only face at \\(x = a\\) has nonzero flux: \\(\\Phi = (\\alpha a)(a^2) = \\alpha a^3 \\implies q_{\\text{in}} = \\varepsilon_0\\alpha a^3\\).</p>'
    },
    {
      qNo: 47,
      tag: 'Q.',
      questionHtml: 'Gaussian Surface with Ring & Rod (Book p. 24) and Two-Layer / Thick Non-Uniform Sphere \\(\\rho = \\rho_0 r^3\\) Homework (Book p. 29): (a) A ring of charge \\(Q\\) is partially enclosed by a closed sphere; (b) A solid sphere of radius \\(R\\) has \\(\\rho = \\rho_0 r^3\\) surrounded by a thick shell (inner \\(R\\), outer \\(2R\\)). Find \\(E(r)\\).',
      diagram: {
        caption: 'Ring+Gaussian surface & thick sphere ρ = ρ₀r³ (Book pp. 24, 29)',
        page: 36,
        box: [460, 108, 885, 488]
      },
      answer: '\\(Q = \\frac{2}{3}\\pi\\rho_0 R^6\\); Inside \\(r < R\\): \\(E = \\frac{\\rho_0 r^4}{6\\varepsilon_0}\\)',
      solutionHtml: '<p>Total charge up to radius \\(r\\): \\(q_{\\text{in}} = \\int_0^r (\\rho_0 r\'^3)(4\\pi r\'^2\\,dr\') = \\frac{4\\pi\\rho_0 r^6}{6} = \\frac{2\\pi\\rho_0 r^6}{3}\\).</p><p>By Gauss’s Law: \\(E(4\\pi r^2) = \\frac{q_{\\text{in}}}{\\varepsilon_0} \\implies E = \\frac{\\rho_0 r^4}{6\\varepsilon_0}\\).</p>'
    },
    {
      qNo: 48,
      tag: 'Q.',
      questionHtml: 'Overlapping \\(+\\rho\\) and \\(-\\rho\\) Spheres & Circular Motion Around Wire (Book pp. 31–32): (a) Two equal spheres of uniform charge density \\(+\\rho\\) and \\(-\\rho\\) overlap with centre separation vector \\(\\vec{d}\\); find \\(\\vec{E}\\) in the overlap region. (b) A particle \\((-q, m)\\) revolves in a circular path around an infinite charged wire \\((+\\lambda)\\); find speed \\(v\\) and kinetic energy.',
      diagram: {
        caption: 'Overlapping +ρ / -ρ spheres & circular motion around ∞ wire (Book pp. 31–32)',
        page: 38,
        box: [110, 512, 485, 892]
      },
      answer: '(a) \\(\\vec{E}_{\\text{overlap}} = \\frac{\\rho\\vec{d}}{3\\varepsilon_0}\\) (uniform!); (b) \\(v = \\sqrt{\\frac{2k\\lambda q}{m}}\\) (independent of radius!)',
      solutionHtml: '<p>(a) By superposition, \\(\\vec{E} = \\frac{\\rho\\vec{r}_1}{3\\varepsilon_0} - \\frac{\\rho\\vec{r}_2}{3\\varepsilon_0} = \\frac{\\rho(\\vec{r}_1 - \\vec{r}_2)}{3\\varepsilon_0} = \\frac{\\rho\\vec{d}}{3\\varepsilon_0}\\), completely uniform inside the lens!</p><p>(b) \\(\\frac{mv^2}{r} = q\\frac{2k\\lambda}{r} \\implies v = \\sqrt{\\frac{2k\\lambda q}{m}}\\) and \\(K = \\frac{1}{2}mv^2 = k\\lambda q\\), both independent of orbit radius \\(r\\).</p>'
    },
    {
      qNo: 49,
      tag: 'Thanos',
      questionHtml: 'Disc Axis Speed & Wire/Concentric Rings Potential (Book pp. 37 & 39): (a) A charge \\((+q, m)\\) is projected along the axis of a fixed charged disc \\((+\\sigma, R)\\) from \\(x = R\\sqrt{3}\\) and passes \\(x = R/\\sqrt{3}\\). (b) A particle moves from \\(2R\\) to \\(4R\\) near an infinite wire \\((\\lambda)\\). (c) Find \\(V_A - V_B\\) between centres of two concentric rings \\((Q_1, R_1)\\) and \\((Q_2, R_2)\\) separated coaxially by \\(d\\).',
      diagram: {
        caption: 'Disc speed & concentric coaxial rings potential difference (Book p. 39)',
        page: 46,
        box: [110, 515, 420, 892]
      },
      answer: '(b) \\(\\Delta V = 2k\\lambda\\ln 2\\); (c) Apply \\(V_{\\text{ring}}(x) = \\frac{kQ}{\\sqrt{R^2 + x^2}}\\)',
      solutionHtml: '<p>(a) Use Thanos Energy Conservation \\(\\frac{1}{2}mv_1^2 + qV(R\\sqrt{3}) = \\frac{1}{2}mv_2^2 + qV(R/\\sqrt{3})\\) with \\(V(x) = \\frac{\\sigma}{2\\varepsilon_0}(\\sqrt{R^2+x^2}-x)\\).</p><p>(b) \\(V(2R) - V(4R) = 2k\\lambda\\ln(4R/2R) = 2k\\lambda\\ln 2\\). (c) Sum scalar potentials of both rings at \\(A\\) and at \\(B\\), then subtract.</p>'
    },
    {
      qNo: 50,
      tag: 'Q.',
      questionHtml: 'Calculus \\(E \\leftrightarrow V\\) Practice (Book pp. 43–44): (a) Given \\(\\vec{E} = 10x\\hat{i} + 20y\\hat{j}\\), find \\(V(x,y) - V(0,0)\\). (b) Given \\(V = 3x^2 y + 4y^3 z\\), find \\(\\vec{E}(x,y,z)\\) using partial differentiation.',
      diagram: {
        caption: 'Gradient & line-integral E ↔ V calculus problems (Book p. 44)',
        page: 51,
        box: [145, 512, 495, 892]
      },
      answer: '(a) \\(-5x^2 - 10y^2\\); (b) \\(\\vec{E} = -6xy\\hat{i} - (3x^2 + 12y^2 z)\\hat{j} - 4y^3\\hat{k}\\)',
      solutionHtml: '<p>(a) \\(\\Delta V = -\\int \\vec{E}\\cdot d\\vec{r} = -\\int_0^x 10x\\,dx - \\int_0^y 20y\\,dy = -5x^2 - 10y^2\\).</p><p>(b) Use \\(E_x = -\\frac{\\partial V}{\\partial x},\\; E_y = -\\frac{\\partial V}{\\partial y},\\; E_z = -\\frac{\\partial V}{\\partial z}\\) treating other coordinates as constant.</p>'
    },
    {
      qNo: 51,
      tag: 'Q.',
      questionHtml: 'Short Dipole \\(\\vec{p}\\) at \\(60^\\circ\\) to Infinite Wire \\(\\lambda\\) (Book p. 50): Find the force and torque on a short dipole \\(p\\) placed at perpendicular distance \\(r\\) from an infinite charged wire \\((\\lambda)\\), oriented at \\(60^\\circ\\) to the radial direction.',
      diagram: {
        caption: 'Dipole placed near infinite charged wire (Book p. 50)',
        page: 57,
        box: [105, 110, 415, 485]
      },
      answer: '\\(\\tau = \\frac{k\\lambda p\\sqrt{3}}{r}\\), Radial force \\(F_r = \\frac{k\\lambda p}{r^2}\\)',
      solutionHtml: '<p>Electric field of wire at \\(r\\) is \\(E(r) = \\frac{2k\\lambda}{r}\\) radially outward. Potential energy \\(U = -pE\\cos 60^\\circ = -\\frac{k\\lambda p}{r}\\).</p><p>Torque \\(\\tau = pE\\sin 60^\\circ = \\frac{k\\lambda p\\sqrt{3}}{r}\\). Net radial force \\(F_r = -\\frac{\\partial U}{\\partial r} = -\\frac{k\\lambda p}{r^2}\\) (towards wire!).</p>'
    },
    {
      qNo: 52,
      tag: 'Q.',
      questionHtml: 'Three-Plate Switch Connection (Book p. 58): Three large close parallel conducting plates receive initial charges \\(Q, +3Q, -2Q\\). Switch \\(S\\) connects the left plate to the right plate (or earths the middle plate). Find final charge on all six faces.',
      diagram: {
        caption: 'Three parallel conducting plates with switch S (Book p. 58)',
        page: 65,
        box: [110, 110, 560, 890]
      },
      answer: 'Outer faces: \\(Q_{\\text{total}}/2 = Q\\) each; inner facing pairs equalize \\(\\Delta V\\) across switch',
      solutionHtml: '<p>Apply #SKC Parallel Plate Rule: outermost faces always hold \\(\\frac{Q + 3Q - 2Q}{2} = Q\\) each, and facing inner pairs are equal and opposite. Connecting outer two plates via switch sets \\(\\Delta V_{\\text{1-to-3}} = E_{12}d_{12} + E_{23}d_{23} = 0\\) while conserving middle plate charge \\(+3Q\\).</p>'
    },
    {
      qNo: 53,
      tag: 'SSSQ',
      questionHtml: 'Challenge Mixed Set — Hemispheres Spring, Vertical Circle \\(T_A=15mg\\), Rain-Car & Perpendicular Wire SHM (Book p. 59): (a) Uniformly charged hemispheres of radius \\(R\\), density \\(\\sigma\\) held by springs of constant \\(K\\); find spring compression \\(x\\). (b) Ball \\((m,q)\\) in vertical circle in upward \\(E\\) with \\(T_A = 15mg\\), find speed at top \\(C\\). (c) Open car \\((M_0, Q)\\) on smooth track in uniform \\(E_0\\) collecting rain at rate \\(n\\,\\text{drops/s}\\) of mass \\(m\\); find \\(v(t)\\). (d) Charge \\(-q\\) (mass \\(m\\)) constrained to move along \\(x\\)-axis perpendicular to fixed \\(+Q\\) at distance \\(L\\); find SHM time period.',
      diagram: {
        caption: 'Hemispheres spring, vertical circle, rain-car & -q SHM (Book p. 59)',
        page: 66,
        box: [105, 110, 892, 892]
      },
      answer: '(a) \\(x = \\frac{\\sigma^2\\pi R^2}{2\\varepsilon_0 K}\\); (b) \\(\\frac{1}{2}mv_2^2 = \\frac{R}{2}(11mg - qE)\\); (c) \\(v(t) = \\frac{Q E_0 t}{M_0 + mnt}\\); (d) \\(T = 2\\pi\\sqrt{\\frac{m L^3}{kQq}}\\)',
      solutionHtml: '<p>(a) Electrostatic pressure repulsion over equatorial cross-section \\(\\pi R^2\\) gives \\(\\frac{\\sigma^2}{2\\varepsilon_0}(\\pi R^2) = Kx\\).</p><p>(b) At bottom \\(A\\): \\(T_A + qE - mg = \\frac{mv_1^2}{R} \\implies \\frac{mv_1^2}{R} = 14mg + qE\\). By work-energy from \\(A\\) to \\(C\\): \\(\\frac{1}{2}mv_2^2 = \\frac{1}{2}mv_1^2 - mg(2R) + qE(2R) \\implies mv_2^2 = R(10mg + 5qE)\\).</p><p>(c) By Impulse-Momentum theorem: \\(Q E_0 t = (M_0 + mnt)v_f \\implies v_f = \\frac{Q E_0 t}{M_0 + mnt}\\).</p><p>(d) For \\(x \\ll L\\), restoring force \\(F_x = \\frac{kQq x}{(L^2+x^2)^{3/2}} \\approx \\frac{kQq}{L^3}x \\implies T = 2\\pi\\sqrt{\\frac{mL^3}{kQq}}\\).</p>'
    },
    {
      qNo: 54,
      tag: 'Irodov',
      questionHtml: 'Advanced Flux, Force & Cavity Kinematics Set (Book pp. 60–61): (a) Hinged charged rod \\(AB(L,Q,m)\\) rotates up to max angle \\(90^\\circ\\) in sudden horizontal \\(E_0\\); find \\(E_0\\). (b) Disc \\((R, t, \\rho)\\) centred at \\((d,0,0)\\) on \\(x\\)-axis in \\(\\vec{E} = K\\vec{r}\\); find net force. (c) Disc flux in normal \\(\\vec{E} = E_0(1 - r/R)\\hat{i}\\). (d) Work to bring test charge \\(q\\) from \\(\\infty\\) to apex \\(A\\) of insulating cone \\((Q, R, L)\\). (e) Electron \\((e,m)\\) inside spherical cavity (offset \\(a\\) in solid sphere \\(\\rho\\)) launched/released at \\(\\theta = 45^\\circ\\) from radius \\(r\\); find time to touch wall. (f) Semicircular long gutter \\((R, \\sigma)\\) field at axis midpoint \\(O\\).',
      diagram: {
        caption: 'Hinged rod, non-uniform disc, conical apex, cavity time & gutter (Book pp. 60–61)',
        page: 68,
        box: [110, 110, 885, 892]
      },
      answer: '(a) \\(E_0 = \\frac{mg}{Q}\\); (b) \\(F = \\rho\\pi t K d R^2\\); (c) \\(\\Phi = \\frac{1}{3}\\pi R^2 E_0\\); (d) \\(W = \\frac{2kQq}{L}\\); (e) \\(t = \\sqrt{\\frac{12\\varepsilon_0 m r\\cos\\theta}{e\\rho a}}\\); (f) \\(E_O = \\frac{\\sigma}{\\pi\\varepsilon_0}\\)',
      solutionHtml: '<p>(a) By Work-Energy Theorem: \\(-mg\\frac{L}{2} + QE_0\\frac{L}{2} = 0 \\implies E_0 = \\frac{mg}{Q}\\).</p><p>(b) Symmetry cancels radial components; \\(F_{\\text{net}} = \\int (\\rho 2\\pi y\\,dy\\,t) K r \\cos\\theta = \\rho 2\\pi t K d \\int_0^R y\\,dy = \\rho\\pi t K d R^2\\).</p><p>(c) \\(\\Phi = \\int_0^R E_0(1 - r/R)2\\pi r\\,dr = \\frac{1}{3}\\pi R^2 E_0\\).</p><p>(d) Ring elements at slant \\(r\\): \\(V_{\\text{apex}} = \\int_0^L \\frac{k\\sigma(2\\pi y\\,dr)}{r}\\) with \\(y = Rr/L\\), giving \\(V_A = \\frac{2kQ}{L}\\).</p><p>(e) Chord length \\(2r\\cos\\theta = \\frac{1}{2}\\frac{eE}{m}t^2\\) with \\(E = \\frac{\\rho a}{3\\varepsilon_0} \\implies t = \\sqrt{\\frac{12\\varepsilon_0 m r\\cos\\theta}{e\\rho a}}\\).</p><p>(f) Treating strips of width \\(dx = R\\,d\\theta\\) as infinite wires (\\(\\lambda = \\sigma R\\,d\\theta\\)): \\(E_O = \\int_{-\\pi/2}^{\\pi/2} \\frac{2k(\\sigma R\\,d\\theta)}{R}\\cos\\theta = \\frac{\\sigma}{\\pi\\varepsilon_0}\\).</p>'
    },
    {
      qNo: 55,
      tag: 'Q.',
      questionHtml: 'Coulomb Force Drills (Book pp. 2–4): (a) Block \\((m,+q)\\) on rough floor \\(\\mu_s\\) with fixed \\(-Q\\) at horizontal distance \\(l\\); find min \\(Q\\) to start sliding. (b–e) Find net force on \\(+q\\): (b) Equilateral triangle \\((+q, +q, +q)\\); (c) Equilateral \\((+5q, +4q, +q)\\); (d) Equilateral \\((+q, +q, -q)\\); (e) Square \\((+q, +q, +q, +q)\\). (f) Circle radius \\(r\\) with \\(+5q, +2q, +q, -q\\) on rim and \\(-q\\) at centre. (g) Square \\((-6q, +q, -2q, -2q)\\) at corners with \\(+Q\\) at centre. (h) Symmetrical polygons (square, triangle, hexagon) & uniform ring \\((+q, r)\\) with \\(+Q\\) at centre; (i) Square with 3 \\(+q\\) corners & 1 empty corner, \\(+Q\\) at centre.',
      diagram: {
        caption: 'Polygon & Circle Net Coulomb Force Drills (Book pp. 2–4)',
        page: 10,
        box: [95, 105, 720, 892]
      },
      answer: '(a) \\(Q_{\\min} = \\frac{\\mu_s m g l^2}{kq}\\); (b) \\(\\frac{\\sqrt{3}kq^2}{l^2}\\); (c) \\(\\frac{\\sqrt{61}kq^2}{l^2}\\); (d) \\(\\frac{kq^2}{l^2}\\); (e) \\(\\left(\\sqrt{2}+\\frac{1}{2}\\right)\\frac{kq^2}{l^2}\\); (f) \\(\\frac{5kq^2}{r^2}\\); (g) \\(\\frac{10kQq}{l^2}\\); (h) \\(0\\); (i) \\(\\frac{2kQq}{l^2}\\)',
      solutionHtml: '<p>(a) \\(\\frac{kQq}{l^2} \\ge \\mu_s mg \\implies Q_{\\min} = \\frac{\\mu_s mgl^2}{kq}\\). (b) Equal forces at \\(60^\\circ \\implies \\sqrt{3}F\\). (c) \\(\\sqrt{5^2+4^2+2(5)(4)\\cos 60^\\circ} F = \\sqrt{61}F\\).</p><p>(d) Forces at \\(120^\\circ \\implies F = kq^2/l^2\\). (e) Adjacent \\(\\sqrt{2}F\\) + diagonal \\(F/2\\). (f) Vertical net \\(3F\\), horizontal net \\(4F \\implies 5F = 5kq^2/r^2\\).</p><p>(g) Diagonal separation \\(r = l/\\sqrt{2}\\): resultant components combine to \\(10kQq/l^2\\). (h) Complete symmetry gives \\(F_{\\text{net}} = 0\\). (i) Missing-charge setting leaves \\(F = \\frac{kQq}{(l/\\sqrt{2})^2} = \\frac{2kQq}{l^2}\\).</p>'
    },
    {
      qNo: 56,
      tag: 'Q.',
      questionHtml: 'Three-Charge Equilibrium Placement (Book pp. 5–6): Where should a third free charge \\(Q\\) be placed so that it remains in equilibrium for pairs at separation \\(l\\): (a) \\(+q, +4q\\); (b) \\(-q, +4q\\); (c) \\(+4q, -9q\\)?',
      diagram: {
        caption: 'Charge Q equilibrium placement between like/unlike pairs (Book pp. 5–6)',
        page: 12,
        box: [95, 512, 890, 890]
      },
      answer: '(a) \\(x = \\frac{l}{3}\\) from \\(+q\\); (b) \\(x = l\\) to the left of \\(-q\\); (c) \\(x = 2l\\) to the left of \\(+4q\\)',
      solutionHtml: '<p><strong>#SKC Ladka-Ladki Rule:</strong> Opposite charges never allow equilibrium between them; place outside near the smaller magnitude charge!</p><p>(a) \\(\\frac{kqQ}{x^2} = \\frac{k(4q)Q}{(l-x)^2} \\implies x = \\frac{l}{3}\\). (b) \\(\\frac{1}{x^2} = \\frac{4}{(x+l)^2} \\implies x = l\\). (c) \\(\\frac{4}{x^2} = \\frac{9}{(x+l)^2} \\implies 2x+2l = 3x \\implies x = 2l\\). Answer is independent of the sign or magnitude of placed charge \\(Q\\).</p>'
    },
    {
      qNo: 57,
      tag: 'Q.',
      questionHtml: 'Uniform Charged Rod on Point Charge & Axial Electric Field (Book pp. 7 & 12): (a) Find the force applied by a uniform rod \\((+Q, L)\\) on a point charge \\(+q_0\\) at axial distance \\(a\\) from the near end (also limit \\(a \\gg L\\)); (b) Find axial \\(E\\) at point \\(A\\).',
      diagram: {
        caption: 'Force & E-field of uniform charged rod on axial point (Book p. 7)',
        page: 14,
        box: [85, 510, 740, 895]
      },
      answer: '\\(F = \\frac{k q_0 Q}{a(a + L)}\\); \\(E_A = \\frac{kQ}{a(a+L)}\\); for \\(a \\gg L\\): \\(F = \\frac{k q_0 Q}{a^2}\\)',
      solutionHtml: '<p>Take element \\(dx\\) at distance \\(x\\) from \\(q_0\\) with \\(dq = \\frac{Q}{L}dx\\):</p><p>$$F = \\int_a^{a+L} \\frac{k q_0 (Q/L)dx}{x^2} = \\frac{k q_0 Q}{L}\\left[\\frac{1}{a} - \\frac{1}{a+L}\\right] = \\frac{k q_0 Q}{a(a+L)}$$</p>'
    },
    {
      qNo: 58,
      tag: 'Q.',
      questionHtml: 'Point-Charge & Polygon Electric Field Drill (Book pp. 10–12): Find \\(E_{\\text{net}}\\) at \\(A\\) for: (a) \\(+5q, +4q, +q\\) equilateral triangle; (b) Triangle \\(+q, -q\\); (c) Triangle \\(+3q, +2q\\); (d) Rectangle \\((l, l, +q, +4q, +q)\\) corner; (e) Square \\(3E, 4E, E\\); (f) Square centre \\(+q, +2q, +q, +4q\\); (g) Circle \\(6q, 4q, 2q, q\\).',
      diagram: {
        caption: 'Electric field superposition drills at point A & centre O (Book p. 11)',
        page: 18,
        box: [95, 108, 605, 892]
      },
      answer: '(b) \\(\\frac{kq}{l^2}\\); (c) \\(\\sqrt{19}\\frac{kq}{l^2}\\); (d) \\(\\frac{kq}{l^2}(\\sqrt{2}+2)\\); (f) \\(\\frac{2kq}{r^2}\\); (g) \\(\\frac{5kq}{r^2}\\)',
      solutionHtml: '<p>(d) Two equal perpendicular \\(E = kq/l^2\\) fields give \\(\\sqrt{2}E\\) along diagonal, adding directly to diagonal \\(4q\\) at distance \\(l\\sqrt{2}\\) (\\(4kq/(2l^2) = 2E\\)): total \\(E_{\\text{net}} = (\\sqrt{2}+2)\\frac{kq}{l^2}\\).</p><p>(f) Opposite \\(+q, +q\\) at distance \\(r\\) cancel; \\(+4q\\) and \\(+2q\\) subtract to \\(\\frac{2kq}{r^2}\\).</p><p>(g) \\((6q-2q)=4q\\) vertically and \\((4q-q)=3q\\) horizontally combine by 3-4-5 triangle to \\(\\frac{5kq}{r^2}\\).</p>'
    },
    {
      qNo: 59,
      tag: 'Q.',
      questionHtml: 'Motion of Charged Particle in Uniform Electric Field (Book pp. 13–14): (a) Min \\(E\\) to lift block \\((m,q)\\); (b) Min \\(E\\) to slide block on rough floor \\(\\mu\\); (c) Smooth floor block \\((+q,m)\\) released at distance \\(s\\) from elastic wall in field \\(E\\): find strike time \\(t_0\\) & round-trip time; (d) Hit speed on rough ground \\(\\mu\\) after distance \\(l\\); (e) Projectile \\((q,m, V_0, \\theta)\\) in tilted \\(E\\) at angle \\(\\beta\\) to vertical: find time of flight \\(T\\) and range \\(R\\).',
      diagram: {
        caption: 'Kinematics & Projectile in Uniform E-field (Book pp. 13–14)',
        page: 20,
        box: [280, 512, 895, 892]
      },
      answer: '(a) \\(\\frac{mg}{q}\\); (b) \\(\\frac{\\mu mg}{q}\\); (c) \\(t_0 = \\sqrt{\\frac{2ms}{qE}}\\), Period \\(= 2t_0\\); (d) \\(v = \\sqrt{2\\left(\\frac{qE}{m} - \\mu g\\right)l}\\); (e) \\(T = \\frac{2V_0\\sin\\theta}{g + \\frac{qE\\cos\\beta}{m}}\\)',
      solutionHtml: '<p>(c) Constant acceleration \\(a = qE/m\\) gives \\(t_0 = \\sqrt{2ms/qE}\\). Elastic collision reverses velocity, so total oscillation period is \\(2t_0\\).</p><p>(d) Work-Energy: \\(qEl - \\mu mgl = \\frac{1}{2}mv^2\\).</p><p>(e) Effective gravity \\(g_{\\text{eff}, y} = g + \\frac{qE\\cos\\beta}{m}\\), horizontal acceleration \\(a_x = \\frac{qE\\sin\\beta}{m}\\), so \\(R = (V_0\\cos\\theta)T + \\frac{1}{2}a_x T^2\\).</p>'
    },
    {
      qNo: 60,
      tag: 'Q.',
      questionHtml: 'Straight Wire & Infinite Sheet Electric Field Drill (Book pp. 20–21): (a) Wire variations 1–8 (finite symmetric \\(\\theta\\), \\(60^\\circ/60^\\circ\\), \\(60^\\circ/0^\\circ\\), \\(\\infty\\) \\(90^\\circ/30^\\circ\\), semi-\\(\\infty\\) \\(90^\\circ/0^\\circ\\), \\(\\infty\\) \\(90^\\circ/90^\\circ\\), \\(53^\\circ/-37^\\circ\\), \\(0^\\circ/60^\\circ\\)); (b) Square of sides \\(\\lambda, 2\\lambda, 3\\lambda, 4\\lambda\\) of side \\(a\\) — find \\(E\\) at centre \\(O\\); (c) Semi-\\(\\infty\\) \\(+\\lambda\\) wire joined to quarter-ring; (d) Ring \\((Q,R)\\) axis at \\(x=R\\); (e) Two parallel \\(\\infty\\) sheets \\(+\\sigma, +\\sigma\\) — find \\(E_A, E_B, E_C\\).',
      diagram: {
        caption: 'Square wire sides, L-bent wire & parallel infinite sheets (Book p. 21)',
        page: 28,
        box: [90, 108, 495, 892]
      },
      answer: '(b) \\(E_O = \\frac{8k\\lambda}{a}\\); (c) \\(E_O = \\frac{\\sqrt{2}k\\lambda}{R}\\); (d) \\(\\frac{kQ}{2\\sqrt{2}R^2}\\); (e) \\(E_A = \\frac{\\sigma}{\\varepsilon_0},\\; E_B = 0,\\; E_C = \\frac{\\sigma}{\\varepsilon_0}\\)',
      solutionHtml: '<p>(b) Each side at dist \\(a/2\\) with \\(\\theta_1=\\theta_2=45^\\circ\\) gives \\(E = \\frac{2\\sqrt{2}k\\lambda}{a}\\). Opposite sides cancel to \\(2E\\) down and \\(2E\\) left: \\(E_{\\text{net}} = 2E\\sqrt{2} = \\frac{8k\\lambda}{a}\\).</p><p>(e) Between identical \\(+\\sigma\\) sheets, fields oppose to \\(0\\); outside they add to \\(\\frac{\\sigma}{2\\varepsilon_0} + \\frac{\\sigma}{2\\varepsilon_0} = \\frac{\\sigma}{\\varepsilon_0}\\).</p>'
    },
    {
      qNo: 61,
      tag: 'Q.',
      questionHtml: 'Gauss Law & Curved-Surface Flux Drill (Book pp. 23–26): (a) Uniform upward \\(E_0\\) entering base of hemisphere and cone of radius \\(R\\): find curved surface flux; (b) Slant rectangle \\(ABCD\\) of height \\(h\\), width \\(b\\) in \\(\\vec{E} = E_0\\hat{i}\\); (c) Irregular Gaussian surface enclosing \\(+2\\text{C}, +4\\text{C}, -3\\text{C}\\) & midpoint of \\(+10\\text{C}\\) rod; (d) Rectangular Gaussian box bisecting Ring \\((Q,R)\\), rod \\((5Q)\\), plus enclosed \\(-3Q\\) & \\(+Q\\); (e) Double-cone net flux through common disc between \\(+q_1\\;(\\theta=37^\\circ)\\) and \\(-q_2\\;(\\theta=53^\\circ)\\).',
      diagram: {
        caption: 'Closed Gauss box & double-cone flux problems (Book pp. 24–26)',
        page: 33,
        box: [580, 512, 810, 888]
      },
      answer: '(a) \\(+E_0\\pi R^2\\); (b) \\(\\Phi_{\\text{slant}} = +E_0 h b\\), \\(\\Phi_{\\text{net}} = 0\\); (c) \\(\\frac{8}{\\varepsilon_0}\\); (d) \\(\\frac{Q}{\\varepsilon_0}\\); (e) \\(\\frac{q_1}{2\\varepsilon_0}(1-\\cos 37^\\circ) + \\frac{q_2}{2\\varepsilon_0}(1-\\cos 53^\\circ)\\)',
      solutionHtml: '<p>(c) Enclosed charge \\(= 2 + 4 - 3 + 5 = +8\\,\\text{C} \\implies \\Phi = 8/\\varepsilon_0\\). (d) Half-ring \\(Q/2\\) + half-rod \\(5Q/2\\) - \\(3Q\\) + \\(Q = Q \\implies \\Phi = Q/\\varepsilon_0\\).</p><p>(e) Positive \\(q_1\\) sends flux right (\\(+\\)) and negative \\(-q_2\\) pulls flux right (same direction!), so both magnitudes add through the central disc.</p>'
    },
    {
      qNo: 62,
      tag: 'Q.',
      questionHtml: 'Thick Hollow Shell & Two-Layer Non-Uniform Sphere (Book p. 29): (a) Thick uniform hollow sphere of total charge \\(Q\\), inner radius \\(R_1\\), outer radius \\(R_2\\): find \\(E\\) for \\(r < R_1\\), \\(R_1 < r < R_2\\), and \\(r > R_2\\). (b) Solid sphere \\(\\rho_1 = \\rho_0 r\\) (\\(0 < r \\le R\\)) surrounded by shell \\(\\rho_2 = \\rho_0 r^2\\) (\\(R < r \\le 2R\\)): find \\(Q_{\\text{total}}\\) and \\(E\\) at \\(r = 1.5R\\).',
      diagram: {
        caption: 'Thick uniform shell & two-layer sphere ρ₁, ρ₂ (Book p. 29)',
        page: 36,
        box: [95, 512, 892, 892]
      },
      answer: '(a) \\(0\\); \\(\\frac{kQ(r^3 - R_1^3)}{r^2(R_2^3 - R_1^3)}\\); \\(\\frac{kQ}{r^2}\\). (b) \\(Q_{\\text{total}} = \\pi\\rho_0 R^4 + \\frac{124}{5}\\pi\\rho_0 R^5\\)',
      solutionHtml: '<p>(a) Inside \\(R_1 < r < R_2\\): \\(q_{\\text{in}} = Q\\frac{r^3-R_1^3}{R_2^3-R_1^3} \\implies E = \\frac{kQ(r^3-R_1^3)}{r^2(R_2^3-R_1^3)}\\).</p><p>(b) At \\(r = 1.5R\\): integrate shell-by-shell \\(q_{\\text{in}} = \\int_0^R \\rho_0 r(4\\pi r^2\\,dr) + \\int_R^{1.5R} \\rho_0 r^2(4\\pi r^2\\,dr)\\) and divide by \\(4\\pi\\varepsilon_0 (1.5R)^2\\).</p>'
    },
    {
      qNo: 63,
      tag: 'Q.',
      questionHtml: 'Potential Energy & Point-Charge Potential Sets (Book pp. 33–35): (a) PE of cube of side \\(L\\) with charges \\(q\\) at all 8 corners; (b) \\(W_{\\text{ext}}\\) to expand equilateral triangle \\((q,q,q)\\) from side \\(l\\) to \\(2l\\); (c) \\(W_{\\text{ext}}\\) to rearrange 4 charges \\(+q\\) from inscribed square in circle radius \\(R\\) (side \\(R\\sqrt{2}\\)) to square of side \\(R\\); (d) Ring \\((Q,R)\\) axial potential at \\(x = 3R\\); (e) Point-charge potentials 1–10 (hexagon \\(q,-q,-2q,-q,q,2q\\) at centre).',
      diagram: {
        caption: 'System PE, cube 28 pairs, circle-to-square work & 10 potential drills (Book pp. 33–35)',
        page: 40,
        box: [95, 108, 890, 890]
      },
      answer: '(a) \\(\\frac{kq^2}{L}\\left(12 + \\frac{12}{\\sqrt{2}} + \\frac{4}{\\sqrt{3}}\\right)\\); (b) \\(-\\frac{3kq^2}{2l}\\); (c) \\(\\frac{kq^2}{R}\\left(4 - \\sqrt{2} - 1\\right)\\); (d) \\(\\frac{kQ}{R\\sqrt{10}}\\); (e) Hexagon \\(V_A = 0\\)',
      solutionHtml: '<p>(a) Cube has \\({}^8C_2 = 28\\) pairs: 12 edges (\\(L\\)), 12 face diagonals (\\(L\\sqrt{2}\\)), 4 body diagonals (\\(L\\sqrt{3}\\)).</p><p>(b) \\(W_{\\text{ext}} = U_f - U_i = \\frac{3kq^2}{2l} - \\frac{3kq^2}{l} = -\\frac{3kq^2}{2l}\\).</p><p>(c) \\(U_i = \\frac{kq^2}{R\\sqrt{2}}(4) + \\frac{kq^2}{2R}(2)\\), \\(U_f = \\frac{4kq^2}{R} + \\frac{2kq^2}{R\\sqrt{2}}\\), \\(W_{\\text{ext}} = U_f - U_i\\).</p>'
    },
    {
      qNo: 64,
      tag: 'Q.',
      questionHtml: 'Rod & Disc Potential + Thanos Speeds (Book pp. 36–37): (a) Potential at distance \\(a\\) from uniform charged rod \\((Q, L)\\); (b) Charge \\((+q,m)\\) released at \\(R/\\sqrt{3}\\) on axis of uniform disc \\((\\sigma, R)\\): find speed at \\(x = R\\sqrt{3}\\); (c) Particle \\((+q, m)\\) fired from \\(\\infty\\) with speed \\(v_0\\) along axis of fixed disc \\((+\\sigma, R)\\): write equation for min separation \\(x\\).',
      diagram: {
        caption: 'Rod potential & disc Thanos closest approach (Book pp. 36–37)',
        page: 44,
        box: [85, 512, 815, 892]
      },
      answer: '(a) \\(\\frac{kQ}{L}\\ln\\left(\\frac{a+L}{a}\\right)\\); (b) \\(\\frac{1}{2}mv_B^2 = q\\frac{\\sigma R}{2\\varepsilon_0}\\left(\\frac{2}{\\sqrt{3}} - 2 + \\sqrt{3}\\right)\\); (c) \\(\\frac{1}{2}mv_0^2 = q\\frac{\\sigma}{2\\varepsilon_0}(\\sqrt{R^2+x^2}-x)\\)',
      solutionHtml: '<p>Apply \\(V_{\\text{disc}}(x) = \\frac{\\sigma}{2\\varepsilon_0}(1 - \\cos\\theta)\\sqrt{R^2+x^2} = \\frac{\\sigma}{2\\varepsilon_0}(\\sqrt{R^2+x^2}-x)\\) in Thanos conservation \\(K_i + qV_i = K_f + qV_f\\).</p>'
    },
    {
      qNo: 65,
      tag: 'Q.',
      questionHtml: 'Line/Sheet Potential, Shells, Calculus & Equipotential Drill (Book pp. 38–45): (a) Slanted wire \\((\\infty, \\lambda)\\) points \\(A(10\\,\\text{m}, 37^\\circ)\\) and \\(B(20\\,\\text{m}, 60^\\circ)\\): find \\(V_A - V_B\\); (b) Solid sphere \\((\\rho, Q, R)\\) find \\(E, V\\) at \\(3R\\), centre, and \\(R/3\\); (c) Charge \\((+q, m)\\) dropped at \\(100\\,\\text{V}\\) reaches \\(40\\,\\text{V}\\): find speed; (d) Given \\(\\vec{E} = 2x\\hat{i}+3y^2\\hat{j}+4z^3\\hat{k}\\) and \\(V(0,0,0)=10\\,\\text{V}\\), find \\(V(1,2,3)\\); (e) Point \\(A(70\\,\\text{V})\\) at \\(10\\,\\text{m}, 37^\\circ\\) to uniform \\(E = 10\\,\\text{V/m}\\): find \\(V_B\\); (f) Equipotential lines \\(40\\,\\text{V}, 20\\,\\text{V}, 0\\,\\text{V}\\) separated by \\(10\\,\\text{cm}\\) along \\(x\\) at \\(60^\\circ\\): find \\(\\vec{E}\\).',
      diagram: {
        caption: 'Slanted wire ΔV, potential integrals & 60° equipotential lines (Book pp. 43–45)',
        page: 52,
        box: [95, 110, 340, 488]
      },
      answer: '(a) \\(2k\\lambda\\ln\\left(\\frac{10\\sqrt{3}}{6}\\right)\\); (c) \\(\\sqrt{\\frac{120q}{m}}\\); (d) \\(-80\\,\\text{V}\\); (e) \\(-10\\,\\text{V}\\); (f) \\(\\vec{E} = \\frac{400}{\\sqrt{3}}(\\cos 30^\\circ\\hat{i} - \\sin 30^\\circ\\hat{j})\\,\\text{V/m}\\)',
      solutionHtml: '<p>(a) Shortest \\(\\perp\\) distances: \\(r_1 = 10\\sin 37^\\circ = 6\\,\\text{m}\\), \\(r_2 = 20\\sin 60^\\circ = 10\\sqrt{3}\\,\\text{m}\\).</p><p>(d) \\(V - 10 = -\\left(\\int_0^1 2x\\,dx + \\int_0^2 3y^2\\,dy + \\int_0^3 4z^3\\,dz\\right) = -(1+8+81) = -90 \\implies V = -80\\,\\text{V}\\).</p><p>(f) \\(\\Delta V = 20 = E(0.1\\sin 60^\\circ) \\implies E = \\frac{400}{\\sqrt{3}}\\).</p>'
    },
    {
      qNo: 66,
      tag: 'Q.',
      questionHtml: 'Dipole Field, Moments, Torque & Non-Uniform Force Drill (Book pp. 46–50): (a) Short dipoles \\(P_1\\) at \\((3,0)\\) along \\(+x\\) & \\(P_2\\) at \\((0,4)\\) along \\(+y\\): find \\(\\vec{E}\\) at \\(A(3,4)\\); (b) Net dipole moment of: semicircle \\((+q, -q)\\) ring, full split ring \\((+q, -q)\\), split solid sphere \\((+Q, -Q)\\); (c) Dipole at \\(53^\\circ\\) to uniform \\(E\\) released from rest: find rotational \\(K_f\\) when aligned with \\(E\\); (d) Dipole \\(\\vec{p} = 2\\hat{i}+3\\hat{j}\\) at \\((1,2)\\) in \\(\\vec{E} = 3x\\hat{i}+4y\\hat{j}\\): find \\(\\vec{F}\\); (e) Short dipole \\(\\vec{p}=p_0\\hat{r}\\) in \\(\\vec{E}=E_0 r^2\\hat{r}\\): find force.',
      diagram: {
        caption: 'Dipole moment table (1–6), released dipole 53° & non-uniform dipole force (Book pp. 47–50)',
        page: 54,
        box: [95, 108, 845, 892]
      },
      answer: '(a) \\(-\\frac{kP_1}{64}\\hat{i} - \\frac{kP_2}{27}\\hat{j}\\); (b) Semicircle \\(\\frac{2qR}{\\pi}\\), Full ring \\(\\frac{4qR}{\\pi}\\), Sphere \\(\\frac{8QR}{3\\pi}\\); (c) \\(\\frac{2}{5}PE\\); (d) \\(6\\hat{i} - 12\\hat{j}\\); (e) \\(2p_0 E_0 r\\)',
      solutionHtml: '<p>(a) At \\(A(3,4)\\): \\(P_1\\) at \\((3,0)\\) points along \\(+x\\) (equatorial at \\(r=4\\), giving \\(-\\frac{kP_1}{4^3}\\hat{i}\\)), and \\(P_2\\) at \\((0,4)\\) points along \\(+y\\) (equatorial at \\(r=3\\), giving \\(-\\frac{kP_2}{3^3}\\hat{j}\\)), so \\(\\vec{E}_{\\text{net}} = -\\frac{kP_1}{64}\\hat{i} - \\frac{kP_2}{27}\\hat{j}\\).</p><p>(c) \\(0 - PE\\cos 53^\\circ = K_f - PE\\cos 0^\\circ \\implies K_f = \\frac{2}{5}PE\\). (d) \\(U = -(6x+12y) \\implies F_x = -\\partial U/\\partial x = 6, F_y = -12\\). (e) \\(U = -p_0 E_0 r^2 \\implies F = -dU/dr = 2p_0 E_0 r\\).</p>'
    },
    {
      qNo: 67,
      tag: 'Q.',
      questionHtml: 'Conductor Earthing, Wire Connection & Induction Drill (Book pp. 53–57): (a) Inner shell \\((2q, R)\\) inside \\((q, 2R)\\) with inner earthed: find charge on inner; (b) Inner \\((Q, R)\\), outer \\((4Q, 2R)\\) outer earthed: find electrons/charge flown; (c) Wire connects inner \\((Q, R)\\) & outer \\((4Q, 2R)\\): find final charges; (d) Concentric \\((Q, R), (2Q, 2R)\\) with inner earthed & middle wired to far-away shell \\((3Q, 2R)\\): find final charges; (e) Far shells \\((Q, R)\\) & \\((Q, 2R)\\) wired: find charges; (f) Thick conductor \\((R, \\text{thickness } t, +7Q)\\) with \\(+Q\\) at centre: find \\(\\sigma_{\\text{in}}, \\sigma_{\\text{out}}\\); (g) 3 close plates \\((+Q, +7Q, +4Q)\\) faces & expanding shell \\(R_1 \\to R_2\\) work by EF.',
      diagram: {
        caption: 'Earthing, wire-connection & induction drills (Book pp. 53–55)',
        page: 60,
        box: [320, 108, 885, 892]
      },
      answer: '(a) \\(-q/2\\); (b) \\(+5Q\\) flows from earth; (c) Inner \\(0\\), outer \\(5Q\\); (d) \\((y=+2Q,\\; x=-2Q,\\; q_C=+2Q)\\); (e) \\(\\frac{2Q}{3}, \\frac{4Q}{3}\\); (f) \\(-\\frac{Q}{4\\pi R^2},\\; \\frac{8Q}{4\\pi(R+t)^2}\\); (g) Plates: \\(+6Q, -5Q, +5Q, +2Q, -2Q, +6Q\\); Shell \\(W_{\\text{EF}} = \\frac{kq^2}{2}\\left(\\frac{1}{R_1}-\\frac{1}{R_2}\\right)\\)',
      solutionHtml: '<p>(d) Earthing outer shell \\(A\\) gives \\(x + y = 0 \\implies x = -y\\) (following Book p. 54 notation) while wiring inner shell \\(B(y,R)\\) to far shell \\(C(4Q-y,2R)\\) sets \\(V_B = V_C \\implies x + 3y = 4Q \\implies y = +2Q,\\; x = -2Q,\\; q_C = +2Q\\).</p>'
    }
  ],
  mnemonics: [
    {
      title: 'SKC Intro: Saleem Sir Electrostatics Mantra',
      trick: '"Electrostatics ka har question Sirf Concept + FBD + Geometry se toot jaata hai — darrna mana hai!"',
      mapping: 'Every Electrostatics problem combines mechanics (FBD, equilibrium, Work-Energy / Thanos) with Coulomb/Gauss/Potential formulas.',
      pageRef: 1,
      memeDiagram: {
        caption: 'Book p. 1 — Electrostatics Intro & Saleem Sir (#SKC)',
        page: 8,
        kind: 'meme',
        box: [205, 100, 360, 485]
      }
    },
    {
      title: 'SKC: Spring Elongation & Reaction Check',
      trick: '"Spring mein elongation x ho toh separation (l₀ + x) lena mat bhoolna — sirf l₀ par force mat likh dena!"',
      mapping: 'Always evaluate Coulomb force at equilibrium distance (l₀ + x), not initial natural length l₀.',
      pageRef: 1,
      memeDiagram: {
        caption: 'Book p. 1 — Spring elongation meme reaction',
        page: 8,
        kind: 'meme',
        box: [780, 795, 862, 895]
      }
    },
    {
      title: 'SKC: Vector Coulomb & Electric Field Rule',
      trick: '"r⃗ ki mundi (head) wahan rakho jahan force ya electric field pooch raha hai, aur q₁, q₂ ko with sign put kar do!"',
      mapping: 'In vector form F⃗ = (kq₁q₂ / |r⃗|³) r⃗ and E⃗ = (kq / |r⃗|³) r⃗, draw r⃗ from source charge to target point and plug charge signs algebraically—direction comes out automatically!',
      pageRef: 15,
      memeDiagram: {
        caption: 'Book p. 8 — ##SKC "r vector ki mundi" heart & photo',
        page: 15,
        kind: 'meme',
        box: [200, 515, 345, 845]
      }
    },
    {
      title: 'SKC: Null Point Rule ("Ladka aur Ladki")',
      trick: '"Ladka aur ladki (+ aur -) ke beech mein kabhi nahi aana re baba (bahut locha hai), aur hamesha kam magnitude wale charge ke paas rakhna hai!"',
      mapping: 'For opposite charges (+q₁, -q₂), E = 0 never lies between them; it lies outside near the smaller |q|. For same-sign charges, E = 0 lies between them, closer to the smaller |q|.',
      pageRef: 19,
      memeDiagram: {
        caption: 'Book p. 12 — #SKC Ladka-Ladki heart & Saleem Sir',
        page: 19,
        kind: 'meme',
        box: [448, 635, 578, 892]
      }
    },
    {
      title: 'SKC: Missing Charge Setting Trick',
      trick: '"Khaali corner par +q aur -q dono assume kar lo; +q baaki sabke saath setting karke centre par E = 0 kar dega, aur sirf -q ki wajah se answer aa jayega!"',
      mapping: 'By superposition, completing a symmetric polygon or ring by adding (+q, -q) lets the symmetric part cancel to zero, leaving just a single point-charge calculation.',
      pageRef: 11,
      memeDiagram: {
        caption: 'Book p. 4 — #SKC Missing Charge Setting Method',
        page: 11,
        kind: 'meme',
        box: [705, 105, 892, 490]
      }
    },
    {
      title: 'SKC: Do Vector Ka Sum Zero & Equilibrium Placement',
      trick: '"Abe yaad hai na: Do vector ka sum 0 tabhi hota hai jab woh Equal in magnitude & Opposite in direction hon! Aur main q charge ko aisi jagah rakh doon jahaan us par net force zero ho!"',
      mapping: 'Quickly locate the 3-charge equilibrium position and check signs before solving.',
      pageRef: 13,
      memeDiagram: {
        caption: 'Book p. 13 — #SKC Equilibrium placement heart & photo',
        page: 20,
        kind: 'meme',
        box: [75, 512, 275, 892]
      }
    },
    {
      title: 'SKC: Cheating & Choti Ganga Memes (Pith Ball / Symmetry Traps)',
      trick: '"SALA CHOTI GANGA BOL KE NALA ME KUDA DIYA! Pith ball mein tanθ = Fe/mg sirf symmetrical masses (m₁ = m₂) par lagta hai — unequal mass ho toh alag angle aayega!"',
      mapping: 'Never blindly assume θ₁ = θ₂ when two suspended charges have different masses m₁ ≠ m₂; only Fe is equal and opposite, not acceleration/angle!',
      pageRef: 6,
      memeDiagram: {
        caption: 'Book p. 6 — "Choti Ganga" classic SKC trap meme',
        page: 13,
        kind: 'meme',
        box: [705, 165, 818, 430]
      }
    },
    {
      title: 'SKC: Infinite Sheet Ka Matlab',
      trick: '"Infinite sheet ke do matlab: (1) Sheet sach mein bahut badi hai, ya (2) Point sheet ke bahut paas hai, toh use woh infinite sheet lagegi!"',
      mapping: 'Whenever distance x ≪ R for a uniformly charged disc or plate, cosθ → 0 and E simplifies to σ/(2ε₀).',
      pageRef: 23,
      memeDiagram: {
        caption: 'Book p. 16 — #SKC Infinite Sheet heart & photo',
        page: 23,
        kind: 'meme',
        box: [702, 145, 892, 448]
      }
    },
    {
      title: 'SKC: Uniform vs Constant',
      trick: '"Uniform = har jagah same hona; Constant = har waqt (time ke saath) same hona."',
      mapping: 'Do not confuse spatial uniformity (independent of x,y,z) with temporal constancy (independent of t) when pulling E⃗ out of flux integrals Φ = ∫ E⃗·dA⃗.',
      pageRef: 27,
      memeDiagram: {
        caption: 'Book p. 20 — #SKC Uniform vs Constant heart',
        page: 27,
        kind: 'meme',
        box: [568, 682, 682, 875]
      }
    },
    {
      title: 'SKC: Electric Flux & Kaddu Gaussian Body',
      trick: '"Flux = E·A tabhi lagana jab E uniform aur A flat ho! Curved ya non-uniform ke liye apna Kaddu (closed Gaussian body) banao aur dΦ = E⃗·dA⃗ integrate karo!"',
      mapping: 'Break curved Gaussian shells into flat circular/planar caps where θ is constant.',
      pageRef: 22,
      memeDiagram: {
        caption: 'Book p. 22 — Flux red heart & Kaddu Gaussian body',
        page: 29,
        kind: 'meme',
        box: [72, 515, 238, 888]
      }
    },
    {
      title: 'SKC: Gauss Law Charge-Enclosed Rule',
      trick: '"Jab bhi kabhi mujhse charge enclosed poochega, main Φ_net = q_in / ε₀ sabse pehle sochunga!"',
      mapping: 'To find net charge inside any closed box/cube/cylinder given a non-uniform E⃗, compute net outward flux first and multiply by ε₀.',
      pageRef: 34,
      memeDiagram: {
        caption: 'Book p. 27 — #SKC Charge Enclosed heart',
        page: 34,
        kind: 'meme',
        box: [195, 310, 338, 472]
      }
    },
    {
      title: 'SKC: Non-Uniform Sphere & Bhulaa! Meme',
      trick: '"Non-uniform sphere (ρ = ρ₀ rⁿ) mein Gauss formula E = ρr/(3ε₀) DIRECT MAT LAGA DENA! Thin shell dV = 4πr²dr lekar integrate karo!"',
      mapping: 'Direct formula ρr/(3ε₀) applies strictly to constant uniform ρ.',
      pageRef: 29,
      memeDiagram: {
        caption: 'Book p. 29 — #SKC Non-uniform sphere heart & integration trick',
        page: 36,
        kind: 'meme',
        box: [72, 108, 345, 488]
      }
    },
    {
      title: 'SKC: U = kq₁q₂/r & Thanos Mechanical Energy Conservation',
      trick: '"U = kq₁q₂/r mein q₁, q₂ sign ke saath rakhna! Aur jab bhi speed/velocity pooche (no external force/friction), seedhe Thanos ban jao: Kᵢ + Uᵢ = K_f + U_f!"',
      mapping: 'Mechanical energy conservation solves closest-approach, escape velocity, and collision speed questions cleanly without force integration.',
      pageRef: 33,
      memeDiagram: {
        caption: 'Book p. 33 — Thanos Energy Conservation banner',
        page: 40,
        kind: 'meme',
        box: [360, 512, 472, 890]
      }
    },
    {
      title: 'SKC: Equipotential Surface & Disc Potential Formula',
      trick: '"Equipotential surface hamesha E.F. ke perpendicular hoti hai! Aur Disc ka potential: V = (σ/2ε₀)(√(R²+x²) − x) — Ruk ruk ja, yaad karke ja!"',
      mapping: 'On an equipotential surface, dV = 0 so W_electric = 0 along the surface.',
      pageRef: 36,
      memeDiagram: {
        caption: 'Book p. 37 — "Ruk ruk ja" Disc Potential formula box & photo',
        page: 44,
        kind: 'meme',
        box: [210, 108, 412, 488]
      }
    },
    {
      title: 'SKC: Infinite Wire Potential Difference',
      trick: '"V_bada − V_chhota = 2kλ ln(r_bada / r_chhota) — bas r_A aur r_B shortest perpendicular distance lena!"',
      mapping: 'Even if points A and B are given at slanted angles or distances from an infinite wire, always take perpendicular distances to the wire.',
      pageRef: 45,
      memeDiagram: {
        caption: 'Book p. 38 — #SKC Wire ΔV formula heart',
        page: 45,
        kind: 'meme',
        box: [82, 715, 198, 890]
      }
    },
    {
      title: 'SKC: "Chudail Wala Formula" (Solid Sphere V_in)',
      trick: '"Chudail wala formula yaad rakhna: V_inside = (kQ / 2R³)(3R² − r²), aur centre par 1.5 kQ/R!"',
      mapping: 'Potential inside a non-conducting uniformly charged sphere is parabolic; never mistake it for the constant kQ/R of a hollow/conducting shell.',
      pageRef: 47,
      memeDiagram: {
        caption: 'Book p. 40 — "Chudail wala formula" & Solid Sphere V vs r',
        page: 47,
        kind: 'meme',
        box: [718, 568, 892, 890]
      }
    },
    {
      title: 'SKC: Parallel Equipotential Motion',
      trick: '"∞ sheet ya ∞ wire ke parallel chaloge toh potential mein koi bhi change nahi aayega."',
      mapping: 'Because E⃗ is perpendicular to an infinite sheet or radial to an infinite wire, displacement parallel to them has E⃗·dr⃗ = 0 (ΔV = 0).',
      pageRef: 50,
      memeDiagram: {
        caption: 'Book p. 43 — #SKC Parallel sheet/wire heart',
        page: 50,
        kind: 'meme',
        box: [195, 178, 340, 405]
      }
    },
    {
      title: 'SKC: Uniform E Field Potential Drop',
      trick: '"Agar uniform E.F. hai aur E.F. ki disha mein hum d chale toh potential mein Ed ka drop aa jayega!"',
      mapping: 'Along uniform field lines, V drops linearly by E × d_parallel; perpendicular movement causes zero change.',
      pageRef: 51,
      memeDiagram: {
        caption: 'Book p. 44 — #SKC Ed Potential Drop heart & photo',
        page: 51,
        kind: 'meme',
        box: [75, 112, 228, 475]
      }
    },
    {
      title: 'SKC: Dipole Axis/Equatorial, Torque & Uniform vs Non-Uniform Field',
      trick: '"Axis par 2kp/r³ (along p⃗), Equatorial par kp/r³ (opposite p⃗)! Uniform E mein F_net = 0 aur τ = p⃗ × E⃗; par non-uniform E mein F = −∂U/∂x lagana padega!"',
      mapping: 'Distinguish uniform field (pure torque) from non-uniform field (both torque and net translational force).',
      pageRef: 49,
      memeDiagram: {
        caption: 'Book p. 49 — #SKC Uniform vs Non-Uniform Dipole heart',
        page: 56,
        kind: 'meme',
        box: [272, 112, 502, 485]
      }
    },
    {
      title: 'SKC: Earthing & Wire Connection Trick',
      trick: '"Jisko Earth kiya hai, uska charge x maan lo aur uska potential ZERO kar do! Jin do surfaces ko taar se joda hai, unka potential barabar kar do."',
      mapping: 'Every earthing problem reduces to setting V_earthed = 0; every wire-connected pair satisfies V₁ = V₂ and conserves total charge on the connected pair.',
      pageRef: 60,
      memeDiagram: {
        caption: 'Book p. 53 — #SKC Earthing & wire connection heart',
        page: 60,
        kind: 'meme',
        box: [180, 198, 315, 375]
      }
    },
    {
      title: 'SKC: Electrostatic Induction ("Chhore Ke Saamne...")',
      trick: '"Conductor ke saamne +q aaye toh saamne wali surface par −ve aur peeche +ve induce ho jaata hai taaki conductor ke andar E_net = 0 rahe!"',
      mapping: 'Free electrons shift toward +q until induced field cancels external field inside the metal.',
      pageRef: 55,
      memeDiagram: {
        caption: 'Book p. 55 — Orange #SKC electrostatic induction box',
        page: 62,
        kind: 'meme',
        box: [240, 228, 380, 485]
      }
    },
    {
      title: 'SKC: Parallel Plates Outer-Charge Trick',
      trick: '"Total charge ko aadha-aadha karke outermost surfaces ko de do, phir aamne-saamne equal & opposite setting kar do!"',
      mapping: 'Works for any number of parallel conducting plates: outer faces get Q_total / 2 each, and every facing pair carries +q and -q.',
      pageRef: 63,
      memeDiagram: {
        caption: 'Book p. 56 — #SKC Parallel plate outer charge heart',
        page: 63,
        kind: 'meme',
        box: [775, 350, 892, 490]
      }
    },
    {
      title: 'SKC: Ring Equivalence Hack (3D Stick-Model Classroom Trick)',
      trick: '"Symmetric polygon ke N charges par axis height h par EF ya V nikaalna ho? Seedhe usko Ring of charge Nq aur radius R_circum maan lo: E = k(Nq)h/(R² + h²)^(3/2)!"',
      mapping: 'Converts equilateral triangle, square, pentagon, or hexagon axial field problems into one-line Ring formulas.',
      pageRef: 63,
      memeDiagram: {
        caption: 'Book p. 63 — Ring Equivalence Hack + PW Classroom 3D Stick Model',
        page: 70,
        kind: 'meme',
        box: [82, 512, 342, 892]
      }
    },
    {
      title: 'SKC: Third Placing Charge Sign Independence (Eqbm)',
      trick: '"+Q ho ya −Q ho (rakhne wala third charge), answer same aayega — equilibrium position is completely independent of the third charge!"',
      mapping: 'The equilibrium location x between two fixed charges depends only on q₁ and q₂, though the sign of Q determines whether the equilibrium is stable or unstable.',
      pageRef: 6,
      memeDiagram: {
        caption: 'Book p. 6 — Orange #SKC box on third placing charge',
        page: 13,
        kind: 'meme',
        box: [80, 625, 225, 890]
      }
    },
    {
      title: 'SKC: Solid-Angle Disc Flux Formula ("Mat Bhoolna!")',
      trick: '"Bahut important formula hai ye mat bhoolna: Flux through a disc Φ = (q / 2ε₀)(1 − cosθ)!"',
      mapping: 'Half-cone angle θ from point charge q to rim of circular disc immediately gives flux without integration.',
      pageRef: 26,
      memeDiagram: {
        caption: 'Book p. 26 — Solid-angle Disc Flux formula + Saleem Sir',
        page: 33,
        kind: 'meme',
        box: [545, 108, 745, 488]
      }
    },
    {
      title: 'SKC: Torque Independence (F_net = 0) & Dipole Alignment',
      trick: '"Agar system par net force zero hai, toh har point ke about torque same aayega! Aur uniform EF chahti hai ki P⃗ hamesha E⃗ ke parallel rahe!"',
      mapping: 'In a uniform E-field, τ = p × E is independent of pivot choice because F_net = 0, and stable equilibrium aligns p parallel to E.',
      pageRef: 48,
      memeDiagram: {
        caption: 'Book p. 48 — #SKC Torque & Dipole Alignment hearts + W_ext box',
        page: 55,
        kind: 'meme',
        box: [75, 132, 220, 475]
      }
    }
  ],
  importantPoints: [
    {
      title: 'Kaam Ka Dabba: Gauss Law & Closed Surface Guarantee',
      category: 'Kaam Ka Dabba',
      detailHtml: `
        <ul>
          <li>\\(\\Phi_{\\text{net}} = \\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{in}}}{\\varepsilon_0}\\)</li>
          <li>\\(\\vec{E}\\) on LHS is due to <strong>ALL charges</strong> (both inside and outside the Gaussian surface).</li>
          <li>\\(q_{\\text{in}}\\) on RHS includes <strong>ONLY enclosed charges</strong>.</li>
          <li><em>"Iski guarantee main nahi de sakta!"</em> — Individual surface \\(\\Phi\\) depends on outside charges too; only <em>total closed flux</em> is independent of outside charges!</li>
        </ul>
      `,
      diagram: {
        caption: 'Book p. 24 — #काम का डब्बा Gauss Law + Saleem Sir meme',
        page: 31,
        kind: 'dabba',
        box: [598, 512, 892, 895]
      }
    },
    {
      title: 'Kaam Ka Dabba: Energy, Work & Thanos Master Formulas',
      category: 'Kaam Ka Dabba',
      detailHtml: `
        <ul>
          <li>\\(\\vec{F} = q\\vec{E}\\), \\(U = qV\\), \\(\\Delta U = q\\Delta V\\)</li>
          <li>\\(K_i + U_i = K_f + U_f\\) (Thanos Mechanical Energy Conservation)</li>
          <li>Point charge \\(Q\\) at distance \\(r\\): \\(E = \\frac{kQ}{r^2}\\), \\(V = \\frac{kQ}{r}\\)</li>
          <li>Moving \\(+1\\,\\text{C}\\) slowly from \\(\\infty\\) to \\(A\\): \\(W_{\\text{ext}} = V_A\\)</li>
          <li>Self-Potential Energy: Shell \\(= \\frac{kQ^2}{2R}\\), Solid sphere \\(= \\frac{3kQ^2}{5R}\\)</li>
        </ul>
      `,
      diagram: {
        caption: 'Book p. 34 — #काम का डब्बा Thanos Energy Master Box',
        page: 41,
        kind: 'dabba',
        box: [538, 512, 728, 892]
      }
    },
    {
      title: 'Kaam Ka Dabba: Dipole Equilibrium & Oscillation Summary',
      category: 'Kaam Ka Dabba',
      detailHtml: `
        <ul>
          <li>\\(\\vec{\\tau} = \\vec{p}\\times\\vec{E}\\; (pE\\sin\\theta)\\), \\(U = -\\vec{p}\\cdot\\vec{E}\\; (-pE\\cos\\theta)\\)</li>
          <li>\\(\\theta = 0^\\circ\\): \\(\\tau = 0, U_{\\min} = -pE\\) — <strong>Stable Equilibrium</strong> (\\(T = 2\\pi\\sqrt{I/pE}\\))</li>
          <li>\\(\\theta = 180^\\circ\\): \\(\\tau = 0, U_{\\max} = +pE\\) — <strong>Unstable Equilibrium</strong></li>
          <li>\\(\\theta = 90^\\circ\\): \\(\\tau_{\\max} = pE, U = 0\\) — No equilibrium</li>
          <li>External work to rotate from \\(\\theta_1\\) to \\(\\theta_2\\): \\(W_{\\text{ext}} = pE(\\cos\\theta_1 - \\cos\\theta_2)\\)</li>
        </ul>
      `,
      diagram: {
        caption: 'Book p. 49 — #काम का डब्बा Dipole Summary Box',
        page: 56,
        kind: 'dabba',
        box: [240, 512, 368, 892]
      }
    },
    {
      title: 'Graph Summary: E vs r Across Charge Pairs',
      category: 'Graph',
      detailHtml: `
        <p>Memorize the zero-crossings and asymptotes of \\(E\\) vs \\(x\\) (Book p. 14):</p>
        <ul>
          <li><strong>\\(+Q\\) alone:</strong> \\(+\\infty\\) to right of \\(Q\\), \\(-\\infty\\) to left.</li>
          <li><strong>\\(+Q, +Q\\):</strong> Crosses zero at exact midpoint.</li>
          <li><strong>\\(+Q, +4Q\\):</strong> Crosses zero closer to \\(+Q\\) (at \\(1/3\\) separation).</li>
          <li><strong>\\(+Q, -Q\\):</strong> Never zero between them; reaches minimum magnitude at midpoint!</li>
          <li><strong>\\(-q, +4q\\):</strong> Zero lies outside, to the left of \\(-q\\) (smaller magnitude).</li>
        </ul>
      `,
      diagram: {
        caption: 'E vs r graphs for point charge combinations (Book p. 14)',
        page: 21,
        kind: 'graph',
        box: [280, 505, 895, 895],
        fallbackSvg: `<svg viewBox="0 0 320 130" xmlns="http://www.w3.org/2000/svg"><line x1="15" y1="65" x2="305" y2="65" stroke="#0284c7" stroke-width="1.2"/><line x1="85" y1="12" x2="85" y2="118" stroke="#64748b" stroke-dasharray="3 3"/><line x1="235" y1="12" x2="235" y2="118" stroke="#64748b" stroke-dasharray="3 3"/><path d="M 92 16 C 110 55, 130 65, 140 65 C 160 65, 200 72, 228 115" fill="none" stroke="#db2777" stroke-width="2"/><circle cx="85" cy="65" r="3" fill="#2563eb"/><text x="72" y="55" font-size="10">+Q</text><circle cx="235" cy="65" r="3" fill="#2563eb"/><text x="242" y="55" font-size="10">+4Q</text><text x="135" y="53" font-size="10" fill="#059669">E = 0</text></svg>`
      }
    },
    {
      title: 'Trap Alert: 3F & 4F Vector Addition Trap ("5F + F = 6F NAHI!")',
      category: 'Trap',
      detailHtml: '<p>When a corner of a square experiences \\(3F(-\\hat{i})\\), \\(4F(-\\hat{j})\\), and diagonal \\(F(-\\frac{\\hat{i}+\\hat{j}}{\\sqrt{2}})\\), the resultant of \\(3F\\) and \\(4F\\) has magnitude \\(5F\\) at \\(53^\\circ\\)—NOT \\(45^\\circ\\)! Never write \\(5F + F = 6F\\).</p>',
      diagram: {
        caption: 'Book p. 3 — "Shock laga laga / 5F+F=6F" Pink Trap Box',
        page: 10,
        kind: 'dabba',
        box: [85, 512, 188, 888]
      }
    },
    {
      title: 'Formula: Ring, Disc & Solid Sphere Very Important Results',
      category: 'Formula',
      detailHtml: `
        <p>For any sphere with \\(\\rho = f(r)\\):</p>
        <ul>
          <li>\\(Q_{\\text{total}} = \\int_0^R \\rho(r)\\cdot 4\\pi r^2\\,dr\\)</li>
          <li>Inside (\\(r < R\\)): \\(E\\cdot 4\\pi r^2 = \\frac{1}{\\varepsilon_0}\\int_0^r \\rho(r)\\cdot 4\\pi r^2\\,dr\\)</li>
          <li>Outside (\\(r > R\\)): \\(E\\cdot 4\\pi r^2 = \\frac{Q_{\\text{total}}}{\\varepsilon_0}\\)</li>
        </ul>
      `,
      diagram: {
        caption: 'Book p. 28 — Solid Sphere Very Important Result Box',
        page: 35,
        kind: 'dabba',
        box: [725, 172, 892, 422]
      }
    }
  ]
};
