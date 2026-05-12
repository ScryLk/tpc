import { Preloader } from '@/components/landing/Preloader'
import { Nav } from '@/components/landing/Nav'
import { Hero } from '@/components/landing/Hero'
import { Study } from '@/components/landing/Study'
import { Numbers } from '@/components/landing/Numbers'
import { Device } from '@/components/landing/Device'
import { Process } from '@/components/landing/Process'
import { Testimonial } from '@/components/landing/Testimonial'
import { Footer } from '@/components/landing/Footer'
import { CtaBar } from '@/components/landing/CtaBar'
import { ScrollDot } from '@/components/landing/ScrollDot'
import { ChatWidget } from '@/components/chat/ChatWidget'

export default function HomePage() {
  return (
    <>
      <Preloader />
      <Nav />

      <main>
        <Hero />
        <Study />
        <Numbers />
        <Device />
        <Process />
        <Testimonial />
        <Footer />
      </main>

      <CtaBar />
      <ScrollDot />
      <ChatWidget />
    </>
  )
}
