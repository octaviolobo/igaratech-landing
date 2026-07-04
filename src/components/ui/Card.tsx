import type { IconKey } from '../../types'
import { iconMap } from './icons'

interface CardProps {
  icon: IconKey
  title: string
  description: string
  theme?: 'dark' | 'light'
}

export function Card({ icon, title, description, theme = 'dark' }: CardProps) {
  const Icon = iconMap[icon]
  const surface =
    theme === 'dark'
      ? 'border-areia-clara/10 text-areia-clara hover:border-petroleo-claro/50'
      : 'border-rio-noturno/10 text-rio-noturno hover:border-petroleo-igarape/60'
  const iconColor = theme === 'dark' ? 'text-petroleo-claro' : 'text-petroleo-igarape'
  const descColor = theme === 'dark' ? 'text-areia-clara/60' : 'text-grafite-pedra'

  return (
    <div className={`flex h-full flex-col gap-6 border-[1rem] p-8 transition-colors duration-200 ${surface}`}>
      <Icon className={`h-7 w-7 ${iconColor}`} />
      <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
      <p className={`text-sm leading-relaxed ${descColor}`}>{description}</p>
    </div>
  )
}
