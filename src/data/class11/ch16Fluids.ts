import { Chapter } from '../../types/book';

export const ch16Fluids: Chapter = {
  id: 'ch16-fluids',
  number: 16,
  title: 'Fluid Mechanics and Dynamics',
  bookPageRange: 'pp. 397–430',
  pdfPageStart: 131,
  notes: [
    {
      heading: '1. Hydrostatic Pressure, Accelerated & Rotating Fluids, Pascal’s Law',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Pressure Variation with Depth:</strong> \\(P = P_0 + \\rho g h\\) (Gauge pressure \\(= \\rho g h\\)).</li>
          <li><strong>Horizontally Accelerated Beaker (\\(a\\)):</strong> Pressure increases opposite to acceleration (along pseudo force):
            $$P_1 - P_2 = \\rho a l, \\qquad \\tan\\theta = \\frac{a}{g}$$
          </li>
          <li><strong>Rotating Tube / Vessel (\\(\\omega\\)):</strong> Pressure increases radially outward:
            $$P_2 - P_1 = \\frac{1}{2}\\rho\\omega^2(r_2^2 - r_1^2), \\qquad h = \\frac{\\omega^2 r^2}{2g}$$
          </li>
          <li><strong>Force on Vertical Rectangular Wall:</strong> \\(F = P_{\\text{COM}}\\cdot A = \\left(P_0 + \\frac{\\rho g h}{2}\\right)bh\\).</li>
          <li><strong>Pascal’s Law (Hydraulic Lift):</strong> \\(\\dfrac{F_1}{a} = \\dfrac{F_2}{A}\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Dubki Method for Accelerated U-Tubes & Rotating Vessels (PDF p. 133, 135)',
          page: 133,
          box: [220, 505, 620, 985],
          kind: 'theory',
        },
        {
          caption: 'Hydrostatic Force Shortcut on Vertical Walls & Hemisphere (PDF p. 137)',
          page: 137,
          box: [220, 10, 985, 985],
          kind: 'theory',
        },
      ],
    },
    {
      heading: '2. Buoyancy, Archimedes’ Principle & Floating Oscillations',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Buoyant Force:</strong> \\(B = \\rho_L V_d g\\) (independent of \\(P_0\\) and depth for fully submerged incompressible body).</li>
          <li><strong>Floating Equilibrium:</strong> \\(mg = B \\implies \\rho_s V = \\rho_L V_d\\) (submerged fraction \\(V_d/V = \\rho_s/\\rho_L\\), independent of \\(g_{\\text{eff}}\\)!).</li>
          <li><strong>SHM of Floating Cylinder/Cube:</strong> Vertical oscillation time period:
            $$T = 2\\pi\\sqrt{\\frac{L\\rho_s}{g\\rho_L}}$$
          </li>
          <li><strong>Melting Ice / Dropped Coin Level Rules:</strong>
            <ul>
              <li>Floating ice melts in water \\(\\implies h\\) stays <strong>same</strong>.</li>
              <li>Floating object sinks (e.g., stone/coin dropped from boat) \\(\\implies h\\) <strong>decreases</strong>.</li>
              <li>Floating object stays floating (e.g., plastic ball) \\(\\implies h\\) stays <strong>same</strong>.</li>
            </ul>
          </li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Buoyancy, Floating Cylinder SHM & Ice Melting Cases (PDF p. 142–144)',
          page: 142,
          box: [160, 10, 960, 985],
          kind: 'theory',
        },
      ],
    },
    {
      heading: '3. Fluid Dynamics: Continuity, Bernoulli, Efflux & Viscosity',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Equation of Continuity:</strong> \\(\\dfrac{dm}{dt} = \\rho A v = \\text{const.} \\implies A_1 v_1 = A_2 v_2\\) (incompressible).</li>
          <li><strong>Bernoulli’s Theorem:</strong> \\(P + \\rho g h + \\frac{1}{2}\\rho v^2 = \\text{constant}\\).</li>
          <li><strong>Velocity of Efflux (Torricelli’s Theorem):</strong> Hole at depth \\(h\\) in tank of height \\(H\\) (\\(A_{\\text{hole}} \\ll A_{\\text{base}}\\)):
            $$v = \\sqrt{2gh}, \\qquad \\text{Range } R = 2\\sqrt{h(H-h)}, \\qquad R_{\\max} = H\\text{ at }h = \\frac{H}{2}$$
            Thrust force on tank: \\(F_{\\text{thrust}} = \\rho A_{\\text{hole}}(2gh)\\).</li>
          <li><strong>Venturimeter:</strong> \\(v_2 = \\sqrt{\\dfrac{2g\\Delta h}{1 - (A_2/A_1)^2}}\\).</li>
          <li><strong>Viscosity &amp; Stokes’ Law:</strong> \\(F_v = \\eta A\\dfrac{dv}{dx}\\); Sphere drag \\(F_v = 6\\pi\\eta r v\\); Terminal velocity:
            $$v_T = \\frac{2r^2 g}{9\\eta}(\\rho_s - \\rho_l), \\qquad n\\text{ drops combine} \\implies v_f = n^{2/3}v_0$$
          </li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Bernoulli Theorem, Efflux & Venturimeter (PDF p. 146, 148, 150)',
          page: 149,
          box: [420, 10, 940, 495],
          kind: 'dabba',
        },
        {
          caption: 'Stokes Law & Terminal Velocity Graph (PDF p. 151)',
          page: 151,
          box: [10, 10, 740, 985],
          kind: 'graph',
        },
      ],
    },
    {
      heading: '4. Surface Tension, Excess Pressure & Capillarity',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Surface Tension &amp; Surface Energy:</strong> \\(S = \\dfrac{F}{l}\\), \\(\\text{S.E.} = S\\cdot A\\), \\(W_{\\text{ext}} = S\\Delta A\\) (remember \\(2\\) free surfaces for a soap film/bubble!).</li>
          <li><strong>Splitting a Drop (\\(R \\to n\\) drops of radius \\(r\\)):</strong> \\(r = R n^{-1/3}\\), \\(\\Delta(\\text{S.E.}) = 4\\pi R^2 S(n^{1/3} - 1)\\).</li>
          <li><strong>Excess Pressure:</strong> Liquid drop: \\(\\Delta P = \\dfrac{2S}{R}\\); Soap bubble: \\(\\Delta P = \\dfrac{4S}{R}\\); General curved surface: \\(\\Delta P = S\\left(\\dfrac{1}{R_1} + \\dfrac{1}{R_2}\\right)\\).</li>
          <li><strong>Two Soap Bubbles Coalescing (Common Film Radius):</strong> \\(r = \\dfrac{R_1 R_2}{|R_1 - R_2|}\\).</li>
          <li><strong>Capillary Rise (Jurin’s Law):</strong>
            $$h = \\frac{2S\\cos\\theta}{r\\rho g} = \\frac{2S}{R\\rho g}$$
            (If tube length is insufficient, liquid rises to the top and adjusts meniscus radius without overflowing; in free fall \\(g_{\\text{eff}} = 0\\), liquid fills entire tube).
          </li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Surface Energy, Excess Pressure & Capillary Rise Master Summary (PDF p. 159–160)',
          page: 160,
          box: [10, 10, 960, 985],
          kind: 'dabba',
        },
      ],
    },
  ],
  questions: [
    {
      qNo: 1,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'An open rectangular tank \\(5\\text{ m} \\times 4\\text{ m} \\times 3\\text{ m}\\) contains water up to height \\(2\\text{ m}\\) and is accelerated horizontally along the \\(5\\text{ m}\\) side. Find (a) max acceleration without spilling water, and (b) % of water spilled if acceleration increases by \\(20\\%\\).',
      diagram: {
        caption: 'Open rectangular tank horizontal acceleration & spill (PDF p. 134)',
        page: 134,
        box: [560, 10, 985, 985],
        kind: 'question',
      },
      answer: '(a) \\(a_0 = 0.4g = 4\\text{ m/s}^2\\); (b) \\(10\\%\\) water spills',
      solutionHtml: `
        <p>(a) Conserving volume: \\(\\frac{3 + y_0}{2}\\times 5 = 5\\times 2 \\implies y_0 = 1\\text{ m}\\). Thus \\(\\tan\\theta_0 = \\frac{3 - 1}{5} = 0.4 \\implies a_0 = 0.4g = 4\\text{ m/s}^2\\). (b) At \\(a = 0.48g\\), \\(y = 3 - 5(0.48) = 0.6\\text{ m}\\), remaining cross-section \\(\\frac{3+0.6}{2}\\times 5 = 9\\text{ m}^2\\) vs initial \\(10\\text{ m}^2 \\implies 10\\%\\) spilled.</p>
      `,
    },
    {
      qNo: 2,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'An ice cube of side \\(1\\text{ cm}\\) floats at the interface of kerosene (\\(s = 0.8\\)) and water (\\(s = 1.0\\)) in a beaker of base area \\(10\\text{ cm}^2\\). Kerosene just covers the top of the ice. Find (a) submerged depths in kerosene & water, and (b) net change in total liquid level when ice melts.',
      diagram: {
        caption: 'Ice cube floating at kerosene-water interface (PDF p. 144)',
        page: 144,
        box: [10, 505, 620, 985],
        kind: 'question',
      },
      answer: '(a) \\(h_k = 0.5\\text{ cm},\\; h_w = 0.5\\text{ cm}\\); (b) Net fall \\(= 0.01\\text{ cm} = 0.1\\text{ mm}\\)',
      solutionHtml: `
        <p>\\(0.8h_k + 1.0h_w = 0.9(1)\\) and \\(h_k + h_w = 1 \\implies h_k = h_w = 0.5\\text{ cm}\\). When \\(1\\text{ cm}^3\\) ice melts, it forms \\(0.9\\text{ cm}^3\\) water while freeing \\(0.5\\text{ cm}^3\\) in kerosene and \\(0.5\\text{ cm}^3\\) in water. Net volume decrease \\(= 1 - 0.9 = 0.1\\text{ cm}^3 \\implies \\Delta h = \\frac{0.1}{10} = 0.01\\text{ cm}\\).</p>
      `,
    },
    {
      qNo: 3,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Two immiscible liquids of densities \\(\\rho\\) (height \\(h\\)) and \\(2\\rho\\) (height \\(h\\)) are kept in a tank. Find the velocity of efflux from a small hole near the bottom (at total depth \\(2h\\)).',
      diagram: {
        caption: 'Two immiscible liquids efflux speed (PDF p. 150)',
        page: 150,
        box: [560, 10, 960, 495],
        kind: 'question',
      },
      answer: '\\(v_2 = \\sqrt{3gh}\\)',
      solutionHtml: `
        <p>Applying Bernoulli between free surface and hole (in bottom liquid \\(2\\rho\\)): \\(P_0 + \\rho gh + 2\\rho gh = P_0 + \\frac{1}{2}(2\\rho)v_2^2 \\implies 3\\rho gh = \\rho v_2^2 \\implies v_2 = \\sqrt{3gh}\\).</p>
      `,
    },
    {
      qNo: 4,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Two soap bubbles of radii \\(R_A < R_B\\) are connected by a tube with a valve. When the valve is opened, which way does air flow? Also find the radius of curvature of the common film if two bubbles of radii \\(R_1\\) and \\(R_2\\) touch.',
      diagram: {
        caption: 'Connected soap bubbles air flow & common interface (PDF p. 156–157)',
        page: 156,
        box: [580, 505, 920, 985],
        kind: 'question',
      },
      answer: 'Air flows from smaller bubble A to bigger bubble B; common radius \\(r = \\dfrac{R_1 R_2}{R_1 - R_2}\\)',
      solutionHtml: `
        <p>Since \\(P_{\\text{excess}} = \\frac{4S}{R}\\), smaller bubble has higher internal pressure, so air flows from smaller to bigger (A → B) until the smaller bubble shrinks away!</p>
      `,
    },
  ],
  mnemonics: [
    {
      title: '#SKC: Dubki Method for Accelerated & Rotating U-Tubes',
      trick: 'Ek side se dubki maaro aur swim karte hue doosri side nikal jao! Neeche jaane pe +ρgh, pseudo force ki taraf jaane pe +ρal, axis se door jaane pe +½ρω²r² add karte jao.',
      mapping: 'Works for any U-tube shape with multiple immiscible liquids under linear acceleration or rotation.',
      pageRef: 133,
      memeDiagram: {
        caption: '#SKC Dubki method diagram (PDF p. 133)',
        page: 133,
        box: [220, 505, 620, 985],
        kind: 'meme',
      },
    },
    {
      title: '#SKC: Kauwa Story vs Boat Stone Drop',
      trick: 'Kauwa bahar se patthar laake paani me daal raha tha toh level badha; par boat ke andar rakha patthar paani me fekne par level GHATTA hai (Sink → h decrease, Float → h same)!',
      mapping: 'When floating, displaced volume supports mass (m/ρ_L); when sunk, it only displaces its own smaller volume (m/ρ_stone).',
      pageRef: 144,
      memeDiagram: {
        caption: '#SKC Crow vs Boat stone drop rule (PDF p. 144)',
        page: 144,
        box: [10, 10, 480, 495],
        kind: 'meme',
      },
    },
    {
      title: '#SKC: Tap Water Stream Thinning (Paani Ki Dhaar)',
      trick: 'Neeche jaane par velocity badhti hai (v₂² = v₁² + 2gh), isliye continuity equation A·v = const ke hisab se area aur radius GHATTE hain (stream patli hoti jaati hai)!',
      mapping: 'Remember Bernoulli applies in free fall with P_A = P_B = P_atm everywhere along the open jet.',
      pageRef: 147,
      memeDiagram: {
        caption: '#SKC Tap water thinning explanation (PDF p. 147)',
        page: 147,
        box: [160, 505, 680, 985],
        kind: 'meme',
      },
    },
  ],
  importantPoints: [
    {
      title: '#काम का डब्बा: Fluid Statics & Dynamics Master Formula Sheet',
      category: 'Kaam Ka Dabba',
      syllabusTag: 'JEE Main & Adv',
      detailHtml: `
        <p>All high-frequency formulas on one page: accelerated/rotating pressure, buoyancy, continuity, Bernoulli, Torricelli efflux, Venturimeter, Stokes’ terminal velocity, excess pressure, and capillary rise.</p>
      `,
      diagram: {
        caption: '#काम का डब्बा — Complete Fluids Formula Sheet (PDF p. 159)',
        page: 159,
        box: [10, 505, 985, 985],
        kind: 'dabba',
      },
    },
  ],
};
