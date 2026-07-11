import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Container } from '../components/layout/Container'
import { SectionHeading } from '../components/ui/SectionHeading'
import { clients } from '../data/clients'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

export function Portfolio() {
  const revealRef = useScrollAnimation<HTMLDivElement>({ childSelector: '[data-reveal]' })
  const trackRef = useRef<HTMLDivElement>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)

  const updateArrows = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    setCanPrev(track.scrollLeft > 8)
    setCanNext(track.scrollLeft < track.scrollWidth - track.clientWidth - 8)
  }, [])

  useEffect(() => {
    updateArrows()
    window.addEventListener('resize', updateArrows)
    return () => window.removeEventListener('resize', updateArrows)
  }, [updateArrows])

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current
    if (!track) return
    const card = track.querySelector<HTMLElement>('[data-card]')
    const amount = card ? card.offsetWidth + 24 : track.clientWidth * 0.8
    track.scrollBy({ left: direction * amount, behavior: 'smooth' })
  }

  return (
    <section id="portfolio" className="overflow-hidden bg-rio-noturno py-28 sm:py-40">
      <Container>
        <div ref={revealRef} className="flex flex-col gap-16">
          <div data-reveal>
            <SectionHeading
              kicker="Portfólio"
              title="Quem confia na Igaratech"
              subtitle="Empresas e órgãos públicos que já contam com o nosso trabalho."
            />
          </div>

          <div data-reveal className="flex flex-col gap-8">
            <div
              ref={trackRef}
              onScroll={updateArrows}
              className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10"
            >
              {clients.map((client) => (
                <motion.article
                  key={client.name}
                  data-card
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="w-[85%] flex-shrink-0 snap-start border border-areia-clara/10 bg-areia-clara/[0.02] sm:w-[46%] lg:w-[31%]"
                >
                  {client.logo ? (
                    <div className="flex h-52 items-center justify-center overflow-hidden bg-areia-clara p-8">
                      <img src={client.logo} alt={`Logo de ${client.name}`} className="max-h-full w-auto max-w-full object-contain" />
                    </div>
                  ) : (
                    <div className="relative flex h-52 items-center justify-center overflow-hidden bg-petroleo-igarape/15">
                      <svg
                        className="pointer-events-none absolute -bottom-6 left-0 w-full opacity-25"
                        viewBox="0 0 400 120"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path d="M0 40c40-30 80-30 120 0s80 30 120 0s80-30 160 0" className="stroke-petroleo-claro" strokeWidth="2" />
                        <path d="M0 70c40-30 80-30 120 0s80 30 120 0s80-30 160 0" className="stroke-petroleo-claro" strokeWidth="2" opacity="0.5" />
                        <path d="M0 100c40-30 80-30 120 0s80 30 120 0s80-30 160 0" className="stroke-petroleo-claro" strokeWidth="2" opacity="0.25" />
                      </svg>
                      <span className="text-6xl font-light text-petroleo-claro" aria-hidden="true">
                        {client.name.charAt(0)}
                      </span>
                    </div>
                  )}

                  <div className="flex flex-col gap-2 border-t border-areia-clara/10 p-6">
                    <h3 className="text-xl font-semibold tracking-tight text-areia-clara">{client.name}</h3>
                    <p className="text-sm text-areia-clara/60">{client.segment}</p>
                  </div>
                </motion.article>
              ))}
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                disabled={!canPrev}
                aria-label="Cliente anterior"
                className="flex h-11 w-11 items-center justify-center border border-areia-clara/20 text-areia-clara transition-colors duration-200 enabled:cursor-pointer enabled:hover:border-areia-clara disabled:opacity-30"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                  <path d="M19 12H5m0 0 6 6m-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                disabled={!canNext}
                aria-label="Próximo cliente"
                className="flex h-11 w-11 items-center justify-center border border-areia-clara/20 text-areia-clara transition-colors duration-200 enabled:cursor-pointer enabled:hover:border-areia-clara disabled:opacity-30"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                  <path d="M5 12h14m0 0-6-6m6 6-6 6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
