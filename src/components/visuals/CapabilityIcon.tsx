import type { ReactElement } from 'react'

type CapabilityIconProps = {
  type: string
  className?: string
}

const CapabilityIcon = ({ type, className = 'h-6 w-6' }: CapabilityIconProps) => {
  const icons: Record<string, ReactElement> = {
    dna: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M8 4c2 3 4 6 4 8s-2 5-4 8M16 4c-2 3-4 6-4 8s2 5 4 8M6 8h12M6 16h12"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
    protein: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <circle cx="12" cy="6" r="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="6" cy="14" r="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="18" cy="14" r="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="20" r="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 8v4M8.5 12.5 10 14M15.5 12.5 14 14M12 16v2" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    crispr: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M4 12h16M12 4v16M8 8l8 8M16 8l-8 8"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
    ai: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="9" cy="9" r="1.5" fill="currentColor" />
        <circle cx="15" cy="9" r="1.5" fill="currentColor" />
        <circle cx="9" cy="15" r="1.5" fill="currentColor" />
        <circle cx="15" cy="15" r="1.5" fill="currentColor" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      </svg>
    ),
    biomarker: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M4 20V4M4 20h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path
          d="M7 16l3-4 3 2 4-6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    regulatory: (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M12 3l8 4v6c0 4-3.5 7-8 8-4.5-1-8-4-8-8V7l8-4z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  }

  return icons[type] ?? icons.dna
}

export default CapabilityIcon
