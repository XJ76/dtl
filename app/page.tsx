"use client"

import { useState, useEffect } from "react"
import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import HeroFallback from "@/components/hero-fallback"
import About from "@/components/about"
import Services from "@/components/services"
import Commitment from "@/components/commitment"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import { ThemeToggle } from "@/components/theme-toggle"
import Projects from "@/components/projects"
import Testimonials from "@/components/testimonials"

export default function Home() {
  const [use3D, setUse3D] = useState(true)
  const [mounted, setMounted] = useState(false)
  const [webGLSupported, setWebGLSupported] = useState(true)

  useEffect(() => {
    setMounted(true)

    // Check if WebGL is supported
    const checkWebGLSupport = () => {
      try {
        const canvas = document.createElement("canvas")
        return !!(
          window.WebGLRenderingContext &&
          (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
        )
      } catch (e) {
        return false
      }
    }

    // Check if we should use 3D based on WebGL support and previous errors
    const webGLSupport = checkWebGLSupport()
    setWebGLSupported(webGLSupport)

    const had3DError = localStorage.getItem("had3DError") === "true"
    if (had3DError || !webGLSupport) {
      setUse3D(false)
    }

    // Set up error handler for 3D errors
    const handleError = (event: ErrorEvent) => {
      // Check if the error is related to 3D/WebGL
      if (
        event.message.includes("texture") ||
        event.message.includes("WebGL") ||
        event.message.includes("three") ||
        event.message.includes("glb") ||
        event.message.includes("gltf") ||
        event.message.includes("Failed to fetch") ||
        event.message.includes("Could not load")
      ) {
        setUse3D(false)
        localStorage.setItem("had3DError", "true")
      }
    }

    window.addEventListener("error", handleError)
    return () => window.removeEventListener("error", handleError)
  }, [])

  if (!mounted) return null

  return (
    <main className="min-h-screen bg-background">
      <div className="fixed bottom-4 right-4 z-50">
        <ThemeToggle />
      </div>
      <Navbar />
      {use3D && webGLSupported ? <Hero /> : <HeroFallback />}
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
