"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Calendar, MapPin } from "lucide-react"

export default function Projects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const featuredProjects = [
    {
      id: "mining-equipment",
      title: "Mining Equipment Transport",
      description:
        "Successfully transported heavy mining equipment to a remote location in the Democratic Republic of Congo, overcoming significant logistical challenges.",
      image: "https://images.unsplash.com/photo-1523848309072-c199db53f137?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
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
  ]

  return (
    <section id="projects" className="py-20 md:py-28 bg-white" ref={ref}>
      {mounted && (
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-10 md:mb-14"
        >
          <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase mb-3">Our Work</p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.1] max-w-xl">
              Featured Projects
            </h2>
            <Link href="/projects">
              <Button variant="outline" className="text-sm font-semibold px-6">
                View All Projects <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Layout: Featured large card + side list */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Large featured card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3"
          >
            <Link href={`/projects/${featuredProjects[0].id}`}>
              <div className="group relative h-[320px] md:h-[440px] rounded-2xl overflow-hidden cursor-pointer">
                <Image
                  src={featuredProjects[0].image}
                  alt={featuredProjects[0].title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowRight className="h-4 w-4 text-white" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <span className="inline-block bg-primary text-primary-foreground text-xs font-semibold tracking-wide uppercase px-4 py-2 rounded-full mb-3">
                    {featuredProjects[0].category}
                  </span>
                  <h3 className="text-white text-2xl md:text-3xl font-bold mb-2">{featuredProjects[0].title}</h3>
                  <p className="text-white/70 text-sm max-w-lg line-clamp-2">{featuredProjects[0].description}</p>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Side list of projects */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {featuredProjects.slice(1).map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                transition={{ duration: 0.5, delay: 0.15 * (index + 1) }}
                className="flex-1"
              >
                <Link href={`/projects/${project.id}`}>
                  <div className="group relative h-full min-h-[200px] rounded-2xl overflow-hidden cursor-pointer">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <span className="inline-block bg-primary text-primary-foreground text-[10px] font-semibold tracking-wide uppercase px-3 py-1.5 rounded-full mb-2">
                        {project.category}
                      </span>
                      <h3 className="text-white text-lg font-bold mb-1">{project.title}</h3>
                      <div className="flex items-center gap-3 text-white/60 text-xs">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {project.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {project.location}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      )}
    </section>
  )
}
