export function HeroBackgroundArt() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 680"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full select-none"
    >
      {/* Subtle Blueprint Grid Dots */}
      <defs>
        <pattern
          id="hero-dots"
          width="36"
          height="36"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1" fill="#8C7A6B" fillOpacity="0.16" />
        </pattern>
      </defs>
      <rect width="1440" height="680" fill="url(#hero-dots)" />

      {/* Top-Left: DNA Double Helix */}
      <g stroke="#174D3A" strokeOpacity="0.15" strokeWidth="1.6" strokeLinecap="round">
        <path d="M62 46 C102 86, 42 136, 82 176 C122 216, 62 266, 102 306" />
        <path d="M106 46 C66 86, 126 136, 86 176 C46 216, 106 266, 66 306" />
        <line x1="72" y1="68" x2="96" y2="68" />
        <line x1="74" y1="106" x2="98" y2="106" />
        <line x1="70" y1="144" x2="98" y2="144" />
        <line x1="70" y1="208" x2="98" y2="208" />
        <line x1="74" y1="246" x2="98" y2="246" />
        <line x1="72" y1="284" x2="96" y2="284" />
      </g>

      {/* Upper-Left-Center: Multipolar Neuron & Synapse */}
      <g stroke="#7A6552" strokeOpacity="0.16" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="280" cy="96" r="13" />
        <circle cx="280" cy="96" r="4.5" fill="#174D3A" fillOpacity="0.16" />
        {/* Dendrites */}
        <path d="M270 87 L248 64 M248 64 L236 60 M248 64 L246 50" />
        <path d="M267 98 L238 102 M238 102 L226 94 M238 102 L228 112" />
        <path d="M274 108 L258 132 M258 132 L246 136" />
        <path d="M288 85 L306 64 M306 64 L318 62" />
        {/* Axon + Myelin + Terminal */}
        <path d="M293 98 C326 102, 350 92, 384 100" stroke="#174D3A" strokeOpacity="0.16" />
        <rect x="314" y="93" width="14" height="8" rx="3" fill="#F2EAE0" />
        <rect x="338" y="92" width="14" height="8" rx="3" fill="#F2EAE0" />
        <path d="M384 100 L400 88 M384 100 L402 100 M384 100 L398 112" />
      </g>

      {/* Top-Center: Molecular Benzene Ring + Ligand Bonds */}
      <g stroke="#174D3A" strokeOpacity="0.14" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="560,64 592,82 592,118 560,136 528,118 528,82" />
        <circle cx="560" cy="100" r="16" strokeDasharray="4 4" />
        <line x1="592" y1="82" x2="626" y2="64" />
        <line x1="626" y1="64" x2="656" y2="82" />
        <circle cx="626" cy="64" r="4" fill="#174D3A" fillOpacity="0.12" />
        <circle cx="656" cy="82" r="5" />
        <line x1="528" y1="118" x2="496" y2="136" />
        <circle cx="496" cy="136" r="4" />
      </g>

      {/* Upper-Right-Center: RNA Hairpin / Stem-Loop */}
      <g stroke="#7A6552" strokeOpacity="0.16" strokeWidth="1.5" strokeLinecap="round">
        <path d="M840 132 V86 C840 58, 882 58, 882 86 V132" />
        <line x1="840" y1="96" x2="882" y2="96" stroke="#174D3A" strokeOpacity="0.16" />
        <line x1="840" y1="108" x2="882" y2="108" stroke="#174D3A" strokeOpacity="0.16" />
        <line x1="840" y1="120" x2="882" y2="120" stroke="#174D3A" strokeOpacity="0.16" />
        <circle cx="861" cy="58" r="3" fill="#174D3A" fillOpacity="0.15" />
      </g>

      {/* Top-Right: AI Neural Network Graph */}
      <g stroke="#174D3A" strokeOpacity="0.15" strokeWidth="1.4">
        <line x1="1174" y1="68" x2="1250" y2="52" />
        <line x1="1174" y1="68" x2="1250" y2="108" />
        <line x1="1174" y1="134" x2="1250" y2="52" />
        <line x1="1174" y1="134" x2="1250" y2="108" />
        <line x1="1174" y1="134" x2="1250" y2="164" />
        <line x1="1250" y1="52" x2="1328" y2="84" />
        <line x1="1250" y1="108" x2="1328" y2="84" />
        <line x1="1250" y1="108" x2="1328" y2="144" />
        <line x1="1250" y1="164" x2="1328" y2="144" />
        <circle cx="1174" cy="68" r="6" fill="#F2EAE0" />
        <circle cx="1174" cy="134" r="6" fill="#F2EAE0" />
        <circle cx="1250" cy="52" r="6" fill="#F2EAE0" />
        <circle cx="1250" cy="108" r="7" fill="#174D3A" fillOpacity="0.14" />
        <circle cx="1250" cy="164" r="6" fill="#F2EAE0" />
        <circle cx="1328" cy="84" r="6" fill="#F2EAE0" />
        <circle cx="1328" cy="144" r="6" fill="#F2EAE0" />
      </g>

      {/* Mid-Center: Minimalist Zebrafish (Danio rerio) Outline */}
      <g stroke="#174D3A" strokeOpacity="0.14" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M510 286 C538 266, 578 268, 608 286 C578 304, 538 306, 510 286 Z" />
        <path d="M608 286 L628 272 L622 286 L628 300 Z" />
        <circle cx="525" cy="283" r="2.5" fill="#174D3A" fillOpacity="0.18" />
        <path d="M542 282 H592" strokeDasharray="4 3" />
        <path d="M546 290 H588" strokeDasharray="4 3" />
      </g>

      {/* Bottom-Left: Erlenmeyer Flask & Bubbles */}
      <g stroke="#7A6552" strokeOpacity="0.18" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M108 470 H144" />
        <path d="M116 470 V512 L84 576 C80 584, 86 592, 95 592 H157 C166 592, 172 584, 168 576 L136 512 V470" />
        <path d="M96 558 Q126 548 156 558" stroke="#174D3A" strokeOpacity="0.18" />
        <circle cx="122" cy="574" r="3.5" stroke="#174D3A" strokeOpacity="0.18" />
        <circle cx="135" cy="566" r="2.5" stroke="#174D3A" strokeOpacity="0.18" />
        <circle cx="126" cy="452" r="3" />
        <circle cx="134" cy="438" r="2" />
      </g>

      {/* Bottom-Left-Center: Petri Dish & Pipette */}
      <g stroke="#174D3A" strokeOpacity="0.14" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="304" cy="560" r="38" />
        <circle cx="304" cy="560" r="31" strokeDasharray="4 4" />
        <circle cx="292" cy="552" r="4" fill="#174D3A" fillOpacity="0.12" />
        <circle cx="314" cy="548" r="3" />
        <circle cx="316" cy="570" r="5" />
        <circle cx="294" cy="572" r="2.5" />
        {/* Micropipette */}
        <path d="M356 472 L370 486 L340 518 L328 524 L334 512 Z" stroke="#7A6552" strokeOpacity="0.18" />
        <circle cx="323" cy="532" r="2.5" fill="#174D3A" fillOpacity="0.16" />
      </g>

      {/* Center-Bottom: Code Terminal & Brackets */}
      <g stroke="#7A6552" strokeOpacity="0.17" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="478" y="512" width="156" height="96" rx="10" />
        <line x1="478" y1="536" x2="634" y2="536" />
        <circle cx="494" cy="524" r="2.5" fill="#7A6552" fillOpacity="0.2" />
        <circle cx="504" cy="524" r="2.5" fill="#7A6552" fillOpacity="0.2" />
        <circle cx="514" cy="524" r="2.5" fill="#7A6552" fillOpacity="0.2" />
        <path d="M500 556 L512 566 L500 576" stroke="#174D3A" strokeOpacity="0.22" />
        <line x1="520" y1="576" x2="542" y2="576" stroke="#174D3A" strokeOpacity="0.22" />
        <line x1="500" y1="590" x2="580" y2="590" />
        <line x1="590" y1="590" x2="612" y2="590" />
      </g>

      {/* Bottom-Center-Right: AI Decision Tree & Matrix */}
      <g stroke="#174D3A" strokeOpacity="0.14" strokeWidth="1.4" strokeLinecap="round">
        <line x1="780" y1="518" x2="748" y2="556" />
        <line x1="780" y1="518" x2="812" y2="556" />
        <line x1="748" y1="556" x2="732" y2="592" />
        <line x1="748" y1="556" x2="764" y2="592" />
        <circle cx="780" cy="518" r="6" fill="#F2EAE0" />
        <circle cx="748" cy="556" r="6" fill="#F2EAE0" />
        <circle cx="812" cy="556" r="6" fill="#174D3A" fillOpacity="0.14" />
        <circle cx="732" cy="592" r="5" fill="#F2EAE0" />
        <circle cx="764" cy="592" r="5" fill="#F2EAE0" />
      </g>

      {/* Bottom-Right: Microscope & Code Braces */}
      <g stroke="#7A6552" strokeOpacity="0.17" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {/* Microscope */}
        <path d="M1285 496 L1302 478 L1322 498 L1305 516 Z" stroke="#174D3A" strokeOpacity="0.18" />
        <path d="M1312 508 C1334 522, 1336 558, 1310 578" />
        <line x1="1268" y1="562" x2="1306" y2="562" />
        <line x1="1264" y1="590" x2="1334" y2="590" />
        <circle cx="1320" cy="540" r="6" />
        {/* Code Brackets { / } */}
        <path d="M1176 532 C1166 532, 1166 546, 1158 552 C1166 558, 1166 572, 1176 572" />
        <path d="M1208 532 C1218 532, 1218 546, 1226 552 C1218 558, 1218 572, 1208 572" />
        <line x1="1188" y1="566" x2="1198" y2="538" stroke="#174D3A" strokeOpacity="0.18" />
      </g>
    </svg>
  );
}
