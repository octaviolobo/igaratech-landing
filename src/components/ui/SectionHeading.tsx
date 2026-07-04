interface SectionHeadingProps {
  kicker?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  theme?: 'dark' | 'light'
}

export function SectionHeading({ kicker, title, subtitle, align = 'left', theme = 'dark' }: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'mx-auto items-center text-center' : 'items-start text-left'
  const titleColor = theme === 'dark' ? 'text-areia-clara' : 'text-rio-noturno'
  const subtitleColor = theme === 'dark' ? 'text-areia-clara/60' : 'text-grafite-pedra'

  return (
    <div className={`flex max-w-2xl flex-col gap-5 ${alignClass}`}>
      {kicker && (
        <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-petroleo-claro">
          <span className="h-px w-8 bg-petroleo-claro" aria-hidden="true" />
          {kicker}
        </span>
      )}
      <h2 className={`text-3xl font-light leading-tight tracking-tight sm:text-4xl lg:text-5xl ${titleColor}`}>
        {title}
      </h2>
      {subtitle && <p className={`text-base leading-relaxed sm:text-lg ${subtitleColor}`}>{subtitle}</p>}
    </div>
  )
}
