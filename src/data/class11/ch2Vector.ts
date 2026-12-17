import { Chapter } from '../../types/book';

export const ch2Vector: Chapter = {
  id: 'ch-2',
  number: 2,
  title: 'Vector',
  bookPageRange: 'pp. 21–37',
  pdfPageStart: 23,
  notes: [
    {
      heading: '1. Scalar vs Vector & Representation',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Scalar Quantity:</strong> Physical quantities completely described by magnitude only (e.g., distance, speed, mass).</p>
        <p><strong>Vector Quantity:</strong> Physical quantities having magnitude, direction, and following the laws of vector algebra (e.g., Force, Acceleration, Momentum).</p>
        <ul>
          <li><strong>Diagrammatical Representation:</strong> Represented by a directed line segment from <em>tail (initial)</em> to <em>head (final / direction)</em>. Length of arrow represents magnitude.</li>
          <li><strong>Analytical Representation:</strong> A vector \\(P\\) is denoted \\(\\vec{P}\\), force by \\(\\vec{F}\\), and magnitude by \\(|\\vec{P}|\\) or \\(P\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Vector arrow representation & Compass direction examples (Book p. 21)',
          page: 23,
          kind: 'theory',
          box: [175, 495, 680, 860]
        }
      ]
    },
    {
      heading: '2. Types of Vectors & Parallel Shifting',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Equal Vectors:</strong> Same magnitude, same direction, and <em>same physical quantity</em> (e.g., two \\(10\\,\\text{N}\\) forces East are equal; a \\(10\\,\\text{N}\\) force and \\(15\\,\\text{N}\\) force are not).</li>
          <li><strong>Parallel Vectors:</strong> Vectors in the same direction (even if physical quantities or magnitudes differ, e.g., \\(\\vec{F}_1\\) and \\(\\vec{v}_1\\) East; all equal vectors are parallel vectors).</li>
          <li><strong>Anti-Parallel Vectors:</strong> Vectors in opposite directions (e.g., ball thrown upward: \\(\\vec{v}\\) up, \\(\\vec{a}\\) down \\(\\implies\\) antiparallel; coming down: both down \\(\\implies\\) parallel).</li>
          <li><strong>Negative Vector:</strong> Same magnitude, opposite direction: \\(\\vec{A} = -\\vec{B}\\).</li>
          <li><strong>Scalar Multiplication:</strong> Multiplying \\(\\vec{A}\\) by \\(n > 0\\) scales magnitude \\(n\\) times with same direction; multiplying by \\(n < 0\\) scales magnitude \\(|n|\\) times and reverses direction.</li>
          <li><strong>Coplanar Vectors:</strong> Lie in the same plane. <em>Note: Two vectors are always coplanar.</em></li>
          <li><strong>Co-initial Vectors:</strong> Share the same initial point (tail-to-tail). Also note <em>Collinear</em> (along same line) and <em>Orthogonal</em> (\\(90^\\circ\\)) vectors.</li>
          <li><strong>Parallel Shifting of Vector:</strong> Shifting a vector parallel to itself without changing magnitude or direction leaves the vector unchanged.</li>
          <li><strong>Zero (Null) Vector (\\(\\vec{0}\\)):</strong> Magnitude is zero; direction is arbitrary ("Jo man kare"), e.g., closed polygon \\(\\vec{A} + \\vec{B} + \\vec{C} + \\vec{D} = \\vec{0}\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Types of Vectors — Co-Initial, Collinear, Parallel, Orthogonal & Antiparallel (Book p. 22)',
          page: 24,
          kind: 'theory',
          box: [165, 65, 955, 965]
        }
      ]
    },
    {
      heading: '3. Angle Between Two Vectors & Vector Addition (Triangle, Parallelogram & Polygon Laws)',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Angle Between Two Vectors (\\(\\theta\\)):</strong> The smaller angle \\((0^\\circ \\le \\theta \\le 180^\\circ)\\) measured when vectors are placed <strong>tail-to-tail</strong> or <strong>head-to-head</strong>. If tail meets head at interior angle \\(60^\\circ\\), shift forward so tails coincide \\(\\implies \\theta = 180^\\circ - 60^\\circ = 120^\\circ\\).</p>
        <p><strong>Triangle Law:</strong> If two vectors represent two sides of a triangle in the same sense (head of 1st at tail of 2nd), the resultant \\(\\vec{R} = \\vec{a} + \\vec{b}\\) is the 3rd side taken in the opposite sense.</p>
        <p><strong>Parallelogram Law & Analytical Formula:</strong> For two co-initial vectors \\(\\vec{a}, \\vec{b}\\) with angle \\(\\theta\\) between them, the diagonal from the common tail gives \\(\\vec{R} = \\vec{a} + \\vec{b}\\), while the other diagonal gives their difference \\(\\vec{D} = \\vec{b} - \\vec{a}\\):</p>
        <div class="formula-callout">$$R = \\sqrt{a^2 + b^2 + 2ab\\cos\\theta}, \\qquad \\tan\\alpha = \\frac{b\\sin\\theta}{a + b\\cos\\theta}, \\qquad \\tan\\beta = \\frac{a\\sin\\theta}{b + a\\cos\\theta}$$</div>
        <p>where \\(\\alpha\\) is the angle \\(\\vec{R}\\) makes with \\(\\vec{a}\\) and \\(\\beta\\) with \\(\\vec{b}\\). <em>Heavy-vector rule:</em> If \\(A > B\\), \\(\\alpha < \\beta\\) (resultant tilts toward the larger vector).</p>
        <p><strong>Special Cases of Addition:</strong></p>
        <ul>
          <li>\\(\\theta = 0^\\circ\\) (Parallel): \\(R_{\\max} = a + b = |\\vec{a}| + |\\vec{b}|\\).</li>
          <li>\\(\\theta = 180^\\circ\\) (Antiparallel): \\(R_{\\min} = |a - b| = ||\\vec{a}| - |\\vec{b}||\\). Always \\(|a - b| \\le R \\le a + b\\).</li>
          <li>\\(\\theta = 90^\\circ\\): \\(R = \\sqrt{a^2 + b^2}\\). As \\(\\theta\\) increases from \\(0^\\circ\\) to \\(180^\\circ\\), \\(R\\) decreases.</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Analytical derivation of Resultant Magnitude and Direction (Book p. 24)',
          page: 26,
          kind: 'theory',
          box: [10, 505, 690, 975]
        },
        {
          caption: 'Parallelogram Law & Polygon Law diagrams (Book p. 27)',
          page: 29,
          kind: 'theory',
          box: [10, 495, 975, 975]
        }
      ]
    },
    {
      heading: '4. Subtraction of Vectors, Position Vector & Unit Vectors',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Vector Subtraction:</strong> \\(\\vec{A} - \\vec{B} = \\vec{A} + (-\\vec{B})\\). Since angle between \\(\\vec{A}\\) and \\(-\\vec{B}\\) is \\(180^\\circ - \\theta\\):</p>
        <div class="formula-callout">$$|\\vec{A} - \\vec{B}| = \\sqrt{A^2 + B^2 - 2AB\\cos\\theta}, \\qquad \\tan\\alpha = \\frac{B\\sin\\theta}{A - B\\cos\\theta}$$</div>
        <p><strong>Position Vector & Displacement Vector:</strong> Position vector of \\(P(x,y,z)\\) w.r.t. origin is \\(\\vec{r} = x\\hat{i} + y\\hat{j} + z\\hat{k}\\). From \\(A(x_1,y_1,z_1)\\) to \\(B(x_2,y_2,z_2)\\): \\(\\vec{AB} = \\text{P.V. of } B - \\text{P.V. of } A = (x_2-x_1)\\hat{i} + (y_2-y_1)\\hat{j} + (z_2-z_1)\\hat{k}\\).</p>
        <p><strong>Magnitude & Unit Vector:</strong> For \\(\\vec{A} = A_x\\hat{i} + A_y\\hat{j} + A_z\\hat{k}\\), magnitude \\(A = \\sqrt{A_x^2 + A_y^2 + A_z^2}\\). A <strong>unit vector</strong> \\(\\hat{A} = \\frac{\\vec{A}}{|\\vec{A}|}\\) has magnitude 1, is unitless & dimensionless, and gives direction only ("अंधे की लाठी"): \\(\\vec{A} = |\\vec{A}|\\hat{A}\\). Unit vectors along \\(+x, +y, +z\\) axes are \\(\\hat{i}, \\hat{j}, \\hat{k}\\).</p>
      `,
      diagrams: [
        {
          caption: 'Vector subtraction geometry & 180°-θ rule (Book p. 28)',
          page: 30,
          kind: 'theory',
          box: [10, 45, 560, 485]
        },
        {
          caption: 'Unit Vector concept & meme (Book p. 29)',
          page: 31,
          kind: 'theory',
          box: [580, 15, 975, 490]
        }
      ]
    },
    {
      heading: '5. Rectangular (Cartesian) Components & Direction Cosines',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>2D Rectangular Resolution:</strong> A vector \\(\\vec{A}\\) making angle \\(\\theta\\) with \\(+x\\)-axis splits into \\(\\vec{A}_x = A\\cos\\theta\\,\\hat{i}\\) and \\(\\vec{A}_y = A\\sin\\theta\\,\\hat{j}\\), so \\(\\vec{A} = A_x\\hat{i} + A_y\\hat{j}\\).</p>
        <p><strong>3D Direction Cosines:</strong> If \\(\\vec{A} = A_x\\hat{i} + A_y\\hat{j} + A_z\\hat{k}\\) makes angles \\(\\alpha, \\beta, \\gamma\\) with \\(+x, +y, +z\\) axes respectively:</p>
        <div class="formula-callout">$$\\cos\\alpha = \\frac{A_x}{A}, \\quad \\cos\\beta = \\frac{A_y}{A}, \\quad \\cos\\gamma = \\frac{A_z}{A}, \\qquad \\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1, \\qquad \\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2$$</div>
      `,
      diagrams: [
        {
          caption: '2D Cartesian Components & Polygon Component Equivalence (Book pp. 30–31)',
          page: 32,
          kind: 'theory',
          box: [650, 505, 985, 980]
        },
        {
          caption: '3D Direction Cosines α, β, γ (Book p. 35)',
          page: 37,
          kind: 'theory',
          box: [10, 15, 595, 480]
        }
      ]
    },
    {
      heading: '6. Dot Product (Scalar Product) & Vector Projections',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <div class="formula-callout">$$\\vec{A}\\cdot\\vec{B} = A B \\cos\\theta = A_x B_x + A_y B_y + A_z B_z \\implies \\cos\\theta = \\frac{\\vec{A}\\cdot\\vec{B}}{AB}$$</div>
        <ul>
          <li><strong>Geometric Meaning:</strong> \\(\\vec{A}\\cdot\\vec{B} = A(\\text{component of } \\vec{B} \\text{ along } \\vec{A}) = (\\text{component of } \\vec{A} \\text{ along } \\vec{B})B\\). Result is a scalar.</li>
          <li><strong>Orthogonality:</strong> \\(\\vec{A} \\perp \\vec{B} \\iff \\vec{A}\\cdot\\vec{B} = 0\\). Thus \\(\\hat{i}\\cdot\\hat{j} = \\hat{j}\\cdot\\hat{k} = \\hat{k}\\cdot\\hat{i} = 0\\), while \\(\\hat{i}\\cdot\\hat{i} = \\hat{j}\\cdot\\hat{j} = \\hat{k}\\cdot\\hat{k} = 1\\).</li>
          <li><strong>Algebra:</strong> Commutative (\\(\\vec{A}\\cdot\\vec{B} = \\vec{B}\\cdot\\vec{A}\\)), \\(\\vec{A}\\cdot\\vec{A} = A^2\\), and \\((\\vec{A}+\\vec{B})\\cdot(\\vec{A}+\\vec{B}) = A^2 + B^2 + 2\\vec{A}\\cdot\\vec{B}\\).</li>
          <li><strong>Parallel / Anti-parallel Component Test:</strong> If \\(\\frac{A_x}{B_x} = \\frac{A_y}{B_y} = \\frac{A_z}{B_z} = n\\), then \\(n > 0 \\implies\\) parallel, \\(n < 0 \\implies\\) anti-parallel.</li>
          <li><strong>Component Formulas (Very Useful in Mechanics):</strong> Scalar component of \\(\\vec{A}\\) along \\(\\vec{B}\\) is \\(\\frac{\\vec{A}\\cdot\\vec{B}}{B} = \\vec{A}\\cdot\\hat{B}\\); vector form \\(\\vec{A}_\\parallel = (\\vec{A}\\cdot\\hat{B})\\hat{B}\\); perpendicular component \\(\\vec{A}_\\perp = \\vec{A} - \\vec{A}_\\parallel\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Dot Product Properties & Projection Components (Book pp. 33–34)',
          page: 36,
          kind: 'theory',
          box: [380, 95, 885, 515]
        }
      ]
    },
    {
      heading: '7. Cross Product (Vector Product)',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <div class="formula-callout">$$\\vec{A} \\times \\vec{B} = \\vec{C} = (A B \\sin\\theta)\\,\\hat{c}$$</div>
        <ul>
          <li>\\(\\vec{C}\\) is a vector perpendicular to both \\(\\vec{A}\\) and \\(\\vec{B}\\) (right-hand thumb rule): \\(\\vec{C}\\cdot\\vec{A} = 0\\) and \\(\\vec{C}\\cdot\\vec{B} = 0\\).</li>
          <li>Self-cross product is zero: \\(\\vec{a} \\times \\vec{a} = \\vec{0}\\), \\(\\hat{i}\\times\\hat{i} = \\hat{j}\\times\\hat{j} = \\hat{k}\\times\\hat{k} = \\vec{0}\\).</li>
          <li>Anti-commutative: \\(\\vec{a} \\times \\vec{b} = -(\\vec{b} \\times \\vec{a})\\).</li>
          <li><strong>Cyclic Unit Vectors:</strong> \\(\\hat{i}\\times\\hat{j} = \\hat{k}\\), \\(\\hat{j}\\times\\hat{k} = \\hat{i}\\), \\(\\hat{k}\\times\\hat{i} = \\hat{j}\\); reversing order flips sign (e.g., \\(\\hat{j}\\times\\hat{i} = -\\hat{k}\\)).</li>
          <li><strong>Determinant Formula:</strong> \\(\\vec{A}\\times\\vec{B} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ A_x & A_y & A_z \\\\ B_x & B_y & B_z \\end{vmatrix} = \\hat{i}(A_y B_z - A_z B_y) + \\hat{j}(A_z B_x - A_x B_z) + \\hat{k}(A_x B_y - A_y B_x)\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Cross Product Properties & Determinant Expansion (Book p. 35)',
          page: 37,
          kind: 'theory',
          box: [265, 505, 965, 975]
        }
      ]
    }
  ],
  questions: [
    {
      qNo: 1,
      tag: 'Q.',
      syllabusTag: 'Vector Representation',
      questionHtml: '<p>Represent vector \\(\\vec{P} = 20\\,\\text{N}\\) along East and \\(\\vec{Q} = 40\\,\\text{N}\\) along North. Also represent a vector \\(\\vec{P}\\) of magnitude \\(20\\,\\text{N}\\) in the direction \\(37^\\circ\\) East of North.</p>',
      answer: '\\(20\\,\\text{N}\\) along +E, \\(40\\,\\text{N}\\) along +N; and \\(20\\,\\text{N}\\) at \\(37^\\circ\\) from North toward East',
      solutionHtml: '<p>Draw standard N–S–E–W axes: \\(\\vec{P} = 20\\,\\text{N}\\) points along East, \\(\\vec{Q} = 40\\,\\text{N}\\) points along North. For \\(37^\\circ\\) East of North, measure \\(37^\\circ\\) from the North axis toward East.</p>',
      diagram: {
        caption: 'Compass representation of P, Q and 37° East of North (Book p. 21)',
        page: 23,
        kind: 'question',
        box: [175, 495, 680, 860]
      }
    },
    {
      qNo: 2,
      tag: 'Q.',
      syllabusTag: 'Angle Between Vectors',
      questionHtml: '<p>Find the angle between \\(\\vec{A}\\) and \\(\\vec{B}\\) in parts (a), (b), and (c).</p>',
      answer: '(a) \\(30^\\circ\\), (b) \\(120^\\circ\\), (c) \\(120^\\circ\\)',
      solutionHtml: '<p>(a) Vectors are tail-to-tail: \\(\\theta = 30^\\circ\\).<br/>(b) Both tails/heads meet cleanly as shown: \\(\\theta = 120^\\circ\\).<br/>(c) Head of \\(\\vec{A}\\) meets tail of \\(\\vec{B}\\) at interior \\(60^\\circ\\); parallel-shift \\(\\vec{A}\\) forward to make them tail-to-tail: \\(\\theta = 180^\\circ - 60^\\circ = 120^\\circ\\).</p>',
      diagram: {
        caption: 'Angle between A and B cases (a), (b), (c) (Book p. 23)',
        page: 25,
        kind: 'question',
        box: [315, 505, 705, 960]
      }
    },
    {
      qNo: 3,
      tag: 'Q.',
      syllabusTag: 'Triangle Law',
      questionHtml: '<p>Write the vector equation for each of the following figures (a), (b), (c), and (d) using the triangle law of vector addition.</p>',
      answer: '(a) \\(\\vec{a}+\\vec{b}+\\vec{c}=\\vec{0}\\); (b) \\(\\vec{a}=\\vec{b}+\\vec{c}\\); (c) \\(\\vec{a}+\\vec{b}=\\vec{c}\\); (d) \\(\\vec{c}+\\vec{a}=\\vec{b}\\)',
      solutionHtml: '<p>(a) Closed loop in same sense \\(\\implies \\vec{a} + \\vec{c} + \\vec{b} = \\vec{0}\\).<br/>(b) \\(\\vec{c}\\) and \\(\\vec{b}\\) are head-to-tail while \\(\\vec{a}\\) closes opposite \\(\\implies \\vec{a} = \\vec{b} + \\vec{c}\\).<br/>(c) \\(\\vec{a} + \\vec{b} = \\vec{c}\\).<br/>(d) \\(\\vec{c} + \\vec{a} = \\vec{b}\\).</p>',
      diagram: {
        caption: 'Triangle law loop equations (a)–(d) (Book p. 24)',
        page: 26,
        kind: 'question',
        box: [55, 85, 595, 480]
      }
    },
    {
      qNo: 4,
      tag: 'Q.',
      syllabusTag: 'Resultant Displacement',
      questionHtml: '<p>A man moves \\(4\\,\\text{m}\\) in East direction and then \\(3\\,\\text{m}\\) in North direction. Find the resultant displacement of the man.</p>',
      answer: '\\(5\\,\\text{m}\\) in \\(37^\\circ\\) North of East (or \\(53^\\circ\\) East of North)',
      solutionHtml: '<p>$$R = \\sqrt{4^2 + 3^2} = 5\\,\\text{m}, \\qquad \\tan\\alpha = \\frac{3}{4} \\implies \\alpha = 37^\\circ\\text{ North of East.}$$</p>',
      diagram: {
        caption: '4 m East + 3 m North triangle (Book p. 24)',
        page: 26,
        kind: 'question',
        box: [655, 110, 815, 345]
      }
    },
    {
      qNo: 5,
      tag: 'Q.',
      syllabusTag: 'Vector Addition',
      questionHtml: '<p>Two vectors of magnitude \\(10\\,\\text{N}\\) each are at an angle \\(120^\\circ\\) (as shown). Find their resultant.</p>',
      answer: '\\(10\\,\\text{N}\\) at \\(60^\\circ\\) North of East',
      solutionHtml: '<p>Since \\(|\\vec{A}| = |\\vec{B}| = 10\\,\\text{N}\\) at \\(\\theta = 120^\\circ\\), resultant magnitude is \\(10\\,\\text{N}\\) along the angle bisector (\\(60^\\circ\\) North of East).</p>',
      diagram: {
        caption: 'Two 10 N vectors at 120° (Book p. 24)',
        page: 26,
        kind: 'question',
        box: [825, 100, 955, 415]
      }
    },
    {
      qNo: 6,
      tag: 'Q.',
      syllabusTag: 'Vector Addition',
      questionHtml: '<p>Two vectors of magnitude \\(10\\,\\text{N}\\) each give a resultant of magnitude \\(10\\sqrt{3}\\,\\text{N}\\). Find the angle between both vectors.</p>',
      answer: '\\(60^\\circ\\)',
      solutionHtml: '<p>$$R = \\sqrt{10^2 + 10^2 + 2(10)(10)\\cos\\theta} = 10\\sqrt{3} \\implies 300 = 200 + 200\\cos\\theta \\implies \\cos\\theta = \\frac{1}{2} \\implies \\theta = 60^\\circ$$</p>'
    },
    {
      qNo: 7,
      tag: 'Q.',
      syllabusTag: 'Vector Addition',
      questionHtml: '<p>Two forces \\(\\vec{A}\\) and \\(\\vec{B}\\) of magnitude \\(10\\,\\text{N}\\) and \\(20\\,\\text{N}\\) are acting on a block having \\(60^\\circ\\) angle between them. Find the magnitude of their resultant and angle made by resultant with \\(\\vec{A}\\).</p>',
      answer: '\\(R = \\sqrt{700}\\,\\text{N}\\), \\(\\tan\\alpha = \\frac{\\sqrt{3}}{2}\\)',
      solutionHtml: '<p>$$R = \\sqrt{10^2 + 20^2 + 2(10)(20)\\cos 60^\\circ} = \\sqrt{100 + 400 + 200} = \\sqrt{700}\\,\\text{N}$$<br/>$$\\tan\\alpha = \\frac{B\\sin\\theta}{A + B\\cos\\theta} = \\frac{20 \\times \\frac{\\sqrt{3}}{2}}{10 + 20 \\times \\frac{1}{2}} = \\frac{\\sqrt{3}}{2}$$</p>'
    },
    {
      qNo: 8,
      tag: 'Q.',
      syllabusTag: 'Max/Min Resultant',
      questionHtml: '<p>Maximum and minimum magnitudes of the resultant of two forces are \\(7\\,\\text{N}\\) and \\(1\\,\\text{N}\\) respectively. Find the resultant of the 2 forces when they act orthogonally.</p>',
      answer: '\\(5\\,\\text{N}\\)',
      solutionHtml: '<p>\\(F_1 + F_2 = 7\\,\\text{N}\\) and \\(F_1 - F_2 = 1\\,\\text{N} \\implies F_1 = 4\\,\\text{N}, F_2 = 3\\,\\text{N}\\).<br/>When perpendicular: \\(R = \\sqrt{3^2 + 4^2} = 5\\,\\text{N}\\).</p>'
    },
    {
      qNo: 9,
      tag: 'Q.',
      syllabusTag: 'Equal Vectors',
      questionHtml: '<p>Two vectors \\(\\vec{A}\\) and \\(\\vec{B}\\) with same magnitude \\(x\\) are at angle (i) \\(\\theta = 60^\\circ\\), (ii) \\(\\theta = 120^\\circ\\). Find the magnitude of their resultant.</p>',
      answer: '(i) \\(x\\sqrt{3}\\), (ii) \\(x\\)',
      solutionHtml: '<p>(i) \\(R = \\sqrt{x^2 + x^2 + 2x^2\\cos 60^\\circ} = \\sqrt{3x^2} = x\\sqrt{3}\\).<br/>(ii) \\(R = \\sqrt{x^2 + x^2 + 2x^2(-1/2)} = \\sqrt{x^2} = x\\).</p>'
    },
    {
      qNo: 10,
      tag: 'Q.',
      syllabusTag: 'Vector Addition',
      questionHtml: '<p>Two vectors \\(\\vec{A}\\) and \\(\\vec{B}\\) of magnitude \\(10\\,\\text{N}\\) and \\(6\\,\\text{N}\\) are at angle \\(60^\\circ\\). If \\(\\vec{B}\\) becomes twice its initial value and is added to \\(\\vec{A}\\), find the magnitude of resultant.</p>',
      answer: '\\(\\sqrt{364}\\,\\text{N}\\)',
      solutionHtml: '<p>Angle \\(\\theta = 60^\\circ\\) remains unchanged. New \\(B = 2 \\times 6 = 12\\,\\text{N}\\), \\(A = 10\\,\\text{N}\\).<br/>$$C = \\sqrt{100 + 144 + 2 \\times 10 \\times 12 \\times \\cos 60^\\circ} = \\sqrt{364}\\,\\text{N}$$</p>'
    },
    {
      qNo: 11,
      tag: 'Q.',
      syllabusTag: 'Range of Resultant',
      questionHtml: '<p>Magnitude of \\(\\vec{A}\\) is \\(8\\,\\text{N}\\), magnitude of \\(\\vec{B}\\) is \\(6\\,\\text{N}\\). Which of the following can be the magnitude of \\(\\vec{A} + \\vec{B}\\)?</p>',
      options: ['(a) 10 N', '(b) 22 N', '(c) 40 N', '(d) 2 N', '(e) 2.001 N', '(f) 1.99 N', '(g) 14.1 N', '(h) 13.999 N'],
      answer: '(a), (d), (e), (h)',
      solutionHtml: '<p>\\(C_{\\max} = A + B = 14\\,\\text{N}\\) and \\(C_{\\min} = A - B = 2\\,\\text{N}\\).<br/>Thus \\(2 \\le C \\le 14\\,\\text{N}\\), so valid values are <strong>(a), (d), (e), (h)</strong>.</p>'
    },
    {
      qNo: 12,
      tag: 'Q.',
      syllabusTag: 'Vector Addition',
      questionHtml: '<p>Magnitude of resultant of \\(\\vec{A}\\) and \\(\\vec{B}\\) is \\(5\\,\\text{unit}\\), where \\(|\\vec{A}| = 5\\sqrt{3}\\,\\text{unit}\\) and \\(|\\vec{B}| = 5\\,\\text{unit}\\). Find the angle between \\(\\vec{A}\\) and \\(\\vec{B}\\).</p>',
      answer: '\\(150^\\circ\\)',
      solutionHtml: '<p>$$5^2 = (5\\sqrt{3})^2 + 5^2 + 2(5\\sqrt{3})(5)\\cos\\theta \\implies 25 = 75 + 25 + 50\\sqrt{3}\\cos\\theta \\implies \\cos\\theta = -\\frac{\\sqrt{3}}{2} \\implies \\theta = 150^\\circ$$</p>'
    },
    {
      qNo: 13,
      tag: 'Q.',
      syllabusTag: 'Vector Addition',
      questionHtml: '<p>Sum of the magnitudes of \\(\\vec{A}\\) and \\(\\vec{B}\\) is \\(16\\,\\text{N}\\). Magnitude of resultant of \\(\\vec{A}\\) and \\(\\vec{B}\\) is \\(8\\,\\text{N}\\), and the resultant is perpendicular to \\(\\vec{A}\\). Find the magnitudes of \\(\\vec{A}\\) and \\(\\vec{B}\\).</p>',
      answer: '\\(A = 6\\,\\text{N},\\; B = 10\\,\\text{N}\\)',
      solutionHtml: '<p><strong>Method 1:</strong> \\(A + B = 16\\) and \\(\\alpha = 90^\\circ \\implies A + B\\cos\\theta = 0 \\implies B\\cos\\theta = -A\\).<br/>$$64 = A^2 + B^2 + 2AB\\cos\\theta = B^2 - A^2 = (B+A)(B-A) = 16(B-A) \\implies B - A = 4$$<br/>Solving \\(A+B=16\\) and \\(B-A=4\\) gives \\(B = 10\\,\\text{N}, A = 6\\,\\text{N}\\).<br/><strong>Method 2 (Right Triangle):</strong> Let \\(A = x\\), then \\(B = 16 - x\\), resultant \\(R = 8 \\perp A\\). By Pythagoras: \\((16-x)^2 = 8^2 + x^2 \\implies 256 - 32x = 64 \\implies x = 6, B = 10\\).</p>',
      diagram: {
        caption: 'Right-triangle shortcut for perpendicular resultant (Book p. 26)',
        page: 28,
        kind: 'solution',
        box: [805, 85, 965, 480]
      }
    },
    {
      qNo: 14,
      tag: 'Q.',
      syllabusTag: 'Vector Addition',
      questionHtml: '<p>Resultant of \\(\\vec{A}\\) and \\(\\vec{B}\\) is perpendicular to \\(\\vec{A}\\) and its magnitude is equal to half of the magnitude of \\(\\vec{B}\\). Find the angle between \\(\\vec{A}\\) and \\(\\vec{B}\\), \\(\\vec{B}\\) and \\(\\vec{C}\\), and \\(\\vec{A}\\) and \\(\\vec{C}\\).</p>',
      answer: '\\(\\angle(\\vec{A},\\vec{B}) = 150^\\circ\\), \\(\\angle(\\vec{B},\\vec{C}) = 60^\\circ\\), \\(\\angle(\\vec{A},\\vec{C}) = 90^\\circ\\)',
      solutionHtml: '<p>Let \\(|\\vec{B}| = x\\), then \\(|\\vec{C}| = x/2\\). From the right triangle, interior angle \\(\\theta\\) satisfies \\(\\sin\\theta = \\frac{x/2}{x} = \\frac{1}{2} \\implies \\theta = 30^\\circ\\).<br/>Shifting tail-to-tail: angle between \\(\\vec{A}\\) and \\(\\vec{B} = 180^\\circ - 30^\\circ = 150^\\circ\\); angle between \\(\\vec{B}\\) and \\(\\vec{C} = 60^\\circ\\); angle between \\(\\vec{A}\\) and \\(\\vec{C} = 90^\\circ\\).</p>',
      diagram: {
        caption: 'Vector triangle with C = B/2 perpendicular to A (Book p. 26)',
        page: 28,
        kind: 'question',
        box: [260, 515, 515, 950]
      }
    },
    {
      qNo: 15,
      tag: 'Q.',
      syllabusTag: 'Vector Addition',
      questionHtml: '<p>Two vectors \\(\\vec{A}\\) and \\(\\vec{B}\\) have the same magnitude \\(a\\) and resultant \\(R\\). Now \\(\\vec{B}\\) is doubled and added to \\(\\vec{A}\\), and the new resultant becomes \\(a\\sqrt{3}\\). Find the angle between \\(\\vec{A}\\) and \\(\\vec{B}\\).</p>',
      answer: '\\(120^\\circ\\)',
      solutionHtml: '<p>$$|2\\vec{B} + \\vec{A}| = a\\sqrt{3} \\implies \\sqrt{a^2 + (2a)^2 + 2(a)(2a)\\cos\\theta} = a\\sqrt{3}$$<br/>Squaring both sides: \\(3a^2 = 5a^2 + 4a^2\\cos\\theta \\implies -2a^2 = 4a^2\\cos\\theta \\implies \\cos\\theta = -\\frac{1}{2} \\implies \\theta = 120^\\circ\\).</p>'
    },
    {
      qNo: 16,
      tag: 'Q.',
      syllabusTag: '3D Velocity Vector',
      questionHtml: '<p>A particle \\(A\\) is moving with speed \\(10\\,\\text{m/s}\\) along \\(+x\\)-axis and another particle \\(B\\) is moving along \\(+y\\)-axis with speed \\(20\\,\\text{m/s}\\). Write their velocities in vector form.</p>',
      answer: '\\(\\vec{v}_A = 10\\hat{i}\\,\\text{m/s},\\; \\vec{v}_B = 20\\hat{j}\\,\\text{m/s}\\)',
      solutionHtml: '<p>Velocity of \\(A = 10\\hat{i}\\,\\text{m/s}\\), Velocity of \\(B = 20\\hat{j}\\,\\text{m/s}\\).</p>',
      diagram: {
        caption: 'Particles A & B moving along x and y axes (Book p. 28)',
        page: 30,
        kind: 'question',
        box: [735, 550, 965, 815]
      }
    },
    {
      qNo: 17,
      tag: 'Q.',
      syllabusTag: 'Magnitude & Unit Vector',
      questionHtml: '<p>Find the magnitude of: (a) \\(\\vec{A} = 2\\hat{i} + 3\\hat{j} + 4\\hat{k}\\), (b) \\(\\vec{A} = 2\\hat{i} + 3\\hat{j} - 4\\hat{k}\\), (c) \\(\\vec{A} = \\frac{1}{\\sqrt{2}}\\hat{i} + \\frac{1}{\\sqrt{2}}\\hat{j}\\), (d) \\(\\vec{A} = \\frac{1}{\\sqrt{3}}\\hat{i} + \\frac{1}{\\sqrt{3}}\\hat{j} + \\frac{1}{\\sqrt{3}}\\hat{k}\\).</p>',
      answer: '(a) \\(\\sqrt{29}\\), (b) \\(\\sqrt{29}\\), (c) \\(1\\), (d) \\(1\\)',
      solutionHtml: '<p>(a) \\(\\sqrt{2^2+3^2+4^2} = \\sqrt{29}\\).<br/>(b) \\(\\sqrt{2^2+3^2+(-4)^2} = \\sqrt{29}\\).<br/>(c) \\(\\sqrt{(1/\\sqrt{2})^2 + (1/\\sqrt{2})^2} = 1\\).<br/>(d) \\(\\sqrt{(1/\\sqrt{3})^2 + (1/\\sqrt{3})^2 + (1/\\sqrt{3})^2} = 1\\).</p>'
    },
    {
      qNo: 18,
      tag: 'Q.',
      syllabusTag: 'Unit Vector',
      questionHtml: '<p>If \\(\\vec{A} = 0.6\\hat{i} + \\alpha\\hat{j}\\) is a unit vector, find the value of \\(\\alpha\\).</p>',
      answer: '\\(\\pm 0.8\\)',
      solutionHtml: '<p>Since \\(|\\vec{A}| = 1\\): \\(\\sqrt{0.36 + \\alpha^2} = 1 \\implies \\alpha^2 = 0.64 \\implies \\alpha = \\pm 0.8\\).</p>'
    },
    {
      qNo: 19,
      tag: 'Q.',
      syllabusTag: 'Unit Vector',
      questionHtml: '<p>Find the unit vector along: (a) \\(\\vec{A} = 3\\hat{i} + 4\\hat{j}\\), (b) \\(\\vec{A} = 2\\hat{i} + 6\\hat{j} - 3\\hat{k}\\).</p>',
      answer: '(a) \\(\\frac{3\\hat{i}+4\\hat{j}}{5}\\), (b) \\(\\frac{2\\hat{i}+6\\hat{j}-3\\hat{k}}{7}\\)',
      solutionHtml: '<p>(a) \\(|\\vec{A}| = \\sqrt{3^2+4^2} = 5 \\implies \\hat{A} = \\frac{3\\hat{i}+4\\hat{j}}{5}\\).<br/>(b) \\(|\\vec{A}| = \\sqrt{4+36+9} = 7 \\implies \\hat{A} = \\frac{2}{7}\\hat{i} + \\frac{6}{7}\\hat{j} - \\frac{3}{7}\\hat{k}\\).</p>'
    },
    {
      qNo: 20,
      tag: 'Q.',
      syllabusTag: 'Unit Vector Applications',
      questionHtml: '<p>(i) A particle has momentum of magnitude \\(20\\,\\text{kg}\\cdot\\text{m/s}\\) in the direction of \\(\\vec{A} = \\hat{i} + \\hat{j}\\). Find momentum in vector form.<br/>(ii) A bird is flying with speed \\(10\\,\\text{m/s}\\) in the direction of \\(\\vec{A} = 3\\hat{i} + 4\\hat{j}\\). Find velocity of the bird.<br/>(iii) Find a force \\(\\vec{F}\\) of magnitude \\(21\\,\\text{N}\\) (a) parallel to and (b) opposite to \\(6\\hat{i} - 3\\hat{j} + 2\\hat{k}\\).<br/>(iv) A bird flies with speed \\(10\\,\\text{m/s}\\) directly from \\(A(3,4,6)\\) to \\(B(7,4,3)\\). Find velocity of the bird.</p>',
      answer: '(i) \\(10\\sqrt{2}(\\hat{i}+\\hat{j})\\); (ii) \\(6\\hat{i}+8\\hat{j}\\); (iii)(a) \\(18\\hat{i}-9\\hat{j}+6\\hat{k}\\), (b) \\(-18\\hat{i}+9\\hat{j}-6\\hat{k}\\); (iv) \\(8\\hat{i}-6\\hat{k}\\)',
      solutionHtml: '<p>(i) \\(\\vec{P} = 20\\hat{A} = 20\\left(\\frac{\\hat{i}+\\hat{j}}{\\sqrt{2}}\\right) = \\sqrt{2}(10\\hat{i}+10\\hat{j})\\).<br/>(ii) \\(\\vec{v} = 10\\hat{A} = 10\\left(\\frac{3\\hat{i}+4\\hat{j}}{5}\\right) = 6\\hat{i} + 8\\hat{j}\\).<br/>(iii) Unit vector \\(\\hat{A} = \\frac{6\\hat{i}-3\\hat{j}+2\\hat{k}}{7}\\). Parallel: \\(21\\hat{A} = 18\\hat{i}-9\\hat{j}+6\\hat{k}\\); Opposite: \\(-18\\hat{i}+9\\hat{j}-6\\hat{k}\\).<br/>(iv) \\(\\vec{AB} = (7-3)\\hat{i} + (4-4)\\hat{j} + (3-6)\\hat{k} = 4\\hat{i} - 3\\hat{k}\\), \\(|\\vec{AB}| = 5\\). So \\(\\vec{v} = 10\\left(\\frac{4\\hat{i}-3\\hat{k}}{5}\\right) = 8\\hat{i} - 6\\hat{k}\\).</p>'
    },
    {
      qNo: 21,
      tag: 'Q.',
      syllabusTag: 'Vector Algebra',
      questionHtml: '<p>(i) Given \\(\\vec{A} = 3\\hat{i} + 4\\hat{j} + 5\\hat{k}\\) and \\(\\vec{B} = 2\\hat{i} + 3\\hat{j} - 2\\hat{k}\\), find \\(\\vec{A} + \\vec{B}\\).<br/>(ii) Given \\(\\vec{A} = 3\\hat{i} + 2\\hat{j} + 5\\hat{k}\\) and \\(\\vec{B} = 2\\hat{i} + 3\\hat{j} + 4\\hat{k}\\), find \\(\\vec{A}+\\vec{B}\\), \\(\\vec{A}-\\vec{B}\\), \\(2\\vec{A}+3\\vec{B}\\), \\(|\\vec{A}+\\vec{B}|\\), \\(|\\vec{A}-\\vec{B}|\\), \\(|2\\vec{A}+3\\vec{B}|\\), and \\(2\\vec{A}-3\\vec{B}\\).<br/>(iii) Given \\(\\vec{A} = 2\\hat{i}+\\hat{j}+\\hat{k}\\) and \\(\\vec{B} = 4\\hat{i}+\\hat{j}+4\\hat{k}\\), find a vector \\(\\vec{C}\\) of magnitude 20 opposite to \\(4\\vec{A} + \\vec{B}\\).</p>',
      answer: '(i) \\(5\\hat{i}+7\\hat{j}+3\\hat{k}\\); (ii) \\(5\\hat{i}+5\\hat{j}+9\\hat{k},\\; \\hat{i}-\\hat{j}+\\hat{k},\\; 12\\hat{i}+13\\hat{j}+22\\hat{k},\\; \\sqrt{131},\\; \\sqrt{3},\\; \\sqrt{797},\\; -5\\hat{j}-2\\hat{k}\\); (iii) \\(-20\\frac{12\\hat{i}+5\\hat{j}+8\\hat{k}}{\\sqrt{233}}\\)',
      solutionHtml: '<p>(i) \\(\\vec{A}+\\vec{B} = 5\\hat{i}+7\\hat{j}+3\\hat{k}\\).<br/>(ii) \\(\\vec{A}+\\vec{B} = 5\\hat{i}+5\\hat{j}+9\\hat{k}\\); \\(\\vec{A}-\\vec{B} = \\hat{i}-\\hat{j}+\\hat{k}\\); \\(2\\vec{A}+3\\vec{B} = 12\\hat{i}+13\\hat{j}+22\\hat{k}\\); \\(|\\vec{A}+\\vec{B}| = \\sqrt{5^2+5^2+9^2} = \\sqrt{131}\\); \\(|\\vec{A}-\\vec{B}| = \\sqrt{3}\\); \\(|2\\vec{A}+3\\vec{B}| = \\sqrt{12^2+13^2+22^2}\\); \\(2\\vec{A}-3\\vec{B} = -5\\hat{j}-2\\hat{k}\\).<br/>(iii) \\(4\\vec{A}+\\vec{B} = 12\\hat{i}+5\\hat{j}+8\\hat{k} \\implies \\vec{C} = -20\\left[\\frac{12\\hat{i}+5\\hat{j}+8\\hat{k}}{\\sqrt{12^2+5^2+8^2}}\\right]\\).</p>'
    },
    {
      qNo: 22,
      tag: 'Q.',
      syllabusTag: 'Displacement & Distance',
      questionHtml: '<p>A man moves \\(5\\,\\text{m}\\) along East, then turns left and moves \\(10\\,\\text{m}\\) along North, then turns right and moves \\(20\\,\\text{m}\\) East, and then turns right to South and moves \\(15\\,\\text{m}\\). Find net displacement and distance travelled.</p>',
      answer: 'Distance \\(= 50\\,\\text{m}\\); Net displacement \\(\\vec{d}_{\\text{net}} = 25\\hat{i} - 5\\hat{j}\\,\\text{m}\\), magnitude \\(\\sqrt{650}\\,\\text{m}\\)',
      solutionHtml: '<p>Distance \\(= 5 + 10 + 20 + 15 = 50\\,\\text{m}\\).<br/>Vectors: \\(\\vec{d}_1 = 5\\hat{i},\\; \\vec{d}_2 = 10\\hat{j},\\; \\vec{d}_3 = 20\\hat{i},\\; \\vec{d}_4 = -15\\hat{j}\\).<br/>$$\\vec{d}_{\\text{net}} = 25\\hat{i} - 5\\hat{j} \\implies |\\vec{d}_{\\text{net}}| = \\sqrt{25^2 + 5^2} = \\sqrt{650}\\,\\text{m}$$</p>',
      diagram: {
        caption: '4-step East-North-East-South path diagram (Book p. 30)',
        page: 32,
        kind: 'question',
        box: [365, 735, 625, 985]
      }
    },
    {
      qNo: 23,
      tag: 'Q.',
      syllabusTag: 'Vector Resolution',
      questionHtml: '<p>Resolve the given forces into \\(\\hat{i}\\) and \\(\\hat{j}\\) components for cases (a)–(e).</p>',
      answer: '(a) \\(5\\hat{i}+5\\sqrt{3}\\hat{j}\\); (b) \\(-F\\cos\\theta\\hat{i}+F\\sin\\theta\\hat{j}\\); (c) \\(F\\cos\\theta\\hat{i}-F\\sin\\theta\\hat{j}\\); (d) \\(10\\hat{i}-10\\hat{j}\\); (e) \\(-20\\hat{i}-20\\hat{j}\\)',
      solutionHtml: '<p>(a) \\(10\\cos 60^\\circ\\hat{i} + 10\\sin 60^\\circ\\hat{j} = 5\\hat{i} + 5\\sqrt{3}\\hat{j}\\).<br/>(b) \\(-F\\cos\\theta\\hat{i} + F\\sin\\theta\\hat{j}\\).<br/>(c) \\(F\\cos\\theta\\hat{i} - F\\sin\\theta\\hat{j}\\).<br/>(d) \\(10\\sqrt{2}\\cos 45^\\circ\\hat{i} - 10\\sqrt{2}\\sin 45^\\circ\\hat{j} = 10\\hat{i} - 10\\hat{j}\\).<br/>(e) \\(F = 20\\sqrt{2}\\) at \\(45^\\circ\\) below \\(-x\\)-axis \\(\\implies \\vec{F} = -20\\hat{i} - 20\\hat{j}\\).</p>',
      diagram: {
        caption: 'Vector resolution cases (a), (b), (c) and (d), (e) (Book p. 31)',
        page: 33,
        kind: 'question',
        box: [380, 40, 965, 480]
      }
    },
    {
      qNo: 24,
      tag: 'Q.',
      syllabusTag: 'Net Force Resolution',
      questionHtml: '<p>Find the net force in the 3 systems shown on Book pp. 31–32: (i) \\(10\\,\\text{N}\\) up, \\(10\\sqrt{2}\\) at \\(45^\\circ\\) (1st quad), \\(20\\,\\text{N}\\) right, \\(20\\sqrt{2}\\) at \\(45^\\circ\\) (4th quad); (ii) \\(10\\,\\text{N}\\) at \\(53^\\circ\\), \\(20\\,\\text{N}\\) right, \\(10\\,\\text{N}\\) at \\(37^\\circ\\) (4th quad); (iii) Find \\(F\\) for equilibrium with \\(10\\sqrt{2}\\) at \\(45^\\circ\\), \\(20\\,\\text{N}\\) right, \\(20\\,\\text{N}\\) at \\(30^\\circ\\); (iv) Find \\(F\\) for equilibrium with \\(20\\sqrt{2}\\) at \\(45^\\circ\\) (2nd quad), \\(10\\sqrt{2}\\) at \\(45^\\circ\\) (1st quad), \\(40\\) right, \\(50\\,\\text{N}\\) at \\(37^\\circ\\) (4th quad).</p>',
      answer: '(i) \\(50\\hat{i}\\,\\text{N}\\); (ii) \\(34\\hat{i}+2\\hat{j}\\,\\text{N}\\); (iii) \\(F = 30 + 10\\sqrt{3}\\,\\text{N}\\) left; (iv) \\(\\vec{F} = -30\\hat{i}\\,\\text{N}\\)',
      solutionHtml: '<p>(i) \\(x\\): \\(20 + 10\\sqrt{2}\\cos 45^\\circ + 20\\sqrt{2}\\cos 45^\\circ = 20 + 10 + 20 = 50\\); \\(y\\): \\(10 + 10 - 20 = 0 \\implies \\vec{F}_{\\text{net}} = 50\\hat{i}\\).<br/>(ii) \\(x\\): \\(20 + 10\\cos 53^\\circ + 10\\cos 37^\\circ = 20 + 6 + 8 = 34\\); \\(y\\): \\(10\\sin 53^\\circ - 10\\sin 37^\\circ = 8 - 6 = 2 \\implies \\vec{F}_{\\text{net}} = 34\\hat{i} + 2\\hat{j}\\).<br/>(iii) Along \\(x\\): \\(F = 10 + 20 + 10\\sqrt{3} = 30 + 10\\sqrt{3}\\).<br/>(iv) \\(F + 20 = 40 + 10 = 50 \\implies F = 30\\) leftward (\\(-30\\hat{i}\\)).</p>',
      diagram: {
        caption: 'Multi-vector force resolution systems (Book p. 32)',
        page: 34,
        kind: 'question',
        box: [10, 40, 990, 965]
      }
    },
    {
      qNo: 25,
      tag: 'Q.',
      syllabusTag: 'Dot Product',
      questionHtml: '<p>(i) Find the dot product of \\(\\vec{A} = 2\\hat{i} + 3\\hat{j}\\) and \\(\\vec{B} = 4\\hat{i} + 5\\hat{j}\\).<br/>(ii) If \\(\\vec{A} = 2\\hat{i} - 3\\hat{j} + 4\\hat{k}\\) and \\(\\vec{B} = \\alpha\\hat{i} + 2\\hat{j} + 5\\hat{k}\\) are perpendicular (\\(\\vec{A}\\perp\\vec{B}\\)), find \\(\\alpha\\).</p>',
      answer: '(i) \\(23\\), (ii) \\(\\alpha = -7\\)',
      solutionHtml: '<p>(i) \\(\\vec{A}\\cdot\\vec{B} = (2)(4) + (3)(5) = 8 + 15 = 23\\).<br/>(ii) \\(\\vec{A}\\cdot\\vec{B} = 0 \\implies 2\\alpha - 6 + 20 = 0 \\implies 2\\alpha = -14 \\implies \\alpha = -7\\).</p>'
    },
    {
      qNo: 26,
      tag: 'Q.',
      syllabusTag: 'Angle via Dot Product',
      questionHtml: '<p>Find the angle between \\(\\vec{A}\\) and \\(\\vec{B}\\) when:<br/>(i) \\(\\vec{A}\\cdot\\vec{B} = 7\\), \\(|\\vec{A}| = \\sqrt{2}\\), \\(|\\vec{B}| = 5\\) (i.e. \\(\\vec{A} = \\hat{i}+\\hat{j}\\), \\(\\vec{B} = 3\\hat{i}+4\\hat{j}\\)).<br/>(ii) \\(\\vec{A} = 3\\hat{i} + 4\\hat{j} + 5\\hat{k}\\), \\(\\vec{B} = 2\\hat{i} + 3\\hat{j} + 6\\hat{k}\\).<br/>(iii) \\(\\vec{A} = \\hat{i} + \\hat{j} + \\hat{k}\\), \\(\\vec{B} = \\hat{i} - \\hat{j} + \\hat{k}\\).</p>',
      answer: '(i) \\(\\cos^{-1}\\!\\left(\\frac{7}{5\\sqrt{2}}\\right)\\); (ii) \\(\\cos^{-1}\\!\\left(\\frac{48}{35\\sqrt{2}}\\right)\\); (iii) \\(\\cos^{-1}(1/3)\\)',
      solutionHtml: '<p>(i) \\(\\cos\\theta = \\frac{7}{5\\sqrt{2}}\\).<br/>(ii) \\(\\vec{A}\\cdot\\vec{B} = 6 + 12 + 30 = 48\\), \\(A = 5\\sqrt{2}\\), \\(B = 7 \\implies \\cos\\theta = \\frac{48}{35\\sqrt{2}}\\).<br/>(iii) \\(\\vec{A}\\cdot\\vec{B} = 1 - 1 + 1 = 1\\), \\(A = \\sqrt{3}, B = \\sqrt{3} \\implies \\cos\\theta = \\frac{1}{3} \\implies \\theta = \\cos^{-1}(1/3)\\).</p>'
    },
    {
      qNo: 27,
      tag: 'Q.',
      syllabusTag: 'Parallel / Anti-parallel Check',
      questionHtml: '<p>Check whether the following pairs are parallel, anti-parallel, or neither:<br/>(i) \\(\\vec{A} = 3\\hat{i} - 4\\hat{j} + 5\\hat{k}\\), \\(\\vec{B} = -9\\hat{i} + 12\\hat{j} - 15\\hat{k}\\).<br/>(ii) \\(\\vec{A} = 2\\hat{i} + 3\\hat{j} + 4\\hat{k}\\), \\(\\vec{B} = 4\\hat{i} + 6\\hat{j} - 8\\hat{k}\\).</p>',
      answer: '(i) Antiparallel; (ii) Neither (Nothing)',
      solutionHtml: '<p>(i) \\(\\frac{3}{-9} = \\frac{-4}{12} = \\frac{5}{-15} = -\\frac{1}{3} < 0 \\implies\\) <strong>Antiparallel</strong>.<br/>(ii) \\(\\frac{2}{4} = \\frac{3}{6} = \\frac{1}{2} \\neq \\frac{4}{-8} \\implies\\) <strong>Neither</strong>.</p>'
    },
    {
      qNo: 28,
      tag: 'Q.',
      syllabusTag: 'Vector Projection',
      questionHtml: '<p>(i) Find the component of \\(\\vec{A} = 3\\hat{i} + 4\\hat{j}\\) along \\(\\vec{B} = \\hat{i} + \\hat{j}\\) (both scalar and vector form).<br/>(ii) If \\(\\vec{A} = \\hat{i} + 3\\hat{j}\\) and \\(\\vec{B} = 3\\hat{i} + 4\\hat{j}\\), find the component of \\(\\vec{A}\\) perpendicular to \\(\\vec{B}\\).<br/>(iii) If \\(\\vec{A} = 4\\hat{i} - 2\\hat{j}\\) and \\(\\vec{B} = 3\\hat{i} + 4\\hat{j}\\), find the component of \\(\\vec{A}\\) perpendicular to \\(\\vec{B}\\).</p>',
      answer: '(i) Scalar: \\(\\frac{7}{\\sqrt{2}}\\), Vector: \\(\\frac{7}{2}(\\hat{i}+\\hat{j})\\); (ii) \\(-\\frac{4}{5}\\hat{i}+3\\hat{j}\\) (Wait: \\(\\hat{i}+3\\hat{j} - \\frac{9\\hat{i}+12\\hat{j}}{5} = -\\frac{4}{5}\\hat{i}+\\frac{3}{5}\\hat{j}\\)); (iii) \\(\\frac{88\\hat{i}-66\\hat{j}}{25}\\)',
      solutionHtml: '<p>(i) Scalar component \\(= \\frac{\\vec{A}\\cdot\\vec{B}}{B} = \\frac{3+4}{\\sqrt{2}} = \\frac{7}{\\sqrt{2}}\\). Vector form \\(= \\frac{7}{\\sqrt{2}}\\left(\\frac{\\hat{i}+\\hat{j}}{\\sqrt{2}}\\right) = \\frac{7}{2}(\\hat{i}+\\hat{j})\\).<br/>(ii) Parallel component \\(= \\left(\\frac{3+12}{5}\\right)\\left(\\frac{3\\hat{i}+4\\hat{j}}{5}\\right) = \\frac{3}{5}(3\\hat{i}+4\\hat{j})\\). Perpendicular component \\(\\vec{A}_\\perp = \\vec{A} - \\vec{A}_\\parallel = (\\hat{i}+3\\hat{j}) - \\frac{9\\hat{i}+12\\hat{j}}{5} = -\\frac{4}{5}\\hat{i} + \\frac{3}{5}\\hat{j}\\) (check: \\(\\vec{A}_\\perp \\cdot \\vec{B} = -\\frac{12}{5} + \\frac{12}{5} = 0\\)).<br/>(iii) \\(\\vec{A}_\\parallel = \\frac{12-8}{5}\\left(\\frac{3\\hat{i}+4\\hat{j}}{5}\\right) = \\frac{12\\hat{i}+16\\hat{j}}{25}\\), so \\(\\vec{A}_\\perp = (4\\hat{i}-2\\hat{j}) - \\frac{12\\hat{i}+16\\hat{j}}{25} = \\frac{88\\hat{i}-66\\hat{j}}{25}\\).</p>',
      diagram: {
        caption: 'Parallel & perpendicular projection geometry (Book p. 34)',
        page: 36,
        kind: 'solution',
        box: [240, 560, 445, 895]
      }
    },
    {
      qNo: 29,
      tag: 'Q.',
      syllabusTag: 'Direction Cosines',
      questionHtml: '<p>(i) Find the direction cosines of \\(\\vec{A} = 2\\hat{i} + 3\\hat{j} + 6\\hat{k}\\).<br/>(ii) Given \\(\\vec{A} = 3\\hat{i} + 4\\hat{j} + 5\\hat{k}\\), find: (a) direction cosines, (b) component along \\(x\\)-axis, (c) component along \\(y\\)-axis, (d) component along \\(z\\)-axis, (e) component on \\(x\\text{–}y\\) plane, (f) component on \\(y\\text{–}z\\) plane.</p>',
      answer: '(i) \\(\\frac{2}{7}, \\frac{3}{7}, \\frac{6}{7}\\); (ii)(a) \\(\\frac{3}{5\\sqrt{2}}, \\frac{4}{5\\sqrt{2}}, \\frac{5}{5\\sqrt{2}}\\), (b) \\(3\\hat{i}\\), (c) \\(4\\hat{j}\\), (d) \\(5\\hat{k}\\), (e) \\(3\\hat{i}+4\\hat{j}\\), (f) \\(4\\hat{j}+5\\hat{k}\\)',
      solutionHtml: '<p>(i) \\(|\\vec{A}| = \\sqrt{4+9+36} = 7 \\implies \\cos\\alpha = \\frac{2}{7},\\; \\cos\\beta = \\frac{3}{7},\\; \\cos\\gamma = \\frac{6}{7}\\).<br/>(ii) \\(|\\vec{A}| = \\sqrt{9+16+25} = 5\\sqrt{2}\\). Thus direction cosines are \\(\\frac{3}{5\\sqrt{2}}, \\frac{4}{5\\sqrt{2}}, \\frac{1}{\\sqrt{2}}\\), axial components are \\(3\\hat{i}, 4\\hat{j}, 5\\hat{k}\\), and planar projections are \\(3\\hat{i}+4\\hat{j}\\) (x-y plane) and \\(4\\hat{j}+5\\hat{k}\\) (y-z plane).</p>'
    },
    {
      qNo: 30,
      tag: 'Q.',
      syllabusTag: 'Cross Product',
      questionHtml: '<p>(i) If \\(\\vec{a} = 3\\hat{i} + 4\\hat{j}\\) and \\(\\vec{b} = 2\\hat{i} + 5\\hat{j}\\), find \\(\\vec{a} \\times \\vec{b}\\).<br/>(ii) If \\(\\vec{a} = 4\\hat{i} + 7\\hat{j}\\) and \\(\\vec{b} = 2\\hat{i} + 3\\hat{j}\\), find \\(\\vec{a} \\times \\vec{b}\\) and verify \\(\\vec{a} \\times \\vec{b} = -(\\vec{b} \\times \\vec{a})\\).</p>',
      answer: '(i) \\(7\\hat{k}\\), (ii) \\(-2\\hat{k}\\); \\(\\vec{b}\\times\\vec{a} = 2\\hat{k}\\)',
      solutionHtml: '<p>(i) \\(\\vec{a}\\times\\vec{b} = (3\\hat{i}+4\\hat{j})\\times(2\\hat{i}+5\\hat{j}) = 15(\\hat{i}\\times\\hat{j}) + 8(\\hat{j}\\times\\hat{i}) = 15\\hat{k} - 8\\hat{k} = 7\\hat{k} = \\vec{C}\\) (where \\(\\vec{C}\\perp\\vec{a}, \\vec{C}\\perp\\vec{b}\\)).<br/>(ii) \\(\\vec{a}\\times\\vec{b} = 12\\hat{k} - 14\\hat{k} = -2\\hat{k}\\), whereas \\(\\vec{b}\\times\\vec{a} = 14\\hat{k} - 12\\hat{k} = +2\\hat{k} = -(\\vec{a}\\times\\vec{b})\\).</p>'
    },
    {
      qNo: 31,
      tag: 'PYQ',
      syllabusTag: 'Practice Section',
      questionHtml: '<p>If the sum of two unit vectors is a unit vector, then find the magnitude of their difference.</p>',
      answer: '\\(\\sqrt{3}\\)',
      solutionHtml: '<p>Let \\(|\\hat{n}_1| = |\\hat{n}_2| = 1\\) and \\(|\\hat{n}_1 + \\hat{n}_2| = 1\\):<br/>$$1 = 1 + 1 + 2\\cos\\theta \\implies \\cos\\theta = -\\frac{1}{2} \\implies \\theta = 120^\\circ$$<br/>Difference magnitude: \\(n_d = \\sqrt{1 + 1 - 2\\cos 120^\\circ} = \\sqrt{2 - 2(-1/2)} = \\sqrt{3}\\).</p>'
    },
    {
      qNo: 32,
      tag: 'PYQ',
      syllabusTag: 'Practice Section',
      questionHtml: '<p>If vector \\(\\vec{A} = 2\\hat{i} + 3\\hat{j} - \\hat{k}\\) and \\(\\vec{B} = -4\\hat{i} - 6\\hat{j} - \\lambda\\hat{k}\\) are perpendicular to each other, find the value of \\(\\lambda\\).</p>',
      answer: '\\(\\lambda = +26\\) (Note: check sign \\(-1(-\\lambda) = +\\lambda \\implies -26 + \\lambda = 0 \\implies \\lambda = +26\\), wait: \\(2(-4) + 3(-6) + (-1)(-\\lambda) = -8 - 18 + \\lambda = 0 \\implies \\lambda = +26\\))',
      solutionHtml: '<p>Since \\(\\vec{A} \\perp \\vec{B}\\), \\(\\vec{A}\\cdot\\vec{B} = 0\\):<br/>$$2(-4) + 3(-6) + (-1)(-\\lambda) = 0 \\implies -8 - 18 + \\lambda = 0 \\implies \\lambda = +26$$</p>'
    },
    {
      qNo: 33,
      tag: 'PYQ',
      syllabusTag: 'Practice Section',
      questionHtml: '<p>If \\(\\vec{a}_1\\) and \\(\\vec{a}_2\\) are two non-collinear unit vectors and \\(|\\vec{a}_1 + \\vec{a}_2| = \\sqrt{3}\\), then find the value of \\((\\vec{a}_1 - \\vec{a}_2)\\cdot(2\\vec{a}_1 + \\vec{a}_2)\\).</p>',
      answer: '\\(\\frac{1}{2}\\)',
      solutionHtml: '<p>\\(a_1 = a_2 = 1\\) and \\(1 + 1 + 2\\cos\\theta = 3 \\implies \\cos\\theta = \\frac{1}{2}\\).<br/>Now: $$(\\vec{a}_1 - \\vec{a}_2)\\cdot(2\\vec{a}_1 + \\vec{a}_2) = 2a_1^2 - a_2^2 - a_1 a_2 \\cos\\theta = 2 - 1 - \\frac{1}{2} = \\frac{1}{2}$$</p>'
    },
    {
      qNo: 34,
      tag: 'SSSQ',
      syllabusTag: '12th Electrostatics Bridge',
      questionHtml: '<p>In 12th class Electrostatics, a positive point charge \\(q\\) produces an electric field of magnitude \\(E = \\frac{kq}{r^2}\\) radially away from the charge. Find the net electric field at point \\(A\\) in the 4 following cases (a) equilateral triangle with \\(+q, +q\\); (b) equilateral triangle with \\(+3q, +2q\\); (c) circular ring with \\(q, 6q, 4q, 2q\\); (d) 12-charge clock face \\(+q\\) to \\(+12q\\).</p>',
      answer: '(a) \\(E\\sqrt{3}\\); (b) \\(E\\sqrt{19}\\); (c) \\(\\frac{5kq}{r^2}\\); (d) \\((12E + 6E\\sqrt{3})\\hat{i} - 6E\\hat{j}\\)',
      solutionHtml: '<p>(a) Two equal fields \\(E = \\frac{kq}{l^2}\\) at \\(60^\\circ \\implies E_{\\text{net}} = E\\sqrt{3}\\).<br/>(b) Fields \\(2E\\) and \\(3E\\) at \\(60^\\circ \\implies E_{\\text{net}} = \\sqrt{(2E)^2 + (3E)^2 + 2(2E)(3E)\\cos 60^\\circ} = E\\sqrt{19}\\).<br/>(c) Opposite charges give \\(4E - E = 3E\\) left and \\(6E - 2E = 4E\\) down at \\(90^\\circ \\implies E_{\\text{net}} = 5E = \\frac{5kq}{r^2}\\).<br/>(d) Cancelling diametrically opposite pairs leaves six \\(6E\\) vectors separated by \\(30^\\circ\\) each; resolving components gives \\(\\vec{E}_{\\text{net}} = (12E + 6E\\sqrt{3})\\hat{i} - 6E\\hat{j}\\).</p>',
      diagram: {
        caption: 'Electric field polygon & 12-charge clock superposition (Book p. 37)',
        page: 39,
        kind: 'question',
        box: [10, 15, 920, 965]
      }
    },
    {
      qNo: 35,
      tag: 'Q.',
      syllabusTag: 'Important Result Application',
      questionHtml: '<p>Two vectors \\(\\vec{P}\\) and \\(\\vec{Q}\\) have equal magnitudes. If the magnitude of \\(\\vec{P} + \\vec{Q}\\) is \\(n\\) times the magnitude of \\(\\vec{P} - \\vec{Q}\\), then find the angle between \\(\\vec{P}\\) and \\(\\vec{Q}\\).</p>',
      answer: '\\(\\cos^{-1}\\!\\left(\\frac{n^2 - 1}{n^2 + 1}\\right)\\)',
      solutionHtml: '<p>Since \\(|\\vec{P}| = |\\vec{Q}| = x\\), we have \\(|\\vec{P}+\\vec{Q}| = 2x\\cos(\\theta/2)\\) and \\(|\\vec{P}-\\vec{Q}| = 2x\\sin(\\theta/2)\\).<br/>Given \\(2x\\cos(\\theta/2) = n \\cdot 2x\\sin(\\theta/2) \\implies \\tan(\\theta/2) = \\frac{1}{n}\\).<br/>Using \\(\\cos\\theta = \\frac{1 - \\tan^2(\\theta/2)}{1 + \\tan^2(\\theta/2)} = \\frac{1 - 1/n^2}{1 + 1/n^2} = \\frac{n^2 - 1}{n^2 + 1} \\implies \\theta = \\cos^{-1}\\!\\left(\\frac{n^2 - 1}{n^2 + 1}\\right)\\).</p>'
    }
  ],
  mnemonics: [
    {
      title: 'SKC: Don’t Over-PhD Vectors ("Khopcha Opening Note")',
      trick: '"सुनो भाई, ये chapter वैसे तो Maths का है जो 12th में extreme detail में पढ़ोगे — यहाँ उतना ही पढ़ना है जितना Physics में use होना है! जरूरत से ज्यादा PhD मत करो, बस जितना content यहाँ है उसे 3–4 बार rough copy में practice कर लो!"',
      mapping: 'Master vector resolution, dot/cross product, and angle rules through repetition rather than abstract vector-space theory.',
      pageRef: 21,
      memeDiagram: {
        caption: 'Book p. 21 — Saleem Sir Opening Advice on Vectors',
        page: 23,
        kind: 'meme',
        box: [105, 35, 360, 475]
      }
    },
    {
      title: 'SKC: Parallel Shifting = Mouse Cursor Rule',
      trick: '"देख भाई, अपनी जरूरत के अनुसार vector को parallelly shift कर सकते हैं जैसे computer के mouse का cursor sign होता है! Direction बदली = vector बदला, Magnitude बदला = vector बदला, दोनों same = vector same!"',
      mapping: 'Vectors are free vectors in Mechanics unless bound to a line of action (torque); always shift tail-to-tail to read angle θ.',
      pageRef: 23,
      memeDiagram: {
        caption: 'Book p. 23 — SKC Mouse Cursor Parallel Shifting Box',
        page: 25,
        kind: 'meme',
        box: [705, 25, 985, 480]
      }
    },
    {
      title: 'SKC: Resultant Direction Formula — "Bhoolna Mat Warna Pitayi Hogi!"',
      trick: '"देख भाई काम की बात यह है कि tan α = (b sin θ)/(a + b cos θ) — ये formula गलती से भी मत भूलना वरना पिटाई होगी! और अगर resultant R ने b के साथ angle β बनाया तो tan β = (a sin θ)/(b + a cos θ)!"',
      mapping: 'In the resultant angle tangent formula, the vector with which angle is measured sits ALONE in the denominator!',
      pageRef: 24,
      memeDiagram: {
        caption: 'Book p. 24 — Resultant Angle Warning Box',
        page: 26,
        kind: 'meme',
        box: [705, 515, 975, 965]
      }
    },
    {
      title: 'SKC: Polygon Law — First Tail to Last Head',
      trick: '"Resultant vector को draw करने के लिए पहले की Tail को Last के Head से Join कर दो! और closed polygon में A⃗ + B⃗ + C⃗ + D⃗ = 0⃗ (direction arbitrary = Jo Man Kre)!"',
      mapping: 'Graphical sum of N head-to-tail vectors closes from the very first tail to the very last head.',
      pageRef: 27,
      memeDiagram: {
        caption: 'Book p. 27 — SKC Polygon Law Box',
        page: 29,
        kind: 'meme',
        box: [425, 505, 625, 965]
      }
    },
    {
      title: 'SKC: Meaning of Minus Sign Across All Physics',
      trick: '"पूरी Physics में किसी vector physical quantity में (−) sign का मतलब सिर्फ इतना होगा कि जिधर आपने +ve direction मानी है, physical quantity की direction उसके opposite है! [(-) मतलब direction से लेना-देना]"',
      mapping: 'A negative sign in displacement, velocity, acceleration, or force strictly indicates reversal relative to the chosen positive axis.',
      pageRef: 28,
      memeDiagram: {
        caption: 'Book p. 28 — SKC Negative Sign in Physics Box',
        page: 30,
        kind: 'meme',
        box: [770, 95, 995, 560]
      }
    },
    {
      title: 'SKC: Component Breaking Trick (Hulk Box)',
      trick: '"अब हम vector का सबसे ज्यादा important part पढ़ने जा रहे हैं जो Electrostatics & Mechanics में कम से कम एक करोड़ बार use होगा! कुछ नहीं करना — बस सारे forces को x-y में तोड़ लो और individually x और y में collect करके answer लिख दो!"',
      mapping: 'Resolve every oblique vector into x and y components, sum ΣFx and ΣFy separately, then combine.',
      pageRef: 31,
      memeDiagram: {
        caption: 'Book p. 31 — Hulk Component Resolution SKC Box',
        page: 33,
        kind: 'meme',
        box: [315, 495, 540, 970]
      }
    },
    {
      title: 'SKC: Parallel / Anti-Parallel / Perpendicular Quick Test',
      trick: '"A⃗, B⃗ parallel है या anti-parallel है या ⊥ है या कुछ नहीं — ये पता करने के लिए cos θ = (A⃗·B⃗)/(AB) निकाल लो! θ = 0° ⇒ parallel, θ = 180° ⇒ anti-parallel, θ = 90° ⇒ ⊥!"',
      mapping: 'Also check component ratios Ax/Bx = Ay/By = Az/Bz = n (n>0 parallel, n<0 antiparallel); A⃗·B⃗ = 0 guarantees perpendicularity.',
      pageRef: 34,
      memeDiagram: {
        caption: 'Book p. 34 — SKC Parallel/Perpendicular Box',
        page: 36,
        kind: 'meme',
        box: [5, 75, 225, 535]
      }
    },
    {
      title: 'SKC: Cyclic Cross Product Chant ("i j k i j k...")',
      trick: '"अब याद करने का तरीका सुन — जबान से बोलो: i j k i j k i j... और sequence catch करो! i और j के बाद k आया तो î × ĵ = k̂, j और k के बाद i आया तो ĵ × k̂ = î! अगर sequence उल्टा हुआ तो minus लगा दो जैसे ĵ × î = −k̂!"',
      mapping: 'Clockwise sequence i → j → k → i gives positive third unit vector; anticlockwise gives negative.',
      pageRef: 36,
      memeDiagram: {
        caption: 'Book p. 36 — Cyclic i-j-k Cross Product Circle & Chant',
        page: 38,
        kind: 'meme',
        box: [5, 45, 330, 560]
      }
    }
  ],
  importantPoints: [
    {
      title: 'Kaam Ka Dabba: Complete Resultant Formulas & Angle Bisector Shortcuts',
      category: 'Kaam Ka Dabba',
      detailHtml: `
        <ul>
          <li>\\(R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}\\), \\(\\tan\\alpha = \\frac{B\\sin\\theta}{A + B\\cos\\theta}\\) (angle with \\(\\vec{A}\\))</li>
          <li>Range: \\(|A - B| \\le R \\le A + B\\). Max at \\(\\theta=0^\\circ\\), Min at \\(\\theta=180^\\circ\\), \\(\\sqrt{A^2+B^2}\\) at \\(90^\\circ\\).</li>
          <li><strong>If \\(|\\vec{A}| = |\\vec{B}| = A\\):</strong> \\(R = 2A\\cos(\\theta/2)\\) along the angle bisector!
            <ul>
              <li>\\(\\theta = 0^\\circ \\implies R = 2A\\)</li>
              <li>\\(\\theta = 60^\\circ \\implies R = A\\sqrt{3}\\)</li>
              <li>\\(\\theta = 90^\\circ \\implies R = A\\sqrt{2}\\)</li>
              <li>\\(\\theta = 120^\\circ \\implies R = A\\)</li>
              <li>\\(\\theta = 180^\\circ \\implies R = 0\\)</li>
            </ul>
          </li>
        </ul>
      `,
      diagram: {
        caption: 'Book p. 27 — #काम का डब्बा Vector Addition Master Box',
        page: 29,
        kind: 'dabba',
        box: [10, 15, 770, 480]
      }
    },
    {
      title: 'Equal Magnitude Subtraction Identity (Important Result)',
      category: 'Formula',
      detailHtml: `
        <p>If \\(|\\vec{A}| = |\\vec{B}| = x\\) and angle between them is \\(\\theta\\):</p>
        <div class="formula-callout">$$|\\vec{A} + \\vec{B}| = 2x\\cos\\frac{\\theta}{2}, \\qquad |\\vec{A} - \\vec{B}| = 2x\\sin\\frac{\\theta}{2}$$</div>
        <p><em>(Print correction note: Book p. 37 prints \\(\\cos\\theta/2\\) on the second line by typo; vector subtraction magnitude uses \\(\\sin\\theta/2\\) as verified in Q.35 immediately below it!)</em></p>
      `,
      diagram: {
        caption: 'Book p. 37 — Important Result & Equal Magnitude Formula',
        page: 39,
        kind: 'dabba',
        box: [410, 505, 860, 985]
      }
    },
    {
      title: 'VVVVVVVVV Important: Orthogonality & Component Ratio Tests',
      category: 'Formula',
      detailHtml: `
        <ul>
          <li>If two vectors are perpendicular: \\(\\vec{A}\\cdot\\vec{B} = 0\\).</li>
          <li>If \\(\\frac{A_x}{B_x} = \\frac{A_y}{B_y} = \\frac{A_z}{B_z} = n\\): \\(n > 0 \\implies\\) parallel, \\(n < 0 \\implies\\) anti-parallel.</li>
          <li>Vector projection of \\(\\vec{A}\\) along \\(\\vec{B}\\): \\(\\vec{A}_\\parallel = \\left(\\frac{\\vec{A}\\cdot\\vec{B}}{B}\\right)\\hat{B}\\); perpendicular component: \\(\\vec{A}_\\perp = \\vec{A} - \\vec{A}_\\parallel\\).</li>
        </ul>
      `,
      diagram: {
        caption: 'Book p. 33 — Perpendicular & Parallel Component Rules',
        page: 35,
        kind: 'dabba',
        box: [505, 505, 975, 975]
      }
    }
  ]
};
