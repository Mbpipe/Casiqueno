import { Hero, Release, Credits, Contact, Footer } from '@/components'

export default function Home() {
  return (
    <main className="relative z-10">
      <Hero />
      <Release />
      <Credits />
      <Contact />
      <Footer />
    </main>
  )
}

