export function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 480 340"
      className="w-full max-w-md"
      role="img"
      aria-label="습관 카드와 스트릭 트로피에 둘러싸여 체크리스트를 든 캐릭터"
    >
      <ellipse cx="240" cy="312" rx="160" ry="14" fill="#000000" opacity="0.05" />

      {/* left stack: habit cards + flame mascot */}
      <g transform="translate(78,150) rotate(-8)" stroke="#0f172a" strokeWidth="3.5" strokeLinejoin="round">
        <rect x="-42" y="66" width="92" height="28" rx="7" fill="#FED7AA" />
        <rect x="-32" y="38" width="80" height="28" rx="7" fill="#ffffff" />
        <circle cx="-16" cy="52" r="3" fill="#0f172a" stroke="none" />
        <circle cx="-2" cy="52" r="3" fill="#0f172a" stroke="none" />
        <circle cx="12" cy="52" r="3" fill="#0f172a" stroke="none" />
        <circle cx="26" cy="52" r="3" fill="#0f172a" stroke="none" />
        <rect x="-37" y="10" width="86" height="28" rx="7" fill="#FDBA74" />

        <g transform="translate(6,-14)">
          <path
            d="M0 -28c12 18 16 30 16 38 0 10-7 16-16 16s-16-6-16-16c0-10 6-22 16-38z"
            fill="#FB923C"
            stroke="#0f172a"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <circle cx="-6" cy="14" r="2.4" fill="#0f172a" stroke="none" />
          <circle cx="6" cy="14" r="2.4" fill="#0f172a" stroke="none" />
          <path d="M-5 22c3 2 7 2 10 0" fill="none" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      </g>

      {/* right stack: streak bars + star topper */}
      <g transform="translate(372,120)" stroke="#0f172a" strokeWidth="3.5" strokeLinejoin="round">
        <rect x="-15" y="150" width="30" height="42" fill="#ffffff" />
        <rect x="-15" y="112" width="30" height="38" fill="#FDBA74" />
        <rect x="-15" y="76" width="30" height="36" fill="#ffffff" />
        <rect x="-15" y="40" width="30" height="36" fill="#FB923C" />
        <path
          d="M0 -18l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z"
          fill="#FACC15"
          strokeLinejoin="round"
        />
      </g>

      {/* center: person with checklist */}
      <g transform="translate(240,10)">
        {/* hair back */}
        <path
          d="M-46 62c-6 34-4 66 6 88l14-4c-8-24-9-52-4-78z"
          fill="#0f172a"
        />
        <path
          d="M46 62c6 34 4 66-6 88l-14-4c8-24 9-52 4-78z"
          fill="#0f172a"
        />
        {/* head */}
        <circle cx="0" cy="58" r="34" fill="#ffffff" stroke="#0f172a" strokeWidth="3.5" />
        {/* hair top */}
        <path
          d="M-34 50c-2-26 16-42 34-42s36 16 34 42c-8-10-20-14-34-14s-26 4-34 14z"
          fill="#0f172a"
        />
        {/* face */}
        <circle cx="-11" cy="60" r="3" fill="#0f172a" />
        <circle cx="11" cy="60" r="3" fill="#0f172a" />
        <path d="M-8 72c5 4 11 4 16 0" fill="none" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />

        {/* torso */}
        <path
          d="M-30 96c-6 10-8 24-6 44l72 0c2-20 0-34-6-44-10-8-50-8-60 0z"
          fill="#ffffff"
          stroke="#0f172a"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* crossed legs */}
        <path
          d="M-34 140c-16 8-30 8-46 2l-6 12c20 10 42 10 58 0z"
          fill="#ffffff"
          stroke="#0f172a"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path
          d="M34 140c16 8 30 8 46 2l6 12c-20 10-42 10-58 0z"
          fill="#ffffff"
          stroke="#0f172a"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* arms holding clipboard */}
        <path
          d="M-28 104c-14 4-22 16-22 30"
          fill="none"
          stroke="#0f172a"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M28 104c14 4 22 16 22 30"
          fill="none"
          stroke="#0f172a"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* clipboard */}
        <g transform="translate(0,132)">
          <rect x="-34" y="0" width="68" height="60" rx="6" fill="#ffffff" stroke="#0f172a" strokeWidth="3.5" />
          <rect x="-12" y="-6" width="24" height="10" rx="3" fill="#FDBA74" stroke="#0f172a" strokeWidth="3" />

          <rect x="-24" y="14" width="9" height="9" rx="2" fill="#FB923C" stroke="#0f172a" strokeWidth="2.2" />
          <path d="M-22.5 18.5l1.5 1.5 3-3" stroke="#ffffff" strokeWidth="1.6" fill="none" />
          <line x1="-10" y1="18" x2="24" y2="18" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />

          <rect x="-24" y="30" width="9" height="9" rx="2" fill="#FB923C" stroke="#0f172a" strokeWidth="2.2" />
          <path d="M-22.5 34.5l1.5 1.5 3-3" stroke="#ffffff" strokeWidth="1.6" fill="none" />
          <line x1="-10" y1="34" x2="24" y2="34" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />

          <rect x="-24" y="46" width="9" height="9" rx="2" fill="none" stroke="#0f172a" strokeWidth="2.2" />
          <line x1="-10" y1="50" x2="18" y2="50" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </g>

      {/* sparkles */}
      <g stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round">
        <path d="M126 78l0 14M119 85l14 0" />
        <path d="M356 62l0 12M350 68l12 0" />
      </g>
    </svg>
  );
}
