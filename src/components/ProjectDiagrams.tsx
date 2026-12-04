export function BioToolsDiagram() {
  return (
    <svg
      viewBox="0 0 320 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      aria-hidden="true"
    >
      <rect width="320" height="180" fill="#F4F2ED" />
      {/* Browser/Viewer Window */}
      <rect x="20" y="18" width="280" height="144" rx="8" fill="#FFFFFF" stroke="#E5E2DC" strokeWidth="1.2" />
      <line x1="20" y1="40" x2="300" y2="40" stroke="#E5E2DC" strokeWidth="1" />
      <circle cx="33" cy="29" r="3" fill="#D4D0C8" />
      <circle cx="43" cy="29" r="3" fill="#D4D0C8" />
      <circle cx="53" cy="29" r="3" fill="#D4D0C8" />
      <rect x="108" y="24" width="104" height="10" rx="3" fill="#F4F2ED" />
      <text x="160" y="31.5" textAnchor="middle" fill="#555555" fontSize="6.5" fontFamily="monospace">
        3Dmol.js · PDB Viewer
      </text>

      {/* Left Sidebar Controls */}
      <rect x="28" y="48" width="66" height="104" rx="4" fill="#FAF9F6" stroke="#E5E2DC" strokeWidth="1" />
      <rect x="35" y="56" width="38" height="5" rx="2" fill="#174D3A" opacity="0.85" />
      <rect x="35" y="67" width="52" height="4" rx="2" fill="#D4D0C8" />
      <rect x="35" y="76" width="46" height="4" rx="2" fill="#D4D0C8" />
      <rect x="35" y="90" width="52" height="14" rx="3" fill="#E8F0EC" stroke="#174D3A" strokeOpacity="0.25" />
      <text x="61" y="99.5" textAnchor="middle" fill="#174D3A" fontSize="6.5" fontFamily="monospace" fontWeight="600">
        ΔG -9.4 kcal
      </text>
      <rect x="35" y="112" width="44" height="4" rx="2" fill="#D4D0C8" />
      <rect x="35" y="121" width="50" height="4" rx="2" fill="#D4D0C8" />

      {/* Molecular Docking Graph */}
      <rect x="102" y="48" width="188" height="104" rx="4" fill="#111111" />
      {/* Protein ribbon / nodes */}
      <path
        d="M126 116 C148 72, 174 134, 198 84 C216 48, 246 118, 268 88"
        stroke="#2E7D60"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M132 96 C158 128, 186 64, 214 106 C234 130, 256 78, 272 104"
        stroke="#E8F0EC"
        strokeOpacity="0.45"
        strokeWidth="1.5"
        strokeDasharray="3 3"
        fill="none"
      />
      {/* Ligand binding pocket */}
      <circle cx="198" cy="84" r="18" stroke="#174D3A" strokeWidth="1.2" strokeDasharray="3 2" fill="#174D3A" fillOpacity="0.18" />
      <circle cx="198" cy="84" r="5" fill="#E8F0EC" />
      <circle cx="164" cy="96" r="3.5" fill="#3C8D6E" />
      <circle cx="234" cy="98" r="3.5" fill="#3C8D6E" />
      <text x="112" y="142" fill="#9CA3AF" fontSize="6.5" fontFamily="monospace">
        DOI: 10.5281/zenodo.22675218
      </text>
    </svg>
  );
}

export function BooffInDiagram() {
  return (
    <svg
      viewBox="0 0 320 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      aria-hidden="true"
    >
      <rect width="320" height="180" fill="#F4F2ED" />
      {/* App Shell */}
      <rect x="20" y="18" width="280" height="144" rx="8" fill="#FFFFFF" stroke="#E5E2DC" strokeWidth="1.2" />
      <line x1="20" y1="42" x2="300" y2="42" stroke="#E5E2DC" strokeWidth="1" />
      <circle cx="34" cy="30" r="5" fill="#174D3A" />
      <rect x="44" y="27" width="46" height="6" rx="2" fill="#111111" />
      <rect x="234" y="25" width="54" height="10" rx="5" fill="#E8F0EC" />
      <text x="261" y="32" textAnchor="middle" fill="#174D3A" fontSize="6" fontFamily="sans-serif" fontWeight="600">
        DAILY DIGEST
      </text>

      {/* Left Feed Cards */}
      <rect x="30" y="52" width="166" height="44" rx="5" fill="#FAF9F6" stroke="#E5E2DC" strokeWidth="1" />
      <circle cx="44" cy="66" r="6" fill="#E8F0EC" stroke="#174D3A" strokeWidth="1" />
      <rect x="56" y="61" width="76" height="5" rx="2" fill="#111111" />
      <rect x="56" y="70" width="126" height="4" rx="2" fill="#CCCCCC" />
      <rect x="56" y="78" width="98" height="4" rx="2" fill="#CCCCCC" />

      <rect x="30" y="104" width="166" height="46" rx="5" fill="#FAF9F6" stroke="#E5E2DC" strokeWidth="1" />
      <circle cx="44" cy="118" r="6" fill="#E8F0EC" stroke="#174D3A" strokeWidth="1" />
      <rect x="56" y="113" width="90" height="5" rx="2" fill="#111111" />
      <rect x="56" y="122" width="118" height="4" rx="2" fill="#CCCCCC" />
      <rect x="56" y="130" width="82" height="4" rx="2" fill="#CCCCCC" />

      {/* Right Research Network Graph */}
      <rect x="206" y="52" width="84" height="98" rx="5" fill="#FAF9F6" stroke="#E5E2DC" strokeWidth="1" />
      <line x1="248" y1="80" x2="226" y2="108" stroke="#D4D0C8" strokeWidth="1.2" />
      <line x1="248" y1="80" x2="270" y2="106" stroke="#D4D0C8" strokeWidth="1.2" />
      <line x1="226" y1="108" x2="250" y2="128" stroke="#174D3A" strokeOpacity="0.4" strokeWidth="1.2" />
      <line x1="270" y1="106" x2="250" y2="128" stroke="#174D3A" strokeOpacity="0.4" strokeWidth="1.2" />
      <circle cx="248" cy="80" r="7" fill="#174D3A" />
      <circle cx="226" cy="108" r="5" fill="#FFFFFF" stroke="#174D3A" strokeWidth="1.5" />
      <circle cx="270" cy="106" r="5" fill="#FFFFFF" stroke="#174D3A" strokeWidth="1.5" />
      <circle cx="250" cy="128" r="6" fill="#E8F0EC" stroke="#174D3A" strokeWidth="1.5" />
    </svg>
  );
}

export function LncRnaDiagram() {
  return (
    <svg
      viewBox="0 0 320 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      aria-hidden="true"
    >
      <rect width="320" height="180" fill="#F4F2ED" />
      <rect x="20" y="18" width="280" height="144" rx="8" fill="#FFFFFF" stroke="#E5E2DC" strokeWidth="1.2" />

      {/* Header label */}
      <text x="160" y="38" textAnchor="middle" fill="#555555" fontSize="7.5" fontFamily="monospace" fontWeight="600">
        COMPUTATIONAL DOCKING PIPELINE
      </text>

      {/* Node 1: lncRNA */}
      <rect x="34" y="58" width="70" height="44" rx="6" fill="#FAF9F6" stroke="#E5E2DC" strokeWidth="1.2" />
      <text x="69" y="77" textAnchor="middle" fill="#111111" fontSize="8" fontFamily="sans-serif" fontWeight="700">
        SYTAS1
      </text>
      <text x="69" y="90" textAnchor="middle" fill="#555555" fontSize="6.5" fontFamily="monospace">
        ViennaRNA
      </text>

      {/* Arrow 1 */}
      <line x1="104" y1="80" x2="124" y2="80" stroke="#174D3A" strokeWidth="1.4" />
      <polygon points="124,77 130,80 124,83" fill="#174D3A" />

      {/* Node 2: H-DOCK */}
      <rect x="130" y="54" width="66" height="52" rx="6" fill="#E8F0EC" stroke="#174D3A" strokeOpacity="0.35" strokeWidth="1.2" />
      <text x="163" y="77" textAnchor="middle" fill="#174D3A" fontSize="8.5" fontFamily="sans-serif" fontWeight="700">
        H-DOCK
      </text>
      <text x="163" y="91" textAnchor="middle" fill="#174D3A" fontSize="6.5" fontFamily="monospace">
        Complex Pose
      </text>

      {/* Arrow 2 */}
      <line x1="196" y1="80" x2="216" y2="80" stroke="#174D3A" strokeWidth="1.4" />
      <polygon points="216,77 222,80 216,83" fill="#174D3A" />

      {/* Node 3: Chromatin */}
      <rect x="222" y="58" width="64" height="44" rx="6" fill="#111111" />
      <text x="254" y="77" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontFamily="sans-serif" fontWeight="600">
        Chromatin
      </text>
      <text x="254" y="90" textAnchor="middle" fill="#A7F3D0" fontSize="6.5" fontFamily="monospace">
        PyMOL
      </text>

      {/* Bottom Terminal Strip */}
      <rect x="34" y="120" width="252" height="26" rx="4" fill="#FAF9F6" stroke="#E5E2DC" strokeWidth="1" />
      <circle cx="46" cy="133" r="3" fill="#174D3A" />
      <text x="55" y="135.5" fill="#555555" fontSize="7" fontFamily="monospace">
        SYPAS1 · Clustal Omega MSA · Interface Residues
      </text>
    </svg>
  );
}
