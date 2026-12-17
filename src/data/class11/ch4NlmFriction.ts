import { Chapter } from '../../types/book';

export const ch4NlmFriction: Chapter = {
  id: 'ch-4',
  number: 4,
  title: "Newton's Laws of Motion & Friction",
  bookPageRange: 'pp. 73–115',
  pdfPageStart: 109,
  notes: [
    {
      heading: '1. Force, Inertia, Momentum & Newton’s Three Laws of Motion',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Force:</strong> A push or pull acting on a body. Fundamental forces in nature:</p>
        <ol>
          <li><strong>Gravitational Force:</strong> \\(mg\\) or \\(\\frac{Gm_1 m_2}{r^2}\\) (always attractive).</li>
          <li><strong>Electromagnetic Force:</strong> Tension, Normal reaction, Friction, Spring force, Electrostatic &amp; Magnetic forces.</li>
          <li><strong>Strong Nuclear Force</strong> &amp; <strong>Weak Nuclear Force</strong> (studied in Class 12).</li>
        </ol>
        <p><strong>Inertia:</strong> Tendency of a body to resist any change in its state of rest or uniform straight-line motion. <em>Mass is the measure of inertia.</em></p>
        <p><strong>Linear Momentum (\\(\\vec{P}\\)):</strong> Net motion contained in a body/system: \\(\\vec{P} = m\\vec{v}\\), and for a system \\(\\vec{P}_{\\text{system}} = M_{\\text{syst}}\\vec{v}_{\\text{COM}}\\).</p>
        <ul>
          <li><strong>Newton’s 1st Law (Law of Inertia):</strong> A body continues in its state of rest or uniform velocity in a straight line unless acted upon by a net external force.</li>
          <li><strong>Newton’s 2nd Law:</strong> \\((\\vec{F}_{\\text{net}})_{\\text{ext}} = \\frac{d\\vec{p}}{dt} = m\\frac{d\\vec{v}}{dt} + \\vec{v}\\frac{dm}{dt}\\). If mass is constant: \\((\\vec{F}_{\\text{net}})_{\\text{ext}} = m\\vec{a}\\). (Caution: Do NOT blindly use \\(F=ma\\) for variable-mass systems like rocket propulsion!)</li>
          <li><strong>Newton’s 3rd Law:</strong> For every action, there is an equal and opposite reaction acting <em>simultaneously</em> on <em>two different bodies</em> and of the <em>same nature</em>.</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Force Classification, Momentum & Newton’s Laws (Book p. 73)',
          page: 109,
          kind: 'theory',
          box: [55, 480, 965, 985]
        },
        {
          caption: 'Gravitational vs Normal Reaction Action-Reaction Pairs (Book p. 74)',
          page: 110,
          kind: 'theory',
          box: [270, 15, 760, 985]
        }
      ]
    },
    {
      heading: '2. Common Mechanics Forces, FBD, Equilibrium & Weighing/Spring Balances',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Gravitational Force (\\(mg\\)):</strong> Directed towards the centre of the Earth (acts whether the block is on Earth or in air).</li>
          <li><strong>Normal Force (\\(N\\)):</strong> Pushing contact force acting <em>perpendicular</em> to the contact surface <em>towards</em> the body. Note: \\(N\\) and \\(mg\\) on a block resting on ground are <em>not</em> an action–reaction pair (earth pulls block with \\(mg\\); earth pushes block with \\(N\\), and block pushes earth with \\(N\\)).</li>
          <li><strong>Tension Force (\\(T\\)):</strong> Pulling force acting <em>away from the body along the string</em>. In a massless string, tension is identical at every point.</li>
          <li><strong>Translational Equilibrium:</strong> \\(\\vec{F}_{\\text{net}} = 0 \\implies \\sum F_x = 0,\\; \\sum F_y = 0,\\; \\sum F_z = 0\\) (upward force = downward force, left force = right force).</li>
          <li><strong>Lami’s Theorem:</strong> If three coplanar concurrent forces \\(\\vec{F}_1 + \\vec{F}_2 + \\vec{F}_3 = 0\\), then \\(\\frac{F_1}{\\sin\\theta_1} = \\frac{F_2}{\\sin\\theta_2} = \\frac{F_3}{\\sin\\theta_3}\\) (though resolving components is cleaner and gives better physics feel).</li>
          <li><strong>Measuring Devices:</strong> Reading of a <strong>Spring Balance</strong> = Tension \\(T\\) (in N, or \\(T/g\\) in kg). Reading of a <strong>Weighing Machine</strong> = Normal force \\(N\\) (in N, or \\(N/g\\) in kg).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Normal, Tension FBDs & Equilibrium Rules (Book p. 75)',
          page: 111,
          kind: 'theory',
          box: [10, 485, 510, 985]
        },
        {
          caption: 'Lami Theorem & Spring/Weighing Balance (Book pp. 76–77)',
          page: 113,
          kind: 'theory',
          box: [480, 15, 975, 480]
        }
      ]
    },
    {
      heading: '3. Ideal Pulley / Atwood Systems, Massive Ropes & Connected Blocks',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Ideal Pulley:</strong> Massless and frictionless between string and pulley. If tension in the wrapped string is \\(T\\), the upward support tension on the pulley axle is \\(2T\\).</p>
        <div class="formula-callout">$$a = \\frac{(m_1 - m_2)g}{m_1 + m_2} = \\frac{\\text{Net Driving Force}}{\\text{Total Mass}}, \\qquad T = \\frac{2m_1 m_2}{m_1 + m_2}g$$</div>
        <ul>
          <li><strong>Same Acceleration System Law:</strong> If all blocks have the same acceleration \\(\\vec{a}\\), then \\((\\vec{F}_{\\text{net}})_{\\text{ext}} = M_{\\text{total}}\\vec{a}\\). If blocks have different accelerations \\(\\vec{a}_1, \\vec{a}_2, \\dots\\), then \\((\\vec{F}_{\\text{net}})_{\\text{ext}} = m_1\\vec{a}_1 + m_2\\vec{a}_2 + \\dots\\)</li>
          <li><strong>Smooth Inclined Plane:</strong> Normal \\(N = mg\\cos\\theta\\), downward sliding acceleration \\(a = g\\sin\\theta\\).</li>
          <li><strong>Massive Rod / String under External Forces:</strong> If a uniform rod of mass \\(m\\) and length \\(L\\) is pulled horizontally by \\(F_1\\) at the front and \\(F_2\\) at the back, \\(a = \\frac{F_1 - F_2}{m}\\) and tension at distance \\(x\\) from the \\(F_2\\) end is \\(T(x) = F_2 + (F_1 - F_2)\\frac{x}{L}\\). For a single pull \\(F\\) at one end, \\(T(x) = \\frac{Fx}{L}\\).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Ideal Pulley & Atwood Machine Derivation (Book p. 80)',
          page: 115,
          kind: 'theory',
          box: [10, 480, 355, 985]
        },
        {
          caption: 'Massive Rod Tension Formula & Graph (Book p. 88)',
          page: 124,
          kind: 'graph',
          box: [10, 490, 295, 980]
        }
      ]
    },
    {
      heading: '4. Ideal Springs, Hooke’s Law, Spring Cutting & Equivalent Stiffness',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Ideal Spring:</strong> Massless, uniform pitch, has fixed Natural Length (N.L.), and tension is uniform throughout at a given instant.</p>
        <div class="formula-callout">$$\\vec{F}_{\\text{sp}} = -k\\vec{x} \\quad (|\\vec{F}_{\\text{sp}}| = kx, \\text{ directed towards natural length})$$</div>
        <ul>
          <li><strong>Spring Cutting:</strong> For the same material and cross-section, \\(k\\ell = \\text{constant} \\implies k_1\\ell_1 = k_2\\ell_2\\). Cutting a spring into \\(n\\) equal parts gives each part stiffness \\(nk\\).</li>
          <li><strong>Instantaneous Spring Force on String/Spring Cut:</strong> Spring tension \\(F_{\\text{sp}} = kx\\) <em>cannot change instantaneously</em> unless the spring itself is cut (since displacement cannot change in \\(\\Delta t \\to 0\\)), whereas string tension &amp; normal reaction adjust instantaneously.</li>
          <li><strong>Parallel Combination:</strong> \\(k_{\\text{eq}} = k_1 + k_2 + k_3 + \\dots\\)</li>
          <li><strong>Series Combination:</strong> \\(\\frac{1}{k_{\\text{eq}}} = \\frac{1}{k_1} + \\frac{1}{k_2} + \\frac{1}{k_3} + \\dots\\) (opposite to electrical resistors).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Ideal Spring, Hooke’s Law & Spring Cutting (Book pp. 88–89)',
          page: 124,
          kind: 'theory',
          box: [510, 490, 975, 985]
        },
        {
          caption: 'Series & Parallel Spring Combinations (Book p. 90)',
          page: 126,
          kind: 'theory',
          box: [10, 15, 650, 475]
        }
      ]
    },
    {
      heading: '5. Inertial / Non-Inertial Frames, Pseudo Force & Constraint Relations',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <ul>
          <li><strong>Inertial Frame:</strong> At rest or moving with constant velocity w.r.t. ground; Newton’s laws hold directly.</li>
          <li><strong>Non-Inertial Frame (NIF):</strong> Accelerated frame (\\(\\vec{a}_{\\text{NIF}} \\neq 0\\)). To apply \\(\\vec{F}_{\\text{net}} = m\\vec{a}_{\\text{rel}}\\) in an NIF, add a <strong>Pseudo Force</strong>:
            $$\\vec{F}_{\\text{pseudo}} = -m_{\\text{block}}\\,\\vec{a}_{\\text{observer}}$$
          </li>
          <li><strong>Effective Gravity in a Lift:</strong> Moving up with acceleration \\(a\\): \\(g_{\\text{eff}} = g + a\\). Moving down with acceleration \\(a\\): \\(g_{\\text{eff}} = g - a\\). Note that real tension \\(T\\) is frame-independent!</li>
          <li><strong>String / Rigid Rod Constraint:</strong> Along an inextensible taut string or rigid rod, components of velocity and acceleration of connected points along the string/rod are equal: \\(v_1\\cos\\theta_1 = v_2\\cos\\theta_2\\).</li>
          <li><strong>Virtual Work Method:</strong> Since net work done by internal tension is zero, \\(\\sum \\vec{T}_i \\cdot \\vec{x}_i = 0 \\implies \\sum \\vec{T}_i \\cdot \\vec{v}_i = 0 \\implies \\sum \\vec{T}_i \\cdot \\vec{a}_i = 0\\).</li>
          <li><strong>Wedge Constraint:</strong> At a smooth contact surface, components of acceleration of both bodies along the <em>common normal</em> are equal (\\(a_1\\sin\\theta = a_2\\cos\\theta\\), equivalent to \\(\\sum \\vec{N}\\cdot\\vec{a} = 0\\)).</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Virtual Work Method & Rod Constraints (Book p. 93)',
          page: 129,
          kind: 'theory',
          box: [10, 15, 480, 985]
        },
        {
          caption: 'Wedge Constraint Along Common Normal (Book p. 99)',
          page: 135,
          kind: 'theory',
          box: [425, 15, 815, 475]
        }
      ]
    },
    {
      heading: '6. Friction, Angle of Repose, Angle of Friction & Two-Block Systems',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: `
        <p><strong>Static Friction (\\(f_s\\)):</strong> Variable, self-adjusting force opposing impending relative motion: \\(0 \\le f_s \\le (f_s)_{\\max} = \\mu_s N\\). Independent of apparent contact area.</p>
        <p><strong>Kinetic Friction (\\(f_k\\)):</strong> Constant force opposing actual relative sliding: \\(f_k = \\mu_k N\\) (typically \\(\\mu_k \\le \\mu_s\\)).</p>
        <div class="formula-callout">$$\\text{Angle of Repose } (\\theta_s) = \\tan^{-1}(\\mu_s), \\qquad \\text{Angle of Friction } (\\lambda) = \\tan^{-1}(\\mu_s), \\qquad R_{\\text{contact}} = \\sqrt{N^2 + f^2}$$</div>
        <ul>
          <li><strong>Inclined Plane Motion:</strong> Moving up a rough incline: retardation \\(a = g\\sin\\theta + \\mu_k g\\cos\\theta\\). Sliding down: \\(a = g\\sin\\theta - \\mu_k g\\cos\\theta\\).</li>
          <li><strong>Minimum Force on Rough Floor:</strong> Minimum force needed to just pull a block of mass \\(m\\) at optimal angle \\(\\theta = \\tan^{-1}(\\mu_s)\\) is \\(F_{\\min} = \\frac{\\mu_s mg}{\\sqrt{1 + \\mu_s^2}}\\).</li>
          <li><strong>Two Blocks on a Rough Incline (\\(\\mu_1\\) lower, \\(\\mu_2\\) upper):</strong> If \\(\\mu_1 > \\mu_2\\), both move together with common \\(a = g\\sin\\theta - \\frac{\\mu_1 m_1 + \\mu_2 m_2}{m_1+m_2}g\\cos\\theta\\) and normal \\(N\\) between them; if \\(\\mu_1 < \\mu_2\\), they separate (\\(a_1 > a_2\\), \\(N = 0\\)).</li>
          <li><strong>Two-Block Horizontal System:</strong> Assume common acceleration \\(a_{\\text{common}}\\), find the driving friction on the unforced block, and compare with \\(f_{\\max}\\). If \\(f_{\\text{req}} \\le f_{\\max}\\), both move together; otherwise, they slip with \\(f_k\\) acting between them.</li>
        </ul>
      `,
      diagrams: [
        {
          caption: 'Experimental Friction Graph (Static vs Kinetic) (Book p. 100)',
          page: 136,
          kind: 'graph',
          box: [630, 505, 980, 985]
        },
        {
          caption: 'Angle of Repose & Angle of Friction (Book p. 105)',
          page: 141,
          kind: 'theory',
          box: [200, 495, 980, 980]
        }
      ]
    }
  ],
  questions: [
    {
      qNo: 1,
      tag: 'Q.',
      questionHtml: '<p>Draw the Free Body Diagram (FBD) of all blocks in equilibrium: (a) Block \\(m_1\\) kept on block \\(m_2\\) resting on a horizontal floor; (b) Two blocks \\(M_1\\) and \\(M_2\\) pressed against a vertical wall by a horizontal force \\(F\\) (smooth surfaces).</p>',
      diagram: { caption: 'FBDs for Stacked & Wall-Pressed Blocks (Book p. 75)', page: 111, kind: 'question', box: [10, 10, 690, 480] },
      answer: '(a) \\(N_1 = m_1 g,\\; N_2 = (m_1+m_2)g\\); (b) \\(F = N\' = N_{\\text{wall}},\\; N_1 = M_1 g,\\; N_2 = M_2 g\\)',
      solutionHtml: '<p><strong>(a)</strong> On \\(m_1\\): downward \\(m_1 g\\) and upward \\(N_1\\) from \\(m_2 \\implies N_1 = m_1 g\\). On \\(m_2\\): downward \\(m_2 g + N_1\\) and upward \\(N_2\\) from floor \\(\\implies N_2 = (m_1 + m_2)g\\). Note \\(N_1\\) on \\(m_1\\) and \\(N_1\\) on \\(m_2\\) form an action–reaction pair.</p><p><strong>(b)</strong> On \\(M_1\\): horizontal \\(F = N\'\\), vertical \\(N_1 = M_1 g\\). On \\(M_2\\): horizontal \\(N\' = N_{\\text{wall}}\\), vertical \\(N_2 = M_2 g\\). Thus \\(F = N\' = N_{\\text{wall}}\\).</p>'
    },
    {
      qNo: 2,
      tag: 'Q.',
      questionHtml: '<p>A cylinder of weight \\(W = mg\\) is resting on a smooth V-groove as shown in figure. Draw its free body diagram.</p>',
      diagram: { caption: 'Cylinder in V-Groove (Book p. 75)', page: 111, kind: 'question', box: [695, 10, 965, 480] },
      answer: 'Forces: \\(mg\\) downwards, \\(N_1\\) and \\(N_2\\) perpendicular to the two groove walls towards centre \\(C\\).',
      solutionHtml: '<p>The cylinder contacts both walls of the V-groove, so two normal reactions \\(N_1\\) and \\(N_2\\) act perpendicular to the walls passing through the centre \\(C\\), balancing vertical weight \\(mg\\).</p>'
    },
    {
      qNo: 3,
      tag: 'Q.',
      questionHtml: '<p>Draw FBD of mass \\(m\\) suspended by: (a) a single vertical massless string; (b) two inclined strings attached to ceiling.</p>',
      diagram: { caption: 'Mass Suspended by Strings (Book p. 75)', page: 111, kind: 'question', box: [105, 495, 420, 975] },
      answer: '(a) Upward \\(T\\), downward \\(mg\\); (b) \\(T_1\\) and \\(T_2\\) along strings away from \\(m\\), \\(mg\\) downward.',
      solutionHtml: '<p>Tension acts away from the block along the strings. In (a) \\(T = mg\\) everywhere along the massless string; in (b) \\(T_1, T_2\\) pull away along the two strings.</p>'
    },
    {
      qNo: 4,
      tag: 'Q.',
      questionHtml: '<p>Find tension in each massless string if \\(5\\text{ kg}\\) and \\(10\\text{ kg}\\) blocks hang vertically one below the other (take \\(g = 10\\text{ m/s}^2\\)). Also find \\(T_1, T_2, T_3\\) for \\(5\\text{ kg}\\text{–}15\\text{ kg}\\text{–}30\\text{ kg}\\).</p>',
      diagram: { caption: 'Vertical Hanging Blocks Tension (Book p. 75)', page: 111, kind: 'question', box: [425, 495, 970, 985] },
      answer: '(i) \\(T_1 = 150\\text{ N},\\; T_2 = 100\\text{ N}\\); (ii) \\(T_1 = 500\\text{ N},\\; T_2 = 450\\text{ N},\\; T_3 = 300\\text{ N}\\)',
      solutionHtml: '<p><strong>(i)</strong> Hold the string and see total mass below: \\(T_2 = 10g = 100\\text{ N}\\), \\(T_1 = (5 + 10)g = 150\\text{ N}\\).</p><p><strong>(ii)</strong> \\(T_3 = 30g = 300\\text{ N}\\), \\(T_2 = (15+30)g = 450\\text{ N}\\), \\(T_1 = (5+15+30)g = 500\\text{ N}\\).</p>'
    },
    {
      qNo: 5,
      tag: 'Q.',
      questionHtml: '<p>A \\(10\\text{ kg}\\) block hangs from a uniform massive rope of mass \\(20\\text{ kg}\\) attached to ceiling at \\(A\\) (mid-point \\(B\\), bottom \\(C\\)). Find \\(T_A, T_B, T_C\\). Next, a \\(15\\text{ kg}\\) block hangs below a \\(10\\text{ kg}\\) massive rope (bottom \\(A\\), mid \\(B\\), top \\(C\\)), connected to a \\(10\\text{ kg}\\) block above it and a massless string \\(DEF\\) to ceiling. Find \\(T_A, T_B, T_C, T_D, T_E, T_F\\).</p>',
      diagram: { caption: 'Massive Rope Tension Questions (Book p. 76)', page: 112, kind: 'question', box: [10, 10, 370, 480] },
      answer: '(i) \\(T_C = 100\\text{ N},\\; T_B = 200\\text{ N},\\; T_A = 300\\text{ N}\\); (ii) \\(T_A = 150,\\; T_B = 200,\\; T_C = 250,\\; T_D = T_E = T_F = 350\\text{ N}\\)',
      solutionHtml: '<p>Count total mass below each point: (i) \\(T_C = 10g = 100\\text{ N}\\), \\(T_B = (10+10)g = 200\\text{ N}\\), \\(T_A = (10+20)g = 300\\text{ N}\\). (ii) \\(T_A = 15g = 150\\text{ N}\\), \\(T_B = (15+5)g = 200\\text{ N}\\), \\(T_C = (15+10)g = 250\\text{ N}\\), \\(T_D = T_E = T_F = (15+10+10)g = 350\\text{ N}\\).</p>'
    },
    {
      qNo: 6,
      tag: 'Q.',
      questionHtml: '<p>A block of mass \\(m\\) is attached with two strings as shown in figure (one horizontal \\(T_2\\) to the left, one inclined at \\(\\theta\\) up-right \\(T_1\\)). Draw the free body diagram of the block.</p>',
      diagram: { caption: 'Block Attached to Two Strings (Book p. 76)', page: 112, kind: 'question', box: [380, 10, 665, 480] },
      answer: 'Forces on block: \\(mg\\) downward, \\(T_2\\) horizontally left, \\(T_1\\) at angle \\(\\theta\\) above horizontal right.',
      solutionHtml: '<p>In FBD, \\(T_1\\) acts along the inclined string at angle \\(\\theta\\) above horizontal, \\(T_2\\) pulls horizontally left, and \\(mg\\) acts vertically downward.</p>'
    },
    {
      qNo: 7,
      tag: 'PYQ',
      syllabusTag: 'JEE Main Frequent',
      questionHtml: '<p>A \\(6\\text{ kg}\\) mass hangs from a ceiling string making angle \\(\\theta\\) with vertical when pulled horizontally by \\(F = 80\\text{ N}\\). Find \\(\\theta\\) and tension \\(T\\) in the string (solve by both components and Lami’s theorem).</p>',
      diagram: { caption: 'Hanging 6 kg Mass Pulled Horizontally (Book p. 76)', page: 112, kind: 'question', box: [10, 495, 505, 985] },
      answer: '\\(\\theta = 53^\\circ,\\; T = 100\\text{ N}\\)',
      solutionHtml: '<p><strong>Method 1 (Components):</strong> \\(T\\sin\\theta = 80\\) and \\(T\\cos\\theta = 60\\). Dividing: \\(\\tan\\theta = \\frac{80}{60} = \\frac{4}{3} \\implies \\theta = 53^\\circ\\). Then \\(T = \\sqrt{F^2 + (mg)^2} = \\sqrt{80^2 + 60^2} = 100\\text{ N}\\).</p><p><strong>Method 2 (Lami):</strong> \\(\\frac{80}{\\sin(180^\\circ-\\theta)} = \\frac{T}{\\sin 90^\\circ} = \\frac{60}{\\sin(90^\\circ+\\theta)} \\implies \\frac{80}{\\sin\\theta} = \\frac{60}{\\cos\\theta} \\implies \\theta = 53^\\circ,\\; T = 100\\text{ N}\\).</p>'
    },
    {
      qNo: 8,
      tag: 'Q.',
      questionHtml: '<p>A \\(10\\text{ kg}\\) sphere is in equilibrium inside a V-groove whose inclined walls make \\(60^\\circ\\) and \\(30^\\circ\\) with the horizontal. Write equations for normal forces \\(N_1\\) and \\(N_2\\) applied by the inclined planes.</p>',
      diagram: { caption: 'Sphere Equilibrium in Asymmetric V-Groove (Book p. 77)', page: 113, kind: 'question', box: [10, 10, 470, 480] },
      answer: '\\(N_1 = 50\\text{ N},\\; N_2 = 50\\sqrt{3}\\text{ N}\\)',
      solutionHtml: '<p>\\(N_1\\) (from \\(60^\\circ\\) wall) makes \\(30^\\circ\\) above horizontal; \\(N_2\\) (from \\(30^\\circ\\) wall) makes \\(60^\\circ\\) above horizontal. Balancing forces: \\(N_1\\cos 30^\\circ = N_2\\cos 60^\\circ\\) and \\(N_2\\sin 60^\\circ + N_1\\sin 30^\\circ = mg = 100\\). Solving gives \\(N_1 = 50\\text{ N}\\) and \\(N_2 = 50\\sqrt{3}\\text{ N}\\).</p>'
    },
    {
      qNo: 9,
      tag: 'Q.',
      questionHtml: '<p>Find the reading of the weighing machine if a \\(15\\text{ kg}\\) block sits on it and a downward force \\(F = 250\\text{ N}\\) acts on the block.</p><p>(1) \\(25\\text{ kg}\\) &nbsp; (2) \\(20\\text{ kg}\\) &nbsp; (3) \\(40\\text{ kg}\\) &nbsp; (4) \\(50\\text{ kg}\\)</p>',
      diagram: { caption: 'Weighing Machine with External Push (Book p. 77)', page: 113, kind: 'question', box: [10, 495, 220, 985] },
      options: ['25 kg', '20 kg', '40 kg', '50 kg'],
      answer: '(3) 40 kg (400 N)',
      solutionHtml: '<p>FBD of \\(15\\text{ kg}\\) block: \\(N = 250 + 15g = 250 + 150 = 400\\text{ N}\\). Hence reading of weighing machine = \\(400/10 = 40\\text{ kg}\\).</p>'
    },
    {
      qNo: 10,
      tag: 'Q.',
      questionHtml: '<p>Two particles of weights \\(100\\text{ N}\\) (\\(10\\text{ kg}\\)) at \\(B\\) and \\(350\\text{ N}\\) (\\(35\\text{ kg}\\)) at \\(D\\) are connected with four strings at points \\(B\\) and \\(D\\) as shown (string \\(AB\\) horizontal \\(T_4\\), \\(BC\\) at \\(30^\\circ\\) to vertical \\(T_3\\), \\(BD\\) at \\(37^\\circ\\) to vertical \\(T_2\\), \\(DE\\) at \\(45^\\circ\\) to vertical \\(T_1\\)). Find \\(T_1, T_2, T_3, T_4\\).</p>',
      diagram: { caption: 'Equilibrium of Four Strings at Nodes B & D (Book pp. 77–78)', page: 113, kind: 'question', box: [225, 495, 980, 985] },
      answer: '\\(T_1 = 150\\sqrt{2}\\text{ N},\\; T_2 = 250\\text{ N},\\; T_3 = 200\\sqrt{3}\\text{ N},\\; T_4 = (100\\sqrt{3} + 150)\\text{ N}\\)',
      solutionHtml: '<p>At node \\(D\\): \\(T_1\\sin 45^\\circ - T_2\\sin 37^\\circ = 0\\) and \\(T_1\\cos 45^\\circ + T_2\\cos 37^\\circ = 350\\). Solving gives \\(T_1 = 150\\sqrt{2}\\text{ N}\\) and \\(T_2 = 250\\text{ N}\\). At node \\(B\\): \\(T_3\\cos 30^\\circ = 100 + T_2\\cos 37^\\circ = 300 \\implies T_3 = 200\\sqrt{3}\\text{ N}\\), and \\(T_4 = T_3\\sin 30^\\circ + T_2\\sin 37^\\circ = 100\\sqrt{3} + 150\\text{ N}\\).</p>'
    },
    {
      qNo: 11,
      tag: 'Q.',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: '<p>A cylinder and a wedge of same mass \\(m\\) with a vertical face touching each other move along two smooth fixed inclined planes forming angles \\(\\alpha\\) and \\(\\beta\\) respectively with the horizontal. Determine the normal force \\(N\\) exerted by the wedge on the cylinder.</p>',
      diagram: { caption: 'Cylinder and Wedge on Double Inclines (Book p. 78)', page: 114, kind: 'question', box: [215, 10, 975, 490] },
      answer: '\\(N = mg\\left(\\frac{\\sin\\alpha\\cos\\alpha + \\sin\\beta\\cos\\beta}{\\cos^2\\alpha + \\cos^2\\beta}\\right)\\)',
      solutionHtml: '<p>Constraint along horizontal common normal at vertical interface: \\(a_2\\cos\\alpha = a_1\\cos\\beta\\). Along respective inclines: \\(N\\cos\\beta - mg\\sin\\beta = ma_1\\) (cylinder) and \\(mg\\sin\\alpha - N\\cos\\alpha = ma_2\\) (wedge). Substituting \\(a_1, a_2\\) into the constraint gives \\(N = mg\\frac{\\sin\\alpha\\cos\\alpha + \\sin\\beta\\cos\\beta}{\\cos^2\\alpha + \\cos^2\\beta}\\).</p>'
    },
    {
      qNo: 12,
      tag: 'Q.',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: '<p>Masses of blocks \\(A\\) and \\(B\\) are equal to \\(m\\). Friction is absent everywhere and wedge angle of \\(A\\) is \\(37^\\circ\\). Find the normal force \\(N_{BW}\\) with which block \\(B\\) presses the vertical wall and the accelerations \\(a_A, a_B\\).</p>',
      diagram: { caption: 'Block B Sliding Down Wedge A Against Wall (Book p. 78)', page: 114, kind: 'question', box: [80, 500, 980, 985] },
      answer: '\\(a_A = \\frac{12g}{25},\\; a_B = \\frac{9g}{25},\\; N = \\frac{4mg}{5},\\; N_{BW} = \\frac{12mg}{25}\\)',
      solutionHtml: '<p>Constraint at \\(37^\\circ\\) contact: \\(a_B\\cos 37^\\circ = a_A\\sin 37^\\circ\\). Equations: \\(mg - N\\cos 37^\\circ = ma_B\\) and \\(N\\sin 37^\\circ = ma_A\\). Solving: \\(a_A = \\frac{12g}{25},\\; a_B = \\frac{9g}{25},\\; N = \\frac{4mg}{5}\\). Horizontal equilibrium of \\(B\\): \\(N_{BW} = N\\sin 37^\\circ = \\frac{12mg}{25}\\).</p>'
    },
    {
      qNo: 13,
      tag: 'Q.',
      questionHtml: '<p>Solve all 7 ideal pulley equilibrium problems: find the unknown mass(es) in each system given all blocks are in equilibrium (\\(g = 10\\text{ m/s}^2\\)): (1) \\(m\\) &amp; \\(10\\text{ kg}\\); (2) \\(m_2, m_1\\) &amp; \\(10\\text{ kg}\\); (3) \\(m_1, m_2\\) &amp; \\(10\\text{ kg}\\); (4) \\(m\\) on \\(30^\\circ\\) incline &amp; \\(10\\text{ kg}\\); (5) \\(m\\) &amp; \\(30\\text{ kg}\\); (6) \\(10\\text{ kg}, m_1, m_2\\); (7) \\(15\\text{ kg}\\) &amp; \\(m\\); (8) \\(10\\text{ kg}\\) &amp; 4-pulley bar \\(m\\); (9) \\(10\\text{ kg}\\) &amp; 3-stacked-pulley bar \\(m\\).</p>',
      diagram: { caption: 'Pulley Equilibrium Systems (Book pp. 79–81)', page: 117, kind: 'question', box: [10, 10, 965, 980] },
      solutionDiagram: { caption: 'Additional Pulley Equilibrium Diagrams (Book pp. 79–80)', page: 116, kind: 'solution', box: [10, 10, 965, 980] },
      answer: '(1) \\(m=20\\text{ kg}\\); (2) \\(m_1=20,\\, m_2=40\\text{ kg}\\); (3) \\(m_1=20,\\, m_2=10\\text{ kg}\\); (4) \\(m=80\\text{ kg}\\); (5) \\(m=10\\text{ kg}\\); (6) \\(m_1=20,\\, m_2=10\\text{ kg}\\); (7) \\(m=45\\text{ kg}\\); (8) \\(m=60\\text{ kg}\\); (9) \\(m=70\\text{ kg}\\)',
      solutionHtml: '<p>Let tension in the \\(10\\text{ kg}\\) (or \\(15\\text{ kg}/30\\text{ kg}\\)) string be \\(T\\):</p><ul><li><strong>(1)</strong> \\(T=100,\\; 2T=mg \\implies m=20\\text{ kg}\\).</li><li><strong>(2)</strong> \\(T=100,\\; 2T=m_1 g \\implies m_1=20\\text{ kg},\\; 4T=m_2 g \\implies m_2=40\\text{ kg}\\).</li><li><strong>(3)</strong> \\(T=100,\\; m_2=10\\text{ kg},\\; 2T=m_1 g \\implies m_1=20\\text{ kg}\\).</li><li><strong>(4)</strong> \\(T=100,\\; 4T=mg\\sin 30^\\circ \\implies 400 = m(10)(0.5) \\implies m=80\\text{ kg}\\).</li><li><strong>(5)</strong> \\(3T = 300 \\implies T = 100 = mg \\implies m = 10\\text{ kg}\\).</li><li><strong>(6)</strong> \\(T=100,\\; m_2=10\\text{ kg},\\; 2T=m_1 g \\implies m_1=20\\text{ kg}\\).</li><li><strong>(7)</strong> \\(T=150,\\; 3T=mg \\implies m=45\\text{ kg}\\).</li><li><strong>(8)</strong> \\(T=100,\\; 6T=mg \\implies m=60\\text{ kg}\\).</li><li><strong>(9)</strong> \\(T=100,\\; (T+2T+4T)=7T=mg \\implies m=70\\text{ kg}\\).</li></ul>'
    },
    {
      qNo: 14,
      tag: 'Q.',
      questionHtml: '<p>A \\(60\\text{ kg}\\) man stands on a weighing machine inside a \\(20\\text{ kg}\\) cage suspended via a pulley from a ceiling spring balance; the man holds the other end of the rope so the system is in equilibrium. Find (1) Reading of spring balance and (2) Normal contact force between man and platform (reading of weighing machine).</p>',
      diagram: { caption: 'Man Pulling Himself in a Cage with Balances (Book p. 82)', page: 118, kind: 'question', box: [10, 10, 745, 480] },
      answer: 'Spring balance reading = \\(800\\text{ N}\\); Weighing machine reading = \\(200\\text{ N}\\)',
      solutionHtml: '<p>FBD of man: \\(T + N = 600\\). FBD of cage: \\(T = N + 200\\). Adding: \\(2T = 800 \\implies T = 400\\text{ N},\\; N = 200\\text{ N}\\). Spring balance reads \\(2T = 800\\text{ N}\\) and weighing machine reads \\(N = 200\\text{ N}\\). (Method-2: whole system equilibrium gives \\(2T = 800\\) directly!)</p>'
    },
    {
      qNo: 15,
      tag: 'Q.',
      questionHtml: '<p>A car is moving horizontally with constant acceleration \\(a\\). A pendulum bob of mass \\(m\\) hangs from its roof making a constant angle \\(\\theta\\) with vertical. Find \\(\\theta\\) and tension \\(T\\).</p>',
      diagram: { caption: 'Pendulum in Accelerating Car (Book p. 82)', page: 118, kind: 'question', box: [835, 10, 975, 480] },
      answer: '\\(\\tan\\theta = \\frac{a}{g}\\), \\(T = m\\sqrt{g^2 + a^2}\\)',
      solutionHtml: '<p>In ground frame: \\(T\\sin\\theta = ma\\) and \\(T\\cos\\theta = mg \\implies \\tan\\theta = \\frac{a}{g}\\), \\(T = m\\sqrt{g^2 + a^2}\\).</p>'
    },
    {
      qNo: 16,
      tag: 'Q.',
      questionHtml: '<p>Solve all connected horizontal block acceleration, contact normal force, and string tension problems: (1) \\(10\\text{ kg}\\) pulled by \\(50\\text{ N}\\) right &amp; \\(20\\text{ N}\\) left; (2) \\(2\\text{ kg}\\) &amp; \\(5\\text{ kg}\\) pushed by \\(20\\text{ N}\\); (3) \\(2\\text{ kg}\\) &amp; \\(3\\text{ kg}\\) with \\(20\\text{ N}\\) right &amp; \\(5\\text{ N}\\) left; (4) \\(2,3,5\\text{ kg}\\) with \\(70\\text{ N}\\) right &amp; \\(30\\text{ N}\\) left; (5) \\(2\\text{ kg}\\) &amp; \\(3\\text{ kg}\\) tied by string, \\(100\\text{ N}\\) pull; (6) \\(2\\text{ kg}, 3\\text{ kg}, 2\\text{ kg}\\) tied by \\(T_1, T_2\\), \\(70\\text{ N}\\) pull; (7) \\(2\\text{ kg}, 3\\text{ kg}\\) tied by string with \\(40\\text{ N}\\) left &amp; \\(100\\text{ N}\\) right; (8) \\(2\\text{ kg}, 3\\text{ kg}, 5\\text{ kg}\\) tied by \\(T_1, T_2\\) with \\(20\\text{ N}\\) left &amp; \\(100\\text{ N}\\) right.</p>',
      diagram: { caption: 'Connected Blocks Contact Force & String Tension Set (Book p. 83)', page: 119, kind: 'question', box: [10, 10, 970, 985] },
      answer: '(1) \\(a=3\\); (2) \\(a=20/7,\\, N=100/7\\); (3) \\(a=3,\\, N=14\\); (4) \\(a=4,\\, N_{35}=50\\); (5) \\(a=20,\\, T=40\\); (6) \\(a=10,\\, T_1=20,\\, T_2=50\\); (7) \\(a=12,\\, T=64\\); (8) \\(a=8,\\, T_1=36,\\, T_2=60\\)',
      solutionHtml: '<p>Using \\(a = \\frac{F_{\\text{net}}}{M_{\\text{total}}}\\) and individual FBD for internal \\(N\\) or \\(T\\):</p><ul><li><strong>(1)</strong> \\(a=(50-20)/10=3\\text{ m/s}^2\\).</li><li><strong>(2)</strong> \\(a=20/7\\text{ m/s}^2\\), \\(N=5a=100/7\\text{ N}\\).</li><li><strong>(3)</strong> \\(a=(20-5)/5=3\\text{ m/s}^2\\), \\(20-N=2(3) \\implies N=14\\text{ N}\\).</li><li><strong>(4)</strong> \\(a=(70-30)/10=4\\text{ m/s}^2\\), \\(N_{35}-30=5(4) \\implies N_{35}=50\\text{ N}\\).</li><li><strong>(5)</strong> \\(a=100/5=20\\text{ m/s}^2\\), \\(T=2(20)=40\\text{ N}\\).</li><li><strong>(6)</strong> \\(a=70/7=10\\text{ m/s}^2\\), \\(T_1=2(10)=20\\text{ N}\\), \\(T_2=5(10)=50\\text{ N}\\).</li><li><strong>(7)</strong> \\(a=(100-40)/5=12\\text{ m/s}^2\\), \\(T-40=2(12) \\implies T=64\\text{ N}\\).</li><li><strong>(8)</strong> \\(a=(100-20)/10=8\\text{ m/s}^2\\), \\(T_1=20+2(8)=36\\text{ N}\\), \\(T_2=100-5(8)=60\\text{ N}\\).</li></ul>'
    },
    {
      qNo: 17,
      tag: 'Q.',
      questionHtml: '<p>A \\(5\\text{ kg}\\) block is connected to a \\(3\\text{ kg}\\) block via a uniform rope of mass \\(2\\text{ kg}\\). The whole system accelerates upward at \\(2\\text{ m/s}^2\\) due to an external force \\(F_0\\). Find: (a) \\(F_0\\); (b) Net force on the rope; (c) Tension at the midpoint of the rope.</p>',
      diagram: { caption: 'Two Blocks and Massive Rope Accelerating Upward (Book p. 84)', page: 120, kind: 'question', box: [10, 10, 445, 480] },
      answer: '(a) \\(F_0 = 120\\text{ N}\\); (b) \\(4\\text{ N}\\); (c) \\(48\\text{ N}\\)',
      solutionHtml: '<p><strong>(a)</strong> System mass = \\(5+2+3 = 10\\text{ kg}\\). \\(F_0 - 100 = 10(2) \\implies F_0 = 120\\text{ N}\\).</p><p><strong>(b)</strong> Net force on rope = \\(m_{\\text{rope}} a = 2 \\times 2 = 4\\text{ N}\\).</p><p><strong>(c)</strong> System below midpoint = \\(3\\text{ kg} + 1\\text{ kg} = 4\\text{ kg}\\). \\(T - 4g = 4(2) \\implies T = 48\\text{ N}\\).</p>'
    },
    {
      qNo: 18,
      tag: 'Q.',
      questionHtml: '<p>Find the acceleration of each mass and string tension in the ideal Atwood / pulley systems (all strings massless, frictionless): (i) \\(2\\text{ kg}\\) &amp; \\(3\\text{ kg}\\); (ii) \\(4\\text{ kg}\\) &amp; \\(6\\text{ kg}\\); (iii) \\(10\\text{ kg}\\) vs \\((20+20)\\text{ kg}\\); (iv) mass \\(m\\) pulled on the other side by force \\(F=5mg\\); plus cases (a)–(j) on Book pp. 85–86.</p>',
      diagram: { caption: 'Atwood and Inclined Pulley Practice Cases (Book p. 85)', page: 121, kind: 'question', box: [10, 10, 975, 985] },
      solutionDiagram: { caption: 'Cases (g)–(j) & Two-Block Spring Problem (Book p. 86)', page: 122, kind: 'solution', box: [10, 10, 970, 480] },
      answer: '(i) \\(a=2,\\, T=24\\); (ii) \\(a=2,\\, T=48\\); (iii) \\(a=6,\\, T_1=160\\); (iv) \\(a=4g\\); (a) \\(6\\); (b) \\(5\\); (c) \\(2\\); (d) \\(2\\); (e) \\(2\\); (f) \\(4\\); (g) \\(55/17\\); (h) \\(1\\); (i) \\(a=4, T_1=20, T_2=52\\); (j) \\(\\frac{m_2 g\\sin\\theta}{m_1+m_2}\\)',
      solutionHtml: '<p>Using \\(a = \\frac{\\text{Net Driving Force}}{\\text{Total Mass}}\\):</p><ul><li><strong>(i)</strong> \\(a = \\frac{30-20}{5} = 2\\text{ m/s}^2,\\; T = 24\\text{ N}\\). <strong>(ii)</strong> \\(a = \\frac{60-40}{10} = 2,\\; T = 48\\text{ N}\\).</li><li><strong>(iii)</strong> \\(a = \\frac{400-100}{50} = 6,\\; T_1 = 160\\text{ N}\\). <strong>(iv)</strong> \\(a = \\frac{5mg-mg}{m} = 4g\\).</li><li><strong>(a)</strong> \\(a = \\frac{60}{4+6} = 6\\); <strong>(b)</strong> \\(a = \\frac{200-50}{30} = 5\\); <strong>(c)</strong> \\(a = \\frac{30-20}{5} = 2,\\; T=24\\); <strong>(d)</strong> \\(a = \\frac{200-100}{50} = 2\\).</li><li><strong>(e)</strong> \\(a = \\frac{30-20}{5} = 2,\\; T=24\\); <strong>(f)</strong> \\(a = \\frac{60-20}{10} = 4\\); <strong>(g)</strong> \\(a = \\frac{200-50-40}{4+10+20} = \\frac{55}{17}\\).</li><li><strong>(h)</strong> \\(a = \\frac{80-60}{20} = 1\\); <strong>(i)</strong> \\(a = \\frac{100}{25} = 4,\\; T_1 = 20,\\; T_2 = 52\\); <strong>(j)</strong> \\(a = \\frac{m_2 g\\sin\\theta}{m_1+m_2}\\).</li></ul>'
    },
    {
      qNo: 19,
      tag: 'Q.',
      questionHtml: '<p>(l) A \\(6\\text{ kg}\\) block and a \\(4\\text{ kg}\\) block are connected by a spring and pulled rightward by \\(F = 100\\text{ N}\\). At the instant the \\(4\\text{ kg}\\) block has acceleration \\(a_2 = 15\\text{ m/s}^2\\), find spring force \\(F_{\\text{sp}}\\) and acceleration \\(a_1\\) of the \\(6\\text{ kg}\\) block.</p>',
      diagram: { caption: '6 kg & 4 kg Connected by Spring (Book p. 86)', page: 122, kind: 'question', box: [10, 495, 490, 985] },
      answer: '\\(F_{\\text{sp}} = 40\\text{ N},\\; a_1 = \\frac{20}{3}\\text{ m/s}^2\\)',
      solutionHtml: '<p>On \\(4\\text{ kg}\\): \\(100 - F_{\\text{sp}} = 4(15) \\implies F_{\\text{sp}} = 40\\text{ N}\\). On \\(6\\text{ kg}\\): \\(F_{\\text{sp}} = 6 a_1 \\implies a_1 = \\frac{40}{6} = \\frac{20}{3}\\text{ m/s}^2\\). (Check via \\(F_{\\text{ext}} = m_1 a_1 + m_2 a_2 \\implies 100 = 6a_1 + 60 \\implies a_1 = 40/6\\).)</p>'
    },
    {
      qNo: 20,
      tag: 'Q.',
      questionHtml: '<p>A \\(4\\text{ kg}\\) block on a smooth table is attached via a pulley to a \\(6\\text{ kg}\\) block hanging \\(10\\text{ m}\\) above the ground, released from rest. Find the time when the \\(6\\text{ kg}\\) block strikes the ground.</p>',
      diagram: { caption: '4 kg & 6 kg Block Hitting Ground (Book p. 86)', page: 122, kind: 'question', box: [495, 495, 795, 985] },
      answer: '\\(t = \\sqrt{\\frac{10}{3}}\\text{ s}\\)',
      solutionHtml: '<p>\\(a = \\frac{60}{4+6} = 6\\text{ m/s}^2\\). Using \\(s = \\frac{1}{2}at^2 \\implies 10 = \\frac{1}{2}(6)t^2 \\implies t = \\sqrt{\\frac{10}{3}}\\text{ s}\\).</p>'
    },
    {
      qNo: 21,
      tag: 'Q.',
      questionHtml: '<p>Find the tension in the string (force applied by the monkey on the string) when: (i) a \\(10\\text{ kg}\\) monkey climbs up with \\(a = 4\\text{ m/s}^2\\); (ii) a \\(6\\text{ kg}\\) monkey (\\(a_1 = 5\\text{ m/s}^2\\)) and a \\(4\\text{ kg}\\) monkey (\\(a_2 = 3\\text{ m/s}^2\\)) both climb upward on the same vertical rope.</p>',
      diagram: { caption: 'Two Monkeys Climbing Vertical Rope (Book p. 87)', page: 123, kind: 'question', box: [10, 10, 355, 480] },
      answer: '(i) \\(140\\text{ N}\\); (ii) \\(T_2 = 52\\text{ N},\\; T_1 = 142\\text{ N}\\)',
      solutionHtml: '<p><strong>(i)</strong> \\(T - 100 = 10 \\times 4 \\implies T = 140\\text{ N}\\).</p><p><strong>(ii)</strong> Lower monkey (\\(4\\text{ kg}\\)): \\(T_2 - 40 = 4 \\times 3 \\implies T_2 = 52\\text{ N}\\). Upper monkey (\\(6\\text{ kg}\\)): \\(T_1 - T_2 - 60 = 6 \\times 5 \\implies T_1 = 52 + 60 + 30 = 142\\text{ N}\\).</p>'
    },
    {
      qNo: 22,
      tag: 'Q.',
      questionHtml: '<p>(a) A \\(10\\text{ kg}\\) and \\(5\\text{ kg}\\) block rest on the floor connected over a pulley pulled up by \\(F = 20t\\). Find the time when (a) the \\(5\\text{ kg}\\) block and (b) the \\(10\\text{ kg}\\) block leave the floor. (c) If \\(T = 100\\text{ N}\\) acts upward on the \\(5\\text{ kg}\\) block alone, find its acceleration.</p>',
      diagram: { caption: 'Time-Varying Pulley Lift-Off (Book p. 87)', page: 123, kind: 'question', box: [590, 10, 965, 480] },
      answer: '(a) \\(t = 5\\text{ s}\\); (b) \\(t = 10\\text{ s}\\); (c) \\(a = 10\\text{ m/s}^2\\)',
      solutionHtml: '<p>Since \\(2T = F = 20t \\implies T = 10t\\). <strong>(a)</strong> \\(5\\text{ kg}\\) lifts off when \\(T = 50 \\implies 10t = 50 \\implies t = 5\\text{ s}\\). <strong>(b)</strong> \\(10\\text{ kg}\\) lifts off when \\(T = 100 \\implies t = 10\\text{ s}\\). <strong>(c)</strong> \\(100 - 50 = 5a \\implies a = 10\\text{ m/s}^2\\).</p>'
    },
    {
      qNo: 23,
      tag: 'Q.',
      questionHtml: '<p>In the double-pulley system pulled upward by \\(F = 15t\\) supporting \\(15\\text{ kg}\\) (via \\(2T\\)) and \\(5\\text{ kg}\\) (via \\(T\\)) resting on ground: find the time when (a) the \\(5\\text{ kg}\\) block lifts off, and (b) the \\(15\\text{ kg}\\) block lifts off.</p>',
      diagram: { caption: 'Double-Pulley Lift-Off with F = 15t (Book p. 87)', page: 123, kind: 'question', box: [155, 495, 800, 985] },
      answer: '(a) \\(t = 10\\text{ s}\\); (b) \\(t = 15\\text{ s}\\)',
      solutionHtml: '<p>Upper pulley equilibrium: \\(3T = F = 15t \\implies T = 5t\\).</p><p><strong>(a)</strong> \\(5\\text{ kg}\\) lifts off when \\(T = 50 \\implies 5t = 50 \\implies t = 10\\text{ s}\\).</p><p><strong>(b)</strong> \\(15\\text{ kg}\\) lifts off when \\(2T = 150 \\implies T = 75\\text{ N}\\), so \\(15t = 3T = 225 \\implies t = 15\\text{ s}\\) (note: the printed book has a small arithmetic typo writing \\(t=5\\text{ s}\\) instead of \\(15\\text{ s}\\)).</p>'
    },
    {
      qNo: 24,
      tag: 'Q.',
      questionHtml: '<p>What should be the minimum upward acceleration \\(a\\) of a \\(5\\text{ kg}\\) monkey climbing the right end of a pulley string so that the \\(10\\text{ kg}\\) block on the left lifts off the ground?</p>',
      diagram: { caption: 'Monkey Lifting 10 kg Block Off Ground (Book p. 87)', page: 123, kind: 'question', box: [730, 495, 975, 985] },
      answer: '\\(a = 10\\text{ m/s}^2\\)',
      solutionHtml: '<p>To lift \\(10\\text{ kg}\\), tension \\(T = 100\\text{ N}\\). For the \\(5\\text{ kg}\\) monkey: \\(T - 50 = 5a \\implies 100 - 50 = 5a \\implies a = 10\\text{ m/s}^2\\).</p>'
    },
    {
      qNo: 25,
      tag: 'Q.',
      questionHtml: '<p>(i) A \\(10\\text{ kg}\\) block sits inside a lift accelerating upward at \\(2\\text{ m/s}^2\\); find normal contact force. (ii) A uniform rod of \\(10\\text{ kg},\\; 20\\text{ m}\\) is pulled by \\(100\\text{ N}\\); find tension at midpoint \\(B\\) and \\(T(x)\\) at distance \\(x\\) from free end \\(A\\). (iii) A \\(2\\text{ kg}\\) block and \\(3\\text{ kg}\\) uniform rod are pushed/pulled by \\(F = 20\\text{ N}\\) at \\(60^\\circ\\) as shown; find tension at midpoint \\(B\\) of the rod.</p>',
      diagram: { caption: 'Lift Normal Force & Massive Rod Tension Qs (Book p. 88)', page: 124, kind: 'question', box: [90, 10, 975, 485] },
      solutionDiagram: { caption: '2 kg Block + 3 kg Rod Pulled at 60° (Book p. 88)', page: 124, kind: 'solution', box: [300, 495, 485, 980] },
      answer: '(i) \\(120\\text{ N}\\); (ii) \\(T_B = 50\\text{ N},\\; T(x) = \\frac{Fx}{L}\\); (iii) \\(a = 2\\text{ m/s}^2,\\; T_B = 3\\text{ N}\\)',
      solutionHtml: '<p><strong>(i)</strong> \\(N - 100 = 10(2) \\implies N = 120\\text{ N}\\).</p><p><strong>(ii)</strong> \\(a = 100/10 = 10\\text{ m/s}^2 \\implies T_B = 5 \\times 10 = 50\\text{ N}\\); at distance \\(x\\), \\(T = m_x a = (\\frac{M}{L}x)(\\frac{F}{M}) = \\frac{Fx}{L}\\).</p><p><strong>(iii)</strong> Horizontal force \\(= 20\\cos 60^\\circ = 10\\text{ N} \\implies a = \\frac{10}{2+3} = 2\\text{ m/s}^2\\). Tension at midpoint of \\(3\\text{ kg}\\) rod pulls trailing half mass \\(\\frac{3}{2}\\text{ kg}\\): \\(T_B = \\frac{3}{2}\\times 2 = 3\\text{ N}\\).</p>'
    },
    {
      qNo: 26,
      tag: 'Q.',
      questionHtml: '<p>Blocks hang in equilibrium via ideal springs of constant \\(k\\): (a) single mass \\(m\\); (b) spring 1 (\\(k\\)) supporting \\(m\\), then spring 2 (\\(k\\)) supporting \\(2m\\); (c) top spring \\(k\\) supporting \\(6m\\), middle \\(2m\\), bottom \\(3m\\). Find spring force and elongation in each spring.</p>',
      diagram: { caption: 'Hanging Spring-Block Equilibrium Cases (Book p. 89)', page: 125, kind: 'question', box: [120, 10, 955, 480] },
      answer: '(a) \\(mg,\\; mg/k\\); (b) upper \\(3mg,\\; 3mg/k\\), lower \\(2mg,\\; 2mg/k\\); (c) \\(11mg, 5mg, 3mg\\)',
      solutionHtml: '<p>Spring force at equilibrium equals total weight hanging below it: (a) \\(F_{\\text{sp}} = mg,\\; x = mg/k\\); (b) lower \\(F_2 = 2mg,\\; x_2 = 2mg/k\\), upper \\(F_1 = 3mg,\\; x_1 = 3mg/k\\); (c) bottom \\(3mg\\), middle \\(5mg\\), top \\(11mg\\).</p>'
    },
    {
      qNo: 27,
      tag: 'Q.',
      questionHtml: '<p>(i) A spring of length \\(l\\) and constant \\(k\\) is cut into lengths \\(l_1\\) and \\(l_2\\) (and specifically into 2 equal halves, or 3 equal parts). Find new spring constants. (ii) Blocks \\(1\\text{ kg}\\), \\(2\\text{ kg}\\), \\(3\\text{ kg}\\) are connected by string (\\(T_A\\)) and spring (\\(k = 100\\text{ N/m}\\)) and pulled by \\(F = 18\\text{ N}\\). Given acceleration of \\(1\\text{ kg}\\) &amp; \\(2\\text{ kg}\\) is \\(2\\text{ m/s}^2\\), find (a) \\(T_A\\), (b) spring force &amp; elongation \\(x\\), and (c) acceleration of \\(3\\text{ kg}\\) block.</p>',
      diagram: { caption: 'Spring Cutting & 3-Block Spring Pull (Book p. 89)', page: 125, kind: 'question', box: [10, 495, 965, 985] },
      answer: '(i) \\(k_1 = kl/l_1,\\; k_2 = kl/l_2\\) (halves: \\(2k\\), thirds: \\(3k\\)); (ii) \\(T_A=2\\text{ N},\\; F_{\\text{sp}}=6\\text{ N},\\; x=0.06\\text{ m},\\; a_c=4\\text{ m/s}^2\\)',
      solutionHtml: '<p><strong>(i)</strong> \\(kl = k_1 l_1 = k_2 l_2\\). Halves: \\(k_1=k_2=2k\\). Three equal parts: \\(3k\\) each.</p><p><strong>(ii)</strong> (a) \\(T_A = 1 \\times 2 = 2\\text{ N}\\). (b) For \\(2\\text{ kg}\\): \\(F_{\\text{sp}} - 2 = 2 \\times 2 \\implies F_{\\text{sp}} = 6\\text{ N}\\), \\(x = 6/100 = 0.06\\text{ m}\\). (c) For \\(3\\text{ kg}\\): \\(18 - 6 = 3a_c \\implies a_c = 4\\text{ m/s}^2\\).</p>'
    },
    {
      qNo: 28,
      tag: 'Q.',
      questionHtml: '<p>Find \\(\\theta\\) if a pendulum of mass \\(m\\) hanging inside a car accelerating horizontally at \\(a\\) is at rest w.r.t. the car. Analyse in both ground frame and car frame.</p>',
      diagram: { caption: 'Pendulum Inside Car — Ground & Car Frames (Book pp. 90–91)', page: 126, kind: 'question', box: [560, 495, 975, 985] },
      solutionDiagram: { caption: 'Method-2: Car Frame FBD with Pseudo Force (Book p. 91)', page: 127, kind: 'solution', box: [255, 10, 560, 460] },
      answer: '\\(\\theta = \\tan^{-1}(a/g)\\)',
      solutionHtml: '<p><strong>Ground frame:</strong> \\(T\\cos\\theta = mg,\\; T\\sin\\theta = ma \\implies \\tan\\theta = a/g\\). <strong>Car frame (NIF):</strong> Add pseudo force \\(ma\\) opposite to \\(a\\). Equilibrium inside car gives \\(T\\cos\\theta = mg\\) and \\(T\\sin\\theta = ma \\implies \\theta = \\tan^{-1}(a/g)\\).</p>'
    },
    {
      qNo: 29,
      tag: 'SSSQ',
      questionHtml: '<p>Two carts accelerate rightward at \\(a_1\\) (carrying block \\(m_1\\)) and \\(a_2\\) (carrying observer of mass \\(m_2\\)). What is the pseudo force on \\(m_1\\) with respect to the observer?</p>',
      diagram: { caption: 'SSSQ: Pseudo Force on Block w.r.t. Moving Observer (Book p. 91)', page: 127, kind: 'question', box: [565, 10, 700, 460] },
      answer: '\\(\\vec{F}_{\\text{pseudo}} = -m_1 a_2\\hat{i}\\)',
      solutionHtml: '<p>Pseudo force equals \\(-m_{\\text{body}}\\vec{a}_{\\text{observer}}\\), which depends on the observer’s acceleration \\(a_2\\) (NOT \\(a_1\\)!). Hence \\(\\vec{F}_{\\text{pseudo}} = -m_1 a_2\\hat{i}\\).</p>'
    },
    {
      qNo: 30,
      tag: 'Q.',
      questionHtml: '<p>(1) What should be the horizontal acceleration \\(a\\) of a wedge of angle \\(\\theta\\) so that a block \\(m\\) on its smooth face remains at rest w.r.t. the wedge? (2) Now if the wedge of mass \\(2m\\) is pulled via a horizontal string over a pulley by a hanging mass \\(m\'\\), find \\(m\'\\) so that \\(m\\) stays at rest w.r.t. \\(2m\\).</p>',
      diagram: { caption: 'Wedge Acceleration & Hanging Mass m\' Problem (Book p. 91)', page: 127, kind: 'question', box: [10, 495, 505, 985] },
      answer: '(1) \\(a = g\\tan\\theta\\); (2) \\(m\' = \\frac{3m\\tan\\theta}{1 - \\tan\\theta}\\)',
      solutionHtml: '<p><strong>(1)</strong> In wedge frame, pseudo force \\(ma\\) acts horizontally left: balancing along incline gives \\(mg\\sin\\theta = ma\\cos\\theta \\implies a = g\\tan\\theta\\).</p><p><strong>(2)</strong> Block and wedge move together as \\(3m\\) with \\(a = g\\tan\\theta\\): \\(T = 3mg\\tan\\theta\\), and for \\(m\'\\): \\(m\'g - T = m\'g\\tan\\theta \\implies m\' = \\frac{3m\\tan\\theta}{1 - \\tan\\theta}\\).</p>'
    },
    {
      qNo: 31,
      tag: 'Q.',
      questionHtml: '<p>In a lift moving upward with acceleration \\(a = 2\\text{ m/s}^2\\) (\\(g_{\\text{eff}} = 12\\text{ m/s}^2\\)): (1) Find tension in a string holding a \\(10\\text{ kg}\\) block. (2) A coin is dropped from ceiling height \\(24\\text{ m}\\); find time to hit the floor. (3) A block is released at top of a smooth incline of length \\(l\\) and angle \\(\\theta\\) inside the lift; find time to reach bottom \\(B\\). (4) An Atwood machine with \\(2\\text{ kg}\\) and \\(3\\text{ kg}\\) hangs from the lift ceiling; find string tension \\(T\\).</p>',
      diagram: { caption: 'Lift g_eff & Coin/Incline/Atwood Problems (Book p. 92)', page: 128, kind: 'question', box: [10, 10, 975, 980] },
      answer: '(1) \\(120\\text{ N}\\); (2) \\(t = 2\\text{ s}\\); (3) \\(t = \\sqrt{\\frac{2l}{(g+a)\\sin\\theta}}\\); (4) \\(T = 28.8\\text{ N}\\)',
      solutionHtml: '<p>Using \\(g_{\\text{eff}} = g + a = 12\\text{ m/s}^2\\):</p><ul><li><strong>(1)</strong> \\(T = mg_{\\text{eff}} = 10 \\times 12 = 120\\text{ N}\\).</li><li><strong>(2)</strong> \\(24 = \\frac{1}{2}(12)t^2 \\implies t = 2\\text{ s}\\).</li><li><strong>(3)</strong> \\(l = \\frac{1}{2}(g+a)\\sin\\theta\\,t^2 \\implies t = \\sqrt{\\frac{2l}{(g+a)\\sin\\theta}}\\).</li><li><strong>(4)</strong> \\(T = \\frac{2m_1 m_2}{m_1 + m_2}g_{\\text{eff}} = \\frac{2(2)(3)}{5}(12) = 28.8\\text{ N}\\).</li></ul>'
    },
    {
      qNo: 32,
      tag: 'Q.',
      questionHtml: '<p>A pendulum of mass \\(m\\) hangs from a support fixed to a trolley rolling up an incline of angle \\(\\alpha\\) with acceleration \\(a_0\\). Find the angle \\(\\theta\\) the string makes with the normal to the incline when at rest w.r.t. the trolley.</p>',
      diagram: { caption: 'Pendulum in Trolley Accelerating Up Incline (Book p. 92)', page: 128, kind: 'question', box: [425, 495, 975, 985] },
      answer: '\\(\\theta = \\tan^{-1}\\left(\\frac{g\\sin\\alpha + a_0}{g\\cos\\alpha}\\right)\\)',
      solutionHtml: '<p>In trolley frame, pseudo force \\(ma_0\\) acts down the incline. Resolving along and perpendicular to incline: \\(T\\sin\\theta = m(g\\sin\\alpha + a_0)\\) and \\(T\\cos\\theta = mg\\cos\\alpha \\implies \\tan\\theta = \\frac{g\\sin\\alpha + a_0}{g\\cos\\alpha}\\).</p>'
    },
    {
      qNo: 33,
      tag: 'Q.',
      questionHtml: '<p>(1) Find \\(a_2\\) if lower block moves right with \\(a_1 = 10\\text{ m/s}^2\\) connected by a string at \\(37^\\circ\\) to a cylinder sliding horizontally on a fixed rod. (2) A ring is constrained to move along a fixed horizontal rod with \\(a_1 = 10\\text{ m/s}^2\\) while connected at \\(37^\\circ\\) to a hanging block of mass \\(m = 10\\text{ kg}\\); find (a) \\(a_2\\) of block and (b) tension \\(T\\). (3) Using virtual work, find \\(a_3\\) if two horizontal blocks move inward with \\(a_1 = 4\\) and \\(a_2 = 6\\) pulling a central pulley mass.</p>',
      diagram: { caption: 'Rod/String Constraint & Virtual Work Problems (Book p. 93)', page: 129, kind: 'question', box: [480, 10, 975, 985] },
      solutionDiagram: { caption: 'Ring Constraint Solution (Book p. 93 Top Right)', page: 129, kind: 'solution', box: [10, 495, 360, 980] },
      answer: '(1) \\(a_2 = 8\\text{ m/s}^2\\); (2) \\(a_2 = 8\\text{ m/s}^2,\\; T = 20\\text{ N}\\); (3) \\(a_3 = 5\\text{ m/s}^2\\)',
      solutionHtml: '<p><strong>(1)</strong> Along string: \\(a_1\\cos 37^\\circ = a_2 \\implies a_2 = 10(4/5) = 8\\text{ m/s}^2\\).</p><p><strong>(2)</strong> \\(a_2 = a_1\\cos 37^\\circ = 8\\text{ m/s}^2\\) downward. For \\(10\\text{ kg}\\): \\(100 - T = 10 \\times 8 \\implies T = 20\\text{ N}\\).</p><p><strong>(3)</strong> \\(\\sum \\vec{T}\\cdot\\vec{a} = 0 \\implies T(4) + T(6) - 2Ta_3 = 0 \\implies a_3 = 5\\text{ m/s}^2\\).</p>'
    },
    {
      qNo: 34,
      tag: 'Q.',
      questionHtml: '<p>Find the unknown accelerations using virtual work \\(\\sum \\vec{T}\\cdot\\vec{a} = 0\\) in the 5 pulley-constraint figures on Book p. 94: (1) Three blocks (\\(a=2\\) up, \\(a\'=?\\) up on \\(2T\\), \\(a=8\\) down); (2) Four blocks (\\(a_1=2\\) up, \\(a_2=3\\) up on \\(2T\\), \\(a_3=5\\) down on \\(2T\\), \\(a\'=?\\) up); (3) Block on incline (\\(a\'\\) down with \\(2T\\)) &amp; hanging mass (\\(a=2\\) down); (4) \\(a_1=4\\) up with \\(T\\) &amp; \\(a_2=?\\) down with \\(2T\\); (5) \\(a_1=6\\) up with \\(T\\) &amp; bar with \\(3T\\) moving down \\(a\'=?\\).</p>',
      diagram: { caption: 'Five Virtual Work Pulley Constraint Exercises (Book p. 94)', page: 130, kind: 'question', box: [10, 10, 975, 985] },
      answer: '(1) \\(a\'=3\\); (2) \\(a\'=2\\); (3) \\(a\'=1\\); (4) \\(a_2=2\\); (5) \\(a\'=2\\)',
      solutionHtml: '<ul><li><strong>(1)</strong> \\(T(2) + 2Ta\' - T(8) = 0 \\implies a\' = 3\\text{ m/s}^2\\).</li><li><strong>(2)</strong> \\(T(2) + 2T(3) - 2T(5) + Ta\' = 0 \\implies a\' = 2\\text{ m/s}^2\\).</li><li><strong>(3)</strong> \\(2Ta\' - T(2) = 0 \\implies a\' = 1\\text{ m/s}^2\\).</li><li><strong>(4)</strong> \\(T(4) - 2Ta_2 = 0 \\implies a_2 = 2\\text{ m/s}^2\\).</li><li><strong>(5)</strong> \\(T(6) - 3Ta\' = 0 \\implies a\' = 2\\text{ m/s}^2\\).</li></ul>'
    },
    {
      qNo: 35,
      tag: 'Q.',
      questionHtml: '<p>Solve the constraint &amp; dynamics problems on Book pp. 95–96: (1) Incline block \\(a_1=4\\) (\\(2T\\)), hanging \\(a_2=6\\) (\\(T\\)), bar \\(a_3=?\\) (\\(3T\\) up); (2) Horizontal block \\(a_1=10\\) pulling string at \\(37^\\circ\\) to \\(a_2\\); (3) Ring on vertical rod? Wait: ring on horizontal rod \\(a_1=10\\) at \\(37^\\circ\\) to \\(a_2\\); (4) Block \\(A\\) moves down at \\(V_0\\), string wraps to \\(B\\) making angle \\(\\theta\\), find \\(V_B\\); (5) \\(a_1=2\\) up (\\(2T\\)), \\(a_2=4\\) up (\\(T\\)), \\(a_3\\) up (\\(2T\\)); (6) Block \\(a\'\\) right (\\(T\\)), bar \\(a=6\\) down (\\(3T\\)); (7) \\(m_1=10\\text{ kg}\\) on \\(37^\\circ\\) incline (\\(a_1=30\\)), \\(m_2\\) on table (\\(a\'=2\\)), \\(m_3\\) hanging (\\(a=8\\)): find \\(m_2, m_3\\).</p>',
      diagram: { caption: 'Constraint Relations & Coupled Masses (Book p. 95)', page: 131, kind: 'question', box: [10, 10, 975, 985] },
      solutionDiagram: { caption: 'Velocity V₀/(1+cos θ) & m₂, m₃ Algebra (Book pp. 95–96)', page: 132, kind: 'solution', box: [10, 10, 210, 480] },
      answer: '(1) \\(a_3 = -14/3\\); (2) \\(8\\); (3) \\(8\\); (4) \\(V_0/(1+\\cos\\theta)\\); (5) \\(a_3=-4\\); (6) \\(18\\); (7) \\(m_2=180\\text{ kg},\\; m_3=720\\text{ kg}\\)',
      solutionHtml: '<ul><li><strong>(1)</strong> \\(2(4)+1(6)+3a_3=0 \\implies a_3=-14/3\\) (downward).</li><li><strong>(2) &amp; (3)</strong> \\(a_2 = a_1\\cos 37^\\circ = 8\\).</li><li><strong>(4)</strong> \\(-TV_0 + TV\\cos\\theta + TV = 0 \\implies V = \\frac{V_0}{1+\\cos\\theta}\\).</li><li><strong>(5)</strong> \\(2T(2)+T(4)+2Ta_3=0 \\implies a_3=-4\\) (downward).</li><li><strong>(6)</strong> \\(Ta\' - 3T(6) = 0 \\implies a\' = 18\\).</li><li><strong>(7)</strong> For \\(m_1\\) with \\(a_1 = 30\\): \\(T - 100\\sin 37^\\circ = 10(30) \\implies T = 360\\text{ N}\\). Then \\(10m_3 - 4(360) = 8m_3 \\implies m_3 = 720\\text{ kg}\\), and \\(360 = m_2(2) \\implies m_2 = 180\\text{ kg}\\).</li></ul>'
    },
    {
      qNo: 36,
      tag: 'Q.',
      questionHtml: '<p>Solve all 7 multi-pulley / SKC-method dynamics problems on Book pp. 96–97: (1) 4-pulley chain with \\(a=2, 6, 4\\) finding \\(a\'\\); (2) Horizontal wall pulley gap with \\(a_1=20\\) finding \\(a_2\\); (3) \\(4\\text{ kg}\\) (\\(T\\)) &amp; \\(10\\text{ kg}\\) (\\(2T\\)); (4) \\(4\\text{ kg}\\) (\\(2T\\)) &amp; \\(6\\text{ kg}\\) (\\(T\\)); (5) \\(4\\text{ kg}\\) (\\(T\\)) &amp; \\(8\\text{ kg}\\) (\\(3T\\)); (6) 4 masses \\(2,4,8,16\\text{ kg}\\); (7) 3 masses \\(1,2,3\\text{ kg}\\); (8) \\(2m\\) on table (\\(2T\\)) &amp; \\(m\\) hanging (\\(T\\)); (9) \\(m\\) on \\(30^\\circ\\) incline (\\(T\\)) &amp; \\(2m\\) hanging (\\(2T\\)).</p>',
      diagram: { caption: 'Multi-Pulley & SKC Constraint Systems (Book p. 96)', page: 132, kind: 'question', box: [215, 10, 975, 985] },
      solutionDiagram: { caption: '4-Mass, 3-Mass, 2m-m & Incline Systems (Book p. 97)', page: 133, kind: 'solution', box: [10, 10, 745, 985] },
      answer: '(1) \\(a\'=20\\); (2) \\(a_2=25\\); (3) \\(T=\\frac{400}{9}\\); (4) \\(T=\\frac{180}{7}\\); (5) \\(T=\\frac{320}{11}\\); (6) \\(T=\\frac{160}{13}\\); (7) \\(T=\\frac{150}{13}\\); (8) \\(T=\\frac{mg}{3},\\, a_1=\\frac{2g}{3}\\); (9) \\(T=\\frac{10mg}{9}\\)',
      solutionHtml: '<p>Using SKC virtual-work + NLM substitution \\(\\sum c_i a_i = 0\\):</p><ul><li><strong>(1)</strong> \\(Ta\'+4T-12T-12T=0 \\implies a\'=20\\). <strong>(2)</strong> \\(4Ta_2-5T(20)=0 \\implies a_2=25\\).</li><li><strong>(3)</strong> \\(\\frac{T-40}{4} + 2\\frac{2T-100}{10}=0 \\implies T=\\frac{400}{9}\\text{ N}\\), \\(a_1=\\frac{10}{9}\\text{ m/s}^2\\), \\(a_2=-\\frac{5}{9}\\text{ m/s}^2\\).</li><li><strong>(4)</strong> \\(2\\frac{2T-40}{4} + \\frac{T-60}{6}=0 \\implies T=\\frac{180}{7}\\text{ N},\\; a_1=-\\frac{20}{7},\\; a_2=\\frac{40}{7}\\).</li><li><strong>(5)</strong> \\(\\frac{T-40}{4} + 3\\frac{3T-80}{8}=0 \\implies T=\\frac{320}{11}\\text{ N},\\; a_2=-\\frac{30}{11},\\; a_1=\\frac{10}{11}\\).</li><li><strong>(6)</strong> \\(2\\frac{2T-20}{2} + 4\\frac{4T-40}{4} + \\frac{T-80}{8} + \\frac{T-160}{16}=0 \\implies T=\\frac{160}{13}\\text{ N}\\).</li><li><strong>(7)</strong> \\(2(2T-10)+\\frac{T-20}{2}+\\frac{T-30}{3}=0 \\implies T=\\frac{150}{13}\\text{ N}\\).</li><li><strong>(8)</strong> \\(2\\frac{2T}{2m} + \\frac{T-mg}{m}=0 \\implies T=\\frac{mg}{3},\\; a_1=\\frac{2g}{3}\\text{ down},\\; a_2=\\frac{g}{3}\\).</li><li><strong>(9)</strong> \\(\\frac{T-mg\\sin 30^\\circ}{m} + 2\\frac{2T-2mg}{2m}=0 \\implies 3T = 2.5mg \\implies T = \\frac{5mg}{6},\\; a_1=\\frac{g}{3},\\; a_2=-\\frac{g}{6}\\).</li></ul>'
    },
    {
      qNo: 37,
      tag: 'Q.',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: '<p>In the frictionless horizontal arrangement shown, blocks \\(A\\) (mass \\(2m\\)), \\(B\\) (mass \\(4m\\)), and \\(C\\) (mass \\(m\\)) are connected via two pulleys \\(P_1\\) (on \\(A\\)) and \\(P_2\\) (on \\(B\\)) while force \\(F\\) pulls \\(A\\) to the left. Find the acceleration of block \\(B\\).</p>',
      diagram: { caption: 'Coupled Three-Block Horizontal Pulley System (Book pp. 97–98)', page: 133, kind: 'question', box: [740, 495, 975, 985] },
      solutionDiagram: { caption: 'Full Solution for Blocks A, B, C (Book p. 98)', page: 134, kind: 'solution', box: [10, 10, 515, 485] },
      answer: '\\(a_B = \\frac{F}{7m}\\)',
      solutionHtml: '<p>Virtual work: \\(-2Ta_A + 3Ta_B + Ta_C = 0 \\implies 3a_B + a_C = 2a_A\\). NLM: \\(F - 2T = 2ma_A\\), \\(3T = 4ma_B\\), \\(T = ma_C\\). Substituting into constraint: \\(\\frac{9T}{4m} + \\frac{T}{m} = 2\\frac{F-2T}{2m} \\implies \\frac{13T}{4} = F - 2T \\implies T = \\frac{4F}{21}\\). Hence \\(a_B = \\frac{3T}{4m} = \\frac{F}{7m}\\).</p>'
    },
    {
      qNo: 38,
      tag: 'Q.',
      questionHtml: '<p>Solve the 5 moving-pulley acceleration questions on Book pp. 98–99: (1) Pulley moves up at \\(4\\text{ m/s}^2\\), masses at \\(a=6\\) up &amp; \\(a\'\\) up; (2) Missing-block double pulley with \\(6\\text{ m/s}^2\\) down, \\(4\\text{ m/s}^2\\) down, center block \\(a\\) up; (3) Pulley \\(a_p=4\\) up, left \\(a=6\\) up; (4) \\(a=4\\) up, \\(a=6\\) up; (5) Inclined pulley system with \\(a=4\\) up, \\(a=6\\) up, find \\(a\'\\) up the incline.</p>',
      diagram: { caption: 'Moving Pulley Average Acceleration Shortcut Qs (Book p. 98)', page: 134, kind: 'question', box: [10, 495, 975, 985] },
      solutionDiagram: { caption: 'Missing-Block Double Pulley FBD (Book p. 98 Bottom Left)', page: 134, kind: 'solution', box: [515, 10, 975, 485] },
      answer: '(1) \\(a\'=2\\) up; (2) \\(a=5\\) up; (3) \\(a\'=2\\) up; (4) \\(a\'=5\\) up; (5) \\(a\'=5\\) up incline',
      solutionHtml: '<p>Using \\(a_{\\text{pulley}} = \\frac{a_1 + a_2}{2}\\) (with upward positive): (1) \\(4 = \\frac{6+a\'}{2} \\implies a\'=2\\); (2) \\(-6T + 2Ta - 4T = 0 \\implies a=5\\); (3) \\(4 = \\frac{6+a\'}{2} \\implies a\'=2\\); (4) \\(a\' = \\frac{4+6}{2} = 5\\); (5) lower pulley \\(a_p = \\frac{4+6}{2} = 5\\), so incline block \\(a\' = 5\\).</p>'
    },
    {
      qNo: 39,
      tag: 'Q.',
      questionHtml: '<p>Find the upward velocity \\(V_E\\) of block \\(E\\) in the complex pulley system given: \\(A\\) moves up at \\(8\\text{ m/s}\\), \\(B\\) moves down at \\(2\\text{ m/s}\\), \\(C\\) moves up at \\(2\\text{ m/s}\\), \\(D\\) moves down at \\(1\\text{ m/s}\\), and \\(F\\) moves right at \\(4\\text{ m/s}\\).</p>',
      diagram: { caption: 'Multi-Pulley Velocity Problem for Block E (Book p. 99)', page: 135, kind: 'question', box: [80, 10, 420, 480] },
      answer: '\\(V_E = \\frac{31}{2}\\text{ m/s} = 15.5\\text{ m/s}\\)',
      solutionHtml: '<p>Assigning upward tensions \\(T\\) on \\(A,B\\), \\(2T\\) on \\(C\\), \\(8T\\) on \\(D\\), \\(4T\\) on \\(E\\), and leftward \\(16T\\) on \\(F\\): \\(8T - 2T + 2T(2) - 8T(1) + 4TV_E - 16T(4) = 0 \\implies 4V_E = 62 \\implies V_E = \\frac{31}{2}\\text{ m/s}\\).</p>'
    },
    {
      qNo: 40,
      tag: 'Q.',
      questionHtml: '<p>Find the wedge constraint relations: (1) Rod constrained at \\(90^\\circ\\) to an inclined face of wedge angle \\(\\theta\\) moving horizontally with \\(a_1\\); (2) Trapezoidal block \\(B\\) descending with \\(a\\) between a fixed wall incline (\\(\\alpha\\)) and movable wedge \\(A\\) (angle \\(\\theta\\)); find acceleration \\(a\'\\) of \\(A\\).</p>',
      diagram: { caption: 'Rod-Wedge & Double-Wedge Constraint Qs (Book p. 99)', page: 135, kind: 'question', box: [305, 495, 975, 985] },
      answer: '(1) \\(a_2 = a_1\\sin\\theta\\); (2) \\(a\' = \\frac{a\\sin(\\theta+\\alpha)}{\\sin\\theta}\\)',
      solutionHtml: '<p><strong>(1)</strong> Rod moves perpendicular to incline, so \\(a_2 = a_1\\cos(90^\\circ - \\theta) = a_1\\sin\\theta\\).</p><p><strong>(2)</strong> Block \\(B\\) slides down fixed \\(\\alpha\\)-wall with components \\(a\\cos\\alpha\\) left and \\(a\\sin\\alpha\\) down. Matching normal components at \\(A\\)–\\(B\\) interface (inclined at \\(\\theta\\)): \\(a\'\\sin\\theta = a\\cos\\alpha\\sin\\theta + a\\sin\\alpha\\cos\\theta = a\\sin(\\theta+\\alpha) \\implies a\' = \\frac{a\\sin(\\theta+\\alpha)}{\\sin\\theta}\\).</p>'
    },
    {
      qNo: 41,
      tag: 'Q.',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: '<p>A small block of mass \\(m\\) is placed on the smooth inclined face (angle \\(\\theta\\)) of a smooth wedge of mass \\(M\\) resting on a smooth horizontal floor. Calculate the acceleration \\(A\\) of the wedge and acceleration \\(a\\) of the block relative to the wedge when released from rest.</p>',
      diagram: { caption: 'Free Wedge-Block System on Smooth Floor (Book p. 100)', page: 136, kind: 'question', box: [35, 10, 745, 485] },
      answer: '\\(A = \\frac{mg\\sin\\theta\\cos\\theta}{M + m\\sin^2\\theta},\\; a = \\frac{(M+m)g\\sin\\theta}{M + m\\sin^2\\theta}\\)',
      solutionHtml: '<p>For wedge: \\(N\\sin\\theta = MA\\). For block (ground frame \\((a\\cos\\theta - A)\\hat{i} - a\\sin\\theta\\hat{j}\\)): \\(mg - N\\cos\\theta = ma\\sin\\theta\\) and \\(N\\sin\\theta = m(a\\cos\\theta - A)\\). Solving these 3 equations gives \\(A = \\frac{mg\\sin\\theta\\cos\\theta}{M + m\\sin^2\\theta}\\) and \\(a = \\frac{(M+m)g\\sin\\theta}{M + m\\sin^2\\theta}\\).</p>'
    },
    {
      qNo: 42,
      tag: 'Q.',
      questionHtml: '<p>A \\(10\\text{ kg}\\) block rests on a rough horizontal floor (\\(\\mu_s = 0.4,\\; \\mu_k = 0.3\\)) and is pulled by horizontal force \\(F\\). Find acceleration \\(a\\) and friction \\(f\\) for: (a) \\(F=10\\text{ N}\\), (b) \\(20\\text{ N}\\), (c) \\(35\\text{ N}\\), (d) \\(39.99\\text{ N}\\), (e) \\(40.01\\text{ N}\\), (f) \\(50\\text{ N}\\).</p>',
      diagram: { caption: 'Static to Kinetic Friction Transition Cases (Book p. 101)', page: 137, kind: 'question', box: [10, 10, 740, 480] },
      answer: '(a) \\(0, 10\\text{ N}\\); (b) \\(0, 20\\text{ N}\\); (c) \\(0, 35\\text{ N}\\); (d) \\(0, 39.99\\text{ N}\\); (e) \\(1.001\\text{ m/s}^2, 30\\text{ N}\\); (f) \\(2\\text{ m/s}^2, 30\\text{ N}\\)',
      solutionHtml: '<p>\\((f_s)_{\\max} = 0.4 \\times 100 = 40\\text{ N}\\), \\(f_k = 0.3 \\times 100 = 30\\text{ N}\\). Up to \\(F = 40\\text{ N}\\), block stays at rest and \\(f_s = F\\). Above \\(40\\text{ N}\\): (e) \\(a = \\frac{40.01 - 30}{10} = 1.001\\text{ m/s}^2\\); (f) \\(a = \\frac{50-30}{10} = 2\\text{ m/s}^2\\) with \\(f_k = 30\\text{ N}\\).</p>'
    },
    {
      qNo: 43,
      tag: 'Q.',
      questionHtml: '<p>A \\(10\\text{ kg}\\) block on a rough horizontal floor (\\(\\mu = 0.1\\)) is pressed down by \\(100\\text{ N}\\), pulled left by \\(F_1\\) and right by \\(F_2\\). Find friction in Case I (\\(F_1=0,\\; F_2=5, 15, 25\\text{ N}\\)) and Case II (\\(F_1=20,\\; F_2=10, 20, 42, 50\\text{ N}\\)).</p>',
      diagram: { caption: 'Opposing Horizontal Forces with Friction (Book p. 101)', page: 137, kind: 'question', box: [740, 10, 975, 480] },
      solutionDiagram: { caption: 'Case I & II Friction Solution (Book p. 101 Top Right)', page: 137, kind: 'solution', box: [10, 495, 515, 985] },
      answer: 'Case I: \\(5, 15, 20\\text{ N}\\) left; Case II: \\(10\\text{ N}\\) right, \\(0\\), \\(20\\text{ N}\\) left, \\(20\\text{ N}\\) left',
      solutionHtml: '<p>\\(N = 100 + 100 = 200\\text{ N} \\implies f_{\\max} = 0.1 \\times 200 = 20\\text{ N}\\). Whenever \\(|F_2 - F_1| \\le 20\\text{ N}\\), block stays stationary and \\(f = |F_2 - F_1|\\) opposing the net push; otherwise \\(f_k = 20\\text{ N}\\).</p>'
    },
    {
      qNo: 44,
      tag: 'Q.',
      questionHtml: '<p>A force \\(F\\) is applied on a \\(10\\text{ kg}\\) block at \\(37^\\circ\\) above horizontal (\\(\\mu_s = 0.3,\\; \\mu_k = 0.2\\)). Find friction and acceleration if: (i) \\(F = 10\\text{ N}\\), (ii) \\(F = 50\\text{ N}\\).</p>',
      diagram: { caption: 'Oblique Pulling Force on Rough Surface (Book p. 101)', page: 137, kind: 'question', box: [515, 495, 975, 985] },
      answer: '(i) \\(f_s = 8\\text{ N},\\; a = 0\\); (ii) \\(f_k = 14\\text{ N},\\; a = 2.6\\text{ m/s}^2\\)',
      solutionHtml: '<p><strong>(i)</strong> \\(N = 100 - 10\\sin 37^\\circ = 94\\text{ N} \\implies f_{s,\\max} = 28.2\\text{ N}\\). Horizontal pull \\(10\\cos 37^\\circ = 8\\text{ N} < 28.2\\text{ N} \\implies a = 0,\\; f_s = 8\\text{ N}\\).</p><p><strong>(ii)</strong> \\(N = 100 - 50\\sin 37^\\circ = 70\\text{ N} \\implies f_{s,\\max} = 21\\text{ N}\\). Pull \\(40\\text{ N} > 21\\text{ N}\\), so block slides with \\(f_k = 0.2 \\times 70 = 14\\text{ N}\\) and \\(a = \\frac{40 - 14}{10} = 2.6\\text{ m/s}^2\\).</p>'
    },
    {
      qNo: 45,
      tag: 'Q.',
      questionHtml: '<p>(1) Find acceleration of a \\(10\\text{ kg}\\) block (\\(\\mu = 0.2\\)) pushed down-right by \\(F = 100\\text{ N}\\) at \\(37^\\circ\\) below horizontal. (2) Find minimum hanging mass \\(m\\) connected over a pulley at \\(37^\\circ\\) above horizontal so that the \\(10\\text{ kg}\\) block (\\(\\mu = 0.1\\)) just moves.</p>',
      diagram: { caption: 'Oblique Push & Inclined Pulley Minimum Mass (Book p. 102)', page: 138, kind: 'question', box: [475, 10, 975, 485] },
      answer: '(1) \\(a = 4.8\\text{ m/s}^2\\); (2) \\(m = \\frac{5}{4.3}\\text{ kg} \\approx 1.16\\text{ kg}\\)',
      solutionHtml: '<p><strong>(1)</strong> \\(N = 100 + 100\\sin 37^\\circ = 160\\text{ N}\\), \\(f_k = 0.2 \\times 160 = 32\\text{ N}\\), \\(F\\cos 37^\\circ = 80\\text{ N} \\implies a = \\frac{80 - 32}{10} = 4.8\\text{ m/s}^2\\).</p><p><strong>(2)</strong> \\(T = mg\\). Just to move: \\(T\\cos 37^\\circ = \\mu(100 - T\\sin 37^\\circ) \\implies mg(4/5) = 10 - 0.1\\,mg(3/5) \\implies 10m(\\frac{4.3}{5}) = 10 \\implies m = \\frac{5}{4.3}\\text{ kg}\\).</p>'
    },
    {
      qNo: 46,
      tag: 'Q.',
      questionHtml: '<p>A \\(10\\text{ kg}\\) block on a rough horizontal table (\\(\\mu_s = 0.4,\\; \\mu_k = 0.3\\)) is attached over a pulley to a hanging mass of: (i) \\(2\\text{ kg}\\); (ii) \\(5\\text{ kg}\\). Find acceleration and friction in each case.</p>',
      diagram: { caption: 'Table-Pulley Friction Systems (Book p. 102)', page: 138, kind: 'question', box: [290, 495, 975, 985] },
      answer: '(i) \\(a = 0,\\; f_s = 20\\text{ N},\\; T = 20\\text{ N}\\); (ii) \\(a = 4/3\\text{ m/s}^2,\\; f_k = 30\\text{ N},\\; T = 130/3\\text{ N}\\)',
      solutionHtml: '<p>\\(f_{s,\\max} = 40\\text{ N},\\; f_k = 30\\text{ N}\\). <strong>(i)</strong> Pull \\(20\\text{ N} < 40\\text{ N} \\implies a=0,\\; f_s = T = 20\\text{ N}\\). <strong>(ii)</strong> Pull \\(50\\text{ N} > 40\\text{ N} \\implies a = \\frac{50-30}{10+5} = \\frac{4}{3}\\text{ m/s}^2\\), \\(T = 50 - 5(4/3) = \\frac{130}{3}\\text{ N}\\).</p>'
    },
    {
      qNo: 47,
      tag: 'Q.',
      questionHtml: '<p>Solve all 4 pulley-friction problems on Book p. 103: (1) \\(10\\text{ kg}\\) on table (\\(\\mu_s=0.7,\\; \\mu_k=0.5\\)) pulled left by \\(F_0=40\\text{ N}\\) and right by \\(10\\text{ kg}\\) hanging; (2) \\(10\\text{ kg}\\) on table (\\(\\mu_s=0.6,\\; \\mu_k=0.4\\)) with \\(10\\text{ kg}\\) left hanging &amp; \\(20\\text{ kg}\\) right hanging; (3) \\(10\\text{ kg}\\) on \\(37^\\circ\\) incline (\\(\\mu_s=0.5,\\; \\mu_k=0.4\\)) + \\(12\\text{ kg}\\) hanging; (4) Same with \\(\\mu_s=0.6,\\; \\mu_k=0.5\\) + \\(11\\text{ kg}\\) hanging.</p>',
      diagram: { caption: 'Pulley-Incline & Table Friction Set (Book p. 103)', page: 139, kind: 'question', box: [10, 10, 975, 985] },
      answer: '(1) \\(a=0,\\, f_s=60\\text{ N}\\); (2) \\(a=1.5\\text{ m/s}^2\\); (3) \\(a=14/11\\text{ m/s}^2\\); (4) \\(a=10/21\\text{ m/s}^2\\)',
      solutionHtml: '<ul><li><strong>(1)</strong> Net pull \\(100 - 40 = 60\\text{ N} < f_{s,\\max}=70\\text{ N} \\implies a = 0,\\; f_s = 60\\text{ N}\\).</li><li><strong>(2)</strong> \\(a = \\frac{200 - 100 - 40}{10 + 10 + 20} = \\frac{3}{2}\\text{ m/s}^2\\).</li><li><strong>(3)</strong> \\(f_k = 0.4(80) = 32\\text{ N} \\implies a = \\frac{120 - 60 - 32}{10 + 12} = \\frac{28}{22} = \\frac{14}{11}\\text{ m/s}^2\\).</li><li><strong>(4)</strong> \\(f_{s,\\max}=48,\\; f_k=40\\text{ N} \\implies a = \\frac{110 - 60 - 40}{10 + 11} = \\frac{10}{21}\\text{ m/s}^2\\).</li></ul>'
    },
    {
      qNo: 48,
      tag: 'Q.',
      questionHtml: '<p>A \\(10\\text{ kg}\\) block is pressed against a vertical rough wall (\\(\\mu = 0.5\\)) by horizontal force \\(F\\). Find: (a) minimum value of \\(F\\) so the block does not fall; (b) maximum value of \\(F\\) for which the block will fall.</p>',
      diagram: { caption: 'Block Pressed Against Vertical Wall (Book pp. 103–104)', page: 140, kind: 'question', box: [10, 10, 495, 480] },
      answer: '(a) \\(F_{\\min} = 200\\text{ N}\\); (b) \\(F < 200\\text{ N}\\) (limiting value \\(200\\text{ N}\\))',
      solutionHtml: '<p>Normal \\(N = F\\). Not to fall: \\(mg \\le \\mu_s N \\implies 100 \\le 0.5F \\implies F \\ge 200\\text{ N}\\), so \\(F_{\\min} = 200\\text{ N}\\). For any \\(F < 200\\text{ N}\\) (e.g. \\(199.999\\dots\\)), the block slides down.</p>'
    },
    {
      qNo: 49,
      tag: 'Q.',
      questionHtml: '<p>Determine the magnitude of frictional force and acceleration of the block pressed against a vertical wall (\\(\\mu_s = 0.4,\\; \\mu_k = 0.3,\\; g = 10\\text{ m/s}^2\\)): Case I (\\(5\\text{ kg},\\; 100\\text{ N}\\) horizontal); Case II (\\(5\\text{ kg},\\; 500\\text{ N}\\) horizontal); Case III (\\(12\\text{ kg},\\; 500\\text{ N}\\) at \\(37^\\circ\\) upward towards wall).</p>',
      diagram: { caption: 'Three Vertical Wall Friction Cases (Book p. 104)', page: 140, kind: 'question', box: [500, 10, 965, 985] },
      answer: 'Case I: \\(f_k=30\\text{ N},\\; a=4\\text{ m/s}^2\\) down; Case II: \\(f_s=50\\text{ N},\\; a=0\\); Case III: \\(f_k=120\\text{ N},\\; a=5\\text{ m/s}^2\\) up',
      solutionHtml: '<ul><li><strong>Case I:</strong> \\(N=100\\text{ N},\\; f_{\\max}=40\\text{ N} < mg=50\\text{ N}\\). Slips down: \\(f_k=30\\text{ N},\\; a = \\frac{50-30}{5} = 4\\text{ m/s}^2\\) down.</li><li><strong>Case II:</strong> \\(N=500\\text{ N},\\; f_{\\max}=200\\text{ N} > 50\\text{ N} \\implies a = 0,\\; f_s = 50\\text{ N}\\).</li><li><strong>Case III:</strong> \\(N = 500\\cos 37^\\circ = 400\\text{ N},\\; f_{\\max}=160\\text{ N},\\; f_k = 120\\text{ N}\\). Net upward drive \\(= 500\\sin 37^\\circ - 120 = 300 - 120 = 180\\text{ N} > 160\\text{ N}\\). Slips up: \\(a = \\frac{180 - 120}{12} = 5\\text{ m/s}^2\\) up, \\(f_k = 120\\text{ N}\\).</li></ul>'
    },
    {
      qNo: 50,
      tag: 'Q.',
      questionHtml: '<p>A block of mass \\(m\\) rests against the front vertical wall (friction coefficient \\(\\mu\\)) of an L-shaped trolley moving rightward with acceleration \\(a\\). Find (a) min \\(a\\) so block does not fall, and (b) max \\(a\\) so block falls.</p>',
      diagram: { caption: 'Block Against Accelerating Trolley Front Wall (Book p. 105)', page: 141, kind: 'question', box: [10, 10, 610, 480] },
      answer: '\\(a = \\frac{g}{\\mu}\\) for both boundary cases',
      solutionHtml: '<p>In trolley frame, pseudo force \\(ma\\) pushes block into wall, so \\(N = ma\\). For block not to fall: \\(mg \\le \\mu N = \\mu ma \\implies a \\ge \\frac{g}{\\mu}\\). Hence critical value for both (a) and (b) is \\(g/\\mu\\).</p>'
    },
    {
      qNo: 51,
      tag: 'Q.',
      questionHtml: '<p>(1) A \\(10\\text{ kg}\\) block moves on a rough floor (\\(\\mu = 0.4\\)) with initial speed \\(20\\text{ m/s}\\); find stopping distance. (2) A block is projected up a \\(37^\\circ\\) rough incline (\\(\\mu = 0.5\\)) with speed \\(50\\text{ m/s}\\); find distance travelled before coming to rest.</p>',
      diagram: { caption: 'Stopping Distance on Floor & Rough Incline (Book pp. 106–107)', page: 142, kind: 'question', box: [450, 495, 970, 985] },
      answer: '(1) \\(x = 50\\text{ m}\\); (2) \\(x = 125\\text{ m}\\)',
      solutionHtml: '<p><strong>(1)</strong> \\(a = \\mu g = 4\\text{ m/s}^2 \\implies 0 = 20^2 - 2(4)x \\implies x = 50\\text{ m}\\).</p><p><strong>(2)</strong> \\(a = g\\sin 37^\\circ + \\mu g\\cos 37^\\circ = 6 + 0.5(8) = 10\\text{ m/s}^2 \\implies 0 = 50^2 - 2(10)x \\implies x = 125\\text{ m}\\).</p>'
    },
    {
      qNo: 52,
      tag: 'PYQ',
      syllabusTag: 'JEE Main PYQ',
      questionHtml: '<p>As shown in the figure, a block of mass \\(\\sqrt{3}\\text{ kg}\\) is kept on a horizontal rough surface of coefficient of friction \\(\\frac{1}{3\\sqrt{3}}\\). A critical force \\(F\\) is applied on the vertical face at angle \\(60^\\circ\\) above horizontal (pushing down-left) such that it does not move. The value of force \\(F\\) will be? [\\(g = 10\\text{ m/s}^2\\)]</p>',
      diagram: { caption: 'JEE Main PYQ: Pushing Force at 60° on √3 kg Block (Book p. 107)', page: 143, kind: 'question', box: [250, 10, 980, 485] },
      answer: '\\(F = 10\\text{ N}\\)',
      solutionHtml: '<p>Vertical equilibrium: \\(N = mg + F\\sin 60^\\circ\\). Limiting horizontal equilibrium: \\(F\\cos 60^\\circ = \\mu(mg + F\\sin 60^\\circ) \\implies F = \\frac{\\mu mg}{\\cos 60^\\circ - \\mu\\sin 60^\\circ} = \\frac{\\frac{1}{3\\sqrt{3}}(\\sqrt{3})(10)}{\\frac{1}{2} - \\frac{1}{3\\sqrt{3}}\\cdot\\frac{\\sqrt{3}}{2}} = \\frac{10/3}{1/3} = 10\\text{ N}\\).</p>'
    },
    {
      qNo: 53,
      tag: 'PYQ',
      syllabusTag: 'JEE Main PYQ',
      questionHtml: '<p>A uniform chain of \\(6\\text{ m}\\) length is placed on a table such that a part of its length hangs over the edge. The system is at rest and \\(\\mu_s = 0.5\\). The maximum length of the chain hanging from the table is _____ m.</p>',
      diagram: { caption: 'JEE Main PYQ: Hanging Chain on Rough Table (Book p. 107)', page: 143, kind: 'question', box: [10, 495, 625, 985] },
      answer: '\\(2\\text{ m}\\)',
      solutionHtml: '<p>For hanging length \\(x\\): \\(\\lambda x g = \\mu_s \\lambda (L - x) g \\implies x = 0.5(6 - x) \\implies 1.5x = 3 \\implies x = 2\\text{ m}\\).</p>'
    },
    {
      qNo: 54,
      tag: 'PYQ',
      syllabusTag: 'JEE Main PYQ',
      questionHtml: '<p>A body of mass \\(1\\text{ kg}\\) rests on a horizontal floor with \\(\\mu_s = \\frac{1}{\\sqrt{3}}\\). Find the minimum possible force \\(F\\) (in N) required to make the body move. [Take \\(g = 10\\text{ m/s}^2\\)]</p>',
      diagram: { caption: 'JEE Main PYQ: Minimum Pull Force (Book p. 107)', page: 143, kind: 'question', box: [630, 495, 980, 985] },
      answer: '\\(5\\text{ N}\\)',
      solutionHtml: '<p>\\(F_{\\min} = \\frac{\\mu_s mg}{\\sqrt{1 + \\mu_s^2}} = \\frac{(1/\\sqrt{3})(10)}{\\sqrt{1 + 1/3}} = \\frac{10/\\sqrt{3}}{2/\\sqrt{3}} = 5\\text{ N}\\).</p>'
    },
    {
      qNo: 55,
      tag: 'PYQ',
      syllabusTag: 'JEE Main PYQ',
      questionHtml: '<p>A parabolic bowl has vertical cross-section \\(y = x^2 / 4\\). If \\(\\mu = 0.5\\), the maximum height above the ground at which a block can be placed without slipping is:</p>',
      diagram: { caption: 'Block in Parabolic Bowl y = x²/4 (Book p. 108)', page: 144, kind: 'question', box: [10, 10, 385, 485] },
      answer: '\\(y = 1/4\\text{ m} = 0.25\\text{ m}\\)',
      solutionHtml: '<p>At slip limit: \\(\\tan\\theta = \\frac{dy}{dx} = \\mu \\implies \\frac{2x}{4} = 0.5 \\implies x = 1\\text{ m}\\), so \\(y = \\frac{1^2}{4} = \\frac{1}{4}\\text{ m}\\).</p>'
    },
    {
      qNo: 56,
      tag: 'PYQ',
      syllabusTag: 'JEE Main PYQ',
      questionHtml: '<p>Consider a block kept on a \\(45^\\circ\\) rough inclined plane. If the force \\(F_1\\) required to just push it up the incline is \\(2\\) times the force \\(F_2\\) required to just prevent it from sliding down, find the coefficient of friction \\(\\mu\\).</p>',
      diagram: { caption: 'Push Up vs Hold Down on 45° Incline (Book p. 108)', page: 144, kind: 'question', box: [390, 10, 965, 485] },
      answer: '\\(\\mu = 1/3 = 0.33\\)',
      solutionHtml: '<p>\\(F_1 = \\frac{mg}{\\sqrt{2}}(1 + \\mu)\\), \\(F_2 = \\frac{mg}{\\sqrt{2}}(1 - \\mu)\\). Given \\(F_1 = 2F_2 \\implies 1 + \\mu = 2(1 - \\mu) \\implies 3\\mu = 1 \\implies \\mu = 1/3\\).</p>'
    },
    {
      qNo: 57,
      tag: 'PYQ',
      syllabusTag: 'JEE Main PYQ',
      questionHtml: '<p>The time taken by an object to slide down a \\(45^\\circ\\) rough inclined plane is \\(n\\) times as long as it takes to slide down a smooth \\(45^\\circ\\) inclined plane of the same length. Find the coefficient of kinetic friction \\(\\mu_k\\).</p>',
      diagram: { caption: 'Smooth vs Rough Incline Slide Time (Book p. 108)', page: 144, kind: 'question', box: [200, 495, 650, 985] },
      answer: '\\(\\mu_k = 1 - \\frac{1}{n^2}\\)',
      solutionHtml: '<p>Equal distance gives \\(a_1 t_1^2 = a_2 t_2^2 \\implies (g\\sin 45^\\circ)t_1^2 = g(\\sin 45^\\circ - \\mu_k\\cos 45^\\circ)n^2 t_1^2 \\implies 1 = (1 - \\mu_k)n^2 \\implies \\mu_k = 1 - \\frac{1}{n^2}\\).</p>'
    },
    {
      qNo: 58,
      tag: 'PYQ',
      syllabusTag: 'JEE Main PYQ',
      questionHtml: '<p>A block of mass \\(M\\) slides down on a rough inclined plane (angle \\(\\theta\\)) with constant velocity. What is the magnitude of the total contact force exerted by the incline on the block?</p>',
      diagram: { caption: 'Contact Force During Constant Velocity Slide (Book pp. 108–109)', page: 145, kind: 'question', box: [10, 10, 175, 480] },
      answer: '\\(R = Mg\\)',
      solutionHtml: '<p>Since velocity is constant (\\(a = 0\\)), net contact force \\(\\vec{R} = \\vec{N} + \\vec{f}\\) must completely balance weight \\(M\\vec{g}\\). Numerically, \\(R = \\sqrt{(Mg\\cos\\theta)^2 + (Mg\\sin\\theta)^2} = Mg\\).</p>'
    },
    {
      qNo: 59,
      tag: 'PYQ',
      syllabusTag: 'JEE Main PYQ',
      questionHtml: '<p>A body of mass \\(m\\) is launched up on a rough inclined plane making \\(30^\\circ\\) with horizontal. If the time of ascent is half of the time of descent and \\(\\mu = \\frac{\\sqrt{x}}{5}\\), find the value of \\(x\\).</p>',
      diagram: { caption: 'Ascent vs Descent Time on Rough 30° Incline (Book p. 109)', page: 145, kind: 'question', box: [180, 10, 685, 480] },
      answer: '\\(x = 3\\)',
      solutionHtml: '<p>\\(t_a = \\sqrt{\\frac{2l}{g(\\sin\\theta+\\mu\\cos\\theta)}},\\; t_d = \\sqrt{\\frac{2l}{g(\\sin\\theta-\\mu\\cos\\theta)}}\\). Given \\(t_a = \\frac{1}{2}t_d \\implies \\sin\\theta + \\mu\\cos\\theta = 4(\\sin\\theta - \\mu\\cos\\theta) \\implies \\mu = \\frac{3}{5}\\tan 30^\\circ = \\frac{\\sqrt{3}}{5} \\implies x = 3\\).</p>'
    },
    {
      qNo: 60,
      tag: 'Q.',
      questionHtml: '<p>Two blocks \\(m_1 = 1\\text{ kg}\\) (lower, \\(\\mu_1 = 0.5\\)) and \\(m_2 = 2\\text{ kg}\\) (upper, \\(\\mu_2 = 0.2\\)) are placed in contact on a \\(37^\\circ\\) rough inclined plane. Find the acceleration of the blocks and the contact force \\(N\\) between them.</p>',
      diagram: { caption: 'Two Touching Blocks on Rough 37° Incline (Book pp. 109–110)', page: 145, kind: 'question', box: [685, 495, 975, 985] },
      solutionDiagram: { caption: 'Two Blocks on 37° Incline FBD & Solution (Book p. 110)', page: 146, kind: 'solution', box: [10, 10, 465, 485] },
      answer: '\\(a = 3.6\\text{ m/s}^2,\\; N = 1.6\\text{ N}\\)',
      solutionHtml: '<p>Since \\(\\mu_1 > \\mu_2\\), both move together: \\(f_1 = 0.5(10)(0.8) = 4\\text{ N}\\), \\(f_2 = 0.2(20)(0.8) = 3.2\\text{ N}\\). Common \\(a = \\frac{3g\\sin 37^\\circ - (4 + 3.2)}{3} = \\frac{18 - 7.2}{3} = 3.6\\text{ m/s}^2\\). For \\(1\\text{ kg}\\) block: \\(g\\sin 37^\\circ + N - 4 = 1(3.6) \\implies N = 3.6 + 4 - 6 = 1.6\\text{ N}\\).</p>'
    },
    {
      qNo: 61,
      tag: 'Q.',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: '<p>All surfaces are smooth. A block of mass \\(m\\) slides on a prism of mass \\(M\\) (angle \\(\\alpha\\)), which slides backward on a smooth floor. Find the acceleration \\(a\\) of the smaller block relative to the prism and \\(a_0\\) of the prism.</p>',
      diagram: { caption: 'Adv: Prism & Block on Smooth Floor (Book p. 110)', page: 146, kind: 'question', box: [470, 10, 975, 485] },
      answer: '\\(a_0 = \\frac{mg\\sin\\alpha\\cos\\alpha}{M + m\\sin^2\\alpha},\\; a = \\frac{(M+m)g\\sin\\alpha}{M + m\\sin^2\\alpha}\\)',
      solutionHtml: '<p>In prism frame (pseudo force \\(ma_0\\)): along incline \\(mg\\sin\\alpha + ma_0\\cos\\alpha = ma\\), normal to incline \\(N + ma_0\\sin\\alpha = mg\\cos\\alpha\\). For prism: \\(N\\sin\\alpha = Ma_0\\). Solving gives \\(a_0 = \\frac{mg\\sin\\alpha\\cos\\alpha}{M+m\\sin^2\\alpha}\\) and \\(a = \\frac{(M+m)g\\sin\\alpha}{M+m\\sin^2\\alpha}\\).</p>'
    },
    {
      qNo: 62,
      tag: 'Q.',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: '<p>What is the minimum horizontal acceleration \\(a_{\\min}\\) with which bar \\(A\\) should be shifted so that two equal blocks \\(1\\) and \\(2\\) (each of mass \\(m\\), connected over a smooth massless pulley, coefficient of friction \\(\\mu\\) with bar \\(A\\)) stay stationary relative to bar \\(A\\)?</p>',
      diagram: { caption: 'Adv: Two Equal Blocks on Accelerating Bar A (Book p. 110)', page: 146, kind: 'question', box: [255, 495, 980, 985] },
      answer: '\\(a_{\\min} = g\\left(\\frac{1 - \\mu}{1 + \\mu}\\right)\\)',
      solutionHtml: '<p>In frame of bar \\(A\\) accelerating right at \\(a\\): for block \\(1\\), \\(T = ma + \\mu mg\\); for block \\(2\\), \\(N = ma\\) and \\(mg - T - \\mu N = 0 \\implies mg = (ma + \\mu mg) + \\mu ma \\implies a_{\\min} = g\\left(\\frac{1 - \\mu}{1 + \\mu}\\right)\\).</p>'
    },
    {
      qNo: 63,
      tag: 'Q.',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: '<p>A plank of mass \\(M\\) is held at an angle \\(\\alpha\\) to the horizontal on two smooth fixed supports \\(A\\) and \\(B\\). With what acceleration and direction must a man of mass \\(m\\) run on the plank so that the plank does not move?</p>',
      diagram: { caption: 'Adv: Man Running on Tilted Plank (Book p. 111)', page: 147, kind: 'question', box: [10, 10, 965, 485] },
      answer: '\\(a = g\\sin\\alpha\\left(1 + \\frac{M}{m}\\right)\\) down the incline',
      solutionHtml: '<p>To keep plank stationary: friction on plank up the incline \\(f = Mg\\sin\\alpha\\). By reaction, friction on man acts down the incline: \\(mg\\sin\\alpha + f = ma \\implies a = g\\sin\\alpha\\left(1 + \\frac{M}{m}\\right)\\) down the incline (or apply NLM directly to man+plank system!).</p>'
    },
    {
      qNo: 64,
      tag: 'Q.',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: '<p>A rod of mass \\(M\\) (length \\(l\\)) and a ball of mass \\(m\\) (\\(M > m\\)) hang from a light string over an ideal pulley; the ball initially sits opposite the lower end of the rod and slides along the thread with friction. After release, it reaches the upper end of the rod in \\(t\\) seconds. Find the friction force \\(f\\) between the ball and thread.</p>',
      diagram: { caption: 'Adv: Ball Sliding Along Thread Opposite Rod (Book pp. 111–112)', page: 147, kind: 'question', box: [10, 495, 975, 985] },
      answer: '\\(f = \\frac{2lMm}{(M - m)t^2}\\)',
      solutionHtml: '<p>String tension \\(T = f\\). Downward accelerations: \\(a_1 = \\frac{mg-f}{m}\\) (ball) and \\(a_2 = \\frac{Mg-f}{M}\\) (rod). Relative acceleration \\(a_{\\text{rel}} = a_2 - a_1 = f\\left(\\frac{1}{m} - \\frac{1}{M}\\right)\\). Since \\(l = \\frac{1}{2}a_{\\text{rel}}t^2 \\implies f = \\frac{2lMm}{(M-m)t^2}\\).</p>'
    },
    {
      qNo: 65,
      tag: 'Q.',
      syllabusTag: 'JEE Advanced Focus',
      questionHtml: '<p>(1) Smooth blocks \\(A, B, C\\) of equal mass \\(m\\) rest against floor \\(F\\) and vertical wall \\(W\\) (wedge angle \\(\\theta\\)). Find all contact forces \\(N_{AB}, N_{BC}, N_{WC}, N_{FC}\\) after release. (2) Repeat to find accelerations \\(a_A, a_B, a_C\\) if the wall \\(W\\) is removed so all three blocks move freely on the smooth floor.</p>',
      diagram: { caption: 'Adv: 3-Block Wedge With Wall & Without Wall (Book pp. 112–113)', page: 148, kind: 'question', box: [100, 10, 975, 985] },
      solutionDiagram: { caption: 'Free 3-Block Solution (Book p. 113 Top Left)', page: 149, kind: 'solution', box: [10, 10, 470, 480] },
      answer: '(1) \\(N_{AB}=\\frac{mg\\cos^2\\theta}{1+\\sin^2\\theta},\\; N_{BC}=\\frac{2mg\\cos\\theta}{1+\\sin^2\\theta},\\; N_{WC}=\\frac{2mg\\sin\\theta\\cos\\theta}{1+\\sin^2\\theta},\\; N_{FC}=\\frac{mg(2+\\cos^2\\theta)}{1+\\sin^2\\theta}\\); (2) \\(a_A=\\frac{4g\\sin^2\\theta}{1+3\\sin^2\\theta},\\; a_C=\\frac{2g\\sin\\theta\\cos\\theta}{1+3\\sin^2\\theta},\\; a_{B,\\text{gnd}}=\\frac{2g\\sin\\theta}{\\sqrt{1+3\\sin^2\\theta}}\\)',
      solutionHtml: '<p><strong>(1) With wall:</strong> \\(mg - N_{AB} = ma_A\\), \\(mg\\sin\\theta + N_{AB}\\sin\\theta = ma_B\\), and \\(a_A = a_B\\sin\\theta\\) yield \\(N_{AB} = \\frac{mg\\cos^2\\theta}{1+\\sin^2\\theta}\\). Then \\(N_{BC} = (mg + N_{AB})\\cos\\theta = \\frac{2mg\\cos\\theta}{1+\\sin^2\\theta}\\), \\(N_{WC} = N_{BC}\\sin\\theta\\), and \\(N_{FC} = mg + N_{BC}\\cos\\theta\\).</p><p><strong>(2) Without wall:</strong> Solving the 5 coupled equations (including \\(N_{BC}\\sin\\theta = ma_C\\)) gives \\(a_A = \\frac{4g\\sin^2\\theta}{1+3\\sin^2\\theta}\\), \\(a_{B/C} = \\frac{4g\\sin\\theta}{1+3\\sin^2\\theta}\\), \\(a_C = \\frac{2g\\sin\\theta\\cos\\theta}{1+3\\sin^2\\theta}\\), and net ground acceleration of \\(B\\) is \\(\\frac{2g\\sin\\theta}{\\sqrt{1+3\\sin^2\\theta}}\\).</p>'
    },
    {
      qNo: 66,
      tag: 'Q.',
      questionHtml: '<p>Two identical blocks \\(A\\) and \\(B\\) (each mass \\(m\\)) hang vertically in equilibrium from ceiling via two identical springs (upper spring 1, lower spring 2). Find the instantaneous acceleration of each block just after: (a) lower spring 2 is cut; (b) upper spring 1 is cut at \\(t=0\\).</p>',
      diagram: { caption: 'Spring Cutting Acceleration of Stacked Masses (Book p. 113)', page: 149, kind: 'question', box: [185, 495, 860, 985] },
      answer: '(a) \\(a_A = g\\) up, \\(a_B = g\\) down; (b) \\(a_A = 2g\\) down, \\(a_B = 0\\)',
      solutionHtml: '<p>Initially \\((F_{\\text{sp}})_2 = mg\\) and \\((F_{\\text{sp}})_1 = 2mg\\). <strong>(a)</strong> Lower spring cut \\(\\implies (F_{\\text{sp}})_2 \\to 0\\) so \\(a_B = g\\) down, while \\((F_{\\text{sp}})_1 = 2mg\\) remains unchanged: \\(a_A = \\frac{2mg - mg}{m} = g\\) upward. <strong>(b)</strong> Upper spring cut \\(\\implies (F_{\\text{sp}})_1 \\to 0\\) while \\((F_{\\text{sp}})_2 = mg\\) persists: \\(a_A = \\frac{mg + mg}{m} = 2g\\) downward, and \\(a_B = 0\\).</p>'
    },
    {
      qNo: 67,
      tag: 'Q.',
      questionHtml: '<p>Two-block horizontal friction problems (smooth ground unless stated): Find \\(F_{\\max}\\) so that both blocks move together without slipping for: (1) \\(m_1\\) on \\(m_2\\) (friction \\(\\mu\\) between), \\(F\\) on \\(m_2\\); (2) \\(10\\text{ kg}\\) on \\(20\\text{ kg}\\) (\\(\\mu=0.4\\)), \\(F\\) on \\(20\\text{ kg}\\); (3) \\(10\\text{ kg}\\) on \\(20\\text{ kg}\\) (\\(\\mu=0.4\\)), \\(F\\) on \\(10\\text{ kg}\\); (4) \\(m_1\\) on \\(m_2\\) (\\(\\mu\\)), \\(F\\) on \\(m_1\\); (5) \\(10\\text{ kg}\\) on \\(20\\text{ kg}\\) with \\(\\mu_1=0.8\\) between and \\(\\mu_2=0.2\\) on ground, \\(F\\) on \\(20\\text{ kg}\\).</p>',
      diagram: { caption: 'Two-Block Horizontal Friction Master Set (Book p. 114)', page: 150, kind: 'question', box: [10, 10, 975, 985] },
      answer: '(1) \\((m_1+m_2)\\mu g\\); (2) \\(120\\text{ N}\\); (3) \\(60\\text{ N}\\); (4) \\((m_1+m_2)\\frac{\\mu m_1 g}{m_2}\\); (5) \\(F_{\\max}=300\\text{ N}\\) (rest for \\(F\\le 60\\), together for \\(60<F\\le 300\\))',
      solutionHtml: '<ul><li><strong>(1)</strong> \\(a_{\\max} = \\mu g \\implies F_{\\max} = (m_1+m_2)\\mu g\\).</li><li><strong>(2)</strong> \\((a_A)_{\\max} = 0.4(100)/10 = 4 \\implies F_{\\max} = 30 \\times 4 = 120\\text{ N}\\).</li><li><strong>(3)</strong> \\((a_B)_{\\max} = 0.4(100)/20 = 2 \\implies F_{\\max} = 30 \\times 2 = 60\\text{ N}\\).</li><li><strong>(4)</strong> \\((a_2)_{\\max} = \\frac{\\mu m_1 g}{m_2} \\implies F_{\\max} = (m_1+m_2)\\frac{\\mu m_1 g}{m_2}\\).</li><li><strong>(5)</strong> Ground \\(f_2 = 0.2 \\times 300 = 60\\text{ N}\\); \\((a_1)_{\\max} = 0.8 \\times 10 = 8\\text{ m/s}^2\\). Thus \\(F_{\\max} - 60 = 30 \\times 8 \\implies F_{\\max} = 300\\text{ N}\\).</li></ul>'
    },
    {
      qNo: 68,
      tag: 'Q.',
      questionHtml: '<p>(1) For a \\(2\\text{ kg}\\) block on a \\(4\\text{ kg}\\) block (smooth ground, \\(f_{\\max} = 10\\text{ N}\\) between them, so \\(F_{\\max} = 30\\text{ N}\\) for moving together), find accelerations when horizontal force \\(F\\) acts on the \\(4\\text{ kg}\\) block: (i) \\(F = 18\\text{ N}\\), (ii) \\(F = 36\\text{ N}\\). (2) A \\(10\\text{ kg}\\) block (A) sits on a \\(20\\text{ kg}\\) block (B) on smooth ground with \\(\\mu = 0.5\\) between them; if \\(120\\text{ N}\\) pulls upper block A, find accelerations of A and B.</p>',
      diagram: { caption: 'Two-Block Slipping vs Moving Together Qs (Book p. 115)', page: 151, kind: 'question', box: [10, 10, 580, 985] },
      solutionDiagram: { caption: '2 kg on 4 kg FBD (Book p. 114 Bottom Right)', page: 150, kind: 'solution', box: [590, 495, 980, 985] },
      answer: '(1)(i) \\(a=3\\text{ m/s}^2\\); (1)(ii) \\(a_A=5\\text{ m/s}^2,\\; a_B=6.5\\text{ m/s}^2\\); (2) \\(a_A=7\\text{ m/s}^2,\\; a_B=2.5\\text{ m/s}^2\\)',
      solutionHtml: '<p><strong>(1)</strong> (i) \\(F=18 < 30\\): move together, \\(a = 18/6 = 3\\text{ m/s}^2\\). (ii) \\(F=36 > 30\\): move separately with \\(f=10\\text{ N}\\), so \\(a_A = 10/2 = 5\\text{ m/s}^2\\) and \\(a_B = \\frac{36-10}{4} = 6.5\\text{ m/s}^2\\).</p><p><strong>(2)</strong> \\(f_{\\max} = 0.5(100) = 50\\text{ N}\\). If together: \\(a=120/30=4\\), required \\(f = 20(4) = 80\\text{ N} > 50\\text{ N}\\) (slip!). Thus \\(f_k = 50\\text{ N}\\), \\(a_A = \\frac{120-50}{10} = 7\\text{ m/s}^2\\), \\(a_B = \\frac{50}{20} = 2.5\\text{ m/s}^2\\).</p>'
    }
  ],
  mnemonics: [
    {
      title: 'Why NLM Cannot Be Skipped (Chapter Warning)',
      trick: 'NLM is the backbone of all Physics',
      mapping: 'देख भाई इस chapter में Mains और Advance weightage ढूँढने की गलती मत करना—Mains में हर साल इससे सवाल आते हैं और पूरी mechanics व physics में यही chapter use होता है, इसे हल्के में न लें। Also do NOT blindly apply \\(F=ma\\) everywhere—in variable mass (like rockets), \\(\\vec{F}_{\\text{ext}} = d\\vec{p}/dt\\)!',
      pageRef: 109,
      memeDiagram: { caption: 'Saleem Sir Opening Warning on NLM (Book p. 73)', page: 109, kind: 'meme', box: [50, 15, 295, 470] }
    },
    {
      title: '#SKC — Newton’s 3rd Law & Meaning of FBD',
      trick: 'Same nature, simultaneous, different bodies; show only forces ON the body',
      mapping: 'अगर A ने B पर force \\(F\\) लगाया तो B भी A पर वापस \\(F\\) लगाएगा—same nature, at the same time, two different bodies। और FBD बनाने का मतलब है जिस body की FBD बना रहे हैं उस पर लगने वाले सारे external forces दिखाने हैं (वो दूसरों पर क्या लगा रही है इससे मतलब नहीं)।',
      pageRef: 110,
      memeDiagram: { caption: '#SKC: Newton’s 3rd Law & FBD Rule (Book p. 74)', page: 110, kind: 'meme', box: [10, 10, 230, 475] }
    },
    {
      title: '#SKC — Shortcut for Vertical String Tension & Equilibrium',
      trick: 'Hold the string, weigh everything hanging below; in equilibrium, X-Y balance',
      mapping: 'रस्सी को पकड़कर देखो नीचे कुल कितना mass लटका है—वही tension देता है! (और "Mall वाली रस्सी" मतलब mass वाली रस्सी)। If body is in equilibrium, draw FBD, break forces along X–Y axes, and equate ऊपर = नीचे, left = right (\\(\\sum F_x = 0, \\sum F_y = 0\\))—way more intuitive than Lami’s theorem!',
      pageRef: 111,
      memeDiagram: { caption: '#SKC: Equilibrium X-Y Balance Box (Book p. 76)', page: 112, kind: 'meme', box: [680, 10, 965, 480] }
    },
    {
      title: '#SKC — Pulley & System Acceleration Formula',
      trick: 'Net Driving Force / Total Mass',
      mapping: 'भाई जब भी normal, tension या spring force पूछे तो FBD बनाकर eqn लिखनी है (VVI)। और pulley systems में pattern पकड़ो: \\(a = \\frac{\\text{खींचने वाला force} - \\text{रोकने वाला force}}{\\text{Total mass}} = \\frac{\\text{Net driving force}}{\\text{Total mass}}\\)। किसी एक रस्सी में tension \\(T\\) मानकर बाकी सब में \\(T, 2T, 4T\\) लिख दो—हर तरीके से answer same आएगा!',
      pageRef: 120,
      memeDiagram: { caption: '#SKC: Driving Force / Total Mass Trick (Book p. 84)', page: 120, kind: 'meme', box: [500, 495, 760, 985] }
    },
    {
      title: '#SKC — Lift-Off Condition & Spring Cut Rule',
      trick: 'Lift off at N = 0 (F_min = mg); Spring length × k = constant',
      mapping: 'Block को जस्ट उठाने के लिए technically \\(F > mg\\) चाहिए, पर exam में answer \\(F_{\\min} = mg\\) देना है। और Spring में याद रखो: natural length से \\(x\\) खींचने/दबाने पर \\(kx\\) force लगता है, और same material काटने पर \\(k \\times l = \\text{constant}\\) रहता है; Series/Parallel के results resistance से उल्टे होते हैं!',
      pageRef: 123,
      memeDiagram: { caption: '#SKC: Lift-Off Minimum Force Box (Book p. 87)', page: 123, kind: 'meme', box: [350, 10, 585, 480] }
    },
    {
      title: '#SKC — Non-Inertial Frame (NIF) & g_eff Mantra',
      trick: 'Pseudo force is the ticket to enjoy accelerated frames',
      mapping: '1. Ground frame में pseudo force = 0। 2. Accelerated lift/car/wedge (NIF) पर बैठकर solve करना हो तो पहले block पर \\(\\vec{F}_{\\text{pseudo}} = -m\\vec{a}_{\\text{NIF}}\\) (observer के acc के opposite) लगाओ और फिर मजे से NLM लगाओ! Lift में दुनिया ही \\(g_{\\text{eff}} = g \\pm a\\) वाली बन जाती है। Remember: Tension एक real force है, हर frame में same रहेगा!',
      pageRef: 126,
      memeDiagram: { caption: '#SKC: NIF & Pseudo Force 5 Golden Rules (Book p. 90)', page: 126, kind: 'meme', box: [10, 495, 550, 985] }
    },
    {
      title: '#SKC — Rod, String & Wedge Constraint Seedhi Baat',
      trick: 'Resolve along string/rod or common normal and equate!',
      mapping: 'देख भाई सीधी बात no bakwas: (1) String/Rod constraint में block की actual velocity/acc को रस्सी/rod की तरफ तोड़कर बराबर कर दो। (2) Virtual Work: \\(\\sum \\vec{T}\\cdot\\vec{a} = 0\\) (जितने mass उतने terms, unknown acc ऊपर मान लो—negative आए तो नीचे समझ जाना; mass नहीं दिया तो tension नहीं पूछा होगा)। (3) Wedge constraint में दोनों बंदों का acc common normal की तरफ बराबर कर दो!',
      pageRef: 129,
      memeDiagram: { caption: '#SKC: Constraint No Bakwas Rule (Book p. 93)', page: 129, kind: 'meme', box: [680, 10, 860, 480] }
    },
    {
      title: 'PW Mobile-Phone Demo — Angle of Repose / Sliding & Friction Intro',
      trick: 'Friction is just NLM with an extra force!',
      mapping: 'Friction कोई नया chapter नहीं है—NLM ही है, बस हर question में पहले carefully \\((f_s)_{\\max}\\) और \\(f_k\\) निकालो और देखो कि friction कितना लग रहा है और उसका nature (static या kinetic) क्या है। हाथ को धीरे-धीरे ऊपर उठाने पर जिस angle \\(\\theta\\) पर mobile फिसलना start करता है, वही Angle of Sliding / Repose (\\(\\theta_s = \\tan^{-1}\\mu_s\\)) है!',
      pageRef: 141,
      memeDiagram: { caption: 'Saleem Sir Mobile Demo of Angle of Repose (Book p. 105)', page: 141, kind: 'meme', box: [620, 10, 975, 480] }
    }
  ],
  importantPoints: [
    {
      title: 'Reading of Spring Balance vs Weighing Machine',
      category: 'Formula',
      detailHtml: '<p>Spring balance always measures <strong>Tension (\\(T\\))</strong> in the string attached to its hook. Weighing machine always measures <strong>Normal contact force (\\(N\\))</strong> acting on its pan (divided by \\(g\\) if quoted in kg).</p>',
      diagram: { caption: 'Spring Balance & Weighing Machine Readings (Book p. 77)', page: 113, kind: 'dabba', box: [480, 10, 975, 480] }
    },
    {
      title: 'Variable Tension Along a Massive Uniform Rod',
      category: 'Formula',
      detailHtml: '<p>If forces \\(F_1\\) (front) and \\(F_2\\) (back) act horizontally on a uniform rod of mass \\(M\\) and length \\(L\\), its acceleration is \\(a = \\frac{F_1 - F_2}{M}\\) and tension at distance \\(x\\) from the \\(F_2\\) end varies linearly as $$T(x) = F_2 + (F_1 - F_2)\\frac{x}{L}$$</p>',
      diagram: { caption: 'Linear Tension Profile in Massive Rod (Book p. 88)', page: 124, kind: 'graph', box: [10, 495, 295, 980] }
    },
    {
      title: '#काम का डब्बा — Contact Force, Stopping Distance & Rough Incline Formulas',
      category: 'Kaam Ka Dabba',
      detailHtml: `
        <ul>
          <li><strong>Net Contact Force:</strong> \\(R = \\sqrt{N^2 + f^2}\\) (and when sliding at constant velocity down an incline, \\(R = Mg\\)).</li>
          <li><strong>Horizontal Stopping Distance:</strong> Retardation \\(a = \\mu g\\) (backwards), so \\(0^2 = v^2 - 2(\\mu g)x \\implies x = \\frac{v^2}{2\\mu g}\\).</li>
          <li><strong>Moving UP a Rough Incline:</strong> Retardation \\(a = g\\sin\\theta + \\mu_k g\\cos\\theta\\).</li>
          <li><strong>Moving DOWN a Rough Incline:</strong> Acceleration \\(a = g\\sin\\theta - \\mu_k g\\cos\\theta\\).</li>
          <li><strong>Minimum Force to Push Up vs Hold:</strong> To slide up: \\(F_{\\min} = mg\\sin\\theta + \\mu_s mg\\cos\\theta\\); to prevent sliding down: \\(F_{\\min} = mg\\sin\\theta - \\mu_s mg\\cos\\theta\\).</li>
        </ul>
      `,
      diagram: { caption: '#काम का डब्बा — All Friction Incline & Stopping Formulas (Book p. 106)', page: 142, kind: 'dabba', box: [15, 10, 975, 480] }
    },
    {
      title: 'Action–Reaction & Pseudo Force Common Traps',
      category: 'Trap',
      detailHtml: '<p><strong>Trap 1:</strong> Normal \\(N\\) and weight \\(mg\\) on the same resting block are NOT an action–reaction pair (both act on the block and are different in nature).<br/><strong>Trap 2:</strong> Pseudo force depends only on the <em>observer’s acceleration</em> (\\(-m_{\\text{body}}\\vec{a}_{\\text{observer}}\\)), never on the body’s own acceleration.<br/><strong>Trap 3:</strong> Real forces (\\(T, N, mg, f\\)) are invariant across inertial and non-inertial frames.</p>'
    }
  ]
};
