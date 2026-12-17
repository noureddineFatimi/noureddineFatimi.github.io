import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { Projects } from '@/components/projects'
import { Experience } from '@/components/experience'
import { Skills } from '@/components/skills'
import { Certifications } from '@/components/certifications'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'
import PortfolioChat from '@/components/portfolio-chat'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header>
        <PortfolioChat variant="modal" />
      </Header>
      <Hero />
      <Projects />
      <Experience />
      <Skills />
      <Certifications />
      <Contact />
      <Footer />
    </main>
  )
}
