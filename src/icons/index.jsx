import React from 'react'

const Wrap = ({ size = 20, color = 'currentColor', children, style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={style}
  >
    {children}
  </svg>
)

export const Lens = (p) => (
  <Wrap {...p}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m20 20-4.5-4.5" />
    <circle cx="11" cy="11" r="2.2" fill={p.color || 'currentColor'} stroke="none" />
  </Wrap>
)

export const Arrow = ({ rotate = 0, ...p }) => (
  <Wrap {...p} style={{ transform: `rotate(${rotate}deg)` }}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Wrap>
)

export const Plus = (p) => (
  <Wrap {...p}>
    <path d="M12 5v14M5 12h14" />
  </Wrap>
)

export const Check = (p) => (
  <Wrap {...p} strokeWidth="2">
    <path d="M4 12l5 5L20 7" />
  </Wrap>
)

export const X = (p) => (
  <Wrap {...p} strokeWidth="2">
    <path d="M5 5l14 14M19 5L5 19" />
  </Wrap>
)

export const Bolt = (p) => (
  <Wrap {...p}>
    <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" />
  </Wrap>
)

export const Eye = (p) => (
  <Wrap {...p}>
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
    <circle cx="12" cy="12" r="3" />
  </Wrap>
)

export const EyeOff = (p) => (
  <Wrap {...p}>
    <path d="M3 3l18 18M10.6 10.6a3 3 0 0 0 4.2 4.2M9.5 5.4A10.5 10.5 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.4 4.2M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7c1.5 0 2.9-.3 4.2-.8" />
  </Wrap>
)

export const Bell = (p) => (
  <Wrap {...p}>
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9zM10 21a2 2 0 0 0 4 0" />
  </Wrap>
)

export const Code = (p) => (
  <Wrap {...p}>
    <path d="M16 18l6-6-6-6M8 6l-6 6 6 6M14 4l-4 16" />
  </Wrap>
)

export const Cards = (p) => (
  <Wrap {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 10h18" />
  </Wrap>
)

export const Chart = (p) => (
  <Wrap {...p}>
    <path d="M3 3v18h18M7 14l4-4 4 4 5-5" />
  </Wrap>
)

export const Sparkle = (p) => (
  <Wrap {...p}>
    <path d="M12 3l1.8 5.5L19 10l-5.2 1.5L12 17l-1.8-5.5L5 10l5.2-1.5z" />
    <path d="M19 17l.8 2 2 .8-2 .8L19 23l-.8-2-2-.8 2-.8z" />
  </Wrap>
)

export const Settings = (p) => (
  <Wrap {...p}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 9 4.6 1.7 1.7 0 0 0 10 3.1V3a2 2 0 1 1 4 0v.1A1.7 1.7 0 0 0 15 4.6c.6.3 1.3.2 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8 1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
  </Wrap>
)

export const Logout = (p) => (
  <Wrap {...p}>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
  </Wrap>
)

export const Menu = (p) => (
  <Wrap {...p} strokeWidth="1.8">
    <path d="M3 6h18M3 12h18M3 18h18" />
  </Wrap>
)

export const Copy = (p) => (
  <Wrap {...p}>
    <rect x="9" y="9" width="13" height="13" rx="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </Wrap>
)

export const Lock = (p) => (
  <Wrap {...p}>
    <rect x="4" y="11" width="16" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </Wrap>
)

export const Globe = (p) => (
  <Wrap {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a14 14 0 0 1 0 18A14 14 0 0 1 12 3z" />
  </Wrap>
)

export const Trash = (p) => (
  <Wrap {...p}>
    <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6" />
  </Wrap>
)

export const Search = (p) => (
  <Wrap {...p}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </Wrap>
)

export const Filter = (p) => (
  <Wrap {...p}>
    <path d="M22 3H2l8 9.5V19l4 2v-8.5L22 3z" />
  </Wrap>
)

export const Download = (p) => (
  <Wrap {...p}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
  </Wrap>
)

export const User = (p) => (
  <Wrap {...p}>
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </Wrap>
)

export const Refresh = (p) => (
  <Wrap {...p}>
    <path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5" />
  </Wrap>
)
