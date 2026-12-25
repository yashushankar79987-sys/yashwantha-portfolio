import React from 'react'

export function ToolIcon({ id }) {
  switch (id) {
    case 'python':
      return (
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          <path d="M15.9 3c-4.7 0-4.4 2-4.4 2v2.1h4.5v.6H9.7S6.5 7.3 6.5 12c0 4.7 2.8 4.5 2.8 4.5h1.7v-2.2s-.1-2.8 2.7-2.8h4.7s2.6 0 2.6-2.5V5.6S21.4 3 15.9 3zm-2.6 1.6a.9.9 0 110 1.8.9.9 0 010-1.8z" fill="#3776AB"/>
          <path d="M16.1 29c4.7 0 4.4-2 4.4-2v-2.1H16v-.6h6.3s3.2.4 3.2-4.3c0-4.7-2.8-4.5-2.8-4.5H21v2.2s.1 2.8-2.7 2.8h-4.7s-2.6 0-2.6 2.5v3.4s-.4 2.6 5.1 2.6zm2.6-1.6a.9.9 0 110-1.8.9.9 0 010 1.8z" fill="#FFD43B"/>
        </svg>
      )
    case 'c':
      return (
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          <path d="M22.8 20.4A8.5 8.5 0 1122.8 11.6" stroke="#111214" strokeWidth="5.2" strokeLinecap="round"/>
        </svg>
      )
    case 'js':
      return (
        <svg width="28" height="28" viewBox="0 0 32 32">
          <rect x="4" y="4" width="24" height="24" rx="4" fill="#111214"/>
          <text x="16" y="22" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="sans-serif">JS</text>
        </svg>
      )
    case 'html5':
      return (
        <svg width="28" height="28" viewBox="0 0 32 32">
          <path d="M6 4h20l-1.8 20.5L16 27l-8.2-2.5L6 4z" fill="#E34F26"/>
          <path d="M16 6v19.2l6.6-2L24 6H16z" fill="#EF652A"/>
          <path d="M10.5 10h11l-.4 3H13.6l.3 3h6.9l-.7 6.5-4.1 1.2-4.1-1.2-.3-3h2.8l.1 1.4 1.5.4 1.5-.4.3-2.9H11.2l-.7-8z" fill="#fff"/>
        </svg>
      )
    case 'css':
      return (
        <svg width="28" height="28" viewBox="0 0 32 32">
          <rect x="4" y="4" width="24" height="24" rx="5" fill="#663399"/>
          <text x="16" y="20" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="800" fontFamily="sans-serif">CSS</text>
        </svg>
      )
    case 'sqlite':
      return (
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          <rect x="6" y="4" width="16" height="20" rx="3" fill="#0F4C81"/>
          <path d="M16 10c4-4 8-5 8-5s-2 9-7 15c-1.5 1.8-2 4-2 4s-.5-3 1-14z" fill="#46A2DA"/>
        </svg>
      )
    case 'opencv':
      return (
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="9" r="4.5" stroke="#5C3EE8" strokeWidth="3"/>
          <circle cx="9.5" cy="21" r="4.5" stroke="#5C3EE8" strokeWidth="3"/>
          <circle cx="22.5" cy="21" r="4.5" stroke="#5C3EE8" strokeWidth="3"/>
        </svg>
      )
    case 'sklearn':
      return (
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          <ellipse cx="14" cy="18" rx="8" ry="5" fill="#F89939"/>
          <circle cx="21" cy="12" r="4" fill="#3499CD"/>
        </svg>
      )
    case 'numpy':
      return (
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          <polygon points="16,4 27,10 27,22 16,28 5,22 5,10" stroke="#111214" strokeWidth="2.2" fill="#E8F1FA"/>
          <path d="M16 4v24M5 10l22 12M27 10L5 22" stroke="#4D77CF" strokeWidth="2"/>
        </svg>
      )
    case 'fastapi':
      return (
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="12" fill="#05998B"/>
          <path d="M17.5 8L11 17h5l-1.5 7L21 15h-5l1.5-7z" fill="#fff"/>
        </svg>
      )
    case 'flask':
      return (
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          <path d="M12 6h8M14 6v7l-5 10a2 2 0 001.8 3h10.4a2 2 0 001.8-3l-5-10V6" stroke="#3B82F6" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    case 'streamlit':
      return (
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          <path d="M4 11l12 6 12-6-4 13H8L4 11z" fill="#FF4B4B"/>
          <path d="M16 17l4-8 4 8h-8z" fill="#FF8C8C"/>
        </svg>
      )
    case 'vercel':
      return (
        <svg width="26" height="26" viewBox="0 0 32 32">
          <polygon points="16,5 28,26 4,26" fill="#111214"/>
        </svg>
      )
    case 'git':
      return (
        <svg width="28" height="28" viewBox="0 0 32 32">
          <rect x="7" y="7" width="18" height="18" rx="3" transform="rotate(45 16 16)" fill="#F05032"/>
          <circle cx="16" cy="11" r="2" fill="#fff"/>
          <circle cx="16" cy="21" r="2" fill="#fff"/>
          <circle cx="21" cy="16" r="2" fill="#fff"/>
          <path d="M16 11v10M16 14l5 2" stroke="#fff" strokeWidth="2"/>
        </svg>
      )
    case 'github':
      return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="#111214">
          <path d="M12 .5A11.5 11.5 0 00.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11 11 0 015.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.5 11.5 0 0023.5 12 11.5 11.5 0 0012 .5z"/>
        </svg>
      )
    case 'video':
      return (
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          <rect x="4" y="6" width="24" height="20" rx="4" fill="#1144FF"/>
          <polygon points="13,11 22,16 13,21" fill="#FFFFFF"/>
        </svg>
      )
    case 'reels':
      return (
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          <rect x="5" y="5" width="22" height="22" rx="5" stroke="#111214" strokeWidth="2.4"/>
          <path d="M5 12h22M11 5l3 7M19 5l3 7" stroke="#111214" strokeWidth="2"/>
          <polygon points="14,15 20,18.5 14,22" fill="#1144FF"/>
        </svg>
      )
    case 'camera':
      return (
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          <rect x="4" y="9" width="24" height="17" rx="4" fill="#111214"/>
          <circle cx="16" cy="17.5" r="4.5" stroke="#FFFFFF" strokeWidth="2.2"/>
          <path d="M11 9l1.8-3h6.4L21 9" fill="#111214"/>
        </svg>
      )
    default:
      return null
  }
}

export function PixelProjectEmblem({ type }) {
  if (type === 'leaf') {
    return (
      <svg width="108" height="108" viewBox="0 0 24 24" fill="#FFFFFF" shapeRendering="crispEdges">
        <rect x="5" y="4" width="4" height="1" />
        <rect x="5" y="5" width="7" height="1" />
        <rect x="4" y="6" width="10" height="1" />
        <rect x="4" y="7" width="12" height="1" />
        <rect x="4" y="8" width="13" height="1" />
        <rect x="5" y="9" width="13" height="1" />
        <rect x="5" y="10" width="14" height="1" />
        <rect x="6" y="11" width="13" height="1" />
        <rect x="7" y="12" width="12" height="1" />
        <rect x="8" y="13" width="11" height="1" />
        <rect x="9" y="14" width="10" height="1" />
        <rect x="11" y="15" width="8" height="1" />
        <rect x="13" y="16" width="6" height="1" />
        <rect x="15" y="17" width="5" height="1" />
        <rect x="18" y="18" width="2" height="2" />
        {/* diagonal stem cutout */}
        <rect x="6" y="6" width="1" height="1" fill="#1144FF" />
        <rect x="7" y="7" width="1" height="1" fill="#1144FF" />
        <rect x="8" y="8" width="1" height="1" fill="#1144FF" />
        <rect x="9" y="9" width="1" height="1" fill="#1144FF" />
        <rect x="10" y="10" width="1" height="1" fill="#1144FF" />
        <rect x="11" y="11" width="1" height="1" fill="#1144FF" />
        <rect x="12" y="12" width="1" height="1" fill="#1144FF" />
        <rect x="13" y="13" width="1" height="1" fill="#1144FF" />
        <rect x="14" y="14" width="1" height="1" fill="#1144FF" />
        <rect x="15" y="15" width="1" height="1" fill="#1144FF" />
      </svg>
    )
  }
  if (type === 'grid') {
    return (
      <svg width="108" height="108" viewBox="0 0 24 24" fill="#FFFFFF" shapeRendering="crispEdges">
        <rect x="4" y="4" width="4" height="4" />
        <rect x="10" y="4" width="4" height="4" opacity="0.5" />
        <rect x="16" y="4" width="4" height="4" />
        <rect x="4" y="10" width="4" height="4" opacity="0.5" />
        <rect x="10" y="10" width="4" height="4" />
        <rect x="16" y="10" width="4" height="4" opacity="0.5" />
        <rect x="4" y="16" width="4" height="4" />
        <rect x="10" y="16" width="4" height="4" />
        <rect x="16" y="16" width="4" height="4" />
      </svg>
    )
  }
  // Anti-Meghana geometric bracket emblem matching screenshot
  return (
    <svg width="116" height="84" viewBox="0 0 32 22" fill="#FFFFFF">
      <path d="M5 2h22v4h-3v10h3v4H5v-4h3V6H5V2zm7 4v3h8V6h-8zm0 7v3h8v-3h-8z" />
    </svg>
  )
}
