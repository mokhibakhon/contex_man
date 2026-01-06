export function HeroGraphic() {
  return (
    <svg viewBox="0 0 480 360" role="img" aria-label="Abstract AI network" className="h-full w-full">
      <defs>
        <linearGradient id="heroGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3AA6FF" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
      </defs>
      <rect width="480" height="360" rx="32" fill="#0B1C2D" />
      <g fill="none" stroke="url(#heroGradient)" strokeWidth="2" opacity="0.85">
        <circle cx="120" cy="100" r="40" />
        <circle cx="340" cy="80" r="32" />
        <circle cx="260" cy="220" r="54" />
        <circle cx="120" cy="260" r="26" />
        <circle cx="380" cy="240" r="20" />
        <path d="M120 100 L260 220 L340 80" />
        <path d="M260 220 L120 260" />
        <path d="M260 220 L380 240" />
      </g>
      <g fill="#F8FAFC" opacity="0.9">
        <circle cx="120" cy="100" r="6" />
        <circle cx="340" cy="80" r="6" />
        <circle cx="260" cy="220" r="6" />
        <circle cx="120" cy="260" r="6" />
        <circle cx="380" cy="240" r="6" />
      </g>
    </svg>
  );
}
