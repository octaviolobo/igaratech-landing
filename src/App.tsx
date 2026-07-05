import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { Hero } from './sections/Hero'
import { Sobre } from './sections/Sobre'
import { Servicos } from './sections/Servicos'
import { Diferenciais } from './sections/Diferenciais'
import { ProjetoDestaque } from './sections/ProjetoDestaque'
import { Contato } from './sections/Contato'
import { WhatsAppButton } from './components/ui/WhatsAppButton'
import { useLenis } from './hooks/useLenis'

function App() {
  useLenis()

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Sobre />
        <Servicos />
        <Diferenciais />
        <ProjetoDestaque />
        <Contato />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default App
