import { Chapter } from '../types/book';

export const ch8RayOptics: Chapter = {
  id: 'ch-8',
  number: 8,
  title: 'Ray Optics and Optical Instruments',
  bookPageRange: 'pp. 225–278',
  pdfPageStart: 230,
  notes: [
    {
      heading: '1. Laws of Reflection, Real/Virtual Object & Image, Plane Mirror',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><em>"Dekh bhai, is chapter mein purane kisi gyaan ki zaroorat nahi — ye independent chapter hai! Mains mein formula-oriented aur Advance mein law application poochhe jaate hain."</em></p>
        <ul>
          <li><strong>Laws of Reflection:</strong> Incident ray (\\(\\hat{e}_1\\)), reflected ray (\\(\\hat{e}_2\\)), and normal (\\(\\hat{n}\\)) lie in the same plane; \\(\\angle i = \\angle r\\); single reflection deviation \\(\\delta = 180^\\circ - 2i\\).</li>
          <li><strong>Vector Form of Reflection:</strong>
            <div class="formula-callout">$$\\hat{e}_2 = \\hat{e}_1 - 2(\\hat{e}_1 \\cdot \\hat{n})\\hat{n}$$</div>
          </li>
          <li><strong>Object & Image Classification:</strong> Object = intersection of incident rays (diverging \\(\\to\\) Real Object; converging \\(\\to\\) Virtual Object). Image = intersection of reflected/refracted rays (actually meeting \\(\\to\\) Real Image; appearing to diverge \\(\\to\\) Virtual Image).</li>
          <li><strong>Plane Mirror Basics:</strong> Perpendicular distance of object equals distance of image; minimum mirror length to view full height \\(H\\) of a person is \\(H/2\\).</li>
          <li><strong>Mirror Rotation:</strong> Keeping mirror fixed, rotating incident ray by \\(\\theta\\) CW rotates reflected ray by \\(\\theta\\) ACW. Keeping incident ray fixed, rotating mirror by \\(\\theta\\) rotates reflected ray by \\(2\\theta\\) in the <strong>same sense</strong>.</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Vector reflection, Real/Virtual Object & Image ray diagrams (Book pp. 225–226)',
          page: 230,
          kind: 'theory',
          box: [365, 25, 895, 485]
        },
        {
          caption: 'Minimum mirror height H/2 derivation (Book p. 228)',
          page: 233,
          kind: 'theory',
          box: [265, 65, 855, 535]
        }
      ]
    },
    {
      heading: '2. Spherical Mirrors — Focal Length, Mirror Formula & Magnification',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>For paraxial rays (small angle \\(\\theta\\) with principal axis, small aperture): \\(f = R/2\\). General marginal ray relation: \\(BP = R - \\frac{R}{2}\\sec\\theta\\).</p>
        <div class="formula-callout">$$\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f} \\implies v = \\frac{uf}{u - f}, \\qquad m = \\frac{h_I}{h_O} = -\\frac{v}{u} = \\frac{f}{f - u}$$</div>
        <ul>
          <li><strong>Sign Convention:</strong> Measure all distances from the Pole (\\(P\\)). Direction of incident ray is taken as \\(+\\text{ve}\\). Concave mirror \\(f < 0\\); Convex mirror \\(f > 0\\).</li>
          <li><strong>Longitudinal Magnification (small axial object \\(du\\)):</strong> \\(dv = -m^2\\,du\\) (length of image \\(= m^2\\times\\) object length).</li>
          <li><strong>Area & Volume Magnification (small transverse object):</strong> \\(A_{\\text{img}} = m^2 A_{\\text{obj}}\\), \\(V_{\\text{img}} = m^4 V_{\\text{obj}}\\) (for small cube).</li>
          <li><strong>Velocity of Image wrt Mirror:</strong>
            $$(\\vec{v}_{I/M})_{\\parallel\\text{ PA}} = -m^2 (\\vec{v}_{O/M})_{\\parallel\\text{ PA}}, \\qquad (\\vec{v}_{I})_{\\perp\\text{ PA}} = m\\,(\\vec{v}_O)_{\\perp\\text{ PA}} \\;(\\text{on PA})$$
            For plane mirror (\\(m = -1\\)): \\((\\vec{v}_{I/M})_{\\perp} = -\\vec{v}_{O/M}\\) and \\((\\vec{v}_{I/M})_{\\parallel} = \\vec{v}_{O/M}\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Marginal vs Paraxial rays & Focal plane (Book p. 230)',
          page: 235,
          kind: 'theory',
          box: [285, 115, 895, 520]
        },
        {
          caption: 'Concave & Convex mirror ray diagram summary tables (Book pp. 233–234)',
          page: 238,
          kind: 'theory',
          box: [295, 55, 875, 915]
        }
      ]
    },
    {
      heading: '3. Refraction, Snell’s Law, Parallel Slabs, TIR & Apparent Depth',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Snell’s Law & Deviation:</strong> \\(\\mu_1\\sin i = \\mu_2\\sin r\\), frequency stays constant while wavelength & speed change (\\(v = c/\\mu\\)), deviation \\(\\delta = |i - r|\\).</li>
          <li><strong>Parallel Multilayer Slabs (Important for Adv):</strong> \\(\\mu_1\\sin\\theta_1 = \\mu_2\\sin\\theta_2 = \\dots = \\text{const.}\\). If outer media are identical, emergent ray is parallel to incident ray (\\(\\delta_{\\text{net}} = 0\\)).</li>
          <li><strong>Total Internal Reflection (TIR):</strong> When light travels from denser (\\(\\mu_D\\)) to rarer (\\(\\mu_R\\)) medium with \\(i > \\theta_c\\):
            <div class="formula-callout">$$\\sin\\theta_c = \\frac{\\mu_R}{\\mu_D} = \\frac{v_{\\text{denser}}}{v_{\\text{rarer}}}$$</div>
            Deviation vs \\(i\\) graph: continuous refraction \\(\\delta = r - i\\) up to \\(\\theta_c\\) (max \\(90^\\circ - \\theta_c\\)), discontinuous jump to \\(180^\\circ - 2\\theta_c\\), then linear decrease \\(\\delta = 180^\\circ - 2i\\).
          </li>
          <li><strong>Apparent Depth & Speed (Normal Viewing):</strong>
            $$h_{\\text{app}} = h_0\\frac{\\mu_{\\text{observer}}}{\\mu_{\\text{object}}}, \\qquad d_{\\text{app}} = \\mu_{\\text{obs}}\\sum \\frac{d_i}{\\mu_i}, \\qquad v_{\\text{app}} = v_0\\frac{\\mu_{\\text{obs}}}{\\mu_{\\text{obj}}}$$
          </li>
          <li><strong>Normal Shift & Lateral Shift through Slab of thickness \\(t\\):</strong>
            $$\\text{Normal Shift} = t\\left(1 - \\frac{\\mu_{\\text{medium}}}{\\mu_{\\text{slab}}}\\right) \\;\\text{(along incident ray)}, \\qquad \\text{Lateral Shift } d = \\frac{t\\sin(i - r)}{\\cos r}$$
          </li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'TIR δ vs i discontinuous graph & Snell multilayer invariance (Book pp. 242–243)',
          page: 248,
          kind: 'graph',
          box: [225, 35, 555, 455]
        },
        {
          caption: 'Apparent depth bird-fish box & Lateral shift geometry (Book pp. 245, 262)',
          page: 250,
          kind: 'theory',
          box: [675, 55, 920, 445]
        }
      ]
    },
    {
      heading: '4. Curved Surface Refraction, Thin Lenses, Cutting & Silvering',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Refraction at a Single Spherical Surface:</strong></p>
        <div class="formula-callout">$$\\frac{\\mu_2}{v} - \\frac{\\mu_1}{u} = \\frac{\\mu_2 - \\mu_1}{R}, \\qquad m = \\frac{\\mu_1 v}{\\mu_2 u}$$</div>
        <p><strong>Thin Lens with Different Media (\\(\\mu_1 \\mid \\mu_2 \\mid \\mu_3\\)):</strong> \\(\\frac{\\mu_3}{v} - \\frac{\\mu_1}{u} = \\frac{\\mu_3 - \\mu_2}{R_2} + \\frac{\\mu_2 - \\mu_1}{R_1}\\).</p>
        <p><strong>Lens Maker’s & Thin Lens Formula (same outer medium \\(\\mu_m\\)):</strong></p>
        <div class="formula-callout">$$\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f} = \\left(\\frac{\\mu_L}{\\mu_m} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right), \\qquad v = \\frac{uf}{u+f}, \\qquad m = \\frac{v}{u} = \\frac{f}{u+f}$$</div>
        <ul>
          <li><strong>Displacement Method (fixed object–screen distance \\(D > 4f\\)):</strong> Two lens positions separated by \\(d\\) form sharp images of heights \\(h_{I_1}, h_{I_2}\\):
            $$f = \\frac{D^2 - d^2}{4D}, \\qquad m_1 m_2 = 1 \\implies h_O = \\sqrt{h_{I_1} h_{I_2}}$$
          </li>
          <li><strong>Power (Dioptre, \\(f\\) in m) & Lenses in Contact:</strong> \\(P_{\\text{lens}} = +\\frac{1}{f}\\), \\(P_{\\text{mirror}} = -\\frac{1}{f}\\), single curved surface \\(P = \\frac{\\mu_2 - \\mu_1}{R}\\). In contact: \\(P_{\\text{net}} = \\sum P_i = \\sum \\frac{1}{f_i}\\).</li>
          <li><strong>Cutting of Equiconvex Lens:</strong> Cut horizontally along PA \\(\\implies\\) focal length stays \\(f\\). Cut vertically into two plano-convex halves \\(\\implies P_1 = P_2 = P/2\\), \\(f_1 = f_2 = 2f\\).</li>
          <li><strong>Silvering of Lens:</strong> Ray crosses lens twice + reflects once: \\(P_{\\text{net}} = 2P_L + P_m = -\\frac{1}{f_{\\text{eq}}}\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Convex & Concave lens u–v hyperbolic graphs (Book p. 254)',
          page: 259,
          kind: 'graph',
          box: [45, 55, 920, 535]
        },
        {
          caption: 'Cutting & Silvering of thin lens equivalent power (Book p. 260)',
          page: 265,
          kind: 'theory',
          box: [45, 35, 735, 495]
        }
      ]
    },
    {
      heading: '5. Prism, Minimum/Maximum Deviation & Thin Prism',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <div class="formula-callout">$$r_1 + r_2 = A, \\qquad \\delta_{\\text{net}} = i + e - A, \\qquad 1\\cdot\\sin i = \\mu\\sin r_1, \\quad \\mu\\sin r_2 = 1\\cdot\\sin e$$</div>
        <ul>
          <li><strong>Minimum Deviation (\\(\\delta_{\\min}\\)):</strong> Occurs symmetrically when \\(i = e\\) and \\(r_1 = r_2 = A/2\\):
            $$\\delta_{\\min} = 2i - A, \\qquad \\mu = \\frac{\\sin\\left(\\frac{\\delta_{\\min} + A}{2}\\right)}{\\sin(A/2)}$$
            <em>(In equilateral/isosceles prism at minimum deviation, internal ray is parallel to base!)</em></li>
          <li><strong>Maximum Deviation (grazing incidence/emergence):</strong> \\(i = 90^\\circ, e = i_g\\) or \\(e = 90^\\circ, i = i_g \\implies \\delta_{\\max} = i_g + 90^\\circ - A\\).</li>
          <li><strong>All Rays TIR (No Emergence):</strong> \\(A > 2\\theta_c\\). <strong>All Rays Emerge Out:</strong> \\(A < \\theta_c\\) (or check grazing condition \\(i > i_g\\)).</li>
          <li><strong>Thin Prism (small \\(A\\)):</strong> \\(\\delta = (\\mu - 1)A\\); virtual image transverse shift \\(h = d\\tan\\delta\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Prism δ vs i curve & minimum deviation symmetry (Book p. 264)',
          page: 269,
          kind: 'graph',
          box: [345, 115, 595, 480]
        }
      ]
    },
    {
      heading: '6. Optical Instruments — Microscopes & Astronomical Telescope',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>Near point of normal eye \\(D = 25\\,\\text{cm}\\), far point \\(= \\infty\\). Magnifying power \\(\\text{MP} = \\beta/\\alpha\\).</p>
      `,
      tables: [
        {
          headers: ['Instrument', 'Final Image at Infinity (Relaxed Eye)', 'Final Image at Near Point (\\(v = -D\\))'],
          rows: [
            ['Simple Microscope', '\\(\\text{MP} = \\frac{D}{f}\\)', '\\(\\text{MP} = 1 + \\frac{D}{f}\\)'],
            ['Compound Microscope (\\(L = |v_o| + |u_e|\\))', '\\(\\text{MP} = \\frac{v_o}{u_o}\\cdot\\frac{D}{f_e}\\)', '\\(\\text{MP} = \\frac{v_o}{u_o}\\left(1 + \\frac{D}{f_e}\\right)\\)'],
            ['Astronomical Telescope (\\(L = f_o + |u_e|\\))', '\\(\\text{MP} = -\\frac{f_o}{f_e}\\), \\(L = f_o + f_e\\)', '\\(\\text{MP} = -\\frac{f_o}{f_e}\\left(1 + \\frac{f_e}{D}\\right)\\)']
          ]
        }
      ],
      diagrams: [
        {
          caption: 'Simple Microscope, Compound Microscope & Telescope ray diagrams (Book pp. 267–269)',
          page: 272,
          kind: 'theory',
          box: [145, 35, 835, 935]
        }
      ]
    },
    {
      heading: '7. Dispersion, Achromatism, Eye Defects, Resolving Power & Inclined Plane Mirrors (Removed from Mains 2025)',
      syllabusTag: 'Removed from Mains 2025',
      contentHtml: `
        <p><em>Marked in book as <strong>(Removed from JEE Mains 2025 — kept for JEE Advanced & revision)</strong>:</em></p>
        <ul>
          <li><strong>Eye Defects:</strong> Myopia (near-sighted, concave lens \\(P = -1/\\text{FP}\\)); Hypermetropia (far-sighted, convex lens focusing \\(25\\,\\text{cm}\\) object at near point); Presbyopia (bifocal); Astigmatism (cylindrical lens).</li>
          <li><strong>Dispersion by Thin Prism:</strong> Angular dispersion \\(\\theta = (\\mu_V - \\mu_R)A\\), dispersive power \\(\\omega = \\frac{\\mu_V - \\mu_R}{\\mu_Y - 1}\\), where \\(\\mu_Y = \\frac{\\mu_V + \\mu_R}{2}\\).</li>
          <li><strong>Prism Combinations:</strong> Dispersion without deviation: \\(A' = -\\frac{\\mu - 1}{\\mu' - 1}A\\); Deviation without dispersion (Achromatic): \\(A' = -\\frac{\\mu_V - \\mu_R}{\\mu'_V - \\mu'_R}A\\).</li>
          <li><strong>Chromatic Aberration in Lenses:</strong> Longitudinal aberration \\(\\text{LCA} = f_R - f_V = \\omega f\\); Achromatic doublet condition: \\(\\frac{\\omega_1}{f_1} + \\frac{\\omega_2}{f_2} = 0\\).</li>
          <li><strong>Resolving Power:</strong> Telescope \\(\\text{RP} = \\frac{1}{\\Delta\\theta} = \\frac{a}{1.22\\lambda}\\); Microscope \\(\\text{RP} = \\frac{2\\mu\\sin\\theta}{1.22\\lambda}\\).</li>
          <li><strong>Number of Images in Inclined Plane Mirrors (\\(\\theta\\)):</strong> Let \\(n = 360^\\circ/\\theta\\). If even \\(\\implies n-1\\); if odd & symmetric \\(\\implies n-1\\); if odd & asymmetric \\(\\implies n\\); otherwise use crisscross angle table stopping at \\(\\ge 180^\\circ\\) (subtract 1 if sum of last two angles + \\(\\theta = 360^\\circ\\)).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Dispersion, Achromatic doublet, Eye defects & Inclined mirror crisscross (Book pp. 273–278)',
          page: 281,
          kind: 'theory',
          box: [45, 35, 920, 965]
        }
      ]
    }
  ],
  questions: [
    {
      qNo: 1,
      tag: 'Q.',
      syllabusTag: 'Removed from Mains 2025',
      questionHtml: `<p><strong>Plane Mirror Location, FOV & Parabolic Reflection (Book pp. 227–229):</strong><br>1. Locate images for: (1) object at \\((-3,-4)\\) with \\(y\\)-axis mirror, (2) \\((0,5)\\) with \\(45^\\circ\\) mirror, (3) \\((3,0)\\) with \\(45^\\circ\\) mirror, (4) object distance \\(r\\) at \\(60^\\circ\\) to mirror.<br>2. Man walks along line parallel to mirror of width \\(l\\) at distance \\(2d\\) while object is at distance \\(d\\) in front of mirror. Find time interval he sees the image.<br>3. A horizontal ray along \\(y = 1/2\\) strikes parabolic mirror \\(y^2 = x\\). Find total angular deviation after all reflections.<br>4. Vertical mirror & lens systems where object coincides with final image (pp. 229 (a)–(c)).</p>`,
      diagram: {
        caption: 'Plane mirror coordinates, moving observer & parabolic mirror (Book pp. 227–229)',
        page: 233,
        kind: 'question',
        box: [45, 535, 920, 980]
      },
      answer: `1. (3,-4), (5,0), (0,3), 2r cos60°=r; 2. 3l/v; 3. 180° (path retraces parallel)`,
      solutionHtml: `<p>1. Use perpendicular reflection across the extended mirror line (even if partial!).<br>2. By similar triangles \\(\\Delta ABI \\sim \\Delta CDI\\), field of view intercept \\(CD = \\frac{QI}{PI}l = \\frac{3d}{d}l = 3l \\implies t = 3l/v\\).<br>3. Slope at \\(P(1/4, 1/2)\\) is \\(\\frac{dy}{dx} = \\frac{1}{2y} = 1 \\; (45^\\circ)\\). First reflection goes straight down (\\(i=45^\\circ\\)), hits opposite symmetric point at \\(y=-1/2\\) and reflects back parallel \\(\\implies \\delta_{\\text{net}} = 90^\\circ + 90^\\circ = 180^\\circ\\).</p>`
    },
    {
      qNo: 2,
      tag: 'Q.',
      questionHtml: `<p><strong>Spherical Mirror Drills (Book pp. 231–232, 234–235):</strong><br>1. Concave mirror (\\(f=20\\,\\text{cm}\\)), object at \\(30\\,\\text{cm}\\), height \\(3\\,\\text{mm}\\): find \\(v, m, h_I\\).<br>2. Concave mirror (\\(f=30\\,\\text{cm}\\)), object at \\(40\\,\\text{cm}\\): find \\(v, m\\).<br>3. Virtual object converging \\(20\\,\\text{cm}\\) behind concave mirror (\\(f=30\\,\\text{cm}\\)): find image.<br>4. Convex mirror (\\(f=30\\,\\text{cm}\\)), object at \\(40\\,\\text{cm}\\): find image.<br>5. Cut-mirror problems: (a) \\(f=20\\,\\text{cm}, u=-30\\,\\text{cm}\\), upper half shifted up \\(1\\,\\text{mm}\\) & lower down \\(2\\,\\text{mm}\\); (b) \\(f=30\\,\\text{cm}, u=-40\\,\\text{cm}\\), upper shifted up \\(2\\,\\text{mm}\\) & lower down \\(3\\,\\text{mm}\\). Find gap between the two images.</p>`,
      diagram: {
        caption: 'Spherical mirror & split-mirror image gap problems (Book pp. 232, 234–235)',
        page: 239,
        kind: 'question',
        box: [410, 520, 915, 985]
      },
      answer: `1. v=-60 cm, h_I=-6 mm; 2. v=-120, m=-3; 3. v=-12 cm; 4. v=+120/7 cm; 5(a) 9 mm, 5(b) 20 mm`,
      solutionHtml: `<p>5(a). \\(m = -2\\); shifting half-mirror by \\(y\\) shifts its image by \\((1 - m)y = 3y\\). Gap \\(= 3(1 + 2) = 9\\,\\text{mm}\\).<br>5(b). \\(m = -3\\); shifting by \\(2\\,\\text{mm}\\) up and \\(3\\,\\text{mm}\\) down gives relative shift \\((1 - (-3))(2+3) = 4\\times 5 = 20\\,\\text{mm}\\).</p>`
    },
    {
      qNo: 3,
      tag: 'SSSQ',
      questionHtml: `<p><strong>Two-Mirror & Coincident Image Systems (Book pp. 235–237):</strong><br>1. Two facing concave mirrors (\\(f_1 = 20, f_2 = 10\\)) with object \\(30\\,\\text{cm}\\) from \\(m_1\\) (1st reflection on \\(m_1\\)). Find mirror separation \\(d\\) so image forms back on object after (a) 2 reflections, (b) 3 reflections.<br>2. Facing mirrors \\(m_1 (f=20), m_2 (f=30)\\) separated by \\(100\\,\\text{cm}\\), object \\(2\\,\\text{mm}\\) high at \\(30\\,\\text{cm}\\) from \\(m_1\\): find final image & net magnification. Repeat if \\(m_2\\) is shifted down by \\(2\\,\\text{mm}\\) (trap: don't blindly apply \\(m_{\\text{net}} = m_1 m_2\\) for offset!).<br>3. Plane mirror \\(24\\,\\text{cm}\\) in front of object & convex mirror \\(16\\,\\text{cm}\\) behind it form coinciding images: find \\(f\\) of convex mirror.<br>4. Object between two identical concave mirrors (\\(f\\)) forms only ONE image: find \\(d\\).</p>`,
      diagram: {
        caption: 'Two-mirror coincidence & shifted-axis traps (Book pp. 235–237)',
        page: 241,
        kind: 'question',
        box: [50, 55, 920, 965]
      },
      answer: `1(b) d = 80 cm or 60 cm; 2. v₂ = −120 cm, m = +6; 3. f = +10 cm; 4. d = 4f or 2f`,
      solutionHtml: `<p>1(b). \\(I_1\\) is at \\(60\\,\\text{cm}\\) from \\(m_1\\). Either \\(I_1\\) hits CoC of \\(m_2\\) (\\(d = 60 + 20 = 80\\,\\text{cm}\\)) or pole of \\(m_2\\) (\\(d = 60\\,\\text{cm}\\)).<br>2. \\(v_1 = -60\\,\\text{cm}\\), \\(m_1 = -2\\) (\\(I_1\\) is \\(40\\,\\text{cm}\\) from \\(m_2\\)) \\(\\implies v_2 = -120\\,\\text{cm}\\), \\(m_2 = -3 \\implies m_{\\text{net}} = +6\\). When \\(m_2\\) shifts down by \\(2\\,\\text{mm}\\), image height wrt \\(m_2\\)’s PA becomes \\(-6\\,\\text{mm}\\) below PA₂!<br>3. Plane mirror forms image \\(24\\,\\text{cm}\\) behind it \\(= 8\\,\\text{cm}\\) behind convex mirror (\\(u=-40, v=+8 \\implies f=+10\\,\\text{cm}\\)).<br>4. Object at common CoC (\\(d=4f\\)) or common focus (\\(d=2f\\)).</p>`
    },
    {
      qNo: 4,
      tag: 'Q.',
      questionHtml: `<p><strong>Mirror Equations, Longitudinal, Area & Volume Magnification (Book pp. 237–239):</strong><br>1. Find object distance from concave mirror (\\(f=10\\,\\text{cm}\\)) if \\(|m|=4\\) (both real & virtual cases). Also find \\(f\\) if moving object \\(15\\,\\text{cm}\\) further from \\(25\\,\\text{cm}\\) drops magnification from \\(m_1\\) to \\(m_2\\) with \\(m_1/m_2 = 4\\).<br>2. Rod \\(AB\\) of length \\(30\\,\\text{cm}\\) lies along PA of concave mirror (\\(f=30\\,\\text{cm}\\)) with near end at \\(45\\,\\text{cm}\\). Find image length.<br>3. Thin rod of length \\(f/3\\) along PA of concave mirror forms real enlarged touching image. Find magnification.<br>4. Small \\(3\\,\\text{mm}\\) object at \\(30\\,\\text{cm}\\) (\\(f=20\\)): find image length. Small \\(1\\,\\text{mm}\\) cube at \\(30\\,\\text{cm}\\) (\\(f=20\\)): find image volume. Square/bent wire \\(ABCD\\) from \\(u=-30\\) to \\(-40\\) (\\(h=2\\,\\text{mm}, f=20\\)): find total wire-image length.</p>`,
      diagram: {
        caption: 'Axial rod, touching rod, small cube & wire ABCD image length (Book pp. 238–239)',
        page: 243,
        kind: 'question',
        box: [50, 35, 920, 495]
      },
      answer: `1. 12.5 or 7.5 cm; f=−20 cm; 2. 40 cm; 3. 3/2; 4. 1.2 mm; 16 mm³; 20.6 cm`,
      solutionHtml: `<p>2. \\(v_A = -90\\,\\text{cm}\\), \\(v_B = -50\\,\\text{cm} \\implies A'B' = 40\\,\\text{cm}\\).<br>3. End \\(B\\) touches itself at CoC (\\(2f\\)), so end \\(A\\) is at \\(-(2f - f/3) = -5f/3 \\implies v_A = -2.5f \\implies A'B' = f/2 \\implies |m| = \\frac{f/2}{f/3} = \\frac{3}{2}\\).<br>4. Small cube volume \\(= m^4 V_0 = 2^4(1) = 16\\,\\text{mm}^3\\). Wire \\(ABCD\\): \\(v_A=-60, h_{A'}=4\\,\\text{mm}\\); \\(v_C=-40, h_{D'}=2\\,\\text{mm} \\implies\\) total length \\(= 0.4 + 20 + 0.2 = 20.6\\,\\text{cm}\\).</p>`
    },
    {
      qNo: 5,
      tag: 'SSSQ',
      questionHtml: `<p><strong>Image Velocity & Lift SSSQ (Book pp. 239–240):</strong><br>1. Object at \\(40\\,\\text{cm}\\) moves at \\(2\\,\\text{cm/s}\\) toward concave mirror (\\(f=30\\,\\text{cm}\\)) while mirror moves at (a) \\(0\\), (b) \\(5\\,\\text{cm/s}\\) right. Find \\(\\vec{v}_I\\).<br>2. Particle at \\(30\\,\\text{cm}\\) (\\(f=20\\,\\text{m}\\)) moves at \\(10\\,\\text{m/s}\\) at \\(37^\\circ\\) above PA: find \\(\\vec{v}_I\\).<br>3. <strong>SSSQ (Lift + NLM + Optics):</strong> A lift accelerates upward at \\(2\\,\\text{m/s}^2\\) with a concave mirror (\\(f=20\\,\\text{m}\\)) at floor and two equal blocks \\(A, B\\) over a pulley (\\(B\\) initially \\(42\\,\\text{m}\\) above mirror, released at \\(t=0\\)). Find velocity of image of \\(B\\) at \\(t = 2\\,\\text{s}\\) as observed inside lift.</p>`,
      diagram: {
        caption: 'SSSQ: accelerating lift pulley + mirror velocity problem (Book p. 240)',
        page: 245,
        kind: 'question',
        box: [580, 45, 920, 495]
      },
      answer: `1(a) −18 î; 1(b) +32 î cm/s; 2. −32 î + 12 ĵ m/s; 3. +48 ĵ m/s`,
      solutionHtml: `<p>1(b). \\(m = -3 \\implies v_I - 5 = -9(2 - 5) \\implies v_I = +32\\hat{i}\\,\\text{cm/s}\\).<br>2. \\(m = -2\\); \\((v_I)_x = -4(8) = -32\\hat{i}\\), \\((v_I)_y = (-2)(-\\text{up? wait } m=-2 \\text{ gives } 2\\times 6\\hat{j}) \\implies \\vec{v}_I = -32\\hat{i} + 12\\hat{j}\\,\\text{m/s}\\).<br>3. Inside lift, \\(g_{\\text{eff}} = 10 + 2 = 12\\,\\text{m/s}^2\\), so downward acceleration of \\(B\\) is \\(a_B = \\frac{mg_{\\text{eff}}}{2m} = 6\\,\\text{m/s}^2\\). At \\(t=2\\,\\text{s}\\), \\(B\\) falls \\(\\frac{1}{2}(6)(4) = 12\\,\\text{m}\\) to \\(u = -30\\,\\text{m}\\) with \\(v_B = -12\\hat{j}\\,\\text{m/s}\\). Since \\(m = -20/(-30+20) = -2\\), \\(\\vec{v}_I = -(-2)^2(-12\\hat{j}) = +48\\hat{j}\\,\\text{m/s}\\).</p>`
    },
    {
      qNo: 6,
      tag: 'Q.',
      questionHtml: `<p><strong>Snell’s Law, Sphere, Slabs & TIR Practice (Book pp. 241–244):</strong><br>1. Ray strikes glass sphere (\\(\\mu = \\sqrt{3}\\)) at \\(60^\\circ\\): find net deviation in air, and exit angle if right half is immersed in water (\\(\\mu = \\sqrt{3/2}\\)).<br>2. Parallel slabs (\\(n=1, 2, 4, \\sqrt{3/2}, 1\\)) incident at \\(60^\\circ\\): find angles \\(\\theta_1, \\theta_2\\).<br>3. Bulb at depth \\(h=2\\,\\text{m}\\) in water (\\(\\mu=\\sqrt{2}\\)): find radius \\(R\\) of floating disc blocking all emergent rays.<br>4. Right-angled / \\(45^\\circ\\) block TIR at \\(AB\\) (\\(\\mu=\\sqrt{2}\\)) \\(\\implies\\) range of \\(\\theta\\).<br>5. Cylindrical light pipe (\\(\\mu\\)) in air: find range of \\(\\mu\\) so ALL rays entering front face undergo TIR along wall \\(PQ\\).<br>6. Concentric cylinders (\\(\\mu_{\\text{core}}=4, \\mu_{\\text{clad}}=3, \\mu_{\\text{in}}=6\\)): find angle \\(\\theta\\) for TIR at interface \\(AB\\).</p>`,
      diagram: {
        caption: 'TIR in right-angle block, optical fibre pipe & concentric cylinders (Book p. 243)',
        page: 248,
        kind: 'question',
        box: [55, 515, 920, 965]
      },
      answer: `1. δ=60°, e=45°; 2. θ₁=45°, θ₂=30°; 3. R = 2 m; 4. θ > 45°; 5. μ > √2; 6. θ ≤ sin⁻¹(√7/6)`,
      solutionHtml: `<p>3. \\(\\sin\\theta_c = 1/\\sqrt{2} \\implies \\theta_c = 45^\\circ \\implies R = h\\tan\\theta_c = 2\\,\\text{m}\\).<br>5. Grazing incidence \\(i = 90^\\circ\\) gives maximum refracted angle \\(r_{\\max} = \\theta_c\\), so minimum wall incidence \\(90^\\circ - \\theta_c > \\theta_c \\implies \\theta_c < 45^\\circ \\implies \\mu > \\sqrt{2}\\) (note book writes \\(1/\\mu < 1/\\sqrt{2} \\implies \\mu > \\sqrt{2}\\)).<br>6. Critical angle at \\(4\\to 3\\) gives \\(\\sin\\alpha = 3/4, \\cos\\alpha = \\sqrt{7}/4\\); Snell's law \\(6\\sin\\theta = 4\\sin\\theta' = 4\\cos\\alpha \\implies \\theta = \\sin^{-1}(\\sqrt{7}/6)\\).</p>`
    },
    {
      qNo: 7,
      tag: 'SSSQ',
      questionHtml: `<p><strong>Apparent Depth, Bird–Fish Speeds & Mirror-Under-Water (Book pp. 244–246, 270–272):</strong><br>1. Bird \\(18\\,\\text{m}\\) above water observes fish \\(12\\,\\text{m}\\) deep (\\(\\mu = 4/3\\)): find apparent distance seen by (a) bird, (b) fish.<br>2. Bird dives at \\(12\\,\\text{m/s}\\) while fish swims up at \\(24\\,\\text{m/s}\\) (and variant where water level drops at \\(2\\,\\text{m/s}\\)): find relative apparent speeds.<br>3. Concave mirror at water depth \\(h\\) has real object \\(O\\) at height \\(x\\) in air so image coincides with \\(O\\). Find \\(x\\). Also find final image for concave mirror (\\(R=40\\,\\text{cm}\\)) submerged \\(30\\,\\text{cm}\\) below water (water–air interface \\(10\\,\\text{cm}\\) below \\(f\\)).<br>4. Pin above concave mirror (\\(R=0.5\\,\\text{m}\\) in air) coincides with image at \\(0.2\\,\\text{m}\\) above a \\(0.2\\,\\text{m}\\)-deep liquid layer: find \\(\\mu_{\\text{liquid}}\\).<br>5. Decreasing water tank (surface dropping \\(1\\,\\text{cm/s}\\), sphere falling \\(5\\,\\text{cm/s}\\) at \\(10\\,\\text{cm}\\) above concave base \\(R=40\\,\\text{cm}\\)): find image velocity (i) directly, (ii) after mirror reflection.</p>`,
      diagram: {
        caption: 'Bird-fish velocities & concave mirror under liquid surface (Book pp. 245–246)',
        page: 251,
        kind: 'question',
        box: [55, 45, 920, 495]
      },
      answer: `1. 27 m, 36 m; 3. x = (2f−h)/μ, 7.5 cm above air-water; 4. μ = 3/2; 5. 4 cm/s down; 59/4 cm/s up`,
      solutionHtml: `<p>3. Ray strikes mirror normally (at CoC \\(= 2f\\)) inside water: apparent depth seen from mirror inside water is \\(x\\mu + h = 2f \\implies x = (2f - h)/\\mu\\). For parallel rays hitting \\(R=40\\,\\text{cm}\\), focus is \\(20\\,\\text{cm}\\) above mirror (\\(10\\,\\text{cm}\\) below surface), which appears at \\(10/(4/3) = 7.5\\,\\text{cm}\\) below surface.<br>4. CoC in water shifts to \\(0.5 - 0.2 = 0.3\\,\\text{m}\\), observed at \\(0.2\\,\\text{m} \\implies \\mu = 0.3/0.2 = 3/2\\).<br>5. Use surface frame! Directly: \\(v_I - 1 = \\frac{3}{4}(5 - 1) \\implies v_I = 4\\,\\text{cm/s}\\) down. After mirror (\\(m=2\\), mirror ref velocity \\(-4\\times(-5) = +20\\)): \\(v_I - 1 = \\frac{3}{4}(-20 - 1) \\implies v_I = -59/4\\) (\\(59/4\\,\\text{cm/s}\\) upwards).</p>`
    },
    {
      qNo: 8,
      tag: 'Q.',
      questionHtml: `<p><strong>Curved Surface Refraction, Hemisphere & Thick Cylinders (Book pp. 246–248):</strong><br>1. Point object \\(30\\,\\text{cm}\\) in air in front of convex interface (\\(R=10\\)) into \\(\\mu=4\\), \\(\\mu=1.5\\), or glass rod of length \\(120\\,\\text{cm}\\) (note diagram \\(120\\,\\text{cm}\\)). Find image position.<br>2. Virtual object \\(40\\,\\text{m}\\) behind concave interface (\\(R=10\\,\\text{m}\\), \\(\\mu_1=1, \\mu_2=2\\)): find image.<br>3. Glass sphere (\\(\\mu=2, R=40\\,\\text{cm}\\)) has object \\(20\\,\\text{cm}\\) left of center: find image seen by observer \\(A\\) (left) and \\(B\\) (right).<br>4. Parallel beam of width \\(d\\) hits curved face of glass hemisphere (\\(R, \\mu=3/2\\)): find spot diameter \\(d'\\) on flat face.<br>5. Thick lens (\\(R_1=20, R_2=10, \\mu_1=1, \\mu_2=6, \\mu_3=2\\)) with \\(d=90\\,\\text{cm}\\) vs thin limit \\(d\\to 0\\).</p>`,
      diagram: {
        caption: 'Curved refraction, sphere observers A & B, hemisphere spot d\' (Book p. 247)',
        page: 252,
        kind: 'question',
        box: [55, 45, 920, 965]
      },
      answer: `1. +15 cm, +90 cm; 2. +240/9? solve; 3. v_A = −40/3 cm, v_B = −120 cm; 4. d' = 2d/3; 5. 20/3 cm (d=90), ∞ (d→0)`,
      solutionHtml: `<p>3. Observer \\(A\\) receives rays from \\(u=-20, R=-40, \\mu_1=2, \\mu_2=1 \\implies v = -40/3\\,\\text{cm}\\). Observer \\(B\\) receives from \\(u=-60, R=-40 \\implies v = -120\\,\\text{cm}\\).<br>4. Refraction at curved surface puts focus at \\(\\frac{3/2}{v} = \\frac{1/2}{R} \\implies v = 3R\\), \\(2R\\) beyond flat face \\(\\implies d'/2R = d/3R \\implies d' = 2d/3\\).</p>`
    },
    {
      qNo: 9,
      tag: 'Q.',
      questionHtml: `<p><strong>Thin Lenses with Asymmetric Media, Immersion, Combination, Cutting & Silvering (Book pp. 249–261):</strong><br>1. Find image distance for cases (a)–(f) (p. 249) with \\(\\mu_1=1, \\mu_2=2, \\mu_3=3, u=-20, R=10, 20\\), and case (b) with concave mirror (\\(f=20\\)) placed \\(100\\,\\text{cm}\\) behind lens.<br>2. Lens (\\(R_1=10, R_2=20, \\mu=3\\)) in air: find \\(f\\) in air, dipped in liquid \\(\\mu=4\\), and in liquid \\(\\mu=2\\).<br>3. Find equivalent focal length & power for multi-material compound lenses and glued water-meniscus lens (p. 259).<br>4. Silvered equiconvex (\\(R=10, \\mu=3\\)), meniscus (\\(R_1=20, R_2=30, \\mu=3/2\\)), and biconcave (\\(R_1=10, R_2=20, \\mu=3\\)) lenses; plus general silvered equiconvex coincidence distance.</p>`,
      diagram: {
        caption: 'Multi-media compound lenses, cutting & silvering set (Book pp. 259–260)',
        page: 264,
        kind: 'question',
        box: [50, 35, 920, 965]
      },
      answer: `2. 10/3, −80/3, +40/3; 3. f_eq = 20 cm, 20/3 cm; 4. f_m = −1, −20/3, +10/7; 2f_eq = R/(2μ−1)`,
      solutionHtml: `<p>2. In air: \\(1/f = 2(3/20) \\implies f = 10/3\\). In \\(\\mu_m=4\\): \\(1/f = (3/4 - 1)(3/20) \\implies f = -80/3\\) (diverging!). In \\(\\mu_m=2\\): \\(f = +40/3\\).<br>4. Use \\(P_{\\text{net}} = 2P_L + P_m = -1/f_{\\text{eq}}\\). For general silvered equiconvex lens, object coincides at CoC: \\(2f_{\\text{eq}} = \\frac{R}{2\\mu - 1}\\).</p>`
    },
    {
      qNo: 10,
      tag: 'Q.',
      questionHtml: `<p><strong>Displacement Method & Glass Slab + Mirror Combinations (Book pp. 256–257, 261–262):</strong><br>1. Object and screen are \\(100\\,\\text{cm}\\) apart; two lens positions separated by \\(20\\,\\text{cm}\\) form sharp images. Find \\(f\\). Also if two image heights are \\(4\\,\\text{mm}\\) and \\(9\\,\\text{mm}\\), find \\(h_O\\).<br>2. Glass slab (\\(t=6\\,\\text{cm}, \\mu=2\\)) placed \\(33\\,\\text{cm}\\) in front of concave mirror (\\(f=20\\,\\text{cm}\\)). Find final image after reflection and re-emergence (p. 261). Repeat with double slab (\\(8\\,\\text{cm}, \\mu=2\\) & \\(6\\,\\text{cm}, \\mu=3\\)) at total \\(38\\,\\text{cm}\\) from \\(f=20\\).<br>3. Find \\(x\\) in front of \\(15\\,\\text{cm}\\) slab (\\(\\mu=3/2\\)) \\(40\\,\\text{cm}\\) ahead of concave mirror (\\(f=40\\)) so image forms back on object.<br>4. Multilayer apparent depth stacked liquids & 4-slab air–media stack (p. 262).</p>`,
      diagram: {
        caption: 'Slab + concave mirror reflection-refraction & multilayer apparent depth (Book pp. 261–262)',
        page: 266,
        kind: 'question',
        box: [280, 505, 920, 965]
      },
      answer: `1. f = 24 cm, h₀ = 6 mm; 2. 63 cm, 68 cm; 3. x = 30 cm; 4. d_app = 120`,
      solutionHtml: `<p>1. \\(f = (100^2 - 20^2)/400 = 24\\,\\text{cm}\\); \\(h_O = \\sqrt{4\\times 9} = 6\\,\\text{mm}\\).<br>2. First pass shifts object forward by \\(6(1-1/2) = 3\\,\\text{cm}\\) so \\(u = -(33-3) = -30 \\implies v = -60\\). Reflected rays pass slab backward, shifting another \\(3\\,\\text{cm}\\) away from mirror \\(\\implies 63\\,\\text{cm}\\).<br>3. \\(x - 5 + 15 + 40 = 2f = 80 \\implies x = 30\\,\\text{cm}\\).</p>`
    },
    {
      qNo: 11,
      tag: 'Q.',
      questionHtml: `<p><strong>Prism Deviation, Grazing Emergence, Graphs & Optical Instruments (Book pp. 263–270):</strong><br>1. Prism \\(A=60^\\circ, \\mu=\\sqrt{3}\\), \\(i=60^\\circ\\): find \\(\\delta\\) (and \\(e\\) if right side in \\(\\mu=\\sqrt{3/2}\\)).<br>2. Prism \\(A=75^\\circ, \\mu=\\sqrt{2}\\): find \\(i_g\\) for grazing emergence and \\(\\delta_{\\max}\\).<br>3. From \\(\\delta\\)–\\(i\\) curve peaking down to \\(\\delta_{\\min}=30^\\circ\\) at \\(i=60^\\circ\\), find \\(\\mu\\).<br>4. Thin \\(4^\\circ\\) prism (\\(\\mu=3/2\\)) next to vertical plane mirror: find net deviation.<br>5. Compound microscope (\\(f_o=0.5\\,\\text{cm}, f_e=5\\,\\text{cm}, L=7\\,\\text{cm}\\)): find object distance for (a) \\(\\infty\\), (b) \\(v_e=-25\\,\\text{cm}\\).<br>6. Telescope MP = 10, L = 44 cm (normal adj.): find \\(f_o\\). Also MP = 9, L = 20 cm: find \\(f_o, f_e\\).</p>`,
      diagram: {
        caption: 'Thin prism + mirror, compound microscope & telescope problems (Book pp. 265, 268–270)',
        page: 270,
        kind: 'question',
        box: [50, 35, 515, 965]
      },
      answer: `1. δ=60°, e=45°; 2. i_g=45°, δ_max=60°; 3. √(3/2); 4. 178° CW; 5(a) u₀=2/3 cm, MP=−15; 6. 40 cm; (18, 2) cm`,
      solutionHtml: `<p>3. \\(\\delta_{\\min} = 2(60^\\circ) - A = 30^\\circ \\implies A = 90^\\circ\\), \\(r_1 = 45^\\circ \\implies \\mu = \\sin 60^\\circ / \\sin 45^\\circ = \\sqrt{3/2}\\).<br>4. \\(\\delta_{\\text{prism}} = (1.5-1)4^\\circ = 2^\\circ\\) CW, \\(\\delta_{\\text{mirror}} = 180^\\circ - 2(2^\\circ) = 176^\\circ\\) CW \\(\\implies \\delta_{\\text{net}} = 178^\\circ\\) CW.<br>6. \\(f_o/f_e = 10\\) and \\(f_o + f_e = 44 \\implies f_o = 40\\,\\text{cm}\\). Second: \\(f_o = 9f_e, 10f_e = 20 \\implies (18, 2)\\,\\text{cm}\\).</p>`
    },
    {
      qNo: 12,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: `<p><strong>Advanced Variable-\\(\\mu\\) Ray Trajectory & Dispersion (Book pp. 270–272):</strong><br>1. Ray in air strikes a variable-\\(\\mu(y)\\) slab at \\(30^\\circ\\) and follows \\(y = 4x^2\\). Find \\(\\mu\\) at \\(y = 1/2\\,\\text{m}\\).<br>2. Two prisms glued together have \\(n_1(\\lambda) = 1.20 + \\frac{10.8\\times 10^4}{\\lambda^2}\\) and \\(n_2(\\lambda) = 1.45 + \\frac{1.80\\times 10^4}{\\lambda^2}\\). Find \\(\\lambda_0\\) that passes undeviated across interface \\(BC\\).<br>3. Vertical \\(2\\,\\text{m}\\) pole stands half-dipped in \\(1\\,\\text{m}\\) water (\\(\\mu=4/3\\)), sunlight at \\(37^\\circ\\) to vertical: find shadow length on bed.<br>4. Ray enters horizontally along \\(x\\)-axis at origin into thin atmospheric layer (thickness \\(d\\)) with \\(n(x) = \\frac{n_0}{1 - x/a}\\). Find trajectory \\(y(x)\\) and exit coordinates at top \\(A\\).</p>`,
      diagram: {
        caption: 'Variable refractive index ray bending & submerged pole shadow (Book pp. 270–272)',
        page: 277,
        kind: 'question',
        box: [55, 515, 915, 965]
      },
      answer: `1. μ = 3/2; 2. 600 nm; 3. 1.25 m; 4. y²+(a−x)²=a², exit (a−√(a²−d²), d)`,
      solutionHtml: `<p>1. Since \\(\\mu\\sin\\theta = 1\\sin 30^\\circ = 1/2\\) and \\(\\cot\\theta = dy/dx = 8x = 4\\sqrt{y}\\), at \\(y=1/2\\), \\(\\cot\\theta = 2\\sqrt{2} \\implies \\sin\\theta = 1/3 \\implies \\mu = 3/2\\).<br>2. Undeviated \\(\\implies n_1 = n_2 \\implies 9\\times 10^4/\\lambda_0^2 = 0.25 \\implies \\lambda_0 = 600\\,\\text{nm}\\).<br>3. \\(y = 1\\tan 37^\\circ = 0.75\\,\\text{m}\\); \\(\\sin r = \\frac{3}{4}\\sin 37^\\circ = 0.45 \\implies \\tan r = 0.5\\,\\text{m} \\implies x+y = 1.25\\,\\text{m}\\).<br>4. \\(n_0\\sin 90^\\circ = n\\sin\\theta \\implies \\sin\\theta = 1 - x/a \\implies \\frac{dy}{dx} = \\tan\\theta = \\frac{a-x}{\\sqrt{a^2-(a-x)^2}}\\). Integrating gives circle \\(y^2 + (a-x)^2 = a^2\\); at \\(y=d\\), \\(x = a - \\sqrt{a^2-d^2}\\).</p>`
    }
  ],
  mnemonics: [
    {
      title: '#SKC — Real vs Virtual Image ("Sachchi Muchchi vs Jabardasti")',
      trick: 'Refraction/reflection ke baad agar rays sachchi-muchchi mein mili toh Sachchi Muchchi wali (Real) image! Agar jabardasti peeche extend karke milayi toh Virtual image!',
      mapping: 'Real images can be captured on a screen; virtual images form only by backward extension.',
      pageRef: 231,
      memeDiagram: {
        caption: '#SKC Real vs Virtual image box + casual photo meme (Book p. 226)',
        page: 231,
        kind: 'meme',
        box: [75, 360, 345, 505]
      }
    },
    {
      title: '#SKC — Adhura Mirror & Field of View (FOV) Trick',
      trick: 'Mirror agar aadha-adhura hai toh man hi man mein mirror ko poora maan lo! Aur FOV banane ke liye bas Image I ko mirror ke dono ends se join karne wali lines banao — unke beech ka region hi FOV hai!',
      mapping: 'Works for any small offset plane mirror or coordinate mirror problem.',
      pageRef: 232,
      memeDiagram: {
        caption: '#SKC FOV heart + incomplete mirror rule (Book p. 227)',
        page: 232,
        kind: 'meme',
        box: [435, 515, 595, 880]
      }
    },
    {
      title: '#SKC — Perpendicular Strike Retraces Path (Auto-Coincidence)',
      trick: 'Agar rays kisi bhi prakar ke mirror par perpendicularly takrayi toh apne path ko wapas retrace kar lengi! Jahan object par image banana hai, wahan isse zaroor lagao.',
      mapping: 'Key trick for mirror–lens–slab self-coincidence problems (e.g., placing final intermediate image at CoC or hitting plane mirror at \\(90^\\circ\\)).',
      pageRef: 234,
      memeDiagram: {
        caption: '#SKC Retracing normal-incidence heart (Book p. 229)',
        page: 234,
        kind: 'meme',
        box: [55, 515, 225, 895]
      }
    },
    {
      title: '#SKC — Jo Diagram Dil Kare Assume Karo, Par Value Uske According Put Karo!',
      trick: 'Jo diagram dil kare woh assume karo, but u, v, f ki value usi diagram ke according sign ke saath put karo — final answer bilkul same aayega! ("Kya baat kar raha hai" meme)',
      mapping: 'Eliminates hesitation in multi-mirror / virtual-object algebra.',
      pageRef: 240,
      memeDiagram: {
        caption: '#SKC sign assumption freedom + Nana Patekar meme (Book p. 235)',
        page: 240,
        kind: 'meme',
        box: [225, 495, 385, 920]
      }
    },
    {
      title: '#SKC — Sin θc = Chhota μ / Bada μ = Chhoti Speed / Badi Speed',
      trick: 'Critical angle formula kabhi nahi bhoologe: sin θc = (Chhota μ) / (Bada μ) = (Chhoti velocity) / (Badi velocity)! Aur θc se 0.0000000001° bhi zyada hua toh TIR!',
      mapping: 'Prevents \\(\\sin\\theta_c > 1\\) errors by always putting smaller refractive index in numerator.',
      pageRef: 247,
      memeDiagram: {
        caption: '#SKC TIR Chhota/Bada ratio & Saleem Sir (Book pp. 242–243)',
        page: 247,
        kind: 'meme',
        box: [655, 545, 765, 955]
      }
    },
    {
      title: '#SKC — Apparent Depth: "Jaane Wali / Aane Wali" & Kaun Dekh Raha Hai',
      trick: 'Sabse pehle ye dekho kaun dekh raha hai aur kisko dekh raha hai! h_app = h_o (μ_jaane / μ_aane) = h_o (μ_observer / μ_object). Same for v_app!',
      mapping: 'Rays travel FROM object TO observer’s eyes — put observer’s \\(\\mu\\) on top, object’s \\(\\mu\\) below.',
      pageRef: 250,
      memeDiagram: {
        caption: '#SKC Bird-Fish observer rule (Book p. 245)',
        page: 250,
        kind: 'meme',
        box: [295, 55, 455, 425]
      }
    }
  ],
  importantPoints: [
    {
      title: 'Spherical Mirror & Lens Master #काम का डब्बा',
      category: 'Kaam Ka Dabba',
      detailHtml: `<p>Negative \\(u\\) = Real Object; Positive \\(u\\) = Virtual Object. For mirrors: Negative \\(v\\) = Real Image, Positive \\(v\\) = Virtual Image. For lenses: Positive \\(v\\) = Real Image, Negative \\(v\\) = Virtual Image. Always keep \\(m > 0\\) erect, \\(m < 0\\) inverted.</p>`,
      diagram: {
        caption: '#काम का डब्बा Spherical Mirror sign rules (Book pp. 233, 251)',
        page: 238,
        kind: 'dabba',
        box: [85, 75, 295, 480]
      }
    },
    {
      title: 'Lens vs Mirror Velocity Sign Trap ("Mat Laga Dena")',
      category: 'Trap',
      detailHtml: `<p>Along Principal Axis: Lens has \\(\\vec{v}_{I/L} = +m^2\\vec{v}_{O/L}\\) (same direction!), whereas Mirror has \\(\\vec{v}_{I/M} = -m^2\\vec{v}_{O/M}\\) (opposite direction!). Also never apply \\(m_{\\text{net}} = m_1 m_2\\) blindly wrt the wrong axis when a mirror/lens is shifted transversely.</p>`,
      diagram: {
        caption: 'Lens vs Mirror velocity comparison box (Book pp. 236, 256)',
        page: 261,
        kind: 'dabba',
        box: [55, 65, 200, 520]
      }
    },
    {
      title: 'Prism Complete Formula #काम का डब्बा',
      category: 'Kaam Ka Dabba',
      detailHtml: `<p>All 9 Prism identities in one box: Snell’s laws, \\(r_1+r_2=A\\), \\(\\delta = i+e-A\\), minimum deviation \\(\\mu = \\frac{\\sin((\\delta_m+A)/2)}{\\sin(A/2)}\\), \\(\\delta_{\\max}=i_g+90^\\circ-A\\), All Out (\\(A < \\theta_c\\)), All TIR (\\(A > 2\\theta_c\\)), thin prism \\(\\delta = (\\mu-1)A\\), and \\(h = d\\tan\\delta\\).</p>`,
      diagram: {
        caption: 'Prism 9-formula #काम का डब्बा (Book p. 266)',
        page: 271,
        kind: 'dabba',
        box: [45, 545, 675, 985]
      }
    },
    {
      title: 'Syllabus Removal Note (JEE Mains 2025)',
      category: 'Syllabus',
      syllabusTag: 'Removed from Mains 2025',
      detailHtml: `<p>Saleem Sir explicitly flags <strong>Plane Mirror (advanced deviation/inclined mirrors), Defects of Eye, Dispersion of Light, Chromatic Aberration, and Resolving Power</strong> as removed from JEE Mains 2025 — use the top syllabus toggle to filter them if preparing strictly for Mains.</p>`,
      diagram: {
        caption: 'Syllabus removal box (Book p. 229)',
        page: 234,
        kind: 'dabba',
        box: [605, 480, 715, 895]
      }
    }
  ]
};
