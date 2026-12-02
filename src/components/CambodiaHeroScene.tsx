import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { programConfig } from '../config/program';

const ROUTE_PATH = 'M 201 340 Q 268 182 412 116';

export function CambodiaHeroScene() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className={`hero-visual-frame ${isPaused ? 'is-map-paused' : ''}`}>
      <div className="hero-map-stage">
        <button
          type="button"
          className="hero-map-toggle"
          aria-pressed={isPaused}
          aria-label={isPaused ? 'Play route animation' : 'Pause route animation'}
          onClick={() => setIsPaused((prev) => !prev)}
        >
          {isPaused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
          <span>{isPaused ? 'Play' : 'Pause'}</span>
        </button>

        <svg
          className="hero-scene-svg"
          viewBox="0 0 600 395"
          fill="none"
          role="img"
          aria-label="Animated map showing the international internship flight route from Padang, Indonesia to Cambodia"
        >
          <defs>
            <linearGradient id="seaBackdrop" x1="0" y1="0" x2="600" y2="395" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2c0715" />
              <stop offset="55%" stopColor="#490e24" />
              <stop offset="100%" stopColor="#35091a" />
            </linearGradient>

            <linearGradient id="routeArc" x1="201" y1="340" x2="412" y2="116" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffd9e4" />
              <stop offset="50%" stopColor="#ffd23f" />
              <stop offset="100%" stopColor="#ffd23f" />
            </linearGradient>

            <linearGradient id="cambodiaFill" x1="320" y1="64" x2="526" y2="138" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#a82450" />
              <stop offset="100%" stopColor="#7a1537" />
            </linearGradient>

            <clipPath id="mapClip">
              <rect width="600" height="395" />
            </clipPath>
          </defs>

          <g clipPath="url(#mapClip)">
            {/* Deep Sea Backdrop */}
            <rect width="600" height="395" fill="url(#seaBackdrop)" />

            {/* Cartographic Latitude / Longitude Graticule */}
            <g stroke="#ffd9e4" strokeOpacity="0.08" strokeWidth="1">
              <line x1="0" y1="72" x2="600" y2="72" />
              <line x1="0" y1="144" x2="600" y2="144" />
              <line x1="0" y1="216" x2="600" y2="216" />
              <line x1="0" y1="288" x2="600" y2="288" />
              <line x1="0" y1="360" x2="600" y2="360" />
              <line x1="92" y1="0" x2="92" y2="395" />
              <line x1="184" y1="0" x2="184" y2="395" />
              <line x1="276" y1="0" x2="276" y2="395" />
              <line x1="368" y1="0" x2="368" y2="395" />
              <line x1="460" y1="0" x2="460" y2="395" />
              <line x1="552" y1="0" x2="552" y2="395" />
            </g>

            {/* Equator Reference Line (0° Lat) */}
            <line
              x1="0"
              y1="323"
              x2="600"
              y2="323"
              stroke="#ffd9e4"
              strokeOpacity="0.16"
              strokeWidth="1"
              strokeDasharray="3 5"
            />
            <text
              x="16"
              y="316"
              fill="#ffd9e4"
              fillOpacity="0.48"
              fontFamily="'IBM Plex Mono', monospace"
              fontSize="11"
              letterSpacing="1"
            >
              0° EQUATOR
            </text>

            {/* Surrounding Landmasses: Thailand, Laos, Vietnam (Indochina context) */}
            <path
              d="M 110 0 H 592 L 560 45 L 575 110 L 542 150 L 495 162 L 452 178 L 415 154 L 380 135 L 323 115 L 300 104 L 235 95 L 212 79 L 185 112 L 146 140 L 122 108 L 96 54 Z"
              fill="#5d142f"
              stroke="#8a284b"
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />

            {/* Malay Peninsula (Thailand South + Malaysia + Singapore) */}
            <path
              d="M 146 140 L 185 112 L 204 162 L 222 194 L 286 214 L 337 255 L 362 300 L 338 308 L 286 286 L 246 266 L 198 226 L 166 184 Z"
              fill="#5d142f"
              stroke="#8a284b"
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />

            {/* Sumatra, Indonesia (Padang Origin Region) */}
            <path
              d="M 0 218 L 76 232 L 130 258 L 198 286 L 249 292 L 305 322 L 351 352 L 376 395 H 274 L 228 362 L 176 328 L 124 294 L 54 262 L 0 242 Z"
              fill="#6f1737"
              stroke="#ffd9e4"
              strokeOpacity="0.4"
              strokeWidth="1.3"
            />

            {/* West Borneo Edge */}
            <path
              d="M 524 395 L 538 346 L 564 318 L 600 304 V 395 Z"
              fill="#521029"
              stroke="#8a284b"
              strokeOpacity="0.4"
              strokeWidth="1"
            />

            {/* Cambodia Highlighted Territory */}
            <path
              d="M 305 77 L 402 65 L 462 66 L 526 75 L 526 99 L 462 124 L 415 129 L 378 133 L 346 133 L 323 115 Z"
              fill="url(#cambodiaFill)"
              stroke="#ffd23f"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />

            {/* Tonle Sap Lake */}
            <ellipse
              cx="374"
              cy="92"
              rx="15"
              ry="7"
              transform="rotate(-24 374 92)"
              fill="#3d0b1e"
              fillOpacity="0.7"
              stroke="#ffd9e4"
              strokeOpacity="0.35"
              strokeWidth="0.9"
            />

            {/* Subtle Regional Water & Land Labels */}
            <text
              x="64"
              y="264"
              fill="#ffd9e4"
              fillOpacity="0.55"
              fontFamily="'IBM Plex Mono', monospace"
              fontSize="11"
              letterSpacing="1.6"
            >
              SUMATRA
            </text>
            <text
              x="442"
              y="214"
              fill="#ffd9e4"
              fillOpacity="0.4"
              fontFamily="'IBM Plex Mono', monospace"
              fontSize="11"
              letterSpacing="1.4"
            >
              SOUTH CHINA SEA
            </text>

            {/* Static Faint Corridor Guide */}
            <path
              d={ROUTE_PATH}
              stroke="#ffd9e4"
              strokeOpacity="0.24"
              strokeWidth="1.5"
              strokeDasharray="4 6"
            />

            {/* Animated Great-Circle Route Line */}
            <path
              className="map-route-draw"
              d={ROUTE_PATH}
              stroke="url(#routeArc)"
              strokeWidth="2.8"
              strokeLinecap="round"
              pathLength={100}
            />

            {/* Distance & Transit Tag near Mid-Arc */}
            <g transform="translate(226, 178)">
              <rect
                x="0"
                y="0"
                width="98"
                height="24"
                rx="12"
                fill="#2a0614"
                fillOpacity="0.88"
                stroke="#ffd23f"
                strokeOpacity="0.45"
              />
              <text
                x="49"
                y="16"
                textAnchor="middle"
                fill="#ffd23f"
                fontFamily="'IBM Plex Mono', monospace"
                fontSize="11"
                fontWeight="500"
                letterSpacing="0.8"
              >
                ~1,560 KM
              </text>
            </g>

            {/* Animated Flight Plane Icon Along Route */}
            <g className="map-plane-traveler" aria-hidden="true">
              <circle r="10" fill="#ffd23f" fillOpacity="0.22" />
              <path
                d="M 8 0 L -5 -5.5 L -2.5 0 L -5 5.5 Z"
                fill="#ffd23f"
                stroke="#2a0614"
                strokeWidth="0.8"
                strokeLinejoin="round"
              />
            </g>

            {/* Origin Node: Padang (PDG) */}
            <g transform="translate(201, 340)">
              <g className="map-pulse-ring map-pulse-origin">
                <circle r="14" stroke="#ffd9e4" strokeOpacity="0.7" strokeWidth="1.5" />
              </g>
              <circle r="8" fill="#ffd9e4" fillOpacity="0.28" />
              <circle r="4.5" fill="#ffffff" stroke="#8a1a3f" strokeWidth="1.5" />
              <rect
                x="-62"
                y="-34"
                width="124"
                height="24"
                rx="4"
                fill="#2a0614"
                fillOpacity="0.92"
                stroke="#ffd9e4"
                strokeOpacity="0.6"
              />
              <text
                x="0"
                y="-18"
                textAnchor="middle"
                fill="#ffffff"
                fontFamily="'IBM Plex Mono', monospace"
                fontSize="11.5"
                fontWeight="600"
                letterSpacing="0.9"
              >
                PADANG · PDG
              </text>
            </g>

            {/* Destination Node: Cambodia (PNH) */}
            <g transform="translate(412, 116)">
              <g className="map-pulse-ring map-pulse-dest">
                <circle r="16" stroke="#ffd23f" strokeOpacity="0.8" strokeWidth="1.6" />
              </g>
              <circle r="9" fill="#ffd23f" fillOpacity="0.3" />
              <circle r="5" fill="#ffd23f" stroke="#3d0b1e" strokeWidth="1.5" />
              <rect
                x="-66"
                y="-40"
                width="132"
                height="26"
                rx="4"
                fill="#2a0614"
                fillOpacity="0.94"
                stroke="#ffd23f"
                strokeOpacity="0.78"
              />
              <text
                x="0"
                y="-23"
                textAnchor="middle"
                fill="#ffd23f"
                fontFamily="'IBM Plex Mono', monospace"
                fontSize="12"
                fontWeight="600"
                letterSpacing="1"
              >
                CAMBODIA · PNH
              </text>
            </g>

            {/* Top Coordinate Strip */}
            <rect
              x="20"
              y="18"
              width="340"
              height="32"
              rx="6"
              fill="#2a0614"
              fillOpacity="0.84"
              stroke="#ffd9e4"
              strokeOpacity="0.22"
            />
            <text
              x="34"
              y="38"
              fill="#ffd9e4"
              fontFamily="'IBM Plex Mono', monospace"
              fontSize="11.5"
              letterSpacing="1.1"
            >
              INDONESIA (PDG) → CAMBODIA (PNH)
            </text>
          </g>
        </svg>
      </div>

      <div className="hero-dossier">
        <div className="hero-dossier-cell">
          <span className="hero-dossier-label">HOST PARTNER</span>
          <div className="hero-dossier-partner">
            <span className="hero-dossier-logo">
              <img
                src="/logos/ganjaya-logo.png"
                alt="GANJAYA logo"
                width={22}
                height={22}
                decoding="async"
              />
            </span>
            <strong className="hero-dossier-value" translate="no">
              {programConfig.hostCompany}
            </strong>
          </div>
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
