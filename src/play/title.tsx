export function TitleArt() {
  return <svg viewBox="0 0 320 260" role="img" aria-label="">
    <defs>
      <linearGradient id="road" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#1b1438" /><stop offset="1" stopColor="#2c2350" /></linearGradient>
      <radialGradient id="beam" cx=".5" cy="1" r="1"><stop offset="0" stopColor="#fff6c9" stopOpacity=".6" /><stop offset="1" stopColor="#fff6c9" stopOpacity="0" /></radialGradient>
    </defs>
    <path d="M110 0h100l60 260H50z" fill="url(#road)" />
    <path d="M158 0h4v30h-4zM156 60h8v40h-8zM153 140h14v50h-14z" fill="#ffe27a" opacity=".8" />
    <path d="M120 120l-40-120h60z" fill="url(#beam)" transform="translate(70 70) rotate(180 90 60)" />
    <g transform="translate(160 170)">
      <rect x="-30" y="-58" width="60" height="112" rx="16" fill="var(--signal)" stroke="#120c26" strokeWidth="5" />
      <rect x="-22" y="-48" width="44" height="22" rx="6" fill="#bfe9ff" />
      <rect x="-18" y="-10" width="36" height="34" rx="5" fill="#120c26" opacity=".25" />
      <circle cx="-20" cy="50" r="5" fill="#ff4f6d" /><circle cx="20" cy="50" r="5" fill="#ff4f6d" />
    </g>
    <g transform="translate(250 70) rotate(8)"><rect x="-22" y="-14" width="44" height="28" rx="6" fill="#fff2d6" stroke="#120c26" strokeWidth="4" /><path d="M-10 0h20" stroke="#120c26" strokeWidth="4" /></g>
    <circle cx="40" cy="40" r="26" fill="#ff4fd8" opacity=".25" /><circle cx="290" cy="200" r="30" fill="#4fd8ff" opacity=".2" />
  </svg>;
}
