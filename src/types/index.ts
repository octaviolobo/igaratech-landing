export type IconKey = 'code' | 'layers' | 'headset' | 'mapPin' | 'shieldCheck' | 'zap' | 'users' | 'cart'

export interface Service {
  title: string
  description: string
  icon: IconKey
}

export interface Client {
  name: string
  segment: string
  /** Caminho do logo importado; sem logo o card usa o placeholder de ondas */
  logo?: string
}

export interface NavItem {
  label: string
  href: string
}

export interface SiteConfig {
  companyName: string
  tagline: string
  slogan: string
  email: string
  whatsapp: string
  whatsappDisplay: string
  socials: {
    linkedin: string
    instagram: string
  }
}
