import type { ComponentType, SVGProps } from 'react'
import type { IconKey } from '../../types'

interface IconProps {
  className?: string
}

const baseIconProps: SVGProps<SVGSVGElement> = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function CodeIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg {...baseIconProps} className={className} aria-hidden="true">
      <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16" />
    </svg>
  )
}

export function LayersIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg {...baseIconProps} className={className} aria-hidden="true">
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 13 9 5 9-5" />
    </svg>
  )
}

export function HeadsetIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg {...baseIconProps} className={className} aria-hidden="true">
      <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
      <rect x="2.5" y="13" width="4" height="6" rx="1.5" />
      <rect x="17.5" y="13" width="4" height="6" rx="1.5" />
      <path d="M19.5 19v1a3 3 0 0 1-3 3h-3" />
    </svg>
  )
}

export function MapPinIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg {...baseIconProps} className={className} aria-hidden="true">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

export function ShieldCheckIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg {...baseIconProps} className={className} aria-hidden="true">
      <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

export function ZapIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg {...baseIconProps} className={className} aria-hidden="true">
      <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" />
    </svg>
  )
}

export function UsersIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg {...baseIconProps} className={className} aria-hidden="true">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}

export function CartIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg {...baseIconProps} className={className} aria-hidden="true">
      <circle cx="8" cy="21" r="1" />
      <circle cx="19" cy="21" r="1" />
      <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
    </svg>
  )
}

// eslint-disable-next-line react-refresh/only-export-components -- mapa de ícones precisa viver junto dos componentes
export const iconMap: Record<IconKey, ComponentType<IconProps>> = {
  code: CodeIcon,
  layers: LayersIcon,
  headset: HeadsetIcon,
  mapPin: MapPinIcon,
  shieldCheck: ShieldCheckIcon,
  zap: ZapIcon,
  users: UsersIcon,
  cart: CartIcon,
}
