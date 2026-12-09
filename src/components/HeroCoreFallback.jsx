export function HeroCoreFallback() {
  return (
    <div className="hero-core-fallback" aria-hidden="true">
      <div className="hero-core-fallback__glow" />
      <svg
        viewBox="0 0 360 360"
        className="hero-core-fallback__svg"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#48D9FF" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#0B1B33" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#07111F" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="180" cy="180" r="165" fill="url(#coreGlow)" />
        <ellipse
          cx="180"
          cy="180"
          rx="140"
          ry="52"
          transform="rotate(-24 180 180)"
          stroke="#48D9FF"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <ellipse
          cx="180"
          cy="180"
          rx="132"
          ry="46"
          transform="rotate(32 180 180)"
          stroke="#F5C64B"
          strokeOpacity="0.42"
          strokeWidth="1"
          strokeDasharray="6 6"
        />
        <circle
          cx="180"
          cy="180"
          r="98"
          stroke="#48D9FF"
          strokeOpacity="0.25"
          strokeWidth="1"
        />
        <polygon
          points="180,96 252,138 252,222 180,264 108,222 108,138"
          stroke="#48D9FF"
          strokeOpacity="0.7"
          strokeWidth="1.4"
          fill="#0B1B33"
          fillOpacity="0.55"
        />
        <polygon
          points="180,126 226,153 226,207 180,234 134,207 134,153"
          stroke="#48D9FF"
          strokeOpacity="0.9"
          strokeWidth="1.4"
        />
        <circle cx="180" cy="180" r="24" fill="#48D9FF" fillOpacity="0.2" stroke="#48D9FF" />
        <circle cx="180" cy="180" r="8" fill="#F5C64B" />
        <circle cx="252" cy="138" r="3.5" fill="#48D9FF" />
        <circle cx="108" cy="222" r="3.5" fill="#C82032" />
        <circle cx="180" cy="96" r="3.5" fill="#F5C64B" />
      </svg>
    </div>
  );
}
