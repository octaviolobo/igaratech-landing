import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, useLocation } from 'react-router'
import { Logo } from '../ui/Logo'
import { Button } from '../ui/Button'
import { Container } from './Container'
import { navLinks } from '../../data/navLinks'
import { useMediaQuery } from '../../hooks/useMediaQuery'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const { pathname } = useLocation()

  return (
    <header className="sticky top-0 z-50 border-b border-areia-clara/10 bg-rio-noturno/90 backdrop-blur">
      <Container className="flex h-20 items-center justify-between">
        <Link to="/" aria-label="Ir para o início" className="cursor-pointer">
          <Logo />
        </Link>

        {isDesktop ? (
          <nav className="flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                aria-current={pathname === link.href ? 'page' : undefined}
                className={`text-sm font-medium transition-colors duration-200 cursor-pointer ${
                  pathname === link.href ? 'text-petroleo-claro' : 'text-areia-clara/80 hover:text-areia-clara'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Button to="/contato">Fale conosco</Button>
          </nav>
        ) : (
          <button
            type="button"
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
            className="flex h-11 w-11 items-center justify-center text-areia-clara cursor-pointer"
          >
            <span className="relative block h-4 w-6">
              <span
                className={`absolute left-0 top-0 h-0.5 w-6 bg-current transition-transform duration-200 ${
                  isMenuOpen ? 'translate-y-[7px] rotate-45' : ''
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-0.5 w-6 bg-current transition-transform duration-200 ${
                  isMenuOpen ? '-translate-y-[7px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        )}
      </Container>

      <AnimatePresence>
        {!isDesktop && isMenuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="overflow-hidden border-t border-areia-clara/10 bg-rio-noturno"
          >
            <Container className="flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  aria-current={pathname === link.href ? 'page' : undefined}
                  className={`px-3 py-3 text-base font-medium transition-colors duration-200 cursor-pointer ${
                    pathname === link.href
                      ? 'text-petroleo-claro'
                      : 'text-areia-clara/80 hover:bg-areia-clara/5 hover:text-areia-clara'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Button to="/contato" onClick={() => setIsMenuOpen(false)} className="mt-2">
                Fale conosco
              </Button>
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
