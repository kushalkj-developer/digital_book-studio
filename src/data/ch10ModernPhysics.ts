import { Chapter } from '../types/book';

export const ch10ModernPhysics: Chapter = {
  id: 'ch-10',
  number: 10,
  title: 'Modern Physics (Dual Nature, Atoms, X-Rays & Nuclei)',
  bookPageRange: 'pp. 296–322',
  pdfPageStart: 301,
  notes: [
    {
      heading: '1. Photon Theory, Intensity & Radiation Pressure',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Planck’s Quantum Theory (Photons):</strong> Light travels in discrete energy packets (quanta/photons) of rest mass \\(0\\) and speed \\(c = 3 \\times 10^8\\,\\text{m/s}\\).</li>
        </ul>
        <div class="formula-callout">$$E = h\\nu = \\frac{hc}{\\lambda} = \\frac{1240}{\\lambda(\\text{nm})}\\,\\text{eV} = \\frac{12400}{\\lambda(\\text{\\AA})}\\,\\text{eV}, \\qquad p = \\frac{E}{c} = \\frac{h}{\\lambda}$$</div>
        <ul>
          <li><strong>Number of Photons Emitted per Second:</strong> For a monochromatic source of power \\(P\\), \\(n = \\frac{P}{E} = \\frac{P\\lambda}{hc}\\).</li>
          <li><strong>Intensity (\\(I\\)):</strong> Energy crossing unit perpendicular area per unit time: \\(I = \\frac{P}{A_{\\perp}}\\).
            <ul>
              <li>Point source: \\(I = \\frac{P}{4\\pi r^2} \\propto \\frac{1}{r^2}\\)</li>
              <li>Linear source: \\(I = \\frac{P}{2\\pi r l} \\propto \\frac{1}{r}\\)</li>
              <li>Parallel beam: \\(I = \\text{constant}\\)</li>
            </ul>
          </li>
          <li><strong>Photons Falling on Tilted / Curved Surfaces:</strong> \\(n = \\frac{I A_{\\perp}}{E} = \\frac{I A \\cos\\theta}{hc/\\lambda}\\), where \\(A_{\\perp}\\) is the projected cross-sectional area perpendicular to the parallel beam (Sphere: \\(\\pi R^2\\), Cylinder: \\(2Rh\\), Cone: \\(Rh\\)).</li>
          <li><strong>Radiation Force & Pressure:</strong> When light of intensity \\(I\\), absorptivity \\(a\\), reflectivity \\(r\\) (\\(a+r=1\\), no transmission) falls at angle \\(\\theta\\) from the normal on area \\(A\\):
            <div class="formula-callout">$$P_{\\text{rad}} = \\frac{I\\cos^2\\theta}{c}(1 + r), \\qquad F = P_{\\text{rad}} \\cdot A = \\frac{I A\\cos^2\\theta}{c}(1 + r)$$</div>
            Normal incidence (\\(\\theta = 0\\)): Perfectly absorbing (\\(a=1, r=0\\)) \\(\\implies P = \\frac{I}{c}\\); Perfectly reflecting (\\(r=1\\)) \\(\\implies P = \\frac{2I}{c}\\).
          </li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Photon energy, intensity geometries & projected area cases (Book pp. 296–297)',
          page: 302,
          kind: 'theory',
          box: [460, 495, 920, 960]
        },
        {
          caption: 'Radiation pressure cases (normal, oblique, reflecting & absorbing) (Book pp. 298–299)',
          page: 303,
          kind: 'theory',
          box: [365, 25, 920, 495]
        }
      ]
    },
    {
      heading: '2. Matter Waves (de Broglie Hypothesis)',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p>Every moving particle of momentum \\(p = mv\\) is associated with a de Broglie wavelength \\(\\lambda\\):</p>
        <div class="formula-callout">$$\\lambda = \\frac{h}{p} = \\frac{h}{mv} = \\frac{h}{\\sqrt{2m\\cdot \\text{KE}}} = \\frac{h}{\\sqrt{2mq\\Delta V}}$$</div>
        <ul>
          <li><strong>Quick Numeric Accelerating-Voltage Shortcuts (\\(\\lambda\\) in \\(\\text{\\AA}\\), \\(\\Delta V\\) in Volts):</strong>
            <ul>
              <li>Electron (\\(e^-\\)): \\(\\lambda_e = \\frac{12.27}{\\sqrt{\\Delta V}}\\,\\text{\\AA} \\approx \\sqrt{\\frac{150}{\\Delta V}}\\,\\text{\\AA}\\)</li>
              <li>Proton (\\(p\\)): \\(\\lambda_p = \\sqrt{\\frac{0.081}{\\Delta V}}\\,\\text{\\AA}\\)</li>
              <li>Deuteron (\\(d\\)): \\(\\lambda_d = \\sqrt{\\frac{0.04}{\\Delta V}}\\,\\text{\\AA}\\)</li>
              <li>Alpha particle (\\(\\alpha\\)): \\(\\lambda_{\\alpha} = \\sqrt{\\frac{0.0102}{\\Delta V}}\\,\\text{\\AA}\\)</li>
            </ul>
          </li>
          <li><strong>Ratios for \\(p\\, (m,+e)\\), \\(d\\, (2m,+e)\\), \\(\\alpha\\, (4m,+2e)\\):</strong>
            <ul>
              <li>Same speed: \\(\\lambda \\propto 1/m \\implies \\lambda_p : \\lambda_d : \\lambda_{\\alpha} = 4 : 2 : 1\\)</li>
              <li>Same KE: \\(\\lambda \\propto 1/\\sqrt{m} \\implies \\lambda_p : \\lambda_d : \\lambda_{\\alpha} = 2 : \\sqrt{2} : 1\\)</li>
              <li>Same \\(\\Delta V\\) from rest: \\(\\lambda \\propto 1/\\sqrt{mq} \\implies \\lambda_p : \\lambda_d : \\lambda_{\\alpha} = 2\\sqrt{2} : 2 : 1\\)</li>
            </ul>
          </li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'de Broglie wavelength formulas & p, d, α comparison ratios (Book p. 300)',
          page: 305,
          kind: 'theory',
          box: [65, 95, 465, 505]
        }
      ]
    },
    {
      heading: '3. Photoelectric Effect & Einstein’s Equation',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Work Function (\\(\\phi\\)):</strong> Minimum energy required to eject an electron from a metal surface (typically \\(0.5\\text{–}5\\,\\text{eV}\\)). Threshold frequency \\(\\nu_0\\) & threshold wavelength \\(\\lambda_0\\):
            <div class="formula-callout">$$\\phi = h\\nu_0 = \\frac{hc}{\\lambda_0}$$</div>
            Emission occurs only if \\(E_{\\text{photon}} \\ge \\phi\\) (i.e., \\(\\nu \\ge \\nu_0\\) or \\(\\lambda \\le \\lambda_0\\)). Otherwise, no emission even at infinite intensity ("nalla photon").
          </li>
          <li><strong>Einstein’s Photoelectric Equation:</strong> A single photon gives its entire energy to a single electron:
            <div class="formula-callout">$$E = \\frac{hc}{\\lambda} = \\phi + (\\text{KE})_{\\max} = \\phi + eV_0$$</div>
            Note: Photoelectrons are emitted with kinetic energies ranging from \\(0\\) to \\((\\text{KE})_{\\max}\\), because interior electrons suffer collisions before escaping.
          </li>
          <li><strong>Stopping Potential (\\(V_0\\)) & Photocurrent Characteristics:</strong>
            <ul>
              <li><strong>Saturation current</strong> \\(\\propto\\) Intensity (number of photons/sec), independent of frequency (if \\(\\nu \\ge \\nu_0\\)).</li>
              <li><strong>Stopping potential</strong> \\(V_0 = \\frac{h\\nu - \\phi}{e} = \\frac{hc}{e\\lambda} - \\frac{\\phi}{e}\\) depends only on frequency (wavelength) and metal work function, independent of intensity!</li>
              <li>Slope of \\(\\text{KE}_{\\max}\\) vs \\(\\nu\\) is \\(h\\); slope of \\(V_0\\) vs \\(\\nu\\) is \\(h/e\\) (universal constant for all metals!).</li>
            </ul>
          </li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Photoelectric setup & i-V curves for intensity/frequency variation (Book p. 302)',
          page: 307,
          kind: 'graph',
          box: [110, 50, 920, 950]
        },
        {
          caption: 'KE_max & V_0 vs frequency and 1/λ graphs (Book pp. 301, 303)',
          page: 308,
          kind: 'graph',
          box: [45, 50, 850, 500]
        }
      ]
    },
    {
      heading: '4. Bohr’s Atomic Model, Hydrogen Spectrum & Atomic Collisions',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Bohr’s Postulates (for single-electron H-like species \\(Z\\)):</strong></p>
        <ol>
          <li>Electrostatic attraction supplies centripetal force: \\(\\frac{kZe^2}{r^2} = \\frac{mv^2}{r}\\).</li>
          <li>Angular momentum quantisation: \\(mvr = \\frac{nh}{2\\pi}\\) (\\(n = 1, 2, 3, \\dots\\)).</li>
          <li>Stationary orbits do not radiate; photon emitted/absorbed during transition: \\(\\Delta E = E_{\\text{high}} - E_{\\text{low}} = \\frac{hc}{\\lambda}\\).</li>
        </ol>
        <div class="formula-callout">$$r_n = 0.529\\,\\frac{n^2}{Z}\\,\\text{\\AA}, \\qquad v_n = 2.18\\times 10^6\\,\\frac{Z}{n}\\,\\text{m/s}, \\qquad E_n = -13.6\\,\\frac{Z^2}{n^2}\\,\\text{eV}$$</div>
        <ul>
          <li><strong>All 12 Key Bohr Proportionalities:</strong> \\(r \\propto \\frac{n^2}{Z}\\), \\(v \\propto \\frac{Z}{n}\\), \\(T \\propto \\frac{n^3}{Z^2}\\), \\(f = \\omega/(2\\pi) \\propto \\frac{Z^2}{n^3}\\), \\(a_c = \\frac{v^2}{r} \\propto \\frac{Z^3}{n^4}\\), \\(\\text{KE} = -\\text{TE} = -\\frac{\\text{PE}}{2} \\propto \\frac{Z^2}{n^2}\\), \\(L \\propto n\\), orbital current \\(i = ef \\propto \\frac{Z^2}{n^3}\\), magnetic field at nucleus \\(B_c = \\frac{\\mu_0 i}{2r} \\propto \\frac{Z^3}{n^5}\\), magnetic dipole moment \\(M = i\\pi r^2 \\propto n\\).</li>
          <li><strong>Hydrogen Energy Levels (\\(Z=1\\)):</strong> \\(E_1 = -13.6\\,\\text{eV}\\), \\(E_2 = -3.4\\,\\text{eV}\\), \\(E_3 = -1.51\\,\\text{eV}\\), \\(E_4 = -0.85\\,\\text{eV}\\). Ionisation Energy \\(\\text{IE} = 13.6\\frac{Z^2}{n^2}\\,\\text{eV}\\).</li>
          <li><strong>Spectral Series (\\(\\frac{1}{\\lambda} = R Z^2 \\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)\\)):</strong>
            <ul>
              <li>Lyman (\\(n_1=1\\), UV), Balmer (\\(n_1=2\\), Visible), Paschen (\\(n_1=3\\), IR), Brackett (\\(n_1=4\\), IR), Pfund (\\(n_1=5\\), IR).</li>
              <li>Distinct emission lines from level \\(n \\to 1\\): \\(^nC_2 = \\frac{n(n-1)}{2}\\) (or from \\(n_2 \\to n_1\\): \\(\\frac{(n_2-n_1)(n_2-n_1+1)}{2}\\)).</li>
            </ul>
          </li>
          <li><strong>Atomic Collisions (JEE Advanced):</strong> Maximum kinetic energy available for internal excitation in collision of masses \\(m_1, m_2\\) is \\(\\Delta\\text{KE}_{\\max} = \\frac{1}{2}\\mu v_{\\text{rel}}^2\\), where \\(\\mu = \\frac{m_1 m_2}{m_1+m_2}\\). For neutron + resting H atom (equal mass), max loss \\(= K/2\\): if \\(K/2 < 10.2\\,\\text{eV}\\) (\\(K < 20.4\\,\\text{eV}\\)), collision is strictly elastic (\\(e=1\\))! For neutron hitting \\(^4\\text{He}\\) at rest, max loss \\(= \\frac{4}{5}K\\) (elastic if \\(K < 12.75\\,\\text{eV}\\)).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Bohr postulates & 12 proportionalities sheet (Book p. 304)',
          page: 309,
          kind: 'theory',
          box: [45, 50, 920, 960]
        },
        {
          caption: 'Hydrogen energy levels, transitions & emission lines formula (Book pp. 305–306)',
          page: 311,
          kind: 'theory',
          box: [45, 35, 920, 505]
        }
      ]
    },
    {
      heading: '5. X-Rays & Moseley’s Law',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Production (Coolidge Tube):</strong> Fast electrons accelerated by voltage \\(V_0\\) strike a heavy metal target (\\(98\text{–}99\\%\\) heat, only \\(1\text{–}2\\%\\) X-rays).</li>
          <li><strong>Continuous X-Rays (Bremsstrahlung):</strong> Cut-off (minimum) wavelength depends <em>only</em> on accelerating potential \\(V_0\\):
            <div class="formula-callout">$$\\lambda_{\\min} = \\frac{hc}{eV_0} = \\frac{12400}{V_0(\\text{V})}\\,\\text{\\AA} = \\frac{1240}{V_0(\\text{V})}\\,\\text{nm}$$</div>
            Increasing filament current increases X-ray intensity without changing \\(\\lambda_{\\min}\\); increasing \\(V_0\\) shifts \\(\\lambda_{\\min}\\) left (harder X-rays, higher penetrating power).
          </li>
          <li><strong>Characteristic X-Rays & Moseley’s Law:</strong> Sharp peaks (\\(K_\\alpha, K_\\beta, L_\\alpha\\dots\\)) formed when inner-shell vacancies are filled:
            <div class="formula-callout">$$\\sqrt{\\nu} = a(Z - b), \\qquad \\Delta E = 13.6(Z - b)^2\\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right)\\,\\text{eV}$$</div>
            Screening constant: \\(b = 1\\) for \\(K\\)-series (\\(K_\\alpha: 2\\to 1, \\; K_\\beta: 3\\to 1\\)) and \\(b = 7.4\\) for \\(L\\)-series (\\(L_\\alpha: 3\\to 2\\)). Remember \\(\\lambda_{K_\\gamma} < \\lambda_{K_\\beta} < \\lambda_{K_\\alpha} < \\lambda_{L_\\alpha}\\).
          </li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Coolidge tube, I vs λ continuous+characteristic X-ray spectrum & Moseley Law (Book pp. 311–312)',
          page: 316,
          kind: 'graph',
          box: [260, 45, 920, 960]
        }
      ]
    },
    {
      heading: '6. Nuclear Physics: Radius, Density, Binding Energy & Q-Value',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Nuclear Size & Density:</strong> Radius \\(R = R_0 A^{1/3}\\) (\\(R_0 \\approx 1.2\\times 10^{-15}\\,\\text{m}\\)); Volume \\(\\propto A\\). Nuclear density \\(\\rho \\approx 2.3\\times 10^{17}\\,\\text{kg/m}^3\\) is <strong>constant and independent of mass number \\(A\\)</strong>!</li>
          <li><strong>Nuclear Force:</strong> Short-range, strongest force in nature, attractive for \\(0.8\\text{–}2.5\\,\\text{fm}\\) and strongly repulsive for \\(r < 0.7\\,\\text{fm}\\); charge-independent, spin-dependent, and non-central.</li>
          <li><strong>Mass Defect & Binding Energy:</strong> \\(1\\,\\text{amu} = 1.67\\times 10^{-27}\\,\\text{kg} \\equiv 931.5\\,\\text{MeV}\\).
            <div class="formula-callout">$$\\Delta m = Z m_p + (A - Z)m_n - M_{\\text{nucleus}}, \\qquad \\text{BE} = \\Delta m \\times 931.5\\,\\text{MeV}$$</div>
            (Using atomic masses: replace \\(m_p\\) with \\(M_{^1_1\\text{H}}\\) and \\(M_{\\text{nucleus}}\\) with \\(M_{\\text{atom}}\\) so electron masses cancel cleanly!)
          </li>
          <li><strong>Stability & BE/A Curve:</strong> Stability \\(\\propto \\text{BE}/A\\), peaking around \\(^{56}_{26}\\text{Fe}\\) at \\(8.75\\,\\text{MeV/nucleon}\\). Heavy nuclei undergo <strong>fission</strong> and light nuclei undergo <strong>fusion</strong> to increase \\(\\text{BE}/A\\) and release energy.</li>
          <li><strong>Q-Value of Nuclear Reaction (\\(A + B \\to C + D\\)):</strong>
            <div class="formula-callout">$$Q = (M_R - M_P)\\times 931.5\\,\\text{MeV} = (\\text{BE})_P - (\\text{BE})_R = (\\text{KE})_f - (\\text{KE})_i$$</div>
            \\(Q > 0\\): Exothermic; \\(Q < 0\\): Endothermic. Momentum, angular momentum, charge, nucleon number, and total mass-energy are conserved.
          </li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'N vs Z stability belt & Binding Energy per nucleon vs A curve (Book p. 316)',
          page: 321,
          kind: 'graph',
          box: [435, 550, 915, 960]
        }
      ]
    },
    {
      heading: '7. Radioactivity & Decay Laws (Removed from JEE Mains)',
      syllabusTag: 'Removed from Mains 2025',
      contentHtml: `
        <ul>
          <li><strong>\\(\\alpha\\)-Decay:</strong> \\(^A_Z X \\to ^{A-4}_{Z-2}Y + ^4_2\\text{He} + Q\\) (typically \\(A > 210\\)). By momentum conservation from rest, daughter & \\(\\alpha\\) share KE inversely as mass: \\(K_\\alpha = \\left(\\frac{A-4}{A}\\right)Q\\).</li>
          <li><strong>\\(\\beta^-\\), \\(\\beta^+\\), Electron Capture & \\(\\gamma\\) Decay:</strong>
            <ul>
              <li>\\(\\beta^-\\): \\(n \\to p + e^- + \\bar{\\nu}\\), \\(^A_Z X \\to ^A_{Z+1}Y + e^- + \\bar{\\nu}\\), \\(\\Delta m = M_X - M_Y\\) (atomic masses).</li>
              <li>\\(\\beta^+\\): \\(p \\to n + e^+ + \\nu\\), \\(^A_Z X \\to ^A_{Z-1}Y + e^+ + \\nu\\), \\(\\Delta m = M_X - M_Y - 2m_e\\).</li>
              <li>K-capture: \\(^A_Z X + e^- \\to ^A_{Z-1}Y + \\nu\\), \\(\\Delta m = M_X - M_Y\\).</li>
              <li>\\(\\gamma\\): Excited daughter nucleus relaxes emitting \\(\\sim 100\\,\\text{keV–MeV}\\) photons.</li>
            </ul>
          </li>
          <li><strong>Statistical Law of Decay & Activity:</strong>
            <div class="formula-callout">$$\\frac{dN}{dt} = -\\lambda N \\implies N = N_0 e^{-\\lambda t} = \\frac{N_0}{2^{t/t_{1/2}}}, \\qquad A = \\left|\\frac{dN}{dt}\\right| = \\lambda N = A_0 e^{-\\lambda t}$$</div>
            Half-life \\(t_{1/2} = \\frac{\\ln 2}{\\lambda} = \\frac{0.693}{\\lambda}\\); Mean life \\(\\langle T \\rangle = \\frac{1}{\\lambda} = 1.44\\,t_{1/2}\\) (at \\(t=\\langle T\\rangle\\), \\(N = N_0/e \\approx 0.37 N_0\\)). Survival prob \\(= e^{-\\lambda t}\\), decay prob \\(= 1 - e^{-\\lambda t}\\).
          </li>
          <li><strong>Successive Disintegration & Secular Equilibrium (\\(A \\to B \\to C\\)):</strong>
            <div class="formula-callout">$$N_B = \\frac{\\lambda_A N_0}{\\lambda_B - \\lambda_A}\\left(e^{-\\lambda_A t} - e^{-\\lambda_B t}\\right) \\xrightarrow{t_{1/2,A} \\gg t_{1/2,B}} \\lambda_A N_A = \\lambda_B N_B \\text{ (Secular Equilibrium)}$$</div>
          </li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Alpha recoil derivation, β±/EC/γ reactions & exponential decay curves (Book pp. 318–321)',
          page: 324,
          kind: 'theory',
          box: [45, 35, 915, 960]
        }
      ]
    }
  ],
  questions: [
    {
      qNo: 1,
      tag: 'Q.',
      questionHtml: `<p>1. Find energy & momentum of photon for \\(\\lambda = 310\\,\\text{\\AA}\\) and energy for \\(\\lambda = 620\\,\\text{nm}\\).<br>2. A \\(100\\,\\text{W}\\) point source emits \\(310\\,\\text{\\AA}\\) light: find (i) energy of 1 photon, (ii) number of photons emitted per second, (iii) frequency, (iv) intensity at distance \\(r\\).<br>3. A \\(200\\,\\text{W}\\) source emits \\(300\\,\\text{\\AA}\\) light isotropically. A detector of area \\(A_0 = 10^{-6}\\,\\text{m}^2\\) is placed \\(10\\,\\text{m}\\) away: how many photons strike it in \\(15\\,\\text{s}\\)?<br>4. Parallel beam of intensity \\(I_0\\) falls normally on (a) flat area \\(A_0\\), (b) sphere of radius \\(R\\), (c) cone (\\(R, h\\)), (d) cylinder (\\(R, h\\)) for time \\(t_0\\): find number of photons falling on each.</p>`,
      diagram: {
        caption: 'Unit conversion box & photon detector / projected area problems (Book pp. 296–297)',
        page: 302,
        kind: 'question',
        box: [50, 35, 920, 960]
      },
      answer: `1. 40 eV (p=2.13×10⁻²⁶ kg·m/s), 2 eV; 2. 40 eV, 15.6×10¹⁸/s, 9.68×10¹⁵ Hz, 100/(4πr²) W/m²; 3. 3.62×10¹²; 4. (I₀t₀λ/hc) × (A₀, πR², Rh, 2Rh)`,
      solutionHtml: `<p>1. \\(E = 12400/310 = 40\\,\\text{eV}\\), \\(p = h/\\lambda = 6.6\\times 10^{-34}/(310\\times 10^{-10}) = 2.13\\times 10^{-26}\\,\\text{kg}\\cdot\\text{m/s}\\); for \\(620\\,\\text{nm}\\), \\(E = 1240/620 = 2\\,\\text{eV}\\).<br>2. (ii) \\(n = \\frac{100}{40 \\times 1.6\\times 10^{-19}} = 1.56\\times 10^{19}/\\text{s}\\); (iii) \\(f = c/\\lambda = 3\\times 10^8 / 3.1\\times 10^{-8} \\approx 9.68\\times 10^{15}\\,\\text{Hz}\\); (iv) \\(I = 100/(4\\pi r^2)\\,\\text{W/m}^2\\).<br>3. \\(E = 12400/300 = 41.33\\,\\text{eV}\\). Rate \\(= \\frac{200}{4\\pi(10)^2}\\cdot\\frac{10^{-6}}{41.33\\times 1.6\\times 10^{-19}} \\times 15 \\approx 3.62\\times 10^{12}\\).<br>4. Use projected area perpendicular to beam: flat \\(A_0\\), sphere \\(\\pi R^2\\), cone triangle \\(\\frac{1}{2}(2R)h = Rh\\), cylinder rectangle \\(2Rh\\).</p>`
    },
    {
      qNo: 2,
      tag: 'Q.',
      questionHtml: `<p>1. Parallel beam of intensity \\(I\\) falls at angle \\(\\theta\\) on plate of area \\(A\\): find photons/sec hitting it.<br>2. A cube of mass \\(m\\) and side \\(L\\) rests on a rough floor (\\(\\mu\\)). Light beam of intensity \\(I\\) hits one vertical face horizontally. Find \\(\\mu_{\\min}\\) to prevent sliding if surface is (a) perfectly absorbing (\\(a=1\\)), (b) perfectly reflecting (\\(r=1\\)).<br>3. A small sphere of mass \\(m\\) and radius \\(R\\) hangs by a string. Horizontal light beam of intensity \\(I\\) keeps it deflected at angle \\(\\theta\\) in equilibrium (\\(a=1\\)). Relate \\(T, \\theta, I\\).</p>`,
      diagram: {
        caption: 'Tilted plate, rough floor cube & hanging pendulum radiation pressure problems (Book p. 298)',
        page: 303,
        kind: 'question',
        box: [50, 490, 920, 965]
      },
      answer: `1. IAcosθ/(hc/λ); 2(a) IL²/(mgc), 2(b) 2IL²/(mgc); 3. tanθ = IπR²/(mgc)`,
      solutionHtml: `<p>1. Projected area is \\(A\\cos\\theta\\).<br>2. Force on face \\(L^2\\): \\(F = \\frac{IL^2}{c}(1+r)\\). To avoid sliding, \\(\\mu mg \\ge F \\implies \\mu_{\\min} = \\frac{IL^2}{mgc}\\) (if \\(r=0\\)) or \\(\\frac{2IL^2}{mgc}\\) (if \\(r=1\\)).<br>3. \\(T\\cos\\theta = mg\\), \\(T\\sin\\theta = \\frac{I\\pi R^2}{c} \\implies \\tan\\theta = \\frac{I\\pi R^2}{mgc}\\).</p>`
    },
    {
      qNo: 3,
      tag: 'Q.',
      questionHtml: `<p>1. Find de Broglie wavelength of (a) \\(1\\,\\text{kg}\\) ball moving at \\(100\\,\\text{m/s}\\), (b) an electron moving at \\(1\\,\\text{mm/s}\\).<br>2. Find ratio of de Broglie wavelengths for \\(\\alpha\\)-particle, proton, and deuteron moving with the same speed.<br>3. <strong>("Ek crore baar poochha gaya sawaal"):</strong> Proton, deuteron, and \\(\\alpha\\)-particle are accelerated from rest under same \\(\\Delta V\\), same KE, and same speed — compare \\(\\lambda_p : \\lambda_d : \\lambda_{\\alpha}\\) in all three cases.<br>4. Find \\(\\lambda_e\\) for electron accelerated across \\(\\Delta V = 10\\,\\text{V}\\).</p>`,
      diagram: {
        caption: 'de Broglie wavelength comparison box for p, d, α (Book pp. 299–300)',
        page: 305,
        kind: 'question',
        box: [65, 95, 905, 510]
      },
      answer: `1(a) 6.63×10⁻³⁶ m, (b) 0.73 m; 2. 1:4:2; 3. 4:2:1 (same v), 2:√2:1 (same KE), 2√2:2:1 (same ΔV); 4. √15 Å ≈ 3.87 Å`,
      solutionHtml: `<p>3. \\(\\lambda = \\frac{h}{mv} = \\frac{h}{\\sqrt{2m\\cdot\\text{KE}}} = \\frac{h}{\\sqrt{2mq\\Delta V}}\\). Mass ratio \\(m_p:m_d:m_\\alpha = 1:2:4\\) and charge ratio \\(1:1:2\\), giving \\(4:2:1\\) (same \\(v\\)), \\(2:\\sqrt{2}:1\\) (same KE), and \\(2\\sqrt{2}:2:1\\) (same \\(\\Delta V\\)).<br>4. \\(\\lambda_e = \\sqrt{150/10} = \\sqrt{15}\\,\\text{\\AA}\\).</p>`
    },
    {
      qNo: 4,
      tag: 'Q.',
      questionHtml: `<p>1. Light of \\(\\lambda = 310\\,\\text{\\AA}\\) strikes a metal of work function \\(\\phi = 2.5\\,\\text{eV}\\): find photon energy, threshold wavelength \\(\\lambda_0\\), and \\(\\text{KE}_{\\max}\\).<br>2. EM wave \\(E = E_0\\sin(2\\pi\\times 10^{15} t - kx)\\) falls on a surface with \\(\\phi = 1\\,\\text{eV}\\): find \\(\\text{KE}_{\\max}\\).<br>3. If incident frequency \\(\\nu\\) is doubled, what happens to \\(\\text{KE}_{\\max}\\) of photoelectrons?<br>4. <em>True/False:</em> If stopping potential \\(V_0 = 3\\,\\text{V}\\), applying \\(3\\,\\text{V}\\) across the photocell definitely stops photocurrent.<br>5. Photons of \\(\\lambda = 310\\,\\text{nm}\\) hit a metal (\\(\\phi = 2\\,\\text{eV}\\) in magnetic field \\(B = 10\\,\\text{T}\\)): find maximum circular radius \\(r\\), minimum \\(\\lambda_{\\text{dB}}\\), and ratio \\(r_1/r_2\\) when \\(\\lambda_1 = 310\\,\\text{nm}\\) vs \\(\\lambda_2 = 155\\,\\text{nm}\\).</p>`,
      diagram: {
        caption: 'Photoelectric numericals, T/F polarity trap & B-field cyclotron radius Q (Book pp. 301, 303)',
        page: 308,
        kind: 'question',
        box: [45, 505, 920, 965]
      },
      answer: `1. 40 eV, λ₀ = 4960 Å, 37.5 eV; 2. 3.12 eV; 3. More than double; 4. False (must oppose current); 5. r ≈ 4.77×10⁻⁷ m, λ_dB ≈ 8.67 Å, r₁/r₂ = 1/√3`,
      solutionHtml: `<p>1. \\(E = 40\\,\\text{eV}\\), \\(\\lambda_0 = 12400/2.5 = 4960\\,\\text{\\AA}\\), \\(\\text{KE}_{\\max} = 40 - 2.5 = 37.5\\,\\text{eV}\\).<br>2. \\(f = 10^{15}\\,\\text{Hz} \\implies E = 4.12\\,\\text{eV} \\implies \\text{KE}_{\\max} = 3.12\\,\\text{eV}\\).<br>3. \\(\\text{KE}'_{\\max} = 2h\\nu - \\phi = 2(h\\nu - \\phi) + \\phi > 2\\,\\text{KE}_{\\max}\\).<br>4. False: positive potential accelerates electrons; stopping potential must oppose them.<br>5. \\(\\text{KE}_1 = 1240/310 - 2 = 2\\,\\text{eV}\\), so \\(r = \\frac{\\sqrt{2(9.1\\times 10^{-31})(2\\times 1.6\\times 10^{-19})}}{1.6\\times 10^{-19}\\times 10} \\approx 4.77\\times 10^{-7}\\,\\text{m}\\) and \\(\\lambda_{\\min} = \\sqrt{150/2} \\approx 8.67\\,\\text{\\AA}\\). For \\(\\lambda_2 = 155\\,\\text{nm}\\), \\(\\text{KE}_2 = 8 - 2 = 6\\,\\text{eV} \\implies r_1/r_2 = \\sqrt{\\text{KE}_1/\\text{KE}_2} = 1/\\sqrt{3}\\).</p>`
    },
    {
      qNo: 5,
      tag: 'Q.',
      questionHtml: `<p>1. If \\(\\text{TE} = -3.4\\,\\text{eV}\\), find KE & PE. Find energy & photon wavelength for: (a) \\(n=2\\to 4\\) in \\(\\text{He}^+\\) (\\(Z=2\\)), (b) \\(n=1\\to 3\\) in \\(\\text{Li}^{2+}\\) (\\(Z=3\\)), (c) 1st to 2nd excited state in \\(\\text{He}^+\\), (d) \\(n=4\\to 2\\) in \\(\\text{He}^+\\).<br>2. Find 2nd line of Balmer series in H, \\(\\lambda_{\\max}/\\lambda_{\\min}\\) of Lyman and Paschen series.<br>3. Find wavelength of 3rd line of Balmer series for \\(\\text{He}^+\\).<br>4. H-atom in ground state absorbs \\(974\\,\\text{\\AA}\\) photon: how many emission lines are seen, and find \\(\\lambda_{\\max}\\) emitted (plus check electron/atom recoil).<br>5. Photons from \\(5\\to 4\\) and \\(4\\to 3\\) in \\(\\text{Li}^{2+}\\) strike a metal; if stopping potential for first is \\(3.95\\,\\text{V}\\), find work function \\(W\\) and \\(V_{s2}\\).</p>`,
      diagram: {
        caption: 'Bohr transition calculations, 974 Å excitation, recoil box & photo-cell coupling (Book pp. 305–307)',
        page: 312,
        kind: 'question',
        box: [50, 35, 920, 960]
      },
      answer: `1. KE=3.4, PE=−6.8 eV; (a) 10.2 eV, (b) 108.8 eV (11.4 nm), (c) 68/9 eV (164.1 nm), (d) 10.2 eV (121.6 nm); 2. 486 nm; Lyman 121.2–91.2 nm; 3. 108.5 nm; 4. 6 lines, 1878 nm; 5. W=2 eV, 0.75 V`,
      solutionHtml: `<p>1. Use \\(\\Delta E = 13.6 Z^2(1/n_1^2 - 1/n_2^2)\\) and \\(\\lambda(\\text{nm}) = 1240/\\Delta E\\). For 1st to 2nd excited state: \\(n=2\\to 3\\), \\(\\Delta E = 13.6(4)(5/36) = 68/9\\,\\text{eV} \\implies \\lambda = 164.1\\,\\text{nm}\\).<br>3. \\(\\Delta E = 13.6(4)(1/4 - 1/25) = 11.424\\,\\text{eV} \\implies \\lambda = 1240/11.424 \\approx 108.5\\,\\text{nm}\\).<br>4. \\(E = 12400/974 \\approx 12.73\\,\\text{eV} \\implies\\) excites \\(n=1\\to 4\\), emitting \\(^4C_2 = 6\\) lines; longest \\(\\lambda\\) comes from smallest gap \\(4\\to 3\\) (\\(0.66\\,\\text{eV}\\)).<br>5. For \\(Z=3\\): \\(\\Delta E_{4\\to 3} = 13.6\\times 9\\times(7/144) = 5.95\\,\\text{eV} \\implies W = 5.95 - 3.95 = 2\\,\\text{eV}\\). Next \\(\\Delta E_{5\\to 4} = 13.6\\times 9\\times(9/400) = 2.75\\,\\text{eV} \\implies V_{s2} = 0.75\\,\\text{V}\\).</p>`
    },
    {
      qNo: 6,
      tag: 'Q.',
      questionHtml: `<p>1. In a H-like atom, transition \\(n=3\\to 2\\) releases \\(47.2\\,\\text{eV}\\): find (i) \\(Z\\), (ii) \\(n=3\\to 4\\) energy, (iii) \\(\\lambda_{\\text{ionisation}}\\), (iv) \\(\\text{KE}_1, \\text{PE}_1, L_1\\), and (v) \\(r_1\\).<br>2. Suppose a particle orbits under central potential \\(U = ar^2\\) obeying Bohr’s quantisation \\(mvr = nh/2\\pi\\): find \\(r_n\\) and \\(E_n\\).<br>3. H-like gas absorbs \\(68\\,\\text{eV}\\) and emits 3 spectral lines, all having \\(\\lambda_{\\text{emitted}} \\le \\lambda_0\\): find initial level \\(n_i\\), \\(Z\\), \\(\\lambda_{\\min}\\), and ionisation energy & wavelength.<br>4. If ratio of 1st Balmer to 1st Lyman is used with \\(\\lambda_{B1} = 6563\\,\\text{\\AA}\\), find \\(\\lambda_{L1}\\).<br>5. Transitions \\(12\\to 6\\) gives \\(4861\\,\\text{\\AA}\\): find \\(Z\\) and \\(\\lambda\\) for \\(9\\to 6\\).<br>6. If PE in 1st Bohr orbit of H is shifted to \\(U_1 = 0\\) (adding \\(+27.2\\,\\text{eV}\\)), find new KE, PE, TE in \\(n=1\\) and \\(n=2\\).</p>`,
      diagram: {
        caption: 'Central force U=ar², 68 eV absorption puzzle & shifted reference PE problem (Book pp. 308–309)',
        page: 313,
        kind: 'question',
        box: [50, 35, 920, 960]
      },
      answer: `1. Z=5, 16.5 eV, 36.5 Å, r₁=0.106 Å; 2. r_n=[n²h²/(8amπ²)]^(1/4); 3. n_i=2→3, Z=6, 28.49 Å, 489.6 eV (25.33 Å); 4. 1215.37 Å; 5. Z=3, 6563 Å; 6. n=1:(13.6, 0, 13.6), n=2:(3.4, 20.4, 23.8) eV`,
      solutionHtml: `<p>1. \\(13.6 Z^2(5/36) = 47.2 \\implies Z = 5\\); \\(\\Delta E_{3\\to 4} = 13.6(25)(7/144) = 16.5\\,\\text{eV}\\); \\(\\text{IE}_1 = 340\\,\\text{eV} \\implies \\lambda = 36.5\\,\\text{\\AA}\\); \\(\\text{KE}_1 = 340\\,\\text{eV}, \\text{PE}_1 = -680\\,\\text{eV}, r_1 = 0.53/5 = 0.106\\,\\text{\\AA}\\).<br>2. \\(F = -dU/dr = -2ar \\implies mv^2/r = 2ar \\implies v = r\\sqrt{2a/m}\\). With \\(mvr = nh/2\\pi\\), \\(r^4 = n^2 h^2 / (8am\\pi^2)\\).<br>3. Emitting 3 lines means excited to \\(n=3\\); since all emitted \\(\\lambda \\le \\lambda_0\\) (i.e. \\(\\Delta E_{\\text{emit}} \\ge 68\\,\\text{eV}\\)), absorption must have been \\(n=2\\to 3\\). Thus \\(Z=6\\), \\(\\lambda_{\\min}(3\\to 1) = 12400/435.2 = 28.49\\,\\text{\\AA}\\), \\(\\text{IE} = 489.6\\,\\text{eV}\\) (\\(25.33\\,\\text{\\AA}\\)).<br>6. At \\(n=2\\): original \\(K_2=3.40\\,\\text{eV}, U_2=-6.80\\,\\text{eV}\\); adding \\(+27.20\\,\\text{eV}\\) gives \\(U_2 = +20.40\\,\\text{eV}, \\text{TE}_2 = 23.80\\,\\text{eV}\\).</p>`
    },
    {
      qNo: 7,
      tag: 'Q.',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: `<p><strong>Atomic Collisions (For Advance):</strong><br>1. A neutron of kinetic energy \\(K\\) collides head-on with a stationary H-atom in ground state. Check whether collision can be inelastic (excitation) for \\(K = 10.2\\,\\text{eV},\\; 15\\,\\text{eV},\\; 20\\,\\text{eV},\\; 20.4\\,\\text{eV},\\; 22\\,\\text{eV},\\; 24.18\\,\\text{eV},\\; 25\\,\\text{eV}\\).<br>2. Both neutron and H-atom approach head-on each with \\(\\text{KE} = 6.4\\,\\text{eV}\\): find all possible post-collision \\(\\text{KE}_A\\) values.<br>3. A neutron (mass \\(m\\), KE \\(K\\)) hits a stationary \\(^4\\text{He}\\) nucleus (or \\(\\text{He}^+\\)): find condition for purely elastic collision.</p>`,
      diagram: {
        caption: 'Inelastic atomic collision "kha gaya / reject" cases (Book pp. 309–311)',
        page: 315,
        kind: 'question',
        box: [50, 35, 920, 960]
      },
      answer: `1. Only K ≥ 20.4 eV allows n=1→2 (max loss = K/2); 2. KE_A ∈ {6.4, 1.3, 0.355, 0.025} eV; 3. 4K/5 < ΔE_1→2`,
      solutionHtml: `<p>1. For equal mass, \\(\\Delta\\text{KE}_{\\max} = K/2\\). If \\(K = 10.2, 15, 20\\,\\text{eV}\\), max loss \\(< 10.2\\) so strictly elastic (\\(e=1\\)). At \\(K = 24.18\\), max loss \\(= 12.09\\,\\text{eV}\\) matches \\(n=1\\to 3\\) (perfectly inelastic, \\(e=0\\)).<br>2. Zero COM velocity makes entire \\(6.4 + 6.4 = 12.8\\,\\text{eV}\\) available to excite \\(10.2, 12.09, 12.75\\,\\text{eV}\\); remaining KE splits equally, giving \\(\\text{KE}_A = 6.4\\) (elastic), \\(1.3\\), \\(0.355\\), or \\(0.025\\,\\text{eV}\\).<br>3. Reduced mass \\(\\mu = \\frac{4}{5}m \\implies \\Delta\\text{KE}_{\\max} = \\frac{4}{5}K\\).</p>`
    },
    {
      qNo: 8,
      tag: 'Q.',
      questionHtml: `<p><strong>X-Rays & Moseley’s Law Practice (Book pp. 312–314):</strong><br>1. A \\(30\\,\\text{kV}\\) X-ray tube: find (1) \\(\\nu_{\\max}\\), (2) \\(\\lambda_{\\min}\\), and (3) shortest \\(\\lambda\\) if electron loses only \\(5\\%\\) of KE.<br>2. Find \\(K_\\alpha\\) energy/wavelength for Al (\\(Z=13\\)), and \\(K_\\beta\\) wavelength for \\(Z=41\\).<br>3. From an \\(I\\) vs \\(\\lambda\\) plot showing \\(\\lambda_{\\text{cut}}, 1, 2\\): identify \\(K_\\alpha\\) and \\(L_\\alpha\\) peaks.<br>4. If \\(\\lambda_{K_\\alpha} = 2.5\\,\\text{\\AA}\\), find \\(\\lambda_{K_\\gamma}\\).<br>5. Copper (\\(Z=29\\)) target has an impurity whose \\(K_\\alpha\\) is \\(\\frac{784}{625}\\lambda_{\\text{Cu}}\\): find \\(Z\\) of impurity.<br>6. <strong>(JEE Adv 2024):</strong> For \\(Z=46\\), ratio \\(r = \\lambda_{K_\\alpha}/\\lambda_{\\text{cut}} = 2\\). Find \\(r\\) at same \\(V_0\\) if target changes to \\(Z=41\\).<br>7. From a \\(\\sqrt{\\nu}\\) vs \\(Z\\) graph with slope \\(0.5\\times 10^8\\,\\text{Hz}^{1/2}\\) and \\(Z\\)-intercept \\(1\\), find frequency for \\(Z=41\\).<br>8. If \\(\\lambda_{K_\\alpha} = 0.76\\,\\text{\\AA}\\), find \\(Z\\).</p>`,
      diagram: {
        caption: 'X-ray tube problems, JEE Adv 2024 ratio & Moseley √ν-Z graph (Book pp. 313–314)',
        page: 318,
        kind: 'question',
        box: [50, 35, 920, 960]
      },
      answer: `1. 7.27×10¹⁸ Hz, 0.413 Å, 8.27 Å; 2. 1468.8 eV (8.44 Å), 0.641 Å; 3. 1=K_α, 2=L_α; 4. 2.0 Å; 5. Z=26 (Fe); 6. 81/32; 7. 400×10¹⁶ Hz; 8. Z=41`,
      solutionHtml: `<p>1. \\(\\nu_{\\max} = 1.6\\times 10^{-19}\\times 30000 / 6.6\\times 10^{-34} \\approx 7.27\\times 10^{18}\\,\\text{Hz}\\); \\(\\lambda_{\\min} = 12400/30000 = 0.413\\,\\text{\\AA}\\); \\(5\\%\\) loss gives \\(0.413/0.05 = 8.27\\,\\text{\\AA}\\).<br>2. For \\(Z=13\\): \\(\\Delta E = 13.6(12)^2(3/4) = 1468.8\\,\\text{eV} \\implies \\lambda = 12400/1468.8 \\approx 8.44\\,\\text{\\AA}\\). For \\(Z=41\\) (\\(K_\\beta: 3\\to 1\\)): \\(\\Delta E = 13.6(40)^2(8/9) = 19342\\,\\text{eV} \\implies \\lambda = 12400/19342 \\approx 0.641\\,\\text{\\AA}\\).<br>4. \\(\\lambda_{K_\\gamma}/\\lambda_{K_\\alpha} = (3/4)/(15/16) = 4/5 \\implies \\lambda_{K_\\gamma} = 2.0\\,\\text{\\AA}\\).<br>5. \\(\\lambda_{K_\\alpha} \\propto (Z-1)^{-2} \\implies \\left(\\frac{Z-1}{28}\\right)^2 = \\frac{625}{784} = \\left(\\frac{25}{28}\\right)^2 \\implies Z-1 = 25 \\implies Z = 26\\).<br>6. \\(r \\propto (Z-1)^{-2} \\implies r' = 2 \\times \\left(\\frac{46-1}{41-1}\\right)^2 = 2 \\times \\left(\\frac{9}{8}\\right)^2 = \\frac{81}{32}\\).<br>7. \\(\\sqrt{\\nu} = 0.5\\times 10^8(41-1) = 20\\times 10^8 \\implies \\nu = 400\\times 10^{16}\\,\\text{Hz}\\).<br>8. \\((Z-1)^2 = \\frac{12400}{10.2\\times 0.76} \\approx 1600 \\implies Z = 41\\).</p>`
    },
    {
      qNo: 9,
      tag: 'Q.',
      questionHtml: `<p><strong>Nuclear Physics & JEE Main 2021–2024 PYQs (Book pp. 316–318):</strong><br>1. Find BE of \\(^4_2\\text{He}\\), \\(^{56}_{26}\\text{Fe}\\) (\\(55.9349\\,\\text{u}\\)), and find atomic mass of \\(^{35}_{17}\\text{Cl}\\) if \\(\\text{BE} = 298\\,\\text{MeV}\\).<br>2. Which is more stable: \\(^{24}_{12}X\\) (\\(\\text{BE} = 24\\,\\text{MeV}\\)) or \\(^{16}_8Y\\) (\\(\\text{BE} = 18\\,\\text{MeV}\\))? Find \\(Q\\) for \\(^2_1\\text{H} + ^{14}_7\\text{N} \\to ^{12}_6\\text{C} + ^4_2\\text{He}\\).<br>3. From the given \\(\\text{BE}/A\\) vs \\(A\\) graph, find energy released/absorbed in (1) \\(^{30}X + ^{40}Y \\to ^{70}Z\\), (2) \\(^{140}P \\to ^{110}Q + 3^{10}R\\).<br>4. <strong>(25 Jan 2023):</strong> Ratio of nuclear density of \\(^{16}_8\\text{O}\\) and \\(^4_2\\text{He}\\).<br>5. <strong>(08 Apr 2023):</strong> \\(A=242\\) (\\(\\text{BE}/A = 7.6\\,\\text{MeV}\\)) splits into two \\(A=121\\) fragments (\\(8.1\\,\\text{MeV}\\)): gain in BE?<br>6. <strong>(12 Apr 2023):</strong> \\(Q\\) in \\(^{238}_{92}\\text{U} \\to ^{234}_{90}\\text{Th} + ^4_2\\text{He}\\).<br>7. <strong>(27 Jan 2024):</strong> Fission of \\(A=236\\) (\\(7.6 \\to 8.6\\,\\text{MeV}/A\\)) & neutron removal energy from \\(^{13}_6\\text{C}\\).<br>8. <strong>(JEE Main 2021 & 2022):</strong> Energy to break \\(^{27}_{13}\\text{Al}\\) and energy released in \\(2\\,^2_1X \\to ^4_2Y\\).</p>`,
      diagram: {
        caption: 'BE/A graph problem & 2023–2024 JEE Main Nuclear PYQs (Book p. 317)',
        page: 322,
        kind: 'question',
        box: [290, 505, 915, 960]
      },
      answer: `1. He 28.3 MeV, Fe 492.6 MeV, Cl 34.97 u; 2. Y (1.125>1), Q=13.04 MeV; 3. +200, −150 MeV; 4. 1:1; 5. 121 MeV; 6. 4 MeV; 7. 236 MeV, 4.95 MeV; 8. 27, 26 MeV`,
      solutionHtml: `<p>1. \\(\\text{BE}(^4\\text{He}) = 0.03038\\times 931.5 \\approx 28.30\\,\\text{MeV}\\); \\(\\text{BE}(^{56}\\text{Fe}) = 0.52878\\times 931.5 \\approx 492.56\\,\\text{MeV}\\).<br>3. (1) \\((70\\times 10) - (30\\times 6 + 40\\times 8) = 200\\,\\text{MeV}\\) (Exothermic). (2) \\((7\\times 110 + 3\\times 10\\times 2) - (7\\times 140) = -150\\,\\text{MeV}\\) (Endothermic).<br>4. Nuclear density is independent of \\(A \\implies 1:1\\).<br>5. \\(\\Delta\\text{BE} = 242(8.1 - 7.6) = 121\\,\\text{MeV}\\).<br>7. Fission \\(236(8.6 - 7.6) = 236\\,\\text{MeV}\\); neutron removal from \\(^{13}\\text{C}\\): \\((12 + 1.008665 - 13.003354)\\times 931.5 = 4.95\\,\\text{MeV}\\).<br>8. JEE Main 2021 prints integer answer \\(27\\); JEE Main 2022 gives \\((7.6\\times 4) - (1.1\\times 2\\times 2) = 26\\,\\text{MeV}\\).</p>`
    },
    {
      qNo: 10,
      tag: 'Q.',
      syllabusTag: 'Removed from Mains 2025',
      questionHtml: `<p><strong>Radioactivity Practice (Book pp. 318–320):</strong><br>1. Nucleus \\(X (A=220)\\) undergoes \\(\\alpha\\)-decay with \\(Q = 5.5\\,\\text{MeV}\\): find KE of \\(\\alpha\\)-particle.<br>2. Half-life of Co-60 is \\(5.25\\,\\text{years}\\): time for activity to drop to \\(1/8\\)th?<br>3. \\(A \\to B\\) with \\(t_{1/2} = 8\\,\\text{years}\\): at what time is probability of picking \\(B\\) equal to \\(15\\times\\) that of \\(A\\)?<br>4. \\(Z=92\\) emits sequence: \\(\\alpha,\\alpha,\\beta^-,\\beta^-,\\alpha,\\alpha,\\alpha,\\alpha,\\beta^-,\\beta^-,\\alpha,\\beta^+,\\beta^+,\\alpha\\) (i.e. \\(8\\alpha, 4\\beta^-, 2\\beta^+\\)): find final \\(Z\\).<br>5. Samples \\(A, B\\) (\\(t_{1/2} = 20, 40\\,\\text{min}\\), equal initial nuclei): ratio of decayed nuclei after \\(80\\,\\text{min}\\).<br>6. In \\(^{232}_{90}\\text{Th} \\to ^{212}_{82}\\text{Th}\\), find \\(N_\\alpha\\) and \\(N_{\\beta^-}\\).</p>`,
      diagram: {
        caption: 'Radioactive decay half-life, sequence & ratio questions (Book p. 320)',
        page: 325,
        kind: 'question',
        box: [50, 515, 915, 965]
      },
      answer: `1. 5.4 MeV; 2. 15.75 years; 3. 32 years; 4. Z = 78; 5. 5 : 4; 6. N_α = 5, N_β⁻ = 2`,
      solutionHtml: `<p>1. \\(K_\\alpha = \\frac{216}{220}(5.5) = 5.4\\,\\text{MeV}\\).<br>2. \\(1/8 = (1/2)^3 \\implies t = 3\\times 5.25 = 15.75\\,\\text{yr}\\).<br>3. \\(N_B = 15 N_A \\implies N_A = N_0/16 \\implies 4 t_{1/2} = 32\\,\\text{yr}\\).<br>4. \\(92 - 2(8) + 4 - 2 = 78\\).<br>5. Decayed fraction: \\((1 - 1/16) / (1 - 1/4) = (15/16)/(3/4) = 5/4\\).<br>6. \\(4x = 20 \\implies x=5\\); \\(90 - 10 + y = 82 \\implies y=2\\).</p>`
    },
    {
      qNo: 11,
      tag: 'SSSQ',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: `<p><strong>Radiation Force Integration Drills (Book pp. 321–322):</strong><br>1. A point source of power \\(P\\) lies on the axis of a perfectly reflecting circular disc of radius \\(R\\) at distance \\(2R\\). Find net force applied by light on the disc.<br>2. A point source of power \\(P\\) sits at the centre of the open circular face of a perfectly reflecting hemisphere. Find force on the hemisphere.</p>`,
      diagram: {
        caption: 'Point source radiation force on reflecting disc & hemisphere (Book pp. 321–322)',
        page: 327,
        kind: 'question',
        box: [45, 550, 745, 915]
      },
      answer: `1. F = P/(10c); 2. F = P/(2c) ("ye result yaad kar lo!")`,
      solutionHtml: `<p>1. On ring element of radius \\(y = 2R\\tan\\theta\\): \\(dF = \\frac{2I}{c}\\cos^2\\theta (2\\pi y\\,dy) = \\frac{P}{c}\\sin\\theta\\cos\\theta\\,d\\theta\\). Integrating \\(0\\to\\theta_0\\) where \\(\\sin\\theta_0 = R/\\sqrt{5}R = 1/\\sqrt{5}\\): \\(F = \\frac{P}{2c}\\sin^2\\theta_0 = \\frac{P}{10c}\\).<br>2. On every hemisphere element, rays hit normally (\\(dF = \\frac{2P}{4\\pi r^2 c}dA\\)) and vertical component sums over projected base \\(\\int dA\\cos\\theta = \\pi r^2\\): \\(F_{\\text{net}} = \\frac{2P}{4\\pi r^2 c}(\\pi r^2) = \\frac{P}{2c}\\).</p>`
    }
  ],
  mnemonics: [
    {
      title: '#SKC — Unit Ka Vishesh Dhyan (nm vs Å)',
      trick: 'Formula mein 1240 tabhi lagana jab λ nm mein ho, aur 12400 tabhi jab λ Å mein ho — exam mein har saal is ek zero ki galti se answer galat hota hai!',
      mapping: 'Avoids 10× order-of-magnitude errors in photoelectric & X-ray cutoff problems.',
      pageRef: 301,
      memeDiagram: {
        caption: 'Warning box on nm vs Å & "unit ka vishesh dhyan" (Book pp. 296–297)',
        page: 301,
        kind: 'meme',
        box: [475, 360, 625, 520]
      }
    },
    {
      title: '#SKC — "Nalla Photon" & "Sabke Naseeb Mein KE_max Nahi Hai"',
      trick: 'Agar E < φ toh woh "nalla photon" hai — kitni bhi intensity badha lo electron nahi niklega! Aur nikalne wale saare electrons mein se sirf upar wale lucky bandon ko KE_max milta hai, baaki takkar mein kharch kar dete hain.',
      mapping: 'Explains threshold frequency independence of intensity and why photoelectrons span 0 ≤ KE ≤ KE_max.',
      pageRef: 306,
      memeDiagram: {
        caption: 'Nalla photon & "KE_max sabke naseeb mein nahi" boxes (Book pp. 300–301)',
        page: 306,
        kind: 'meme',
        box: [50, 35, 355, 505]
      }
    },
    {
      title: '#SKC — "Electron Nawab Hai" & Hydrogen Level Gap Trick',
      trick: 'Electron ekdum nawab hai: exact energy difference milega tabhi jump karega, warna ignore maar dega! Bas pehle 4 levels yaad rakho (−13.6, −3.4, −1.51, −0.85 eV) — 90% transition gaps seconds mein banenge.',
      mapping: 'Instant evaluation of absorption, emission, and Balmer/Lyman transition energies.',
      pageRef: 310,
      memeDiagram: {
        caption: 'Saleem Sir Bohr model Q advice & "Bhai tumhe kasam hai" motivation (Book pp. 304, 307)',
        page: 312,
        kind: 'meme',
        box: [55, 495, 165, 920]
      }
    },
    {
      title: '#SKC — Characteristic X-Ray "Seeng" (Horns) & Short Mein Nichod',
      trick: 'Continuous X-ray graph ke upar jo teekhe "seeng" (horns) nikalte hain wahi K_α, K_β characteristic X-rays hain — target badalne par seeng hilte hain, aur voltage V₀ badhane par λ_min left shift hota hai!',
      mapping: 'Separates target-material dependence (characteristic peaks) from voltage dependence (λ_min cutoff).',
      pageRef: 316,
      memeDiagram: {
        caption: 'Characteristic X-ray "Seeng" box & Saleem Sir short nichod (Book p. 311)',
        page: 316,
        kind: 'meme',
        box: [365, 535, 835, 965]
      }
    },
    {
      title: '#SKC — 1 amu = 931.5 MeV & Nuclear Calculation Warning',
      trick: 'Mass defect aur Q-value ke calculations thode khatarnak poochhe jaate hain — calculation tu sambhaal, Physics tera bhai sambhaal lega... abe darega toh nahi!',
      mapping: 'Always multiply mass defect in amu by 931.5 MeV carefully up to 4–5 significant digits.',
      pageRef: 321,
      memeDiagram: {
        caption: '1 amu → 931.5 MeV #SKC heart & Saleem Sir calculation meme (Book pp. 315–316)',
        page: 321,
        kind: 'meme',
        box: [320, 80, 535, 515]
      }
    }
  ],
  importantPoints: [
    {
      title: 'General Radiation Pressure Master Formula',
      category: 'Kaam Ka Dabba',
      detailHtml: `<p>"Ab purane saare case bhool jao!" Remember one single formula for any surface reflectivity \\(r\\) and angle \\(\\theta\\): $$P_{\\text{rad}} = \\frac{I\\cos^2\\theta}{c}(1 + r)$$ (Only \\(\\theta=0\\) normal and tilted \\(a=1\\) or \\(r=1\\) immediately follow from this!)</p>`,
      diagram: {
        caption: '#काम का डब्बा — Radiation Pressure unified formula (Book p. 299)',
        page: 304,
        kind: 'dabba',
        box: [675, 25, 915, 455]
      }
    },
    {
      title: 'Photoelectric Graphs Mathematical Practice Alert',
      category: 'Graph',
      detailHtml: `<p>Check the \\(x\\)-axis carefully before reading slope/intercept: \\(V_0\\) vs \\(f\\) has slope \\(h/e\\); \\(V_0\\) vs \\(1/\\lambda\\) has slope \\(hc/e\\); \\(V_0\\) vs \\(hf\\) or \\(hc/\\lambda\\) has slope \\(1/e\\). All metals produce parallel lines shifted vertically by work function \\(\\phi/e\\).</p>`,
      diagram: {
        caption: 'V_0 graph comparison & practice alert box (Book p. 303)',
        page: 308,
        kind: 'dabba',
        box: [695, 295, 845, 480]
      }
    },
    {
      title: 'Nuclear Density Independence & Q-Value Yellow Box',
      category: 'Formula',
      detailHtml: `<p>Nuclear density \\(\\rho \\approx 2.3\\times 10^{17}\\,\\text{kg/m}^3\\) is independent of mass number \\(A\\) (tested almost every year in JEE Main). And remember all 3 equivalent Q-value expressions: \\(Q = (M_R - M_P)\\times 931.5 = (\\text{BE})_P - (\\text{BE})_R = (\\text{KE})_f - (\\text{KE})_i\\).</p>`,
      diagram: {
        caption: 'Q-value 3-formula yellow box & density alert (Book pp. 315, 317)',
        page: 322,
        kind: 'dabba',
        box: [195, 520, 285, 860]
      }
    }
  ]
};
