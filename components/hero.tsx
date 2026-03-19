"use client"

import { useRef, useState, useEffect } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Truck, Ship, Warehouse } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import dynamic from "next/dynamic"
import HeroFallback from "./hero-fallback"

// Dynamically import the 3D scene with no SSR
const HeroScene = dynamic(() => import("./3d/hero-scene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[300px] md:h-[400px] rounded-2xl overflow-hidden bg-white/5 flex items-center justify-center">
      <div className="animate-pulse text-white/30">Loading 3D scene...</div>
    </div>
  ),
})

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 150])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  const [mounted, setMounted] = useState(false)
  const [has3DError, setHas3DError] = useState(false)
  const [webGLSupported, setWebGLSupported] = useState(true)

  useEffect(() => {
    setMounted(true)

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

    const webGLSupport = checkWebGLSupport()
    setWebGLSupported(webGLSupport)

    const had3DError = localStorage.getItem("had3DError") === "true"
    if (had3DError || !webGLSupport) {
      setHas3DError(true)
    }

    const handleError = (event: ErrorEvent) => {
      if (
        event.message.includes("texture") ||
        event.message.includes("WebGL") ||
        event.message.includes("three") ||
        event.message.includes("glb") ||
        event.message.includes("gltf") ||
        event.message.includes("Failed to fetch") ||
        event.message.includes("Could not load")
      ) {
        setHas3DError(true)
        localStorage.setItem("had3DError", "true")
      }
    }

    window.addEventListener("error", handleError)
    return () => window.removeEventListener("error", handleError)
  }, [])

  if (has3DError || !webGLSupported) {
    return <HeroFallback />
  }

  const serviceCards = [
    {
      icon: <Ship size={20} />,
      label: "Sea Freight",
      image: "https://images.unsplash.com/photo-1605281317010-fe5ffe798166?auto=format&fit=crop&q=80&w=1920",
      alt: "Container ship at sea",
      href: "/services/freight",
    },
    {
      icon: <Truck size={20} />,
      label: "Land Freight",
      image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=1920",
      alt: "Truck on highway",
      href: "/services/transport",
    },
    {
      icon: <Warehouse size={20} />,
      label: "Air Freight",
      image: "https://images.unsplash.com/photo-1520437358207-323b43b50729?auto=format&fit=crop&q=80&w=1920",
      alt: "Cargo plane",
      href: "/services/warehousing",
    },
  ]

  return (
    <section className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden" ref={containerRef}>
      {/* Background */}
      <motion.div className="absolute inset-0 z-0" style={{ y }}>
        <Image
          src="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&q=80&w=1920"
          alt="Container ship"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a]/80 via-[#0f172a]/60 to-[#0f172a]/90" />
      </motion.div>

      {/* Content */}
      <motion.div className="relative z-10 container mx-auto px-4 pb-8 pt-32 md:pt-40" style={{ opacity }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-primary text-xs font-semibold tracking-[0.2em] uppercase mb-4"
            >
              DTL International — Since 2015
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] text-white mb-6"
            >
              The Confluence of{" "}
              <span className="text-primary">Technology</span> &amp; Logistics
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-white/70 text-base md:text-lg max-w-xl mb-10 leading-relaxed"
            >
              We deliver more than logistics—we provide strategic solutions for warehousing, freight forwarding, customs
              clearing, and transport across Sub-Saharan Africa.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="flex flex-wrap items-center gap-3"
            >
              <Link href="/quote">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-sm font-semibold px-6">
                  Book Shipment <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 text-sm font-semibold px-6">
                  Supply Chain
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-10 flex items-center gap-4"
            >
              <div className="flex -space-x-2">
                {[
                  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=80",
                  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=80",
                  "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=80",
                ].map((src, i) => (
                  <div key={i} className="relative h-9 w-9 rounded-full border-2 border-[#0f172a] overflow-hidden">
                    <Image src={src} alt="" fill className="object-cover" />
                  </div>
                ))}
              </div>
              <div>
                <p className="text-white text-sm font-semibold">500+ clients</p>
                <p className="text-white/50 text-xs">Leaders in freight logistic transportation</p>
              </div>
            </motion.div>
          </div>

          {/* 3D Scene on right side */}
          {mounted && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="hidden lg:flex justify-center items-end"
              onError={() => setHas3DError(true)}
            >
              <HeroScene />
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Service Cards Row */}
      <div className="relative z-10 container mx-auto px-4 pb-10 md:pb-14">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          {serviceCards.map((card, index) => (
            <Link href={card.href} key={index}>
              <div className="group relative h-[180px] sm:h-[200px] rounded-2xl overflow-hidden cursor-pointer">
                <Image src={card.image} alt={card.alt} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowRight className="h-4 w-4 text-white" />
                </div>
                <div className="absolute bottom-4 left-4">
                  <span className="inline-flex items-center gap-2 bg-primary text-primary-foreground text-xs font-semibold tracking-wide uppercase px-4 py-2 rounded-full">
                    {card.label}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
