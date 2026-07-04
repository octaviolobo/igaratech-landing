import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  className?: string
}

export function Badge({ children, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-petroleo-claro ${className}`.trim()}
    >
      <span className="h-px w-8 bg-petroleo-claro" aria-hidden="true" />
      {children}
    </span>
  )
}
