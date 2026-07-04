import { Container } from '../components/layout/Container'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Card } from '../components/ui/Card'
import { differentials } from '../data/differentials'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

export function Diferenciais() {
  const ref = useScrollAnimation<HTMLDivElement>({ childSelector: '[data-reveal]' })

  return (
    <section id="diferenciais" className="bg-rio-noturno py-28 sm:py-40">
      <Container>
        <div ref={ref} className="flex flex-col gap-16">
          <div data-reveal>
            <SectionHeading
              kicker="Diferenciais"
              title="Por que Igaratech"
              subtitle="O diferencial não é só o que entregamos, mas onde entregamos."
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {differentials.map((item) => (
              <div data-reveal key={item.title}>
                <Card icon={item.icon} title={item.title} description={item.description} />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
