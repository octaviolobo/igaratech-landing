import type { ReactNode } from 'react'
import { Link } from 'react-router'

type ButtonVariant = 'solid' | 'outline'

interface ButtonProps {
  variant?: ButtonVariant
  children: ReactNode
  className?: string
  /** Rota interna (react-router) */
  to?: string
  /** Link externo (wa.me, mailto etc.) */
  href?: string
  onClick?: () => void
  type?: 'button' | 'submit'
  target?: string
  rel?: string
  ariaLabel?: string
}

const baseStyles =
  'inline-flex items-center justify-center gap-2 px-8 min-h-[48px] text-sm font-medium tracking-wide transition-colors duration-200 ease-out cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-petroleo-claro'

const variantStyles: Record<ButtonVariant, string> = {
  solid: 'bg-petroleo-igarape text-areia-clara hover:bg-petroleo-claro hover:text-rio-noturno',
  outline: 'border border-areia-clara/25 text-areia-clara hover:border-areia-clara hover:bg-areia-clara/5',
}

export function Button({
  variant = 'solid',
  children,
  className = '',
  to,
  href,
  onClick,
  type = 'button',
  target,
  rel,
  ariaLabel,
}: ButtonProps) {
  const classes = `${baseStyles} ${variantStyles[variant]} ${className}`.trim()

  if (to) {
    return (
      <Link to={to} className={classes} aria-label={ariaLabel} onClick={onClick}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} target={target} rel={rel} aria-label={ariaLabel} onClick={onClick}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} onClick={onClick} aria-label={ariaLabel}>
      {children}
    </button>
  )
}
