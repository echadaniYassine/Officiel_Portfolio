function Icon({ size = 20, className = '', children }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`flex-none ${className}`}
    >
      {children}
    </svg>
  )
}

export const CloseIcon = () => (
  <Icon>
    <path d="M6 6l12 12M18 6L6 18" />
  </Icon>
)
export const ClearIcon = () => (
  <Icon>
    <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
  </Icon>
)
export const SendIcon = () => (
  <Icon>
    <path d="M12 19V5M6 11l6-6 6 6" />
  </Icon>
)
export const OutIcon = () => (
  <Icon size={18} className="rtl:-scale-x-100">
    <path d="M8 16L16 8M9 8h7v7" />
  </Icon>
)

export const CopyIcon = () => (
  <Icon size={18}>
    <path d="M9 9h11v11H9zM5 15H4V4h11v1" />
  </Icon>
)
export const DownloadIcon = () => (
  <Icon size={18}>
    <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
  </Icon>
)

export function Logo({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true" className="flex-none">
      <ellipse cx="32" cy="32" rx="27" ry="10" transform="rotate(-20 32 32)" stroke="var(--violet)" strokeWidth="2" />
      <path
        d="M24 22 L15 32 L24 42 M40 22 L49 32 L40 42 M35 20 L29 44"
        stroke="var(--ink)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="7" cy="41" r="4" fill="var(--sun)" />
    </svg>
  )
}
