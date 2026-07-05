import { Container } from '../components/layout/Container'
import { SectionHeading } from '../components/ui/SectionHeading'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const highlights = [
  'Tecnologia de ponta para qualquer demanda — do caixa da loja ao sistema de um órgão público',
  'Experiência real com empresas e órgãos públicos da região',
  'Atendimento presencial — suporte que aparece, não que responde ticket',
]

export function Sobre() {
  const ref = useScrollAnimation<HTMLDivElement>()

  return (
    <section id="sobre" className="bg-rio-noturno py-28 sm:py-40">
      <Container>
        <div ref={ref} className="grid gap-16 lg:grid-cols-[1fr_1fr] lg:items-start">
          <SectionHeading
            kicker="Quem somos"
            title="Uma software house nascida no Norte, para o Norte."
            subtitle="A Igaratech nasceu de uma pergunta simples: por que o Norte do Brasil ainda depende de fornecedores de tecnologia que nunca pisaram na região? Resolvemos isso com tecnologia séria e presença real."
          />

          <div className="flex flex-col">
            {highlights.map((item, index) => (
              <div
                key={item}
                className="flex items-baseline gap-6 border-t border-areia-clara/10 py-6 last:border-b"
              >
                <span className="text-sm font-semibold tabular-nums text-petroleo-claro">{`0${index + 1}`}</span>
                <p className="text-base leading-relaxed text-areia-clara/80">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
