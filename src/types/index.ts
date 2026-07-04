export type IconKey = 'code' | 'layers' | 'headset' | 'mapPin' | 'shieldCheck'

export interface Service {
  title: string
  description: string
  icon: IconKey
}

export interface Differential {
  title: string
  description: string
  icon: IconKey
}

export interface NavItem {
  label: string
  href: string
}

export interface SiteConfig {
  companyName: string
  tagline: string
  slogan: string
  cities: string[]
  email: string
  whatsapp: string
  socials: {
    linkedin: string
    instagram: string
  }
}
