import { SmoothScroll } from '@/components/landing/SmoothScroll'
import { CustomCursor } from '@/components/landing/CustomCursor'
import { Preloader } from '@/components/landing/Preloader'
import { PersistentCar } from '@/components/landing/PersistentCar'
import { Nav } from '@/components/landing/Nav'
import { Hero } from '@/components/landing/Hero'
import { Manifesto } from '@/components/landing/Manifesto'
import { Study } from '@/components/landing/Study'
import { Marquee } from '@/components/landing/Marquee'
import { PerformanceChapters } from '@/components/landing/PerformanceChapters'
import { Configurator } from '@/components/landing/Configurator'
import { Device } from '@/components/landing/Device'
import { Process } from '@/components/landing/Process'
import { ResultsGallery } from '@/components/landing/ResultsGallery'
import { ContactSection } from '@/components/landing/ContactSection'
import { Footer } from '@/components/landing/Footer'
import { CtaBar } from '@/components/landing/CtaBar'
import { ScrollDot } from '@/components/landing/ScrollDot'
import { ChatWidget } from '@/components/chat/ChatWidget'

export default function HomePage() {
  return (
    <>
      <SmoothScroll />
      <CustomCursor />
      <Preloader />
      <PersistentCar />
      <Nav />

      <main>
        <Hero />
        <Manifesto />
        <Study />
        <Marquee />
        <PerformanceChapters />
        <Configurator />
        <Device />
        <Process />
        <ResultsGallery />
        <ContactSection />
        <Footer />
      </main>

      <CtaBar />
      <ScrollDot />
      <ChatWidget />
    </>
  )
}
