import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>

const base = (props: P) => ({
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  ...props,
})

export const PhoneIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 4h3l1.6 4-2 1.3a11 11 0 0 0 7.1 7.1l1.3-2 4 1.6v3a2 2 0 0 1-2.2 2A17 17 0 0 1 3 6.2 2 2 0 0 1 5 4z" />
  </svg>
)

export const MapPinIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
)

export const ClockIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
)

export const FacebookIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M14.5 8H16V4.8h-2.2C11.4 4.8 10 6.3 10 8.7V11H8v3.2h2V20h3.2v-5.8h2.3l.5-3.2h-2.8V9.2c0-.8.4-1.2 1.3-1.2z" />
  </svg>
)

/* Icon lộ trình học (Đào tạo) */
export const SeedlingIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 20v-8" />
    <path d="M12 12c0-3.5-2.5-6-7-6 0 3.8 2.6 6 7 6z" />
    <path d="M12 14c0-3.3 2.2-5.5 6.5-5.5 0 3.5-2.4 5.5-6.5 5.5z" />
    <path d="M8 20h8" />
  </svg>
)

export const LashIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M3 11c2.5 3.2 5.5 4.8 9 4.8s6.5-1.6 9-4.8" />
    <path d="M6 13.6 4.6 16M9.3 15.3l-.8 2.7M12 15.8V18.6M14.7 15.3l.8 2.7M18 13.6l1.4 2.4" />
  </svg>
)

export const GlobeIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M3.5 12h17M12 3.5c2.3 2.4 3.5 5.2 3.5 8.5s-1.2 6.1-3.5 8.5c-2.3-2.4-3.5-5.2-3.5-8.5s1.2-6.1 3.5-8.5z" />
  </svg>
)

export const TargetIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="12" cy="12" r="1.5" />
  </svg>
)

export const ArrowRightIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

export const ArrowLeftIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
)

export const CloseIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
)

export const MenuIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 7h16M4 12h16M4 17h10" />
  </svg>
)

export const PlayIcon = (p: P) => (
  <svg {...base({ ...p, fill: 'currentColor', stroke: 'none' })}>
    <path d="M8 5.5v13a1 1 0 0 0 1.5.9l10.2-6.5a1 1 0 0 0 0-1.7L9.5 4.6A1 1 0 0 0 8 5.5z" />
  </svg>
)

export const ZoomIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="M16 16l4 4M11 8.5v5M8.5 11h5" />
  </svg>
)

export const CheckIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
)

export const InfoIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 11v5M12 8h.01" />
  </svg>
)

/** Biểu tượng Zalo đơn giản (chữ "Zalo" trong bong bóng chat) */
export const ZaloIcon = (p: P) => (
  <svg width={22} height={22} viewBox="0 0 48 48" aria-hidden {...p}>
    <path
      fill="currentColor"
      d="M24 5C12.4 5 3 12.9 3 22.6c0 5.6 3.1 10.6 8 13.8-.3 2.3-1.5 4.6-3.2 6.2 3.6-.2 6.9-1.6 9.3-3.7 2.2.6 4.5.9 6.9.9 11.6 0 21-7.9 21-17.6S35.6 5 24 5z"
    />
    <text
      x="24"
      y="27.5"
      textAnchor="middle"
      fontSize="12.5"
      fontWeight="700"
      fontFamily="Arial, sans-serif"
      fill="#FFFDF9"
    >
      Zalo
    </text>
  </svg>
)
