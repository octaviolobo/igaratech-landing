import { Link } from 'react-router'
import { Logo } from '../ui/Logo'
import { Container } from './Container'
import { navLinks } from '../../data/navLinks'
import { siteConfig } from '../../data/siteConfig'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-areia-clara/10 bg-rio-noturno">
      <Container className="flex flex-col gap-10 py-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row">
          <div className="flex max-w-sm flex-col gap-4">
            <Logo className="h-24 w-auto self-start" />
            <p className="text-sm leading-relaxed text-areia-clara/70">{siteConfig.tagline}</p>
          </div>

          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-sm text-areia-clara/70 transition-colors duration-200 hover:text-areia-clara cursor-pointer"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-2 text-sm text-areia-clara/70">
            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="transition-colors duration-200 hover:text-areia-clara cursor-pointer"
            >
              {siteConfig.whatsappDisplay}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="transition-colors duration-200 hover:text-areia-clara cursor-pointer"
            >
              {siteConfig.email}
            </a>
            <a
              href={siteConfig.socials.linkedin}
              className="transition-colors duration-200 hover:text-areia-clara cursor-pointer"
            >
              LinkedIn
            </a>
            <a
              href={siteConfig.socials.instagram}
              className="transition-colors duration-200 hover:text-areia-clara cursor-pointer"
            >
              Instagram
            </a>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-2 border-t border-areia-clara/10 pt-6 text-xs text-areia-clara/40 sm:flex-row sm:items-center">
          <span>© {year} Igaratech Sistemas e Desenvolvimento Ltda.</span>
          <span>{siteConfig.slogan}</span>
        </div>
      </Container>
    </footer>
  )
}
