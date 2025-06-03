"use client"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { ThemeToggle } from "@/components/theme-toggle"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Calendar, MapPin } from "lucide-react"
import dynamic from "next/dynamic"
import { motion } from "framer-motion"
import { useMediaQuery } from "@/hooks/use-media-query"
import { useState, useEffect } from "react"

// Dynamically import the 3D scene with no SSR
const ShippingContainerScene = dynamic(() => import("@/components/3d/shipping-container-scene"), { ssr: false })

export default function ProjectsPage() {
  const isMobile = useMediaQuery("(max-width: 768px)")
  const [mounted, setMounted] = useState(false)
  const [use3D, setUse3D] = useState(true)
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

  const projects = [
    {
      id: "mining-equipment",
      title: "Mining Equipment Transport",
      description:
        "Successfully transported heavy mining equipment to a remote location in the Democratic Republic of Congo, overcoming significant logistical challenges.",
      image: "https://images.unsplash.com/photo-1626455613744-39c3e6ec4e7e?auto=format&fit=crop&q=80&w=1920",
      category: "Heavy Lift",
      location: "Democratic Republic of Congo",
      date: "January 2023",
    },
    {
      id: "pharmaceutical",
      title: "Pharmaceutical Supply Chain",
      description:
        "Established a temperature-controlled supply chain for pharmaceutical products across multiple African countries, ensuring product integrity and timely delivery.",
      image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&q=80&w=1920",
      category: "Supply Chain",
      location: "Multiple Countries",
      date: "March 2023",
    },
    {
      id: "solar-panels",
      title: "Solar Panel Distribution",
      description:
        "Coordinated the import, warehousing, and distribution of solar panels for a major renewable energy project in Tanzania.",
      image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=1920",
      category: "Distribution",
      location: "Tanzania",
      date: "May 2023",
    },
    {
      id: "agricultural",
      title: "Agricultural Equipment Import",
      description:
        "Managed the customs clearance and transport of agricultural machinery for a large-scale farming initiative in Zambia.",
      image: "https://images.unsplash.com/photo-1592982537447-7440770faae9?auto=format&fit=crop&q=80&w=1920",
      category: "Customs & Transport",
      location: "Zambia",
      date: "July 2023",
    },
    {
      id: "retail-network",
      title: "Retail Distribution Network",
      description:
        "Developed and implemented an efficient distribution network for a major retail chain expanding across Southern Africa.",
      image: "https://images.unsplash.com/photo-1586528116493-ce4c9c05ddbe?auto=format&fit=crop&q=80&w=1920",
      category: "Distribution Network",
      location: "Southern Africa",
      date: "September 2023",
    },
    {
      id: "oil-equipment",
      title: "Oil & Gas Equipment Transport",
      description:
        "Coordinated the multi-modal transport of specialized oil and gas equipment to an offshore drilling site in Angola.",
      image: "https://images.unsplash.com/photo-1518544866330-3b71bed2d1c9?auto=format&fit=crop&q=80&w=1920",
      category: "Project Cargo",
      location: "Angola",
      date: "November 2023",
    },
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  if (!mounted) return null

  return (
    <main className="min-h-screen bg-background">
      <div className="fixed bottom-4 right-4 z-50">
        <ThemeToggle />
      </div>
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-24 md:pt-32 pb-12 md:pb-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1530777780045-c4fb9a9add8b?auto=format&fit=crop&q=80&w=1920"
            alt="Project Cargo"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-background/80 dark:bg-background/90" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center lg:text-left"
              >
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6">Our Projects</h1>
                <p className="text-base md:text-xl text-muted-foreground">
                  Explore our portfolio of successful logistics projects across Sub-Saharan Africa.
                </p>
              </motion.div>
              {mounted && use3D && webGLSupported ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="hidden lg:block"
                >
                  <ShippingContainerScene />
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="hidden lg:block"
                >
                  <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl">
                    <Image
                      src="https://images.unsplash.com/photo-1504432842672-1a79f78e4084?auto=format&fit=crop&q=80&w=1920"
                      alt="Shipping Containers"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-background/40 backdrop-blur-md p-6 rounded-xl text-center">
                        <h3 className="text-2xl font-bold mb-2 text-white">DTL PROJECTS</h3>
                        <p className="text-white/90">Delivering excellence across Africa</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8"
            variants={container}
            initial="hidden"
            animate="show"
          >
            {projects.map((project) => (
              <motion.div
                key={project.id}
                variants={item}
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
                whileTap={{ scale: 0.98 }}
                className="bg-card rounded-xl overflow-hidden border border-border h-full flex flex-col transform transition-all duration-300 hover:shadow-xl"
              >
                <div className="relative h-48 sm:h-60 overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-110"
                  />
                  <motion.div
                    className="absolute top-3 right-3 md:top-4 md:right-4 bg-primary text-white px-2 py-1 md:px-3 md:py-1 rounded-full text-xs md:text-sm font-medium"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    {project.category}
                  </motion.div>
                </div>
                <div className="p-4 md:p-6 flex-grow">
                  <h3 className="text-lg md:text-2xl font-semibold mb-2 md:mb-3">{project.title}</h3>
                  <div className="flex flex-wrap items-center text-muted-foreground mb-3 md:mb-4 text-xs md:text-sm">
                    <Calendar className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" />
                    <span className="mr-3 md:mr-4">{project.date}</span>
                    <MapPin className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" />
                    <span>{project.location}</span>
                  </div>
                  <p className="text-muted-foreground mb-4 md:mb-6 text-sm md:text-base line-clamp-3">
                    {project.description}
                  </p>
                </div>
                <div className="p-4 md:p-6 pt-0 mt-auto">
                  <Link href={`/projects/${project.id}`}>
                    <Button
                      variant="outline"
                      className="w-full group relative overflow-hidden text-sm"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                    >
                      <span className="relative z-10">View Project Details</span>
                      <motion.span
                        className="absolute inset-0 bg-primary/10"
                        initial={{ x: "-100%" }}
                        whileHover={{ x: "0%" }}
                        transition={{ duration: 0.3 }}
                      />
                      <ArrowRight className="ml-2 h-3 w-3 md:h-4 md:w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-12 md:py-20 bg-primary/10">
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6">Have a Complex Logistics Project?</h2>
            <p className="text-base md:text-xl text-muted-foreground mb-6 md:mb-8">
              Our team of experts is ready to help you plan and execute your logistics project with precision and
              efficiency.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="w-full sm:w-auto">
                <Button
                  size={isMobile ? "default" : "lg"}
                  className="bg-primary hover:bg-primary/90 relative overflow-hidden group w-full"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="relative z-10">Contact Our Project Team</span>
                  <motion.span
                    className="absolute inset-0 bg-white/20"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                  />
                </Button>
              </Link>
              <Link href="/quote" className="w-full sm:w-auto">
                <Button
                  size={isMobile ? "default" : "lg"}
                  variant="outline"
                  className="w-full"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  Request a Project Quote
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
