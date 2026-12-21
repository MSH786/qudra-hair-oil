// Halki line icons (inline SVG, koi icon library nahi = kam JS)
export const iconPaths = {
  root: (
    <>
      <path d="M24 6v18" />
      <path d="M24 24c-6 4-8 10-8 18M24 24c6 4 8 10 8 18M24 28v14" />
      <path d="M24 12c-5-4-10-4-13-2 2 4 7 6 13 4M24 12c5-4 10-4 13-2-2 4-7 6-13 4" />
    </>
  ),
  drop: <path d="M24 6S11 21 11 30a13 13 0 0 0 26 0c0-9-13-24-13-24Zm-6 24a6 6 0 0 0 6 6" />,
  leaf: (
    <>
      <path d="M8 40C8 20 22 8 40 8c0 20-12 32-32 32Z" />
      <path d="M8 40 30 18" />
    </>
  ),
  spark: <path d="M24 6l4 14 14 4-14 4-4 14-4-14-14-4 14-4Z" />,
  shield: (
    <>
      <path d="M24 6 38 11v11c0 10-6 17-14 20-8-3-14-10-14-20V11Z" />
      <path d="m17 24 5 5 9-10" />
    </>
  ),
  wave: <path d="M6 18c6-6 12 6 18 0s12 6 18 0M6 30c6-6 12 6 18 0s12 6 18 0" />,
  truck: (
    <>
      <path d="M4 12h24v20H4zM28 20h9l7 7v5H28z" />
      <circle cx="12" cy="35" r="4" />
      <circle cx="36" cy="35" r="4" />
    </>
  ),
  cash: (
    <>
      <rect x="5" y="12" width="38" height="24" rx="4" />
      <circle cx="24" cy="24" r="5" />
      <path d="M11 18v12M37 18v12" />
    </>
  ),
  close: <path d="M14 14l20 20M34 14 14 34" />,
  sprout: (
    <>
      <path d="M24 42V22" />
      <path d="M24 26c0-8-6-13-15-13 0 9 6 13 15 13ZM24 22c0-7 5-12 14-12 0 8-5 12-14 12Z" />
    </>
  ),
  clock: (
    <>
      <circle cx="24" cy="24" r="17" />
      <path d="M24 14v10l7 5" />
    </>
  ),
  bag: (
    <>
      <path d="M9 16h30l-2 26H11Z" />
      <path d="M17 16v-3a7 7 0 0 1 14 0v3" />
    </>
  ),
  mail: (
    <>
      <rect x="6" y="11" width="36" height="26" rx="3" />
      <path d="m7 13 17 13 17-13" />
    </>
  ),
  phone: <path d="M15 7h-4a3 3 0 0 0-3 3c0 17 13 30 30 30a3 3 0 0 0 3-3v-4l-8-4-4 4c-5-2-9-6-11-11l4-4Z" />,
  pin: (
    <>
      <path d="M24 43S10 30 10 20a14 14 0 0 1 28 0c0 10-14 23-14 23Z" />
      <circle cx="24" cy="20" r="5" />
    </>
  ),
  check: <path d="m10 25 9 9 19-20" />,
  share: (
    <>
      <circle cx="35" cy="11" r="5" />
      <circle cx="13" cy="24" r="5" />
      <circle cx="35" cy="37" r="5" />
      <path d="m17.5 21.5 13-8M17.5 26.5l13 8" />
    </>
  ),
  box: (
    <>
      <path d="M6 15 24 7l18 8v18l-18 8-18-8Z" />
      <path d="m6 15 18 8 18-8M24 23v18" />
    </>
  ),
  cart: (
    <>
      <path d="M5 8h6l4 22h22l4-15H13" />
      <circle cx="18" cy="38" r="3" />
      <circle cx="34" cy="38" r="3" />
    </>
  ),
  menu: <path d="M8 14h32M8 24h32M8 34h32" />,
  arrow: <path d="M10 24h28M28 14l10 10-10 10" />,
};

export function Icon({ name, className }) {
  if (name === "whatsapp") return <WhatsAppIcon className={className} />;
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {iconPaths[name]}
    </svg>
  );
}

export function WhatsAppIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path d="M16 3.2A12.8 12.8 0 0 0 5 22.5L3.3 28.7l6.4-1.7A12.8 12.8 0 1 0 16 3.2Z" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M11.6 9.6c.4-.4 1-.4 1.3.1l1.5 2.2c.3.4.2.9-.1 1.2l-.9.9a8.2 8.2 0 0 0 3.7 3.7l.9-.9c.3-.3.8-.4 1.2-.1l2.2 1.5c.5.3.5.9.1 1.3l-.9.9c-.8.8-2 1.1-3.1.7a12 12 0 0 1-7.1-7.1c-.4-1.1-.1-2.3.7-3.1Z" fill="currentColor" />
    </svg>
  );
}

// Social media icons (bhare hue, brand ke rang ke baghair)
const social = {
  Facebook: <path d="M13.5 21v-7.5H16l.4-3h-2.9V8.7c0-.9.3-1.5 1.5-1.5h1.5V4.5a20 20 0 0 0-2.3-.1c-2.3 0-3.8 1.4-3.8 3.9v2.2H8v3h2.4V21Z" />,
  Instagram: (
    <path d="M12 3c-2.4 0-2.7 0-3.7.1-2.6.1-4.1 1.6-4.2 4.2C4 8.3 4 8.6 4 11s0 2.7.1 3.7c.1 2.6 1.6 4.1 4.2 4.2 1 .1 1.3.1 3.7.1s2.7 0 3.7-.1c2.6-.1 4.1-1.6 4.2-4.2.1-1 .1-1.3.1-3.7s0-2.7-.1-3.7c-.1-2.6-1.6-4.1-4.2-4.2C14.7 3 14.4 3 12 3Zm0 4.4a3.6 3.6 0 1 1 0 7.2 3.6 3.6 0 0 1 0-7.2Zm0 1.5a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0-4.2Zm4.1-2.6a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z" transform="translate(0 1)" />
  ),
  TikTok: <path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.8 5.8 0 1 0 5 5.7V9.1a7.3 7.3 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.3-1.6Z" />,
  YouTube: <path d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2 27 27 0 0 0 2 12a27 27 0 0 0 .4 4.8 2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8A27 27 0 0 0 22 12a27 27 0 0 0-.4-4.8ZM10 15V9l5.2 3Z" />,
};

export function SocialIcon({ name, className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      {social[name]}
    </svg>
  );
}
