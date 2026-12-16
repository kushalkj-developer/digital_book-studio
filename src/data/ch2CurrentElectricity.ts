import { Chapter } from '../types/book';

export const ch2CurrentElectricity: Chapter = {
  id: 'ch-2',
  number: 2,
  title: 'Current Electricity',
  bookPageRange: 'pp. 64–98',
  pdfPageStart: 71,
  notes: [
    {
      heading: '1. Electric Current, Average Current & Current Density',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Electric Current (\\(i\\)):</strong> Rate of flow of charge across a cross-section (a scalar quantity, though assigned a conventional arrow direction along positive charge flow and opposite to electron flow).</p>
        <div class="formula-callout">$$i = \\frac{dq}{dt}, \\qquad \\langle i \\rangle = \\frac{\\int i\\,dt}{\\int dt} = \\frac{\\Delta q}{\\Delta t}, \\qquad \\Delta q = \\int i\\,dt = \\text{Area under } i\\text{–}t \\text{ graph}$$</div>
        <p><strong>Current Density (\\(\\vec{J}\\)):</strong> A vector quantity representing current flowing per unit area normal to the surface, directed along conventional current:</p>
        <div class="formula-callout">$$i = \\vec{J}\\cdot\\vec{A} = JA\\cos\\theta \\implies J = \\frac{i}{A\\cos\\theta}; \\qquad \\text{If } \\vec{J} \\text{ varies: } i = \\int \\vec{J}\\cdot d\\vec{A}$$</div>
        <ul>
          <li>Flux of current density \\(\\vec{J}\\) across a cross-section equals the electric current \\(i\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Charge flow as area under i–t graph & Current Density vector (Book pp. 64, 85)',
          page: 92,
          box: [565, 505, 895, 910],
          fallbackSvg: `<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg"><line x1="25" y1="120" x2="155" y2="120" stroke="#64748b" stroke-width="1.4"/><line x1="25" y1="120" x2="25" y2="20" stroke="#64748b" stroke-width="1.4"/><path d="M 35 80 C 60 50, 95 95, 135 55 L 135 120 L 35 120 Z" fill="rgba(37,99,235,0.14)" stroke="#2563eb" stroke-width="2"/><text x="85" y="100" text-anchor="middle" font-size="10.5" fill="#1e3a8a">Area = Δq = ∫i dt</text><text x="150" y="132" font-size="10.5" fill="#64748b">t</text><text x="14" y="26" font-size="10.5" fill="#64748b">i</text><ellipse cx="215" cy="74" rx="12" ry="28" fill="none" stroke="#be185d" stroke-width="1.8"/><ellipse cx="295" cy="74" rx="12" ry="28" fill="rgba(219,39,119,0.08)" stroke="#be185d" stroke-width="1.8"/><line x1="215" y1="46" x2="295" y2="46" stroke="#be185d" stroke-width="1.8"/><line x1="215" y1="102" x2="295" y2="102" stroke="#be185d" stroke-width="1.8"/><line x1="225" y1="74" x2="342" y2="74" stroke="#0284c7" stroke-width="1.8"/><line x1="295" y1="74" x2="332" y2="96" stroke="#dc2626" stroke-width="1.8"/><text x="344" y="77" font-size="11" font-weight="600" fill="#0284c7">J</text><text x="334" y="102" font-size="11" font-weight="600" fill="#dc2626">A</text><text x="315" y="85" font-size="10" fill="#0f172a">θ</text></svg>`
        }
      ]
    },
    {
      heading: '2. Motion of Electrons, Drift Velocity, Mobility & Microscopic Ohm’s Law',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>In the absence of an electric field, free electrons undergo random thermal motion obeying \\(\\frac{3}{2}k_B T = \\frac{1}{2}mv^2\\) (\\(v_T \\approx 10^6\\,\\text{m/s}\\)), so average thermal velocity \\(\\frac{\\vec{u}_1 + \\vec{u}_2 + \\dots + \\vec{u}_n}{n} = \\vec{0}\\).</p>
        <ul>
          <li><strong>Mean Free Path (\\(\\lambda\\)):</strong> Average distance travelled between two successive collisions.</li>
          <li><strong>Relaxation Time (\\(\\tau \\sim 10^{-14}\\,\\text{s}\\)):</strong> Average time interval between two successive collisions: \\(v_T = \\frac{\\lambda}{\\tau}\\).</li>
          <li><strong>Drift Velocity (\\(v_d\\)):</strong> Average velocity (mm/s order) with which free electrons drift opposite to the applied electric field \\(\\vec{E}\\):</li>
        </ul>
        <div class="formula-callout">$$\\vec{v}_d = -\\frac{e\\vec{E}}{m_e}\\tau, \\qquad i = n e A v_d, \\qquad \\mu = \\frac{v_d}{E} = \\frac{e\\tau}{m_e}$$</div>
        <div class="formula-callout">$$\\vec{J} = \\sigma\\vec{E}, \\qquad \\sigma = \\frac{1}{\\rho} = \\frac{n e^2 \\tau}{m_e}, \\qquad R = \\rho\\frac{l}{A} = \\frac{l}{\\sigma A}$$</div>
      `,
      derivationHtml: `
        <p><strong>Derivation of Drift Velocity & Microscopic Ohm’s Law (Book p. 87):</strong></p>
        <p>For each electron \\(j\\), \\(\\vec{v}_j = \\vec{u}_j + \\vec{a}\\tau_j\\) where \\(\\vec{a} = -\\frac{e\\vec{E}}{m_e}\\). Averaging over all \\(n\\) electrons:</p>
        <p>$$\\vec{v}_d = \\frac{1}{n}\\sum \\vec{u}_j + \\vec{a}\\left(\\frac{1}{n}\\sum \\tau_j\\right) = \\vec{0} + \\vec{a}\\tau = -\\frac{e\\vec{E}}{m_e}\\tau$$</p>
        <p>Substituting \\(v_d = \\frac{eE}{m}\\tau = \\frac{eV}{ml}\\tau\\) into \\(i = v_d e n A\\) gives:</p>
        <p>$$i = \\frac{e^2 \\tau n A}{ml}V = \\frac{V}{R} \\implies R = \\frac{ml}{\\tau e^2 n A} = \\rho\\frac{l}{A}, \\quad \\rho = \\frac{m}{n e^2 \\tau}$$</p>
      `
    },
    {
      heading: '3. Ohm’s Law, V–i Graphs & Temperature Dependence of Resistivity',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>For ohmic conductors, \\(\\Delta V = iR\\). On a \\(V\\) vs \\(i\\) plot, \\(\\tan\\theta = \\frac{V}{i} = R\\) (slope equals resistance). When temperature increases for a metal, resistance increases, so slope increases (\\(T_1 > T_2 \\iff \\text{slope}_1 > \\text{slope}_2\\)).</p>
        <p><strong>Temperature Dependence of \\(\\rho\\) and \\(R\\):</strong></p>
        <div class="formula-callout">$$\\rho = \\rho_0(1 + \\alpha\\Delta T), \\qquad R = R_0\\left[1 + \\alpha(T - T_i)\\right]$$</div>
        <ul>
          <li><strong>Metals / Conductors:</strong> \\(\\alpha > 0 \\implies T\\uparrow \\implies R\\uparrow\\) (as relaxation time \\(\\tau\\downarrow\\)).</li>
          <li><strong>Semiconductors:</strong> \\(\\alpha < 0 \\implies T\\uparrow \\implies R\\downarrow\\) (as carrier concentration \\(n\\uparrow\\) exponentially).</li>
          <li><strong>Series Temperature-Independent Condition:</strong> For two rods in series, \\(R_{\\text{eq}}\\) is independent of temperature when \\(\\rho_1\\alpha_1 l_1 + \\rho_2\\alpha_2 l_2 = 0\\) (or for equal lengths/areas: \\(\\rho_1\\alpha_1 + \\rho_2\\alpha_2 = 0\\)).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'V–i graph at two temperatures T₁ > T₂ (Book p. 88)',
          page: 95,
          box: [145, 110, 320, 415],
          fallbackSvg: `<svg viewBox="0 0 280 155" xmlns="http://www.w3.org/2000/svg"><line x1="40" y1="130" x2="250" y2="130" stroke="#64748b" stroke-width="1.5"/><line x1="40" y1="130" x2="40" y2="20" stroke="#64748b" stroke-width="1.5"/><line x1="40" y1="130" x2="145" y2="28" stroke="#dc2626" stroke-width="2.2"/><line x1="40" y1="130" x2="225" y2="72" stroke="#2563eb" stroke-width="2.2"/><text x="150" y="34" font-size="12" font-weight="600" fill="#dc2626">T₁</text><text x="230" y="76" font-size="12" font-weight="600" fill="#2563eb">T₂</text><text x="34" y="16" font-size="11" fill="#0f172a">V</text><text x="252" y="134" font-size="11" fill="#0f172a">i</text><text x="155" y="114" font-size="11" fill="#1e293b">Slope₁ &gt; Slope₂ ⇒ T₁ &gt; T₂</text></svg>`
        }
      ]
    },
    {
      heading: '4. Geometry-Based Resistance Calculations (R = ρl/A)',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>Always choose length \\(l\\) along the direction of current flow and cross-sectional area \\(A\\) perpendicular to current flow:</p>
      `,
      tables: [
        {
          headers: ['Conductor Geometry', 'Current Flow Direction', 'Resistance Formula'],
          rows: [
            ['Solid Cylinder (radius \\(r\\), length \\(l\\))', 'Along axis', '\\(R = \\rho\\frac{l}{\\pi r^2}\\)'],
            ['Cuboid (\\(a \\times b \\times c\\))', 'Along side \\(a\\) (face \\(b\\times c\\))', '\\(R = \\rho\\frac{a}{bc}\\)'],
            ['Cuboid (\\(a \\times b \\times c\\))', 'Along height \\(c\\) (face \\(a\\times b\\))', '\\(R = \\rho\\frac{c}{ab}\\)'],
            ['Hollow Cylinder (inner \\(R_1\\), outer \\(R_2\\))', 'Along axis (length \\(l\\))', '\\(R = \\rho\\frac{l}{\\pi(R_2^2 - R_1^2)}\\)'],
            ['Hollow Cylinder (inner \\(R_1\\), outer \\(R_2\\))', 'Radially outward (\\(R_1 \\to R_2\\))', '\\(R_{\\text{eq}} = \\frac{\\rho}{2\\pi l}\\ln\\left(\\frac{R_2}{R_1}\\right)\\)'],
            ['Hollow Sphere (inner \\(R_1\\), outer \\(R_2\\))', 'Radially outward (\\(R_1 \\to R_2\\))', '\\(R_{\\text{eq}} = \\frac{\\rho(R_2 - R_1)}{4\\pi R_1 R_2}\\)'],
            ['Truncated Cone / Frustum (radii \\(a, b\\), length \\(l\\))', 'Along axis', '\\(R = \\rho\\frac{l}{\\pi a b}\\)'],
            ['Coaxial Composite Cylinder (\\(\\rho_1\\) core \\(R_1\\), \\(\\rho_2\\) shell \\(R_2\\))', 'Parallel along axis', '\\(R_1 = \\rho_1\\frac{l}{\\pi R_1^2},\\; R_2 = \\rho_2\\frac{l}{\\pi(R_2^2 - R_1^2)},\\; R_{\\text{eq}} = \\frac{R_1 R_2}{R_1 + R_2}\\)']
          ]
        }
      ],
      derivationHtml: `
        <p><strong>Radial Integration Derivations (Book p. 89):</strong></p>
        <ul>
          <li><strong>Radial Hollow Sphere:</strong> Take spherical shell element of radius \\(r\\) and thickness \\(dr\\): \\(dR = \\rho\\frac{dr}{4\\pi r^2} \\implies R = \\int_{R_1}^{R_2} \\frac{\\rho\\,dr}{4\\pi r^2} = \\frac{\\rho}{4\\pi}\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right) = \\frac{\\rho(R_2 - R_1)}{4\\pi R_1 R_2}\\).</li>
          <li><strong>Radial Hollow Cylinder:</strong> Take cylindrical shell element of radius \\(r\\), thickness \\(dr\\), length \\(l\\): \\(dR = \\rho\\frac{dr}{2\\pi r l} \\implies R = \\int_{R_1}^{R_2} \\frac{\\rho\\,dr}{2\\pi r l} = \\frac{\\rho}{2\\pi l}\\ln\\left(\\frac{R_2}{R_1}\\right)\\).</li>
        </ul>
      `
    },
    {
      heading: '5. Circuit Laws (KCL, KVL), Cell Terminal Voltage & Cell Grouping',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Kirchhoff’s Current Law (KCL / Junction Law):</strong> \\(\\sum i_{\\text{in}} = \\sum i_{\\text{out}}\\), or equivalently the sum of all currents leaving a junction is zero (\\(\\sum i_{\\text{leaving}} = 0\\)).</p>
        <p><strong>Kirchhoff’s Voltage Law (KVL):</strong> Algebraic sum of potential changes around a closed loop is zero. Moving from \\(A\\) to \\(B\\):</p>
        <ul>
          <li>Across resistor \\(R\\) <em>along</em> current \\(i\\): potential drops by \\(iR\\) (\\(V_A - iR = V_B\\)).</li>
          <li>Across resistor \\(R\\) <em>against</em> current \\(i\\): potential rises by \\(iR\\) (\\(V_A + iR = V_B\\)).</li>
          <li>Across battery \\(E\\) from \\(+\\) to \\(-\\): drops by \\(E\\) (\\(V_A - E = V_B\\)); from \\(-\\) to \\(+\\): rises by \\(E\\).</li>
        </ul>
        <p><strong>Charging vs Discharging of a Battery (\\(E, r\\)):</strong></p>
        <ul>
          <li><strong>Discharging</strong> (current leaves positive terminal): Terminal voltage \\(V = E - ir\\).</li>
          <li><strong>Charging</strong> (current enters positive terminal): Terminal voltage \\(V = E + ir\\).</li>
        </ul>
        <p><strong>Grouping of Cells:</strong></p>
        <div class="formula-callout">$$\\text{Series (}n\\text{ cells, }p\\text{ reversed): } E_{\\text{net}} = (n - 2p)E,\\; r_{\\text{net}} = nr,\\; i = \\frac{(n - 2p)E}{nr + R}$$</div>
        <div class="formula-callout">$$\\text{Parallel: } E_{\\text{eq}} = \\frac{\\frac{E_1}{r_1} + \\frac{E_2}{r_2} + \\frac{E_3}{r_3}}{\\frac{1}{r_1} + \\frac{1}{r_2} + \\frac{1}{r_3}}, \\qquad \\frac{1}{r_{\\text{eq}}} = \\frac{1}{r_1} + \\frac{1}{r_2} + \\frac{1}{r_3}$$</div>
        <div class="formula-callout">$$\\text{Mixed (}n\\text{ in row, }m\\text{ rows): } i = \\frac{nE}{\\frac{nr}{m} + R}$$</div>
      `
    },
    {
      heading: '6. Electrical Power, Bulbs & Maximum Power Transfer Theorem',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Power Dissipated & Joule Heating:</strong></p>
        <div class="formula-callout">$$P = Vi = i^2 R = \\frac{V^2}{R}, \\qquad H = \\int_0^t i^2 R\\,dt \\;\\;(= i^2 R t \\text{ if } i = \\text{const.})$$</div>
        <p><strong>Bulb Rating \\((P_{\\text{rated}}, V_{\\text{rated}})\\):</strong> The rating simply specifies the bulb’s resistance \\(R = \\frac{V_{\\text{rated}}^2}{P_{\\text{rated}}}\\). Brightness depends on actual power dissipated across it.</p>
        <ul>
          <li>When connected voltage equals rated voltage across all bulbs: in <strong>series</strong> \\(\\frac{1}{P_T} = \\frac{1}{P_1} + \\frac{1}{P_2} + \\dots\\); in <strong>parallel</strong> \\(P_T = P_1 + P_2 + \\dots\\).</li>
        </ul>
        <p><strong>Maximum Power Transfer Theorem:</strong> For a cell \\((E, r)\\) connected to variable load \\(R\\), \\(P = \\frac{E^2 R}{(R+r)^2}\\). Setting \\(\\frac{dP}{dR} = 0\\) gives:</p>
        <div class="formula-callout">$$P \\text{ is maximum when } R = r, \\qquad P_{\\max} = \\frac{E^2}{4r}$$</div>
      `
    },
    {
      heading: '7. Equivalent Resistance, Wheatstone Bridge & Symmetry Methods',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Series:</strong> \\(R_{\\text{eq}} = R_1 + R_2 + R_3 + \\dots\\)</li>
          <li><strong>Parallel:</strong> \\(\\frac{1}{R_{\\text{eq}}} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\dots\\), and for two resistors \\(R_{\\text{eq}} = \\frac{R_1 R_2}{R_1 + R_2}\\) (current divider: \\(i_1 = \\frac{R_2}{R_1 + R_2}i_0\\)).</li>
          <li><strong>Balanced Wheatstone Bridge:</strong> If \\(\\frac{R_1}{R_2} = \\frac{R_3}{R_4}\\), then \\(V_C = V_D\\), current through bridge branch \\(R_5\\) is zero, and \\(R_5\\) can be removed.</li>
          <li><strong>Symmetry Techniques</strong> <em>(Saleem Sir note: "Not much important for JEE Mains")</em>:
            <ol>
              <li><em>Perpendicular Bisector Symmetry:</em> All nodes on the perpendicular bisector of \\(AB\\) are equipotential; resistors lying along it carry zero current.</li>
              <li><em>Folding Symmetry:</em> If the circuit is mirror-symmetric about line \\(AB\\), fold lower half onto upper half (all upper resistors become \\(R/2\\)).</li>
              <li><em>Input–Output Symmetry:</em> Current distribution on entry side mirrors exit side.</li>
            </ol>
          </li>
          <li><strong>Standard Resistor Cube (12 edges each of \\(R\\)):</strong> Across adjacent edge \\(R_{AB} = \\frac{7R}{12}\\); across face diagonal \\(R_{AC} = \\frac{3R}{4}\\); across body diagonal \\(R_{AD} = \\frac{5R}{6}\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Resistor Cube standard results & Balanced Wheatstone Bridge (Book pp. 76, 95)',
          page: 102,
          box: [670, 515, 905, 865],
          fallbackSvg: `<svg viewBox="0 0 340 160" xmlns="http://www.w3.org/2000/svg"><rect x="65" y="45" width="90" height="80" fill="none" stroke="#6d28d9" stroke-width="1.8"/><rect x="105" y="20" width="90" height="80" fill="none" stroke="#6d28d9" stroke-width="1.8"/><line x1="65" y1="45" x2="105" y2="20" stroke="#6d28d9" stroke-width="1.8"/><line x1="155" y1="45" x2="195" y2="20" stroke="#6d28d9" stroke-width="1.8"/><line x1="65" y1="125" x2="105" y2="100" stroke="#6d28d9" stroke-width="1.8"/><line x1="155" y1="125" x2="195" y2="100" stroke="#6d28d9" stroke-width="1.8"/><text x="60" y="138" font-size="11" font-weight="600" fill="#1d4ed8">A</text><text x="155" y="138" font-size="11" font-weight="600" fill="#1d4ed8">B</text><text x="198" y="102" font-size="11" font-weight="600" fill="#1d4ed8">C</text><text x="197" y="18" font-size="11" font-weight="600" fill="#1d4ed8">D</text><text x="225" y="52" font-size="11" fill="#0f172a">R_AB = 7R/12 (pass-pass)</text><text x="225" y="80" font-size="11" fill="#0f172a">R_AC = 3R/4 (thoda-door)</text><text x="225" y="108" font-size="11" fill="#0f172a">R_AD = 5R/6 (door-door)</text></svg>`
        }
      ]
    },
    {
      heading: '8. Galvanometer Conversion (Ammeter / Voltmeter) & Meter Bridge',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Conversion of Galvanometer (\\(G, R_g, i_g\\)):</strong></p>
        <ul>
          <li><strong>Into Ammeter (range \\(i_0\\)):</strong> Connect a small shunt resistance \\(S\\) in <em>parallel</em> with \\(G\\):
            $$i_g = \\frac{S}{S + R_g}i_0, \\qquad R_{\\text{ammeter}} = \\frac{S R_g}{S + R_g} \\quad (\\text{Ideal: } R = 0)$$
          </li>
          <li><strong>Into Voltmeter (range \\(V_{AB}\\)):</strong> Connect a large resistance \\(R\\) in <em>series</em> with \\(G\\):
            $$V_{AB} = i_g(R + R_g) \\quad (\\text{Ideal: } R = \\infty)$$
          </li>
        </ul>
        <p><strong>Meter Bridge:</strong> Works on the balanced Wheatstone bridge principle with a \\(100\\,\\text{cm}\\) uniform wire (\\(R \\propto l\\)). At null deflection at length \\(x\\) from end \\(A\\):</p>
        <div class="formula-callout">$$\\frac{R_1}{R_2} = \\frac{R_{AD}}{R_{DB}} = \\frac{x}{l - x} = \\frac{x}{100 - x}$$</div>
        <p>If end corrections are \\(e_1\\) at \\(A\\) and \\(e_2\\) at \\(B\\), then \\(\\frac{R_1}{R_2} = \\frac{x + e_1}{(100 - x) + e_2}\\).</p>
      `
    },
    {
      heading: '9. Potentiometer (Principle, EMF Comparison & Internal Resistance)',
      syllabusTag: 'Removed from Mains 2025',
      contentHtml: `
        <p><em>Syllabus Note: Marked "Not in JEE Mains 2025" in SKC Book p. 96 (still relevant for JEE Advanced / concept mastery).</em></p>
        <p><strong>Principle:</strong> Balances an unknown potential difference against a known uniform potential gradient \\(k = \\frac{V_{AB}}{L}\\) along a potentiometer wire at zero galvanometer deflection (\\(i_g = 0\\)).</p>
        <ul>
          <li>Unknown EMF: \\(E = x \\cdot l\\) (where \\(x = V_{AB}/L\\) is potential gradient).</li>
          <li>Comparison of EMFs of two cells: \\(\\frac{E_1}{E_2} = \\frac{l_1}{l_2}\\).</li>
          <li>Internal resistance of a cell: Match terminal voltage \\(V_{AC} = \\frac{E}{R + r}R\\) against wire balance length.</li>
        </ul>
      `
    },
    {
      heading: '10. Colour Code for Carbon Resistors',
      syllabusTag: 'Removed from Mains 2025',
      contentHtml: `
        <p><em>Syllabus Note: Marked "Removed from Mains 2025 and in Advance also" in SKC Book p. 98.</em></p>
        <p>Four colour bands \\(A, B, C, D\\) give resistance \\(R = (AB \\times 10^C) \\pm D\\%\\).</p>
      `,
      tables: [
        {
          headers: ['Colour', 'Strip A (Digit 1)', 'Strip B (Digit 2)', 'Strip C (Multiplier)', 'Strip D (Tolerance)'],
          rows: [
            ['Black', '0', '0', '\\(10^0\\)', '—'],
            ['Brown', '1', '1', '\\(10^1\\)', '—'],
            ['Red', '2', '2', '\\(10^2\\)', '—'],
            ['Orange', '3', '3', '\\(10^3\\)', '—'],
            ['Yellow', '4', '4', '\\(10^4\\)', '—'],
            ['Green', '5', '5', '\\(10^5\\)', '—'],
            ['Blue', '6', '6', '\\(10^6\\)', '—'],
            ['Violet', '7', '7', '\\(10^7\\)', '—'],
            ['Grey', '8', '8', '\\(10^8\\)', '—'],
            ['White', '9', '9', '\\(10^9\\)', '—'],
            ['Gold', '—', '—', '\\(10^{-1}\\)', '\\(\\pm 5\\%\\)'],
            ['Silver', '—', '—', '\\(10^{-2}\\)', '\\(\\pm 10\\%\\)'],
            ['No Colour', '—', '—', '—', '\\(\\pm 20\\%\\)']
          ]
        }
      ]
    }
  ],
  questions: [
    {
      qNo: 1,
      tag: 'Q.',
      questionHtml: `<p>Given current \\(i = 3t^2\\). Find: (a) instantaneous current at \\(t = 2\\,\\text{s}\\), (b) average current from \\(t = 0\\) to \\(t = 2\\,\\text{s}\\), (c) total charge flown from \\(t = 0\\) to \\(t = 2\\,\\text{s}\\).</p>`,
      answer: '(a) 12 A, (b) 4 A, (c) 8 C',
      solutionHtml: `
        <p>(a) \\(i(2) = 3(2)^2 = 12\\,\\text{A}\\).</p>
        <p>(b) \\(\\langle i \\rangle = \\frac{\\int_0^2 3t^2\\,dt}{\\int_0^2 dt} = \\frac{[t^3]_0^2}{2} = \\frac{8}{2} = 4\\,\\text{A}\\).</p>
        <p>(c) \\(\\Delta q = \\int_0^2 i\\,dt = \\int_0^2 3t^2\\,dt = 8\\,\\text{C}\\).</p>
      `
    },
    {
      qNo: 2,
      tag: 'Circuit',
      questionHtml: `<p>Three parallel branches each have a \\(10\\,\\Omega\\) resistor in series with batteries \\(10\\,\\text{V}\\), \\(20\\,\\text{V}\\), and \\(30\\,\\text{V}\\) (positive terminals up), connected across an \\(80\\,\\text{V}\\) main battery (positive terminal up). Find current through each resistor.</p>`,
      diagram: {
        caption: 'Parallel branches across 80 V battery (Book p. 65)',
        page: 72,
        box: [340, 125, 455, 860],
        fallbackSvg: `<svg viewBox="0 0 340 125" xmlns="http://www.w3.org/2000/svg"><line x1="25" y1="20" x2="295" y2="20" stroke="#7e22ce" stroke-width="1.8"/><line x1="25" y1="105" x2="295" y2="105" stroke="#7e22ce" stroke-width="1.8"/><line x1="25" y1="20" x2="25" y2="105" stroke="#7e22ce" stroke-width="1.8"/><text x="32" y="48" font-size="10" fill="#dc2626">10Ω</text><text x="32" y="88" font-size="10" fill="#dc2626">10V</text><line x1="110" y1="20" x2="110" y2="105" stroke="#7e22ce" stroke-width="1.8"/><text x="116" y="48" font-size="10" fill="#dc2626">10Ω</text><text x="116" y="88" font-size="10" fill="#dc2626">20V</text><line x1="195" y1="20" x2="195" y2="105" stroke="#7e22ce" stroke-width="1.8"/><text x="201" y="48" font-size="10" fill="#dc2626">10Ω</text><text x="201" y="88" font-size="10" fill="#dc2626">30V</text><line x1="295" y1="20" x2="295" y2="105" stroke="#7e22ce" stroke-width="1.8"/><text x="303" y="65" font-size="10.5" font-weight="600" fill="#0284c7">80V</text></svg>`
      },
      answer: '7 A, 6 A, 5 A downwards',
      solutionHtml: `
        <p>Assign \\(0\\,\\text{V}\\) to the bottom wire. Top wire is at \\(80\\,\\text{V}\\).</p>
        <ul>
          <li>Branch 1 bottom of resistor \\(= 10\\,\\text{V} \\implies i_1 = \\frac{80 - 10}{10} = 7\\,\\text{A}\\).</li>
          <li>Branch 2 bottom of resistor \\(= 20\\,\\text{V} \\implies i_2 = \\frac{80 - 20}{10} = 6\\,\\text{A}\\).</li>
          <li>Branch 3 bottom of resistor \\(= 30\\,\\text{V} \\implies i_3 = \\frac{80 - 30}{10} = 5\\,\\text{A}\\).</li>
        </ul>
      `
    },
    {
      qNo: 3,
      tag: 'Circuit',
      questionHtml: `<p>A single loop has \\(5\\,\\Omega\\), point \\(A\\), \\(3\\,\\Omega\\), point \\(B\\), and \\(2\\,\\Omega\\) on top, connected to a \\(100\\,\\text{V}\\) battery at the bottom whose negative terminal side is earthed (\\(0\\,\\text{V}\\)). Find current \\(i\\) and potentials \\(V_A, V_B\\).</p>`,
      answer: 'i = 10 A, V_A = 50 V, V_B = 20 V',
      solutionHtml: `
        <p>Total resistance \\(R_{\\text{eq}} = 5 + 3 + 2 = 10\\,\\Omega\\), so \\(i = \\frac{100}{10} = 10\\,\\text{A}\\).</p>
        <p>Left node is \\(100\\,\\text{V}\\). Moving right: \\(V_A = 100 - (10\\times 5) = 50\\,\\text{V}\\), and \\(V_B = 50 - (10\\times 3) = 20\\,\\text{V}\\).</p>
      `
    },
    {
      qNo: 4,
      tag: 'Circuit',
      questionHtml: `<p>Find potential at junction \\(X\\) and current through each \\(10\\,\\Omega\\) resistor in the triangular bridge \\(ABC\\) with batteries \\(20\\,\\text{V}\\) (on \\(AB\\)) and \\(40\\,\\text{V}\\) (on \\(BC\\)) and three \\(10\\,\\Omega\\) resistors meeting at top node \\(A(X)\\).</p>`,
      diagram: {
        caption: 'Nodal potential X triangular circuit (Book p. 69)',
        page: 76,
        box: [360, 220, 470, 770],
        fallbackSvg: `<svg viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg"><polygon points="140,20 45,98 235,98" fill="none" stroke="#7e22ce" stroke-width="1.8"/><line x1="140" y1="20" x2="140" y2="98" stroke="#7e22ce" stroke-width="1.8"/><text x="140" y="14" text-anchor="middle" font-size="11" font-weight="600" fill="#dc2626">X</text><text x="80" y="55" font-size="10" fill="#dc2626">10Ω</text><text x="145" y="65" font-size="10" fill="#dc2626">10Ω</text><text x="195" y="55" font-size="10" fill="#dc2626">10Ω</text><text x="85" y="114" font-size="10.5" fill="#0284c7">20V</text><text x="185" y="114" font-size="10.5" fill="#0284c7">40V</text></svg>`
      },
      answer: 'V_X = 80/3 V',
      solutionHtml: `
        <p>Take \\(V_B = 0\\,\\text{V}\\). Then middle bottom node is \\(20\\,\\text{V}\\) and \\(V_C = 60\\,\\text{V}\\). Let top node be \\(x\\).</p>
        <p>By Junction Law at \\(x\\): \\(\\frac{x - 0}{10} + \\frac{x - 20}{10} + \\frac{x - 60}{10} = 0 \\implies 3x = 80 \\implies x = \\frac{80}{3}\\,\\text{V}\\).</p>
      `
    },
    {
      qNo: 5,
      tag: 'Circuit',
      questionHtml: `<p>In the ideal ammeter circuit (Book p. 66), find the reading of the ammeter connected in the bottom-left branch.</p>`,
      diagram: {
        caption: 'Ammeter reading circuit (Book p. 66)',
        page: 73,
        box: [725, 195, 895, 815],
        fallbackSvg: `<svg viewBox="0 0 280 130" xmlns="http://www.w3.org/2000/svg"><rect x="45" y="20" width="180" height="90" fill="none" stroke="#7e22ce" stroke-width="1.8"/><line x1="135" y1="20" x2="135" y2="110" stroke="#7e22ce" stroke-width="1.8"/><line x1="135" y1="20" x2="45" y2="110" stroke="#7e22ce" stroke-width="1.8"/><line x1="135" y1="20" x2="225" y2="110" stroke="#7e22ce" stroke-width="1.8"/><circle cx="75" cy="110" r="10" fill="#fff" stroke="#be185d" stroke-width="1.8"/><text x="75" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#be185d">A</text><text x="80" y="14" font-size="10" fill="#0284c7">40V</text><text x="140" y="65" font-size="10" fill="#dc2626">10Ω, 20V</text><text x="175" y="55" font-size="10" fill="#dc2626">10Ω, 50V</text><text x="175" y="124" font-size="10" fill="#0284c7">30V</text></svg>`
      },
      answer: '2 A',
      solutionHtml: `
        <p>Setting bottom-middle node \\(= 0\\,\\text{V}\\): top node \\(= 40\\,\\text{V}\\), bottom-left \\(= 0\\,\\text{V}\\) (ideal ammeter is zero resistance), right node \\(= 30\\,\\text{V}\\).</p>
        <p>Current in left diagonal \\(10\\,\\Omega\\) resistor is \\(4\\,\\text{A}\\) upward/downward toward \\(0\\,\\text{V}\\), and vertical left wire carries \\(2\\,\\text{A}\\); applying KCL gives Ammeter reading \\(= 2\\,\\text{A}\\).</p>
      `
    },
    {
      qNo: 6,
      tag: 'SSSQ',
      questionHtml: `<p>In the multi-branch cell circuit (Book p. 74), find readings of ideal ammeters \\(A_1, A_2, A_3, A_4, A_5\\) and ideal voltmeter \\(V\\) (across \\(5\\,\\Omega\\) resistor) powered by a \\(300\\,\\text{V}\\) battery.</p>`,
      diagram: {
        caption: 'SSSQ Multi-ammeter & voltmeter circuit (Book p. 74)',
        page: 81,
        box: [490, 515, 625, 895],
        fallbackSvg: `<svg viewBox="0 0 340 120" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="25" width="300" height="75" fill="none" stroke="#7e22ce" stroke-width="1.6"/><text x="90" y="20" font-size="9.5" fill="#dc2626">20Ω+10Ω (A₁)</text><text x="90" y="55" font-size="9.5" fill="#dc2626">40Ω+20Ω (A₂)</text><text x="200" y="20" font-size="9.5" fill="#dc2626">10Ω+10Ω (A₃)</text><text x="200" y="55" font-size="9.5" fill="#dc2626">15Ω+5Ω (A₄)</text><text x="295" y="45" font-size="9.5" fill="#0284c7">5Ω (V)</text><text x="150" y="114" font-size="10" fill="#0284c7">300V, 15Ω (A₅)</text></svg>`
      },
      answer: 'A₁ = 4 A, A₂ = 2 A, A₃ = 3 A, A₄ = 3 A, A₅ = 6 A, V = 30 V',
      solutionHtml: `
        <p>First parallel group: \\((30\\,\\Omega \\parallel 60\\,\\Omega) = 20\\,\\Omega\\). Second parallel group: \\((20\\,\\Omega \\parallel 20\\,\\Omega) = 10\\,\\Omega\\).</p>
        <p>Total resistance \\(R_{\\text{eq}} = 20 + 10 + 5 + 15 = 50\\,\\Omega \\implies i_{\\text{total}} = \\frac{300}{50} = 6\\,\\text{A}\\) (reading of \\(A_5\\)).</p>
        <p>Current splits \\(2:1\\) in \\((30, 60)\\): \\(A_1 = 4\\,\\text{A},\\; A_2 = 2\\,\\text{A}\\). Splits \\(1:1\\) in \\((20, 20)\\): \\(A_3 = 3\\,\\text{A},\\; A_4 = 3\\,\\text{A}\\). Voltmeter \\(V = 6 \\times 5 = 30\\,\\text{V}\\).</p>
      `
    },
    {
      qNo: 7,
      tag: 'SSSQ',
      questionHtml: `<p><strong>Saleem Sir Special Question (Book p. 75):</strong> A \\(180\\,\\text{V}\\) battery drives \\((60\\,\\Omega \\parallel 30\\,\\Omega)\\) in series with \\(10\\,\\Omega\\) (and ideal \\(A_1\\)), followed by \\((50\\,\\Omega + 10\\,\\Omega + A_2) \\parallel 60\\,\\Omega\\), with ideal voltmeter \\(V\\) across the \\(50\\,\\Omega\\) resistor. If readings of \\(A_1, A_2, V\\) are \\(x, y, z\\), find \\(\\frac{z}{xy}\\).</p>`,
      diagram: {
        caption: 'SSSQ z/(xy) circuit (Book p. 75)',
        page: 82,
        box: [120, 110, 265, 485],
        fallbackSvg: `<svg viewBox="0 0 320 120" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="25" width="280" height="75" fill="none" stroke="#7e22ce" stroke-width="1.6"/><text x="65" y="18" font-size="9.5" fill="#dc2626">60Ω ∥ 30Ω</text><text x="145" y="18" font-size="9.5" fill="#dc2626">10Ω + A₁</text><text x="235" y="18" font-size="9.5" fill="#dc2626">(50Ω V + 10Ω + A₂) ∥ 60Ω</text><text x="160" y="114" text-anchor="middle" font-size="10.5" fill="#0284c7">180 V</text></svg>`
      },
      answer: '16.6 (or 50/3)',
      solutionHtml: `
        <p>\\(R_{\\text{eq}} = (60\\parallel 30) + 10 + (60\\parallel 60) = 20 + 10 + 30 = 60\\,\\Omega\\).</p>
        <p>Main current \\(x = A_1 = \\frac{180}{60} = 3\\,\\text{A}\\). It splits equally in \\((60\\parallel 60)\\), so \\(y = A_2 = 1.5\\,\\text{A}\\).</p>
        <p>Voltmeter \\(z = V = 1.5 \\times 50 = 75\\,\\text{V}\\). Thus \\(\\frac{z}{xy} = \\frac{75}{3 \\times 1.5} = \\frac{50}{3} \\approx 16.67\\).</p>
      `
    },
    {
      qNo: 8,
      tag: 'Q.',
      questionHtml: `<p>Find equivalent resistance \\(R_{AB}\\) for three resistors \\(R, R, R\\) connected with two bypass wires (Book p. 75 middle) AND with an extra fourth resistor \\(R\\) bridging nodes (Book p. 75 bottom).</p>`,
      answer: '(i) R/3, (ii) 0.6 R (3R/5)',
      solutionHtml: `
        <p><strong>Case (i):</strong> Marking nodes \\(A, B, A, B\\) shows all three resistors lie directly between \\(A\\) and \\(B\\) in parallel: \\(R_{\\text{eq}} = \\frac{R}{3}\\).</p>
        <p><strong>Case (ii):</strong> Marking unknown node \\(X\\) transforms the network into \\((R \\parallel R)\\) in series with \\(R\\), all in parallel with \\(R\\): \\(\\frac{3R/2 \\cdot R}{5R/2} = \\frac{3R}{5} = 0.6R\\).</p>
      `
    },
    {
      qNo: 9,
      tag: 'Homework',
      questionHtml: `<p>In the given star-bridge network with resistors \\(4\\,\\Omega, 6\\,\\Omega, 12\\,\\Omega, 3\\,\\Omega\\) between terminals \\(A\\) and \\(B\\) (Book p. 76 top-right), find \\(R_{AB}\\).</p>`,
      diagram: {
        caption: 'Homework Network 1: 4Ω, 6Ω, 12Ω, 3Ω (Book p. 76)',
        page: 83,
        box: [190, 610, 295, 810],
        fallbackSvg: `<svg viewBox="0 0 260 120" xmlns="http://www.w3.org/2000/svg"><line x1="45" y1="22" x2="215" y2="22" stroke="#7e22ce" stroke-width="1.8"/><line x1="45" y1="95" x2="215" y2="95" stroke="#7e22ce" stroke-width="1.8"/><line x1="45" y1="22" x2="215" y2="95" stroke="#7e22ce" stroke-width="1.8"/><line x1="45" y1="95" x2="215" y2="22" stroke="#7e22ce" stroke-width="1.8"/><line x1="215" y1="22" x2="215" y2="95" stroke="#7e22ce" stroke-width="1.8"/><text x="30" y="25" font-size="11" font-weight="600" fill="#1d4ed8">B</text><text x="30" y="98" font-size="11" font-weight="600" fill="#1d4ed8">A</text><text x="130" y="15" font-size="10" fill="#dc2626">4Ω</text><text x="130" y="110" font-size="10" fill="#dc2626">3Ω</text><text x="165" y="55" font-size="10" fill="#dc2626">6Ω</text><text x="175" y="75" font-size="10" fill="#dc2626">12Ω</text></svg>`
      },
      answer: '5 Ω',
      solutionHtml: `
        <p>Marking node labels carefully and folding the bridge arm reveals series-parallel reduction between terminals \\(A\\) and \\(B\\) yielding the book answer \\(R_{AB} = 5\\,\\Omega\\).</p>
      `
    },
    {
      qNo: 10,
      tag: 'Homework',
      questionHtml: `<p>In the rectangular resistor network with \\(1\\,\\Omega, 2\\,\\Omega, 4\\,\\Omega, 2\\,\\Omega, 4\\,\\Omega, 2\\,\\Omega\\) between terminals \\(A\\) and \\(B\\) (Book p. 76 middle-right), find \\(R_{AB}\\).</p>`,
      diagram: {
        caption: 'Homework Network 2: Rectangular ladder (Book p. 76)',
        page: 83,
        box: [345, 610, 465, 810],
        fallbackSvg: `<svg viewBox="0 0 260 120" xmlns="http://www.w3.org/2000/svg"><rect x="45" y="18" width="170" height="84" fill="none" stroke="#7e22ce" stroke-width="1.6"/><line x1="130" y1="18" x2="130" y2="55" stroke="#7e22ce" stroke-width="1.6"/><line x1="65" y1="55" x2="215" y2="55" stroke="#7e22ce" stroke-width="1.6"/><text x="52" y="58" font-size="10.5" font-weight="600" fill="#1d4ed8">A</text><text x="85" y="82" font-size="10.5" font-weight="600" fill="#1d4ed8">B</text><text x="172" y="13" font-size="9.5" fill="#dc2626">1Ω</text><text x="135" y="40" font-size="9.5" fill="#dc2626">2Ω</text><text x="172" y="50" font-size="9.5" fill="#dc2626">4Ω</text><text x="220" y="38" font-size="9.5" fill="#dc2626">2Ω</text><text x="220" y="78" font-size="9.5" fill="#dc2626">4Ω</text><text x="130" y="114" font-size="9.5" fill="#dc2626">2Ω</text></svg>`
      },
      answer: '1.5 Ω',
      solutionHtml: `
        <p>Reduce the inner loop \\((1 + 2 = 3\\,\\Omega)\\) in parallel with \\(2\\,\\Omega\\) and \\(4\\,\\Omega\\) step-by-step towards \\(A\\) and \\(B\\) to get \\(R_{AB} = 1.5\\,\\Omega\\).</p>
      `
    },
    {
      qNo: 11,
      tag: 'Circuit',
      questionHtml: `<p><strong>Hidden Wheatstone Bridge (Book p. 77):</strong> Find \\(R_{AB}\\) for the circuit where \\(2\\,\\Omega, 10\\,\\Omega, 12\\,\\Omega\\) lie in a line with \\(4\\,\\Omega\\) on top and \\(6\\,\\Omega\\) at the bottom bridged across \\(X\\) and \\(Y\\).</p>`,
      answer: '4.5 Ω',
      solutionHtml: `
        <p>Marking nodes \\(A, X, Y, B\\) reveals a balanced Wheatstone bridge with arms \\((2\\,\\Omega, 4\\,\\Omega)\\) and \\((6\\,\\Omega, 12\\,\\Omega)\\), and \\(10\\,\\Omega\\) between \\(X\\) and \\(Y\\). Since \\(\\frac{2}{4} = \\frac{6}{12}\\), the \\(10\\,\\Omega\\) branch carries zero current: \\(R_{\\text{eq}} = (2+4) \\parallel (6+12) = \\frac{6 \\times 18}{24} = 4.5\\,\\Omega\\).</p>
      `
    },
    {
      qNo: 12,
      tag: 'Q.',
      questionHtml: `<p><strong>Meter Bridge (Book p. 78):</strong> (a) With \\(R_1 = 100\\,\\Omega\\), null point is \\(40\\,\\text{cm}\\) from \\(A\\). Find shift in null point if \\(R_1, R_2\\) are interchanged. (b) Find \\(R\\) in left gap with \\(90\\,\\Omega\\) in right gap if null point is \\(40\\,\\text{cm}\\) and end corrections at \\(A, B\\) are \\(1\\,\\text{cm}\\) and \\(3\\,\\text{cm}\\).</p>`,
      answer: '(a) 20 cm, (b) 41 × 90 / 63 = 58.57 Ω',
      solutionHtml: `
        <p>(a) \\(\\frac{100}{R_2} = \\frac{40}{60} \\implies R_2 = 150\\,\\Omega\\). On interchanging: \\(\\frac{150}{100} = \\frac{x}{100-x} \\implies x = 60\\,\\text{cm}\\). Shift \\(= 60 - 40 = 20\\,\\text{cm}\\).</p>
        <p>(b) \\(\\frac{R}{90} = \\frac{40 + 1}{60 + 3} = \\frac{41}{63} \\implies R = \\frac{41 \\times 90}{63} = \\frac{410}{7}\\,\\Omega\\).</p>
      `
    },
    {
      qNo: 13,
      tag: 'Q.',
      questionHtml: `<p>Two bulbs rated \\((10\\,\\text{W}, 20\\,\\text{V})\\) and \\((10\\,\\text{W}, 30\\,\\text{V})\\) are connected in series across a \\(10\\,\\text{V}\\) battery. Which glows brighter? Next, bulbs \\(B_1(6\\,\\Omega)\\) and \\(B_2(12\\,\\Omega)\\) are connected in series across two \\(12\\,\\text{V}\\) cells with a switch between their junction and the cells’ junction (Book p. 80). What happens to \\(B_1, B_2\\) brightness after closing the switch?</p>`,
      options: ['Brightness of B₁ increases', 'Brightness of B₁ decreases', 'Brightness of B₂ increases', 'Brightness of B₂ decreases'],
      answer: 'Second bulb (10W, 30V) brighter; Switch problem: B₁ increases & B₂ decreases (Options 1 & 4)',
      solutionHtml: `
        <p><strong>Part 1:</strong> \\(R_1 = \\frac{20^2}{10} = 40\\,\\Omega\\), \\(R_2 = \\frac{30^2}{10} = 90\\,\\Omega\\). In series, current \\(i\\) is same so \\(P = i^2 R \\implies B_2 > B_1\\).</p>
        <p><strong>Part 2:</strong> Before switch closes, \\(i_1 = i_2 = \\frac{24}{18} = 1.33\\,\\text{A}\\). After closing switch, \\(B_1\\) sees \\(12\\,\\text{V}\\) (\\(i_1 = \\frac{12}{6} = 2\\,\\text{A}\\uparrow\\)) and \\(B_2\\) sees \\(12\\,\\text{V}\\) (\\(i_2 = \\frac{12}{12} = 1\\,\\text{A}\\downarrow\\)). Hence \\(B_1\\) increases and \\(B_2\\) decreases.</p>
      `
    },
    {
      qNo: 14,
      tag: 'Q.',
      questionHtml: `<p>Three batteries \\((10\\,\\text{V}, 2\\,\\Omega)\\), \\((20\\,\\text{V}, 3\\,\\Omega)\\), and \\((50\\,\\text{V}, 5\\,\\Omega)\\) are connected in a single loop with an external \\(10\\,\\Omega\\) resistor (Book p. 83). Find current, charging/discharging status, and terminal potential difference across each battery.</p>`,
      answer: 'i = 3 A; Battery 1 charging (16 V), Batteries 2 & 3 discharging (11 V, 35 V)',
      solutionHtml: `
        <p>KVL around loop: \\(50 + 20 - 10 = i(2 + 3 + 10 + 5) \\implies 60 = 20i \\implies i = 3\\,\\text{A}\\).</p>
        <ul>
          <li>Battery 1 (current enters \\(+\\)): Charging, \\(|V_{AB}| = E + ir = 10 + 3(2) = 16\\,\\text{V}\\).</li>
          <li>Battery 2 & 3 (current leaves \\(+\\)): Discharging, \\(|V_{BC}| = 20 - 3(3) = 11\\,\\text{V}\\), \\(|V_{ED}| = 50 - 3(5) = 35\\,\\text{V}\\).</li>
        </ul>
      `
    },
    {
      qNo: 15,
      tag: 'Q.',
      questionHtml: `<p>Two cells of identical EMF \\(\\varepsilon\\) and internal resistances \\(r_1, r_2\\) (\\(r_1 > r_2\\)) are connected in series with an external resistor \\(R\\) (Book p. 84). For what value of \\(R\\) does the terminal potential difference across the first battery become zero?</p>`,
      answer: 'R = r₁ − r₂',
      solutionHtml: `
        <p>Current \\(I = \\frac{2\\varepsilon}{r_1 + r_2 + R}\\). Terminal PD across first battery is \\(V_A - V_B = \\varepsilon - I r_1 = 0 \\implies r_1 + r_2 + R = 2r_1 \\implies R = r_1 - r_2\\).</p>
      `
    },
    {
      qNo: 16,
      tag: 'Q.',
      questionHtml: `<p>(a) If current density in a long cylindrical wire of radius \\(R\\) varies as \\(J = J_0 r\\), find total current (Book p. 86). (b) Conductivity of a rod of cross-sectional area \\(\\pi r^2\\) varies as \\(\\sigma = 2x + 3\\) from \\(x = 0\\) to \\(x = 10\\) (Book p. 89). Find resistance \\(R_{AB}\\).</p>`,
      answer: '(a) i = (2π/3) J₀ R³, (b) R = [1/(2πr²)] ln(23/3)',
      solutionHtml: `
        <p>(a) Take thin cylindrical shell of radius \\(r\\), thickness \\(dr\\): \\(i = \\int_0^R (J_0 r)(2\\pi r\\,dr) = \\frac{2\\pi J_0 R^3}{3}\\).</p>
        <p>(b) Elements in series: \\(dR = \\frac{dx}{\\sigma A} = \\frac{dx}{(2x+3)\\pi r^2} \\implies R = \\frac{1}{\\pi r^2}\\int_0^{10} \\frac{dx}{2x+3} = \\frac{1}{2\\pi r^2}\\ln\\left(\\frac{23}{3}\\right)\\).</p>
      `
    },
    {
      qNo: 17,
      tag: 'Q.',
      questionHtml: `<p>A galvanometer of resistance \\(40\\,\\Omega\\) gives full-scale deflection for \\(80\\,\\text{mA}\\) (Book p. 91). What resistance should be added and how so that it becomes: (1) an ammeter of range \\(40\\,\\text{A}\\), (2) a voltmeter of range \\(40\\,\\text{V}\\)?</p>`,
      answer: '(1) Shunt S = 3200/39920 ≈ 0.08 Ω in parallel; (2) R = 460 Ω in series',
      solutionHtml: `
        <p>(1) \\(80\\times 10^{-3} = \\frac{S}{S+40}(40) \\implies 39920 S = 3200 \\implies S = \\frac{3200}{39920}\\,\\Omega\\) in parallel.</p>
        <p>(2) \\(V = i_g(R_g + R) \\implies 40 = 80\\times 10^{-3}(40 + R) \\implies 40 + R = 500 \\implies R = 460\\,\\Omega\\) in series.</p>
      `
    },
    {
      qNo: 18,
      tag: 'Q.',
      questionHtml: `<p><strong>Infinite Ladder Circuits (Book pp. 91–92):</strong> Find \\(R_{AB}\\) for: (a) series \\(R\\) then shunt \\(R\\) repeating to \\(\\infty\\), (b) shunt \\(R\\) first then series \\(R\\) repeating to \\(\\infty\\), (c) series \\(1\\,\\Omega\\), shunt \\(2\\,\\Omega\\) repeating to \\(\\infty\\).</p>`,
      diagram: {
        caption: 'Infinite resistor ladders (Book p. 91)',
        page: 98,
        box: [110, 515, 230, 875],
        fallbackSvg: `<svg viewBox="0 0 320 110" xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="25" x2="260" y2="25" stroke="#7e22ce" stroke-width="1.8"/><line x1="20" y1="85" x2="260" y2="85" stroke="#7e22ce" stroke-width="1.8"/><line x1="95" y1="25" x2="95" y2="85" stroke="#dc2626" stroke-width="1.8"/><line x1="170" y1="25" x2="170" y2="85" stroke="#dc2626" stroke-width="1.8"/><line x1="245" y1="25" x2="245" y2="85" stroke="#dc2626" stroke-width="1.8"/><text x="58" y="18" font-size="10" fill="#1e293b">R</text><text x="132" y="18" font-size="10" fill="#1e293b">R</text><text x="208" y="18" font-size="10" fill="#1e293b">R</text><text x="102" y="58" font-size="10" fill="#dc2626">R</text><text x="177" y="58" font-size="10" fill="#dc2626">R</text><text x="275" y="58" font-size="12" fill="#0284c7">→ ∞</text></svg>`
      },
      answer: '(a) R(1 + √5)/2, (b) R(√5 − 1)/2, (c) 2 Ω',
      solutionHtml: `
        <p>(a) \\(x = R + \\frac{Rx}{R+x} \\implies x^2 - Rx - R^2 = 0 \\implies x = \\frac{1 + \\sqrt{5}}{2}R\\).</p>
        <p>(b) \\(x = R \\parallel (R + x) = \\frac{R(R+x)}{2R+x} \\implies x^2 + Rx - R^2 = 0 \\implies x = \\frac{\\sqrt{5} - 1}{2}R\\).</p>
        <p>(c) \\(x = 1 + \\frac{2x}{x+2} \\implies (x-1)(x+2) = 2x \\implies x^2 - x - 2 = 0 \\implies x = 2\\,\\Omega\\).</p>
      `
    },
    {
      qNo: 19,
      tag: 'SSSQ',
      questionHtml: `<p><strong>Book p. 92:</strong> Three parallel branches contain \\((20\\,\\text{V}, 2\\,\\Omega)\\), \\((30\\,\\text{V} \\text{ reversed}, 6\\,\\Omega)\\), and \\((30\\,\\text{V}, 3\\,\\Omega)\\), connected across an ideal voltmeter \\(V\\) and a branch having an ideal ammeter \\(A\\) with \\(2\\,\\Omega\\) resistor. Find readings of \\(V\\) and \\(A\\).</p>`,
      answer: 'V = 10 V, A = 5 A',
      solutionHtml: `
        <p>Using parallel-cell #SKC formula (setting bottom node \\(= 0\\,\\text{V}\\)):</p>
        <p>$$x = \\frac{\\frac{20}{2} - \\frac{30}{6} + \\frac{30}{3} + \\frac{0}{2}}{\\frac{1}{2} + \\frac{1}{6} + \\frac{1}{3} + \\frac{1}{2}} = \\frac{10 - 5 + 10}{1.5} = \\frac{15}{1.5} = 10\\,\\text{V}$$</p>
        <p>Voltmeter reading \\(= 10\\,\\text{V}\\). Ammeter reading \\(= \\frac{10 - 0}{2} = 5\\,\\text{A}\\).</p>
      `
    },
    {
      qNo: 20,
      tag: 'Q.',
      questionHtml: `<p>Find equivalent resistance of an unbalanced Wheatstone bridge having top arms \\(1\\,\\Omega, 2\\,\\Omega\\), bottom arms \\(2\\,\\Omega, 2\\,\\Omega\\), and central bridge resistor \\(2\\,\\Omega\\) (Book p. 93).</p>`,
      answer: '22/13 Ω',
      solutionHtml: `
        <p>Connect battery \\(V\\) across \\(A(V)\\) and \\(B(0)\\) with middle nodes \\(x, y\\). KCL at \\(x, y\\) gives \\(4x - 2V = y\\) and \\(3y - V = x\\), yielding \\(x = \\frac{7V}{11},\\; y = \\frac{6V}{11}\\).</p>
        <p>Total current leaving into \\(B(0)\\): \\(I = \\frac{x}{2} + \\frac{y}{2} = \\frac{13V}{22} \\implies R_{\\text{eq}} = \\frac{V}{I} = \\frac{22}{13}\\,\\Omega\\).</p>
      `
    },
    {
      qNo: 21,
      tag: 'Q.',
      questionHtml: `<p><strong>Symmetry Circuits (Book pp. 94–95):</strong> (a) Find \\(R_{AB}\\) in the double-diamond network of resistors \\(R\\) (p. 94 top-right). (b) Find \\(R_{AB}\\) in the crossed-diamond symmetric network of resistors \\(R\\) (p. 95 middle-right).</p>`,
      answer: '(a) 3R/4, (b) R',
      solutionHtml: `
        <p>(a) By perpendicular bisector symmetry, central vertical resistors drop out, leaving parallel combination of \\(2R\\), \\(R_{mid}\\), and \\(2R\\) simplifying to \\(R_{AB} = \\frac{3R}{4}\\).</p>
        <p>(b) Folding lower half onto upper half halves upper resistances to \\(R/2\\), reducing cleanly to \\(R_{AB} = R\\).</p>
      `
    },
    {
      qNo: 22,
      tag: 'Q.',
      syllabusTag: 'Removed from Mains 2025',
      questionHtml: `<p><strong>Potentiometer (Book p. 97):</strong> Primary battery \\(440\\,\\text{V}\\) with \\(10\\,\\Omega\\) series resistor feeds a \\(50\\,\\text{cm}\\) potentiometer wire of resistance \\(100\\,\\Omega\\) (\\(i = 4\\,\\text{A},\\; V_{AB} = 400\\,\\text{V}\\)). A secondary cell of \\(300\\,\\text{V}\\) with unknown internal resistance \\(r\\) shunted by \\(10\\,\\Omega\\) balances at \\(AC = 30\\,\\text{cm}\\). Find \\(r\\).</p>`,
      diagram: {
        caption: 'Potentiometer 1st & 2nd EMF / internal resistance setups (Book p. 97)',
        page: 104,
        box: [110, 108, 885, 890]
      },
      answer: 'r = 2.5 Ω',
      solutionHtml: `
        <p>Balanced PD \\(V_{AC} = \\frac{400}{50} \\times 30 = 240\\,\\text{V}\\).</p>
        <p>In secondary loop, current \\(i_2 = \\frac{300}{10 + r}\\), so terminal PD across \\(10\\,\\Omega\\) is \\(\\frac{3000}{10 + r} = 240 \\implies 10 + r = 12.5 \\implies r = 2.5\\,\\Omega\\).</p>
      `
    },
    {
      qNo: 23,
      tag: 'Circuit',
      questionHtml: `<p><strong>Heart-Shaped & Multi-Branch Nodal Practice Circuits (Book pp. 67–71):</strong> Solve for branch currents and unknown nodal potentials in the symmetric heart-shaped double-bridge and multi-cell nodal networks.</p>`,
      diagram: {
        caption: 'Heart-shaped circuit & multi-branch nodal practice (Book pp. 67, 71)',
        page: 74,
        box: [210, 108, 885, 890]
      },
      answer: 'Solve by assigning 0 V reference and writing KCL Σ(x − V_i)/R_i = 0 at each unknown junction',
      solutionHtml: `
        <p>Mark \\(0\\,\\text{V}\\) at the negative terminal of any main battery. Trace potentials through ideal wires and cells, assign variable \\(x\\) (and \\(y\\) if needed) at junctions separated by resistors, and apply KCL to get all branch currents immediately.</p>
      `
    },
    {
      qNo: 24,
      tag: 'Q.',
      questionHtml: `<p><strong>2nd & 3rd Meter Bridge Practice (Book p. 78):</strong> Find the unknown resistance \\(X\\) and balance shift when known resistances in both gaps are scaled or a parallel shunt is introduced across one gap.</p>`,
      diagram: {
        caption: 'Meter bridge 2nd & 3rd practice questions (Book p. 78)',
        page: 85,
        box: [110, 108, 885, 892]
      },
      answer: 'Apply balanced condition R₁/R₂ = (l₁ + e₁)/(100 − l₁ + e₂)',
      solutionHtml: `
        <p>Use \\(\\frac{R_{\\text{left}}}{R_{\\text{right}}} = \\frac{l}{100 - l}\\) before and after connecting the shunt, and divide both equations to eliminate wire resistance per unit length cleanly.</p>
      `
    },
    {
      qNo: 25,
      tag: 'Q.',
      questionHtml: `<p><strong>Brightness Ranking of Identical Bulbs (Book pp. 79–80 & 93):</strong> Rank the brightness of identical bulbs connected across multi-branch grid circuits powered by an ideal battery \\(E\\).</p>`,
      diagram: {
        caption: 'Identical bulbs brightness grid comparisons (Book pp. 79–80)',
        page: 87,
        box: [110, 108, 890, 892]
      },
      answer: 'Bulb carrying largest branch current (or largest voltage drop V²/R) glows brightest',
      solutionHtml: `
        <p>Assign equal resistance \\(R\\) to each identical bulb. Compute branch current fraction \\(i_k\\) (since \\(P = i_k^2 R\\)) or branch potential drop \\(V_k\\) (since \\(P = V_k^2/R\\)) to rank brightness strictly without guessing.</p>
      `
    },
    {
      qNo: 26,
      tag: 'Q.',
      questionHtml: `<p><strong>Tapered Rod & Temperature Interpolation (Book p. 88):</strong> (a) Compare current density \\(J\\), electric field \\(E\\), and drift speed \\(v_d\\) between narrow cross-section \\(A\\) and wide cross-section \\(B\\) of a tapered metallic conductor carrying steady current \\(i\\). (b) A wire has resistance \\(R_1\\) at \\(10^\\circ\\text{C}\\) and \\(R_2\\) at \\(30^\\circ\\text{C}\\); find its resistance at \\(50^\\circ\\text{C}\\).</p>`,
      diagram: {
        caption: 'Tapered metallic rod A → B & temperature-resistance problem (Book p. 88)',
        page: 95,
        box: [330, 108, 885, 892]
      },
      answer: '(a) i same everywhere; J, E, v_d larger at narrower section; (b) Linear extrapolation in ΔT',
      solutionHtml: `
        <p>(a) Steady current \\(i\\) is constant everywhere by charge conservation. Since \\(J = i/A\\), \\(E = \\rho J\\), and \\(v_d = \\frac{i}{neA}\\), all three are inversely proportional to cross-sectional area \\(A\\).</p><p>(b) Using \\(R = R_0(1 + \\alpha\\Delta T)\\), equal \\(20^\\circ\\text{C}\\) steps give equal linear increments when reference \\(R_0\\) is at \\(0^\\circ\\text{C}\\) or exact ratio \\(\\frac{R(50) - R_0}{R(30) - R_0}\\).</p>
      `
    },
    {
      qNo: 27,
      tag: 'Q.',
      questionHtml: `<p><strong>Series Composite Rods \\(\\rho_{\\text{eq}}\\) & \\(\\alpha_{\\text{eq}}\\) (Book p. 91):</strong> Two rods of equal cross-sectional area, lengths \\(l_1, l_2\\), resistivities \\(\\rho_1, \\rho_2\\), and temperature coefficients \\(\\alpha_1, \\alpha_2\\) are joined in series (and in parallel). Find equivalent resistivity \\(\\rho_{\\text{eq}}\\) and equivalent \\(\\alpha_{\\text{eq}}\\).</p>`,
      diagram: {
        caption: 'Series composite rods ρ_eq and α_eq derivation (Book p. 91)',
        page: 98,
        box: [340, 512, 885, 892]
      },
      answer: '\\(\\rho_{\\text{eq}} = \\frac{\\rho_1 l_1 + \\rho_2 l_2}{l_1 + l_2},\\; \\alpha_{\\text{eq}} = \\frac{\\rho_1 l_1 \\alpha_1 + \\rho_2 l_2 \\alpha_2}{\\rho_1 l_1 + \\rho_2 l_2}\\)',
      solutionHtml: `
        <p>Write \\(R_{\\text{eq}}(\\Delta T) = R_1(1 + \\alpha_1\\Delta T) + R_2(1 + \\alpha_2\\Delta T) = (R_1 + R_2)\\left(1 + \\frac{R_1\\alpha_1 + R_2\\alpha_2}{R_1 + R_2}\\Delta T\\right)\\).</p><p>Substitute \\(R_1 = \\rho_1 l_1/A,\\; R_2 = \\rho_2 l_2/A\\) to extract both \\(\\rho_{\\text{eq}}\\) and \\(\\alpha_{\\text{eq}}\\).</p>
      `
    },
    {
      qNo: 28,
      tag: 'Q.',
      questionHtml: `<p><strong>Total Momentum of Electrons & Variable \\(\\alpha = -a/T\\) (Book p. 93):</strong> (a) Find the total linear momentum of all conduction electrons in a straight wire of length \\(l\\) carrying current \\(i\\). (b) A material has temperature coefficient \\(\\alpha = -a/T\\); find resistivity \\(\\rho(T)\\).</p>`,
      diagram: {
        caption: 'Electron momentum P = mlI/e & variable α = -a/T (Book p. 93)',
        page: 100,
        box: [110, 512, 885, 892]
      },
      answer: '(a) \\(P = \\frac{m l i}{e}\\); (b) \\(\\rho(T) = C\\,T^{-a}\\) (or \\(\\rho_0(T/T_0)^{-a}\\))',
      solutionHtml: `
        <p>(a) Total free electrons \\(N = n A l\\), average drift velocity \\(v_d = \\frac{i}{n e A}\\). Total momentum \\(P = N m v_d = (n A l) m \\left(\\frac{i}{n e A}\\right) = \\frac{m l i}{e}\\).</p><p>(b) \\(\\frac{1}{\\rho}\\frac{d\\rho}{dT} = \\alpha = -\\frac{a}{T} \\implies \\ln(\\rho/\\rho_0) = -a\\ln(T/T_0) \\implies \\rho = \\rho_0 (T_0/T)^a\\).</p>
      `
    },
    {
      qNo: 29,
      tag: 'Q.',
      questionHtml: `<p><strong>Radial Electric Field in Circular Current-Carrying Wire & Two Independent Loops (Book p. 96):</strong> (a) Find the radial inward/centripetal electric field inside a bent circular conducting ring carrying steady current \\(i\\); (b) Solve the two independent closed loops sharing an ideal node.</p>`,
      diagram: {
        caption: 'Radial E-field in curved wire & independent loops (Book p. 96)',
        page: 103,
        box: [110, 108, 765, 892]
      },
      answer: 'Use charge-carrier centrifugal force \\(m v_d^2 / R = e E_{\\text{radial}}\\)',
      solutionHtml: `
        <p>When electrons drift around a curve of radius \\(R\\), the surface Hall/bend charge establishes a tiny radial electric field \\(E_{\\text{radial}} = \\frac{m v_d^2}{e R}\\) to provide centripetal acceleration.</p><p>Notice two loops meeting only at a single point or connected across an ideal cell decouple completely into independent loop equations!</p>
      `
    },
    {
      qNo: 30,
      tag: 'Q.',
      syllabusTag: 'Removed from Mains 2025',
      questionHtml: `<p><strong>Carbon Resistor Colour Code Practice (Book p. 98):</strong> A carbon resistor has colour bands <strong>Yellow, Violet, Brown, Gold</strong>. Write its resistance value with tolerance limits.</p>`,
      diagram: {
        caption: 'Carbon resistor Yellow-Violet-Brown-Gold example (Book p. 98)',
        page: 105,
        box: [110, 512, 885, 892]
      },
      answer: '\\(47 \\times 10^1 \\pm 5\\% = 470\\,\\Omega \\pm 5\\%\\)',
      solutionHtml: `
        <p>From BBROY of Great Britain does a Very Good Work: Yellow = 4, Violet = 7, Brown = \\(10^1\\), Gold = \\(\\pm 5\\%\\). Thus \\(R = 47\\times 10^1 \\pm 5\\% = 470\\,\\Omega \\pm 5\\%\\).</p>
      `
    },
    {
      qNo: 31,
      tag: 'Circuit',
      questionHtml: `<p><strong>Potential Difference & 4-Branch Parallel Current Drill (Book pp. 64–65):</strong> Find unknown current \\(i\\) or node potential \\(V_B\\) across \\(10\\,\\Omega\\) for: (a) \\(40\\,\\text{V} \\to 0\\,\\text{V}\\); (b) \\(70\\,\\text{V} \\to 20\\,\\text{V}\\); (c) \\(+50\\,\\text{V} \\to -10\\,\\text{V}\\); (d) \\(V_A = 70\\,\\text{V},\\; i = 5\\,\\text{A}\\); and (e) 4 vertical branches \\((20\\,\\text{V}, 40\\,\\text{V}, 10\\,\\text{V}, 30\\,\\text{V})\\) each with \\(10\\,\\Omega\\) across an \\(80\\,\\text{V}\\) main battery.</p>`,
      diagram: {
        caption: '4-branch 80 V parallel circuit & basic resistor current drills (Book p. 65)',
        page: 72,
        box: [460, 108, 895, 892]
      },
      answer: '(a) 4 A; (b) 5 A; (c) 6 A; (d) V_B = 20 V; (e) 6 A, 4 A, 7 A, 5 A downwards',
      solutionHtml: `
        <p>Use \\(i = \\frac{V_{\\text{high}} - V_{\\text{low}}}{R}\\): (a) \\(40/10 = 4\\,\\text{A}\\); (b) \\((70-20)/10 = 5\\,\\text{A}\\); (c) \\((50-(-10))/10 = 6\\,\\text{A}\\); (d) \\(70 - V_B = 50 \\implies V_B = 20\\,\\text{V}\\).</p>
        <p>(e) Setting bottom wire \\(= 0\\,\\text{V}\\), top rail \\(= 80\\,\\text{V}\\): currents are \\(\\frac{80-20}{10}=6\\,\\text{A}\\), \\(\\frac{80-40}{10}=4\\,\\text{A}\\), \\(\\frac{80-10}{10}=7\\,\\text{A}\\), \\(\\frac{80-30}{10}=5\\,\\text{A}\\).</p>
      `
    },
    {
      qNo: 32,
      tag: 'Circuit',
      questionHtml: `<p><strong>Diagonal & Short-Circuit Nodal Set (Book p. 66):</strong> Solve the four nodal circuits: (1) If \\(V_A = 100\\,\\text{V}\\), find \\(V_B\\) and branch currents; (2) Diagonal \\(80\\,\\text{V}\\) cell with \\((20, 30, 40, 50\\,\\text{V})\\) and \\(10\\,\\Omega\\); (3) Diagonal \\(40\\,\\text{V}\\) bridge currents; (4) Short-circuited \\(10\\,\\Omega\\) in \\((20, 30, 50\\,\\text{V})\\) triangle.</p>`,
      diagram: {
        caption: 'Book p. 66 — Diagonal & short-circuit nodal drill set',
        page: 73,
        box: [65, 108, 720, 892]
      },
      answer: '(1) V_B = 20 V (6, 4, 7, 5 A); (2) 6, 5, 4, 3 A; (3) 3 A, 6 A↑, 5 A↑, 1 A; (4) 0 A in shorted 10 Ω, 2 A, 8 A',
      solutionHtml: `
        <p>Assign \\(0\\,\\text{V}\\) at the bottom rail or negative battery terminal and trace potentials across ideal cells; any resistor with identical potentials at both ends carries zero current.</p>
      `
    },
    {
      qNo: 33,
      tag: 'Circuit',
      questionHtml: `<p><strong>Geometric Triangle, Circle & Heart Circuits Drill (Book pp. 67–68):</strong> Compute currents in all resistors across the trapezoid/triangle, 4-branch ladder, square-diagonal, heart-shaped circuit (p. 67), and the 5 circular/triangular symmetry circuits (p. 68).</p>`,
      diagram: {
        caption: 'Book p. 68 — Circular & triangular nodal circuits',
        page: 75,
        box: [65, 108, 895, 892]
      },
      answer: 'p.67: (5A,0A), (4A,1A,2A), (4A,3A), Heart (8A,7A,10A); p.68: (2A,2A), Circle (4,4,4A), (2,2,4A), (4,6,6A), Triangle (4,3,1A)',
      solutionHtml: `
        <p>Trace ideal wires carefully: every node along an ideal wire sits at the exact same potential, turning complex shapes into simple potential differences across each \\(10\\,\\Omega\\) branch.</p>
      `
    },
    {
      qNo: 34,
      tag: 'Circuit',
      questionHtml: `<p><strong>Single-Node & Two-Node Junction Law Set (Book pp. 69–72):</strong> Find unknown junction potentials \\(x\\) (and \\(y\\)) and branch currents in: (a) p. 69 three-branch \\((10\\,\\text{V}, 20\\,\\text{V}, 30\\,\\text{V})\\); (b) p. 70 two-node \\((20, 30, 50\\,\\text{V})\\) & diamond \\((10, 20, 30\\,\\Omega)\\); (c) p. 71 heart \\((50,10,30,40\\,\\text{V})\\), tilted \\(50\\,\\text{V}\\), circle; (d) p. 72 \\((2\\,\\Omega, 1\\,\\Omega, 2\\,\\Omega, 2\\,\\Omega)\\) & \\((50\\,\\text{V}, 6\\,\\Omega, 4\\,\\Omega)\\).</p>`,
      diagram: {
        caption: 'Book p. 70 — Two-node KCL & diamond nodal circuits',
        page: 77,
        box: [65, 108, 895, 892]
      },
      answer: '(a) x=20V (1A, 0A); (b) x=18V, y=34V; (c) 2A, 0A; x=40/3 V; circle x=20V; (d) x=7.5V (2.5A), A=5A, V=30V',
      solutionHtml: `
        <p>Write KCL \\(\\sum \\frac{x - V_i}{R_i} = 0\\) at every unknown junction; solving linear equations gives exact nodal voltages and all branch currents immediately.</p>
      `
    },
    {
      qNo: 35,
      tag: 'Circuit',
      questionHtml: `<p><strong>Ideal & Non-Ideal Ammeter/Voltmeter Readings (Book p. 73):</strong> Find readings of ammeters \\(A_1, A_2, A_3\\) and voltmeter \\(V\\) in the four circuits on p. 73 (including case (3) where ammeter has internal resistance \\(10\\,\\Omega\\)).</p>`,
      diagram: {
        caption: 'Book p. 73 — 4 Ammeter/Voltmeter reading setups',
        page: 80,
        box: [65, 108, 895, 892]
      },
      answer: '(1) A₁=5A, A₂=8A, A₃=18A, V=50V; (2) A=4A; (3) Non-ideal 10Ω ammeter A=2A; (4) A₁=12A, A₂=6A, A₃=10A, V=60V',
      solutionHtml: `
        <p>Replace ideal ammeter with \\(0\\,\\Omega\\) wire, ideal voltmeter with open branch, and non-ideal \\(10\\,\\Omega\\) ammeter with a \\(10\\,\\Omega\\) resistor in series before evaluating branch currents.</p>
      `
    },
    {
      qNo: 36,
      tag: 'Circuit',
      questionHtml: `<p><strong>Parallel Divider & Equivalent Resistance Drill (Book p. 74):</strong> (a) Find \\(R_{\\text{eq}}\\) of \\(10\\,\\Omega \\parallel 6\\,\\Omega\\); (b) Split \\(12\\,\\text{A}\\) between \\(6\\,\\Omega\\) and \\(3\\,\\Omega\\); (c) Across \\(200\\,\\text{V}\\), find main current \\(i\\) and branch currents \\(i_1, i_2\\) in \\((6\\parallel 3) + (10\\parallel 10) + 3\\,\\Omega\\); (d) Find \\(R_{AB} = 2 + 6 + 2\\,\\Omega\\).</p>`,
      diagram: {
        caption: 'Book p. 74 — Parallel divider & R_eq circuits',
        page: 81,
        box: [65, 108, 895, 495]
      },
      answer: '(a) 60/16 = 3.75 Ω; (b) 4 A, 8 A; (c) i = 20 A, i₁ = 20/3 A, i₂ = 40/3 A; (d) 10 Ω',
      solutionHtml: `
        <p>Using Samne Wala R: \\(i_1 = \\frac{R_2}{R_1+R_2}i_0\\). For (c): \\(R_{\\text{eq}} = 2 + 5 + 3 = 10\\,\\Omega \\implies i = 200/10 = 20\\,\\text{A}\\), splitting \\(1:2\\) into \\(6\\,\\Omega\\) and \\(3\\,\\Omega\\).</p>
      `
    },
    {
      qNo: 37,
      tag: 'Q.',
      questionHtml: `<p><strong>Meter Bridge Tap-Shift (Book p. 78):</strong> (a) Three resistors \\(10\\,\\Omega, R_1, R_2\\) sit in series across a meter bridge with tap \\(P\\) between \\(10\\,\\Omega, R_1\\) and tap \\(Q\\) between \\(R_1, R_2\\). Galvanometer at \\(P\\) gives null at \\(40\\,\\text{cm}\\) from \\(A\\); at \\(Q\\) gives null at \\(30\\,\\text{cm}\\) from \\(B\\). Find \\(R_1, R_2\\). (b) Compare power \\(P_1, P_2, P_3\\) of \\(R_1 < R_2 < R_3\\) in series vs parallel.</p>`,
      diagram: {
        caption: 'Book p. 78 — Meter bridge tap P/Q shift & series/parallel power',
        page: 85,
        box: [420, 108, 895, 892]
      },
      answer: '(a) R₁ = R₂ = 7.5 Ω; (b) Series: P₃ > P₂ > P₁; Parallel: P₃ < P₂ < P₁',
      solutionHtml: `
        <p>(a) At tap \\(P\\): \\(\\frac{10}{R_1 + R_2} = \\frac{40}{60} \\implies R_1 + R_2 = 15\\,\\Omega\\). At tap \\(Q\\): \\(\\frac{10 + R_1}{R_2} = \\frac{70}{30}\\). Solving gives \\(R_1 = R_2 = 7.5\\,\\Omega\\).</p>
        <p>(b) In series (\\(i\\) same), \\(P = i^2 R \\propto R\\); in parallel (\\(V\\) same), \\(P = V^2/R \\propto 1/R\\).</p>
      `
    },
    {
      qNo: 38,
      tag: 'Circuit',
      questionHtml: `<p><strong>Resistor Divider (2, 3, 6, 3 Ω) & Multi-Bulb Brightness Orderings (Book p. 79):</strong> (a) Find current in each resistor of the \\(6\\,\\text{A} \\to (2,3\\parallel 6,3)\\) network. (b) Rank brightness of identical bulbs in the 4-bulb \\((B_1,B_2,B_3,B_4)\\) and 6-bulb \\((B_1\\dots B_6)\\) circuits.</p>`,
      diagram: {
        caption: 'Book p. 79 — 4-bulb & 6-bulb brightness comparison circuits',
        page: 86,
        box: [340, 108, 895, 892]
      },
      answer: '(a) 3 A, 2 A, 1 A, 3 A; (b) 4-bulb: B₄ > B₁ > B₂ = B₃; 6-bulb: B₆ > B₁ > B₂ = B₃ > B₄ = B₅',
      solutionHtml: `
        <p>Assign identical bulb resistance \\(R\\), find main/branch currents via equivalent resistance splits, and rank by \\(i^2\\).</p>
      `
    },
    {
      qNo: 39,
      tag: 'Circuit',
      questionHtml: `<p><strong>KVL Open-Branch \\(V_A - V_B\\), T-Junction & Two-Loop Solver (Book pp. 81–82):</strong> Solve: (a) \\(10\\,\\text{A}, 2\\,\\Omega, 30\\,\\text{V}\\) branch \\(V_A - V_B\\); (b) T-junction \\((5\\,\\Omega, 30\\,\\text{V};\\; 2\\,\\Omega, 20\\,\\text{V}, 3\\,\\Omega;\\; 40\\,\\text{V}, 10\\,\\Omega)\\); (c) Single loops & open \\(V_A - V_B\\); (d) Two-loop \\((30\\,\\text{V}, 20\\,\\text{V}, 40\\,\\text{V}, 60\\,\\text{V})\\).</p>`,
      diagram: {
        caption: 'Book p. 81 — KVL V_A - V_B & T-junction practice problems',
        page: 88,
        box: [155, 108, 895, 892]
      },
      answer: '(a) V_A − V_B = −10 V; (b) V_A−V_C = 20 V, V_A−V_B = −30 V, V_B−V_C = 50 V; (c) i = 1 A, 3 A (V_A−V_B = −25 V), 10 V',
      solutionHtml: `
        <p>Walk carefully from \\(A\\) to \\(B\\) subtracting \\(iR\\) along current (adding against current) and subtracting \\(E\\) from \\(+\\) to \\(-\\).</p>
      `
    },
    {
      qNo: 40,
      tag: 'Q.',
      questionHtml: `<p><strong>Multi-Cell Single Loops & Reversed Cells (Book p. 84):</strong> (a) Find current in 3-cell \\((10\\,\\text{V}, 20\\,\\text{V}, 30\\,\\text{V})\\) aiding vs one reversed cell across total \\(20\\,\\Omega\\). (b) If out of \\(n\\) identical cells \\((E, r)\\) in series with \\(R\\), \\(m\\) are connected with wrong polarity, find circuit current.</p>`,
      diagram: {
        caption: 'Book p. 84 — 3-cell loops & n cells with m reversed derivation',
        page: 91,
        box: [110, 108, 895, 892]
      },
      answer: '(a) 3 A (all aiding), 1 A (20 V reversed); (b) i = (n − 2m)E / (nr + R)',
      solutionHtml: `
        <p>Reversing \\(m\\) cells flips their \\(+mE\\) contribution to \\(-mE\\), reducing net EMF by \\(2mE\\): \\(E_{\\text{net}} = (n-m)E - mE = (n-2m)E\\) while total internal resistance remains \\(nr\\).</p>
      `
    },
    {
      qNo: 41,
      tag: 'Q.',
      questionHtml: `<p><strong>Current Density \\(\\vec{J}\\), Temperature Extrapolation, Wire Stretch & Galvanometer Shunt (Book pp. 86, 88–90):</strong> (a) Wire of radius \\(2\\,\\text{m}\\) carries \\(10\\,\\text{A}\\) along \\(+x\\); find \\(\\vec{J}\\). (b) \\(R(10^\\circ\\text{C}) = 50\\,\\Omega,\\; R(30^\\circ\\text{C}) = 60\\,\\Omega\\); find \\(R(50^\\circ\\text{C})\\). (c) Find % change in \\(R\\) if length increases by \\(5\\%\\) vs if length is doubled. (d) Convert \\(40\\,\\Omega,\\; 50\\,\\text{mA}\\) galvanometer into \\(2\\,\\text{A}\\) ammeter.</p>`,
      diagram: {
        caption: 'Book p. 89–90 — Resistance stretching & galvanometer shunt problems',
        page: 96,
        box: [110, 108, 895, 892]
      },
      answer: '(a) (10/4π) î A/m²; (b) 70 Ω; (c) +10% (small stretch) & +300% (doubled); (d) Shunt S = 40/39 Ω',
      solutionHtml: `
        <p>(b) Linear resistance rise of \\(+10\\,\\Omega\\) per \\(20^\\circ\\text{C}\\) gives \\(60 + 10 = 70\\,\\Omega\\) at \\(50^\\circ\\text{C}\\). (d) \\(50\\times 10^{-3}(40) = (2 - 0.05)S \\implies S = \\frac{2}{1.95} = \\frac{40}{39}\\,\\Omega\\).</p>
      `
    },
    {
      qNo: 42,
      tag: 'Q.',
      questionHtml: `<p><strong>Geometric Infinity Ladder, 4 Parallel Cells Voltmeter & 3-Bulb 100 V Comparison (Book pp. 91–93):</strong> (a) Find \\(R_{\\text{eq}}\\) of geometric infinite ladder \\((R, 2R)\\) scaling by \\(2\\) at each stage \\((R, 2R;\\; 2R, 4R;\\; 4R, 8R;\\dots)\\). (b) Find ideal voltmeter reading across 4 parallel branches \\((10\\,\\text{V}, 2\\,\\Omega)\\), \\((30\\,\\text{V}, 3\\,\\Omega)\\), \\((18\\,\\text{V}, 6\\,\\Omega)\\), and \\((20\\,\\text{V}, 1\\,\\Omega)\\). (c) Compare brightness of \\((10\\,\\text{W}, 60\\,\\text{V}),\\; (20\\,\\text{W}, 60\\,\\text{V}),\\; (30\\,\\text{W}, 60\\,\\text{V})\\) connected in series across \\(100\\,\\text{V}\\).</p>`,
      diagram: {
        caption: 'Book p. 92–93 — Geometric ladder, 4-cell Millman & 3-bulb brightness',
        page: 99,
        box: [110, 108, 895, 892]
      },
      answer: '(a) x = (1+√3)R/2 or R for scaled branch; (b) V = 19 V; (c) B₁ > B₂ > B₃ (10 W brightest in series)',
      solutionHtml: `
        <p>(b) \\(V = \\frac{10/2 + 30/3 + 18/6 + 20/1}{1/2 + 1/3 + 1/6 + 1} = \\frac{5 + 10 + 3 + 20}{2} = 19\\,\\text{V}\\).</p>
        <p>(c) Since \\(R = V^2/P\\), \\(R_1 > R_2 > R_3\\). In series current is identical, so \\(P = i^2 R\\) makes the \\(10\\,\\text{W}\\) bulb glow brightest.</p>
      `
    },
    {
      qNo: 43,
      tag: 'Q.',
      questionHtml: `<p><strong>Symmetric Polygon & Folding Grid Set (Book pp. 94–95):</strong> Find \\(R_{AB}\\) for: (a) symmetric triangle + mid-bridge \\(R\\); (b) input–output symmetric pyramid; (c) folding P–R crossed grid; (d) diamond-in-square network.</p>`,
      diagram: {
        caption: 'Book p. 94 — Perpendicular bisector & input-output symmetry networks',
        page: 101,
        box: [110, 108, 895, 892]
      },
      answer: '(a) 2R/3; apply equipotential bisector removal and folding R → R/2 to reduce remaining networks',
      solutionHtml: `
        <p>Identify equipotential nodes on the perpendicular bisector of \\(AB\\) to drop dead branches, or fold across \\(AB\\) halving symmetric parallel arms.</p>
      `
    },
    {
      qNo: 44,
      tag: 'Q.',
      syllabusTag: 'Removed from Mains 2025',
      questionHtml: `<p><strong>Basic Potentiometer Balance (Book p. 97 Top):</strong> A \\(400\\,\\text{V}\\) driver cell maintains uniform PD across a \\(50\\,\\text{cm}\\) potentiometer wire \\(AB\\). Find unknown EMF \\(E_2\\) if balance point \\(C\\) is obtained at \\(AC = 20\\,\\text{cm}\\).</p>`,
      diagram: {
        caption: 'Book p. 97 — Potentiometer Q.1 EMF measurement',
        page: 104,
        box: [85, 108, 360, 495]
      },
      answer: '160 V',
      solutionHtml: `
        <p>Potential gradient \\(k = \\frac{400\\,\\text{V}}{50\\,\\text{cm}} = 8\\,\\text{V/cm}\\). Hence \\(E_2 = k \\cdot AC = 8 \\times 20 = 160\\,\\text{V}\\).</p>
      `
    }
  ],
  mnemonics: [
    {
      title: 'Resistance Current Direction Rule',
      trick: '“Resistance mein current H.P. to L.P. flow karega aur iR ka drop aayega; par Battery mein current kaise bhi flow kar sakta hai!”',
      mapping: 'Always draw current from High Potential to Low Potential across resistors (i = (V_A − V_B)/R), never guess direction inside an ideal cell from polarity alone.',
      pageRef: 65,
      memeDiagram: {
        caption: 'Book p. 65 — #SKC Resistance drop & battery hearts',
        page: 72,
        kind: 'meme',
        box: [78, 125, 260, 475]
      }
    },
    {
      title: 'Nodal Potential — “EX Ko Yaad Karo”',
      trick: '“Jahaan phans jaao wahaan EX ko yaad karo… I mean jahaan phanso wahaan potential X maan lo aur Junction Law laga do!”',
      mapping: 'Pick 0 V at one battery terminal, propagate fixed potentials across wires/cells, assign unknown nodal variable x (or y) at stuck junctions, and write Σ(x − V_neighbor)/R = 0.',
      pageRef: 69,
      memeDiagram: {
        caption: 'Book p. 69 — #SKC EX ko yaad karo + Hera Pheri meme',
        page: 76,
        kind: 'meme',
        box: [462, 110, 622, 545]
      }
    },
    {
      title: 'Ideal & Non-Ideal Ammeter / Voltmeter',
      trick: '“Ideal Ammeter R = 0 (wire maan lo), Ideal Voltmeter R = ∞ (open circuit). Agar resistance given ho toh A/V ko hatao aur resistance rakh do!”',
      mapping: 'Replace ideal A with a short wire, ideal V with an open branch; for non-ideal meters replace the symbol with its internal resistance R_A or R_V and read current/PD across it.',
      pageRef: 72,
      memeDiagram: {
        caption: 'Book p. 72 — #SKC Ideal Ammeter/Voltmeter heart & photo',
        page: 79,
        kind: 'meme',
        box: [500, 108, 635, 488]
      }
    },
    {
      title: 'Parallel Current Divider — “Samne Wala R”',
      trick: '“i₁ = (Samne wala R / Total R) × Total Current”',
      mapping: 'For two parallel branches R₁ and R₂ sharing total current i₀, current through R₁ is i₁ = [R₂/(R₁ + R₂)] · i₀.',
      pageRef: 74,
      memeDiagram: {
        caption: 'Book p. 74 — #SKC "Samne wala R" heart',
        page: 81,
        kind: 'meme',
        box: [338, 115, 588, 478]
      }
    },
    {
      title: 'KVL Loop Direction Freedom & Sign Convention',
      trick: '“Loop mein i CW/ACW jo dil chahe maan lo; agar galat direction maani toh current negative aa jaayega.”',
      mapping: 'Do not waste time guessing loop current polarity; pick clockwise or anticlockwise freely—a negative numerical answer simply means actual current flows opposite.',
      pageRef: 82,
      memeDiagram: {
        caption: 'Book p. 82 — #SKC CW/ACW loop direction heart & photo',
        page: 89,
        kind: 'meme',
        box: [715, 182, 868, 462]
      }
    },
    {
      title: 'Battery Charging vs Discharging',
      trick: '“Agar battery ke bade dande (+) se bahar current nikal raha hai toh discharge ho rahi hai (V = E − ir), aur bade dande ke andar aa raha hai toh charge ho rahi hai (V = E + ir)!”',
      mapping: 'Determines sign of internal resistance drop in terminal potential difference.',
      pageRef: 83,
      memeDiagram: {
        caption: 'Book p. 83 — #SKC Charging/Discharging heart',
        page: 90,
        kind: 'meme',
        box: [218, 112, 442, 465]
      }
    },
    {
      title: 'Battery Internal Resistance Hack',
      trick: '“Battery ke internal resistance se bilkul nahi darna hai — bas battery ke baaju mein utna resistance laga dena hai.”',
      mapping: 'Redraw any non-ideal cell (E, r) as an ideal EMF E in series with a normal resistor r before applying KVL or nodal analysis.',
      pageRef: 83,
      memeDiagram: {
        caption: 'Book p. 83 — #SKC Internal Resistance heart & photo',
        page: 90,
        kind: 'meme',
        box: [448, 515, 622, 885]
      }
    },
    {
      title: 'Infinite Ladder Rule',
      trick: '“Circuit ko shuru se itna mita do ki uski shakl-surat waisi ki waisi hi rahe!”',
      mapping: 'Cut one repeating unit cell of the infinite ladder and replace the remaining infinite tail with R_eq = x to get a quadratic equation.',
      pageRef: 91,
      memeDiagram: {
        caption: 'Book p. 91 — Infinite ladder rule box',
        page: 98,
        kind: 'meme',
        box: [242, 688, 315, 890]
      }
    },
    {
      title: 'Parallel Cell Direct #SKC Formula',
      trick: '“Agar parallel cell branches mein direct node potential x pooche toh bindaas SKC lagao: x = Σ(Eᵢ/rᵢ) / Σ(1/rᵢ).”',
      mapping: 'Millman’s theorem shortcut for parallel cell-resistor branches (use +E if positive terminal points toward node x, −E if reversed, 0 if no cell).',
      pageRef: 92,
      memeDiagram: {
        caption: 'Book p. 92 — #SKC Parallel Cell formula heart & photo',
        page: 99,
        kind: 'meme',
        box: [670, 108, 880, 465]
      }
    },
    {
      title: 'Perpendicular Bisector & Folding Symmetry',
      trick: '“A–B ke ⊥ bisector par mirror image ho toh bisector line ke resistance udaa do! Aur agar AB line ke upar–neeche ek jaisa ho toh neeche wale ko upar fold karke upar ke saare resistance aadhe (R/2) kar do!”',
      mapping: 'Reduces complex symmetric bridges before applying series-parallel reduction.',
      pageRef: 94,
      memeDiagram: {
        caption: 'Book p. 94 — #SKC Bisector symmetry heart',
        page: 101,
        kind: 'meme',
        box: [745, 138, 885, 462]
      }
    },
    {
      title: 'Resistor Cube Mnemonic — Pass-Pass, Thoda-Door, Door-Door',
      trick: '“Pass-pass (edge R_AB) = 7R/12 · Thoda-door (face diagonal R_AC) = 3R/4 · Door-door (body diagonal R_AD) = 5R/6.”',
      mapping: 'Instant lookup for equivalent resistance of a 12-resistor cube across adjacent corners (7/12), face diagonal (3/4), and body diagonal (5/6).',
      pageRef: 95,
      memeDiagram: {
        caption: 'Book p. 95 — #SKC Folding symmetry heart',
        page: 102,
        kind: 'meme',
        box: [638, 128, 775, 462]
      }
    },
    {
      title: 'Babaji / Nana Patekar Meme — Power & Circuit Revision Alert',
      trick: '“Kya re tu, naak mein dum kar rakha hai tuney! Bulb ke questions mein hamesha R = V_rated² / P_rated pehle nikaalo, phir series mein i²R aur parallel mein V²/R check karo!”',
      mapping: 'Never compare rated powers directly unless bulbs are operated at their rated voltage.',
      pageRef: 79,
      memeDiagram: {
        caption: 'Book p. 79 — Babaji / Nana Patekar meme box',
        page: 86,
        kind: 'meme',
        box: [82, 108, 345, 488]
      }
    },
    {
      title: 'Carbon Resistor Colour Code (Removed Syllabus)',
      trick: '“BBROY of Great Britain does a Very Good Work” (0–9: Black, Brown, Red, Orange, Yellow, Green, Blue, Violet, Grey, White).',
      mapping: 'First two bands give digits A, B; 3rd band gives power of 10^C; 4th band gives tolerance (Gold ±5%, Silver ±10%, None ±20%).',
      pageRef: 98,
      memeDiagram: {
        caption: 'Book p. 96 — #SKC Charge carrier check heart',
        page: 103,
        kind: 'meme',
        box: [788, 158, 892, 430]
      }
    }
  ],
  importantPoints: [
    {
      title: 'Drift Velocity & Microscopic Ohm’s Law Formula Box (Hrithik Roshan Box)',
      category: 'Kaam Ka Dabba',
      detailHtml: `
        <p><em>Saleem Sir note: “Sawaal aayega toh isi BOX se aayega!”</em></p>
        <ul>
          <li>\\(V = iR\\) and \\(R = \\rho\\frac{l}{A} = \\frac{l}{\\sigma A}\\)</li>
          <li>\\(i = v_d e n A\\) with \\(v_d = \\frac{eE}{m}\\tau\\)</li>
          <li>\\(\\vec{J} = \\sigma\\vec{E}\\) where \\(\\sigma = \\frac{1}{\\rho} = \\frac{\\tau e^2 n}{m}\\)</li>
          <li>Mobility \\(\\mu = \\frac{v_d}{E}\\)</li>
        </ul>
      `,
      diagram: {
        caption: 'Book p. 87 — "Sawal aayega to isi BOX se aayega" + Hrithik Roshan',
        page: 94,
        kind: 'dabba',
        box: [485, 525, 745, 892]
      }
    },
    {
      title: 'Real Lab Galvanometer / Ammeter / Voltmeter Photos & Conversion Box',
      category: 'Formula',
      detailHtml: `
        <p>Connect shunt \\(S\\) in parallel to convert a galvanometer into an ammeter, and high resistance \\(R\\) in series to convert it into a voltmeter.</p>
      `,
      diagram: {
        caption: 'Book p. 90 — Real Galvanometer lab photos & conversion notes',
        page: 97,
        kind: 'dabba',
        box: [452, 108, 892, 488]
      }
    },
    {
      title: 'Bulb Power Formula Trap: P = i²R vs P = V²/R',
      category: 'Trap',
      detailHtml: `
        <p><strong>Trap:</strong> Both formulas are always true simultaneously! However, to avoid algebraic errors:</p>
        <ul>
          <li>Use \\(P = i^2 R\\) when resistors/bulbs are in <strong>series</strong> (current \\(i\\) is same, so larger \\(R\\) glows brighter).</li>
          <li>Use \\(P = \\frac{V^2}{R}\\) when resistors/bulbs are in <strong>parallel</strong> (potential difference \\(V\\) is same, so smaller \\(R\\) glows brighter).</li>
        </ul>
      `,
      diagram: {
        caption: 'Book p. 80 — Glowing bulb visual check',
        page: 87,
        kind: 'meme',
        box: [502, 120, 645, 250]
      }
    },
    {
      title: 'V vs i Graph Temperature Comparison',
      category: 'Graph',
      detailHtml: `
        <p>On a \\(V\\) (y-axis) vs \\(i\\) (x-axis) plot, slope \\(= \\tan\\theta = R\\). For metallic conductors (\\(\\alpha > 0\\)), higher slope directly implies higher resistance and therefore <strong>higher temperature</strong> (\\(T_1 > T_2\\)). Note carefully if axes are swapped (\\(i\\) on y-axis) — then slope \\(= 1/R\\)!</p>
      `,
      diagram: {
        caption: 'Book p. 88 — V vs i temperature slope comparison graph',
        page: 95,
        kind: 'graph',
        box: [145, 110, 320, 415]
      }
    },
    {
      title: 'Wire Stretching Percentage Change Shortcut',
      category: 'Formula',
      detailHtml: `
        <p>Since volume \\(V = A l\\) remains constant when stretching a wire: \\(R = \\rho\\frac{l^2}{V} \\propto l^2 \\propto \\frac{1}{A^2} \\propto \\frac{1}{r^4}\\).</p>
        <ul>
          <li>For small changes (&lt; 5%): \\(\\frac{\\Delta R}{R} = 2\\frac{\\Delta l}{l} = -4\\frac{\\Delta r}{r}\\).</li>
          <li>If length is doubled (\\(l \\to 2l\\)): \\(R \\to 4R\\), so % increase \\(= 300\\%\\).</li>
        </ul>
      `
    },
    {
      title: 'JEE Mains 2025 Removed Syllabus Notice (Current Electricity)',
      category: 'Syllabus',
      syllabusTag: 'Removed from Mains 2025',
      detailHtml: `
        <ul>
          <li><strong>Potentiometer:</strong> Explicitly marked <em>"Not in JEE Mains 2025"</em> (Book p. 96).</li>
          <li><strong>Carbon Resistor Colour Code:</strong> Explicitly marked <em>"Removed from Mains 2025 and in Advance also"</em> (Book p. 98).</li>
          <li><strong>Symmetry Circuits:</strong> Marked <em>"Not much important for JEE Mains"</em> (Book p. 94; still useful for JEE Advanced).</li>
        </ul>
      `
    }
  ]
};
