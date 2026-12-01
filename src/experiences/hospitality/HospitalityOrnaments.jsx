export function SprigOrnament({ className = '', size = 24 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M14 24V5M14 20C10.2 19.2 7.5 16.5 7 13C10.5 13.4 13.2 16 14 20ZM14 14.5C17.8 13.7 20.5 11 21 7.5C17.5 7.9 14.8 10.5 14 14.5ZM14 10C11.4 9.3 9.7 7.4 9.5 5C11.9 5.3 13.5 7.2 14 10Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MenuCrestSeal({ size = 58 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="4"
        y="4"
        width="56"
        height="56"
        rx="10"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeDasharray="3 3"
      />
      <rect
        x="10"
        y="10"
        width="44"
        height="44"
        rx="6"
        stroke="currentColor"
        strokeWidth="1"
      />
      {/* Stylized espresso vessel & steam */}
      <path
        d="M21 30H39V36C39 40.97 34.97 45 30 45C25.03 45 21 40.97 21 36V30Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M39 32H41.5C43.43 32 45 33.57 45 35.5C45 37.43 43.43 39 41.5 39H38.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M20 48H41"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M26 25C26 23 27.5 22 27.5 20M31.5 25C31.5 23 33 22 33 20"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DiamondDivider({ className = '' }) {
  return (
    <div className={`h-diamond-divider ${className}`} aria-hidden="true">
      <span className="h-diamond-divider__line" />
      <span className="h-diamond-divider__mark" />
      <span className="h-diamond-divider__line" />
    </div>
  );
}
