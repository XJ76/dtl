"use client"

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

  // Featured projects to display on the homepage
  const featuredProjects = [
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
  ]

  return (
    <section id="projects" className="py-16 md:py-24 bg-muted/30" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 tracking-tight">Featured Projects</h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-5"></div>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            Explore some of our successful logistics projects across Sub-Saharan Africa.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-xl overflow-hidden border border-border shadow-card hover:shadow-card-hover transition-shadow duration-200 h-full flex flex-col"
            >
              <div className="relative h-60">
                <Image src={project.image || "/placeholder.svg"} alt={project.title} fill className="object-cover" />
                <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                  {project.category}
                </div>
              </div>
              <div className="p-6 flex-grow">
                <h3 className="text-xl font-semibold mb-3">{project.title}</h3>
                <div className="flex items-center text-muted-foreground mb-4 text-sm">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span className="mr-4">{project.date}</span>
                  <MapPin className="h-4 w-4 mr-2" />
                  <span>{project.location}</span>
                </div>
                <p className="text-muted-foreground mb-6 line-clamp-3">{project.description}</p>
              </div>
              <div className="p-6 pt-0 mt-auto">
                <Link href={`/projects/${project.id}`}>
                  <Button variant="outline" className="w-full">
                    View Project Details <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link href="/projects">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              View All Projects <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
