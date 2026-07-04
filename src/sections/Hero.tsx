import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'
import { Container } from '../components/layout/Container'
import { Button } from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'

export function Hero() {
  const rootRef = useRef<HTMLElement>(null)
  const wavesRef = useRef<SVGSVGElement>(null)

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

      <Container className="relative flex flex-col items-start gap-10 py-32 sm:py-40">
        <div data-hero-animate>
          <Badge>Porto Velho · Parauapebas</Badge>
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
          Desenvolvimento de software sob medida e implantação de plataformas de gestão, com suporte 100%
          presencial em Porto Velho e Parauapebas — sem depender de quem nunca pisou na região.
        </p>

        <div data-hero-animate className="flex flex-col gap-4 sm:flex-row">
          <Button href="#contato">Falar com a Igaratech</Button>
          <Button href="#servicos" variant="outline">
            Ver serviços
          </Button>
        </div>
      </Container>
    </section>
  )
}
