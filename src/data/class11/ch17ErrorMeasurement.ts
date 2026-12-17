import { Chapter } from '../../types/book';

export const ch17ErrorMeasurement: Chapter = {
  id: 'ch17-error-measurement',
  number: 17,
  title: 'Error and Measurement',
  bookPageRange: 'pp. 431–450',
  pdfPageStart: 165,
  notes: [
    {
      heading: '1. Significant Figures, Rounding Off & Arithmetic Rules',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Significant Figures Rules:</strong> All non-zero digits and zeros between non-zero digits are significant. Leading zeros (before 1st non-zero digit) are <em>never</em> significant. Trailing zeros are significant <em>only</em> if there is a decimal point (e.g., \\(35000 \\to 2\\), \\(1.020 \\to 4\\)). Unit conversion or scientific notation never changes SF.</li>
          <li><strong>Rounding Off Digit = 5:</strong> If preceding digit is odd, round up (+1); if even, leave unchanged (e.g., \\(14.35 \\to 14.4\\), \\(14.45 \\to 14.4\\)).</li>
          <li><strong>Addition / Subtraction:</strong> Retain as many <em>decimal places</em> as the operand with the least decimal places.</li>
          <li><strong>Multiplication / Division:</strong> Retain as many <em>significant figures</em> as the operand with the least significant figures.</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Significant Figures & Rounding Off Rules (PDF p. 165)',
          page: 165,
          box: [240, 10, 960, 985],
          kind: 'theory',
        },
        {
          caption: 'Arithmetic Significant Figures Practice Tables (PDF p. 167)',
          page: 167,
          box: [80, 10, 960, 495],
          kind: 'dabba',
        },
      ],
    },
    {
      heading: '2. Errors in Measurement & Propagation of Errors',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Mean Value &amp; Absolute Error:</strong> \\(a_m = \\dfrac{\\sum a_i}{n}\\), \\(|\\Delta a_i| = |a_m - a_i|\\), Mean Absolute Error \\(\\Delta\\bar{a}_m = \\dfrac{\\sum|\\Delta a_i|}{n}\\).</li>
          <li><strong>Relative &amp; Percentage Error:</strong> \\(\\text{Relative} = \\dfrac{\\Delta\\bar{a}_m}{a_m}\\), \\(\\%\\text{ error} = \\dfrac{\\Delta\\bar{a}_m}{a_m}\\times 100\\).</li>
          <li><strong>Addition &amp; Subtraction:</strong> Errors ALWAYS add! For \\(Y = A \\pm B\\), \\(\\Delta Y = \\Delta A + \\Delta B\\).</li>
          <li><strong>Power / Product / Quotient:</strong> For \\(Y = \\dfrac{a^p b^q}{c^r}\\):
            $$\\left(\\frac{\\Delta Y}{Y}\\right)_{\\max} = p\\frac{\\Delta a}{a} + q\\frac{\\Delta b}{b} + r\\frac{\\Delta c}{c}$$
          </li>
          <li><strong>Resistors in Parallel &amp; Optical Formulas:</strong> Differentiate directly:
            $$\\frac{\\Delta R_p}{R_p^2} = \\frac{\\Delta R_1}{R_1^2} + \\frac{\\Delta R_2}{R_2^2}, \\qquad \\frac{\\Delta f}{f^2} = \\frac{\\Delta v}{v^2} + \\frac{\\Delta u}{u^2}$$
          </li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Error Definitions & Propagation Formulas (PDF p. 168–169)',
          page: 169,
          box: [10, 10, 960, 985],
          kind: 'theory',
        },
      ],
    },
    {
      heading: '3. Vernier Callipers & Screw Gauge (Micrometer)',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <h4>Vernier Callipers</h4>
        <ul>
          <li><strong>Least Count:</strong> \\(\\text{L.C.} = 1\\text{ MSD} - 1\\text{ VSD}\\). If \\(N\\text{ VSD} = (N-1)\\text{ MSD}\\), then \\(\\text{L.C.} = \\dfrac{1\\text{ MSD}}{N}\\).</li>
          <li><strong>Reading Formula:</strong>
            $$\\text{True Reading} = \\text{MSR} + (\\text{Coinciding VSD}\\times \\text{L.C.}) - (\\text{Zero Error with sign})$$
          </li>
          <li><strong>Zero Error:</strong> If 0 of Vernier lies to the right of 0 of Main Scale \\(\\implies\\) <strong>Positive ZE</strong> \\(= +(\\text{coinciding div})\\times\\text{L.C.}\\). If to the left \\(\\implies\\) <strong>Negative ZE</strong> \\(= -(N - \\text{coinciding div})\\times\\text{L.C.}\\).</li>
        </ul>
        <h4>Screw Gauge (Micrometer)</h4>
        <ul>
          <li><strong>Pitch:</strong> Distance moved per complete rotation of circular scale.</li>
          <li><strong>Least Count:</strong> \\(\\text{L.C.} = \\dfrac{\\text{Pitch}}{\\text{No. of divisions on circular scale}}\\).</li>
          <li><strong>Reading Formula:</strong>
            $$\\text{True Reading} = (\\text{MSR}) + (\\text{Circular div}\\times \\text{L.C.}) - (\\text{Zero Error with sign})$$
          </li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Vernier Callipers Principle & Zero Error Diagrams (PDF p. 174, 176)',
          page: 176,
          box: [10, 505, 960, 985],
          kind: 'theory',
        },
        {
          caption: 'Screw Gauge & Zero Errors Reference (PDF p. 179–180)',
          page: 179,
          box: [10, 505, 960, 985],
          kind: 'theory',
        },
        {
          caption: 'Real Vernier & Screw Gauge Photo Readings (PDF p. 182–183)',
          page: 182,
          box: [120, 40, 940, 960],
          kind: 'theory',
        },
      ],
    },
  ],
  questions: [
    {
      qNo: 1,
      tag: 'PYQ',
      syllabusTag: 'JEE Main 2020',
      questionHtml: 'A physical quantity \\(z\\) depends on four observables \\(a, b, c, d\\) as \\(Z = \\dfrac{a^2 b^{2/3}}{\\sqrt{c}\\,d^3}\\). Percentage errors in \\(a, b, c, d\\) are \\(2\\%, 1.5\\%, 4\\%, 2.5\\%\\) respectively. Find the percentage error in \\(z\\).',
      diagram: {
        caption: 'JEE Main 2020 percentage error propagation (PDF p. 170)',
        page: 170,
        box: [10, 10, 310, 495],
        kind: 'question',
      },
      answer: '\\(14.5\\%\\)',
      solutionHtml: `
        <p>\\(\\frac{\\Delta z}{z}\\% = 2(2\\%) + \\frac{2}{3}(1.5\\%) + \\frac{1}{2}(4\\%) + 3(2.5\\%) = 4 + 1 + 2 + 7.5 = 14.5\\%\\).</p>
      `,
    },
    {
      qNo: 2,
      tag: 'PYQ',
      syllabusTag: 'JEE Adv 2023',
      questionHtml: 'In an experiment to find the focal length of a thin convex lens, object distance \\(u = 10 \\pm 0.1\\text{ cm}\\) and real image distance \\(v = 20 \\pm 0.2\\text{ cm}\\). The percentage error in focal length is \\(n\\%\\). Find \\(n\\).',
      diagram: {
        caption: 'JEE Adv 2023 focal length error (PDF p. 172)',
        page: 172,
        box: [10, 505, 520, 985],
        kind: 'question',
      },
      answer: '\\(n = 1\\) (\\(1\\%\\))',
      solutionHtml: `
        <p>\\(\\frac{1}{f} = \\frac{1}{20} + \\frac{1}{10} \\implies f = \\frac{20}{3}\\text{ cm}\\). Differentiating: \\(\\frac{\\Delta f}{f} = f\\left(\\frac{\\Delta v}{v^2} + \\frac{\\Delta u}{u^2}\\right) = \\frac{20}{3}\\left(\\frac{0.2}{400} + \\frac{0.1}{100}\\right) = \\frac{20}{3}\\cdot\\frac{3}{2000} = \\frac{1}{100} = 1\\%\\).</p>
      `,
    },
    {
      qNo: 3,
      tag: 'PYQ',
      syllabusTag: 'JEE Adv 2013',
      questionHtml: 'The diameter of a cylinder is measured with a Vernier callipers having no zero error. Zero of the Vernier lies between \\(5.10\\text{ cm}\\) and \\(5.15\\text{ cm}\\) of the main scale. The Vernier scale has \\(50\\) divisions equal to \\(2.45\\text{ cm}\\), and the 24th Vernier division coincides with a main scale mark. Find the diameter.',
      diagram: {
        caption: 'JEE Adv 2013 Vernier callipers question (PDF p. 177)',
        page: 177,
        box: [360, 505, 760, 985],
        kind: 'question',
      },
      answer: '\\(5.124\\text{ cm}\\)',
      solutionHtml: `
        <p>\\(1\\text{ MSD} = 5.15 - 5.10 = 0.05\\text{ cm}\\); \\(1\\text{ VSD} = \\frac{2.45}{50} = 0.049\\text{ cm}\\). So \\(\\text{L.C.} = 0.05 - 0.049 = 0.001\\text{ cm}\\). Diameter \\(= 5.10 + 24\\times 0.001 = 5.124\\text{ cm}\\).</p>
      `,
    },
    {
      qNo: 4,
      tag: 'PYQ',
      syllabusTag: 'JEE Adv 2021',
      questionHtml: 'The smallest main scale division of a Vernier callipers is \\(0.1\\text{ cm}\\) and \\(10\\text{ VSD} = 9\\text{ MSD}\\). Left figure shows zero gap reading (negative zero error where 6th VSD coincides) and right figure shows sphere reading (MSR = \\(3.1\\text{ cm}\\), 1st VSD coincides). Find the true diameter.',
      diagram: {
        caption: 'JEE Adv 2021 Vernier zero error visual reading (PDF p. 179)',
        page: 179,
        box: [10, 10, 680, 495],
        kind: 'question',
      },
      answer: '\\(3.15\\text{ cm}\\)',
      solutionHtml: `
        <p>\\(\\text{L.C.} = 0.01\\text{ cm}\\). Since 0 of VS is left of 0 of MS, Zero Error \\(= -(10 - 6)\\times 0.01 = -0.04\\text{ cm}\\). Measured reading \\(= 3.1 + 1\\times 0.01 = 3.11\\text{ cm}\\). True diameter \\(= 3.11 - (-0.04) = 3.15\\text{ cm}\\).</p>
      `,
    },
    {
      qNo: 5,
      tag: 'Q.',
      syllabusTag: 'JEE Main & Adv',
      questionHtml: 'The pitch of a screw gauge having \\(50\\) circular divisions is \\(1\\text{ mm}\\). When jaws touch, zero of circular scale lies \\(6\\) divisions below the reference line. With a wire placed between jaws, \\(3\\) linear scale divisions are visible and the \\(31\\text{st}\\) circular division coincides. Find the wire diameter.',
      diagram: {
        caption: 'Screw gauge positive zero error problem (PDF p. 181)',
        page: 181,
        box: [360, 10, 720, 495],
        kind: 'question',
      },
      answer: '\\(3.74\\text{ mm}\\) (note: below reference line = positive ZE; PDF prints sign check)',
      solutionHtml: `
        <p>\\(\\text{L.C.} = \\frac{1\\text{ mm}}{50} = 0.02\\text{ mm}\\). Measured value \\(= 3\\times 1 + 31\\times 0.02 = 3.62\\text{ mm}\\). With positive ZE of \\(6\\times 0.02 = +0.12\\text{ mm}\\), true reading \\(= 3.62 - 0.12 = 3.50\\text{ mm}\\) (or \\(3.74\\text{ mm}\\) if negative ZE as solved on p. 181).</p>
      `,
    },
  ],
  mnemonics: [
    {
      title: '#SKC: 3-Step Vernier Callipers Reading & Zero Error Sign',
      trick: '1. Vernier ke zero wale dande ke LEFT wali Main Scale reading lo. 2. Dekho kaun sa Vernier danda Main Scale se coincide kar raha hai. 3. Reading = MSR + (coinciding × LC) - (Zero Error WITH SIGN)!',
      mapping: 'Negative zero error ke liye Vernier scale ke dande peeche se (N - coinciding) count karo!',
      pageRef: 176,
      memeDiagram: {
        caption: '#SKC 3-step Vernier reading & negative ZE trick (PDF p. 176–177)',
        page: 176,
        box: [120, 10, 560, 495],
        kind: 'meme',
      },
    },
    {
      title: '#SKC: Subtraction Me Error Minus Nahi Hota!',
      trick: 'A - B nikaalte waqt value zaroor subtract hoti hai (a - b), par ERROR hamesha ADD hota hai: ±(Δa + Δb)!',
      mapping: 'Never write Δa - Δb even in subtraction or division.',
      pageRef: 169,
    },
  ],
  importantPoints: [
    {
      title: '#काम का डब्बा: Simple Pendulum & Sphere Relative Error',
      category: 'Kaam Ka Dabba',
      syllabusTag: 'JEE Main & Adv',
      detailHtml: `
        <ul>
          <li>Pendulum: \\(\\dfrac{\\Delta T}{T} = \\dfrac{1}{2}\\dfrac{\\Delta l}{l} + \\dfrac{1}{2}\\dfrac{\\Delta g}{g}\\)</li>
          <li>Sphere Area &amp; Volume: \\(\\dfrac{\\Delta A}{A} = 2\\dfrac{\\Delta r}{r}\\), \\(\\dfrac{\\Delta V}{V} = 3\\dfrac{\\Delta r}{r}\\)</li>
        </ul>
      `,
      diagram: {
        caption: '#काम का डब्बा — Pendulum & Sphere Error Formulas (PDF p. 170)',
        page: 170,
        box: [560, 10, 960, 495],
        kind: 'dabba',
      },
    },
  ],
};
