export default function StickmanMark({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
    >
      {/* Floating mascot head */}
      <circle cx="14" cy="9.5" r="5.6" fill="#1A324B" stroke="#8BB9D9" strokeWidth="1.2" />
      {/* Glowing Glacier Blue eyes */}
      <ellipse cx="12.1" cy="9.4" rx="1.05" ry="1.25" fill="#8BB9D9" />
      <ellipse cx="15.9" cy="9.4" rx="1.05" ry="1.25" fill="#8BB9D9" />
      {/* Rounded shoulders / torso */}
      <path
        d="M8 24.5C8 20.1 10.7 17.4 14 17.4C17.3 17.4 20 20.1 20 24.5"
        fill="#1A324B"
        stroke="#8BB9D9"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
