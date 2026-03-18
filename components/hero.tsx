"use client"

import { useRef, useState, useEffect } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Truck, Ship, Warehouse } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import dynamic from "next/dynamic"
import { useMediaQuery } from "@/hooks/use-media-query"
import HeroFallback from "./hero-fallback"

// Dynamically import the 3D scene with no SSR
const HeroScene = dynamic(() => import("./3d/hero-scene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[300px] md:h-[400px] rounded-2xl overflow-hidden shadow-2xl bg-muted flex items-center justify-center">
      <div className="animate-pulse text-primary/50">Loading 3D scene...</div>
    </div>
  ),
})

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  const [isHovered, setIsHovered] = useState(false)
  const isMobile = useMediaQuery("(max-width: 768px)")
  const [mounted, setMounted] = useState(false)
  const [has3DError, setHas3DError] = useState(false)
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

    // Check if we had 3D errors before
    const had3DError = localStorage.getItem("had3DError") === "true"
    if (had3DError || !webGLSupport) {
      setHas3DError(true)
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
        setHas3DError(true)
        localStorage.setItem("had3DError", "true")
      }
    }

    window.addEventListener("error", handleError)
    return () => window.removeEventListener("error", handleError)
  }, [])

  // If we have 3D errors or WebGL is not supported, use the fallback component
  if (has3DError || !webGLSupported) {
    return <HeroFallback />
  }

  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden" ref={containerRef}>
      {/* Hero Background Image with Parallax */}
      <motion.div className="absolute inset-0 z-0" style={{ y, opacity }}>
        <Image
          src="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&q=80&w=1920"
          alt="Cargo Ship"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
      </motion.div>

      <div className="container mx-auto px-4 z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center lg:text-left"
          >
            <motion.h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-bold mb-6 tracking-tight leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              Your Strategic{" "}
              <motion.span
                className="text-primary relative inline-block"
                animate={{
                  color: isHovered ? "#38bdf8" : "hsl(var(--primary))",
                  scale: isHovered ? 1.05 : 1,
                }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                // Add touch support for mobile
                onTouchStart={() => setIsHovered(true)}
                onTouchEnd={() => setIsHovered(false)}
                transition={{ duration: 0.3 }}
              >
                Logistics Partner
                <motion.div
                  className="absolute bottom-0 left-0 h-1 bg-primary"
                  initial={{ width: 0 }}
                  animate={{ width: isHovered ? "100%" : "0%" }}
                  transition={{ duration: 0.3 }}
                />
              </motion.span>{" "}
              Since 2015
            </motion.h1>
            <motion.p
              className="text-base sm:text-lg md:text-xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              We deliver more than logistics—we provide strategic solutions for warehousing, freight forwarding, customs
              clearing, and transport across Sub-Saharan Africa.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <Link href="/services" className="w-full sm:w-auto">
                <Button
                  size={isMobile ? "default" : "lg"}
                  className="bg-primary hover:bg-primary/90 group relative overflow-hidden w-full sm:w-auto rounded-xl"
                  whileHover={{
                    scale: 1.05,
                    transition: { duration: 0.2 },
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="relative z-10">Our Services</span>
                  <motion.span
                    className="absolute inset-0 bg-white/20"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                  />
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/contact" className="w-full sm:w-auto">
                <Button
                  size={isMobile ? "default" : "lg"}
                  variant="outline"
                  className="w-full sm:w-auto"
                  whileHover={{
                    scale: 1.05,
                    backgroundColor: "rgba(var(--primary-rgb), 0.1)",
                    transition: { duration: 0.2 },
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  Contact Us
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {mounted && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="mt-8 lg:mt-0 lg:flex justify-center"
              onError={() => setHas3DError(true)}
            >
              <HeroScene />
            </motion.div>
          )}
        </div>

        {/* Service Icons with Images */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mt-12 lg:mt-16"
        >
          {[
            {
              icon: <Truck size={isMobile ? 24 : 32} />,
              label: "Transport Solutions",
              image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=1920",
              alt: "Truck Transport",
              href: "/services/transport",
            },
            {
              icon: <Ship size={isMobile ? 24 : 32} />,
              label: "International Freight",
              image: "https://images.unsplash.com/photo-1605281317010-fe5ffe798166?auto=format&fit=crop&q=80&w=1920",
              alt: "Cargo Ship",
              href: "/services/freight",
            },
            {
              icon: <Warehouse size={isMobile ? 24 : 32} />,
              label: "Warehousing",
              image: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=1920",
              alt: "Warehouse",
              href: "/services/warehousing",
            },
          ].map((item, index) => (
            <Link href={item.href} key={index}>
              <motion.div
                whileHover={{ y: -10, scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="relative h-[150px] sm:h-[180px] md:h-[200px] rounded-2xl overflow-hidden group cursor-pointer shadow-card hover:shadow-card-hover transition-shadow duration-200"
              >
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 sm:p-6 text-center">
                  <motion.div
                    className="text-primary mb-2 sm:mb-4 bg-background/80 p-2 sm:p-3 rounded-full"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    {item.icon}
                  </motion.div>
                  <h3 className="font-medium text-base sm:text-lg md:text-xl text-white drop-shadow-md">
                    {item.label}
                  </h3>
                </div>
              </motion.div>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
