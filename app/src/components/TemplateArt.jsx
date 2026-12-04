// TemplateArt — vector-style SVG placeholders drawn in code.
// No emoji, no external images. Each template gets a distinct flat
// vector motif so every meme card looks designed, not empty.

export function TemplateArt({ shape, accent = '#a6ff00', className = '' }) {
  const common = { className, viewBox: '0 0 200 120', fill: 'none', 'aria-hidden': true }
  switch (shape) {
    case 'rocket':
      return (
        <svg {...common}>
          <path d="M100 8c14 12 20 30 16 48l-8 22h-16l-8-22c-4-18 2-36 16-48z" fill={accent} opacity="0.9" />
          <circle cx="100" cy="38" r="9" fill="#0a0f0a" />
          <circle cx="100" cy="38" r="5" fill="#ffffff" />
          <path d="M84 66l-14 18 14-4zM116 66l14 18-14-4z" fill="#ffffff" opacity="0.85" />
          <path d="M96 82h8l4 16c-2 6-4 10-8 12-4-2-6-6-8-12z" fill="#ffd60a" />
          <path d="M30 100h140" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 10" />
        </svg>
      )
    case 'bell':
      return (
        <svg {...common}>
          <path d="M100 22c-26 0-40 20-40 44v10l-8 12h96l-8-12v-10c0-24-14-44-40-44z" fill={accent} opacity="0.92" />
          <rect x="92" y="8" width="16" height="12" rx="6" fill="#ffffff" />
          <circle cx="100" cy="100" r="8" fill="#ffffff" />
          <path d="M52 40c-6 8-8 18-6 28M148 40c6 8 8 18 6 28" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="3" strokeLinecap="round" />
          <path d="M28 104h144" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 10" />
        </svg>
      )
    case 'chart':
      return (
        <svg {...common}>
          <rect x="28" y="58" width="16" height="42" rx="3" fill="#ffffff" opacity="0.85" />
          <rect x="58" y="44" width="16" height="56" rx="3" fill={accent} />
          <rect x="88" y="62" width="16" height="38" rx="3" fill="#ffffff" opacity="0.85" />
          <rect x="118" y="30" width="16" height="70" rx="3" fill={accent} />
          <rect x="148" y="16" width="16" height="84" rx="3" fill="#ffd60a" />
          <path d="M20 58L60 40L96 56L134 26L172 12" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M160 6h14v14" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'laser':
      return (
        <svg {...common}>
          <circle cx="72" cy="52" r="22" fill="#0a0f0a" stroke="#ffffff" strokeWidth="3" />
          <circle cx="128" cy="52" r="22" fill="#0a0f0a" stroke="#ffffff" strokeWidth="3" />
          <path d="M50 52H8M192 52h-42" stroke={accent} strokeWidth="6" strokeLinecap="round" />
          <path d="M60 44l12 8M140 44l-12 8" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          <path d="M52 92c14 12 82 12 96 0" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="4" strokeLinecap="round" />
          <path d="M30 108h140" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 10" />
        </svg>
      )
    case 'vault':
      return (
        <svg {...common}>
          <rect x="42" y="34" width="116" height="66" rx="10" fill={accent} opacity="0.92" />
          <rect x="42" y="34" width="116" height="22" rx="10" fill="#0a0f0a" opacity="0.35" />
          <circle cx="100" cy="70" r="16" fill="#0a0f0a" />
          <circle cx="100" cy="70" r="7" fill="#ffffff" />
          <rect x="92" y="56" width="16" height="6" rx="3" fill="#ffffff" />
          <path d="M84 100v8M100 100v8M116 100v8" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
          <path d="M30 108h140" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 10" />
        </svg>
      )
    case 'flame':
    default:
      return (
        <svg {...common}>
          <path d="M100 10c8 18 26 26 26 50a26 26 0 11-52 0c0-12 6-20 10-28 2 6 6 10 10 10-2-12 0-24 6-32z" fill={accent} opacity="0.95" />
          <path d="M100 52c5 8 12 12 12 22a12 12 0 11-24 0c0-6 3-10 5-14 1 3 3 5 7 5-1-5 0-9 0-13z" fill="#ffffff" />
          <path d="M52 104h96" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 10" />
        </svg>
      )
  }
}
