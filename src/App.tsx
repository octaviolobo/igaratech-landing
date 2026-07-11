import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router'
import { Analytics } from '@vercel/analytics/react'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { Hero } from './sections/Hero'
import { Sobre } from './sections/Sobre'
import { Servicos } from './sections/Servicos'
import { Portfolio } from './sections/Portfolio'
import { Contato } from './sections/Contato'
import { WhatsAppButton } from './components/ui/WhatsAppButton'
import { RiverPath } from './components/ui/RiverPath'
import { useLenis } from './hooks/useLenis'
import { scrollToTarget } from './lib/lenis'
import { navLinks } from './data/navLinks'

const sectionIds = new Set(navLinks.map((link) => link.href.replace('/', '')))

function Landing() {
  const { section } = useParams<'section'>()
  const { key: navigationKey } = useLocation()

  useEffect(() => {
    if (!section) {
      scrollToTarget(0)
      return
    }

    const element = document.getElementById(section)
    if (element) {
      scrollToTarget(element)
    }
  }, [section, navigationKey])

  return (
    <>
      <Header />
      <main className="relative">
        <RiverPath />
        <Hero />
        <Sobre />
        <Servicos />
        <Portfolio />
        <Contato />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}

function SectionRoute() {
  const { section } = useParams<'section'>()

  if (!section || !sectionIds.has(section)) {
    return <Navigate to="/" replace />
  }

  return <Landing />
}

function App() {
  useLenis()

  return (
    <>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/:section" element={<SectionRoute />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Analytics />
    </>
  )
}

export default App
