type Mood = "idle" | "pr";

export function VaultMascot({ mood = "idle", size = 112 }: { mood?: Mood; size?: number }) {
  const glow = mood === "pr";
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      {glow ? (
        <span className="absolute inset-[-10%] rounded-full bg-amber-400/20 blur-xl" aria-hidden />
      ) : null}
      <svg
        viewBox="0 0 120 120"
        width={size}
        height={size}
        role="img"
        aria-label="Mascotte NeuroVault"
        className="relative drop-shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
      >
        <defs>
          <linearGradient id="nv-body" x1="20" y1="10" x2="100" y2="110" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2a2a38" />
            <stop offset="1" stopColor="#12121a" />
          </linearGradient>
          <linearGradient id="nv-face" x1="36" y1="38" x2="84" y2="78" gradientUnits="userSpaceOnUse">
            <stop stopColor="#f8f4ea" />
            <stop offset="1" stopColor="#e7d9c3" />
          </linearGradient>
        </defs>
        <ellipse cx="60" cy="108" rx="28" ry="6" fill="#000" opacity="0.35" />
        <rect x="28" y="26" width="64" height="72" rx="22" fill="url(#nv-body)" />
        <rect x="34" y="20" width="52" height="18" rx="9" fill="#1c1c28" />
        <rect x="48" y="16" width="24" height="10" rx="4" fill="#f5b942" />
        <circle cx="60" cy="21" r="3.2" fill="#0c0c12" />
        <rect x="38" y="40" width="44" height="36" rx="16" fill="url(#nv-face)" />
        <ellipse cx="50" cy="56" rx="6.5" ry="7.5" fill="#0c0c12" />
        <ellipse cx="70" cy="56" rx="6.5" ry="7.5" fill="#0c0c12" />
        <circle cx="52" cy="54" r="2" fill="#fff" />
        <circle cx="72" cy="54" r="2" fill="#fff" />
        <path d="M56 66c2.4 3 5.6 3 8 0" stroke="#c45c2a" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        {glow ? (
          <>
            <circle cx="50" cy="56" r="10" fill="#f5b942" opacity="0.18" />
            <circle cx="70" cy="56" r="10" fill="#f5b942" opacity="0.18" />
          </>
        ) : null}
        <rect x="46" y="82" width="28" height="8" rx="3" fill="#f5b942" />
        <rect x="54" y="80" width="12" height="12" rx="2" fill="#d4921a" />
      </svg>
    </div>
  );
}
