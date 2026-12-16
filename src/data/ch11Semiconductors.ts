import { Chapter } from '../types/book';

export const ch11Semiconductors: Chapter = {
  id: 'ch-11',
  number: 11,
  title: 'Semiconductor Electronics & Logic Gates',
  bookPageRange: 'pp. 323–341',
  pdfPageStart: 328,
  notes: [
    {
      heading: '1. Digital Electronics, Boolean Algebra & Logic Gates',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>Logic levels: \\(0 \\to\\) OFF / False / Low (\\(0\\,\\text{V}\\)); \\(1 \\to\\) ON / True / High (\\(+5\\,\\text{V}\\)).</p>
        <ul>
          <li><strong>Key Boolean Laws & Identities:</strong>
            <ul>
              <li>\\(A + 0 = A, \\; A + 1 = 1, \\; A\\cdot 0 = 0, \\; A\\cdot 1 = A, \\; A+A=A, \\; A\\cdot A = A, \\; \\overline{\\overline{A}} = A\\)</li>
              <li>Complement laws: \\(A + \\bar{A} = 1, \\quad A\\cdot \\bar{A} = 0\\)</li>
              <li>Absorption & Simplification: \\(A + A\\cdot B = A, \\quad A\\cdot(A+B) = A, \\quad \\bar{A}\\cdot(A+B) = \\bar{A}B, \\quad (A+B)(A+C) = A + BC\\)</li>
              <li><strong>De Morgan’s Theorems:</strong> <span class="font-semibold">\\(\\overline{A+B} = \\bar{A}\\cdot\\bar{B}\\)</span> and <span class="font-semibold">\\(\\overline{A\\cdot B} = \\bar{A} + \\bar{B}\\)</span></li>
            </ul>
          </li>
          <li><strong>7 Standard Logic Gates:</strong>
            <ul>
              <li><strong>OR:</strong> \\(Y = A + B\\) (0 only when all inputs 0)</li>
              <li><strong>AND:</strong> \\(Y = A \\cdot B\\) (1 only when all inputs 1)</li>
              <li><strong>NOT (Inverter):</strong> \\(Y = \\bar{A}\\)</li>
              <li><strong>NOR & NAND (Universal Gates):</strong> \\(Y_{\\text{NOR}} = \\overline{A+B}\\), \\(Y_{\\text{NAND}} = \\overline{A\\cdot B}\\) (any Boolean function can be built purely from NAND or purely from NOR)</li>
              <li><strong>XOR:</strong> \\(Y = A\\oplus B = \\bar{A}B + A\\bar{B}\\) (output 1 when inputs differ)</li>
              <li><strong>XNOR:</strong> \\(Y = \\overline{A\\oplus B} = AB + \\bar{A}\\bar{B}\\) (output 1 when inputs match)</li>
            </ul>
          </li>
        </ul>
      `,
      tables: [
        {
          headers: ['Gate', 'Boolean Expression', '0,0', '0,1', '1,0', '1,1'],
          rows: [
            ['OR', 'Y = A + B', '0', '1', '1', '1'],
            ['AND', 'Y = A · B', '0', '0', '0', '1'],
            ['NOR', 'Y = (A + B)̄', '1', '0', '0', '0'],
            ['NAND', 'Y = (A · B)̄', '1', '1', '1', '0'],
            ['XOR', 'Y = ĀB + AB̄', '0', '1', '1', '0'],
            ['XNOR', 'Y = AB + ĀB̄', '1', '0', '0', '1']
          ]
        }
      ],
      diagrams: [
        {
          caption: 'Summary of Logic Gates: Symbols, Truth Tables, Switch Analogues & Diode Realisation (Book pp. 325–326)',
          page: 330,
          kind: 'theory',
          box: [460, 35, 920, 955]
        }
      ]
    },
    {
      heading: '2. Energy Bands & Classification of Solids',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Energy Bands in Solids:</strong> Discrete atomic energy levels split into continuous bands in a solid crystal lattice due to inter-atomic interactions.
            <ul>
              <li><strong>Valence Band (VB):</strong> Occupied by valence (bonded) electrons; completely filled at \\(0\\,\\text{K}\\).</li>
              <li><strong>Conduction Band (CB):</strong> Occupied by free conducting electrons; partially filled or empty.</li>
              <li><strong>Forbidden Energy Gap (FEG, \\(\\Delta E_g\\)):</strong> \\(\\Delta E_g = (\\text{CB})_{\\min} - (\\text{VB})_{\\max}\\); decreases slightly as temperature rises.</li>
            </ul>
          </li>
          <li><strong>Conductors vs Semiconductors vs Insulators:</strong>
            <ul>
              <li><strong>Conductors:</strong> CB & VB overlap (\\(\\Delta E_g \\approx 0\\)), positive \\(\\alpha\\), resistivity \\(10^{-2}\\text{–}10^{-8}\\,\\Omega\\text{m}\\) (Pt, Al, Cu, Ag).</li>
              <li><strong>Semiconductors:</strong> \\(\\Delta E_g \\sim 1\\,\\text{eV}\\) (Si \\(\\approx 1.1\\,\\text{eV}\\), Ge \\(\\approx 0.7\\,\\text{eV}\\)), negative \\(\\alpha\\), resistivity \\(10^{-5}\\text{–}10^6\\,\\Omega\\text{m}\\) (Si, Ge, GaAs). Behave as <strong>perfect insulators at \\(0\\,\\text{K}\\)</strong>!</li>
              <li><strong>Insulators:</strong> \\(\\Delta E_g \\ge 3\\,\\text{eV}\\), resistivity \\(10^{11}\\text{–}10^{19}\\,\\Omega\\text{m}\\) (Diamond, Wood, Mica).</li>
            </ul>
          </li>
          <li><strong>Holes:</strong> A vacancy left in VB when a covalent bond breaks and an electron jumps to CB; behaves as a virtual positive charge carrier with larger effective mass and lower mobility than an electron (\\(\\mu_h < \\mu_e\\)).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Comparison between Conductor, Semiconductor & Insulator energy bands (Book p. 328)',
          page: 333,
          kind: 'theory',
          box: [320, 75, 675, 925]
        }
      ]
    },
    {
      heading: '3. Intrinsic & Extrinsic Semiconductors, Conductivity & Mass Action Law',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Intrinsic Semiconductor:</strong> Pure Si/Ge where thermal excitation creates equal electrons and holes: \\(n_e = n_h = n_i\\), total current \\(I = I_e + I_h\\).</li>
          <li><strong>Doping (Extrinsic Semiconductors, ~1 ppm, ratio \\(1:10^8\\)):</strong>
            <ul>
              <li><strong>N-type:</strong> Doped with <strong>pentavalent</strong> donor impurity (P, As, Sb, Bi; \\(N_D\\)). Four valence \\(e^-\\) bond; 5th \\(e^-\\) becomes free, leaving an <strong>immobile positive donor ion</strong>. \\(n_e \\gg n_h\\) (\\(n_e \\approx N_D\\)), electrons majority, holes minority, crystal remains <strong>electrically neutral</strong>.</li>
              <li><strong>P-type:</strong> Doped with <strong>trivalent</strong> acceptor impurity (B, Al, In, Ga; \\(N_A\\)). Accepts an electron creating a hole and leaving an <strong>immobile negative acceptor ion</strong>. \\(n_h \\gg n_e\\) (\\(n_h \\approx N_A\\)), holes majority, crystal <strong>electrically neutral</strong>.</li>
            </ul>
          </li>
          <li><strong>Mass Action Law (Thermal Equilibrium):</strong>
            <div class="formula-callout">$$n_e \\cdot n_h = n_i^2$$</div>
          </li>
          <li><strong>Electrical Conductivity & Mobility:</strong> \\(v_d = \\mu E\\), total current \\(I = eA(n_e v_e + n_h v_h)\\):
            <div class="formula-callout">$$\\sigma = \\frac{1}{\\rho} = e(n_e \\mu_e + n_h \\mu_h)$$</div>
            With rise in temperature \\(T\\uparrow\\): \\(n_e\\uparrow, n_h\\uparrow \\implies \\sigma\\uparrow, \\rho\\downarrow\\) (negative temperature coefficient of resistivity!).
          </li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Intrinsic, N-type & P-type side-by-side comparison & conductivity derivation (Book pp. 331–332)',
          page: 336,
          kind: 'theory',
          box: [45, 25, 915, 955]
        }
      ]
    },
    {
      heading: '4. P-N Junction Diode, Forward/Reverse Bias & Ideal Diode Approximation',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Unbiased P-N Junction:</strong> Holes diffuse \\(P\\to N\\) and \\(e^-\\) diffuse \\(N\\to P\\), leaving immobile \\(-\\) ions on P-side and \\(+\\) ions on N-side (<strong>Depletion Layer</strong>, width \\(d \\sim 10^{-6}\\,\\text{m}\\)). This sets up an internal barrier electric field (\\(N\\to P\\), \\(\\sim 10^5\\,\\text{V/m}\\)) that stops majority diffusion until <strong>Drift current (N→P) = Diffusion current (P→N)</strong>.</li>
          <li><strong>Barrier Potential:</strong> \\(\\text{Ge} \\approx 0.3\\,\\text{V}\\), \\(\\text{Si} \\approx 0.7\\,\\text{V}\\). Doping \\(\\uparrow \\implies d\\downarrow\\); Temperature \\(\\uparrow \\implies d\\uparrow\\).</li>
          <li><strong>Forward Bias (\\(V_P > V_N\\)):</strong> External field opposes barrier field \\(\\implies\\) potential barrier decreases, depletion width decreases, very low resistance (\\(R_f \\sim 100\\,\\Omega\\)), mA majority current flows once past knee voltage.</li>
          <li><strong>Reverse Bias (\\(V_P < V_N\\)):</strong> External field supports barrier field \\(\\implies\\) barrier & depletion width increase, very high resistance (\\(R_r \\sim 10^6\\,\\Omega\\)), tiny \\(\\mu\\text{A}/\\text{nA}\\) minority reverse saturation current until Zener/Avalanche breakdown (\\(25\\,\\text{V}\\) Ge, \\(35\\,\\text{V}\\) Si). Note \\(R_r/R_f = 10^3:1\\) (Ge) and \\(10^4:1\\) (Si).</li>
          <li><strong>Ideal Diode:</strong> Forward biased \\(\\to\\) short circuit (\\(R_f = 0\\), closed switch); Reverse biased \\(\\to\\) open circuit (\\(R_r = \\infty\\), open switch).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Depletion layer charge density, E-field & barrier potential graphs (Book p. 333)',
          page: 338,
          kind: 'graph',
          box: [140, 45, 555, 445]
        },
        {
          caption: 'Complete Forward Bias vs Reverse Bias comparison table & I-V curves (Book p. 335)',
          page: 340,
          kind: 'theory',
          box: [200, 20, 915, 955]
        }
      ]
    },
    {
      heading: '5. Rectifiers & Special Purpose Diodes (LED, Photodiode, Solar Cell, Zener)',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Half-Wave Rectifier:</strong> Single diode conducts only on positive half-cycles; output ripple frequency \\(= f_{\\text{input}}\\).</li>
          <li><strong>Full-Wave & Bridge Rectifier:</strong> Centre-tap 2-diode or 4-diode bridge rectifies both half-cycles; output ripple frequency \\(= 2 f_{\\text{input}}\\) (e.g., \\(100\\,\\text{Hz}\\) input \\(\\to 200\\,\\text{Hz}\\) output).</li>
          <li><strong>LED (Light Emitting Diode):</strong> Heavily doped <strong>forward-biased</strong> p-n junction emitting photons by e-h recombination (\\(E_g = 12400/\\lambda\\,\\text{eV}\\); \\(V_{\\text{threshold}}\\) rises from Infra-red \\(\\to\\) Red \\(\\to\\) Yellow \\(\\to\\) Blue \\(\\to\\) White).</li>
          <li><strong>Photodiode:</strong> Operated in <strong>reverse bias</strong> to measure light intensity accurately because fractional change in minority current is sharp (dark current when unilluminated; \\(I_2 > I_1\\) shifts curve down).</li>
          <li><strong>Solar Cell:</strong> Operated with <strong>no external bias</strong> (4th quadrant I-V characteristic between open-circuit voltage \\(V_{oc}\\) and short-circuit current \\(I_{sc}\\)).</li>
          <li><strong>Zener Diode (Voltage Regulator):</strong> Heavily doped junction with thin depletion layer designed to operate in <strong>reverse breakdown</strong>. When \\(V_{\\text{applied}} \\ge V_Z\\), voltage across Zener stays locked at \\(V_Z\\) (if \\(V_{\\text{ext}} < V_Z\\), acts as open circuit). Series resistor \\(R_s\\) absorbs the excess drop \\(V_{\\text{in}} - V_Z\\), and \\(I_Z = I_{\\text{total}} - I_L\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Half-wave, Full-wave & Bridge Rectifier circuits (Book pp. 336–337)',
          page: 342,
          kind: 'theory',
          box: [50, 15, 915, 495]
        },
        {
          caption: 'LED, Photodiode, Solar Cell & Zener Voltage Regulator schematics (Book pp. 338–339)',
          page: 344,
          kind: 'theory',
          box: [465, 515, 915, 920]
        }
      ]
    }
  ],
  questions: [
    {
      qNo: 1,
      tag: 'Q.',
      questionHtml: `<p><strong>Logic Gate Boolean Reductions (Book pp. 324–325):</strong><br>Simplify the output expression \\(Y\\) for all 7 single/combo gate circuits on p. 324 plus the complex cross-coupled NAND circuit and parts (a), (b), (c) on p. 325.</p>`,
      diagram: {
        caption: '7 basic gate reductions & cross-coupled NAND network (Book p. 324)',
        page: 329,
        kind: 'question',
        box: [50, 520, 915, 965]
      },
      solutionDiagram: {
        caption: 'Equivalent OR, AND & XNOR multi-gate circuits (Book p. 325)',
        page: 330,
        kind: 'solution',
        box: [50, 35, 445, 955]
      },
      answer: `(1) A, (2) A, (3) Ā, (4) Ā, (5) AB, (6) A, (7) 1; Cross-NAND = AB̄ + BĀ (XOR); (a) OR, (b) AND, (c) XNOR`,
      solutionHtml: `<p>1–4: Shorted-input NAND/NOR becomes NOT (\\(\\bar{A}\\)), shorted AND/OR becomes buffer (\\(A\\)).<br>5: NAND + bubbled-NAND \\(\\implies \\overline{\\overline{AB}} = AB\\) (AND gate).<br>6: \\(A\\cdot(A+B) = A\\).<br>7: \\(\\overline{AB} + B = \\bar{A} + \\bar{B} + B = \\bar{A} + 1 = 1\\).<br>Cross-NAND: \\(Y = \\overline{(\\bar{A} + AB)\\cdot(\\bar{B} + AB)} = A\\bar{B} + \\bar{A}B\\) (XOR).<br>(a) Bubbles at inputs of NAND \\(\\implies \\overline{\\bar{A}\\bar{B}} = A+B\\) (OR); (c) \\(\\overline{A\\bar{B} + \\bar{A}B} = AB + \\bar{A}\\bar{B}\\) (XNOR).</p>`
    },
    {
      qNo: 2,
      tag: 'Q.',
      questionHtml: `<p>The figure shows a logic gate with inputs \\(A, B\\) and output \\(C\\) given as timing waveforms over 6 intervals. Identify the logic gate: (1) OR, (2) NAND, (3) AND, (4) NOR.</p>`,
      diagram: {
        caption: 'Timing waveform diagram for A, B, C & Saleem Sir bit-writing trick (Book p. 326)',
        page: 331,
        kind: 'question',
        box: [410, 85, 795, 515]
      },
      options: ['OR gate', 'NAND gate', 'AND gate', 'NOR gate'],
      answer: `(3) AND gate`,
      solutionHtml: `<p>Write binary streams cleanly column by column:<br>\\(A = 0, 1, 0, 1, 0, 1\\)<br>\\(B = 0, 1, 1, 0, 0, 1\\)<br>\\(C = 0, 1, 0, 0, 0, 1 = A\\cdot B\\) \\(\\implies\\) <strong>AND gate</strong>.</p>`
    },
    {
      qNo: 3,
      tag: 'Q.',
      questionHtml: `<p>1. Find electrical conductivity of a semiconductor having \\(n_e = 5\\times 10^{12}\\,\\text{cm}^{-3}, \\; n_h = 8\\times 10^{13}\\,\\text{cm}^{-3}\\), with \\(\\mu_e = 2.3\\,\\text{m}^2\\text{V}^{-1}\\text{s}^{-1}\\) and \\(\\mu_h = 0.01\\,\\text{m}^2\\text{V}^{-1}\\text{s}^{-1}\\).<br>2. Pure Si at \\(300\\,\\text{K}\\) has \\(n_e = n_h = 1.5\\times 10^{16}\\,\\text{m}^{-3}\\). Doping with Indium raises \\(n_h\\) to \\(3\\times 10^{22}\\,\\text{m}^{-3}\\). Find \\(n_e\\) in the doped Si.</p>`,
      diagram: {
        caption: 'Conductivity & Mass Action Law solved numericals (Book p. 332)',
        page: 337,
        kind: 'question',
        box: [290, 95, 900, 945]
      },
      answer: `1. σ = 1.968 Ω⁻¹m⁻¹; 2. n_e = 7.5 × 10⁹ m⁻³`,
      solutionHtml: `<p>1. Convert to SI: \\(n_e = 5\\times 10^{18}\\,\\text{m}^{-3}, \\; n_h = 8\\times 10^{19}\\,\\text{m}^{-3}\\). \\(\\sigma = 1.6\\times 10^{-19}[2.3(5\\times 10^{18}) + 0.01(8\\times 10^{19})] = 1.968\\,\\Omega^{-1}\\text{m}^{-1}\\).<br>2. By Mass Action Law: \\(n_e = \\frac{n_i^2}{n_h} = \\frac{(1.5\\times 10^{16})^2}{3\\times 10^{22}} = 7.5\\times 10^9\\,\\text{m}^{-3}\\).</p>`
    },
    {
      qNo: 4,
      tag: 'Circuit',
      questionHtml: `<p>1. Identify which P-N junction diodes (1 to 5) are Forward Biased (FB) and Reverse Biased (RB).<br>2. Assuming ideal diodes, find currents in circuits (1) \\(40\\,\\text{V}\\) with \\(10\\,\\Omega, 20\\,\\Omega\\), (2) \\(12\\,\\text{V}\\) with \\(6\\,\\Omega, 3\\,\\Omega, 2\\,\\Omega\\), (3) \\(60\\,\\text{V}\\) with \\(10\\,\\Omega, 20\\,\\Omega, 30\\,\\Omega\\).<br>3. Find current through the \\(20\\,\\text{V}\\) battery when diode is (a) ideal, (b) practical (\\(0.7\\,\\text{V}, 2\\,\\Omega\\)) in series with \\(5\\,\\Omega\\).</p>`,
      diagram: {
        caption: 'FB/RB identification, ideal-diode circuits & practical diode (0.7V, 2Ω) Q (Book p. 336)',
        page: 341,
        kind: 'question',
        box: [50, 55, 920, 960]
      },
      answer: `1. (1) RB, (2) FB, (3) FB, (4) RB, (5) FB; 2(1) 4 A, (2) 2A, 4A, 0A, (3) 6A, 0A, 2A (total 8 A); 3. 4 A (ideal), 19.3/7 A (practical)`,
      solutionHtml: `<p>1. FB iff \\(V_P > V_N\\): (1) \\(-25 < -20\\implies\\) RB; (2) \\(10 > 0\\implies\\) FB; (3) \\(10 > 5\\implies\\) FB; (4) \\(10 < 12\\implies\\) RB; (5) \\(0 > -5\\implies\\) FB.<br>2. Replace FB diode with wire and RB diode with open switch: (1) \\(i = 40/10 = 4\\,\\text{A}\\); (2) \\(i_1 = 12/6 = 2\\,\\text{A}, \\; i_2 = 12/3 = 4\\,\\text{A}, \\; i_3 = 0\\); (3) battery has \\(+60\\,\\text{V}\\) on the right: top \\(10\\,\\Omega\\) (FB) carries \\(60/10 = 6\\,\\text{A}\\), middle \\(20\\,\\Omega\\) (RB) carries \\(0\\,\\text{A}\\), and bottom \\(30\\,\\Omega\\) (FB) carries \\(60/30 = 2\\,\\text{A}\\) (total \\(8\\,\\text{A}\\)).<br>3. Practical FB diode: \\(i = \\frac{20 - 0.7}{5 + 2} = \\frac{19.3}{7}\\,\\text{A}\\).</p>`
    },
    {
      qNo: 5,
      tag: 'Circuit',
      questionHtml: `<p><strong>Zener Diode Regulator Drills (Book pp. 339–340):</strong><br>1. \\(15\\,\\text{V}\\) source, series \\(R_s = 1\\,\\text{k}\\Omega\\), Zener \\(V_Z = 9\\,\\text{V}\\), load \\(R_L = 2\\,\\text{k}\\Omega\\): find Zener current \\(I_Z\\).<br>2. \\(12\\,\\text{V}\\) source with two \\(400\\,\\Omega\\) resistors and Zener \\(V_Z = 4\\,\\text{V}\\) across the lower \\(400\\,\\Omega\\): find power dissipated in Zener.<br>3. \\(120\\,\\text{V}\\) source, \\(5\\,\\text{k}\\Omega\\) series, \\(50\\,\\text{V}\\) Zener, \\(10\\,\\text{k}\\Omega\\) load: find \\(i_1\\) and \\(i_2\\).<br>4. \\(22\\,\\text{V}\\) source, \\(35\\,\\Omega\\) series, \\(15\\,\\text{V}\\) Zener, \\(90\\,\\Omega\\) load: find currents and Zener power (in mW).</p>`,
      diagram: {
        caption: 'Three Zener regulator circuit problems (Book p. 339)',
        page: 344,
        kind: 'question',
        box: [50, 35, 920, 960]
      },
      solutionDiagram: {
        caption: 'Zener 22V–35Ω–90Ω problem & Ge/Si parallel diodes Q (Book p. 340)',
        page: 345,
        kind: 'question',
        box: [65, 85, 815, 525]
      },
      answer: `1. 1.5 mA; 2. 40 mW; 3. i₁ = 14 mA, i₂ = 5 mA (i_Z = 9 mA); 4. i₁ = 1/5 A, i₂ = 1/6 A, i_Z = 1/30 A, P = 500 mW`,
      solutionHtml: `<p>1. \\(I = (15-9)/1\\text{k}\\Omega = 6\\,\\text{mA}\\), \\(I_L = 9/2\\text{k}\\Omega = 4.5\\,\\text{mA} \\implies I_Z = 1.5\\,\\text{mA}\\).<br>2. \\(I_1 = (12-4)/400 = 20\\,\\text{mA}\\), \\(I_3 = 4/400 = 10\\,\\text{mA} \\implies I_2 = 10\\,\\text{mA} \\implies P = 4\\times 10\\,\\text{mW} = 40\\,\\text{mW}\\).<br>3. \\(i_1 = (120-50)/5\\text{k}\\Omega = 14\\,\\text{mA}\\), \\(i_2 = 50/10\\text{k}\\Omega = 5\\,\\text{mA}\\), \\(i_Z = 9\\,\\text{mA}\\).<br>4. \\(i_1 = 7/35 = 1/5\\,\\text{A}\\), \\(i_2 = 15/90 = 1/6\\,\\text{A} \\implies i_Z = 1/5 - 1/6 = 1/30\\,\\text{A} \\implies P = 15/30\\,\\text{W} = 500\\,\\text{mW}\\).</p>`
    },
    {
      qNo: 6,
      tag: 'Circuit',
      questionHtml: `<p>Germanium (Ge) and Silicon (Si) diodes are connected in antiparallel across a \\(12\\,\\text{V}\\) battery in series with resistor \\(R\\), key \\(K\\), and milliammeter such that Ge is reverse-biased and Si is forward-biased. Find the potential drop across the Germanium branch once current starts flowing.</p>`,
      diagram: {
        caption: 'Parallel Ge & Si diode potential drop problem (Book p. 340)',
        page: 345,
        kind: 'question',
        box: [515, 90, 725, 515]
      },
      answer: `0.7 V`,
      solutionHtml: `<p>Since the Ge diode is reverse-biased, no current flows through it; current conducts purely through the forward-biased Si diode whose knee/barrier potential drop is \\(0.7\\,\\text{V}\\). Since both diodes are in parallel, potential drop across Ge equals drop across Si \\(= 0.7\\,\\text{V}\\).</p>`
    }
  ],
  mnemonics: [
    {
      title: '#SKC — OR & AND Gate Single-Line Gold Rules',
      trick: 'OR gate mein output 0 tabhi milega jab saare input 0 hon warna output 1 milega! AND gate mein output 1 tabhi milega jab saare input 1 hon warna output 0 milega! Aur NOT gate? "Yeh toh ulta kar dega re baba!"',
      mapping: 'Makes multi-input (3- or 4-input) logic gate truth evaluation instantaneous without writing big tables.',
      pageRef: 329,
      memeDiagram: {
        caption: 'Red #SKC OR & AND hearts + "gulla reverse" NOR box (Book p. 324)',
        page: 329,
        kind: 'meme',
        box: [45, 75, 225, 490]
      }
    },
    {
      title: '#SKC — "Kota Azaadi" & "Bond Toota = Electron CB + Hole VB"',
      trick: 'Valence band mein electron ka matlab ghar mein bounded rehna; Conduction band mein electron ka matlab Kota aazaadi — ghoomna shuru, current mein participate! Seedhi baat: koi bond toota aur electron free hua toh electron CB mein chala gaya aur VB mein bani uski vacancy hi HOLE hai!',
      mapping: 'Clarifies why both Conduction Band electrons and Valence Band holes carry current, and why holes move strictly in the VB.',
      pageRef: 333,
      memeDiagram: {
        caption: 'Blue #SKC Kota analogy heart & Bond-break hole heart (Book pp. 328–329)',
        page: 333,
        kind: 'meme',
        box: [45, 315, 305, 765]
      }
    },
    {
      title: '#SKC — "P-Atom Heartbreak" & Immobile Ions',
      trick: 'Yeh woh P atom hai jiski wali (5th electron) usse chhod ke ja chuki hai — ab iski zindagi mein positivity aa gayi hai (bound +ve donor ion)! Aur Al atom woh hai jo electron khaakar baitha hai aur khud negative ho gaya hai!',
      mapping: 'Never confuse mobile majority carriers with immobile lattice ions (+ donor in N-type, − acceptor in P-type).',
      pageRef: 335,
      memeDiagram: {
        caption: 'P-atom positivity & Al-atom bounded negativity boxes (Book p. 330)',
        page: 335,
        kind: 'meme',
        box: [325, 115, 750, 515]
      }
    },
    {
      title: '#SKC — "Mogambo vs Saleem Bhaiya" (Forward & Reverse Bias)',
      trick: 'Depletion region ki electric field hi "Mogambo" villain hai jo P ke hole aur N ke electron ki setting hone se rokti hai! Forward Bias mein Saleem Bhaiya external battery ban kar Mogambo ko khatam kar dete hain; Reverse Bias mein battery Mogambo ko support karti hai aur width badha kar breakdown kara deti hai!',
      mapping: 'Explains depletion width decrease & majority conduction in FB vs width growth & breakdown in RB.',
      pageRef: 339,
      memeDiagram: {
        caption: 'Mogambo story box, Saleem Bhaiya battery meme & Reverse-Bias #SKC heart (Book pp. 333–334)',
        page: 339,
        kind: 'meme',
        box: [45, 90, 515, 915]
      }
    },
    {
      title: '#SKC — Ideal Diode: Taar vs Toota Taar Trick',
      trick: 'Agar ideal diode Forward Bias (FB) mein hai toh usse seedha TAAR (wire) bana do, aur agar Reverse Bias (RB) mein hai toh BREAKING WIRE (toota taar) bana do — circuit turant solve ho jayega!',
      mapping: 'Fastest KVL/KCL method for multi-branch diode circuit JEE questions.',
      pageRef: 341,
      memeDiagram: {
        caption: '#SKC Taar vs Toota Taar ideal diode box (Book p. 336)',
        page: 341,
        kind: 'meme',
        box: [435, 95, 515, 455]
      }
    }
  ],
  importantPoints: [
    {
      title: 'High-Probability JEE Main Topics Alert (Logic Gates & Zener)',
      category: 'Syllabus',
      detailHtml: `<p>Saleem Sir’s dual blue-heart guarantee: Both <strong>Logic Gates</strong> and <strong>Zener Diode voltage regulators</strong> carry extremely high probability of yielding 1 guaranteed JEE Main question every year!</p>`,
      diagram: {
        caption: 'High-probability Logic Gate & Zener blue hearts (Book pp. 323, 338)',
        page: 343,
        kind: 'dabba',
        box: [250, 580, 430, 910]
      }
    },
    {
      title: '#काम का डब्बा — LED, Photodiode & Solar Cell Biasing + I-V Curves',
      category: 'Kaam Ka Dabba',
      detailHtml: `<p><ul><li><strong>LED:</strong> Forward Biased (colour order Infra-red → Red → Amber → Yellow → Green → Blue → White increases knee voltage).</li><li><strong>Photodiode:</strong> Reverse Biased (current grows downward in 3rd quadrant with illumination \\(I_4 > I_3 > I_2 > I_1\\)).</li><li><strong>Solar Cell:</strong> No external biasing (4th quadrant curve linking \\(V_{oc}\\) and \\(I_{sc}\\)).</li></ul></p>`,
      diagram: {
        caption: '#काम का डब्बा — Biasing & I-V characteristic comparison (Book p. 340)',
        page: 345,
        kind: 'dabba',
        box: [55, 535, 800, 965]
      }
    },
    {
      title: 'Author’s Final Sign-Off — Saleem Ahmed Sir (PW)',
      category: 'Kaam Ka Dabba',
      detailHtml: `<p><em>"So… this beautiful journey is now going to… I hope ye crush book kaafi helpful rahi hogi. Wish aap apne best potential tak pahunche aur achhe se achhe college/mukaam tak pahunche… wish you all the best!"</em></p>`,
      diagram: {
        caption: 'Saleem Ahmed Sir farewell note & thumbs-up (Book Closing Page)',
        page: 346,
        kind: 'meme',
        box: [45, 70, 885, 875]
      }
    }
  ]
};
