/**
 * Mid-engine supercar silhouette rendered as SVG.
 * Used as atmospheric background in the dark hero section.
 * The R3F CarScene replaces this in the Study section once the FBX loads.
 */
export function HeroCar() {
  return (
    <svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid meet" className="w-full h-auto">
      <defs>
        <radialGradient id="rimSheenHero" cx="30%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#2a2a30" />
          <stop offset="100%" stopColor="#0a0a0c" />
        </radialGradient>
        <radialGradient id="bodySheenHero" cx="50%" cy="20%" r="80%">
          <stop offset="0%" stopColor="#26262c" />
          <stop offset="60%" stopColor="#0e0e12" />
          <stop offset="100%" stopColor="#050507" />
        </radialGradient>
        <radialGradient id="tailGlowHero" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff5a3a" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#e1261c" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="395" cy="328" rx="340" ry="12" fill="#000" opacity="0.65" />

      <path
        d="M 60 295 L 60 285 L 75 252 L 95 230 L 130 210 L 180 198 L 250 188 L 280 178 L 310 165 L 345 128 L 395 122 L 440 122 L 478 132 L 515 165 L 555 178 L 610 184 L 668 192 L 715 205 L 725 235 L 720 268 L 705 285 L 685 295 L 660 295 A 52 72 0 0 1 555 295 L 235 295 A 50 72 0 0 1 130 295 L 70 295 L 60 295 Z"
        fill="url(#bodySheenHero)"
      />

      <path d="M 685 195 L 720 200 L 723 210 L 685 205 Z" fill="#0a0a0c" />

      <path
        d="M 395 122 L 440 122 L 478 132 L 515 165 L 610 184"
        fill="none"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1.2"
      />
      <path
        d="M 60 285 L 75 252 L 95 230 L 130 210"
        fill="none"
        stroke="rgba(255,255,255,0.1)"
        strokeWidth="0.8"
      />

      <path
        d="M 313 165 L 348 128 L 478 128 L 482 132 L 515 165 Z"
        fill="#020205"
      />

      <path
        d="M 480 200 L 530 200 L 545 232 L 470 240 Z"
        fill="#050507"
      />

      <ellipse cx="720" cy="252" rx="55" ry="13" fill="url(#tailGlowHero)" />

      <g>
        <circle cx="180" cy="275" r="52" fill="#050507" />
        <circle cx="180" cy="275" r="38" fill="url(#rimSheenHero)" />
      </g>
      <g>
        <circle cx="605" cy="275" r="52" fill="#050507" />
        <circle cx="605" cy="275" r="38" fill="url(#rimSheenHero)" />
      </g>
    </svg>
  )
}
