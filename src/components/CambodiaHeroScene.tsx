import { programConfig } from '../config/program';

export function CambodiaHeroScene() {
  return (
    <div className="hero-visual-frame">
      <svg
        className="hero-scene-svg"
        viewBox="0 0 600 395"
        fill="none"
        role="img"
        aria-label="Architectural route vector diagram connecting Politeknik Negeri Padang in Indonesia to GANJAYA in Cambodia"
      >
        <defs>
          <linearGradient id="dawnSky" x1="300" y1="0" x2="300" y2="395" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#081B33" />
            <stop offset="56%" stopColor="#0F2D52" />
            <stop offset="86%" stopColor="#264A6D" />
            <stop offset="100%" stopColor="#70583A" stopOpacity="0.6" />
          </linearGradient>
          <radialGradient
            id="sunHalo"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(396 246) rotate(90) scale(165 215)"
          >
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
        <rect width="600" height="395" fill="url(#dawnSky)" />
        <rect width="600" height="395" fill="url(#sunHalo)" />

        {/* Subtle cartographic latitude/longitude grid */}
        <g stroke="#F5F7FA" strokeOpacity="0.08" strokeWidth="1">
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
        <rect
          x="28"
          y="24"
          width="544"
          height="36"
          rx="6"
          fill="#081B33"
          fillOpacity="0.74"
          stroke="#F5F7FA"
          strokeOpacity="0.18"
        />
        <text
          x="44"
          y="46"
          fill="#7EC8F0"
          fontFamily="'IBM Plex Mono', monospace"
          fontSize="12"
          letterSpacing="1.4"
        >
          PDG · INDONESIA
        </text>
        <text
          x="300"
          y="46"
          textAnchor="middle"
          fill="#F5F7FA"
          fillOpacity="0.76"
          fontFamily="'IBM Plex Mono', monospace"
          fontSize="11"
          letterSpacing="1.2"
        >
          CORRIDOR
        </text>
        <text
          x="556"
          y="46"
          textAnchor="end"
          fill="#D99B38"
          fontFamily="'IBM Plex Mono', monospace"
          fontSize="12"
          letterSpacing="1.4"
        >
          PNH · CAMBODIA
        </text>

        {/* Great-Circle Meridian Arc */}
        <path
          d="M96 232C176 118 320 100 432 152"
          stroke="url(#routeArc)"
          strokeWidth="2.5"
          strokeDasharray="6 5"
          strokeLinecap="round"
        />
        <path
          d="M96 232C195 142 325 126 432 152"
          stroke="#F5F7FA"
          strokeOpacity="0.22"
          strokeWidth="1"
        />

        {/* Origin Node: Padang (PDG) */}
        <g transform="translate(96, 232)">
          <circle r="11" fill="#7EC8F0" fillOpacity="0.22" />
          <circle r="5" fill="#7EC8F0" />
          <rect
            x="-28"
            y="16"
            width="56"
            height="24"
            rx="4"
            fill="#081B33"
            stroke="#7EC8F0"
            strokeOpacity="0.5"
          />
          <text
            x="0"
            y="32"
            textAnchor="middle"
            fill="#F5F7FA"
            fontFamily="'IBM Plex Mono', monospace"
            fontSize="12"
            fontWeight="600"
          >
            PDG
          </text>
        </g>

        {/* Destination Node: Cambodia (PNH) */}
        <g transform="translate(432, 152)">
          <circle r="15" fill="#D99B38" fillOpacity="0.24" />
          <circle r="6" fill="#D99B38" />
          <rect
            x="-50"
            y="-42"
            width="100"
            height="26"
            rx="4"
            fill="#081B33"
            stroke="#D99B38"
            strokeOpacity="0.65"
          />
          <text
            x="0"
            y="-25"
            textAnchor="middle"
            fill="#D99B38"
            fontFamily="'IBM Plex Mono', monospace"
            fontSize="12"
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
          <path d="M278 395V346H290V328H302V312H312V294L320 248L328 294H338V312H350V328H362V346H374V395Z" />
          <path d="M362 395V332H376V308H392V284H406V258H418V232L428 174L438 232H450V258H464V284H480V308H494V332H508V395Z" />
          <path d="M488 395V348H500V330H512V314H522V296L530 254L538 296H548V314H560V330H572V348H584V395Z" />
          <rect x="0" y="372" width="600" height="23" />
        </g>

        {/* Gold architectural horizon highlight */}
        <line x1="250" y1="372" x2="600" y2="372" stroke="#D99B38" strokeOpacity="0.6" strokeWidth="1.5" />
      </svg>

      <div className="hero-dossier">
        <div className="hero-dossier-cell">
          <span className="hero-dossier-label">HOST PARTNER</span>
          <strong className="hero-dossier-value" translate="no">
            {programConfig.hostCompany}
          </strong>
        </div>
        <div className="hero-dossier-cell">
          <span className="hero-dossier-label">COHORT QUOTA</span>
          <strong className="hero-dossier-value hero-dossier-value--gold">69 PARTICIPANTS</strong>
        </div>
        <div className="hero-dossier-cell">
          <span className="hero-dossier-label">FUNDING</span>
          <strong className="hero-dossier-value hero-dossier-value--sky">Fully Funded</strong>
        </div>
      </div>
    </div>
  );
}
