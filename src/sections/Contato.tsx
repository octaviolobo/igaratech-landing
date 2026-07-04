import { Container } from '../components/layout/Container'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Button } from '../components/ui/Button'
import { siteConfig } from '../data/siteConfig'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

export function Contato() {
  const ref = useScrollAnimation<HTMLDivElement>()
  const whatsappHref = `https://wa.me/${siteConfig.whatsapp}`

  return (
    <section id="contato" className="bg-rio-noturno py-28 sm:py-40">
      <Container>
        <div ref={ref} className="flex flex-col items-start gap-8">
          <SectionHeading
            kicker="Contato"
            title="Vamos conversar sobre o seu projeto"
            subtitle="Tecnologia séria, presença real, no Norte. Fale com a gente e veja como podemos ajudar."
          />

          <div className="flex flex-col gap-4 sm:flex-row">
            <Button href={whatsappHref} target="_blank" rel="noreferrer">
              Falar no WhatsApp
            </Button>
            <Button href={`mailto:${siteConfig.email}`} variant="outline">
              Enviar e-mail
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
