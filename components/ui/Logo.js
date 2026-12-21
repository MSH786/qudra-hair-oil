// Qudra ka gol logo: dark brown badge, sunehri ring, "Q" aur patta
export function LogoMark({ size = 46 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="lg-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3d68f" />
          <stop offset=".5" stopColor="#c8963e" />
          <stop offset="1" stopColor="#8f6420" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="23" fill="url(#lg-gold)" />
      <circle cx="24" cy="24" r="20" fill="#2b1d0f" />
      <circle cx="24" cy="24" r="17.5" fill="none" stroke="url(#lg-gold)" strokeWidth=".8" strokeDasharray="1.5 2" />
      <text x="24" y="31.5" textAnchor="middle" fontSize="22" fill="url(#lg-gold)" style={{ fontFamily: "var(--font-head), Georgia, serif" }}>
        Q
      </text>
      <path d="M30 29c4-1 6-4 6-8-4 0-6 3-6 8Z" fill="#7fae5b" />
    </svg>
  );
}

export function Wordmark({ light }) {
  return (
    <span style={{ display: "grid", lineHeight: 1 }}>
      <span style={{ font: "26px/1 var(--font-head), serif", color: light ? "#fff" : "var(--primary)", letterSpacing: ".04em" }}>Qudra</span>
      <span style={{ font: "700 11px/1.4 var(--font-body), sans-serif", color: "var(--gold-d)", letterSpacing: ".18em", textTransform: "uppercase", marginTop: 3 }}>
        Herbal hair oil
      </span>
    </span>
  );
}
