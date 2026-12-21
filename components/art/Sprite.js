// Bottle, patta aur gradients aik dafa define hote hain, phir <use> se baar baar
// istemal hote hain. Is se HTML chhota rehta hai.
export default function ArtSprite() {
  const ribs = [76, 84, 92, 100, 108, 116, 124];
  const serif = { fontFamily: "var(--font-head), Georgia, serif" };
  const sans = { fontFamily: "var(--font-body), sans-serif", fontWeight: 800 };
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="q-glass" x1="0" x2="1">
          <stop offset="0" stopColor="#2a1206" />
          <stop offset=".28" stopColor="#6b350d" />
          <stop offset=".55" stopColor="#a9601a" />
          <stop offset=".78" stopColor="#6b350d" />
          <stop offset="1" stopColor="#2a1206" />
        </linearGradient>
        <linearGradient id="q-cap" x1="0" x2="1">
          <stop offset="0" stopColor="#7a5514" />
          <stop offset=".45" stopColor="#f6dd96" />
          <stop offset=".7" stopColor="#c8963e" />
          <stop offset="1" stopColor="#6e4a10" />
        </linearGradient>
        <linearGradient id="q-goldtext" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6dd96" />
          <stop offset="1" stopColor="#c8963e" />
        </linearGradient>
        <linearGradient id="q-label" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b1d0f" />
          <stop offset="1" stopColor="#140c04" />
        </linearGradient>
        <radialGradient id="q-amla" cx=".35" cy=".35" r=".75">
          <stop offset="0" stopColor="#e4f2a6" />
          <stop offset=".6" stopColor="#a9c95a" />
          <stop offset="1" stopColor="#6f9433" />
        </radialGradient>

        <symbol id="q-bottle" viewBox="0 0 200 360">
          <ellipse cx="100" cy="352" rx="80" ry="8" fill="#000" opacity=".22" />
          {/* cap */}
          <rect x="64" y="6" width="72" height="58" rx="9" fill="url(#q-cap)" />
          {ribs.map((x) => (
            <line key={x} x1={x} x2={x} y1="12" y2="58" stroke="#5b4210" strokeOpacity=".3" strokeWidth="2" />
          ))}
          <rect x="64" y="56" width="72" height="8" fill="#5b3f0c" opacity=".5" />
          <rect x="78" y="62" width="44" height="22" fill="#24110a" />
          {/* glass */}
          <path d="M80 82C80 106 26 106 26 150V328Q26 350 48 350H152Q174 350 174 328V150C174 106 120 106 120 82Z" fill="url(#q-glass)" />
          <path d="M40 154C40 132 56 121 70 115V123C59 131 51 139 51 156V322Q51 336 44 337Q40 335 40 326Z" fill="#fff" opacity=".22" />
          <path d="M152 142C160 152 162 162 162 174V204" stroke="#fff" strokeOpacity=".18" strokeWidth="4" strokeLinecap="round" fill="none" />
          {/* label */}
          <rect x="36" y="160" width="128" height="164" rx="10" fill="url(#q-label)" />
          <rect x="42" y="166" width="116" height="152" rx="7" fill="none" stroke="url(#q-goldtext)" strokeWidth="1.4" />
          <path d="M100 166v6M100 312v6" stroke="#c8963e" strokeWidth="1.4" />
          <g transform="translate(100 200)">
            <path d="M0-22C-10-14-10 0 0 5C10 0 10-14 0-22Z" fill="#7fae5b" />
            <path d="M0-18V3" stroke="#2b1d0f" strokeWidth="1.1" />
            <path d="M-2 5C-16 3-21-6-21-12C-12-12-4-7-2 5ZM2 5C16 3 21-6 21-12C12-12 4-7 2 5Z" fill="url(#q-goldtext)" />
          </g>
          <text x="100" y="234" textAnchor="middle" fontSize="24" fill="url(#q-goldtext)" letterSpacing="3" style={serif}>
            QUDRA
          </text>
          <text x="100" y="252" textAnchor="middle" fontSize="9" fill="#f3e3bf" letterSpacing="1.6" style={sans}>
            HERBAL HAIR OIL
          </text>
          <line x1="62" x2="138" y1="262" y2="262" stroke="#c8963e" strokeWidth="1" />
          <text x="100" y="276" textAnchor="middle" fontSize="7.2" fill="#d9c49a" letterSpacing=".6" style={sans}>
            AMLA · ROSEMARY · KALONJI
          </text>
        </symbol>

        <symbol id="q-leaf" viewBox="0 -30 84 60" overflow="visible">
          <path d="M0 0C18-24 54-28 84 0C54 28 18 24 0 0Z" fill="currentColor" />
          <path d="M2 0H80M24 0l12-8M24 0l12 8M44 0l12-9M44 0l12 9" stroke="#000" strokeOpacity=".22" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        </symbol>
      </defs>
    </svg>
  );
}
