import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'
import { Container } from '../components/layout/Container'
import { Button } from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'

export function Hero() {
  const rootRef = useRef<HTMLElement>(null)
  const wavesRef = useRef<SVGSVGElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const hintRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const targets = root.querySelectorAll('[data-hero-animate]')

    if (prefersReducedMotion()) {
      gsap.set(targets, { opacity: 1, y: 0 })
      return
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        targets,
        { opacity: 0, y: 32 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.14, delay: 0.15 },
      )

      if (wavesRef.current) {
        gsap.to(wavesRef.current, {
          y: -120,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })

        // Deriva lateral contínua — a correnteza do igarapé
        gsap.to(wavesRef.current, {
          x: 18,
          duration: 6,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        })
      }

      if (contentRef.current) {
        gsap.to(contentRef.current, {
          y: 90,
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }

      if (hintRef.current) {
        gsap.fromTo(
          hintRef.current,
          { scaleY: 0, transformOrigin: 'top center' },
          { scaleY: 1, duration: 1.4, ease: 'power1.inOut', repeat: -1, yoyo: true },
        )
      }
    }, root)

    return () => context.revert()
  }, [])

  return (
    <section
      id="top"
      ref={rootRef}
      className="relative flex min-h-[92svh] items-center overflow-hidden bg-rio-noturno"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <svg
          ref={wavesRef}
          className="absolute -right-32 top-1/4 h-[560px] w-[560px] opacity-30 sm:opacity-40"
          viewBox="0 0 400 400"
          fill="none"
        >
          <path
            d="M0 220c40-60 90-60 130 0s90 60 130 0s90-60 140 0"
            className="stroke-petroleo-igarape"
            strokeWidth="1.5"
          />
          <path
            d="M0 260c40-60 90-60 130 0s90 60 130 0s90-60 140 0"
            className="stroke-petroleo-claro"
            strokeWidth="1.5"
            opacity="0.5"
          />
          <path
            d="M0 180c40-60 90-60 130 0s90 60 130 0s90-60 140 0"
            className="stroke-petroleo-claro"
            strokeWidth="1.5"
            opacity="0.3"
          />
        </svg>
      </div>

      <Container className="relative py-32 sm:py-40">
        <div ref={contentRef} className="flex flex-col items-start gap-10">
          <div data-hero-animate>
            <Badge>Norte do Brasil</Badge>
          </div>

          <h1
            data-hero-animate
            className="max-w-4xl text-5xl font-light leading-[1.05] tracking-tight text-areia-clara sm:text-6xl lg:text-7xl"
          >
            Tecnologia que flui
            <br />
            <span className="font-semibold">até o Norte do Brasil.</span>
          </h1>

          <p data-hero-animate className="max-w-xl text-lg leading-relaxed text-areia-clara/60">
            Software sob medida, automações e sistemas de gestão para a sua empresa — com tecnologia de ponta
            e suporte 100% presencial.
          </p>

          <div data-hero-animate className="flex flex-col gap-4 sm:flex-row">
            <Button to="/contato">Falar com a Igaratech</Button>
            <Button to="/servicos" variant="outline">
              Ver serviços
            </Button>
          </div>
        </div>
      </Container>

      <div
        data-hero-animate
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-areia-clara/50">
          Desça o rio
        </span>
        <span ref={hintRef} className="h-10 w-px bg-petroleo-claro/60" aria-hidden="true" />
      </div>
    </section>
  )
}
