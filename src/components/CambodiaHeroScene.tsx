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
            <stop offset="0%" stopColor="#3d0b1e" />
            <stop offset="56%" stopColor="#8a1a3f" />
            <stop offset="88%" stopColor="#c43668" />
            <stop offset="100%" stopColor="#e0527f" stopOpacity="0.72" />
          </linearGradient>
          <radialGradient
            id="sunHalo"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(396 246) rotate(90) scale(165 215)"
          >
            <stop offset="0%" stopColor="#ffd23f" stopOpacity="0.46" />
            <stop offset="55%" stopColor="#f48fb1" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#3d0b1e" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="routeArc" x1="92" y1="204" x2="430" y2="146" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffd9e4" />
            <stop offset="100%" stopColor="#ffd23f" />
          </linearGradient>
          <g id="rumduolPetal">
            <path d="M0 0C-15 -14 -17 -38 0 -49C17 -38 15 -14 0 0Z" />
          </g>
        </defs>

        {/* Backdrop sky */}
        <rect width="600" height="395" fill="url(#dawnSky)" />
        <rect width="600" height="395" fill="url(#sunHalo)" />

        {/* Subtle cartographic latitude/longitude grid */}
        <g stroke="#ffffff" strokeOpacity="0.09" strokeWidth="1">
          <line x1="0" y1="90" x2="600" y2="90" />
          <line x1="0" y1="165" x2="600" y2="165" />
          <line x1="0" y1="240" x2="600" y2="240" />
          <line x1="0" y1="315" x2="600" y2="315" />
          <line x1="120" y1="0" x2="120" y2="395" />
          <line x1="240" y1="0" x2="240" y2="395" />
          <line x1="360" y1="0" x2="360" y2="395" />
          <line x1="480" y1="0" x2="480" y2="395" />
        </g>

        {/* Subtle Cambodian Rumduol blossom watermark motif */}
        <g transform="translate(532, 118) rotate(-14) scale(1.25)" opacity="0.22">
          <g fill="#ffffff" stroke="#f48fb1" strokeWidth="1.2">
            <use href="#rumduolPetal" />
            <use href="#rumduolPetal" transform="rotate(72)" />
            <use href="#rumduolPetal" transform="rotate(144)" />
            <use href="#rumduolPetal" transform="rotate(216)" />
            <use href="#rumduolPetal" transform="rotate(288)" />
            <circle r="7" fill="#ffd23f" stroke="none" />
          </g>
        </g>

        {/* Solar / Horizon Disc */}
        <circle cx="396" cy="248" r="88" stroke="#ffd23f" strokeOpacity="0.38" strokeWidth="1" />
        <circle cx="396" cy="248" r="56" fill="#ffd23f" fillOpacity="0.18" />

        {/* Top Header Coordinate Strip */}
        <rect
          x="28"
          y="24"
          width="544"
          height="36"
          rx="6"
          fill="#3d0b1e"
          fillOpacity="0.78"
          stroke="#ffd9e4"
          strokeOpacity="0.22"
        />
        <text
          x="44"
          y="46"
          fill="#ffd9e4"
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
          fill="#ffffff"
          fillOpacity="0.82"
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
          fill="#ffd23f"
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
          stroke="#ffffff"
          strokeOpacity="0.26"
          strokeWidth="1"
        />

        {/* Origin Node: Padang (PDG) */}
        <g transform="translate(96, 232)">
          <circle r="11" fill="#ffd9e4" fillOpacity="0.24" />
          <circle r="5" fill="#ffd9e4" />
          <rect
            x="-28"
            y="16"
            width="56"
            height="24"
            rx="4"
            fill="#3d0b1e"
            stroke="#ffd9e4"
            strokeOpacity="0.58"
          />
          <text
            x="0"
            y="32"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="'IBM Plex Mono', monospace"
            fontSize="12"
            fontWeight="600"
          >
            PDG
          </text>
        </g>

        {/* Destination Node: Cambodia (PNH) */}
        <g transform="translate(432, 152)">
          <circle r="15" fill="#ffd23f" fillOpacity="0.26" />
          <circle r="6" fill="#ffd23f" />
          <rect
            x="-50"
            y="-42"
            width="100"
            height="26"
            rx="4"
            fill="#3d0b1e"
            stroke="#ffd23f"
            strokeOpacity="0.72"
          />
          <text
            x="0"
            y="-25"
            textAnchor="middle"
            fill="#ffd23f"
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
          fill="#520e27"
        />

        {/* Stepped Cambodian Prang & Pavilion Architecture */}
        <g fill="#2a0614">
          <path d="M278 395V346H290V328H302V312H312V294L320 248L328 294H338V312H350V328H362V346H374V395Z" />
          <path d="M362 395V332H376V308H392V284H406V258H418V232L428 174L438 232H450V258H464V284H480V308H494V332H508V395Z" />
          <path d="M488 395V348H500V330H512V314H522V296L530 254L538 296H548V314H560V330H572V348H584V395Z" />
          <rect x="0" y="372" width="600" height="23" />
        </g>

        {/* Gold architectural horizon highlight */}
        <line x1="250" y1="372" x2="600" y2="372" stroke="#ffd23f" strokeOpacity="0.65" strokeWidth="1.5" />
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
          <strong className="hero-dossier-value hero-dossier-value--gold">
            {programConfig.quota} PARTICIPANTS
          </strong>
        </div>
        <div className="hero-dossier-cell">
          <span className="hero-dossier-label">FUNDING</span>
          <strong className="hero-dossier-value hero-dossier-value--sky">Fully Funded</strong>
        </div>
      </div>
    </div>
  );
}
