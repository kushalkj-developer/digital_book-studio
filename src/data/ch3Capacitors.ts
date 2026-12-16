import { Chapter } from '../types/book';

export const ch3Capacitors: Chapter = {
  id: 'ch-3',
  number: 3,
  title: 'Capacitors',
  bookPageRange: 'pp. 99–125',
  pdfPageStart: 106,
  notes: [
    {
      heading: '1. Capacitor Definition, Capacitance & Standard Geometries',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>A <strong>capacitor</strong> stores electrostatic energy in the form of an electric field between two conducting boundaries carrying equal and opposite bound charges \\(+Q\\) and \\(-Q\\) (separated by a small distance compared to plate size).</p>
        <div class="formula-callout">$$Q = C\\Delta V \\iff \\Delta V = \\frac{Q}{C} \\qquad (\\text{SI Unit: Farad, F})$$</div>
        <p>Capacitance \\(C\\) depends strictly on <strong>shape, size, geometry, and intervening dielectric medium</strong>—it is completely independent of applied voltage \\(\\Delta V\\) or stored charge \\(Q\\).</p>
      `,
      tables: [
        {
          headers: ['Capacitor Geometry', 'Capacitance Formula', 'Notes'],
          rows: [
            ['Isolated Metal Sphere (Radius \\(R\\))', '\\(C = 4\\pi\\varepsilon_0 R\\)', 'Second boundary is assumed at \\(\\infty\\) (\\(V_\\infty = 0\\))'],
            ['Concentric Spherical Shells (\\(R_1 < R_2\\))', '\\(C = \\frac{4\\pi\\varepsilon_0 R_1 R_2}{R_2 - R_1}\\)', 'Outer shell earthed; reduces to \\(4\\pi\\varepsilon_0 R_1\\) as \\(R_2 \\to \\infty\\)'],
            ['Parallel Plate Capacitor (Area \\(A\\), gap \\(d\\))', '\\(C = \\frac{\\varepsilon_0 A}{d}\\)', 'Uniform field between plates: \\(E = \\frac{\\sigma}{\\varepsilon_0} = \\frac{V}{d}\\)'],
            ['Cylindrical Capacitor (Length \\(l\\), radii \\(R_1 < R_2\\))', '\\(C = \\frac{2\\pi\\varepsilon_0 l}{\\ln(R_2/R_1)}\\)', 'Coaxial cylinders, outer boundary earthed']
          ]
        }
      ],
      derivationHtml: `
        <p><strong>Parallel Plate & Spherical Derivations (Book pp. 99–100):</strong></p>
        <ul>
          <li><strong>Parallel Plate:</strong> Field between plates \\(E_p = \\frac{\\sigma}{2\\varepsilon_0} + \\frac{\\sigma}{2\\varepsilon_0} = \\frac{\\sigma}{\\varepsilon_0}\\). Thus \\(\\Delta V = E d = \\frac{Qd}{A\\varepsilon_0} \\implies C = \\frac{Q}{\\Delta V} = \\frac{A\\varepsilon_0}{d}\\).</li>
          <li><strong>Concentric Shells:</strong> Outer shell earthed (\\(V_B = 0\\)), inner shell potential \\(V_A = \\frac{kQ}{R_1} - \\frac{kQ}{R_2} = kQ\\frac{R_2 - R_1}{R_1 R_2} \\implies C = \\frac{4\\pi\\varepsilon_0 R_1 R_2}{R_2 - R_1}\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Parallel plate, spherical & cylindrical capacitors (Book p. 99)',
          page: 106,
          box: [420, 25, 695, 450],
          fallbackSvg: `<svg viewBox="0 0 360 140" xmlns="http://www.w3.org/2000/svg"><rect x="22" y="22" width="12" height="92" fill="#fee2e2" stroke="#991b1b" stroke-width="1.5"/><rect x="74" y="22" width="12" height="92" fill="#dbeafe" stroke="#1e40af" stroke-width="1.5"/><line x1="34" y1="38" x2="74" y2="38" stroke="#dc2626" stroke-width="1.2"/><line x1="34" y1="68" x2="74" y2="68" stroke="#dc2626" stroke-width="1.2"/><line x1="34" y1="98" x2="74" y2="98" stroke="#dc2626" stroke-width="1.2"/><text x="54" y="132" text-anchor="middle" font-size="10.5" fill="#0f172a">Parallel Plate</text><circle cx="178" cy="68" r="28" fill="none" stroke="#2563eb" stroke-width="1.8"/><text x="178" y="72" text-anchor="middle" font-size="10.5" fill="#1e3a8a">+Q, R</text><text x="178" y="132" text-anchor="middle" font-size="10.5" fill="#0f172a">Spherical (∞)</text><ellipse cx="295" cy="28" rx="28" ry="8" fill="none" stroke="#6d28d9" stroke-width="1.5"/><ellipse cx="295" cy="108" rx="28" ry="8" fill="none" stroke="#6d28d9" stroke-width="1.5"/><line x1="267" y1="28" x2="267" y2="108" stroke="#6d28d9" stroke-width="1.5"/><line x1="323" y1="28" x2="323" y2="108" stroke="#6d28d9" stroke-width="1.5"/><line x1="285" y1="28" x2="285" y2="108" stroke="#2563eb" stroke-width="1.5"/><line x1="305" y1="28" x2="305" y2="108" stroke="#2563eb" stroke-width="1.5"/><text x="295" y="132" text-anchor="middle" font-size="10.5" fill="#0f172a">Cylindrical</text></svg>`
        }
      ]
    },
    {
      heading: '2. Stored Energy, Energy Density & Force Between Plates',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Electrostatic Energy Stored in a Capacitor:</strong></p>
        <div class="formula-callout">$$U = \\int_0^Q \\frac{q}{C}\\,dq = \\frac{Q^2}{2C} = \\frac{1}{2}CV^2 = \\frac{1}{2}QV$$</div>
        <p><strong>Energy Density (\\(u\\)):</strong> Energy stored per unit volume in the electric field:</p>
        <div class="formula-callout">$$u = \\frac{U}{Ad} = \\frac{\\frac{1}{2}CV^2}{Ad} = \\frac{1}{2}\\varepsilon_0 E^2 \\qquad \\left(\\text{In medium } K: u = \\frac{1}{2}K\\varepsilon_0 E^2\\right)$$</div>
        <p><strong>Force Between Capacitor Plates:</strong> One plate produces field \\(E_1 = \\frac{\\sigma}{2\\varepsilon_0}\\) at the location of the second plate carrying charge \\(Q = \\sigma A\\). Hence mutual attractive force:</p>
        <div class="formula-callout">$$F = Q\\left(\\frac{\\sigma}{2\\varepsilon_0}\\right) = \\frac{\\sigma^2 A}{2\\varepsilon_0} = \\frac{Q^2}{2A\\varepsilon_0} = \\frac{1}{2}C E V = \\frac{C V^2}{2d}$$</div>
      `
    },
    {
      heading: '3. Series, Parallel Combination & Charge Redistribution',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><em>Reverse of Resistor rules!</em></p>
        <ul>
          <li><strong>Parallel Combination (same \\(\\Delta V\\)):</strong> \\(C_{\\text{eq}} = C_1 + C_2 + C_3 + \\dots\\) (charge splits directly as \\(q \\propto C\\)).</li>
          <li><strong>Series Combination (same charge \\(q\\)):</strong> \\(\\frac{1}{C_{\\text{eq}}} = \\frac{1}{C_1} + \\frac{1}{C_2} + \\frac{1}{C_3} + \\dots\\), and for two capacitors \\(C_{\\text{eq}} = \\frac{C_1 C_2}{C_1 + C_2}\\) (voltage splits inversely: \\(V \\propto \\frac{1}{C}\\)).</li>
        </ul>
        <p><strong>Redistribution of Charge Between Two Charged Capacitors (Book p. 107):</strong></p>
        <div class="formula-callout">$$V_{\\text{common}} = \\frac{C_1 V_1 + C_2 V_2}{C_1 + C_2} \\;\\;\\text{(same polarity)}, \\qquad V_{\\text{common}} = \\frac{|C_1 V_1 - C_2 V_2|}{C_1 + C_2} \\;\\;\\text{(opposite polarity)}$$</div>
        <div class="formula-callout">$$\\Delta U_{\\text{heat loss}} = \\frac{1}{2}\\left(\\frac{C_1 C_2}{C_1 + C_2}\\right)(V_1 - V_2)^2 \\;\\;\\text{(same polarity)}, \\qquad \\Delta U_{\\text{heat loss}} = \\frac{1}{2}\\left(\\frac{C_1 C_2}{C_1 + C_2}\\right)(V_1 + V_2)^2 \\;\\;\\text{(opposite polarity)}$$</div>
      `,
      diagrams: [
        {
          caption: 'Redistribution of charge between two charged capacitors (Book p. 107)',
          page: 114,
          box: [175, 25, 315, 445],
          fallbackSvg: `<svg viewBox="0 0 340 120" xmlns="http://www.w3.org/2000/svg"><rect x="35" y="20" width="90" height="80" fill="none" stroke="#1e293b" stroke-width="1.5"/><line x1="72" y1="8" x2="72" y2="32" stroke="#dc2626" stroke-width="2.5"/><line x1="88" y1="8" x2="88" y2="32" stroke="#2563eb" stroke-width="2.5"/><line x1="72" y1="88" x2="72" y2="112" stroke="#dc2626" stroke-width="2.5"/><line x1="88" y1="88" x2="88" y2="112" stroke="#2563eb" stroke-width="2.5"/><text x="102" y="18" font-size="10" fill="#0f172a">C₁V₁</text><text x="102" y="108" font-size="10" fill="#0f172a">C₂V₂</text><path d="M 145 60 L 185 60" stroke="#0284c7" stroke-width="2"/><text x="165" y="52" text-anchor="middle" font-size="9.5" fill="#0284c7">K closed</text><rect x="205" y="20" width="95" height="80" fill="none" stroke="#1e293b" stroke-width="1.5"/><text x="252" y="62" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">Common V</text></svg>`
        }
      ]
    },
    {
      heading: '4. Dielectrics, Induced Charge & Battery Connected vs Disconnected',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Induced Charge on a Dielectric Slab (K):</strong> Inside the dielectric, external field \\(E_0 = \\frac{\\sigma}{\\varepsilon_0}\\) is opposed by polarization field \\(E_{\\text{slab}} = \\frac{\\sigma_{\\text{slab}}}{\\varepsilon_0}\\) giving net field \\(E_{\\text{net}} = \\frac{E_0}{K}\\).</p>
        <div class="formula-callout">$$q_p = q_{\\text{slab}} = Q\\left(1 - \\frac{1}{K}\\right), \\qquad C_{\\text{with slab of thickness } t} = \\frac{A\\varepsilon_0}{d - t\\left(1 - \\frac{1}{K}\\right)}$$</div>
        <p><strong>Full Slab:</strong> \\(C_K = K\\frac{A\\varepsilon_0}{d} = KC\\). For a metallic slab (\\(K = \\infty\\)), \\(C = \\frac{A\\varepsilon_0}{d - t}\\).</p>
      `,
      tables: [
        {
          headers: ['Quantity', 'Battery Connected (V = const.)', 'Battery Disconnected (Q = const.)'],
          rows: [
            ['Capacitance (slab \\(K\\) inserted)', '\\(C \\to KC\\)', '\\(C \\to KC\\)'],
            ['Potential Difference \\(V\\)', 'Remains same (\\(V\\))', 'Decreases: \\(V \\to V/K\\)'],
            ['Charge on plates \\(Q\\)', 'Increases: \\(Q \\to KQ\\)', 'Remains same (\\(Q\\))'],
            ['Electric Field \\(E\\)', 'Remains same (\\(E = V/d\\))', 'Decreases: \\(E \\to E/K\\)'],
            ['Stored Energy \\(U\\)', 'Increases: \\(U \\to KU\\)', 'Decreases: \\(U \\to U/K\\)'],
            ['Plate Force (when \\(d \\to d/2\\))', '\\(F \\to 4F\\) (\\(E \\to 2E_0\\))', 'Force stays same (\\(Q\\) const.)']
          ]
        }
      ]
    },
    {
      heading: '5. RC Circuits — Charging, Discharging & Steady State Rules',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Charging of an Initially Uncharged Capacitor (via R, E):</strong></p>
        <div class="formula-callout">$$q(t) = EC\\left(1 - e^{-t/RC}\\right) = Q_0\\left(1 - e^{-t/\\tau}\\right), \\qquad \\tau = RC$$</div>
        <div class="formula-callout">$$V_C(t) = E\\left(1 - e^{-t/\\tau}\\right), \\qquad i(t) = \\frac{E}{R}e^{-t/\\tau}, \\qquad V_R(t) = Ee^{-t/\\tau}$$</div>
        <p><strong>Discharging of Charged Capacitor (\\(Q_0\\) via \\(R\\)):</strong></p>
        <div class="formula-callout">$$q(t) = Q_0 e^{-t/RC}, \\qquad i(t) = \\frac{Q_0}{RC}e^{-t/RC} = i_0 e^{-t/\\tau}, \\qquad H_{\\text{total in } R} = \\frac{Q_0^2}{2C}$$</div>
        <ul>
          <li><strong>At \\(t = \\tau\\):</strong> During charging \\(q = 0.63 Q_0\\); during discharging \\(q = 0.37 Q_0\\) and \\(i = 0.37 i_0\\).</li>
          <li><strong>Shortcut for Complex Circuits:</strong> At \\(t = 0^+\\) (uncharged capacitor) replace capacitor with a <strong>closed short wire</strong>. At \\(t = \\infty\\) (steady state) replace capacitor with an <strong>open (broken) wire</strong>.</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'RC charging q(t), V_C(t) & discharging q(t), i(t) curves (Book pp. 115–116, 118)',
          page: 122,
          box: [105, 115, 225, 515],
          fallbackSvg: `<svg viewBox="0 0 360 130" xmlns="http://www.w3.org/2000/svg"><line x1="25" y1="108" x2="155" y2="108" stroke="#64748b" stroke-width="1.3"/><line x1="25" y1="108" x2="25" y2="18" stroke="#64748b" stroke-width="1.3"/><line x1="25" y1="30" x2="150" y2="30" stroke="#94a3b8" stroke-dasharray="3 3"/><path d="M 25 108 Q 55 38, 150 32" fill="none" stroke="#2563eb" stroke-width="2.2"/><text x="15" y="34" text-anchor="end" font-size="9.5" fill="#0f172a">EC</text><text x="85" y="122" text-anchor="middle" font-size="10" fill="#1e3a8a">Charging q(t)</text><line x1="205" y1="108" x2="340" y2="108" stroke="#64748b" stroke-width="1.3"/><line x1="205" y1="108" x2="205" y2="18" stroke="#64748b" stroke-width="1.3"/><path d="M 205 26 Q 235 92, 335 104" fill="none" stroke="#db2777" stroke-width="2.2"/><text x="197" y="30" text-anchor="end" font-size="9.5" fill="#0f172a">E/R</text><text x="272" y="122" text-anchor="middle" font-size="10" fill="#9d174d">Current i(t)</text></svg>`
        }
      ]
    },
    {
      heading: '6. Force on a Dielectric Slab Moving Between Plates',
      syllabusTag: 'JEE Advanced Focus',
      contentHtml: `
        <p>For square plates of side \\(L\\), separation \\(d\\), slab inserted by length \\(x\\):</p>
        <div class="formula-callout">$$C(x) = \\frac{\\varepsilon_0 L}{d}\\left[L + (K - 1)x\\right], \\qquad \\frac{dC}{dx} = \\frac{\\varepsilon_0 L(K - 1)}{d}$$</div>
        <ul>
          <li><strong>Case I — Isolated Capacitor (\\(Q\\) constant):</strong> Energy \\(U = \\frac{Q^2}{2C}\\) decreases as slab enters, pulling it inward with position-dependent force:
            $$F = -\\frac{dU}{dx} = \\frac{Q^2 d(K - 1)}{2\\varepsilon_0 L\\left[L + (K - 1)x\\right]^2} \\propto \\frac{1}{\\left[L + (K - 1)x\\right]^2}$$
          </li>
          <li><strong>Case II — Constant Potential Difference (\\(V\\) constant):</strong> Using \\(F = \\frac{dW_{\\text{bat}}}{dx} - \\frac{dU}{dx} = V^2\\frac{dC}{dx} - \\frac{1}{2}V^2\\frac{dC}{dx}\\):
            $$F = \\frac{1}{2}\\frac{\\varepsilon_0 L(K - 1)}{d}V^2 \\quad (\\text{Constant, independent of } x!)$$
          </li>
        </ul>
      `
    }
  ],
  questions: [
    {
      qNo: 1,
      tag: 'Q.',
      questionHtml: `<p>Find equivalent capacitance of: (a) an isolated metal ball of radius \\(R\\), (b) two concentric conducting shells of radii \\(R_1\\) and \\(R_2\\) (outer earthed). Also check the limit \\(R_2 \\to \\infty\\).</p>`,
      answer: '(a) 4πε₀R, (b) 4πε₀R₁R₂ / (R₂ − R₁)',
      solutionHtml: `
        <p>(a) \\(V_A - V_\\infty = \\frac{kQ}{R} - 0 = \\frac{Q}{C} \\implies C = \\frac{R}{k} = 4\\pi\\varepsilon_0 R\\).</p>
        <p>(b) \\(V_A - V_B = kQ\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right) = \\frac{Q}{C} \\implies C = \\frac{4\\pi\\varepsilon_0 R_1 R_2}{R_2 - R_1}\\). As \\(R_2 \\to \\infty\\), \\(C \\to 4\\pi\\varepsilon_0 R_1\\).</p>
      `
    },
    {
      qNo: 2,
      tag: 'Circuit',
      questionHtml: `<p>Three capacitors \\(C = 2\\,\\text{F}, 3\\,\\text{F}, 4\\,\\text{F}\\) are connected in parallel-branch style with batteries \\(10\\,\\text{V}\\) and \\(20\\,\\text{V}\\) (Book p. 102 #2). Find charge on each capacitor.</p>`,
      diagram: {
        caption: 'Multi-branch capacitor nodal circuit (Book p. 102)',
        page: 109,
        box: [345, 175, 455, 865],
        fallbackSvg: `<svg viewBox="0 0 320 115" xmlns="http://www.w3.org/2000/svg"><rect x="35" y="20" width="235" height="75" fill="none" stroke="#991b1b" stroke-width="1.6"/><line x1="115" y1="20" x2="115" y2="95" stroke="#991b1b" stroke-width="1.6"/><line x1="195" y1="20" x2="195" y2="95" stroke="#991b1b" stroke-width="1.6"/><text x="48" y="60" font-size="10" fill="#0f172a">C=2</text><text x="128" y="55" font-size="10" fill="#0f172a">C=3</text><text x="208" y="55" font-size="10" fill="#0f172a">C=4</text><text x="276" y="60" font-size="10" fill="#0284c7">20V</text><text x="72" y="109" font-size="10" fill="#0284c7">10V</text></svg>`
      },
      answer: 'Q₁ = 60 C, Q₂ = 60 C, Q₃ = 80 C',
      solutionHtml: `
        <p>Assign \\(0\\,\\text{V}\\) at bottom-left node. Top wire becomes \\(30\\,\\text{V}\\) (across the right \\(20\\,\\text{V}\\) cell above \\(10\\,\\text{V}\\) node).</p>
        <p>Left \\(C=2\\) sees \\(30 - 0 = 30\\,\\text{V} \\implies Q_1 = 60\\,\\text{C}\\). Middle \\(C=3\\) sees \\(30 - 10 = 20\\,\\text{V} \\implies Q_2 = 60\\,\\text{C}\\). Right \\(C=4\\) sees \\(30 - 10 = 20\\,\\text{V} \\implies Q_3 = 80\\,\\text{C}\\).</p>
      `
    },
    {
      qNo: 3,
      tag: 'Circuit',
      questionHtml: `<p>In the triangular capacitor circuit \\(ABC\\) with three \\(1\\,\\text{F}\\) capacitors meeting at \\(A(x)\\), and \\(20\\,\\text{V}, 40\\,\\text{V}\\) batteries along the base (Book p. 103), find nodal potential \\(x\\) and charges.</p>`,
      answer: 'x = 80/3 V',
      solutionHtml: `
        <p>Setting \\(V_B = 0\\), base nodes are \\(0, 20, 60\\,\\text{V}\\). Charge conservation at isolated island \\(x\\): \\((x-0)\\cdot 1 + (x-20)\\cdot 1 + (x-60)\\cdot 1 = 0 \\implies 3x = 80 \\implies x = \\frac{80}{3}\\,\\text{V}\\).</p>
      `
    },
    {
      qNo: 4,
      tag: 'Q.',
      questionHtml: `<p>An uncharged capacitor \\(C = 2\\,\\text{F}\\) is connected to a \\(10\\,\\text{V}\\) battery and a switch (Book p. 104). Find charge flown, work done by battery, final energy stored, and heat loss when switch is closed. Also repeat if \\(C = 3\\,\\text{F}\\) initially had \\(-20\\,\\text{C}, +20\\,\\text{C}\\) on left/right plates and is connected to a \\(10\\,\\text{V}\\) battery (Book pp. 104–105).</p>`,
      answer: 'Part 1: WD = 200 J, Heat = 100 J (50%); Part 2: WD = 500 J, Heat = 1250/3 J',
      solutionHtml: `
        <p><strong>Part 1:</strong> \\(Q = 2 \\times 10 = 20\\,\\text{C}\\), \\(W_{\\text{bat}} = qV = 200\\,\\text{J}\\), \\(U_f = \\frac{1}{2}CV^2 = 100\\,\\text{J}\\), Heat \\(= 200 - 100 = 100\\,\\text{J}\\) (50% goes into heat).</p>
        <p><strong>Part 2:</strong> Left plate goes from \\(-20\\,\\text{C}\\) to \\(+30\\,\\text{C}\\), so \\(\\Delta q = 50\\,\\text{C}\\) flows through battery: \\(W_{\\text{bat}} = 10\\times 50 = 500\\,\\text{J}\\). \\(U_i = \\frac{20^2}{2(3)} = \\frac{200}{3}\\,\\text{J}\\), \\(U_f = \\frac{1}{2}(3)(10^2) = 150\\,\\text{J}\\). Heat loss \\(= U_i + W_{\\text{bat}} - U_f = \\frac{200}{3} + 500 - 150 = \\frac{1250}{3}\\,\\text{J}\\).</p>
      `
    },
    {
      qNo: 5,
      tag: 'Q.',
      questionHtml: `<p>A \\(6\\,\\text{F}\\) capacitor charged to \\(10\\,\\text{V}\\) and a \\(4\\,\\text{F}\\) capacitor charged to \\(5\\,\\text{V}\\) are disconnected and connected together: (a) \\(+\\) to \\(+\\) and \\(-\\) to \\(-\\); (b) \\(+\\) to \\(-\\) and \\(-\\) to \\(+\\) (Book p. 107). Find common potential and heat loss in each case.</p>`,
      answer: '(a) V_c = 8 V, Heat = 30 J; (b) V_c = 4 V, Heat = 270 J',
      solutionHtml: `
        <p>(a) \\(V_c = \\frac{6(10) + 4(5)}{6 + 4} = 8\\,\\text{V}\\). \\(\\Delta U = \\frac{1}{2}\\frac{6\\times 4}{10}(10 - 5)^2 = 30\\,\\text{J}\\).</p>
        <p>(b) \\(V_c = \\frac{6(10) - 4(5)}{6 + 4} = 4\\,\\text{V}\\). \\(\\Delta U = \\frac{1}{2}\\frac{6\\times 4}{10}(10 + 5)^2 = 270\\,\\text{J}\\).</p>
      `
    },
    {
      qNo: 6,
      tag: 'Q.',
      questionHtml: `<p>Initially switch \\(S_1\\) is closed (charging \\(C = 4\\,\\text{F}\\) to \\(10\\,\\text{V}\\)) and \\(S_2\\) is open. Then \\(S_1\\) is opened and \\(S_2\\) is closed connecting an uncharged \\(C = 6\\,\\text{F}\\) (Book p. 108 top-right). Find final charges and heat loss.</p>`,
      answer: 'q₁ = 16 C, q₂ = 24 C, V_c = 4 V, Heat = 120 J',
      solutionHtml: `
        <p>Initial charge on \\(4\\,\\text{F}\\) is \\(40\\,\\text{C}\\) at \\(10\\,\\text{V}\\); \\(6\\,\\text{F}\\) is at \\(0\\,\\text{V}\\). Common potential \\(V_c = \\frac{4(10) + 0}{4 + 6} = 4\\,\\text{V}\\).</p>
        <p>Charges: \\(4 \\times 4 = 16\\,\\text{C}\\) and \\(6 \\times 4 = 24\\,\\text{C}\\). Heat loss \\(= \\frac{1}{2}\\frac{6\\times 4}{10}(10 - 0)^2 = 120\\,\\text{J}\\).</p>
      `
    },
    {
      qNo: 7,
      tag: 'Q.',
      questionHtml: `<p><strong>Infinite Capacitor Ladders (Book p. 110):</strong> (a) Find \\(C_{\\text{eq}}\\) for series \\(C=2\\) and shunt \\(C=2\\) repeating to \\(\\infty\\). (b) Find \\(C_{\\text{eq}}\\) for shunt \\(C=1\\) first then series \\(C=2\\) repeating to \\(\\infty\\).</p>`,
      answer: '(a) √5 − 1, (b) 2',
      solutionHtml: `
        <p>(a) \\(x = \\frac{2(x + 2)}{2 + x + 2} \\implies x^2 + 2x - 4 = 0 \\implies x = -1 + \\sqrt{5}\\).</p>
        <p>(b) \\(x = 1 + \\frac{2x}{x + 2} \\implies x^2 - x - 2 = 0 \\implies x = 2\\).</p>
      `
    },
    {
      qNo: 8,
      tag: 'Q.',
      questionHtml: `<p><strong>Multi-Plate Capacitors (Book p. 111):</strong> Four identical metal plates of area \\(A\\) are arranged in order 1, 2, 3, 4. Given \\(C = \\frac{\\varepsilon_0 A}{d}\\): (a) Plates \\((1,3)\\) to \\(A\\), \\((2,4)\\) to \\(B\\), gaps \\(d, d, d\\). (b) Plates \\((1,3)\\) to \\(A\\), \\((2,4)\\) to \\(B\\), gaps \\(d/2, d/3, d/4\\). (c) Plates \\((1,4)\\) to \\(A\\), plate \\(2\\) to \\(B\\), plate \\(3\\) isolated, equal gaps \\(d\\).</p>`,
      diagram: {
        caption: 'Four-plate capacitor wiring cases (Book p. 111)',
        page: 118,
        box: [365, 25, 690, 480],
        fallbackSvg: `<svg viewBox="0 0 300 135" xmlns="http://www.w3.org/2000/svg"><line x1="85" y1="20" x2="215" y2="20" stroke="#1e293b" stroke-width="2.5"/><line x1="85" y1="50" x2="215" y2="50" stroke="#1e293b" stroke-width="2.5"/><line x1="85" y1="80" x2="215" y2="80" stroke="#1e293b" stroke-width="2.5"/><line x1="85" y1="110" x2="215" y2="110" stroke="#1e293b" stroke-width="2.5"/><path d="M 30 65 L 60 65 L 85 20 M 60 65 L 85 80" fill="none" stroke="#dc2626" stroke-width="1.6"/><path d="M 270 65 L 240 65 L 215 50 M 240 65 L 215 110" fill="none" stroke="#2563eb" stroke-width="1.6"/><text x="20" y="68" font-size="11" font-weight="600" fill="#dc2626">A</text><text x="275" y="68" font-size="11" font-weight="600" fill="#2563eb">B</text><text x="150" y="38" font-size="9.5" fill="#64748b">1–2 (C₁)</text><text x="150" y="68" font-size="9.5" fill="#64748b">2–3 (C₂)</text><text x="150" y="98" font-size="9.5" fill="#64748b">3–4 (C₃)</text></svg>`
      },
      answer: '(a) 3C, (b) 9C, (c) 3C/2',
      solutionHtml: `
        <p>(a) All 3 gaps lie between \\(A\\) and \\(B\\) in parallel: \\(C_{\\text{eq}} = C + C + C = 3C\\).</p>
        <p>(b) Individual gap capacitances are \\(2C, 3C, 4C\\) all in parallel: \\(C_{\\text{eq}} = 2C + 3C + 4C = 9C\\).</p>
        <p>(c) Gap 1–2 is between \\(A\\)–\\(B\\) (\\(C\\)), while gaps 2–3 and 3–4 are in series via isolated plate 3 (\\(C/2\\)): \\(C_{\\text{eq}} = C + \\frac{C}{2} = \\frac{3C}{2}\\).</p>
      `
    },
    {
      qNo: 9,
      tag: 'Q.',
      questionHtml: `<p><strong>RC Transient Currents & Steady State (Book p. 117 bottom-right):</strong> A \\(12\\,\\text{V}\\) battery with switch \\(t = 0\\) connects a \\(2\\,\\Omega\\) series resistor leading to two parallel branches: top \\(6\\,\\Omega\\), bottom \\(3\\,\\Omega\\) in series with \\(C = 5\\,\\text{F}\\). Find \\(i_1\\) (in \\(6\\,\\Omega\\)), \\(i_2\\) (in \\(3\\,\\Omega\\)), \\(i_3\\) (main) at \\(t = 0\\) and \\(t = \\infty\\), plus steady-state charge on \\(C\\).</p>`,
      answer: 't=0: i₁=1A, i₂=2A, i₃=3A; t=∞: i₁=1.5A, i₂=0, i₃=1.5A; Q=45 C',
      solutionHtml: `
        <p>At \\(t = 0\\), capacitor acts as short wire: \\(R_{\\text{eq}} = 2 + (6 \\parallel 3) = 4\\,\\Omega \\implies i_3 = \\frac{12}{4} = 3\\,\\text{A}\\), splitting as \\(i_1 = 1\\,\\text{A},\\; i_2 = 2\\,\\text{A}\\).</p>
        <p>At \\(t = \\infty\\), capacitor branch is open (\\(i_2 = 0\\)): \\(i_1 = i_3 = \\frac{12}{2 + 6} = \\frac{12}{8} = 1.5\\,\\text{A}\\). PD across \\(C\\) equals PD across \\(6\\,\\Omega\\): \\(V = 1.5 \\times 6 = 9\\,\\text{V} \\implies Q = 5 \\times 9 = 45\\,\\text{C}\\).</p>
      `
    },
    {
      qNo: 10,
      tag: 'Q.',
      questionHtml: `<p><strong>Tilted Plates & Variable Dielectrics (Book pp. 119–121):</strong> Find \\(C_{\\text{eq}}\\) for square plates of side \\(L\\): (a) top plate tilted by small angle \\(\\alpha\\) (gap \\(d\\) at left end); (b) \\(K = A + Bx\\) varying along thickness \\(x\\) (from \\(0\\) to \\(d\\)); (c) diagonal wedge split into \\(K_1\\) and \\(K_2\\).</p>`,
      diagram: {
        caption: 'Variable dielectric & tilted plate capacitor integrations (Book p. 120)',
        page: 127,
        box: [565, 515, 765, 920],
        fallbackSvg: `<svg viewBox="0 0 340 120" xmlns="http://www.w3.org/2000/svg"><line x1="25" y1="88" x2="145" y2="88" stroke="#1e293b" stroke-width="2"/><line x1="25" y1="42" x2="145" y2="24" stroke="#1e293b" stroke-width="2"/><line x1="25" y1="42" x2="145" y2="42" stroke="#94a3b8" stroke-dasharray="3 2"/><text x="68" y="38" font-size="9.5" fill="#dc2626">α</text><text x="15" y="68" font-size="9.5" fill="#0f172a">d</text><text x="85" y="106" text-anchor="middle" font-size="10" fill="#1e3a8a">Tilted plate</text><rect x="200" y="24" width="110" height="64" fill="none" stroke="#1e293b" stroke-width="1.8"/><line x1="200" y1="88" x2="310" y2="24" stroke="#db2777" stroke-dasharray="4 3" stroke-width="1.6"/><text x="232" y="48" font-size="11" font-weight="600" fill="#1e3a8a">K₁</text><text x="278" y="72" font-size="11" font-weight="600" fill="#be185d">K₂</text><text x="255" y="106" text-anchor="middle" font-size="10" fill="#1e3a8a">Diagonal wedge</text></svg>`
      },
      answer: '(a) (ε₀L/α) ln(1 + Lα/d) ≈ (ε₀L²/d)[1 − Lα/(2d)]; (b) Aε₀B / ln[(A+Bd)/A]; (c) [L²ε₀K₁K₂ / (d(K₂−K₁))] ln(K₂/K₁)',
      solutionHtml: `
        <p>(a) Vertical strips of width \\(dx\\) are in parallel: \\(C = \\int_0^L \\frac{L\\varepsilon_0\\,dx}{d + x\\alpha} = \\frac{L\\varepsilon_0}{\\alpha}\\ln\\left(1 + \\frac{L\\alpha}{d}\\right) \\approx \\frac{\\varepsilon_0 L^2}{d}\\left(1 - \\frac{L\\alpha}{2d}\\right)\\).</p>
        <p>(b) Slabs of thickness \\(dx\\) are in series: \\(\\frac{1}{C} = \\int_0^d \\frac{dx}{A_{\\text{plate}}\\varepsilon_0(A + Bx)} = \\frac{1}{A_{\\text{plate}}\\varepsilon_0 B}\\ln\\left(\\frac{A+Bd}{A}\\right)\\).</p>
        <p>(c) Vertical strips at \\(x\\) have two slabs in series (\\(y_1 = d - \\frac{xd}{L}\\) of \\(K_1\\) and \\(y_2 = \\frac{xd}{L}\\) of \\(K_2\\)); integrating parallel strips from \\(0\\) to \\(L\\) yields \\(\\frac{L^2\\varepsilon_0 K_1 K_2}{d(K_2 - K_1)}\\ln\\left(\\frac{K_2}{K_1}\\right)\\).</p>
      `
    },
    {
      qNo: 11,
      tag: 'Q.',
      questionHtml: `<p><strong>Unbalanced Capacitor Wheatstone Bridge (Book p. 121):</strong> Find \\(C_{\\text{eq}}\\) and charges across a \\(10\\,\\text{V}\\) battery when top arms are \\(1\\,\\text{F}, 2\\,\\text{F}\\), bottom arms are \\(2\\,\\text{F}, 1\\,\\text{F}\\), and central capacitor is \\(3\\,\\text{F}\\).</p>`,
      answer: 'C_eq = 13/9 F; q₁ = 50/9 C, q₂ = 80/9 C',
      solutionHtml: `
        <p>Caution: \\(\\frac{1}{2} \\neq \\frac{2}{1}\\) — NOT a balanced bridge! Set left \\(= 10\\,\\text{V}\\), right \\(= 0\\,\\text{V}\\), middle nodes \\(x, y\\).</p>
        <p>Solving \\((x-10)\\cdot 1 + (x-y)\\cdot 3 + x\\cdot 2 = 0\\) and \\((y-10)\\cdot 2 + (y-x)\\cdot 3 + y\\cdot 1 = 0\\) gives \\(x = \\frac{40}{9}\\,\\text{V},\\; y = \\frac{50}{9}\\,\\text{V}\\).</p>
        <p>Total charge supplied \\(= q_1 + q_2 = \\frac{50}{9} + \\frac{80}{9} = \\frac{130}{9}\\,\\text{C} \\implies C_{\\text{eq}} = \\frac{130/9}{10} = \\frac{13}{9}\\,\\text{F}\\).</p>
      `
    },
    {
      qNo: 12,
      tag: 'Q.',
      questionHtml: `<p><strong>Switch Closing Charge Flow (Book p. 122 right):</strong> Capacitor \\(C = 3\\,\\text{F}\\) (top-left switch to \\(10\\,\\text{V}\\)) and \\(C = 6\\,\\text{F}\\) are initially connected in series with a \\(20\\,\\text{V}\\) battery on the right. Find charge flowing through the switch when it is closed.</p>`,
      answer: '30 C',
      solutionHtml: `
        <p>Before switch closes: \\(3\\,\\text{F}\\) and \\(6\\,\\text{F}\\) in series across \\(20\\,\\text{V}\\) hold \\(40\\,\\text{C}\\) each, so total charge at the central upper junction is \\(+40 - 40 = 0\\,\\text{C}\\).</p>
        <p>After switch closes (bottom wire \\(0\\,\\text{V}\\)): left and central upper nodes sit at \\(10\\,\\text{V}\\), so \\(3\\,\\text{F}\\) holds \\(+30\\,\\text{C}\\) on top while \\(6\\,\\text{F}\\) (bridging \\(10\\,\\text{V}\\) to \\(20\\,\\text{V}\\)) holds \\(-60\\,\\text{C}\\) on its left plate. Net charge on that junction becomes \\(+30 - 60 = -30\\,\\text{C}\\), so \\(30\\,\\text{C}\\) flows through the switch.</p>
      `
    },
    {
      qNo: 13,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: `<p><strong>For Advance Important — SSSQ (Book p. 123):</strong> Battery \\(E\\) with switch \\(t=0\\) feeds series resistor \\(R\\), followed by two parallel branches: \\((2R + C)\\) in series and \\(2R\\). Find time constant \\(\\tau\\) and \\(q(t)\\) on capacitor \\(C\\).</p>`,
      diagram: {
        caption: 'Multi-resistor RC circuit time constant SSSQ (Book p. 123)',
        page: 130,
        box: [90, 50, 235, 360],
        fallbackSvg: `<svg viewBox="0 0 280 125" xmlns="http://www.w3.org/2000/svg"><rect x="35" y="22" width="210" height="82" fill="none" stroke="#991b1b" stroke-width="1.6"/><line x1="150" y1="22" x2="150" y2="104" stroke="#991b1b" stroke-width="1.6"/><text x="20" y="65" font-size="11" font-weight="600" fill="#0284c7">E</text><text x="92" y="16" font-size="10" fill="#1e293b">R</text><text x="158" y="45" font-size="10" fill="#1e293b">2R</text><text x="158" y="82" font-size="10" fill="#dc2626">C</text><text x="252" y="65" font-size="10" fill="#1e293b">2R</text><text x="105" y="118" font-size="9.5" fill="#dc2626">t = 0</text></svg>`
      },
      answer: 'τ = (8/3) RC; q(t) = (2EC/3)(1 − e^(−3t / 8RC))',
      solutionHtml: `
        <p><strong>#SKC Shortcut:</strong> Short the battery \\(E\\) into a wire and find \\(R_{\\text{eq}}\\) across capacitor terminals \\(A, B\\): \\((R \\parallel 2R) = \\frac{2R}{3}\\) in series with \\(2R\\), so \\(R_{\\text{eq}} = 2R + \\frac{2R}{3} = \\frac{8R}{3}\\).</p>
        <p>Thus \\(\\tau = R_{\\text{eq}}C = \\frac{8RC}{3}\\). At \\(t = \\infty\\), steady-state voltage across \\(C\\) equals divider PD across \\(2R\\): \\(V_\\infty = \\frac{2R}{R + 2R}E = \\frac{2E}{3} \\implies Q_{\\max} = \\frac{2EC}{3}\\).</p>
        <p>Hence \\(q(t) = \\frac{2EC}{3}\\left(1 - e^{-\\frac{3t}{8RC}}\\right)\\).</p>
      `
    },
    {
      qNo: 14,
      tag: 'Q.',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: `<p>A charge \\(Q\\) is uniformly distributed throughout the volume of a non-conducting ball of radius \\(R\\) (Book pp. 123–124). Find electrostatic field energy stored: (a) inside the ball, (b) outside the ball, and (c) total self-energy.</p>`,
      answer: 'U_in = Q²/(40πε₀R), U_out = Q²/(8πε₀R), U_total = 3Q²/(20πε₀R)',
      solutionHtml: `
        <p>(a) Inside (\\(r \\le R\\)), \\(E = \\frac{Qr}{4\\pi\\varepsilon_0 R^3}\\). Integrate \\(u = \\frac{1}{2}\\varepsilon_0 E^2\\) over spherical shells \\(4\\pi r^2 dr\\): \\(U_{\\text{in}} = \\frac{Q^2}{8\\pi\\varepsilon_0 R^6}\\int_0^R r^4\\,dr = \\frac{Q^2}{40\\pi\\varepsilon_0 R}\\).</p>
        <p>(b) Outside (\\(r > R\\)), \\(E = \\frac{Q}{4\\pi\\varepsilon_0 r^2}\\): \\(U_{\\text{out}} = \\frac{Q^2}{8\\pi\\varepsilon_0}\\int_R^\\infty \\frac{dr}{r^2} = \\frac{Q^2}{8\\pi\\varepsilon_0 R}\\).</p>
        <p>(c) Total self-energy \\(= \\frac{Q^2}{40\\pi\\varepsilon_0 R} + \\frac{Q^2}{8\\pi\\varepsilon_0 R} = \\frac{3Q^2}{20\\pi\\varepsilon_0 R}\\).</p>
      `
    },
    {
      qNo: 15,
      tag: 'Q.',
      questionHtml: `<p><strong>Plate-Potential Quick Practice (Book p. 101):</strong> Four quick capacitor plate diagrams give potentials on both plates and capacitance \\(C\\). Find charge \\(+Q\\) and identify which plate carries the positive inner charge.</p>`,
      diagram: {
        caption: '4 Plate-potential quick capacitor exercises (Book p. 101)',
        page: 108,
        box: [515, 25, 895, 965]
      },
      answer: 'Use Q = C|V_high − V_low| with +Q on higher-potential plate',
      solutionHtml: `
        <p>Positive charge always resides on the inner face of the plate at higher potential, with magnitude \\(Q = C(V_{\\text{high}} - V_{\\text{low}})\\).</p>
      `
    },
    {
      qNo: 16,
      tag: 'Circuit',
      questionHtml: `<p><strong>Nodal Capacitor & Series-Parallel Combo Practice (Book pp. 102–106):</strong> Solve for branch charges and equivalent capacitance across the 3-capacitor series/parallel combinations.</p>`,
      diagram: {
        caption: 'Series-parallel & nodal capacitor circuits (Book p. 106)',
        page: 113,
        box: [110, 25, 885, 965]
      },
      answer: 'Parallel: C_eq = ΣC_i; Series: 1/C_eq = Σ(1/C_i)',
      solutionHtml: `
        <p>Remember capacitors obey the reverse combination rules of resistors: series capacitors carry equal charge (voltage splits as \\(1/C\\)) and parallel capacitors share identical voltage (charge splits as \\(C\\)).</p>
      `
    },
    {
      qNo: 17,
      tag: 'Q.',
      questionHtml: `<p><strong>Charge Redistribution Trio (Book pp. 107–109):</strong> (a) \\(C_1 = 2\\,\\text{F}\\) charged to \\(10\\,\\text{V}\\) connected to \\(C_2 = 8\\,\\text{F}\\) charged to \\(5\\,\\text{V}\\); (b) \\(4\\,\\text{F}\\) charged connected to uncharged \\(4\\,\\text{F}\\); (c) \\(C\\) at \\(V_0\\) connected to uncharged \\(2C\\). Find common potential and heat loss.</p>`,
      diagram: {
        caption: 'Charge redistribution & switch questions (Book p. 108)',
        page: 115,
        box: [110, 25, 885, 965]
      },
      answer: '(a) V_c = 6 V (same polarity), Heat = 20 J; (b) V/2, 50% heat loss; (c) V₀/3, 66.7% heat loss',
      solutionHtml: `
        <p>Use \\(V_c = \\frac{C_1 V_1 \\pm C_2 V_2}{C_1 + C_2}\\) and \\(\\Delta U = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 \\mp V_2)^2\\).</p>
      `
    },
    {
      qNo: 18,
      tag: 'Q.',
      questionHtml: `<p><strong>Balanced Capacitor Wheatstone & Asymmetric 4-Plate Stack (Book pp. 109–111):</strong> Find \\(C_{AB}\\) for balanced bridges and for four plates with gaps \\(d, d/2, d/3, d/4\\).</p>`,
      diagram: {
        caption: 'Balanced bridges & multi-plate asymmetric gaps (Book p. 110)',
        page: 117,
        box: [110, 25, 885, 965]
      },
      answer: 'Drop central capacitor whenever C₁/C₂ = C₃/C₄',
      solutionHtml: `
        <p>In a balanced bridge (\\(C_1/C_2 = C_3/C_4\\)), zero potential difference exists across the middle branch, so it stores zero charge and can be removed.</p>
      `
    },
    {
      qNo: 19,
      tag: 'Q.',
      questionHtml: `<p><strong>Moving Dielectric Slab & Battery-Connected \\(K=2\\) Insertion (Book p. 112):</strong> (a) A dielectric slab \\(K\\) of width \\(x\\) moves out at constant speed \\(v\\) from between plates of length \\(L\\) — verify \\(C(t) = \\frac{6A\\varepsilon_0}{5d + 3vt}\\) (for given geometry); (b) Find battery work when \\(K = 2\\) slab is inserted slowly with battery connected.</p>`,
      diagram: {
        caption: 'Moving slab & battery-connected dielectric work (Book p. 112)',
        page: 119,
        box: [110, 25, 885, 965]
      },
      answer: '(b) \\(W_{\\text{bat}} = CV^2(K - 1) = CV^2\\), \\(\\Delta U = \\frac{1}{2}CV^2\\)',
      solutionHtml: `
        <p>When battery remains connected (\\(V\\) constant), capacitance doubles (\\(C \\to 2C\\)), extra charge \\(\\Delta Q = CV\\) flows through battery, so \\(W_{\\text{bat}} = CV^2\\) and \\(\\Delta U = \\frac{1}{2}CV^2\\).</p>
      `
    },
    {
      qNo: 20,
      tag: 'Q.',
      questionHtml: `<p><strong>RC Circuit Subparts (a)–(m) & Multi-Branch Exponential (Book pp. 115–117):</strong> Write instantaneous \\(q(t), i(t), V_C(t), V_R(t), P_R(t), P_{\\text{bat}}(t), dU/dt\\) and find the time at which \\(V_C = V_R\\) and power dissipated in \\(R\\) equals rate of energy stored in \\(C\\).</p>`,
      diagram: {
        caption: 'RC charging KVL expressions & multi-branch exponential (Book p. 116)',
        page: 123,
        box: [110, 25, 885, 965]
      },
      answer: '\\(V_C = V_R = E/2\\) and max energy transfer rate occurs at \\(t = RC\\ln 2\\)',
      solutionHtml: `
        <p>Set \\(E(1 - e^{-t/\\tau}) = E e^{-t/\\tau} \\implies e^{-t/\\tau} = 1/2 \\implies t = RC\\ln 2\\).</p>
      `
    },
    {
      qNo: 21,
      tag: 'Q.',
      questionHtml: `<p><strong>Dual-10 Ω RC Transient, RC Graph Comparison (1 vs 2) & \\(\\ln i\\) vs \\(t\\) (Book pp. 117–118):</strong> (a) Find currents at \\(t=0\\) and \\(t=\\infty\\) in the dual-\\(10\\,\\Omega\\) circuit; (b) Compare \\((R_1 C_1)\\) vs \\((R_2 C_2)\\) from charging/discharging curves and extract \\(\\tau\\) from slope of \\(\\ln i\\) vs \\(t\\).</p>`,
      diagram: {
        caption: 'RC graphs (1 vs 2) & ln(i) vs t slope extraction (Book p. 118)',
        page: 125,
        box: [110, 25, 885, 965]
      },
      answer: 'Slope of \\(\\ln i\\) vs \\(t\\) equals \\(-\\frac{1}{RC} = -\\frac{1}{\\tau}\\)',
      solutionHtml: `
        <p>Taking natural log of \\(i = i_0 e^{-t/RC}\\) gives \\(\\ln i = \\ln i_0 - \\frac{t}{RC}\\), a straight line with slope \\(-1/(RC)\\).</p>
      `
    },
    {
      qNo: 22,
      tag: 'Q.',
      questionHtml: `<p><strong>Discharging \\(C=2, R=5\\), 2-Stage Switch \\(S_1/S_2\\), Dielectric \\(K=2\\) in Series Pair & \\((6,3 \\parallel 4,4)\\) \\(V_A - V_B\\) (Book p. 119):</strong> Solve the full 4-question mixed RC and dielectric drill set.</p>`,
      diagram: {
        caption: 'Discharging C=2 R=5, S1/S2 switch, dielectric K=2 & V_A-V_B bridge (Book p. 119)',
        page: 126,
        box: [110, 25, 900, 965]
      },
      answer: '\\(\\tau = RC = 10\\,\\text{s}\\); in bridge \\((6,3)\\parallel(4,4)\\), find \\(V_A\\) and \\(V_B\\) by voltage divider',
      solutionHtml: `
        <p>For the \\((6,3)\\parallel(4,4)\\) bridge across \\(V_0\\): upper divider gives \\(V_A = \\frac{6}{6+3}V_0 = \\frac{2}{3}V_0\\), lower divider gives \\(V_B = \\frac{4}{4+4}V_0 = \\frac{1}{2}V_0\\), so \\(V_A - V_B = \\frac{V_0}{6}\\).</p>
      `
    },
    {
      qNo: 23,
      tag: 'Q.',
      questionHtml: `<p><strong>Projectile & Equilibrium of \\(-q\\) Between Plates & \\(C=(3,6)\\) Switch-to-2x10V (Book pp. 121–122):</strong> A particle \\((-q, m)\\) enters horizontally between charged capacitor plates; find vertical deflection and exit angle. Plus solve the \\(C=(3,6)\\) two-switch potential problem.</p>`,
      diagram: {
        caption: 'Charged projectile between plates & C=(3,6) switch problem (Book p. 122)',
        page: 129,
        box: [110, 25, 885, 965]
      },
      answer: 'Deflection \\(y = \\frac{1}{2}\\frac{qE}{m}\\left(\\frac{L}{v_0}\\right)^2\\) with \\(E = V/d\\)',
      solutionHtml: `
        <p>Treat \\(a_y = \\frac{qE}{m} = \\frac{qV}{md}\\) (with gravity if vertical) and use standard parabolic kinematics \\(y = \\frac{1}{2}a_y t^2\\) where \\(t = L/v_0\\).</p>
      `
    },
    {
      qNo: 24,
      tag: 'SSSQ',
      questionHtml: `<p><strong>Multi-Loop RC Circuit \\(6\\,\\Omega / 2\\,\\Omega / 3\\,\\Omega, C = 2\\,\\text{F}\\) (Book p. 123):</strong> Find time constant \\(\\tau\\) and instantaneous charge \\(q(t)\\) on the \\(2\\,\\text{F}\\) capacitor using Saleem Sir’s Thevenin shortcut.</p>`,
      diagram: {
        caption: '6Ω/2Ω/3Ω C=2F RC circuit q(t) problem (Book p. 123)',
        page: 130,
        box: [360, 480, 620, 940]
      },
      answer: '\\(R_{\\text{eq}} = 2 + (6\\parallel 3) = 4\\,\\Omega \\implies \\tau = R_{\\text{eq}}C = 8\\,\\text{s}\\)',
      solutionHtml: `
        <p>Short all batteries to plain wires and compute \\(R_{\\text{eq}}\\) across capacitor terminals: \\((6\\parallel 3) = 2\\,\\Omega\\) in series with \\(2\\,\\Omega\\) gives \\(R_{\\text{eq}} = 4\\,\\Omega\\), hence \\(\\tau = 4 \\times 2 = 8\\,\\text{s}\\).</p>
      `
    },
    {
      qNo: 25,
      tag: 'Circuit',
      questionHtml: `<p><strong>Multi-Branch Capacitor Potential Drill (Book p. 102):</strong> Find charge on every capacitor in all four circuits on p. 102: (1) \\(C=2, 3\\) with \\(20\\,\\text{V}, 10\\,\\text{V}\\); (2) \\(C=2,3,4\\) with \\(10\\,\\text{V}, 20\\,\\text{V}\\); (3) Triangle \\(2\\,\\text{F}, 2\\,\\text{F}\\) with \\(10\\,\\text{V}, 20\\,\\text{V}, 50\\,\\text{V}\\); (4) 4-branch \\(2\\,\\text{F}\\) with \\(80\\,\\text{V}\\) and \\((20, 30, 40, 50\\,\\text{V})\\).</p>`,
      diagram: {
        caption: 'Book p. 102 — All 4 multi-branch capacitor circuits',
        page: 109,
        box: [195, 25, 920, 975]
      },
      answer: '(1) 40C, 30C; (2) 60C, 60C, 80C; (3) 120C, 100C; (4) 120C, 100C, 80C, 60C',
      solutionHtml: `
        <p>Assign \\(0\\,\\text{V}\\) at the bottom wire and propagate potentials across all batteries. Compute \\(Q = C\\Delta V\\) across each branch with \\(+Q\\) facing the higher-potential terminal.</p>
      `
    },
    {
      qNo: 26,
      tag: 'Circuit',
      questionHtml: `<p><strong>Nodal Junction Law Set — One & Two Variables (Book pp. 103–104):</strong> Find node potential \\(x\\) (and \\(y\\)) and capacitor charges for: (a) p. 103 top 4-branch \\(2\\,\\text{F}\\) & triangle \\((1\\,\\text{F}, 2\\,\\text{F}, 3\\,\\text{F})\\); (b) p. 103 bottom 3-branch \\(1\\,\\text{F}, 2\\,\\text{F}, 3\\,\\text{F}\\) with \\(10, 20, 30\\,\\text{V}\\); (c) p. 104 top two-node \\((x, y)\\) network \\(1\\dots 5\\,\\text{F}\\).</p>`,
      diagram: {
        caption: 'Book p. 103 — Multi-branch nodal & triangle capacitor circuits',
        page: 110,
        box: [65, 25, 360, 965]
      },
      answer: '(a) q₁=60, q₂=120, q₃=100, q₄=20; triangle 0, 4, 21 C; (b) x = 70/3 V; (c) 6x−3y=40, −3x+12y=470',
      solutionHtml: `
        <p>Write charge conservation \\(\\sum C_i(x - V_i) = 0\\) at each isolated junction node \\(x\\) (and \\(y\\)).</p>
      `
    },
    {
      qNo: 27,
      tag: 'Q.',
      questionHtml: `<p><strong>Charge Redistribution Complete Set (Book pp. 107–109):</strong> (a) \\(C_1=2\\,\\text{F}\\,(10\\,\\text{V})\\) connected to \\(C_2=8\\,\\text{F}\\,(20\\,\\text{V})\\) same polarity; (b) \\(C=2\\,(+20\\,\\text{C})\\) & \\(C=4\\,(+100\\,\\text{C})\\); (c) \\(4\\,\\text{F}\\,(10\\,\\text{V})\\) connected to uncharged \\(4\\,\\text{F}\\); (d) \\(C\\,(V)\\) connected to uncharged \\(2C\\).</p>`,
      diagram: {
        caption: 'Book p. 108 — Charge redistribution 4-problem set',
        page: 115,
        box: [65, 25, 920, 975]
      },
      answer: '(a) V_c = 18 V, Heat = 80 J; (b) q₁ = 80 C, q₂ = 40 C, Heat = 150 J; (c) V_c = 5 V, Heat = 100 J; (d) V/3, ΔU = CV²/3',
      solutionHtml: `
        <p>Conserve isolated loop charge \\(q_1 + q_2 = Q_{\\text{initial}}\\) to obtain common potential \\(V_c = \\frac{C_1 V_1 \\pm C_2 V_2}{C_1 + C_2}\\) and heat loss \\(\\frac{1}{2}\\frac{C_1 C_2}{C_1+C_2}(V_1 \\mp V_2)^2\\).</p>
      `
    },
    {
      qNo: 28,
      tag: 'Circuit',
      questionHtml: `<p><strong>Equivalent Capacitance Mixed Ladders & Asymmetric 5-Plate Stack (Book pp. 109–111):</strong> Find \\(C_{AB}\\) for: (a) p. 109 bridge \\((C,C)\\parallel(C/2,C/2)\\); (b) p. 110 top-left \\((2, 3\\parallel 6, 4\\dots)\\) & \\((2,4,1,3,6)\\); (c) p. 110 bottom-right crossed \\(C\\); (d) p. 111 bottom-right asymmetric gaps \\((d, d/2, d/3, d/4)\\) with plates \\((A, x, B, A, B)\\).</p>`,
      diagram: {
        caption: 'Book p. 110 — C_eq ladders, bridges & nodal redraws',
        page: 117,
        box: [65, 25, 920, 975]
      },
      answer: '(a) 3C/4; (b) 9/11 F & 10/3 F; (c) 3C/4; (d) Series via floating plate x: C_eq = (2C/3) + 3C + 4C = 23C/3',
      solutionHtml: `
        <p>For the bottom-right 5-plate stack on p. 111 (plates 1=A, 2=x, 3=B, 4=A, 5=B): gaps 1–2 (\\(C\\)) and 2–3 (\\(2C\\)) are in series via floating plate \\(x\\) giving \\(2C/3\\), in parallel with gap 3–4 (\\(3C\\)) and gap 4–5 (\\(4C\\)), giving \\(2C/3 + 3C + 4C = \\frac{23C}{3}\\).</p>
      `
    },
    {
      qNo: 29,
      tag: 'Q.',
      questionHtml: `<p><strong>Mixed Capacitor–Resistor Branch KVL & Parallel RC Branches (Book pp. 115–117):</strong> (a) Find \\(V_A - V_B\\) in the two open mixed KVL branches on p. 115 (top-left). (b) Find battery current \\(i(t)\\) in the 3-branch circuit \\(60\\,\\text{V}\\) feeding \\((10\\,\\Omega+20\\,\\text{F}) \\parallel (20\\,\\Omega+60\\,\\text{F}) \\parallel 30\\,\\Omega\\) (p. 117 top-left).</p>`,
      diagram: {
        caption: 'Book p. 115 & 117 — Open KVL branches & 3-branch RC transient',
        page: 122,
        box: [130, 25, 395, 455]
      },
      answer: '(a) Case 1: 116 V; Case 2: 80 V; (b) i(t) = 2 + 3e^(−t/1200) + 6e^(−t/200) A',
      solutionHtml: `
        <p>(a) Track drops/rises carefully from \\(A\\) to \\(B\\): in Case 2, \\(V_A - 15 - 10 - \\frac{30}{6} - 70 + 20 = V_B \\implies V_A - V_B = 80\\,\\text{V}\\).</p>
        <p>(b) Since all three branches sit independently across \\(60\\,\\text{V}\\), sum individual branch currents directly: \\(2 + 3e^{-t/1200} + 6e^{-t/200}\\).</p>
      `
    },
    {
      qNo: 30,
      tag: 'Q.',
      questionHtml: `<p><strong>Varying Dielectric Parallel Strips & Charged Particle Motion (Book pp. 120–122):</strong> (a) Square plates (side \\(L\\), gap \\(d\\)) filled with dielectric \\(K = A + By\\) parallel to the electric field lines (along plate height \\(y\\)); find \\(C_{AB}\\). (b) A particle \\((+q, m)\\) is projected at speed \\(u\\) at angle \\(\\theta\\) between capacitor plates (Book p. 122 top-left); find range \\(x\\) on the plate under electric field acceleration \\(a_x\\).</p>`,
      diagram: {
        caption: 'Book p. 120 — K = A + By parallel strips integration',
        page: 127,
        box: [240, 510, 560, 960]
      },
      answer: '(a) C_eq = (ε₀L/d)(AL + BL²/2); (b) R = (u cosθ)T + (1/2)(qE/m)T²',
      solutionHtml: `
        <p>(a) Horizontal strips of height \\(dy\\) sit in parallel across the same PD: \\(dC = \\frac{L\\,dy\\,\\varepsilon_0(A + By)}{d} \\implies C = \\frac{\\varepsilon_0 L}{d}\\left(AL + \\frac{BL^2}{2}\\right)\\).</p>
      `
    },
    {
      qNo: 31,
      tag: 'Q.',
      questionHtml: `<p><strong>3 μF – 6 μF Switch-to-2×10 V Battery Work & Heat Loss (Book p. 122 Bottom-Left):</strong> Capacitors \\(3\\,\\mu\\text{F}\\) and \\(6\\,\\mu\\text{F}\\) initially carry \\(\\pm 40\\,\\mu\\text{C}\\) in series. Switch in the central vertical branch connects to the junction between two \\(10\\,\\text{V}\\) cells. Find final charges, work done by each battery, and heat loss.</p>`,
      diagram: {
        caption: 'Book p. 122 — 3μF / 6μF two-battery switch problem',
        page: 129,
        box: [515, 45, 920, 495]
      },
      answer: 'Final charges 30 μC & 60 μC; WD_left = −100 μJ, WD_right = +200 μJ; Heat loss = 50 μJ',
      solutionHtml: `
        <p>Before switch: \\(40\\,\\mu\\text{C}\\) on each (\\(U_i = \\frac{40^2}{2(3)} + \\frac{40^2}{2(6)} = 400\\,\\mu\\text{J}\\)). After closing switch, \\(3\\,\\mu\\text{F}\\) gets \\(10\\,\\text{V}\\) (\\(30\\,\\mu\\text{C}\\)) and \\(6\\,\\mu\\text{F}\\) gets \\(10\\,\\text{V}\\) (\\(60\\,\\mu\\text{C}\\)), giving \\(U_f = 450\\,\\mu\\text{J}\\). Since \\(10\\,\\mu\\text{C}\\) enters \\(+\\) of left cell and \\(20\\,\\mu\\text{C}\\) leaves \\(+\\) of right cell, \\(W_{\\text{bat}} = -100 + 200 = +100\\,\\mu\\text{J}\\), so Heat \\(= 400 + 100 - 450 = 50\\,\\mu\\text{J}\\).</p>
      `
    }
  ],
  mnemonics: [
    {
      title: 'How to Find Any Capacitance — Q/C = ΔV',
      trick: '“Agar mujhe C nikaalna hai toh pehle dono boundary ke beech ΔV nikaalo, aur usko Q/C ke barabar kar do!”',
      mapping: 'Standard algorithm for spherical, cylindrical, and unusual geometries: assume +Q/−Q on boundaries, compute ΔV = ∫E·dr, then set C = Q/ΔV.',
      pageRef: 100,
      memeDiagram: {
        caption: 'Book p. 100 — #SKC Q/C = ΔV heart & photo',
        page: 107,
        kind: 'meme',
        box: [55, 88, 240, 525]
      }
    },
    {
      title: 'Charge on Capacitor Sign Convention',
      trick: '“Charge on capacitor ka matlab hai plate ke andar wala +ve charge! Aur jidhar bada potential hoga, capacitor par udhar +ve charge dikhaayenge.”',
      mapping: 'Even though net charge on both plates is zero, Q = CΔV refers to the inner facing +Q charge on the higher-potential plate.',
      pageRef: 100,
      memeDiagram: {
        caption: 'Book p. 100 — Orange #SKC inner plate charge heart & photo',
        page: 107,
        kind: 'meme',
        box: [485, 585, 740, 995]
      }
    },
    {
      title: 'Circuit Mistakes Warning Box',
      trick: '“Battery ko capacitor ya capacitor ko battery mat samajh lena! Zero potential jahaan man kare maan sakte ho, par agar earth/potential given ho toh wahi maanna!”',
      mapping: 'Pay close attention to unequal vs equal plate line lengths in mixed capacitor-battery circuits.',
      pageRef: 103,
      memeDiagram: {
        caption: 'Book p. 103 — Blue circuit mistakes box & photo',
        page: 110,
        kind: 'meme',
        box: [368, 48, 505, 885]
      }
    },
    {
      title: 'Nodal Analysis in Capacitors — EX Rule (Selmon Bhai Meme)',
      trick: '“Jahaan phans jaao wahaan EX ko yaad karo aur high potential x maan kar Junction Law (Σq = 0 on isolated plates) laga do!”',
      mapping: 'Sum of charges on all plates connected to an isolated junction x equals zero (unless initially charged): Σ Cᵢ(x − Vᵢ) = 0.',
      pageRef: 103,
      memeDiagram: {
        caption: 'Book p. 103 — #SKC EX heart & Selmon Bhai meme',
        page: 110,
        kind: 'meme',
        box: [620, 32, 778, 518]
      }
    },
    {
      title: 'Universal Heat Loss Formula',
      trick: '“Heat Loss = Uᵢ + (WD)_battery − U_f = (WD)_battery − ΔU.”',
      mapping: 'Works for single-capacitor charging, pre-charged reversals, dielectric insertion with battery, and switch closing.',
      pageRef: 105,
      memeDiagram: {
        caption: 'Book p. 105 — #SKC Heat Loss heart',
        page: 112,
        kind: 'meme',
        box: [315, 130, 442, 392]
      }
    },
    {
      title: 'Resistor ke Ulte Results!',
      trick: '“Capacitor mein Series–Parallel ke result Resistor ke bilkul ulte hain! Series mein charge same, Parallel mein potential difference same.”',
      mapping: 'Series: 1/C_eq = Σ(1/Cᵢ); Parallel: C_eq = ΣCᵢ.',
      pageRef: 105,
      memeDiagram: {
        caption: 'Book p. 105 — "Resistor ke ulte results" photo & orange heart',
        page: 112,
        kind: 'meme',
        box: [790, 668, 922, 958]
      }
    },
    {
      title: 't = τ Discharging & HCV / 1 Crore Baar Tips',
      trick: '“Discharging mein t = τ par q = 0.37 Q₀ aur i = 0.37 i₀ bachta hai! Aur charge redistribution wale sawaal JEE mein 1 crore baar pooche jaate hain!”',
      mapping: 'Charge drops to 1/e (37%) in one time constant during discharging, and rises to (1 - 1/e) (63%) during charging.',
      pageRef: 118,
      memeDiagram: {
        caption: 'Book p. 118 — Orange t = τ discharging heart',
        page: 125,
        kind: 'meme',
        box: [575, 760, 695, 998]
      }
    },
    {
      title: 'Switch-Closing Golden Rule',
      trick: '“Switch wale question mein switch band karne se pehle (Before) aur band karne ke baad (After) — dono ki figure bana lo hamesha!”',
      mapping: 'Drawing both figures lets you compare exact plate charges before and after to compute exact charge flown through the switch.',
      pageRef: 122,
      memeDiagram: {
        caption: 'Book p. 122 — #SKC Switch Before/After heart & photo',
        page: 129,
        kind: 'meme',
        box: [355, 575, 480, 990]
      }
    },
    {
      title: 'Multi-Resistor RC Time Constant — τ = R_eq·C & Energy Density',
      trick: '“Battery ko plain wire se replace karo aur capacitor ke across R_eq nikaalo: τ = R_eq · C!”',
      mapping: 'Instant Thevenin resistance method to get exact RC time constant of any multi-loop resistive network containing one capacitor.',
      pageRef: 123,
      memeDiagram: {
        caption: 'Book p. 123 — #SKC Battery wire replace heart',
        page: 130,
        kind: 'meme',
        box: [275, 508, 395, 708]
      }
    },
    {
      title: 'Chapter 3 Prerequisite & Equivalent Capacitance Strategy (Book pp. 99, 102, 109–110)',
      trick: '“Is chapter ko padhne se pehle Electrostatics mein conductor plates aur Current Electricity revise karo! C_eq bilkul CE ke R_eq jaisa nikalta hai — bas series-parallel results ulte hain. Aur jahaan phanso wahaan x ko yaad karke uski darawani surat sudhar lo (naya clean diagram banao)!”',
      mapping: 'Redraw tangled capacitor networks around labelled nodal potentials x, y before applying series/parallel reduction.',
      pageRef: 110,
      memeDiagram: {
        caption: 'Book p. 110 — Nodal redraw meme ("Naya circuit diagram banao")',
        page: 117,
        kind: 'meme',
        box: [410, 565, 495, 955]
      }
    },
    {
      title: 'HCV Practice Cue & Final Set Alert (Book pp. 116, 119)',
      trick: '“Abe aur kitna sub-part loge, ab HCV ke question try kar sakte ho! Aur aakhiri ke saare attached RC aur dielectric questions bilkul end tak solve karke jaana!”',
      mapping: 'Once you master the 13 RC charging quantities (a)–(m) and dielectric slab mechanics, solve full mixed switch-and-dielectric problems.',
      pageRef: 119,
      memeDiagram: {
        caption: 'Book p. 119 — "Achhe se laga lena till the last" Saleem Sir box',
        page: 126,
        kind: 'meme',
        box: [55, 480, 175, 915]
      }
    }
  ],
  importantPoints: [
    {
      title: 'Kaam Ka Dabba — Complete Capacitor 5-Formula Pillar',
      category: 'Kaam Ka Dabba',
      detailHtml: `
        <p><em>Saleem Sir note: “Poora Capacitor in paanch formulas par tika hai — inhein achhe se yaad kar lo!”</em></p>
        <ol>
          <li>\\(V_{AB} = \\frac{q}{C} \\implies q = CV\\) (where \\(q\\) is inner facing plate charge)</li>
          <li>\\(U = \\frac{1}{2}\\frac{q^2}{C} = \\frac{1}{2}CV^2\\) (“Agar capacitor par charge \\(q\\) hai toh uske pet mein \\(\\frac{q^2}{2C}\\) energy hogi”)</li>
          <li>Work done by battery: \\(W = +Eq\\) if \\(+q\\) leaves positive terminal; \\(W = -Eq\\) if \\(+q\\) enters positive terminal</li>
          <li>Electric field between parallel plates: \\(E = \\frac{V}{d}\\)</li>
          <li>Parallel plate capacitance: \\(C = \\frac{A\\varepsilon_0}{d}\\)</li>
        </ol>
      `,
      diagram: {
        caption: 'Book p. 101 — #काम का डब्बा 5-Formula Pillar & photo',
        page: 108,
        kind: 'dabba',
        box: [70, 20, 498, 445]
      }
    },
    {
      title: 'RC Charging Complete Formula Box (Saleem Sir Insta Box)',
      category: 'Kaam Ka Dabba',
      detailHtml: `
        <ul>
          <li>\\(q = EC(1 - e^{-t/RC})\\) and \\(V_C = E(1 - e^{-t/RC})\\)</li>
          <li>\\(i = \\frac{dq}{dt} = \\frac{E}{R}e^{-t/RC}\\) and \\(V_R = Ee^{-t/RC}\\)</li>
          <li>\\(P_{\\text{loss in } R} = i^2 R = \\frac{E^2}{R}e^{-2t/RC}\\)</li>
          <li>Rate of energy stored in capacitor: \\(\\frac{dU}{dt} = \\frac{q}{C}i\\); Battery power: \\(P_{\\text{bat}} = Ei\\)</li>
        </ul>
      `,
      diagram: {
        caption: 'Book p. 115 — #काम का डब्बा RC Charging Formula Box',
        page: 122,
        kind: 'dabba',
        box: [450, 478, 760, 912]
      }
    },
    {
      title: 't = 0⁺ vs t = ∞ RC Circuit Behavior',
      category: 'Formula',
      detailHtml: `
        <ul>
          <li><strong>At \\(t = 0^+\\) (switch just closed, uncharged capacitor):</strong> Capacitor behaves like a <strong>closing wire</strong> (\\(\\Delta V_C = 0\\), maximum branch current).</li>
          <li><strong>At \\(t = \\infty\\) (steady state):</strong> Capacitor behaves like a <strong>broken/open wire</strong> (\\(i_C = 0\\), fully charged to branch potential difference).</li>
        </ul>
      `,
      diagram: {
        caption: 'Book p. 117 — Green t=0 / t=∞ rule box',
        page: 124,
        kind: 'dabba',
        box: [338, 32, 392, 460]
      }
    },
    {
      title: 'Trap: Unbalanced Wheatstone Bridge in Capacitors',
      category: 'Trap',
      detailHtml: `
        <p>When top arms are \\((1, 2)\\) and bottom arms are \\((2, 1)\\) (Book p. 121): <em>“Nalayako yeh balanced Wheatstone bridge nahi hai!”</em> Since \\(\\frac{1}{2} \\neq \\frac{2}{1}\\), you cannot drop the middle \\(3\\,\\text{F}\\) capacitor—solve using two nodal variables \\(x\\) and \\(y\\).</p>
      `,
      diagram: {
        caption: 'Book p. 121 — "Nalayako ye balanced wheatstone bridge nahi hai" meme',
        page: 128,
        kind: 'meme',
        box: [175, 748, 355, 925]
      }
    },
    {
      title: 'RC Exponential Graphs & Dielectric Pulling Force Comparison',
      category: 'Graph',
      detailHtml: `
        <p>Memorize both charging \\(q(t), i(t)\\) exponential curves and dielectric force laws: in an <strong>isolated capacitor (\\(Q\\) const.)</strong>, \\(F \\propto \\frac{1}{[L + (K-1)x]^2}\\); whereas at <strong>constant potential difference (\\(V\\) const.)</strong>, \\(F = \\frac{\\varepsilon_0 L(K-1)V^2}{2d}\\) is independent of \\(x\\).</p>
      `,
      diagram: {
        caption: 'Book p. 115 — RC Charging & Discharging graphs',
        page: 122,
        kind: 'graph',
        box: [765, 480, 912, 920]
      }
    }
  ]
};
