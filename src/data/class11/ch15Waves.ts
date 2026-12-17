import { Chapter } from '../../types/book';

export const ch15Waves: Chapter = {
  id: 'ch15-waves',
  number: 15,
  title: 'Waves & Sound',
  bookPageRange: 'pp. 363–396',
  pdfPageStart: 97,
  notes: [
    {
      heading: '1. Travelling Waves, Wave Speed & Power Transfer',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>General Progressive Wave Equation:</strong> \\(y = A\\sin(\\omega t \\mp kx + \\phi)\\), where \\(k = \\dfrac{2\\pi}{\\lambda}\\), \\(\\omega = \\dfrac{2\\pi}{T} = 2\\pi f\\).</li>
          <li><strong>Wave Speed vs Particle Velocity:</strong>
            $$v_w = \\frac{\\omega}{k} = \\frac{\\text{Coeff. of }t}{\\text{Coeff. of }x}, \\qquad v_p = \\frac{\\partial y}{\\partial t} = -v_w\\left(\\frac{\\partial y}{\\partial x}\\right) = -v_w(\\text{Slope})$$
            Opposite signs of \\(\\omega t\\) and \\(kx\\) \\(\\implies +x\\) direction; same signs \\(\\implies -x\\) direction.
          </li>
          <li><strong>Speed of Transverse Wave on String:</strong> \\(v_w = \\sqrt{\\dfrac{T}{\\mu}} = \\sqrt{\\dfrac{T}{\\rho A}}\\).</li>
          <li><strong>Power &amp; Intensity:</strong>
            $$\\langle P\\rangle = \\frac{1}{2}\\mu A^2\\omega^2 v_w, \\qquad \\langle I\\rangle = \\frac{1}{2}\\rho S_0^2\\omega^2 v_w = \\frac{\\Delta P_0^2}{2\\rho v_w}$$
          </li>
          <li><strong>Reflection &amp; Transmission at Boundary:</strong>
            $$A_r = \\left(\\frac{v_2 - v_1}{v_2 + v_1}\\right)A_i, \\qquad A_t = \\left(\\frac{2v_2}{v_2 + v_1}\\right)A_i$$
            Rare to denser (\\(v_2 < v_1\\)): reflected wave is inverted (\\(\\pi\\) phase change); fixed end \\(A_r = -A_i\\); free end \\(A_r = +A_i\\).
          </li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Wave vs Particle Velocity & String Wave Speed (PDF p. 100)',
          page: 100,
          box: [10, 10, 960, 985],
          kind: 'theory',
        },
        {
          caption: 'Power Transfer & Reflection/Transmission Formulas (PDF p. 102, 104)',
          page: 104,
          box: [10, 505, 700, 985],
          kind: 'theory',
        },
      ],
    },
    {
      heading: '2. Standing Waves on Strings & Organ Pipes',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Standing Wave Equation:</strong> \\(y_{\\text{net}} = 2A\\sin kx\\cos\\omega t\\) (or \\(2A\\cos kx\\sin\\omega t\\)). Distance between consecutive nodes (or antinodes) \\(= \\lambda/2\\); node to adjacent antinode \\(= \\lambda/4\\). Total energy per loop \\(= \\frac{1}{8}\\mu A^2\\omega^2\\lambda\\).</p>
        <ul>
          <li><strong>String Fixed at Both Ends / Open Organ Pipe (OOP):</strong> All harmonics present (\\(1:2:3:4\\)):
            $$f_n = n\\frac{v}{2L}, \\qquad (n-1)\\text{th overtone} = n\\text{th harmonic}$$
          </li>
          <li><strong>String Fixed at One End / Closed Organ Pipe (COP):</strong> Only odd harmonics present (\\(1:3:5:7\\)):
            $$f = (2n+1)\\frac{v}{4L}, \\qquad n\\text{th overtone} = (2n+1)\\text{th harmonic}$$
          </li>
          <li><strong>End Correction:</strong> \\(x = 0.6r\\). COP effective length \\(L + x\\); OOP effective length \\(L + 2x\\).</li>
          <li><strong>Resonance Column Tube:</strong> \\(L_1 + x = \\frac{\\lambda}{4}\\), \\(L_2 + x = \\frac{3\\lambda}{4} \\implies \\lambda = 2(L_2 - L_1)\\) and \\(x = \\frac{L_2 - 3L_1}{2}\\).</li>
        </ul>
      `,
      tables: [
        {
          headers: ['Pipe / String Mode', 'Both Ends Open / Fixed String', 'One End Closed / Free String'],
          rows: [
            ['Fundamental (0th overtone)', '\\(f_1 = \\dfrac{v}{2L}\\)', '\\(f_1 = \\dfrac{v}{4L}\\)'],
            ['1st Overtone', '\\(f_2 = \\dfrac{2v}{2L}\\) (2nd harm.)', '\\(f_3 = \\dfrac{3v}{4L}\\) (3rd harm.)'],
            ['2nd Overtone', '\\(f_3 = \\dfrac{3v}{2L}\\) (3rd harm.)', '\\(f_5 = \\dfrac{5v}{4L}\\) (5th harm.)'],
            ['3rd Overtone', '\\(f_4 = \\dfrac{4v}{2L}\\) (4th harm.)', '\\(f_7 = \\dfrac{7v}{4L}\\) (7th harm.)'],
          ],
        },
      ],
      diagrams: [
        {
          caption: 'Standing Waves & Kaam Ka Dabba (PDF p. 106, 111)',
          page: 111,
          box: [240, 505, 960, 985],
          kind: 'dabba',
        },
        {
          caption: 'Open vs Closed Organ Pipe Comparison Table (PDF p. 118)',
          page: 118,
          box: [10, 10, 740, 985],
          kind: 'theory',
        },
      ],
    },
    {
      heading: '3. Sound Waves, Beats, Interference & Doppler Effect',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Displacement &amp; Excess Pressure Waves:</strong> \\(S = S_0\\sin(\\omega t - kx + \\phi)\\) and \\(\\Delta P = BS_0 k\\cos(\\omega t - kx + \\phi)\\) differ in phase by \\(\\pi/2\\).</li>
          <li><strong>Speed of Sound (Laplace Correction):</strong>
            $$v_{\\text{sound}} = \\sqrt{\\frac{\\gamma P}{\\rho}} = \\sqrt{\\frac{\\gamma RT}{M}}, \\qquad v_t \\approx v_0 + 0.61\\,t\\text{ m/s}$$
            Pressure at constant \\(T\\) has <em>no effect</em>; humidity increases sound speed.
          </li>
          <li><strong>Loudness (dB):</strong> \\(L = 10\\log_{10}(I/I_0)\\) with \\(I_0 = 10^{-12}\\text{ W/m}^2\\). Point source \\(I \\propto 1/r^2\\); linear source \\(I \\propto 1/r\\).</li>
          <li><strong>Beats:</strong> \\(f_{\\text{beat}} = |f_1 - f_2|\\). Waxing a tuning fork decreases its frequency; filing increases its frequency.</li>
          <li><strong>Interference:</strong> \\(I_{\\text{net}} = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\Delta\\phi\\), where \\(\\Delta\\phi = \\frac{2\\pi}{\\lambda}\\Delta x\\). Maxima: \\(\\Delta x = n\\lambda\\); Minima: \\(\\Delta x = (2n+1)\\frac{\\lambda}{2}\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Sound Speed (Laplace) & String-Sound Comparison (PDF p. 114)',
          page: 114,
          box: [10, 10, 960, 985],
          kind: 'theory',
        },
        {
          caption: 'Interference Formulas & Maxima/Minima Circle Problems (PDF p. 123–124)',
          page: 123,
          box: [120, 505, 860, 985],
          kind: 'dabba',
        },
      ],
    },
    {
      heading: '4. Doppler’s Effect (Removed from JEE Mains / Adv Reference)',
      syllabusTag: 'Removed from Mains 2025',
      contentHtml: `
        <p>Apparent frequency when observer moves with \\(v_o\\) and source with \\(v_s\\) along the line joining them:</p>
        $$f_{\\text{app}} = f_0\\left(\\frac{v \\pm v_o\\cos\\theta_1}{v \\mp v_s\\cos\\theta_2}\\right)$$
        <p>Numerator uses \\(+v_o\\) when observer moves <em>towards</em> source; denominator uses \\(-v_s\\) when source moves <em>towards</em> observer.</p>
      `,
      diagrams: [
        {
          caption: 'Doppler Effect Cases & Velocity Component Rule (PDF p. 126–127)',
          page: 126,
          box: [10, 505, 960, 985],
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
      questionHtml: 'A string of length \\(L\\) and mass \\(m\\) hangs vertically from a ceiling. A transverse pulse starts from the lower end. Find wave speed at distance \\(x\\) from the bottom, its upward acceleration, and total time to reach the top.',
      diagram: {
        caption: 'Pulse travelling up a massive hanging rope (PDF p. 101)',
        page: 101,
        box: [240, 10, 985, 495],
        kind: 'question',
      },
      answer: '\\(v_w = \\sqrt{xg}\\), \\(a = \\dfrac{g}{2}\\) upward, \\(t = 2\\sqrt{\\dfrac{L}{g}}\\)',
      solutionHtml: `
        <p>Tension \\(T(x) = \\frac{m}{L}xg\\), \\(\\mu = \\frac{m}{L}\\), so \\(v_w = \\sqrt{xg}\\). Squaring and differentiating gives \\(2v_w\\frac{dv_w}{dx} = g \\implies a = \\frac{g}{2}\\) constant! Using \\(L = \\frac{1}{2}(g/2)t^2\\) yields \\(t = 2\\sqrt{L/g}\\).</p>
      `,
    },
    {
      qNo: 2,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'In a resonance column tube experiment, the 1st resonating length is \\(40\\text{ cm}\\) and the 2nd resonating length is \\(122\\text{ cm}\\). Find (i) end correction, (ii) diameter of tube, and (iii) 3rd resonating length.',
      diagram: {
        caption: 'Resonance column tube end correction problem (PDF p. 120)',
        page: 120,
        box: [420, 10, 985, 495],
        kind: 'question',
      },
      answer: '(i) \\(x = 1\\text{ cm}\\); (ii) \\(d = \\dfrac{10}{3}\\text{ cm}\\); (iii) \\(l_3 = 204\\text{ cm}\\)',
      solutionHtml: `
        <p>\\(\\frac{\\lambda}{2} = 122 - 40 = 82\\text{ cm} \\implies \\lambda = 164\\text{ cm}\\). From \\(40 + x = \\frac{164}{4} = 41 \\implies x = 1\\text{ cm} = 0.6r \\implies r = \\frac{5}{3}\\text{ cm},\\; d = \\frac{10}{3}\\text{ cm}\\). For 3rd resonance: \\(l_3 + 1 = \\frac{5\\times 164}{4} = 205 \\implies l_3 = 204\\text{ cm}\\).</p>
      `,
    },
    {
      qNo: 3,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'A tuning fork A of frequency \\(100\\text{ Hz}\\) gives \\(6\\) beats/s with fork B. When wax is loaded on B, beat frequency increases. Find the initial frequency of B.',
      diagram: {
        caption: 'Tuning fork wax loading beats tree (PDF p. 120)',
        page: 120,
        box: [620, 505, 985, 985],
        kind: 'question',
      },
      answer: '\\(f_B = 94\\text{ Hz}\\)',
      solutionHtml: `
        <p>Possible \\(f_B = 106\\) or \\(94\\text{ Hz}\\). Waxing lowers \\(f_B\\). If \\(f_B = 106\\), lowering it brings it closer to \\(100\\) (beats would decrease). Since beats increase, \\(f_B\\) must be \\(94\\text{ Hz}\\).</p>
      `,
    },
    {
      qNo: 4,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'Two coherent point sources \\(S_1\\) and \\(S_2\\) are separated by \\(2\\lambda\\) on the x-axis. Find the total number of maxima and minima observed on a large circle surrounding both sources.',
      diagram: {
        caption: 'Circular ring interference maxima/minima counting (PDF p. 124)',
        page: 124,
        box: [200, 505, 985, 985],
        kind: 'question',
      },
      answer: 'No. of maxima \\(= 8\\), No. of minima \\(= 8\\)',
      solutionHtml: `
        <p>Along the line joining \\(S_1 S_2\\), \\(\\Delta x = 2\\lambda\\) (maxima at both ends). Along the perpendicular bisector, \\(\\Delta x = 0\\) (2 maxima). In each of the 4 quadrants, \\(\\Delta x = \\lambda\\) occurs once (4 more maxima), giving \\(2+2+4 = 8\\) maxima, and \\(\\Delta x = 0.5\\lambda, 1.5\\lambda\\) occur twice per quadrant? Wait: 2 per quadrant = 8 minima total.</p>
      `,
    },
  ],
  mnemonics: [
    {
      title: '#SKC: Same Sign vs Opposite Sign Wave Direction',
      trick: 'Agar x aur t ke coefficient ka sign OPPOSITE hai toh wave +x direction me; agar SAME sign hai toh wave -x direction me!',
      mapping: 'Works for any wave f(ax ± bt): simply take v_w = -(coeff of t)/(coeff of x).',
      pageRef: 98,
      memeDiagram: {
        caption: 'Wave direction sign rule & particle vs wave velocity (PDF p. 98, 100)',
        page: 98,
        box: [100, 10, 400, 495],
        kind: 'meme',
      },
    },
    {
      title: '#SKC: Rare-to-Denser Phase Flip',
      trick: 'Jaha v zyada = Rare medium; jaha v kam = Denser medium. Agar wave rare se denser jaye toh A_r < 0 matlab pulse ULTI hokar wapas aayegi (180° phase change)!',
      mapping: 'Transmitted pulse NEVER inverts (A_t always same sign as A_i).',
      pageRef: 104,
    },
    {
      title: '#SKC: S–x Graph Compression vs Rarefaction',
      trick: 'Displacement-position (S–x) graph me: Slope +ve ⇒ Rarefaction (R); Slope -ve ⇒ Compression (C)!',
      mapping: 'Follows directly from excess pressure ΔP = -B(∂S/∂x).',
      pageRef: 113,
    },
  ],
  importantPoints: [
    {
      title: '#काम का डब्बा: Travelling Wave Energy & Power Formulas',
      category: 'Kaam Ka Dabba',
      syllabusTag: 'JEE Main & Adv',
      detailHtml: `
        <p>For a travelling wave \\(y = A\\sin(\\omega t - kx + \\phi)\\), kinetic energy density and potential energy density are equal at every element: \\(dK = dU = \\frac{1}{2}\\mu A^2\\omega^2\\cos^2(\\omega t - kx + \\phi)\\,dx\\). Where slope \\(= 0\\), PE \\(= 0\\).</p>
      `,
      diagram: {
        caption: '#काम का डब्बा — Wave Energy & Power Transfer (PDF p. 102)',
        page: 102,
        box: [420, 505, 985, 985],
        kind: 'dabba',
      },
    },
    {
      title: '#काम का डब्बा: Both End Fix vs One End Free (String & Pipe)',
      category: 'Kaam Ka Dabba',
      syllabusTag: 'JEE Main & Adv',
      detailHtml: `
        <p>Both ends fixed / OOP: \\(f_n = \\frac{nv}{2L}\\), \\(n\\)th harmonic \\(= (n-1)\\)th overtone. One end free / COP: only odd harmonics \\((2n+1)\\frac{v}{4L}\\) exist; 6th harmonic does NOT exist in COP!</p>
      `,
      diagram: {
        caption: 'String & Organ Pipe Harmonics Master Table (PDF p. 111)',
        page: 111,
        box: [240, 505, 960, 985],
        kind: 'dabba',
      },
    },
  ],
};
