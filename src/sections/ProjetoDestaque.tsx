import { Container } from '../components/layout/Container'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Badge } from '../components/ui/Badge'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

export function ProjetoDestaque() {
  const ref = useScrollAnimation<HTMLDivElement>()

  return (
    <section id="portfolio" className="bg-rio-noturno py-28 sm:py-40">
      <Container>
        <div
          ref={ref}
          className="flex flex-col gap-10 border border-petroleo-igarape/40 bg-petroleo-igarape/[0.06] p-10 sm:p-14 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="flex flex-col gap-5">
            <Badge>Portfólio</Badge>
            <SectionHeading
              title="Monitoramento de conformidade ambiental para a SEMA/RO"
              subtitle="Sistema de monitoramento de conformidade ambiental para a Secretaria de Estado do Meio Ambiente de Rondônia: acompanhamento em tempo real e relatórios gerados automaticamente, no formato exigido pelo órgão."
            />
          </div>

          <div className="flex flex-col gap-4 border-l border-petroleo-claro/30 pl-8 text-sm leading-relaxed text-areia-clara/70 lg:max-w-sm">
            <p>
              Um sistema robusto e moderno, adequado às exigências reais de um órgão público — não uma
              adaptação de prateleira. O tipo de entrega que define quem somos.
            </p>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-petroleo-claro">
              Setor Público · Rondônia
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
