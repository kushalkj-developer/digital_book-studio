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
      answer: `1(a) 55 ± 5√13 cm; 1(b) d = 80 cm or 60 cm; 2. v₂ = −120 cm, m = +6; 3. f = +10 cm; 4. d = 4f or 2f`,
      solutionHtml: `<p>1(a). Mirror-1 gives \\(v_1 = -60\\,\\text{cm}\\), so \\(u_2 = -(d - 60)\\) and final image back on object gives \\(v_2 = -(d - 30)\\). Using \\(\\frac{1}{-(d-30)} + \\frac{1}{-(d-60)} = \\frac{1}{-10} \\implies d^2 - 110d + 2700 = 0 \\implies d = 55 \\pm 5\\sqrt{13}\\,\\text{cm}\\) (\\(\\approx 73.03\\,\\text{cm}\\) or \\(36.97\\,\\text{cm}\\)).<br>1(b). \\(I_1\\) is at \\(60\\,\\text{cm}\\) from \\(m_1\\). Either \\(I_1\\) hits CoC of \\(m_2\\) (\\(d = 60 + 20 = 80\\,\\text{cm}\\)) or pole of \\(m_2\\) (\\(d = 60\\,\\text{cm}\\)).<br>2. \\(v_1 = -60\\,\\text{cm}\\), \\(m_1 = -2\\) (\\(I_1\\) is \\(40\\,\\text{cm}\\) from \\(m_2\\)) \\(\\implies v_2 = -120\\,\\text{cm}\\), \\(m_2 = -3 \\implies m_{\\text{net}} = +6\\). When \\(m_2\\) shifts down by \\(2\\,\\text{mm}\\), image height wrt \\(m_2\\)’s PA becomes \\(-6\\,\\text{mm}\\) below PA₂!<br>3. Plane mirror forms image \\(24\\,\\text{cm}\\) behind it \\(= 8\\,\\text{cm}\\) behind convex mirror (\\(u=-40, v=+8 \\implies f=+10\\,\\text{cm}\\)).<br>4. Object at common CoC (\\(d=4f\\)) or common focus (\\(d=2f\\)).</p>`
    },
    {
      qNo: 4,
      tag: 'Q.',
      questionHtml: `<p><strong>Mirror Equations, Longitudinal, Area & Volume Magnification (Book pp. 237–239):</strong><br>1. Find object distance from concave mirror (\\(f=10\\,\\text{cm}\\)) if \\(|m|=4\\) (both real & virtual cases), and also for \\(f=-36\\,\\text{cm}\\) giving erect image with \\(|m|=3\\). Also find \\(f\\) if moving object \\(15\\,\\text{cm}\\) further from \\(25\\,\\text{cm}\\) drops magnification from \\(m_1\\) to \\(m_2\\) with \\(m_1/m_2 = 4\\).<br>2. Rod \\(AB\\) of length \\(30\\,\\text{cm}\\) lies along PA of concave mirror (\\(f=30\\,\\text{cm}\\)) with near end at \\(45\\,\\text{cm}\\). Find image length.<br>3. Thin rod of length \\(f/3\\) along PA of concave mirror forms real enlarged touching image. Find magnification.<br>4. Small \\(3\\,\\text{mm}\\) object at \\(30\\,\\text{cm}\\) (\\(f=20\\)): find image length. Small \\(1\\,\\text{mm}\\) cube at \\(30\\,\\text{cm}\\) (\\(f=20\\)): find image volume. Square/bent wire \\(ABCD\\) from \\(u=-30\\) to \\(-40\\) (\\(h=2\\,\\text{mm}, f=20\\)): find total wire-image length.</p>`,
      diagram: {
        caption: 'Axial rod, touching rod, small cube & wire ABCD image length (Book pp. 238–239)',
        page: 243,
        kind: 'question',
        box: [50, 35, 920, 495]
      },
      answer: `1. 12.5 or 7.5 cm; x=+24 cm; f=−20 cm; 2. 40 cm; 3. 3/2; 4. 1.2 mm; 16 mm³; 20.6 cm`,
      solutionHtml: `<p>1. For \\(f=-36\\,\\text{cm}\\) and erect \\(m = +3 = \\frac{f}{f-u} = \\frac{-36}{-36-u} \\implies u = -24\\,\\text{cm}\\) (\\(x = 24\\,\\text{cm}\\) in front of mirror).<br>2. \\(v_A = -90\\,\\text{cm}\\), \\(v_B = -50\\,\\text{cm} \\implies A'B' = 40\\,\\text{cm}\\).<br>3. End \\(B\\) touches itself at CoC (\\(2f\\)), so end \\(A\\) is at \\(-(2f - f/3) = -5f/3 \\implies v_A = -2.5f \\implies A'B' = f/2 \\implies |m| = \\frac{f/2}{f/3} = \\frac{3}{2}\\).<br>4. Small cube volume \\(= m^4 V_0 = 2^4(1) = 16\\,\\text{mm}^3\\). Wire \\(ABCD\\): \\(v_A=-60, h_{A'}=4\\,\\text{mm}\\); \\(v_C=-40, h_{D'}=2\\,\\text{mm} \\implies\\) total length \\(= 0.4 + 20 + 0.2 = 20.6\\,\\text{cm}\\).</p>`
    },
    {
      qNo: 5,
      tag: 'SSSQ',
      questionHtml: `<p><strong>Image Velocity & Lift SSSQ (Book pp. 239–240):</strong><br>1. Object at \\(40\\,\\text{cm}\\) (\\(f=30\\,\\text{cm}\\) concave mirror) moves at \\(2\\,\\text{cm/s}\\) right while mirror moves at (a) \\(0\\), (b) \\(5\\,\\text{cm/s}\\) right; also case (c): object at \\(30\\,\\text{cm}\\) (\\(f=20\\,\\text{cm}\\)) moves at \\(3\\,\\text{cm/s}\\) left while mirror moves at \\(4\\,\\text{cm/s}\\) right. Find \\(\\vec{v}_I\\).<br>2. Particle at \\(30\\,\\text{cm}\\) (\\(f=20\\,\\text{m}\\)) moves at \\(10\\,\\text{m/s}\\) at \\(37^\\circ\\) with PA (\\(+8\\hat{i} + 6\\hat{j}\\)): find \\(\\vec{v}_I\\). Also find \\(\\vec{v}_I\\) at \\(t=1\\,\\text{s}\\) for particle dropped at \\(t=0\\) from \\(35\\,\\text{m}\\) above concave mirror (\\(f=20\\,\\text{m}\\)).<br>3. <strong>SSSQ (Lift + NLM + Optics):</strong> A lift accelerates upward at \\(2\\,\\text{m/s}^2\\) with a concave mirror (\\(f=20\\,\\text{m}\\)) at floor and two equal blocks \\(A, B\\) over a pulley (\\(B\\) initially \\(42\\,\\text{m}\\) above mirror, released at \\(t=0\\)). Find velocity of image of \\(B\\) at \\(t = 2\\,\\text{s}\\) as observed inside lift.</p>`,
      diagram: {
        caption: 'SSSQ: accelerating lift pulley + mirror velocity problem (Book p. 240)',
        page: 245,
        kind: 'question',
        box: [580, 45, 920, 495]
      },
      answer: `1(a) −18 î; 1(b) +32 î; 1(c) +32 î cm/s; 2. −32 î + 12 ĵ m/s, +40 ĵ m/s; 3. +48 ĵ m/s`,
      solutionHtml: `<p>1(b). \\(m = -3 \\implies v_I - 5 = -9(2 - 5) \\implies v_I = +32\\hat{i}\\,\\text{cm/s}\\).<br>1(c). \\(m = -2 \\implies v_I - 4 = -(-2)^2(-3 - 4) = +28 \\implies v_I = +32\\hat{i}\\,\\text{cm/s}\\).<br>2. With \\(m = -2\\): longitudinal component is \\((v_I)_x = -m^2(v_O)_x = -4(8) = -32\\hat{i}\\,\\text{m/s}\\), and vertical component in book solution is \\((v_I)_y = +12\\hat{j}\\,\\text{m/s}\\) (using \\(|m|v_y\\) upward convention for upward arrow), giving \\(\\vec{v}_I = -32\\hat{i} + 12\\hat{j}\\,\\text{m/s}\\). For the dropped particle at \\(t=1\\,\\text{s}\\): \\(h = 5\\,\\text{m} \\implies u = -30\\,\\text{m}, v_O = -10\\hat{j}\\,\\text{m/s}, m=-2 \\implies \\vec{v}_I = -(-2)^2(-10\\hat{j}) = +40\\hat{j}\\,\\text{m/s}\\).<br>3. Inside lift, \\(g_{\\text{eff}} = 10 + 2 = 12\\,\\text{m/s}^2\\), so downward acceleration of \\(B\\) is \\(a_B = \\frac{mg_{\\text{eff}}}{2m} = 6\\,\\text{m/s}^2\\). At \\(t=2\\,\\text{s}\\), \\(B\\) falls \\(\\frac{1}{2}(6)(4) = 12\\,\\text{m}\\) to \\(u = -30\\,\\text{m}\\) with \\(v_B = -12\\hat{j}\\,\\text{m/s}\\). Since \\(m = -20/(-30+20) = -2\\), \\(\\vec{v}_I = -(-2)^2(-12\\hat{j}) = +48\\hat{j}\\,\\text{m/s}\\).</p>`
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
      questionHtml: `<p><strong>Curved Surface Refraction, Hemisphere & Thick Cylinders (Book pp. 246–248):</strong><br>1. Point object \\(30\\,\\text{cm}\\) in air in front of convex interface (\\(R=10\\)): find image for \\(\\mu=4\\), \\(\\mu=1.5\\) (plus \\(0.5\\,\\text{cm}\\) high object height \\(h_I\\)), and a glass rod of length \\(120\\,\\text{m}\\) (find image inside glass & apparent position viewed from right flat end).<br>2. Virtual object \\(40\\,\\text{m}\\) behind concave interface (\\(R=10\\,\\text{m}\\), \\(\\mu_1=1, \\mu_2=2\\)): find image.<br>3. Glass sphere (\\(\\mu=2, R=40\\,\\text{cm}\\)) has object \\(20\\,\\text{cm}\\) left of center: find image seen by observer \\(A\\) (left) and \\(B\\) (right).<br>4. Parallel beam of width \\(d\\) hits curved face of glass hemisphere (\\(R, \\mu=3/2\\)): find spot diameter \\(d'\\) on flat face.<br>5. Thick lens (\\(R_1=20, R_2=10, \\mu_1=1, \\mu_2=6, \\mu_3=2\\)) with \\(d=90\\,\\text{cm}\\) vs thin limit \\(d\\to 0\\).</p>`,
      diagram: {
        caption: 'Curved refraction, sphere observers A & B, hemisphere spot d\' (Book p. 247)',
        page: 252,
        kind: 'question',
        box: [55, 45, 920, 965]
      },
      answer: `1. +15 cm; +90 cm (h_I = −1 cm); 90 m (20 m inside flat end); 2. −80/3 m; 3. v_A = −40/3 cm, v_B = −120 cm; 4. d' = 2d/3; 5. 20/3 cm (d=90), +10/3 cm (d→0)`,
      solutionHtml: `<p>1. For \\(\\mu=1.5, R=+10, u=-30\\): \\(\\frac{3/2}{v} - \\frac{1}{-30} = \\frac{1/2}{10} \\implies v = +90\\,\\text{cm}\\), \\(m = \\frac{\\mu_1 v}{\\mu_2 u} = \\frac{1(90)}{1.5(-30)} = -2 \\implies h_I = -1\\,\\text{cm}\\). For the \\(120\\,\\text{m}\\) glass rod: \\(v_1 = +90\\,\\text{m}\\) inside glass (\\(30\\,\\text{m}\\) from flat right face), so outside observer sees apparent depth \\(= 30/(3/2) = 20\\,\\text{m}\\) inside flat end.<br>2. \\(\\frac{2}{v} - \\frac{1}{+40} = \\frac{2-1}{-10} = -\\frac{1}{10} \\implies \\frac{2}{v} = -\\frac{3}{40} \\implies v = -\\frac{80}{3}\\,\\text{m}\\).<br>3. Observer \\(A\\) receives rays from \\(u=-20, R=-40, \\mu_1=2, \\mu_2=1 \\implies v = -40/3\\,\\text{cm}\\). Observer \\(B\\) receives from \\(u=-60, R=-40 \\implies v = -120\\,\\text{cm}\\).<br>4. Refraction at curved surface puts focus at \\(\\frac{3/2}{v} = \\frac{1/2}{R} \\implies v = 3R\\), \\(2R\\) beyond flat face \\(\\implies d'/2R = d/3R \\implies d' = 2d/3\\).<br>5. First surface: \\(\\frac{6}{v_1} - \\frac{1}{-20} = \\frac{5}{20} \\implies v_1 = +30\\,\\text{cm}\\). For \\(d=90\\,\\text{cm}\\): \\(u_2 = -60 \\implies v_f = +20/3\\,\\text{cm}\\). In thin limit \\(d \\to 0\\): \\(u_2 = +30\\,\\text{cm} \\implies \\frac{2}{v_f} - \\frac{6}{+30} = \\frac{2-6}{-10} = \\frac{2}{5} \\implies \\frac{2}{v_f} = \\frac{3}{5} \\implies v_f = +\\frac{10}{3}\\,\\text{cm}\\).</p>`
    },
    {
      qNo: 9,
      tag: 'Q.',
      questionHtml: `<p><strong>Thin Lenses with Asymmetric Media, Immersion, Combination, Cutting & Silvering (Book pp. 249–261):</strong><br>1. Find image distance for asymmetric-media lenses (a)–(f) (pp. 249–250) with \\(\\mu_1=1, \\mu_2=2, \\mu_3=3, u=-20, R=10, 20\\); case (b) with concave mirror (\\(f=20\\)) placed \\(100\\,\\text{cm}\\) behind lens (second pass); and finding object distance \\(x\\) for self-coincidence with plane/concave mirror (p. 250).<br>2. Lens (\\(R_1=10, R_2=20, \\mu=3\\)) in air: find \\(f\\) in air, dipped in liquid \\(\\mu=4\\), and in liquid \\(\\mu=2\\).<br>3. Find equivalent focal length & power for multi-material compound lenses and glued water-meniscus lens (pp. 258–259).<br>4. Silvered equiconvex (\\(R=10, \\mu=3\\)), meniscus (\\(R_1=20, R_2=30, \\mu=3/2\\)), and biconcave (\\(R_1=10, R_2=20, \\mu=3\\)) lenses; plus general silvered equiconvex coincidence distance.</p>`,
      diagram: {
        caption: 'Multi-media compound lenses, cutting & silvering set (Book pp. 259–260)',
        page: 264,
        kind: 'question',
        box: [50, 35, 920, 965]
      },
      answer: `1(a) ∞, 1(b) −80/7 cm, x=100/7 or 10 cm; 2. 10/3, −80/3, +40/3; 3. f_eq = 20 cm, 20/3 cm; 4. f_m = −1, −20/3, +10/7; 2f_eq = R/(2μ−1)`,
      solutionHtml: `<p>1. Case (a) gives \\(v_f = \\infty\\); Case (b) second pass back through lens gives \\(\\frac{1}{v_f} - \\frac{3}{-80} = -\\frac{1}{20} \\implies v_f = -\\frac{80}{7}\\,\\text{cm}\\); Coincidence values give \\(x_1 = 100/7\\,\\text{cm}\\) (normal on plane/mirror) and \\(x_2 = 10\\,\\text{cm}\\) (hits CoC).<br>2. In air: \\(1/f = 2(3/20) \\implies f = 10/3\\). In \\(\\mu_m=4\\): \\(1/f = (3/4 - 1)(3/20) \\implies f = -80/3\\) (diverging!). In \\(\\mu_m=2\\): \\(f = +40/3\\).<br>3. For the 3-material stacked/sandwich lens (\\(R_1=10, R_2=20, \\mu=2,3,4\\)), \\(P_{\\text{net}} = 1/10\\) or \\(f_{\\text{eq}} = 20\\,\\text{cm}\\) (giving \\(v=\\infty\\) for \\(u=-20\\)).<br>4. Use \\(P_{\\text{net}} = 2P_L + P_m = -1/f_{\\text{eq}}\\). For general silvered equiconvex lens, object coincides at CoC: \\(2f_{\\text{eq}} = \\frac{R}{2\\mu - 1}\\).</p>`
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
    },
    {
      qNo: 13,
      tag: 'Q.',
      questionHtml: `<p><strong>Plane Mirror Image Velocity, Apparent Depth & Bird–Fish Drills (Book pp. 241, 244–245):</strong><br>1. Find image speed / velocity in all 7 plane-mirror motion cases (mirror moving along/perpendicular/oblique to plane).<br>2. Coin at depth \\(12\\,\\text{m}\\) in water (\\(\\mu=4/3\\)): find apparent depth & shift when (a) observer in air, (b) observer in \\(\\mu=2\\) medium above water, (c) coin's reflection seen \\(24\\,\\text{m}\\) deep in water from \\(\\mu=2\\) observer.<br>3. Bird–Fish speed drills: (a) fish moves up at \\(12\\,\\text{m/s}\\) (bird at rest), (b) bird dives at \\(12\\,\\text{m/s}\\) (fish at rest), (c) bird dives at \\(12\\,\\text{m/s}\\) & fish swims up at \\(24\\,\\text{m/s}\\) — find relative apparent speeds seen by bird and by fish, (d) apparent distance of \\(12\\,\\text{m}\\) high bird seen by fish \\(10\\,\\text{m}\\) deep.</p>`,
      diagram: {
        caption: 'Plane mirror image velocity 7 cases & apparent depth drills (Book pp. 241, 244)',
        page: 246,
        kind: 'question',
        box: [45, 35, 920, 495]
      },
      answer: `1. 10, 10, 12, 0, 17, 28, 2î + 6ĵ m/s; 2. 9 m (shift 3 m), 18 m, 16 m; 3. 9 m/s, 16 m/s, 30 & 40 m/s, 26 m`,
      solutionHtml: `<p>1. Resolve components perpendicular and parallel to mirror plane: \\(v_{I\\perp} - v_{M\\perp} = -(v_{O\\perp} - v_{M\\perp})\\) and \\(v_{I\\parallel} = v_{O\\parallel}\\).<br>2. (a) \\(12\\times \\frac{1}{4/3} = 9\\,\\text{m}\\) (shift \\(3\\,\\text{m}\\)); (b) \\(12\\times \\frac{2}{4/3} = 18\\,\\text{m}\\); (c) \\(24\\times \\frac{4/3}{2} = 16\\,\\text{m}\\).<br>3. Bird sees fish at \\(12 + 24(3/4) = 30\\,\\text{m/s}\\); fish sees bird at \\(24 + 12(4/3) = 40\\,\\text{m/s}\\); apparent distance seen by fish \\(= 10 + 12(4/3) = 26\\,\\text{m}\\).</p>`
    },
    {
      qNo: 14,
      tag: 'Q.',
      questionHtml: `<p><strong>Thin Lens Focal Length, Transverse Shift/Cut, Multi-Lens & Lens Velocity (Book pp. 251–256):</strong><br>1. Find focal lengths (\\(\\mu=2, R=10\\)): biconcave, plano-concave, and equiconvex (\\(\\mu=3, R=10, u=-20\\) \\(\\to\\) find \\(v\\)).<br>2. Convex & concave lens (\\(f=20, u=-30, h_O=2\\,\\text{mm}\\)): find \\(v, m, h_I\\). Also find image if (b) convex lens shifts down \\(2\\,\\text{mm}\\), (c) lens cut horizontally with upper half shifted \\(+2\\,\\text{mm}\\) & lower shifted \\(-3\\,\\text{mm}\\).<br>3. Two convex lenses (\\(f_1=20, f_2=30, d=100, u_1=-30\\)): find final image & \\(m_{\\text{net}}\\). Convex lens (\\(f=20\\)) + concave mirror (\\(f=20\\)) separated by \\(90\\,\\text{cm}\\), \\(u_1=-30\\) (and with object \\(2\\,\\text{mm}\\) above PA): find final image.<br>4. Lens (\\(f=20, u=-30\\)) with object velocity \\(\\vec{v}_O = 10\\hat{i}\\,\\text{m/s}\\): find \\(\\vec{v}_I\\).</p>`,
      diagram: {
        caption: 'Cut/shifted thin lenses & lens + mirror system (Book pp. 254–255)',
        page: 259,
        kind: 'question',
        box: [50, 520, 920, 965]
      },
      answer: `1. −5, −10, f=5/2 (v=+20/7); 2. +60 (m=−2, −4 mm), −12; (b) 6 mm below old PA; (c) 15 mm gap; 3. v₂=+120 (m=−3), 60 cm left of lens (16 mm below PA); 4. +40 î m/s`,
      solutionHtml: `<p>2(b). Shifting lens down by \\(2\\,\\text{mm}\\) puts object \\(+4\\,\\text{mm}\\) wrt new PA, so image wrt new PA is \\((-2)(4) = -8\\,\\text{mm}\\), i.e., \\(6\\,\\text{mm}\\) below old PA! (c) Cut-lens image gap \\(= (1 - m)(2 + 3) = 3\\times 5 = 15\\,\\text{mm}\\).<br>3. Lens forms \\(I_1\\) at \\(+60\\,\\text{cm}\\) (\\(m_1=-2\\)), \\(30\\,\\text{cm}\\) from mirror \\(\\implies v_2 = -60\\,\\text{cm}\\) (\\(m_2=-2\\), \\(30\\,\\text{cm}\\) from lens) \\(\\implies\\) second pass gives \\(v_3 = +60\\,\\text{cm}\\) left of lens (\\(m_3=-2\\)), overall \\(16\\,\\text{mm}\\) below PA.<br>4. For lens along PA: \\(\\vec{v}_I = +m^2\\vec{v}_O = (+4)(10\\hat{i}) = +40\\hat{i}\\,\\text{m/s}\\).</p>`
    },
    {
      qNo: 15,
      tag: 'Q.',
      questionHtml: `<p><strong>Optical Power Combinations & Stacked Slab/Surface Apparent Depths (Book pp. 257–262):</strong><br>1. Find optical power in all 5 elementary cases: concave mirror (\\(R=20\\)), convex mirror (\\(R=20\\)), convex lens, plane mirror, and glass slab.<br>2. Three thin lenses in contact: \\(f=(20, 30, 60)\\,\\text{cm}\\), \\((10, -20, 30)\\,\\text{cm}\\), and stacked meniscus surfaces (\\(\\mu=2, 3, R=10\\)). Find \\(P_{\\text{net}}\\).<br>3. Standalone slab (\\(t=6\\,\\text{cm}, \\mu=2\\)): find shift. Plus 4-layer & 3-layer liquid apparent depth drills giving \\(12\\,\\text{cm}, 36\\,\\text{cm}, 51\\,\\text{cm}, 120\\,\\text{cm}\\).</p>`,
      diagram: {
        caption: 'Multilayer liquid apparent depth stack problems (Book p. 262)',
        page: 267,
        kind: 'question',
        box: [45, 515, 765, 965]
      },
      answer: `1. +10 D, −10 D, 2(μ−1)/R, 0, 0; 2. 10 D (f=10 cm), 70/6 D; 3. 3 cm; 12, 36, 51, 120 cm`,
      solutionHtml: `<p>1. Mirror power \\(P = -1/f\\) (convex mirror negative, concave mirror positive), lens \\(P = +1/f\\), plane mirror & flat slab \\(P = 0\\).<br>3. For stacked layers: \\(h_{\\text{app}} = \\mu_{\\text{obs}}\\sum d_i/\\mu_i\\) (e.g., \\(3(20/2 + 10/5) = 36\\,\\text{cm}\\); \\(2(40/1 + 30/3 + 10/2 + 20/4) = 120\\,\\text{cm}\\)).</p>`
    },
    {
      qNo: 16,
      tag: 'Q.',
      questionHtml: `<p><strong>Prism No-Emergence Condition & Normal Emergence Proof (Book p. 266):</strong><br>1. If no ray emerges from prism of angle \\(A\\) and refractive index \\(\\mu\\), find condition for \\(\\mu_{\\min}\\).<br>2. A ray of light is incident at \\(60^\\circ\\) on a prism face with refracting angle \\(A = 30^\\circ\\). The emergent ray makes \\(30^\\circ\\) with the incident ray. Show that the emergent ray is perpendicular to the second face.</p>`,
      diagram: {
        caption: 'Prism all-TIR no-emergence condition & 30° normal emergence proof (Book p. 266)',
        page: 271,
        kind: 'question',
        box: [240, 65, 495, 515]
      },
      answer: `1. μ > 1/sin(A/2); 2. e = 0° (perpendicular to face)`,
      solutionHtml: `<p>1. For all rays to suffer TIR at second face, \\((r_2)_{\\min} = A - \\theta_c > \\theta_c \\implies A > 2\\theta_c \\implies \\sin(A/2) > 1/\\mu\\).<br>2. Given \\(i = 60^\\circ, A = 30^\\circ, \\delta = 30^\\circ\\): \\(\\delta = i + e - A \\implies 30^\\circ = 60^\\circ + e - 30^\\circ \\implies e = 0^\\circ\\) (emerges normal to second face).</p>`
    },
    {
      qNo: 17,
      tag: 'Q.',
      questionHtml: `<p><strong>Simple Microscope, Compound Microscope & Telescope Practice Set (Book pp. 268–270):</strong><br>1. Simple microscope: thin convex lens \\(f = 5\\,\\text{cm}\\), normal near point \\(D = 25\\,\\text{cm}\\). Find MP for (a) near point, (b) infinity.<br>2. Compound microscope: \\(f_o = 1\\,\\text{cm}, f_e = 2.5\\,\\text{cm}, u_o = -1.2\\,\\text{cm}\\) (final image at \\(\\infty\\)): find MP and tube length \\(L\\).<br>3. Compound microscope: \\(f_o = 2.0\\,\\text{cm}, f_e = 6.25\\,\\text{cm}, L = 15\\,\\text{cm}\\). Find object distance & MP when final image is at (a) \\(25\\,\\text{cm}\\), (b) \\(\\infty\\).<br>4. Telescope: \\(f_o = 60\\,\\text{cm}, f_e = 5\\,\\text{cm}\\). Find MP and \\(L\\) for final image at (1) \\(\\infty\\), (2) \\(D = 25\\,\\text{cm}\\).</p>`,
      diagram: {
        caption: 'Compound microscope worked numericals (Book pp. 268–269)',
        page: 273,
        kind: 'question',
        box: [35, 545, 920, 995]
      },
      answer: `1. 6, 5; 2. MP=50, L=8.5 cm; 3. u₀=2.5 cm (MP=20), u₀=2.59 cm (MP=13.51); 4(1) −12, 65 cm; 4(2) −14.4, 64.17 cm`,
      solutionHtml: `<p>1. Near point \\(1 + 25/5 = 6\\); relaxed \\(25/5 = 5\\).<br>2. \\(v_o = \\frac{-1.2(1)}{-1.2+1} = 6\\,\\text{cm} \\implies \\text{MP} = (6/1.2)(25/2.5) = 50\\), \\(L = 6 + 2.5 = 8.5\\,\\text{cm}\\).<br>3. Book notes final MP answers (a) \\(20\\) and (b) \\(13.51\\): for (a), \\(u_e = 5\\,\\text{cm} \\implies v_o = 10\\,\\text{cm} \\implies u_o = 2.5\\,\\text{cm}\\), \\(\\text{MP} = 4\\times 5 = 20\\); for (b), \\(u_e = 6.25\\,\\text{cm} \\implies v_o = 8.75\\,\\text{cm} \\implies u_o = 17.5/6.75 \\approx 2.59\\,\\text{cm}\\), \\(\\text{MP} \\approx 13.51\\).<br>4. (1) \\(-60/5 = -12, L=65\\,\\text{cm}\\); (2) \\(-12(1 + 5/25) = -14.4\\), \\(u_e = 25/6 = 4.17\\,\\text{cm} \\implies L = 64.17\\,\\text{cm}\\).</p>`
    },
    {
      qNo: 18,
      tag: 'Q.',
      syllabusTag: 'Removed from Mains 2025',
      questionHtml: `<p><strong>Eye Defects, Dispersion, Achromatism & Inclined Plane Mirrors (Book pp. 274–278 — Removed from Mains 2025):</strong><br>1. (a) Myopic person cannot see beyond \\(100\\,\\text{cm}\\): find lens power. (b) Hypermetropic person has near point \\(60\\,\\text{cm}\\): find reading glass power.<br>2. Thin prism (\\(A=10^\\circ, \\mu_R=1.51, \\mu_V=1.52\\)): find dispersive power \\(\\omega\\) & angular dispersion \\(\\theta\\). Also two prisms (\\(2^\\circ, 1.4/1.5\\)) & (\\(3^\\circ, 1.5/1.7\\)): find \\(\\delta_{\\text{net}}, \\theta_{\\text{net}}\\).<br>3. Two prisms form achromatic combination (Prism I: \\(4^\\circ, 1.35/1.40/1.42\\); Prism II: \\(1.7/1.8/1.9\\)): find \\(A'\\) and net mean deviation. Also achromatic doublet lens (\\(P=+2\\,\\text{D}\\)) with \\(\\omega_1:\\omega_2 = 3:5\\).<br>4. Inclined plane mirrors: (a) \\(90^\\circ\\) mirrors (\\(i=30^\\circ\\) grazing/angle) find \\(\\delta_{\\text{net}}\\), (b) \\(60^\\circ\\) mirrors (\\(i=45^\\circ\\)), (c) Parallel mirrors \\(5\\,\\text{cm}\\) apart (object \\(2\\,\\text{cm}\\) from \\(M_1\\)), (d) \\(30^\\circ\\) mirrors with object at \\(10^\\circ\\), (e) \\(60^\\circ\\) bisector object, (f) Moving mirror \\(\\vec{v}_m = (-5\\cos 30^\\circ\\hat{i} + 5\\sin 30^\\circ\\hat{j})\\), \\(\\vec{u} = (10\\cos 60^\\circ\\hat{i} + 10\\sin 60^\\circ\\hat{j})\\) along \\(y\\text{–}z\\) plane.</p>`,
      diagram: {
        caption: 'Inclined & perpendicular mirrors, crisscross image counting & moving mirror (Book pp. 277–278)',
        page: 282,
        kind: 'question',
        box: [105, 495, 920, 965]
      },
      answer: `1. −1 D, +7/3 D; 2. ω ≈ 0.0194, θ=0.1°; δ=2.7°, θ=0.8°; 3. A'=1.4°, δ_net=0.48°; 4. 180°, 240° CW, (2,8,12.. & 3,7,13..), 11, 5, [−5(1+√3)î + 5√3 ĵ] m/s`,
      solutionHtml: `<p>1. Myopia \\(P = -1/1 = -1\\,\\text{D}\\); Hypermetropia \\(1/(-60) - 1/(-25) = 7/300\\,\\text{cm}^{-1} \\implies +7/3\\,\\text{D}\\).<br>2. \\(\\mu_Y = 1.515 \\implies \\omega = \\frac{1.52-1.51}{0.515} \\approx 0.0194\\); Stacked: \\(\\delta_{\\text{net}} = 0.45(2) + 0.6(3) = 2.7^\\circ\\), \\(\\theta_{\\text{net}} = 0.2 + 0.6 = 0.8^\\circ\\).<br>3. \\((1.42-1.35)4^\\circ = (1.9-1.7)A' \\implies A' = 1.4^\\circ\\), \\(\\delta_{\\text{net}} = 0.40(4^\\circ) - 0.80(1.4^\\circ) = 0.48^\\circ\\).<br>4. (a) \\(60^\\circ + 120^\\circ = 180^\\circ\\); (b) \\(90^\\circ + 150^\\circ = 240^\\circ\\) CW; (d) \\(360/30 = 12\\) even \\(\\implies 11\\) images; (f) \\(v_{Ix} - (-5\\cos 30^\\circ) = -(10\\cos 60^\\circ + 5\\cos 30^\\circ) \\implies v_{Ix} = -5(1+\\sqrt{3})\\,\\text{m/s}\\), \\(v_{Iy} = 10\\sin 60^\\circ = 5\\sqrt{3}\\,\\text{m/s}\\).</p>`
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
    },
    {
      title: '#SKC — "Abey Dar Toh Nahi Gaye?" & Power Cutting Shortcut',
      trick: '"Abey dar toh nahi gaye? — Hum bol rahe hain bina lens formula solve kiye f_eq nikalega!" Lens ko vertical ya horizontal kaatne par bas Power (1/f) add/subtract karo, poori derivation chhodo!',
      mapping: 'Horizontal cut keeps focal length unchanged; vertical equiconvex cut splits power in half (\\(f \\to 2f\\)); contact/silvering obeys \\(P_{\\text{net}} = \\sum P_i\\).',
      pageRef: 253,
      memeDiagram: {
        caption: '#SKC lens shortcut & humorous reaction (Book pp. 248, 256)',
        page: 261,
        kind: 'meme',
        box: [55, 515, 295, 955]
      }
    },
    {
      title: '#SKC — Equilateral / Isosceles Prism Minimum Deviation Symmetry',
      trick: 'Equilateral ya Isosceles prism mein agar minimum deviation hai, toh prism ke andar wali ray base ke bilkul PARALLEL ho jaati hai (r₁ = r₂ = A/2)!',
      mapping: 'Immediately lets you use \\(r_1 = A/2\\) without solving for \\(r_2\\) separately.',
      pageRef: 269,
      memeDiagram: {
        caption: 'Prism δ_min symmetry condition (Book p. 264)',
        page: 269,
        kind: 'meme',
        box: [345, 515, 635, 955]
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
