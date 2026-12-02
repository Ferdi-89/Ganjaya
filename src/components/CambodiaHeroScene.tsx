export function CambodiaHeroScene() {
  return (
    <div className="hero-visual-frame">
      <svg
        className="hero-scene-svg"
        viewBox="0 0 600 470"
        fill="none"
        role="img"
        aria-label="Architectural route vector diagram connecting Politeknik Negeri Padang in Indonesia to GANJAYA in Cambodia"
      >
        <defs>
          <linearGradient id="dawnSky" x1="300" y1="0" x2="300" y2="390" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#081B33" />
            <stop offset="56%" stopColor="#0F2D52" />
            <stop offset="86%" stopColor="#264A6D" />
            <stop offset="100%" stopColor="#70583A" stopOpacity="0.6" />
          </linearGradient>
          <radialGradient id="sunHalo" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(396 246) rotate(90) scale(165 215)">
            <stop offset="0%" stopColor="#D99B38" stopOpacity="0.48" />
            <stop offset="55%" stopColor="#7EC8F0" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#081B33" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="routeArc" x1="92" y1="204" x2="430" y2="146" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7EC8F0" />
            <stop offset="100%" stopColor="#D99B38" />
          </linearGradient>
        </defs>

        {/* Backdrop sky */}
        <rect width="600" height="470" fill="url(#dawnSky)" />
        <rect width="600" height="390" fill="url(#sunHalo)" />

        {/* Subtle cartographic latitude/longitude grid */}
        <g stroke="#F8F6F1" strokeOpacity="0.08" strokeWidth="1">
          <line x1="0" y1="90" x2="600" y2="90" />
          <line x1="0" y1="165" x2="600" y2="165" />
          <line x1="0" y1="240" x2="600" y2="240" />
          <line x1="0" y1="315" x2="600" y2="315" />
          <line x1="120" y1="0" x2="120" y2="395" />
          <line x1="240" y1="0" x2="240" y2="395" />
          <line x1="360" y1="0" x2="360" y2="395" />
          <line x1="480" y1="0" x2="480" y2="395" />
        </g>

        {/* Solar / Horizon Disc */}
        <circle cx="396" cy="248" r="88" stroke="#D99B38" strokeOpacity="0.34" strokeWidth="1" />
        <circle cx="396" cy="248" r="56" fill="#D99B38" fillOpacity="0.16" />

        {/* Top Header Coordinate Strip */}
        <rect x="28" y="24" width="544" height="34" rx="6" fill="#081B33" fillOpacity="0.72" stroke="#F8F6F1" strokeOpacity="0.16" />
        <text
          x="44"
          y="45"
          fill="#7EC8F0"
          fontFamily="'JetBrains Mono', monospace"
          fontSize="11"
          letterSpacing="1.6"
        >
          PDG · INDONESIA
        </text>
        <text
          x="300"
          y="45"
          textAnchor="middle"
          fill="#F8F6F1"
          fillOpacity="0.72"
          fontFamily="'JetBrains Mono', monospace"
          fontSize="10.5"
          letterSpacing="1.4"
        >
          INTERNATIONAL CORRIDOR
        </text>
        <text
          x="556"
          y="45"
          textAnchor="end"
          fill="#D99B38"
          fontFamily="'JetBrains Mono', monospace"
          fontSize="11"
          letterSpacing="1.6"
        >
          PNH · CAMBODIA
        </text>

        {/* Great-Circle Meridian Arc */}
        <path
          d="M96 232C176 118 320 100 432 152"
          stroke="url(#routeArc)"
          strokeWidth="2.4"
          strokeDasharray="6 5"
          strokeLinecap="round"
        />
        <path
          d="M96 232C195 142 325 126 432 152"
          stroke="#F8F6F1"
          strokeOpacity="0.22"
          strokeWidth="1"
        />

        {/* Origin Node: Padang (PDG) */}
        <g transform="translate(96, 232)">
          <circle r="11" fill="#7EC8F0" fillOpacity="0.22" />
          <circle r="5" fill="#7EC8F0" />
          <rect x="-26" y="16" width="52" height="22" rx="4" fill="#081B33" stroke="#7EC8F0" strokeOpacity="0.45" />
          <text
            x="0"
            y="31"
            textAnchor="middle"
            fill="#F8F6F1"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="10.5"
            fontWeight="600"
          >
            PDG
          </text>
        </g>

        {/* Destination Node: Cambodia (PNH) */}
        <g transform="translate(432, 152)">
          <circle r="15" fill="#D99B38" fillOpacity="0.24" />
          <circle r="6" fill="#D99B38" />
          <rect x="-46" y="-39" width="92" height="24" rx="4" fill="#081B33" stroke="#D99B38" strokeOpacity="0.65" />
          <text
            x="0"
            y="-23"
            textAnchor="middle"
            fill="#D99B38"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="10.5"
            fontWeight="600"
          >
            CAMBODIA
          </text>
        </g>

        {/* Distant Mekong Architectural Silhouette */}
        <path
          d="M0 356H104V322H128V300H142V322H176V356H246V314H264V294H278V314H310V356H600V395H0V356Z"
          fill="#0B223E"
        />

        {/* Stepped Cambodian Prang & Pavilion Architecture */}
        <g fill="#061426">
          {/* Left secondary prang */}
          <path d="M278 395V346H290V328H302V312H312V294L320 248L328 294H338V312H350V328H362V346H374V395Z" />
          {/* Central primary prang */}
          <path d="M362 395V332H376V308H392V284H406V258H418V232L428 174L438 232H450V258H464V284H480V308H494V332H508V395Z" />
          {/* Right secondary prang */}
          <path d="M488 395V348H500V330H512V314H522V296L530 254L538 296H548V314H560V330H572V348H584V395Z" />
          {/* Terrace plinth */}
          <rect x="0" y="372" width="600" height="24" />
        </g>

        {/* Gold architectural horizon highlight */}
        <line x1="250" y1="372" x2="600" y2="372" stroke="#D99B38" strokeOpacity="0.6" strokeWidth="1.5" />

        {/* Bottom Program Dossier Bar */}
        <rect x="0" y="395" width="600" height="75" fill="#061426" />
        <line x1="0" y1="395" x2="600" y2="395" stroke="#F8F6F1" strokeOpacity="0.16" />

        <g transform="translate(32, 422)">
          <text fill="#B6CBE0" fontFamily="'JetBrains Mono', monospace" fontSize="10" letterSpacing="1.3">
            HOST PARTNER
          </text>
          <text y="21" fill="#F8F6F1" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="15" fontWeight="700">
            GANJAYA
          </text>
        </g>

        <line x1="196" y1="412" x2="196" y2="454" stroke="#F8F6F1" strokeOpacity="0.14" />

        <g transform="translate(224, 422)">
          <text fill="#B6CBE0" fontFamily="'JetBrains Mono', monospace" fontSize="10" letterSpacing="1.3">
            COHORT QUOTA
          </text>
          <text y="21" fill="#D99B38" fontFamily="'JetBrains Mono', monospace" fontSize="15" fontWeight="600">
            69 PARTICIPANTS
          </text>
        </g>

        <line x1="416" y1="412" x2="416" y2="454" stroke="#F8F6F1" strokeOpacity="0.14" />

        <g transform="translate(442, 422)">
          <text fill="#B6CBE0" fontFamily="'JetBrains Mono', monospace" fontSize="10" letterSpacing="1.3">
            FUNDING
          </text>
          <text y="21" fill="#7EC8F0" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="15" fontWeight="700">
            Fully Funded
          </text>
        </g>
      </svg>
    </div>
  );
}
