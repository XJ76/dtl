import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import About from "@/components/about"
import Services from "@/components/services"
import Commitment from "@/components/commitment"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import Projects from "@/components/projects"
import Testimonials from "@/components/testimonials"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Projects />
      <Commitment />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  )
}
