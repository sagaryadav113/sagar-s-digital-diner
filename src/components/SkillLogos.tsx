export function SkillLogo({ name }: { name: string }) {
  switch (name) {
    /* Wet-Lab & Model Organisms */
    case "Zebrafish (Danio rerio) Husbandry":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M3.5 12c2.8-3.2 7.2-3.2 10.5 0-3.3 3.2-7.7 3.2-10.5 0Z"
            stroke="#174D3A"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M14 12l4.5-3.2-1.3 3.2 1.3 3.2L14 12Z"
            fill="#174D3A"
            fillOpacity="0.2"
            stroke="#174D3A"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="6.2" cy="11.4" r="0.9" fill="#174D3A" />
          <path d="M8.5 10.7h3.5M8.5 13.3h3.5" stroke="#174D3A" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case "Larval & ASD Behavioral Assays":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="3" stroke="#174D3A" strokeWidth="1.5" />
          <path
            d="M6.5 15.5c2-4.5 3.5-6.5 5.5-3.5s3.5 1.5 5.5-4"
            stroke="#0EA5E9"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="6.5" cy="15.5" r="1.4" fill="#174D3A" />
          <circle cx="17.5" cy="8" r="1.4" fill="#0EA5E9" />
        </svg>
      );

    case "Non-Invasive Fin-Clipping":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden="true">
          <circle cx="6.5" cy="7.5" r="2.3" stroke="#174D3A" strokeWidth="1.5" />
          <circle cx="6.5" cy="16.5" r="2.3" stroke="#174D3A" strokeWidth="1.5" />
          <path
            d="M8.5 9l10 7.5M8.5 15l10-7.5"
            stroke="#174D3A"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case "gDNA Isolation":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M8 3c0 4 8 5 8 9s-8 5-8 9M16 3c0 4-8 5-8 9s8 5 8 9"
            stroke="#174D3A"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path d="M9.5 6h5M9.5 18h5" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case "qPCR":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden="true">
          <path d="M4 19.5h16M4 4.5v15" stroke="#9CA3AF" strokeWidth="1.4" strokeLinecap="round" />
          <path
            d="M5 17.5c3.5 0 4.8-.5 6.2-5.5s2.5-5.5 7.3-5.5"
            stroke="#174D3A"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "Agarose Gel Electrophoresis":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden="true">
          <rect x="4" y="3.5" width="16" height="17" rx="2.5" stroke="#174D3A" strokeWidth="1.5" />
          <path
            d="M7.5 8h2.5M14 8h2.5M7.5 12h2.5M14 13.5h2.5M7.5 16.5h2.5M14 17h2.5"
            stroke="#0284C7"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    /* In-Silico & Bioinformatics */
    case "AutoDock Vina":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M5 15a7 7 0 0 1 14 0"
            stroke="#174D3A"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <polygon points="12,5 15,8 12,11 9,8" fill="#10B981" />
          <circle cx="12" cy="16" r="2.2" fill="#174D3A" />
        </svg>
      );

    case "H-DOCK":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden="true">
          <circle cx="9" cy="12" r="4.5" fill="#174D3A" fillOpacity="0.18" stroke="#174D3A" strokeWidth="1.5" />
          <circle cx="15" cy="12" r="4.5" fill="#0284C7" fillOpacity="0.18" stroke="#0284C7" strokeWidth="1.5" />
        </svg>
      );

    case "GROMACS (MD Simulation)":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="8.5" ry="3.5" transform="rotate(35 12 12)" stroke="#174D3A" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="8.5" ry="3.5" transform="rotate(-35 12 12)" stroke="#0284C7" strokeWidth="1.4" />
          <circle cx="12" cy="12" r="2" fill="#174D3A" />
        </svg>
      );

    case "PyMOL & 3Dmol.js":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden="true">
          <polygon
            points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5"
            stroke="#174D3A"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M12 12v9M12 12l8-4.5M12 12L4 7.5" stroke="#10B981" strokeWidth="1.4" />
        </svg>
      );

    case "AlphaFold":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M4.5 17c2.5-7 5-10 7.5-4s5-3 7.5-7"
            stroke="#0284C7"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="12" cy="13" r="2" fill="#174D3A" />
        </svg>
      );

    case "OpenBabel & SwissADME":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden="true">
          <polygon
            points="12,4 18.5,7.8 18.5,15.5 12,19.3 5.5,15.5 5.5,7.8"
            stroke="#174D3A"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="11.6" r="3" stroke="#10B981" strokeWidth="1.4" />
        </svg>
      );

    case "Cytoscape":
      return (
        <img
          src="/images/skills/cytoscape.svg"
          alt=""
          className="h-3.5 w-3.5 shrink-0 object-contain"
          aria-hidden="true"
        />
      );

    case "catRAPIDomics":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M4 15c2.5-6 4.5-6 7 0s4.5-6 9-6"
            stroke="#7C3AED"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="11" cy="15" r="1.6" fill="#174D3A" />
        </svg>
      );

    case "RNAcomposer & RNAfold":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M8.5 19v-8.5a3.5 3.5 0 0 1 7 0V19"
            stroke="#174D3A"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path d="M8.5 12h7M8.5 15h7M8.5 18h7" stroke="#10B981" strokeWidth="1.4" />
        </svg>
      );

    case "Clustal Omega":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden="true">
          <path d="M4 7h6M12 7h8" stroke="#174D3A" strokeWidth="2" strokeLinecap="round" />
          <path d="M4 12h10M16 12h4" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
          <path d="M4 17h4M10 17h10" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    /* Programming, AI & Infra */
    case "Python":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <path
            fill="#3776AB"
            d="M11.9 2C7.4 2 7.7 3.9 7.7 3.9l.01 2h4.3v.6H6.1S3 6.2 3 10.6s2.7 4.2 2.7 4.2h1.6v-2s-.1-2.7 2.6-2.7h4.5s2.5.04 2.5-2.4V4.5S17.3 2 11.9 2zm-2.4 1.5a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"
          />
          <path
            fill="#FFD43B"
            d="M12.1 22c4.5 0 4.2-1.9 4.2-1.9l-.01-2h-4.3v-.6h5.9s3.1.3 3.1-4.1-2.7-4.2-2.7-4.2h-1.6v2s.1 2.7-2.6 2.7H9.6s-2.5-.04-2.5 2.4v3.2S6.7 22 12.1 22zm2.4-1.5a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z"
          />
        </svg>
      );

    case "JavaScript / HTML":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#F7DF1E" />
          <path
            fill="#111111"
            d="M7.5 17.5c.3.6.8.9 1.5.9.8 0 1.3-.4 1.3-1.6v-6.3h1.8v6.4c0 2.1-1.2 3.1-3 3.1-1.5 0-2.5-.7-3-1.7l1.4-.8zm6-.2c.4.7 1 1.1 2 1.1.9 0 1.5-.4 1.5-1 0-.7-.6-1-1.6-1.4l-.6-.2c-1.5-.6-2.4-1.4-2.4-3 0-1.5 1.1-2.6 2.9-2.6 1.3 0 2.2.4 2.8 1.5l-1.5.9c-.3-.6-.7-.8-1.3-.8-.6 0-1 .4-1 .8 0 .6.4.8 1.3 1.2l.6.2c1.8.7 2.7 1.5 2.7 3.2 0 1.8-1.4 2.8-3.3 2.8-1.8 0-3-.9-3.6-2l1.5-.7z"
          />
        </svg>
      );

    case "Deep Learning (CNN Vision)":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden="true">
          <circle cx="5" cy="7" r="2.2" fill="#EE4C2C" />
          <circle cx="5" cy="17" r="2.2" fill="#EE4C2C" />
          <circle cx="12" cy="12" r="2.4" fill="#174D3A" />
          <circle cx="19" cy="7" r="2.2" fill="#EE4C2C" />
          <circle cx="19" cy="17" r="2.2" fill="#EE4C2C" />
          <path
            stroke="#555555"
            strokeWidth="1.4"
            d="M7 8l3.2 2.8M7 16l3.2-2.8M13.8 10.8L17 8M13.8 13.2L17 16"
          />
        </svg>
      );

    case "Linux":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <rect width="24" height="24" rx="5" fill="#1E293B" />
          <path
            fill="#F8FAFC"
            d="M6.5 8.5l4 3.5-4 3.5"
            stroke="#F8FAFC"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="12"
            y1="15.5"
            x2="17.5"
            y2="15.5"
            stroke="#FACC15"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "Supabase":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <path
            fill="#3ECF8E"
            d="M13.7 21.3c-.6.8-1.9.3-1.9-.7v-7.2h8.1c1.1 0 1.7 1.3 1 2.2l-7.2 5.7z"
          />
          <path
            fill="#24B47E"
            d="M10.3 2.7c.6-.8 1.9-.3 1.9.7v7.2H4.1c-1.1 0-1.7-1.3-1-2.2l7.2-5.7z"
          />
        </svg>
      );

    case "Git & Vercel":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <path
            fill="#F05032"
            d="M11.6 2.4L2.4 11.6a1.4 1.4 0 0 0 0 2l9.2 9.2a1.4 1.4 0 0 0 2 0l9.2-9.2a1.4 1.4 0 0 0 0-2L13.6 2.4a1.4 1.4 0 0 0-2 0z"
          />
          <circle cx="12" cy="9" r="1.5" fill="#FFFFFF" />
          <circle cx="12" cy="15" r="1.5" fill="#FFFFFF" />
          <circle cx="15.5" cy="12" r="1.5" fill="#FFFFFF" />
          <path stroke="#FFFFFF" strokeWidth="1.4" d="M12 10.5v3M13.2 10l1.4 1.2" />
        </svg>
      );

    case "AI-Assisted Engineering":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <path
            fill="#174D3A"
            d="M12 2l2.1 5.9L20 10l-5.9 2.1L12 18l-2.1-5.9L4 10l5.9-2.1L12 2z"
          />
          <path
            fill="#10B981"
            d="M18.5 15l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1 1-2.5z"
          />
        </svg>
      );

    default:
      return null;
  }
}
