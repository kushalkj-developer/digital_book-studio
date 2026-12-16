import { Chapter } from '../types/book';

export const ch6AlternatingCurrent: Chapter = {
  id: 'ch-6',
  number: 6,
  title: 'Alternating Current',
  bookPageRange: 'pp. 195–217',
  pdfPageStart: 200,
  notes: [
    {
      heading: '1. AC Basics, Average & RMS Values, Superposition (Ayushi Method)',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><em>"Dekh bhai, is chapter mein physics kam maths zyada hai — isliye maths ka dimaag ON karlo, Physics wala OP dimaag OFF karlo!"</em></p>
        <ul>
          <li><strong>Alternating Current (AC):</strong> Current whose direction reverses periodically with time: \\(i = i_0 \\sin(\\omega t + \\phi)\\). (In DC, direction does not reverse even if magnitude varies.)</li>
          <li><strong>Average Value:</strong>
            $$\\langle i \\rangle = \\frac{\\int i\\,dt}{\\int dt} = \\frac{\\text{Signed Area}}{\\Delta t}$$
            For \\(i = i_0\\sin\\omega t\\): full cycle \\((0\\to T) = 0\\); half cycle \\((0\\to T/2) = \\frac{2i_0}{\\pi}\\); quarter cycle \\((0\\to T/4) = \\frac{2i_0}{\\pi}\\).
          </li>
          <li><strong>RMS Value (DC Equivalent of AC):</strong>
            $$i_{\\text{rms}} = \\sqrt{\\frac{\\int i^2\\,dt}{\\int dt}}, \\qquad \\text{for sinusoidal AC: } i_{\\text{rms}} = \\frac{i_0}{\\sqrt{2}}, \\; E_{\\text{rms}} = \\frac{E_0}{\\sqrt{2}}$$
            <br>For full cycle: \\(\\langle\\sin\\omega t\\rangle = \\langle\\cos\\omega t\\rangle = 0\\), \\(\\langle\\sin^2\\omega t\\rangle = \\langle\\cos^2\\omega t\\rangle = \\frac{1}{2}\\). For \\(i = a + b\\sin\\omega t + c\\cos\\omega t\\), \\(i_{\\text{rms}} = \\sqrt{a^2 + \\frac{b^2}{2} + \\frac{c^2}{2}}\\).
          </li>
          <li><strong>Hot-Wire Ammeter / Voltmeter:</strong> DC meters read average (zero for AC). AC hot-wire instruments use thermal expansion (\\(H \\propto i_{\\text{rms}}^2\\)) to measure RMS values.</li>
          <li><strong>Superposition (Phasor / Ayushi Method):</strong> Take \\(+\\sin\\omega t\\) along \\(+x\\)-axis, \\(+\\cos\\omega t = \\sin(\\omega t + 90^\\circ)\\) along \\(+y\\)-axis (leading phase is ACW). Add amplitudes as 2D vectors!</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'DC vs AC waveforms, average & RMS overview (Book pp. 195–196)',
          page: 200,
          kind: 'theory',
          box: [110, 15, 920, 495]
        },
        {
          caption: 'Phasor coordinate axes (sin ωt, cos ωt, -sin ωt, -cos ωt) (Book p. 199)',
          page: 204,
          kind: 'theory',
          box: [50, 45, 225, 385]
        }
      ]
    },
    {
      heading: '2. Purely Resistive, Capacitive & Inductive AC Circuits',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>Instantaneous current relation \\(i(t) \\ne \\frac{E(t)}{X}\\) for pure \\(C\\) or \\(L\\) because voltage and current have different phases! Always relate peak or RMS values: \\(i_0 = E_0/X\\), \\(i_{\\text{rms}} = E_{\\text{rms}}/X\\).</p>
      `,
      tables: [
        {
          headers: ['Pure Element', 'Reactance / Opposition', 'Phase Relation', 'Power Factor (cos α)'],
          rows: [
            ['Pure Resistor \\(R\\)', '\\(R\\) (independent of \\(f\\))', '\\(V_R\\) and \\(i\\) are in <strong>same phase</strong> (\\(0^\\circ\\))', '\\(\\cos 0^\\circ = 1\\)'],
            ['Pure Capacitor \\(C\\)', '\\(X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi f C}\\) (\\(X_C \\propto 1/f\\); DC: \\(X_C=\\infty\\))', 'Current \\(i\\) <strong>leads</strong> \\(V_C\\) by \\(90^\\circ\\) (<em>CIA: Cap mein I Aage</em>)', '\\(\\cos 90^\\circ = 0\\)'],
            ['Pure Inductor \\(L\\)', '\\(X_L = \\omega L = 2\\pi f L\\) (\\(X_L \\propto f\\); DC: \\(X_L=0\\))', 'Voltage \\(V_L\\) <strong>leads</strong> \\(i\\) by \\(90^\\circ\\) (\\(i\\) lags by \\(90^\\circ\\))', '\\(\\cos 90^\\circ = 0\\)']
          ]
        }
      ],
      diagrams: [
        {
          caption: 'Purely resistive, capacitive & inductive circuit phasors (Book pp. 199–201)',
          page: 205,
          kind: 'graph',
          box: [260, 505, 430, 935]
        },
        {
          caption: 'X_L vs f linear graph & i(t) ≠ E(t)/X_L warning (Book p. 201)',
          page: 206,
          kind: 'graph',
          box: [650, 120, 920, 470]
        }
      ]
    },
    {
      heading: '3. Series R–C, R–L, R–L–C & Parallel AC Circuits',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Series R–L–C Circuit (driven by \\(i = i_0\\sin\\omega t\\)):</strong></p>
        <div class="formula-callout">$$V_{\\text{net}} = \\sqrt{V_R^2 + (V_L - V_C)^2}, \\qquad Z = \\sqrt{R^2 + (X_L - X_C)^2}, \\qquad \\tan\\alpha = \\frac{X_L - X_C}{R} = \\frac{V_L - V_C}{V_R}$$</div>
        <ul>
          <li><strong>Series RC:</strong> \\(Z = \\sqrt{R^2 + X_C^2}\\), current leads applied voltage by \\(\\phi = \\tan^{-1}(X_C/R)\\).</li>
          <li><strong>Series RL:</strong> \\(Z = \\sqrt{R^2 + X_L^2}\\), applied voltage leads current by \\(\\phi = \\tan^{-1}(X_L/R)\\).</li>
          <li><strong>Parallel R–L–C (Same \\(E = E_0\\sin\\omega t\\) across all branches):</strong>
            $$i_R = \\frac{E_0}{R}\\sin\\omega t, \\quad i_L = \\frac{E_0}{X_L}\\sin(\\omega t - 90^\\circ), \\quad i_C = \\frac{E_0}{X_C}\\sin(\\omega t + 90^\\circ)$$
            $$\\frac{1}{Z} = \\sqrt{\\left(\\frac{1}{R}\\right)^2 + \\left(\\frac{1}{X_C} - \\frac{1}{X_L}\\right)^2}, \\qquad \\tan\\alpha = \\frac{\\frac{1}{X_C} - \\frac{1}{X_L}}{1/R}, \\qquad \\cos\\alpha = \\frac{Z}{R}$$
          </li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Impedance triangles & R-L-C phasor diagrams (Book pp. 202–204)',
          page: 208,
          kind: 'theory',
          box: [60, 15, 920, 495]
        },
        {
          caption: 'Parallel RLC admittance phasor diagram (Book p. 208)',
          page: 213,
          kind: 'theory',
          box: [460, 545, 735, 975]
        }
      ]
    },
    {
      heading: '4. Power in AC, Wattless Current, Resonance & Quality Factor',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Average Power Consumed in One Cycle:</strong></p>
        <div class="formula-callout">$$\\langle P \\rangle = E_{\\text{rms}} \\, i_{\\text{rms}} \\cos\\alpha = i_{\\text{rms}}^2 R, \\qquad \\text{Power Factor} = \\cos\\alpha = \\frac{R}{Z}$$</div>
        <ul>
          <li><strong>Wattless Current:</strong> Component of current perpendicular to voltage (\\(i_{\\text{rms}}\\sin\\alpha\\)), which consumes zero average power.</li>
          <li><strong>Series Resonance (\\(X_L = X_C\\)):</strong>
            $$\\omega_0 = \\frac{1}{\\sqrt{LC}}, \\qquad f_0 = \\frac{1}{2\\pi\\sqrt{LC}}, \\qquad Z_{\\min} = R \\;(\\text{purely resistive, } \\cos\\alpha = 1, \\; i_{\\max} = E_0/R)$$
            <br>At resonance, \\(V_L + V_C = 0\\) vectorially, so an AC voltmeter across \\(L\\) and \\(C\\) together reads <strong>zero</strong>!</li>
          <li><strong>Frequency Regimes:</strong> If \\(f < f_0\\), \\(X_C > X_L\\) (capacitive); if \\(f > f_0\\), \\(X_L > X_C\\) (inductive). Decreasing \\(R\\) leaves \\(f_0\\) unchanged while increasing peak current and resonance sharpness.</li>
          <li><strong>Half-Power Bandwidth & Quality Factor (\\(Q\\)):</strong> At half-power frequencies \\(f_1, f_2\\), current is \\((i_0)_{\\max}/\\sqrt{2}\\) and \\(\\Delta f = f_2 - f_1\\).
            $$Q = \\frac{f_0}{\\Delta f} = \\frac{X_L}{R} = \\frac{X_C}{R} = \\frac{1}{R}\\sqrt{\\frac{L}{C}} = \\frac{\\text{Voltage across } L \\text{ (or } C\\text{)}}{\\text{Applied voltage at resonance}}$$
          </li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Wattless current phasor & Power factor table (Book p. 205)',
          page: 210,
          kind: 'theory',
          box: [560, 25, 920, 445]
        },
        {
          caption: 'Z vs f, i₀ vs f (for R₂ < R₁) and Bandwidth Q-factor curves (Book p. 206)',
          page: 211,
          kind: 'graph',
          box: [240, 20, 920, 965]
        }
      ]
    },
    {
      heading: '5. Eddy Current, Transformer & Choke Coil',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Eddy Currents:</strong> Changing magnetic flux through a bulk metallic plate/core induces swirling currents causing \\(I^2R\\) heating and electromagnetic damping (braking). Minimized by using a <strong>laminated core</strong>.</li>
          <li><strong>Transformer (Mutual Induction):</strong> Transfers AC power via a soft iron core:
            $$\\frac{V_{\\text{out}}}{V_{\\text{in}}} = \\frac{N_{\\text{out}}}{N_{\\text{in}}}, \\qquad \\text{for 100\\% efficiency } (P_{\\text{in}} = P_{\\text{out}}): \\; \\frac{V_{\\text{out}}}{V_{\\text{in}}} = \\frac{N_{\\text{out}}}{N_{\\text{in}}} = \\frac{i_{\\text{in}}}{i_{\\text{out}}}$$
            <br>Step-up: \\(N_s > N_p \\implies V_s > V_p\\). Step-down: \\(N_s < N_p \\implies V_s < V_p\\).</li>
          <li><strong>Four Transformer Losses:</strong> (1) Copper/winding \\(I^2R\\) loss, (2) Eddy current loss (reduced by laminated core), (3) Hysteresis loss (reduced by soft iron / low hysteresis loop area core), (4) Flux leakage (oil cooling for large transformers).</li>
          <li><strong>Choke Coil:</strong> High-\\(L\\), negligible-\\(r\\) coil in series to limit AC current with minimal power loss (\\(P = V_{\\text{rms}}I_{\\text{rms}}\\cos\\phi \\to 0\\), wattless current principle; does not work on DC since \\(f=0 \\implies X_L=0\\)).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Eddy current damping plate & Transformer core (Book p. 209)',
          page: 214,
          kind: 'theory',
          box: [265, 35, 915, 495]
        },
        {
          caption: 'Choke coil & fluorescent tube application (Book p. 212)',
          page: 217,
          kind: 'theory',
          box: [165, 85, 575, 535]
        }
      ]
    },
    {
      heading: '6. LC Oscillations (SHM Analogy)',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>When a charged capacitor \\((Q_0, C)\\) is connected to a pure inductor \\(L\\), charge oscillates sinusoidally with energy exchanging between electric (\\(\\frac{q^2}{2C}\\)) and magnetic (\\(\\frac{1}{2}Li^2\\)) forms:</p>
        <div class="formula-callout">$$\\frac{d^2 q}{dt^2} = -\\frac{1}{LC}q \\implies \\omega = \\frac{1}{\\sqrt{LC}}, \\quad T = 2\\pi\\sqrt{LC}, \\quad q(t) = Q_0\\cos(\\omega t) = Q_0\\sin\\left(\\omega t + \\frac{\\pi}{2}\\right)$$</div>
        <div class="formula-callout">$$U_{\\text{total}} = \\frac{Q_0^2}{2C} = \\frac{q^2}{2C} + \\frac{1}{2}Li^2 = \\frac{1}{2}L i_{\\max}^2, \\qquad i_{\\max} = Q_0\\omega$$</div>
      `,
      tables: [
        {
          headers: ['Mechanical SHM System', 'Electrical LC System'],
          rows: [
            ['Mass \\(m\\)', 'Inductance \\(L\\)'],
            ['Force constant \\(k\\)', 'Reciprocal of capacitance \\(1/C\\)'],
            ['Displacement \\(x\\)', 'Charge \\(q\\)'],
            ['Velocity \\(v = dx/dt\\)', 'Current \\(i = dq/dt\\)'],
            ['\\(E = \\frac{1}{2}kx^2 + \\frac{1}{2}mv^2\\)', '\\(U = \\frac{1}{2}\\frac{q^2}{C} + \\frac{1}{2}Li^2\\)']
          ]
        }
      ],
      diagrams: [
        {
          caption: 'LC oscillation stages & SHM mechanical analogy (Book pp. 210–211)',
          page: 216,
          kind: 'theory',
          box: [45, 25, 710, 495]
        }
      ]
    },
    {
      heading: '7. Damped Oscillations (Removed from JEE Mains 2025)',
      syllabusTag: 'Removed from Mains 2025',
      contentHtml: `
        <p><em>Note: Explicitly marked in book as <strong>(Removed from JEE MAINS 2025)</strong> — important for JEE Advanced & revision completeness.</em></p>
        <p>With resistive damping force \\(\\vec{F}_v = -b\\vec{v}\\), equation of motion \\(\\frac{d^2x}{dt^2} = -\\frac{k}{m}x - \\frac{b}{m}\\frac{dx}{dt}\\) gives:</p>
        <div class="formula-callout">$$x(t) = A_0 e^{-rt}\\sin(\\omega t + \\phi), \\qquad r = \\frac{b}{2m}, \\qquad \\omega = \\sqrt{\\omega_0^2 - r^2} \\;(< \\omega_0, \\; T > T_0)$$</div>
        <ul>
          <li><strong>Total Energy:</strong> \\(E(t) = \\frac{1}{2}kA_0^2 e^{-2rt} = E_0 e^{-2rt}\\).</li>
          <li><strong>Damping Regimes (\\(\\lambda = r/\\omega_0\\)):</strong> Underdamped (\\(r < \\omega_0, \\lambda < 1\\)), Critically damped (\\(r = \\omega_0, \\lambda = 1\\), no oscillation), Overdamped (\\(r > \\omega_0, \\lambda > 1\\)).</li>
          <li><strong>Relaxation Time:</strong> \\(\\tau = \\frac{1}{r} = \\frac{2m}{b}\\) (time for amplitude to drop to \\(A_0/e\\)).</li>
          <li><strong>Logarithmic Decrement & Quality Factor:</strong> Amplitude ratio per period \\(\\frac{A_1}{A_2} = e^{rT}\\), log decrement \\(\\lambda_{\\text{log}} = \\ln(A_1/A_2) = rT = \\frac{bT}{2m}\\), and Quality factor \\(Q = \\frac{\\pi}{rT}\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Damped oscillation decay curve, summary & Q-factor (Book pp. 215–217)',
          page: 220,
          kind: 'graph',
          box: [285, 515, 815, 965]
        }
      ]
    }
  ],
  questions: [
    {
      qNo: 1,
      tag: 'Q.',
      questionHtml: `<p>Compute average current \\(\\langle i \\rangle\\) for:<br>(a) \\(i = 10t\\) from \\(t=0 \\to 5\\,\\text{s}\\).<br>(b) \\(i = i_0\\sin\\omega t\\) over \\(0\\to T\\), \\(0\\to T/2\\), \\(0\\to T/4\\), \\(T/4\\to T/2\\), and \\(T/4\\to 3T/4\\).<br>(c) \\(i = i_0\\cos\\omega t\\) over \\(0\\to T/4\\) and \\(0\\to T/2\\).<br>(d) Symmetric triangular AC wave peaking at \\(+10\\,\\text{A}\\) at \\(t=2\\,\\text{s}\\), crossing zero at \\(4\\,\\text{s}\\), \\(-10\\,\\text{A}\\) at \\(6\\,\\text{s}\\), zero at \\(8\\,\\text{s}\\): find \\(\\langle i \\rangle\\) over \\(0\\to 2, 0\\to 4, 0\\to 6, 0\\to 8\\,\\text{s}\\).</p>`,
      diagram: {
        caption: 'Average current tables & triangular wave (Book pp. 195–196)',
        page: 201,
        kind: 'question',
        box: [65, 515, 920, 985]
      },
      answer: `(a) 25 A; (b) 0, 2i₀/π, 2i₀/π, 2i₀/π, 0; (c) 2i₀/π, 0; (d) 5, 5, 10/6, 0 A`,
      solutionHtml: `<p>(a) \\(\\langle i \\rangle = \\frac{\\int_0^5 10t\\,dt}{5} = 25\\,\\text{A}\\).<br>(b) Integrate \\(\\sin\\omega t\\) or use quarter-wave areas: \\(0\\to T: 0\\); \\(0\\to T/2: 2i_0/\\pi\\); \\(0\\to T/4: 2i_0/\\pi\\); \\(T/4\\to T/2: 2i_0/\\pi\\); \\(T/4\\to 3T/4: 0\\).<br>(d) Using \\(\\text{Area}/\\Delta t\\): \\(10/2=5\\), \\(20/4=5\\), \\((10+10-10)/6 = 10/6\\), \\((20-20)/8 = 0\\).</p>`
    },
    {
      qNo: 2,
      tag: 'Q.',
      questionHtml: `<p>Find RMS (and average where asked) current for:<br>(a) \\(i = I_0\\sin\\omega t\\) over \\(0\\to T\\).<br>(b) \\(i = 6t^2\\) from \\(t=0\\to 2\\,\\text{s}\\).<br>(c) \\(i = 3 + 4\\sin\\omega t\\), \\(I = 4 + 6\\sin\\omega t\\), and \\(i = 3\\sin\\omega t + 4\\cos\\omega t\\) over a full cycle.<br>(d) Sawtooth wave rising linearly from \\(10\\,\\text{A}\\) to \\(20\\,\\text{A}\\) over each period \\(T\\).<br>(e) \\(i = 10\\sin(100\\pi t + \\pi/6)\\): find \\(i_{\\max}, f, i_{\\text{rms}}\\).</p>`,
      diagram: {
        caption: 'RMS derivations, mixed harmonics & sawtooth wave (Book pp. 197–198)',
        page: 202,
        kind: 'question',
        box: [55, 505, 860, 960]
      },
      answer: `(a) I₀/√2; (b) ⟨i⟩=8, i_rms=24/√5; (c) √17, √34, 5/√2; (d) ⟨i⟩=15A, i_rms=15.3A; (e) 10A, 50Hz, 10/√2 A`,
      solutionHtml: `<p>(b) \\(\\langle i\\rangle = \\frac{1}{2}\\int_0^2 6t^2\\,dt = 8\\); \\(i_{\\text{rms}} = \\sqrt{\\frac{1}{2}\\int_0^2 36t^4\\,dt} = \\frac{24}{\\sqrt{5}}\\).<br>(c) Full cycle orthogonal terms give \\(\\sqrt{3^2 + 4^2/2} = \\sqrt{17}\\), \\(\\sqrt{16+18} = \\sqrt{34}\\), and \\(\\sqrt{9/2 + 16/2} = 5/\\sqrt{2}\\).<br>(d) \\(i = 10 + \\frac{10}{T}t \\implies \\langle i\\rangle = 15\\,\\text{A}\\), \\(\\langle i^2\\rangle = 700/3 \\implies i_{\\text{rms}} = 10\\sqrt{7/3} \\approx 15.3\\,\\text{A}\\).</p>`
    },
    {
      qNo: 3,
      tag: 'Q.',
      questionHtml: `<p>Superposition using phasors (Ayushi Method, Book pp. 198–199):<br>(a) \\(i_1 = 10\\sin\\omega t\\), \\(i_2 = 10\\sin(\\omega t + 60^\\circ)\\).<br>(b) \\(i_1 = 3\\sin\\omega t\\), \\(i_2 = 4\\sin(\\omega t + 90^\\circ)\\).<br>(c) \\(y_1 = 10\\sin\\omega t\\), \\(y_2 = 10\\sqrt{2}\\sin(\\omega t + 45^\\circ)\\), \\(y_3 = 20\\sin(\\omega t - 30^\\circ)\\).<br>(d) \\(i_1 = 80\\sin\\omega t\\), \\(i_2 = 40\\sqrt{2}\\sin(\\omega t - 45^\\circ)\\), \\(i_3 = 100\\sin(\\omega t + 53^\\circ)\\), \\(i_4 = 100\\sin(\\omega t + 127^\\circ)\\).</p>`,
      diagram: {
        caption: '4-harmonic superposition phasor decomposition (Book pp. 198–199)',
        page: 204,
        kind: 'question',
        box: [520, 15, 920, 485]
      },
      answer: `(a) 10√3 sin(ωt+30°); (b) 5 sin(ωt+53°); (c) (20+10√3)sinωt; (d) 120√2 sin(ωt+45°)`,
      solutionHtml: `<p>(c) \\(x\\)-components: \\(10 + 10 + 20\\cos 30^\\circ = 20 + 10\\sqrt{3}\\); \\(y\\)-components: \\(+10 - 20\\sin 30^\\circ = 0 \\implies y_{\\text{net}} = (20+10\\sqrt{3})\\sin\\omega t\\).<br>(d) Resolve all four onto \\(x\\) (\\(\\sin\\omega t\\)) and \\(y\\) (\\(\\cos\\omega t\\)): \\(\\Sigma_x = 80 + 40 + 60 - 60 = 120\\), \\(\\Sigma_y = -40 + 80 + 80 = 120 \\implies i_{\\text{net}} = 120\\sqrt{2}\\sin(\\omega t + 45^\\circ)\\).</p>`
    },
    {
      qNo: 4,
      tag: 'Q.',
      questionHtml: `<p>Single & two-element AC drills (Book pp. 200–202):<br>1. Across \\(R=5\\Omega\\) with \\(i=10\\sin\\omega t\\), find \\(V_R\\); across \\(X_C=5\\Omega\\) with \\(i=10\\sin\\omega t\\), find \\(V_C\\).<br>2. Series \\(R=3\\Omega, X_C=4\\Omega\\) carrying \\(i=10\\sin\\omega t\\): find \\(V_R, V_C, V_{AB}\\).<br>3. Conduction RMS current is \\(6.6\\,\\mu\\text{A}\\) across \\(220\\,\\text{V}\\) at \\(\\omega=600\\,\\text{rad/s}\\) through a capacitor. Find \\(C\\).<br>4. Across \\(X_C=20\\Omega\\) with \\(E=100\\sin\\omega t\\): find \\(E_{\\max}, E_{\\text{rms}}, i_{\\max}, i_{\\text{rms}}, i(t)\\).<br>5. Pure \\(50.0\\,\\text{mH}\\) inductor across \\(220\\,\\text{V}, 50\\,\\text{Hz}\\): find \\(X_L\\) and \\(I_{\\text{rms}}\\).<br>6. Series \\(R=4\\Omega, X_C=3\\Omega\\): (a) driven by \\(i=10\\sin\\omega t\\) (find \\(Z, E_{\\max}, E(t)\\)), (b) driven by \\(E=10\\sin\\omega t\\) (find \\(Z, E_{\\text{rms}}, i_{\\max}, i_{\\text{rms}}, \\cos\\alpha, i(t), V_R, V_C\\)).</p>`,
      diagram: {
        caption: 'Pure element and series RC / RL drills (Book pp. 200–203)',
        page: 207,
        kind: 'question',
        box: [500, 545, 920, 975]
      },
      answer: `1. 50sinωt, 50sin(ωt−90°); 2. 50sin(ωt−53°); 3. 50 pF; 5. 15.7 Ω, 14.01 A; 6(b) Z=5Ω, pf=4/5, i=2sin(ωt+37°)`,
      solutionHtml: `<p>2. \\(V_R = 30\\sin\\omega t\\), \\(V_C = 40\\sin(\\omega t - 90^\\circ)\\), so \\(V_{\\text{net}} = 50\\sin(\\omega t - 53^\\circ)\\).<br>3. \\(C = \\frac{6.6\\times 10^{-6}}{220\\times 600} = 50\\,\\text{pF}\\).<br>5. \\(X_L = 2\\pi(50)(0.05) = 15.7\\,\\Omega\\), \\(I_{\\text{rms}} = 220/15.7 = 14.01\\,\\text{A}\\).<br>6(b). \\(Z = 5\\,\\Omega\\), \\(\\cos\\alpha = 4/5\\), current leads by \\(37^\\circ\\): \\(i = 2\\sin(\\omega t + 37^\\circ)\\), \\(V_R = 8\\sin(\\omega t + 37^\\circ)\\), \\(V_C = 6\\sin(\\omega t - 53^\\circ)\\).</p>`
    },
    {
      qNo: 5,
      tag: 'Q.',
      questionHtml: `<p>1. Series RLC with \\(R=6\\Omega, X_L=10\\Omega, X_C=2\\Omega\\) carrying \\(i=10\\sin\\omega t\\): find \\(V_R, V_L, V_C, E(t)\\).<br>2. Series RC with \\(R=4\\Omega, C=\\frac{1}{300\\pi}\\,\\text{F}\\) across \\(100\\,\\text{V}, 50\\,\\text{Hz}\\): find \\(Z, i_{\\text{rms}}\\), and \\(E(t)\\).<br>3. Series LCR with \\(R=100\\Omega\\) across \\(200\\,\\text{V}, 300\\,\\text{rad/s}\\). Removing \\(C\\) makes current lag by \\(60^\\circ\\); removing \\(L\\) makes current lead by \\(60^\\circ\\). Find current and power in full LCR circuit.</p>`,
      diagram: {
        caption: 'Series RLC phasor & LCR 60° symmetry problem (Book pp. 203–205)',
        page: 208,
        kind: 'question',
        box: [50, 505, 455, 960]
      },
      answer: `1. E = 100 sin(ωt + 53°); 2. Z = 5 Ω, i_rms = 20 A; 3. 2 A, 400 W`,
      solutionHtml: `<p>1. \\(V_L - V_C = 100 - 20 = 80\\), \\(V_R = 60 \\implies E = 100\\sin(\\omega t + 53^\\circ)\\).<br>2. \\(X_C = \\frac{1}{2\\pi(50)/(300\\pi)} = 3\\,\\Omega \\implies Z = 5\\,\\Omega\\), \\(i_{\\text{rms}} = 100/5 = 20\\,\\text{A}\\).<br>3. \\(X_L = R\\tan 60^\\circ = 100\\sqrt{3}\\,\\Omega\\) and \\(X_C = R\\tan 60^\\circ = 100\\sqrt{3}\\,\\Omega \\implies Z = R = 100\\,\\Omega\\), so \\(I = 200/100 = 2\\,\\text{A}\\) and \\(P = I^2R = 400\\,\\text{W}\\).</p>`
    },
    {
      qNo: 6,
      tag: 'SSSQ',
      questionHtml: `<p>1. In the circuit shown, \\(X_{L_1} = X_C\\) (resonance pair) in series with a second inductor \\(L_2 = 1/\\pi\\,\\text{H}\\) and \\(R = 80\\,\\Omega\\) across a \\(30\\,\\text{Hz}\\) AC source; ammeter reads \\(1\\,\\text{A}\\). Find source voltage.<br>2. FM radio receiver series LCR with \\(L = 1\\,\\mu\\text{H}, R = 100\\,\\Omega, C = 2\\,\\text{pF}\\), induced EMF amplitude \\(10\\,\\mu\\text{V}\\). Find (a) tuning frequency \\(f_0\\), (b) RMS current, (c) Q-factor.<br>3. Series LCR (\\(R = 120\\,\\Omega\\)) driven at \\(4\\times 10^5\\,\\text{rad/s}\\) has \\(V_R = 60\\,\\text{V}, V_L = 40\\,\\text{V}, V_C = 40\\,\\text{V}\\). At what angular frequency will current lag source voltage by \\(\\pi/4\\)?</p>`,
      diagram: {
        caption: 'Resonance L₂ circuit, FM receiver & quadratic ω problem (Book p. 207)',
        page: 212,
        kind: 'question',
        box: [50, 35, 920, 965]
      },
      answer: `1. 100 V; 2. 112.5 MHz, 70.7 nA, Q = 7.07; 3. ω = 8 × 10⁵ rad/s`,
      solutionHtml: `<p>1. Since \\(X_{L_1}=X_C\\), their voltages cancel; \\(V_{L_2} = 1\\cdot 2\\pi(30)(1/\\pi) = 60\\,\\text{V}\\), \\(V_R = 80\\,\\text{V} \\implies V = \\sqrt{80^2+60^2} = 100\\,\\text{V}\\).<br>2. \\(f_0 = \\frac{1}{2\\pi\\sqrt{10^{-6}\\cdot 2\\times 10^{-12}}} = 112.5\\,\\text{MHz}\\); \\(I_{\\text{rms}} = \\frac{10^{-5}/\\sqrt{2}}{100} = 70.7\\,\\text{nA}\\); \\(Q = \\frac{1}{100}\\sqrt{10^{-6}/(2\\times 10^{-12})} = 7.07\\).<br>3. At resonance, \\(I = 60/120 = 0.5\\,\\text{A} \\implies L = 0.2\\,\\text{mH}, C = 31.25\\,\\text{nF}\\). Solving \\(\\omega L - \\frac{1}{\\omega C} = R\\tan(\\pi/4) = 120\\) yields \\(\\omega = 8\\times 10^5\\,\\text{rad/s}\\).</p>`
    },
    {
      qNo: 7,
      tag: 'Q.',
      questionHtml: `<p>1. A circuit across \\(220\\,\\text{V}, 50\\,\\text{Hz}\\) has capacitor \\(X_C=40\\,\\Omega\\), resistor \\(R=40\\,\\Omega\\), and real inductor (\\(X_L=100\\,\\Omega, r=40\\,\\Omega\\)) in series. Find power factor.<br>2. A coil draws \\(4\\,\\text{A}\\) from \\(12\\,\\text{V}\\) DC and \\(2.4\\,\\text{A}\\) from \\(12\\,\\text{V}, 50\\,\\text{rad/s}\\) AC. Find coil inductance \\(L\\) and power dissipated when a \\(2500\\,\\mu\\text{F}\\) capacitor is connected in series.</p>`,
      diagram: {
        caption: 'Power factor & DC+AC coil impedance problems (Book pp. 207–208)',
        page: 212,
        kind: 'question',
        box: [545, 515, 920, 965]
      },
      answer: `1. pf = 0.8; 2. L = 0.08 H, P = 17.28 W`,
      solutionHtml: `<p>1. \\(R_{\\text{net}} = 40 + 40 = 80\\,\\Omega\\), \\(X_L - X_C = 60\\,\\Omega \\implies Z = 100\\,\\Omega\\), \\(\\cos\\phi = 80/100 = 0.8\\).<br>2. From DC: \\(R = 12/4 = 3\\,\\Omega\\). From AC: \\(Z = 12/2.4 = 5\\,\\Omega \\implies X_L = \\sqrt{5^2-3^2} = 4\\,\\Omega \\implies L = 4/50 = 0.08\\,\\text{H}\\). With \\(C=2500\\,\\mu\\text{F}\\), \\(X_C = 8\\,\\Omega \\implies Z = \\sqrt{3^2+(4-8)^2} = 5\\,\\Omega \\implies P = (12/5)^2\\cdot 3 = 17.28\\,\\text{W}\\).</p>`
    },
    {
      qNo: 8,
      tag: 'Q.',
      questionHtml: `<p>1. Parallel RLC circuit with \\(R = 4.5\\,\\Omega, X_L = 6\\,\\Omega, X_C = 3\\,\\Omega\\) across \\(E = 18\\sin\\omega t\\): find \\(i_{\\text{net}}(t)\\) and \\(Z\\).<br>2. Parallel branches across \\(E = E_0\\sin\\omega t\\): Branch 1 has pure capacitor \\(X_C\\) (current \\(i_1\\)); Branch 2 has series \\(R, X_L\\) (current \\(i_2\\)). Find the phase difference between \\(i_1\\) and \\(i_2\\).</p>`,
      diagram: {
        caption: 'Parallel RLC & R-L || C branch phase difference (Book pp. 208–209)',
        page: 213,
        kind: 'question',
        box: [735, 545, 915, 975]
      },
      answer: `1. i_net = 5 sin(ωt + 37°), Z = 18/5 Ω; 2. Phase diff = 90° + tan⁻¹(X_L / R)`,
      solutionHtml: `<p>1. \\(i_R = 4\\sin\\omega t\\), \\(i_L = 3\\sin(\\omega t - 90^\\circ)\\), \\(i_C = 6\\sin(\\omega t + 90^\\circ)\\). By Ayushi method: \\(i_{\\text{net}} = 5\\sin(\\omega t + 37^\\circ)\\), \\(Z = 18/5 = 3.6\\,\\Omega\\).<br>2. \\(i_1\\) leads \\(E\\) by \\(90^\\circ\\), while \\(i_2\\) lags \\(E\\) by \\(\\alpha = \\tan^{-1}(X_L/R)\\), so phase difference \\(= 90^\\circ + \\alpha\\) (or \\(\\alpha - 90^\\circ\\) depending on subtraction order).</p>`
    },
    {
      qNo: 9,
      tag: 'Q.',
      questionHtml: `<p>1. A step-up transformer converts \\(220\\,\\text{V}\\) to \\(11\\,\\text{kV}\\) transmitting \\(4.4\\,\\text{kW}\\) power (\\(N_p = 1000\\)). Find secondary current.<br>2. A \\(25\\,\\mu\\text{F}\\) capacitor charged to \\(300\\,\\text{V}\\) is connected across a \\(10\\,\\text{mH}\\) ideal inductor. Find (a) oscillation frequency, (b) capacitor voltage, current magnitude, electric energy \\(U_C\\), and magnetic energy \\(U_L\\) at \\(t = 1.2\\,\\text{ms}\\).</p>`,
      diagram: {
        caption: 'Transformer step-up & LC oscillation numerical (Book pp. 209, 211)',
        page: 216,
        kind: 'question',
        box: [55, 515, 895, 965]
      },
      answer: `1. 0.4 A; 2. f = 10³/π Hz, V_C = 221.2 V, |i| = 10.13 A, U_C = 0.612 J, U_L = 0.513 J`,
      solutionHtml: `<p>1. \\(I_s = P_s / V_s = 4400 / 11000 = 0.4\\,\\text{A}\\).<br>2. \\(f = \\frac{1}{2\\pi\\sqrt{10^{-2}\\cdot 25\\times 10^{-6}}} = \\frac{10^3}{\\pi}\\,\\text{Hz}\\); \\(q_0 = 7.5\\times 10^{-3}\\,\\text{C}\\); at \\(t=1.2\\,\\text{ms}\\), \\(q = 5.53\\times 10^{-3}\\,\\text{C} \\implies V_C = 221.2\\,\\text{V}\\), \\(|i| = 10.13\\,\\text{A}\\). Total initial energy \\(U_{\\max} = 1.125\\,\\text{J}\\), \\(U_C = 0.612\\,\\text{J} \\implies U_L = 0.513\\,\\text{J}\\).</p>`
    },
    {
      qNo: 10,
      tag: 'Q.',
      questionHtml: `<p>JEE Adv & 2024 Mains PYQ Set (Book pp. 212–214):<br>1. (JEE Adv 2017) Series \\(L = 1\\,\\mu\\text{H}, C = 1\\,\\mu\\text{F}, R = 1\\,\\text{k}\\Omega\\) with \\(V = V_0\\sin\\omega t\\): identify correct statements.<br>2. (JEE Main 08 Apr 2024 S2) Coil of negligible \\(R\\) in series with \\(90\\,\\Omega\\) across \\(120\\,\\text{V}, 60\\,\\text{Hz}\\); voltmeter across resistor reads \\(36\\,\\text{V}\\). Find \\(L\\).<br>3. (06 Apr 2024 S1) Coil draws \\(5\\,\\text{A}\\) at \\(100\\,\\text{V}\\) DC, and has \\(X_L = 20\\sqrt{3}\\,\\Omega\\) across \\(200\\,\\text{V}\\) peak AC. Find power dissipated.<br>4. (05 Apr 2024 S1) Series LCR (\\(L=1\\,\\text{H}, R=300\\,\\Omega, C=20\\,\\mu\\text{F}, V=50\\sqrt{2}\\sin 100t\\)): find RMS PD across capacitor.<br>5. (29 Jan 2024 S2) \\(V = 100\\sin(100t)\\,\\text{V}\\) and \\(I = 100\\sin(100t + \\pi/3)\\,\\text{mA}\\): find average power.<br>6. (27 Jan 2024 S2) Series LCR (\\(L=\\frac{100}{\\pi}\\,\\text{mH}, C=\\frac{10^{-3}}{\\pi}\\,\\text{F}, R=10\\,\\Omega, 220\\,\\text{V}, 50\\,\\text{Hz}\\)): find power factor.<br>7. (27 Jan 2024 S2) Transformer turns ratio \\(10:1\\) across \\(230\\,\\text{V}\\), load \\(R_L = 46\\,\\Omega\\): find power consumed.</p>`,
      diagram: {
        caption: 'JEE Main 2024 & JEE Adv 2017 PYQs (Book pp. 212–213)',
        page: 218,
        kind: 'question',
        box: [50, 35, 920, 965]
      },
      answer: `1. (a,b) at ω→0 I→0 & ω_r independent of R; 2. 0.76 H; 3. 250 W; 4. 50 V; 5. 2.5 W; 6. pf = 1; 7. 11.5 W`,
      solutionHtml: `<p>1. At \\(\\omega\\to 0, X_C\\to\\infty \\implies I\\to 0\\); resonance \\(\\omega_r = 10^6\\,\\text{rad/s}\\) is independent of \\(R\\); above \\(10^6\\), \\(X_L > X_C\\) (inductive).<br>2. \\(V_L = \\sqrt{120^2-36^2} = 114.5\\,\\text{V}\\), \\(I = 36/90 = 0.4\\,\\text{A} \\implies X_L = 286.2\\,\\Omega \\implies L = 0.76\\,\\text{H}\\).<br>3. \\(R=20\\,\\Omega, Z=40\\,\\Omega \\implies P = (200/\\sqrt{2})^2 \\frac{20}{40^2} = 250\\,\\text{W}\\).<br>4. \\(X_L = 100, X_C = 500, R = 300 \\implies Z = 500\\,\\Omega, i_{\\text{rms}} = 0.1\\,\\text{A} \\implies V_C = 50\\,\\text{V}\\).<br>5. \\(P = \\frac{100}{\\sqrt{2}}\\frac{0.1}{\\sqrt{2}}\\cos 60^\\circ = 2.5\\,\\text{W}\\).<br>6. \\(X_L = X_C = 10\\,\\Omega \\implies Z = R \\implies \\cos\\alpha = 1\\).<br>7. \\(V_2 = 23\\,\\text{V} \\implies P = 23^2/46 = 11.5\\,\\text{W}\\).</p>`
    },
    {
      qNo: 11,
      tag: 'Q.',
      questionHtml: `<p>Additional AC practice set (Book p. 214):<br>1. \\(X_L=50\\,\\Omega, X_C=40\\,\\Omega, V=40\\sin 100\\pi t\\): find \\(I_{\\text{rms}}\\).<br>2. Series RL with \\(V_R=60\\,\\text{V}\\) across \\(100\\sqrt{2}\\sin\\omega t\\): find \\(V_L\\).<br>3. Series RC (\\(6\\Omega, 8\\Omega\\)) across \\(V=20\\sin\\omega t\\): find \\(Z, I_{\\text{rms}}\\).<br>4. Coil draws \\(2.5\\,\\text{A}\\) on \\(10\\,\\text{V}\\) DC and \\(2\\,\\text{A}\\) on \\(10\\,\\text{V}, 50\\,\\text{Hz}\\) AC: find \\(X_L\\).<br>5. Across \\(220\\,\\text{V}\\) AC, device \\(X\\) draws \\(0.5\\,\\text{A}\\) in phase, device \\(Y\\) draws \\(0.5\\,\\text{A}\\) leading by \\(\\pi/2\\). Identify \\(X, Y\\) and find current when connected in series.<br>6. Series LCR with \\(R=300\\,\\Omega, C=20\\,\\mu\\text{F}, L=1\\,\\text{H}, E_{\\text{rms}}=50\\,\\text{V}, f=50/\\pi\\,\\text{Hz}\\): find \\(I_{\\text{rms}}\\).</p>`,
      diagram: {
        caption: 'AC numerical set p. 214',
        page: 219,
        kind: 'question',
        box: [50, 145, 920, 975]
      },
      answer: `1. 2√2 A; 2. 80 V; 3. 10 Ω, √2 A; 4. 3 Ω; 5. X=R, Y=C, 0.35 A; 6. 0.1 A`,
      solutionHtml: `<p>1. \\(Z=10\\,\\Omega, I_{\\text{rms}} = (40/10)/\\sqrt{2} = 2\\sqrt{2}\\,\\text{A}\\).<br>2. \\(V_L = \\sqrt{100^2 - 60^2} = 80\\,\\text{V}\\).<br>3. \\(Z=10\\,\\Omega, I_{\\text{rms}} = \\sqrt{2}\\,\\text{A}\\).<br>4. \\(R=4\\,\\Omega, Z=5\\,\\Omega \\implies X_L = 3\\,\\Omega\\).<br>5. \\(R = X_C = 440\\,\\Omega\\); in series \\(Z = 440\\sqrt{2}\\,\\Omega \\implies I = 0.35\\,\\text{A}\\).<br>6. \\(\\omega = 100\\,\\text{rad/s}\\): \\(X_L = 100\\,\\Omega, X_C = 500\\,\\Omega \\implies Z = 500\\,\\Omega \\implies I_{\\text{rms}} = 0.1\\,\\text{A}\\).</p>`
    },
    {
      qNo: 12,
      tag: 'Q.',
      syllabusTag: 'Removed from Mains 2025',
      questionHtml: `<p><strong>Damped Oscillation Problems (Removed from JEE Mains 2025, Book pp. 216–217):</strong><br>1. Amplitude decreases to \\(0.9\\) times in \\(5\\,\\text{s}\\). What fraction remains after another \\(10\\,\\text{s}\\) (total \\(15\\,\\text{s}\\))?<br>2. \\(x = e^{-0.1 t}\\cos(10\\pi t + \\phi)\\): find time when amplitude drops to half.<br>3. Frequency \\(= 5\\,\\text{Hz}\\); amplitude halves every 10 oscillations. Time to drop to \\(1/1000\\) of initial amplitude?<br>4. Pendulum (\\(T=1\\,\\text{s}\\)) energy is \\(45\\,\\text{J}\\) and drops to \\(15\\,\\text{J}\\) after 15 oscillations. Find damping constant \\(r\\).<br>5. Given two \\(x\\)-\\(t\\) decay envelopes with initial slope angles \\(\\theta_1 > \\theta_2\\), which has the higher Q-factor?</p>`,
      diagram: {
        caption: 'Damped oscillator amplitude & energy decay problems (Book pp. 216–217)',
        page: 221,
        kind: 'question',
        box: [225, 135, 815, 960]
      },
      answer: `1. 0.729 A₀; 2. 6.9 s; 3. 20 s; 4. ln(3)/30; 5. Curve (a) with smaller r`,
      solutionHtml: `<p>1. \\(e^{-5r} = 0.9 \\implies A(15) = A_0(e^{-5r})^3 = (0.9)^3 A_0 = 0.729 A_0\\).<br>2. \\(e^{-0.1t} = 0.5 \\implies t = \\frac{\\ln 2}{0.1} \\approx 6.9\\,\\text{s}\\).<br>3. \\(10\\) oscillations \\(= 2\\,\\text{s} \\implies r = \\frac{\\ln 2}{2}\\). For \\(A_0/1000\\), \\(t = \\frac{3\\ln 10}{(\\ln 2)/2} = 20\\,\\text{s}\\).<br>4. \\(15 = 45 e^{-2r(15)} \\implies r = \\frac{\\ln 3}{30}\\).<br>5. Slower decay (smaller \\(r_1 < r_2\\), larger angle with vertical \\(\\theta_1 > \\theta_2\\)) preserves energy longer and has higher \\(Q\\).</p>`
    },
    {
      qNo: 13,
      tag: 'Q.',
      questionHtml: `<p>Phase-shift practice drills for pure \\(L\\), series \\(RL\\), and series \\(RC\\) (Book pp. 201–203):<br>1. Across \\(X_L = 2\\,\\Omega\\) with \\(E = 10\\sin\\omega t\\): find \\(i(t)\\).<br>2. Across \\(X_L = 4\\,\\Omega\\) with \\(i = 10\\sin\\omega t\\): find \\(V_L(t)\\).<br>3. Across \\(X_L = 5\\,\\Omega\\) with \\(i = 10\\sin(\\omega t + 30^\\circ)\\): find \\(E(t)\\).<br>4. Series \\(R = 6\\,\\Omega, X_L = 8\\,\\Omega\\) with \\(i = 10\\sin\\omega t\\): find \\(V_R, V_L, V_R + V_L\\).<br>5. Series \\(R = 8\\,\\Omega, X_C = 6\\,\\Omega\\) with \\(i = 10\\sin\\omega t\\): find \\(V_R, V_C, V_{\\text{net}}\\).<br>6. Series \\(R = 8\\,\\Omega, X_L = 6\\,\\Omega\\) with \\(i = 10\\sin\\omega t\\): find \\(E_R, E_L, E_{\\text{net}}\\).</p>`,
      diagram: {
        caption: 'Pure inductor & 3-4-5 RL/RC phase-shift drills (Book pp. 202–203)',
        page: 207,
        kind: 'question',
        box: [45, 15, 495, 495]
      },
      answer: `1. 5 sin(ωt−90°); 2. 40 sin(ωt+90°); 3. 50 sin(ωt+120°); 4. 100 sin(ωt+53°); 5. V_R=80sinωt, V_C=60sin(ωt−90°); 6. 100 sin(ωt+37°)` ,
      solutionHtml: `<p>1. \\(i_{\\max} = 10/2 = 5\\,\\text{A}\\), current lags \\(V_L\\) by \\(90^\\circ \\implies i = 5\\sin(\\omega t - 90^\\circ)\\).<br>2. \\(V_L\\) leads \\(i\\) by \\(90^\\circ \\implies V_L = 40\\sin(\\omega t + 90^\\circ)\\).<br>3. \\(E = 50\\sin(\\omega t + 30^\\circ + 90^\\circ) = 50\\sin(\\omega t + 120^\\circ)\\).<br>4. \\(V_R = 60\\sin\\omega t\\), \\(V_L = 80\\sin(\\omega t + 90^\\circ) \\implies V_{\\text{net}} = 100\\sin(\\omega t + 53^\\circ)\\).<br>5. \\(V_R = 80\\sin\\omega t\\), \\(V_C = 60\\sin(\\omega t - 90^\\circ) \\implies V_{\\text{net}} = 100\\sin(\\omega t - 37^\\circ)\\).<br>6. \\(E_R = 80\\sin\\omega t\\), \\(E_L = 60\\sin(\\omega t + 90^\\circ) \\implies E = 100\\sin(\\omega t + 37^\\circ)\\).</p>`
    }
  ],
  mnemonics: [
    {
      title: '#SKC — Maths Ka Dimaag ON, Physics Ka OFF',
      trick: 'AC chapter mein physics kam, maths aur vectors/integration zyada hai! Har average aur RMS integral pehle khud rough copy par integrate karna.',
      mapping: 'Integrals and vector phasors solve 90% of AC waveforms accurately without memorization errors.',
      pageRef: 200,
      memeDiagram: {
        caption: 'Chapter 6 intro & rough copy integration tip (Book pp. 195–196)',
        page: 200,
        kind: 'meme',
        box: [95, 10, 215, 445]
      }
    },
    {
      title: '#SKC — Ayushi Method (Phasor = Vector Addition)',
      trick: 'Ye vector nahi hai, par mathematically vector ki tarah solve kar sakte hain! (+sin ωt along +x, +cos ωt along +y). Bas amplitude ko angle ke saath xy-axis par banao aur resultant nikaal do!',
      mapping: 'Converts trigonometric superpositions and multi-branch AC currents into 2D vector component sums.',
      pageRef: 204,
      memeDiagram: {
        caption: '#SKC Ayushi Method blue heart + Saleem Sir (Book p. 199)',
        page: 204,
        kind: 'meme',
        box: [225, 10, 505, 405]
      }
    },
    {
      title: '#SKC — CIA (Capacitor Mein Current Aage, Inductor Mein V_L Aage)',
      trick: 'Capacitor mein i 90° aage hota hai V से (CIA)! Inductor mein V_L 90° aage hota hai i se — galti se bhi mat bhoolna! Aur Parallel circuit toh lallu hai: sabke across ΔV = E same!',
      mapping: 'Fixes every RC, RL, RLC, and parallel branch phasor orientation instantly.',
      pageRef: 204,
      memeDiagram: {
        caption: '#SKC CIA tip & parallel circuit heart (Book pp. 199, 201, 208)',
        page: 204,
        kind: 'meme',
        box: [515, 675, 655, 975]
      }
    },
    {
      title: '#SKC — LC Oscillation: Nahi! Sachi Mein Nahi Manta (SHM Analogy)',
      trick: 'LC padhne se pehle SHM revise karke aao tabhi maza aayega — seedha x→q, m→L, k→1/C substitute karo aur har LC sawaal ban jayega!',
      mapping: 'Direct SHM-to-LC dictionary for frequency, charge, current, and energy exchange.',
      pageRef: 216,
      memeDiagram: {
        caption: 'Akshay Kumar meme + SHM-LC advice (Book p. 211)',
        page: 216,
        kind: 'meme',
        box: [715, 25, 915, 465]
      }
    },
    {
      title: '#SKC — Power Factor vs Quality Factor (Omfoo Trap)',
      trick: 'Bhai ye dono alag-alag hain, confuse mat ho jaana! Power Factor = cos α = R/Z; Quality Factor = X_L/R = X_C/R = (1/R)√(L/C)!',
      mapping: 'Avoids swapping \\(R/Z\\) and \\(X_L/R\\) in resonance MCQs.',
      pageRef: 211,
      memeDiagram: {
        caption: 'Omfoo meme box: Power Factor vs Quality Factor (Book p. 206)',
        page: 211,
        kind: 'meme',
        box: [560, 575, 690, 990]
      }
    },
    {
      title: '#SKC — Hot-Wire Ammeter/Voltmeter (DC Meter = 0 Trap)',
      trick: 'In AC circuit agar main DC voltmeter ya DC ammeter use karoon to reading ZERO hogi! RMS measure karne ke liye Hot-Wire Ammeter / Voltmeter use hota hai (thermal expansion & heat transfer: H ∝ I_rms²).',
      mapping: 'Moving-coil DC meters measure average (\\(\\langle i\\rangle = 0\\) over full AC cycle), whereas hot-wire meters measure RMS.',
      pageRef: 202,
      memeDiagram: {
        caption: '#SKC Hot-Wire Meter blue heart + Saleem Sir (Book p. 197)',
        page: 202,
        kind: 'meme',
        box: [670, 20, 925, 455]
      }
    }
  ],
  importantPoints: [
    {
      title: 'Full-Cycle Average Identities & RMS Source Rule',
      category: 'Kaam Ka Dabba',
      detailHtml: `<p>Over one full cycle: \\(\\langle\\sin\\omega t\\rangle = \\langle\\cos\\omega t\\rangle = 0\\) and \\(\\langle\\sin^2\\omega t\\rangle = \\langle\\cos^2\\omega t\\rangle = \\frac{1}{2}\\). Note that AC meters always read RMS values (\\(220\\,\\text{V}, 50\\,\\text{Hz}\\) means \\(E_{\\text{rms}} = 220\\,\\text{V}\\), \\(E_{\\max} = 220\\sqrt{2}\\,\\text{V}\\)).</p>`,
      diagram: {
        caption: '#काम का डब्बा full-cycle averages (Book p. 197)',
        page: 202,
        kind: 'dabba',
        box: [165, 315, 275, 445]
      }
    },
    {
      title: 'Series RC, RL & RLC Master Summary Box',
      category: 'Kaam Ka Dabba',
      detailHtml: `<p>Impedance \\(Z = \\sqrt{R^2 + (X_L - X_C)^2}\\), \\(i_{\\text{rms}} = E_{\\text{rms}}/Z\\), \\(\\tan\\alpha = (X_L - X_C)/R\\), \\(\\cos\\alpha = R/Z\\). Warning: never divide instantaneous values \\(E(t)/X\\) for \\(L\\) or \\(C\\) because phases differ!</p>`,
      diagram: {
        caption: 'RLC Summary #काम का डब्बा (Book p. 204)',
        page: 209,
        kind: 'dabba',
        box: [410, 155, 920, 535]
      }
    },
    {
      title: 'Resonance & Transformer 100% Efficiency #काम का डब्बा',
      category: 'Formula',
      detailHtml: `<p>At resonance (\\(X_L = X_C\\)): \\(Z_{\\min} = R\\), \\(\\cos\\alpha = 1\\), wattless current \\(= 0\\), voltage across \\(L+C = 0\\). For ideal transformer: \\(V_{\\text{out}}/V_{\\text{in}} = N_{\\text{out}}/N_{\\text{in}} = i_{\\text{in}}/i_{\\text{out}}\\) (\\(V \\propto N \\propto 1/i\\)).</p>`,
      diagram: {
        caption: 'Transformer #काम का डब्बा (Book p. 209)',
        page: 214,
        kind: 'dabba',
        box: [495, 515, 690, 915]
      }
    },
    {
      title: 'AC Calculation Trap Warning',
      category: 'Trap',
      detailHtml: `<p><em>"In sawaalon ko halke mein mat lena — AC mein physics aasaan hoti hai par calculation aksar tough poochhi jaati hai!"</em> Also never confuse instantaneous \\(i(t)\\) with peak/RMS ratios or swap Power Factor with Quality Factor.</p>`,
      diagram: {
        caption: 'Saleem Sir calculation warning meme (Book p. 208)',
        page: 213,
        kind: 'meme',
        box: [500, 175, 695, 495]
      }
    },
    {
      title: 'Damped Oscillations Syllabus Note',
      category: 'Syllabus',
      syllabusTag: 'Removed from Mains 2025',
      detailHtml: `<p>Damped harmonic oscillation (\\(A = A_0 e^{-rt}\\), relaxation time \\(1/r = 2m/b\\), logarithmic decrement \\(\\lambda = rT\\), quality factor \\(Q = \\pi/rT\\)) is marked <strong>Removed from JEE Mains 2025</strong> in the book.</p>`,
      diagram: {
        caption: 'Damping summary box (Book p. 217)',
        page: 222,
        kind: 'dabba',
        box: [475, 510, 885, 920]
      }
    }
  ]
};
