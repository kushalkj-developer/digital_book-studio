import { Chapter } from '../types/book';

export const ch7EMWaves: Chapter = {
  id: 'ch-7',
  number: 7,
  title: 'Electromagnetic Waves',
  bookPageRange: 'pp. 218–224',
  pdfPageStart: 223,
  notes: [
    {
      heading: '1. Maxwell’s Four Equations & Displacement Current',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><em>"Dekho bhaiya, seriously bol raha hoon — yahin se ek sawaal pakka aana hai! Hume chahiye formulas ko yaad rakhna aur achhi calculation."</em></p>
        <ul>
          <li><strong>Electromagnetic Waves (EMW):</strong> Produced by <strong>accelerated / oscillating charged particles</strong>. They are non-mechanical transverse waves requiring no medium (\\(c = 3\\times 10^8\\,\\text{m/s}\\) in vacuum, \\(v = c/\\mu\\) in medium).</li>
          <li><strong>Maxwell’s Four Equations:</strong>
            <ol>
              <li>Gauss’s Law of Electricity: \\(\\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{in}}}{\\varepsilon_0}\\)</li>
              <li>Gauss’s Law of Magnetism: \\(\\oint \\vec{B}\\cdot d\\vec{A} = 0\\) (no magnetic monopoles)</li>
              <li>Faraday’s Law: \\(\\oint \\vec{E}\\cdot d\\vec{l} = -\\frac{d\\phi_B}{dt}\\)</li>
              <li>Ampere–Maxwell Law: \\(\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0(i_c + i_d)\\)</li>
            </ol>
          </li>
          <li><strong>Displacement Current (\\(i_d\\)):</strong> Effective current associated with a time-varying electric flux that produces the same magnetic field as conduction current:
            <div class="formula-callout">$$i_d = \\varepsilon_0 \\frac{d\\phi_E}{dt}$$</div>
          </li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Maxwell equations & Displacement current diagram (Book pp. 218–219)',
          page: 223,
          kind: 'theory',
          box: [140, 15, 900, 495]
        }
      ]
    },
    {
      heading: '2. Transverse EM Wave Equations, Speed & Vector Directions (EBC Rule)',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>For a plane EM wave propagating along \\(+x\\):</p>
        <div class="formula-callout">$$\\vec{E} = E_0\\sin(\\omega t - kx + \\phi), \\qquad \\vec{B} = B_0\\sin(\\omega t - kx + \\phi), \\qquad v_{\\text{wave}} = \\frac{\\omega}{k}$$</div>
        <ul>
          <li><strong>Same Phase:</strong> \\(\\vec{E}\\) and \\(\\vec{B}\\) reach zero and maxima simultaneously!</li>
          <li><strong>Mutual Orthogonality:</strong> \\(\\vec{E} \\perp \\vec{B} \\perp \\vec{v}\\); direction of propagation is along \\(\\hat{E} \\times \\hat{B} = \\hat{C}\\).</li>
          <li><strong>Cyclic Unit Vector Rules:</strong> \\(\\hat{E} = \\hat{B} \\times \\hat{C}\\), \\(\\hat{B} = \\hat{C} \\times \\hat{E}\\), \\(\\hat{C} = \\hat{E} \\times \\hat{B}\\), and magnitude ratio \\(E_0 = B_0 c\\), \\(E = Bc\\).</li>
          <li><strong>Speed in Vacuum & Medium:</strong>
            $$c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = 3\\times 10^8\\,\\text{m/s}, \\qquad v = \\frac{1}{\\sqrt{\\mu_0\\mu_r\\varepsilon_0\\varepsilon_r}} = \\frac{c}{\\sqrt{\\mu_r\\varepsilon_r}} = \\frac{c}{\\mu}, \\qquad \\mu = \\sqrt{\\mu_r\\varepsilon_r}$$
          </li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Capacitor circular displacement current loop & EBC box (Book p. 219)',
          page: 224,
          kind: 'theory',
          box: [195, 50, 405, 420]
        }
      ]
    },
    {
      heading: '3. Energy Density, Intensity & Poynting Vector',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>Total energy of an EM wave is <strong>equally divided</strong> between electric and magnetic fields:</p>
        <div class="formula-callout">$$u_E = \\frac{1}{2}\\varepsilon_0 E^2, \\quad u_B = \\frac{B^2}{2\\mu_0}, \\qquad \\langle u_E \\rangle = \\frac{1}{4}\\varepsilon_0 E_0^2 = \\langle u_B \\rangle = \\frac{B_0^2}{4\\mu_0}$$</div>
        <div class="formula-callout">$$u_{\\text{net}} = \\langle u_E \\rangle + \\langle u_B \\rangle = \\frac{1}{2}\\varepsilon_0 E_0^2 = \\frac{B_0^2}{2\\mu_0} = \\varepsilon_0 E_{\\text{rms}}^2$$</div>
        <ul>
          <li><strong>Intensity (\\(I = u_{\\text{net}} c\\)):</strong> Energy crossing per unit area per unit time perpendicular to propagation:
            $$I = \\frac{1}{2}\\varepsilon_0 E_0^2 c = \\frac{B_0^2 c}{2\\mu_0} = \\varepsilon_0 E_{\\text{rms}}^2 c, \\qquad P = IA = \\frac{1}{2}\\varepsilon_0 E_0^2 c A$$
          </li>
          <li><strong>Point Source of Power \\(P\\) at Distance \\(r\\):</strong> \\(I = \\frac{P}{4\\pi r^2} = \\frac{1}{2}\\varepsilon_0 E_0^2 c\\).</li>
          <li><strong>Poynting Vector (\\(\\vec{S}\\)):</strong> Rate of energy flow per unit area along propagation direction:
            $$\\vec{S} = \\frac{\\vec{E} \\times \\vec{B}}{\\mu_0}, \\qquad S = \\frac{EB}{\\mu_0} = \\frac{E^2}{\\mu_0 c} = \\frac{B^2 c}{\\mu_0}$$
          </li>
          <li><strong>Radiation Force / Momentum:</strong> Perfectly absorbing surface receives force \\(F = \\Delta p/\\Delta t = P_{\\text{incident}}/c = IA/c\\) (twice for perfectly reflecting).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Energy density & Intensity cylinder derivation (Book pp. 220–221)',
          page: 225,
          kind: 'theory',
          box: [650, 545, 900, 965]
        }
      ]
    },
    {
      heading: '4. Electromagnetic Spectrum (Wavelengths, Production & Detection)',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Decreasing Wavelength Order (6 questions asked in last 4 years!):</strong> Radio waves \\(>\\) Microwaves \\(>\\) Infrared \\(>\\) Visible (\\(700\\,\\text{nm}\\) Red to \\(400\\,\\text{nm}\\) Violet) \\(>\\) Ultraviolet \\(>\\) X-rays \\(>\\) Gamma rays.</p>
      `,
      tables: [
        {
          headers: ['Wave Type', 'Wavelength Range', 'Production', 'Detection'],
          rows: [
            ['Radio', '\\(> 0.1\\,\\text{m}\\)', 'Rapid acceleration/deceleration of electrons in aerials', 'Receiver’s aerials'],
            ['Microwave', '\\(0.1\\,\\text{m}\\) to \\(1\\,\\text{mm}\\)', 'Klystron valve or Magnetron valve', 'Point contact diodes'],
            ['Infrared', '\\(1\\,\\text{mm}\\) to \\(700\\,\\text{nm}\\)', 'Vibration of atoms and molecules', 'Thermopiles, Bolometer, IR photographic film'],
            ['Visible Light', '\\(700\\,\\text{nm}\\) to \\(400\\,\\text{nm}\\)', 'Valence electrons transitioning to lower energy levels', 'Human eye, Photocells, Photographic film'],
            ['Ultraviolet', '\\(400\\,\\text{nm}\\) to \\(1\\,\\text{nm}\\)', 'Inner-shell electron transitions', 'Photocells, Photographic film'],
            ['X-rays', '\\(1\\,\\text{nm}\\) to \\(10^{-3}\\,\\text{nm}\\)', 'X-ray tubes (bombarding metal target) or inner-shell electrons', 'Photographic film, Geiger tubes, Ionisation chamber'],
            ['Gamma rays', '\\(< 10^{-3}\\,\\text{nm}\\)', 'Radioactive decay of nucleus', 'Photographic film, Geiger tubes, Ionisation chamber']
          ]
        }
      ],
      diagrams: [
        {
          caption: 'EM spectrum full table — 5 JEE Main Qs asked directly (Book p. 222)',
          page: 227,
          kind: 'theory',
          box: [435, 130, 865, 985]
        },
        {
          caption: 'Full EM & Visible spectrum wavelength chart (Book p. 223)',
          page: 228,
          kind: 'graph',
          box: [45, 15, 650, 910]
        }
      ]
    }
  ],
  questions: [
    {
      qNo: 1,
      tag: 'Q.',
      questionHtml: `<p>1. Find electric flux \\(\\phi_E\\) and displacement current \\(i_d\\) through circular area \\(A = 3\\,\\text{m}^2\\) placed perpendicular to \\(E = 10t^2\\).<br>2. A parallel-plate circular capacitor (plate radius \\(R = 1\\,\\text{m}, C = 10^{-9}\\,\\text{F}\\)) is connected across \\(2\\,\\text{V}\\) and \\(1\\,\\text{m}\\Omega\\) resistor (switch closed at \\(t=0\\)). Find (1) \\(q(t)\\), (2) conduction current \\(i_c\\), (3) \\(E\\) between plates, (4) \\(\\phi_E\\) through a concentric circular area of radius \\(R/2 = 0.5\\,\\text{m}\\) at \\(P\\), (5) \\(i_d\\) through that circle, (6) magnetic field \\(B\\) at \\(P\\) (\\(r = 0.5\\,\\text{m}\\)).</p>`,
      diagram: {
        caption: 'Electric flux & charging circular capacitor displacement current (Book pp. 218–219)',
        page: 223,
        kind: 'question',
        box: [365, 515, 920, 975]
      },
      answer: `1. ϕ_E = 30t², i_d = 60ε₀t; 2. ϕ_E = q/(4ε₀), i_d = i/4, B = μ₀i/(4πR)`,
      solutionHtml: `<p>1. \\(\\phi_E = EA = 30t^2 \\implies i_d = \\varepsilon_0 \\frac{d\\phi_E}{dt} = 60\\varepsilon_0 t\\).<br>2. (1) \\(q(t) = EC(1-e^{-t/\\tau})\\); (2) \\(i_c = i_0 e^{-t/\\tau}\\); (3) \\(E = \\frac{q}{\\pi R^2\\varepsilon_0}\\); (4) \\(\\phi_E = E\\cdot\\pi(R/2)^2 = \\frac{q}{4\\varepsilon_0}\\); (5) \\(i_d = \\varepsilon_0 \\frac{d}{dt}\\left(\\frac{q}{4\\varepsilon_0}\\right) = \\frac{i_c}{4}\\); (6) By Ampere-Maxwell: \\(B(2\\pi(R/2)) = \\mu_0(0 + i_d) \\implies B = \\frac{\\mu_0 i_c}{4\\pi R}\\).</p>`
    },
    {
      qNo: 2,
      tag: 'Q.',
      questionHtml: `<p>1. An EM wave propagates along \\(+x\\); at a point \\(\\vec{E} = 6.3\\hat{j}\\,\\text{V/m}\\). Find \\(\\vec{B}\\).<br>2. In an EM wave, \\(\\vec{B} = 2\\times 10^{-7}\\sin(1.5\\times 10^{11}t + 0.5\\times 10^3 x)\\hat{j}\\). Find wave speed, propagation direction, \\(E_0\\), and full equation of \\(\\vec{E}\\).<br>3. Given \\(E = 50\\sin(\\omega t - kx)\\), find (1) \\(E_0\\), (2) \\(B_0\\), (3) wave speed, (4) energy density, (5) intensity, (6) energy contained in a cylinder of cross-section \\(10\\,\\text{cm}^2\\) and length \\(50\\,\\text{cm}\\) along \\(x\\)-axis.<br>4. Find \\(E_0\\) and \\(B_0\\) for a beam of intensity \\(2\\,\\text{W/m}^2\\), and also for a point source of power \\(100\\,\\text{W}\\) at distance \\(10\\,\\text{m}\\).</p>`,
      diagram: {
        caption: 'EM wave E↔B vectors, energy density & point source intensity (Book pp. 220–221)',
        page: 225,
        kind: 'question',
        box: [230, 50, 745, 495]
      },
      answer: `1. B = 2.1×10⁻⁸ k̂ T; 2. v = 3×10⁸(-î), E = 60 sin(...)(+k̂); 3. E₀=50, B₀=50/3×10⁻⁸`,
      solutionHtml: `<p>1. \\(B = E/c = 6.3/(3\\times 10^8) = 2.1\\times 10^{-8}\\,\\text{T}\\). Since \\(\\hat{C} = \\hat{E}\\times\\hat{B} = \\hat{i}\\), \\(\\hat{B} = \\hat{C}\\times\\hat{E} = \\hat{i}\\times\\hat{j} = +\\hat{k}\\).<br>2. \\(v = \\omega/k = 3\\times 10^8\\,\\text{m/s}\\) along \\(-\\hat{i}\\) (same signs for \\(t, x\\)); \\(E_0 = B_0 c = 60\\,\\text{V/m}\\); \\(\\hat{E} = \\hat{B}\\times\\hat{C} = \\hat{j}\\times(-\\hat{i}) = +\\hat{k}\\).<br>3. \\(u = \\frac{1}{2}\\varepsilon_0(50)^2\\), \\(I = uc\\), \\(U = u(10\\times 10^{-4}\\times 0.5)\\).<br>4. Parallel beam: \\(E_0 = \\sqrt{2I/(\\varepsilon_0 c)}\\). Point source: \\(I = \\frac{100}{4\\pi(10)^2} = \\frac{1}{2}\\varepsilon_0 E_0^2 c\\).</p>`
    },
    {
      qNo: 3,
      tag: 'Q.',
      questionHtml: `<p>1. If \\(\\vec{B} = 3\\times 10^{-8}\\sin(1.6\\times 10^3 x + 48\\times 10^{10}t)\\hat{j}\\,\\text{T}\\), write \\(\\vec{E}\\), energy density, and intensity.<br>2. If \\(\\vec{E} = 6\\sin(1.6\\times 10^3 x + 48\\times 10^{10}t)\\hat{j}\\,\\text{V/m}\\), find \\(\\vec{B}\\).<br>3. If \\(\\vec{E} = E_0(\\hat{x} + \\hat{y})\\sin(kz - \\omega t)\\), find \\(\\vec{B}\\).<br>4. Find total energy stored in a \\(120\\,\\text{cm}\\) length of a \\(6\\,\\text{mW}\\) laser beam.<br>5. Find amplitude \\(E_0\\) in a parallel beam of intensity \\(10\\,\\text{W/m}^2\\).</p>`,
      diagram: {
        caption: 'EM wave E↔B problems & laser energy in 120 cm (Book pp. 223–224)',
        page: 228,
        kind: 'question',
        box: [655, 15, 920, 965]
      },
      answer: `1. E = 9 sin(...) k̂; 2. B = 2×10⁻⁸ sin(...) (−k̂); 3. B = (E₀/c)(−x̂+ŷ)sin(kz−ωt); 4. 24 pJ; 5. 86.8 N/C`,
      solutionHtml: `<p>1. Propagation is along \\(-\\hat{i}\\); \\(E_0 = 9\\,\\text{V/m}\\), \\(\\hat{E} = \\hat{j}\\times(-\\hat{i}) = +\\hat{k}\\).<br>2. \\(B_0 = 6/c = 2\\times 10^{-8}\\,\\text{T}\\), \\(\\hat{B} = (-\\hat{i})\\times\\hat{j} = -\\hat{k}\\).<br>3. \\(\\hat{C} = \\hat{z}\\), so \\(\\hat{B} = \\hat{z}\\times(\\hat{x}+\\hat{y}) = \\hat{y}-\\hat{x}\\), giving \\(\\vec{B} = \\frac{E_0}{c}(-\\hat{x}+\\hat{y})\\sin(kz-\\omega t)\\).<br>4. Transit time \\(t = 1.2 / (3\\times 10^8) = 4\\times 10^{-9}\\,\\text{s} \\implies U = P t = (6\\times 10^{-3})(4\\times 10^{-9}) = 24\\times 10^{-12}\\,\\text{J}\\).<br>5. \\(E_0 = \\sqrt{\\frac{2(10)}{8.85\\times 10^{-12}\\times 3\\times 10^8}} = 86.8\\,\\text{N/C}\\).</p>`
    },
    {
      qNo: 4,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: `<p><strong>Only for Advance (Book p. 224):</strong> A point source at the centre of a spherical surface radiates \\(25\\,\\text{W}\\) power onto a sphere of radius \\(10\\,\\text{m}\\). Calculate: intensity \\(I\\), \\(E_{\\text{rms}}, B_{\\text{rms}}, E_0, B_0\\), total force acting on the spherical absorbing surface, and energy density \\(u\\) at the sphere surface.</p>`,
      diagram: {
        caption: 'Point source spherical shell radiation pressure & field amplitudes (Book p. 224)',
        page: 229,
        kind: 'question',
        box: [365, 515, 920, 980]
      },
      answer: `I = 0.02 W/m², E₀ = 3.86 V/m, B₀ = 1.29×10⁻⁸ T, F = 8.33×10⁻⁸ N, u = 6.67×10⁻¹¹ J/m³`,
      solutionHtml: `<p>Surface area \\(A = 4\\pi(10)^2 = 1256\\,\\text{m}^2 \\implies I = 25/1256 = 0.02\\,\\text{W/m}^2\\).<br>\\(E_{\\text{rms}} = \\sqrt{I/(\\varepsilon_0 c)} = 2.74\\,\\text{V/m} \\implies E_0 = 3.86\\,\\text{V/m}\\); \\(B_{\\text{rms}} = 9.13\\times 10^{-9}\\,\\text{T} \\implies B_0 = 1.29\\times 10^{-8}\\,\\text{T}\\).<br>Total force on spherical surface (per second energy incident \\(= 25\\,\\text{J}\\)): \\(F = \\Delta p/1\\,\\text{s} = \\Delta U/c = 25/(3\\times 10^8) = 8.33\\times 10^{-8}\\,\\text{N}\\).<br>Energy density \\(u = I/c = 0.02/(3\\times 10^8) = 6.67\\times 10^{-11}\\,\\text{J/m}^3\\).</p>`
    }
  ],
  mnemonics: [
    {
      title: '#SKC — Displacement Current Triggers When ϕ_E Changes',
      trick: 'ϕ_E is the electric flux — agar ye waqt ke hisaab se badlega toh Displacement Current i_d = ε₀ dϕ_E/dt aayega!',
      mapping: 'Non-zero \\(i_d\\) appears whenever \\(E\\) or \\(\\phi_E\\) varies with time (e.g., charging capacitor gap).',
      pageRef: 223,
      memeDiagram: {
        caption: '#SKC Displacement current orange heart + Saleem Sir (Book p. 218)',
        page: 223,
        kind: 'meme',
        box: [110, 595, 295, 955]
      }
    },
    {
      title: '#SKC — EBC Cyclic Rule (Direction Sequence Trick)',
      trick: 'Bhai isse gaali mat samajhna, lekin yaad rakhne ka badhiya tareeka hai: EBC EBC EBC! Always cycle E → B → C (Ê = B̂ × Ĉ, B̂ = Ĉ × Ê, Ĉ = Ê × B̂) and E₀ = B₀C!',
      mapping: 'Never get vector cross-product signs wrong when finding \\(\\vec{E}, \\vec{B}\\), or propagation direction \\(\\hat{C}\\).',
      pageRef: 224,
      memeDiagram: {
        caption: 'EBC EBC mnemonic heart box + Saleem Sir meme (Book p. 219)',
        page: 224,
        kind: 'meme',
        box: [615, 515, 900, 920]
      }
    },
    {
      title: '#SKC — 3-Step EM Wave Exam Solver',
      trick: 'Agar E ya B given ho toh 3 steps mein sawaal khatam: (1) E₀ = B₀C, (2) Phase bilkul same rakho, (3) EBC se direction nikaalo! Ye 3 step exam mein pakka aate hain.',
      mapping: 'Foolproof 3-step template for every JEE Main wave-equation MCQ.',
      pageRef: 225,
      memeDiagram: {
        caption: 'Very Very Important 3-step EMW solver box (Book p. 220)',
        page: 225,
        kind: 'meme',
        box: [65, 130, 225, 535]
      }
    }
  ],
  importantPoints: [
    {
      title: 'Exam Se Pehle Zaroor Padh Ke Jaana — EMW Formula Sheet',
      category: 'Kaam Ka Dabba',
      detailHtml: `<p>All essential EM wave relations in one glance: \\(i_d = \\varepsilon_0 d\\phi_E/dt\\), \\(\\langle u_E \\rangle = \\langle u_B \\rangle = \\frac{1}{4}\\varepsilon_0 E_0^2\\), \\(u_{\\text{net}} = \\frac{1}{2}\\varepsilon_0 E_0^2\\), \\(I = \\frac{1}{2}\\varepsilon_0 E_0^2 c = \\frac{P}{4\\pi r^2}\\), and \\(P_{\\text{wave}} = IA\\).</p>`,
      diagram: {
        caption: 'EMW Exam Master Formula Sheet box (Book p. 224)',
        page: 229,
        kind: 'dabba',
        box: [95, 35, 445, 470]
      }
    },
    {
      title: 'Energy Density → Intensity ("Bas c Multiply")',
      category: 'Formula',
      detailHtml: `<p>Since \\(u_E = \\frac{1}{4}\\varepsilon_0 E_0^2\\) and \\(u_B = \\frac{1}{4\\mu_0}B_0^2\\) are equal, total average energy density is \\(u_{\\text{net}} = \\frac{1}{2}\\varepsilon_0 E_0^2\\). Just multiply by speed \\(c\\) to get Intensity \\(I = u_{\\text{net}} c\\)!</p>`,
      diagram: {
        caption: 'Imp Results "Bas c multiply = Intensity" (Book p. 221)',
        page: 226,
        kind: 'dabba',
        box: [75, 15, 295, 415]
      }
    },
    {
      title: 'EM Spectrum Wavelength Chart — "Ek Crore Baar Poochha Gaya Hai"',
      category: 'Graph',
      detailHtml: `<p>Memorize both visible colors (Red \\(700\\,\\text{nm}\\) down to Violet \\(400\\,\\text{nm}\\)) and the 7 EM bands with their wavelength orders, production mechanisms, and detectors — directly tested repeatedly in JEE Main.</p>`,
      diagram: {
        caption: 'EM spectrum & visible spectrum diagram (Book p. 223)',
        page: 228,
        kind: 'graph',
        box: [310, 15, 650, 910]
      }
    }
  ]
};
