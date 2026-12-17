import React from 'react';

export function ScallopedSeal({ label = 'TAP TO OPEN', subNote = 'Wedding Invitation' }) {
  return (
    <svg
      width="172"
      height="196"
      viewBox="0 0 180 205"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={label}
    >
      <defs>
        <linearGradient id="sealCream" x1="0" y1="0" x2="180" y2="205" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDF6E8" />
          <stop offset="55%" stopColor="#F2DFBE" />
          <stop offset="100%" stopColor="#DFC295" />
        </linearGradient>
        <linearGradient id="sealGold" x1="20" y1="15" x2="160" y2="190" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D7B77D" />
          <stop offset="50%" stopColor="#9C783F" />
          <stop offset="100%" stopColor="#C9A568" />
        </linearGradient>
      </defs>

      {/* Ornate scalloped crest silhouette */}
      <path
        d="M90 8 C102 8, 108 18, 118 20 C129 22, 138 18, 146 26 C154 34, 149 44, 154 54 C159 64, 168 68, 168 80 C168 91, 161 96, 161 103 C161 110, 168 115, 168 126 C168 138, 159 142, 154 152 C149 162, 154 172, 146 180 C138 188, 129 184, 118 186 C108 188, 102 197, 90 197 C78 197, 72 188, 62 186 C51 184, 42 188, 34 180 C26 172, 31 162, 26 152 C21 142, 12 138, 12 126 C12 115, 19 110, 19 103 C19 96, 12 91, 12 80 C12 68, 21 64, 26 54 C31 44, 26 34, 34 26 C42 18, 51 22, 62 20 C72 18, 78 8, 90 8 Z"
        fill="url(#sealCream)"
        stroke="url(#sealGold)"
        strokeWidth="2.2"
      />

      {/* Inner gold frame */}
      <path
        d="M90 19 C100 19, 106 27, 115 29 C124 31, 131 28, 138 34 C144 41, 140 50, 145 58 C149 66, 157 70, 157 81 C157 90, 151 95, 151 103 C151 111, 157 116, 157 125 C157 136, 149 140, 145 148 C140 156, 144 165, 138 172 C131 178, 124 175, 115 177 C106 179, 100 186, 90 186 C80 186, 74 179, 65 177 C56 175, 49 178, 42 172 C36 165, 40 156, 35 148 C31 140, 23 136, 23 125 C23 116, 29 111, 29 103 C29 95, 23 90, 23 81 C23 70, 31 66, 35 58 C40 50, 36 41, 42 34 C49 28, 56 31, 65 29 C74 27, 80 19, 90 19 Z"
        stroke="url(#sealGold)"
        strokeWidth="1.1"
        strokeOpacity="0.72"
      />

      {/* Floral crest flourishes */}
      <path d="M74 62 Q90 48 106 62" stroke="#9C783F" strokeWidth="1.2" fill="none" />
      <circle cx="90" cy="52" r="2.5" fill="#9C783F" />
      <path d="M74 144 Q90 158 106 144" stroke="#9C783F" strokeWidth="1.2" fill="none" />
      <circle cx="90" cy="154" r="2.5" fill="#9C783F" />

      <text
        x="90"
        y="88"
        textAnchor="middle"
        fill="#7C5D2D"
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="10"
        letterSpacing="2.2"
      >
        {subNote.toUpperCase()}
      </text>
      <text
        x="90"
        y="112"
        textAnchor="middle"
        fill="#5D431D"
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontWeight="700"
        fontSize="15"
        letterSpacing="2"
      >
        {label}
      </text>
    </svg>
  );
}

export function HeroDrapedCurtains() {
  return (
    <svg
      className="hero-drapes"
      viewBox="0 0 440 410"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="drapeL" x1="0" y1="0" x2="170" y2="240" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EAD6BA" />
          <stop offset="45%" stopColor="#F5E7D2" />
          <stop offset="100%" stopColor="#D7BD9A" />
        </linearGradient>
        <linearGradient id="drapeR" x1="440" y1="0" x2="270" y2="240" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EAD6BA" />
          <stop offset="45%" stopColor="#F5E7D2" />
          <stop offset="100%" stopColor="#D7BD9A" />
        </linearGradient>
        <linearGradient id="swagGrad" x1="220" y1="0" x2="220" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DFC7A5" />
          <stop offset="100%" stopColor="#F4E5CE" />
        </linearGradient>
      </defs>

      {/* Left sweeping curtain */}
      <path
        d="M0 0 L225 0 C170 46 112 96 66 185 C42 232 24 300 0 385 Z"
        fill="url(#drapeL)"
        opacity="0.96"
      />
      <path
        d="M0 0 C54 45 48 118 28 196 C15 245 8 308 0 365"
        stroke="#C7A678"
        strokeWidth="1.2"
        strokeOpacity="0.45"
      />
      <path
        d="M42 0 C74 44 62 110 38 175"
        stroke="#B89362"
        strokeWidth="1"
        strokeOpacity="0.4"
      />
      {/* Left scalloped gold trim */}
      <path
        d="M218 0 C166 48 110 98 64 185 C44 225 26 286 0 368"
        stroke="#C6A46C"
        strokeWidth="2.5"
        strokeDasharray="3 5"
        strokeLinecap="round"
      />

      {/* Right sweeping curtain */}
      <path
        d="M440 0 L215 0 C270 46 328 96 374 185 C398 232 416 300 440 385 Z"
        fill="url(#drapeR)"
        opacity="0.96"
      />
      <path
        d="M440 0 C386 45 392 118 412 196 C425 245 432 308 440 365"
        stroke="#C7A678"
        strokeWidth="1.2"
        strokeOpacity="0.45"
      />
      <path
        d="M398 0 C366 44 378 110 402 175"
        stroke="#B89362"
        strokeWidth="1"
        strokeOpacity="0.4"
      />
      {/* Right scalloped gold trim */}
      <path
        d="M222 0 C274 48 330 98 376 185 C396 225 414 286 440 368"
        stroke="#C6A46C"
        strokeWidth="2.5"
        strokeDasharray="3 5"
        strokeLinecap="round"
      />

      {/* Top valance swag */}
      <path
        d="M0 0 L440 0 L440 24 C365 62 290 64 220 26 C150 64 75 62 0 24 Z"
        fill="url(#swagGrad)"
      />
      <path
        d="M0 24 C75 62 150 64 220 26 C290 64 365 62 440 24"
        stroke="#C6A46C"
        strokeWidth="2"
        strokeDasharray="2 5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function StylisedVenueMap({ venueName, address, coordinatesLabel }) {
  return (
    <div className="map-preview-card">
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 380 190"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="380" height="190" fill="#E8ECE0" />
        {/* Park & water blocks */}
        <path d="M0 0 H110 L95 75 H0 Z" fill="#D5DEC8" />
        <path d="M265 110 H380 V190 H245 Z" fill="#D5DEC8" />
        <path d="M120 135 Q190 120 245 148 L235 190 L110 190 Z" fill="#CFE0E4" />
        {/* Subtle roads */}
        <path d="M-10 55 Q120 65 210 92 T395 112" stroke="#FCFBF7" strokeWidth="10" fill="none" />
        <path d="M-10 55 Q120 65 210 92 T395 112" stroke="#D7D2C5" strokeWidth="1" fill="none" />
        <path d="M90 -10 L165 195" stroke="#FCFBF7" strokeWidth="8" fill="none" />
        <path d="M260 -10 L215 195" stroke="#FCFBF7" strokeWidth="7" fill="none" />
        <path d="M15 130 L370 42" stroke="#F6F3EA" strokeWidth="5" fill="none" />

        {/* Pulsing venue ring */}
        <circle cx="195" cy="90" r="22" fill="#3F4E2C" fillOpacity="0.14" />
        <circle cx="195" cy="90" r="11" fill="#3F4E2C" fillOpacity="0.24" />
        {/* Pin */}
        <path
          d="M195 56 C183.4 56 174 65.4 174 77 C174 91.5 195 110 195 110 C195 110 216 91.5 216 77 C216 65.4 206.6 56 195 56 Z"
          fill="#3F4E2C"
          stroke="#FBF7F0"
          strokeWidth="2.5"
        />
        <circle cx="195" cy="76" r="6" fill="#E5CFA8" />

        {/* Floating label pill */}
        <rect x="16" y="138" width="218" height="38" rx="10" fill="#FBF7F0" fillOpacity="0.94" stroke="#C6A46C" strokeOpacity="0.45" />
        <text x="28" y="155" fill="#2F2A24" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="600">
          {venueName}
        </text>
        <text x="28" y="169" fill="#6C6257" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9.5">
          {address} · {coordinatesLabel}
        </text>
      </svg>
    </div>
  );
}
