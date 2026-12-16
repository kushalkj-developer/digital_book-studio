import { Chapter } from '../types/book';

export const ch9WaveOptics: Chapter = {
  id: 'ch-9',
  number: 9,
  title: 'Wave Optics',
  bookPageRange: 'pp. 279–295',
  pdfPageStart: 284,
  notes: [
    {
      heading: '1. Wavefront, Huygens’ Principle & Coherent Sources',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Wavefront (w/f):</strong> Locus of all particles vibrating in the same phase (phase difference between any two points on the same wavefront is zero). Light rays are always perpendicular to wavefronts (just like electric field lines are perpendicular to equipotential surfaces!).</li>
          <li><strong>Shapes & Intensity Decay:</strong>
            <ul>
              <li>Point source \\(\\to\\) Spherical w/f (\\(I = \\frac{P}{4\\pi r^2} \\propto \\frac{1}{r^2}\\))</li>
              <li>Linear source \\(\\to\\) Cylindrical w/f (\\(I = \\frac{P}{2\\pi rl} \\propto \\frac{1}{r}\\))</li>
              <li>Source at \\(\\infty\\) \\(\\to\\) Plane w/f (\\(I = \\text{const.}\\))</li>
            </ul>
          </li>
          <li><strong>Huygens’ Principle:</strong> Every point on a primary wavefront acts as a fresh source of secondary spherical wavelets propagating with the speed of wave in that medium; the common forward tangent gives the new wavefront. Explains reflection, refraction, interference, diffraction, and speed in rarer \\(>\\) denser medium.</li>
          <li><strong>Coherent Sources:</strong> Same frequency and constant (time-independent) phase difference. Two independent bulbs cannot be coherent; both sources must derive from a single parent source.</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Wavefront types, reflections, lenses & Huygens secondary wavelets (Book pp. 279–280)',
          page: 284,
          kind: 'theory',
          box: [220, 480, 910, 960]
        },
        {
          caption: 'Convex & concave lens changing plane wavefronts (Book p. 280)',
          page: 285,
          kind: 'theory',
          box: [265, 55, 765, 525]
        }
      ]
    },
    {
      heading: '2. Superposition & Interference of Light',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>For two coherent waves with intensities \\(I_1, I_2\\) and phase difference \\(\\Delta\\phi = \\frac{2\\pi}{\\lambda}\\Delta x\\):</p>
        <div class="formula-callout">$$A_{\\text{net}} = \\sqrt{A_1^2 + A_2^2 + 2A_1 A_2\\cos\\Delta\\phi}, \\qquad I_{\\text{net}} = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\Delta\\phi$$</div>
        <ul>
          <li>If \\(I_1 = I_2 = I_0\\): \\(I_{\\text{net}} = 4I_0 \\cos^2(\\Delta\\phi / 2)\\). If incoherent (\\(\\langle\\cos\\Delta\\phi\\rangle = 0\\)): \\(I_{\\text{net}} = I_1 + I_2\\).</li>
          <li><strong>Constructive Interference (Maxima):</strong> \\(\\cos\\Delta\\phi = +1\\), \\(\\Delta\\phi = 2n\\pi\\), path difference \\(\\Delta x = n\\lambda\\). \\(I_{\\max} = (\\sqrt{I_1} + \\sqrt{I_2})^2\\) (\\(= 4I_0\\) if equal).</li>
          <li><strong>Destructive Interference (Minima):</strong> \\(\\cos\\Delta\\phi = -1\\), \\(\\Delta\\phi = (2n+1)\\pi\\), path difference \\(\\Delta x = (2n+1)\\frac{\\lambda}{2}\\). \\(I_{\\min} = (\\sqrt{I_1} - \\sqrt{I_2})^2\\) (\\(= 0\\) if equal).</li>
          <li><strong>Intensity Ratio:</strong> \\(\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{\\sqrt{I_1}+\\sqrt{I_2}}{\\sqrt{I_1}-\\sqrt{I_2}}\\right)^2\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Interference final results formula sheet (Book p. 282)',
          page: 287,
          kind: 'theory',
          box: [165, 570, 815, 965]
        }
      ]
    },
    {
      heading: '3. Young’s Double Slit Experiment (YDSE) & Optical Path Slab Shift',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>With slit separation \\(d \\ll D\\) and \\(y \\ll D\\), path difference is \\(\\Delta x = d\\sin\\theta \\approx \\frac{dy}{D}\\).</p>
        <div class="formula-callout">$$y_{\\text{bright}} = \\frac{n\\lambda D}{d} = n\\beta, \\qquad y_{\\text{dark}} = \\left(n - \\frac{1}{2}\\right)\\frac{\\lambda D}{d}, \\qquad \\beta = \\frac{\\lambda D}{d}, \\qquad \\theta_{\\text{angular width}} = \\frac{\\beta}{D} = \\frac{\\lambda}{d}$$</div>
        <ul>
          <li><strong>White Light in YDSE:</strong> Central maxima is white; surrounding fringes are coloured (\\(\\beta_{\\text{red}} > \\beta_{\\text{violet}}\\)).</li>
          <li><strong>Immersion in Medium \\(\\mu\\):</strong> Speed \\(c\\to c/\\mu\\), frequency same, \\(\\lambda \\to \\lambda/\\mu \\implies \\beta_{\\text{medium}} = \\beta/\\mu\\).</li>
          <li><strong>Fringe Shape:</strong> On screen parallel to slits \\(\\to\\) hyperbolic (nearly straight near center); on screen perpendicular to \\(S_1 S_2\\) line \\(\\to\\) concentric circles (semi-circular if half-screen!).</li>
          <li><strong>Slab of thickness \\(t\\), index \\(\\mu\\) placed in front of one slit:</strong> Optical path increases by \\((\\mu - 1)t\\). Central maxima shifts <strong>toward the slit containing the slab</strong> by:
            <div class="formula-callout">$$\\Delta y_{\\text{CM}} = (\\mu - 1)t\\frac{D}{d} = \\frac{(\\mu - 1)t}{\\lambda}\\beta$$</div>
          </li>
          <li><strong>Thin Film Interference (Reflection, near-normal incidence):</strong> Reflecting from rarer \\(\\to\\) denser interface adds \\(\\lambda/2\\) path (\\(\\pi\\) phase), so total \\(\\Delta x = 2\\mu t + \\lambda/2\\). Hence for reflected Maxima: \\(2\\mu t = (2n-1)\\frac{\\lambda}{2}\\); for Minima: \\(2\\mu t = n\\lambda\\). (Exact opposite in transmitted light!)</li>
          <li><strong>Lloyd’s Mirror (JEE Adv Only):</strong> Direct ray + reflected ray (\\(\\pi\\) phase jump at mirror) reverse maxima/minima conditions on the overlap region \\(PQ\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'YDSE geometry, intensity I(y) curve & fringe width (Book pp. 284–285)',
          page: 289,
          kind: 'theory',
          box: [220, 45, 765, 495]
        },
        {
          caption: 'Slab in front of slit & Thin film reflection rays (Book pp. 288–289)',
          page: 294,
          kind: 'theory',
          box: [500, 35, 920, 495]
        }
      ]
    },
    {
      heading: '4. Fraunhofer Single-Slit Diffraction & Polarisation',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Single-Slit Diffraction (slit width \\(a\\), wavelength \\(\\lambda \\sim a\\)):</strong></p>
        <div class="formula-callout">$$a\\sin\\theta = n\\lambda \\;\\;(n^{\\text{th}}\\text{ minima}), \\qquad a\\sin\\theta = (2n+1)\\frac{\\lambda}{2} \\;\\;(n^{\\text{th}}\\text{ secondary maxima})$$</div>
        <ul>
          <li><strong>Central Maximum:</strong> Linear width \\(= \\frac{2\\lambda D}{a}\\), angular width \\(2\\theta = \\frac{2\\lambda}{a}\\). Secondary maxima width \\(= \\frac{\\lambda D}{a}\\). Intensities drop sharply: \\(I_0, \\; I_0/22, \\; I_0/63, \\dots\\)</li>
          <li><strong>Polarisation (Proof of Transverse Wave Nature):</strong> Unpolarised light passing through a Polaroid drops intensity to \\(I_0/2\\).</li>
          <li><strong>Malus’s Law:</strong> Transmitted intensity through an analyser rotated by \\(\\theta\\) wrt polariser is:
            <div class="formula-callout">$$I = I_{\\text{incident}}\\cos^2\\theta \\qquad \\left(= \\frac{I_0}{2}\\cos^2\\theta \\text{ if unpolarised entered polariser}\\right)$$</div>
          </li>
          <li><strong>Brewster’s Law (Polarisation by Reflection):</strong> At Brewster’s angle \\(\\theta_B\\), reflected and refracted rays are perpendicular (\\(90^\\circ\\)), making the reflected light completely plane-polarised:
            <div class="formula-callout">$$\\tan\\theta_B = \\mu \\implies \\theta_B = \\tan^{-1}(\\mu)$$</div>
          </li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Fraunhofer diffraction pattern, intensity peaks & 0.19/0.30/0.36 mm slit photos (Book pp. 290–291)',
          page: 296,
          kind: 'graph',
          box: [345, 25, 920, 495]
        },
        {
          caption: 'Polariser, Malus Law & Brewster reflection diagram (Book pp. 292–293)',
          page: 297,
          kind: 'theory',
          box: [115, 25, 915, 495]
        }
      ]
    }
  ],
  questions: [
    {
      qNo: 1,
      tag: 'Q.',
      questionHtml: `<p>1. Given \\(I_1 = 4I_0, I_2 = I_0\\), find \\(I_{\\max}/I_{\\min}\\).<br>2. Sound wave splits between straight path \\(2R\\) and semicircle \\(\\pi R\\): find radii \\(R\\) for maxima.<br>3. Two coherent sources \\(S_1, S_2\\) on \\(x\\)-axis separated by \\(3\\lambda\\): find intensity at screen origin \\(P\\) (\\(I_1 = I_2 = I_0\\)). Also find total number of maxima and minima on a large enclosing circle when separation is (a) \\(2\\lambda\\), (b) \\(3\\lambda\\), (c) \\(2.7\\lambda\\).<br>4. Sources on \\(x\\)-axis separated by \\(d\\) in front of a perpendicular \\(y\\)-axis screen: find number of maxima & minima on the screen for \\(d = 3\\lambda,\\; 3.2\\lambda,\\; 3.5\\lambda,\\; 3.73\\lambda\\).</p>`,
      diagram: {
        caption: 'Circular maxima/minima counting & perpendicular screen interference (Book p. 283)',
        page: 288,
        kind: 'question',
        box: [50, 35, 920, 965]
      },
      answer: `1. 9:1; 2. R = nλ/(π−2); 3. I_P = 4I₀; (8,8), (12,12), (10,12); 4. (5,6), (6,6), (6,7), (6,8)`,
      solutionHtml: `<p>1. \\(\\left(\\frac{2+1}{2-1}\\right)^2 = 9\\).<br>2. \\(\\Delta x = (\\pi - 2)R = n\\lambda \\implies R = \\frac{n\\lambda}{\\pi - 2}\\).<br>3. At origin \\(P\\) along line \\(S_1 S_2\\), \\(\\Delta x = 3\\lambda\\) (maxima) \\(\\implies I_P = 4I_0\\). On a circle centered at midpoint: \\(\\Delta x = d\\) at ends along \\(x\\)-axis and \\(0\\) along \\(y\\)-axis. For \\(d=2\\lambda\\): 4 points with \\(0, 2\\lambda\\) + 4 quadrant points with \\(\\lambda\\) = 8 maxima; 8 half-odd points = 8 minima. For \\(d=3\\lambda\\): 12 maxima & 12 minima. For \\(d=2.7\\lambda\\): axis ends give \\(2.7\\lambda\\) (neither max nor min), leaving 10 maxima & 12 minima.<br>4. Along \\(y\\)-axis from \\(-\\infty\\) to \\(+\\infty\\), \\(\\Delta x\\) goes from \\(0\\) at ends to \\(d\\) at center: \\(d=3\\lambda \\to (5\\text{ max}, 6\\text{ min})\\); \\(3.2\\lambda \\to (6, 6)\\); \\(3.5\\lambda \\to (6, 7)\\); \\(3.73\\lambda \\to (6, 8)\\).</p>`
    },
    {
      qNo: 2,
      tag: 'SSSQ',
      questionHtml: `<p><strong>Complete YDSE Master Revision Problem (Book pp. 285–287):</strong><br>In YDSE, \\(d = 0.1\\,\\text{mm}, D = 1\\,\\text{m}, \\lambda = 400\\,\\text{nm}\\). Find:<br>(a) Fringe width \\(\\beta\\).<br>(b) Positions of 5th bright, 7th bright, 5th dark, and 10th dark above CM.<br>(c) Gap between 7th bright above CM and (i) 3rd bright above CM, (ii) 3rd bright below CM.<br>(d) Total maxima & minima on a \\(1\\,\\text{m}\\) wide screen in air, and if whole setup is dipped in water (\\(\\mu=2\\)).<br>(e) Intensity at \\(y = 16\\,\\text{mm}\\) (or \\(16\\,\\text{cm}\\) typo in book note = \\(4\\beta\\)) and \\(22\\,\\text{mm}\\) (\\(5.5\\beta\\)).<br>(f) Distances \\(y\\) from CM where \\(I = 0.5 I_{\\max}\\) and \\(I = 0.75 I_{\\max}\\).</p>`,
      diagram: {
        caption: 'YDSE all-in-one master drill (Book pp. 285–286)',
        page: 291,
        kind: 'question',
        box: [45, 35, 920, 965]
      },
      answer: `(a) 4 mm; (b) 20, 28, 18, 38 mm; (c) 16 mm, 40 mm; (d) 251 max / 250 min (air), 501 max (water); (f) 1 mm, 3 mm & 2/3 mm, 10/3 mm`,
      solutionHtml: `<p>(a) \\(\\beta = \\frac{400\\times 10^{-9}\\times 1}{10^{-4}} = 4\\,\\text{mm}\\).<br>(b) \\(5\\beta = 20\\,\\text{mm}, 7\\beta = 28\\,\\text{mm}, 4.5\\beta = 18\\,\\text{mm}, 9.5\\beta = 38\\,\\text{mm}\\).<br>(c) Same side: \\(4\\beta = 16\\,\\text{mm}\\); opposite side: \\(10\\beta = 40\\,\\text{mm}\\).<br>(d) \\(500\\,\\text{mm}/4\\,\\text{mm} = 125\\) orders on each side \\(\\implies 125+125+1 = 251\\) maxima. In \\(\\mu=2\\), \\(\\beta' = 2\\,\\text{mm} \\implies 250+250+1 = 501\\) maxima.<br>(f) \\(\\cos^2(\\phi/2)=1/2 \\implies \\phi=\\pi/2, 3\\pi/2 \\implies y=\\beta/4 = 1\\,\\text{mm},\\; 3\\beta/4 = 3\\,\\text{mm}\\). \\(\\cos^2(\\phi/2)=3/4 \\implies \\phi=\\pi/3, 5\\pi/3 \\implies y=\\beta/6 = 2/3\\,\\text{mm},\\; 5\\beta/6 = 10/3\\,\\text{mm}\\).</p>`
    },
    {
      qNo: 3,
      tag: 'Q.',
      questionHtml: `<p><strong>JEE Besharam Questions & Oblique YDSE / Slab Shifts (Book pp. 287–289):</strong><br>1. In YDSE (\\(d=0.1\\,\\text{mm}, D=1\\,\\text{m}\\)), wavelengths \\(400\\,\\text{nm}\\) & \\(600\\,\\text{nm}\\) are used together. Find the minimum distance from CM where maxima of both wavelengths coincide.<br>2. Angular field limit \\(-30^\\circ \\le \\theta \\le +30^\\circ\\) with \\(d = 0.3\\,\\text{mm}, \\lambda = 500\\,\\text{nm}\\): find total number of maxima.<br>3. Parallel beam incident at angle \\(\\theta\\) from below/above onto slits \\(S_1, S_2\\): find path difference \\(\\Delta x\\) and shift of CM.<br>4. Slab of thickness \\(t, \\mu\\) placed in front of lower slit \\(S_2\\) causes the 5th bright above CM to shift to origin \\(y=0\\). Find \\(t\\).<br>5. Find minimum soap film thickness (\\(\\mu=1.33\\)) strongly reflecting \\(\\lambda = 600\\,\\text{nm}\\).</p>`,
      diagram: {
        caption: 'Two-wavelength coincidence, angular maxima & oblique YDSE (Book pp. 287–289)',
        page: 292,
        kind: 'question',
        box: [185, 15, 920, 965]
      },
      answer: `1. 12 mm; 2. 601 maxima; 3. y_CM = +D sinθ (from below) or −D cosθ (tilted from above); 4. t = 5λ/(μ−1); 5. 112.8 nm`,
      solutionHtml: `<p>1. \\(n_1(400) = n_2(600) \\implies 2n_1 = 3n_2\\). Smallest integer pair: \\(n_1=3, n_2=2 \\implies y = 3\\beta_1 = 3(4\\,\\text{mm}) = 12\\,\\text{mm}\\).<br>2. \\(-\\frac{1}{2} \\le \\frac{n\\lambda}{d} \\le +\\frac{1}{2} \\implies -300 \\le n \\le +300 \\implies 601\\) maxima.<br>3. Ray from below: \\(\\Delta x = -d\\sin\\theta + \\frac{d}{D}y = 0 \\implies y_{\\text{CM}} = +D\\sin\\theta\\). Ray tilted from above with extra path \\(d\\cos\\theta\\): \\(\\Delta x = d\\cos\\theta + \\frac{d}{D}y = 0 \\implies y_{\\text{CM}} = -D\\cos\\theta\\).<br>4. CM shifts down by \\((\\mu-1)t\\frac{D}{d} = 5\\beta = 5\\frac{\\lambda D}{d} \\implies t = \\frac{5\\lambda}{\\mu-1}\\).<br>5. \\(2\\mu t = \\lambda/2 \\implies t_{\\min} = \\frac{600\\times 10^{-9}}{4\\times 1.33} \\approx 112.8\\,\\text{nm}\\).</p>`
    },
    {
      qNo: 4,
      tag: 'Q.',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: `<p>1. <strong>Lloyd’s Mirror (For Advance Only, Book p. 290):</strong> A point source \\(S_1\\) at \\(1\\,\\text{mm}\\) above mirror plane is \\(5\\,\\text{cm}\\) from mirror edge; mirror length \\(5\\,\\text{cm}\\), screen \\(190\\,\\text{cm}\\) beyond mirror, \\(\\lambda = 5000\\,\\text{\\AA}\\). Find fringe width and total number of fringes formed on screen.<br>2. <strong>Polaroids (Book p. 292):</strong> (a) Three polaroids with each subsequent axis rotated by \\(30^\\circ\\): find output intensity for unpolarised \\(I_0\\). (b) Two crossed polaroids, one rotated by \\(30^\\circ\\): what % of unpolarised light transmits?<br>3. Double-slit with \\(\\lambda_1 = 6000\\,\\text{\\AA}\\): 1st and 10th maxima fall at \\(12.50\\,\\text{mm}\\) and \\(14.75\\,\\text{mm}\\). When changed to \\(5500\\,\\text{\\AA}\\), find zero-order and 10th-order positions.<br>4. Ray 2 passes through slab \\((\\mu_2, t)\\) inside medium \\(\\mu_1\\) while Ray 1 passes distance \\(l\\) in \\(\\mu_1\\): find phase difference.<br>5. Coherent sources \\(A, B\\) at distance \\(2\\lambda\\) on \\(x\\)-axis: find all maxima angles on large circle.</p>`,
      diagram: {
        caption: 'Lloyd mirror region PQ, 3-polaroid chain & thin slab phase shift (Book pp. 290, 292–293)',
        page: 295,
        kind: 'question',
        box: [50, 35, 595, 495]
      },
      answer: `1. β = 0.5 mm, 40 fringes; 2(a) 9I₀/32, 2(b) 12.5% (I₀/8); 3. y₀=12.25 mm, y₁₀=14.55 mm; 4. (2πt/λ₁)(μ₂/μ₁ − 1); 5. 8 maxima`,
      solutionHtml: `<p>1. Effective \\(d = 2\\,\\text{mm}\\), \\(D = 200\\,\\text{cm} \\implies \\beta = \\frac{5\\times 10^{-7}\\times 2}{2\\times 10^{-3}} = 0.5\\,\\text{mm}\\). Overlap bounds by reflection: \\(OQ = 3.9\\,\\text{cm}\\), \\(OP = 1.9\\,\\text{cm} \\implies PQ = 2\\,\\text{cm} \\implies N = 20/0.5 = 40\\) fringes.<br>2(a). \\(I_A = I_0/2 \\to I_B = (I_0/2)\\cos^2 30^\\circ \\to I_C = (I_0/2)\\cos^4 30^\\circ = 9I_0/32\\).<br>2(b). Rotating one crossed polaroid by \\(30^\\circ\\) sets the angle between pass axes to \\(60^\\circ\\): \\(I = (I_0/2)\\cos^2 60^\\circ = I_0/8 = 12.5\\%\\).<br>5. \\(2\\lambda\\cos\\theta = n\\lambda \\implies \\cos\\theta = n/2\\) for \\(n\\in\\{-2,-1,0,1,2\\} \\implies 8\\) points on circle.</p>`
    },
    {
      qNo: 5,
      tag: 'Q.',
      questionHtml: `<p>1. Find ratio of intensity at centre of bright fringe to intensity at a point one-quarter of fringe width away from center.<br>2. White light hits a glass plate (\\(t = 0.50\\times 10^{-6}\\,\\text{m}, \\mu = 1.50\\)) normally. Which wavelengths in \\(400\\text{–}700\\,\\text{nm}\\) are strongly reflected?<br>3. Plane wave strikes two slits (\\(d = 20\\lambda\\)) at angle \\(45^\\circ\\). Find angle \\(\\theta\\) for (i) central maxima, (ii) 3rd-order maxima.<br>4. Single-slit Fraunhofer diffraction (\\(\\lambda = 6000\\,\\text{\\AA}\\)): angular width decreases by \\(30\\%\\) both when changing wavelength to \\(\\lambda'\\) and when immersing original setup in a liquid. Find \\(\\lambda'\\) and \\(\\mu_{\\text{liquid}}\\).</p>`,
      diagram: {
        caption: 'Thin plate reflection bands, oblique incident YDSE & immersed diffraction (Book pp. 294–295)',
        page: 299,
        kind: 'question',
        box: [50, 45, 920, 965]
      },
      answer: `1. 2:1; 2. 600 nm & 428.6 nm; 3. 45°, sin⁻¹(1/√2 + 3/20); 4. 4200 Å, μ = 1.43`,
      solutionHtml: `<p>1. \\(y = \\beta/4 \\implies \\phi = \\pi/2 \\implies I_2 = I_{\\max}\\cos^2(\\pi/4) = I_{\\max}/2 \\implies I_1/I_2 = 2:1\\).<br>2. \\(2\\mu t = 1.5\\times 10^{-6}\\,\\text{m} = (n + 1/2)\\lambda \\implies n=2 \\;(\\lambda=600\\,\\text{nm})\\) and \\(n=3 \\;(\\lambda=429\\,\\text{nm})\\).<br>3. \\(\\Delta x = d\\sin\\theta - d\\sin 45^\\circ\\). Central maxima at \\(\\theta=45^\\circ\\); 3rd maxima: \\(\\sin\\theta = \\frac{1}{\\sqrt{2}} + \\frac{3}{20}\\).<br>4. \\(\\lambda' = 0.7(6000) = 4200\\,\\text{\\AA}\\); \\(\\mu = 1/0.7 \\approx 1.43\\).</p>`
    }
  ],
  mnemonics: [
    {
      title: '#SKC — Wavefront = Equipotential Surface & Optical Power Rule',
      trick: 'Wavefront bilkul equipotential surface jaisa hai — ray par perpendicular daalo aur maza lo! Aur agar kisi bande ne shape of wavefront change kar diya, matlab uske paas optical power hai!',
      mapping: 'Every point on one wavefront is at zero phase difference; lenses/mirrors bend wavefronts according to their optical power.',
      pageRef: 284,
      memeDiagram: {
        caption: '#SKC wavefront heart & Saleem Sir optical power trick (Book pp. 279–280)',
        page: 284,
        kind: 'meme',
        box: [215, 225, 425, 470]
      }
    },
    {
      title: '#SKC — "Daya Kuch Toh Gadbad Hai" (Roshni + Roshni = Andhera)',
      trick: 'Bhai kya ho gaya — Roshni + Roshni = Andhera? Roshni gayi kahan? Ye toh tabhi ho sakta hai jab light ke paas WAVE nature ho! ("Dong kabhi wrong nahi hota!")',
      mapping: 'Destructive interference proves wave nature of light (superposition of amplitudes, not just adding scalar intensities).',
      pageRef: 287,
      memeDiagram: {
        caption: 'CID Daya & Dong memes for Destructive Interference (Book p. 282)',
        page: 287,
        kind: 'meme',
        box: [515, 85, 895, 535]
      }
    },
    {
      title: '#SKC — YDSE CM Shift Direction & Optical Path Trick',
      trick: 'Light ka medium μ mein t chalna is equivalent to hawa mein μt chalna! Seedhi baat: source S ko neeche shift karoge toh CM upar jayega; sirf upar wali slit ke aage slab rakha toh CM upar jayega; sirf neeche rakha toh CM neeche jayega!',
      mapping: 'Central Maximum (\\(\\Delta x = 0\\)) always shifts toward the side where optical path length was artificially increased.',
      pageRef: 293,
      memeDiagram: {
        caption: '#SKC optical path heart & CM shift direction box (Book pp. 288–289)',
        page: 293,
        kind: 'meme',
        box: [485, 345, 650, 495]
      }
    },
    {
      title: '#SKC — Rare to Denser Reflection Extra π Phase (λ/2)',
      trick: 'Agar wave rarer → denser medium se reflect hoti hai toh reflected wave mein π phase (Δx = λ/2) ka extra shift aata hai — transmit wali mein nahi aata!',
      mapping: 'Automatically flips reflected maxima/minima conditions in thin films and Lloyd’s mirror.',
      pageRef: 294,
      memeDiagram: {
        caption: '#SKC rare→denser π phase heart (Book p. 289)',
        page: 294,
        kind: 'meme',
        box: [365, 535, 520, 910]
      }
    },
    {
      title: '#SKC — "Backlog Toh Nahi?" & 11th Sound Wave Superposition Check',
      trick: '"Ye kaafi had tak Sound ke jaisa hi hai — ek baar 11th class ka Sound Wave constructive & destructive interference revise kar lena. Main tumhe ye kyon bata raha hoon, kahin tum backlog wale toh nahi ho?!"',
      mapping: 'Every phasor addition, path-difference, and Δφ = (2π/λ)Δx formula in Wave Optics is identical to 11th Sound Waves.',
      pageRef: 286,
      memeDiagram: {
        caption: 'Backlog alert & Saleem Sir sound wave comparison box (Book p. 281)',
        page: 286,
        kind: 'meme',
        box: [85, 5, 225, 435]
      }
    }
  ],
  importantPoints: [
    {
      title: 'Interference Exam-Day Summary Box',
      category: 'Formula',
      detailHtml: `<p>Before exam check: \\(I_{\\text{net}} = I_1 + I_2 + 2\\sqrt{I_1I_2}\\cos\\phi\\) (coherent), \\(I = 4I_0\\cos^2(\\phi/2)\\) (equal coherent), \\(I = I_1 + I_2\\) (incoherent market bulbs), and \\(\\Delta\\phi = \\frac{2\\pi}{\\lambda}\\Delta x\\).</p>`,
      diagram: {
        caption: 'Interference Final Results summary (Book p. 282)',
        page: 287,
        kind: 'dabba',
        box: [165, 570, 815, 965]
      }
    },
    {
      title: 'Diffraction Final Results Box ("For Any Style Baji")',
      category: 'Kaam Ka Dabba',
      detailHtml: `<p>Single-slit minima at \\(a\\sin\\theta = n\\lambda\\); exact \\(\\tan\\theta = y/D\\) for large angles. For small \\(\\theta\\): Central max width \\(= \\frac{2\\lambda D}{a}\\), Angular spread \\(= \\frac{2\\lambda}{a}\\), 1st secondary max width \\(= \\frac{\\lambda D}{a}\\). Note: book prints \\(3\\lambda/4\\) typo in one box — exact secondary maxima are at \\(a\\sin\\theta = \\frac{3\\lambda}{2}, \\frac{5\\lambda}{2}\\).</p>`,
      diagram: {
        caption: 'Diffraction Exam Summary Box (Book p. 291)',
        page: 296,
        kind: 'dabba',
        box: [460, 470, 920, 920]
      }
    },
    {
      title: 'YDSE Circular vs Semi-Circular Fringe JEE Adv Trap',
      category: 'Trap',
      detailHtml: `<p>For two sources aligned perpendicular to a flat screen, fringes are concentric circles around the symmetry axis; if half the screen below the origin is removed, the fringes become semi-circular (tested in JEE Advanced).</p>`,
      diagram: {
        caption: 'Circular/semi-circular fringe JEE Adv note (Book p. 284)',
        page: 289,
        kind: 'dabba',
        box: [45, 75, 165, 495]
      }
    }
  ]
};
