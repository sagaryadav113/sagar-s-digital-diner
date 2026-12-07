export function SkillLogo({ name }: { name: string }) {
  switch (name) {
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
