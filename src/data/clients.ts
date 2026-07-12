import type { Client } from '../types'
import semaLogo from '../assets/icons/SEMA-logo-transparente.png'
import maternarLogo from '../assets/icons/maternar.png'
import dudeliveryLogo from '../assets/icons/dudelivery.png'
import guaporeLogo from '../assets/icons/guapore-servicos.png'
import studioMaisLogo from '../assets/icons/studio-mais.png'
import msMultiservicosLogo from '../assets/icons/ms-multiservicos.png'

export const clients: Client[] = [
  {
    name: 'Maternar',
    segment: 'Saúde e bem-estar',
    logo: maternarLogo,
  },
  {
    name: 'Dudelivery',
    segment: 'Tecnologia e automação',
    logo: dudeliveryLogo,
  },
  {
    name: 'Guaporé Serviços',
    segment: 'Prestação de serviços',
    logo: guaporeLogo,
  },
  {
    name: 'Studio Mais',
    segment: 'Beleza e estética',
    logo: studioMaisLogo,
  },
  {
    name: 'MS Multiserviços',
    segment: 'Multisserviços',
    logo: msMultiservicosLogo,
  },
  {
    name: 'Secretaria do Meio Ambiente de Porto Velho',
    segment: 'Setor público · Meio ambiente',
    logo: semaLogo,
  },
]
