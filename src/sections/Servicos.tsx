import { Container } from '../components/layout/Container'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Card } from '../components/ui/Card'
import { MapPinIcon } from '../components/ui/icons'
import { services } from '../data/services'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

export function Servicos() {
  const ref = useScrollAnimation<HTMLDivElement>({ childSelector: '[data-reveal]' })

  return (
    <section id="servicos" className="bg-areia-clara py-28 sm:py-40">
      <Container>
        <div ref={ref} className="flex flex-col gap-16">
          <div data-reveal>
            <SectionHeading
              kicker="Serviços"
              title="O que a Igaratech entrega"
              subtitle="Do caixa da loja ao sistema completo da empresa — tudo com a mesma equipe, presente na região."
              theme="light"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div data-reveal key={service.title}>
                <Card
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  theme="light"
                />
              </div>
            ))}
          </div>

          <div data-reveal className="flex items-center justify-center gap-2 text-sm text-grafite-pedra">
            <MapPinIcon className="h-4 w-4 text-petroleo-igarape" />
            <span>Todos os serviços com suporte presencial em Porto Velho e Parauapebas.</span>
          </div>
        </div>
      </Container>
    </section>
  )
}
