"use client"
import { motion, useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import { Warehouse, Ship, FileCheck, Truck, Package2, BarChart3, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Image from "next/image"
import Link from "next/link"

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.1 })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const services = [
    {
      id: "warehousing",
      icon: <Warehouse className="h-5 w-5" />,
      title: "Warehousing",
      shortTitle: "Warehouse",
      description:
        "We provide advanced technology for cargo visibility, real-time monitoring, and robust security, ensuring efficiency and cost savings across Sub-Saharan Africa.",
      features: [
        "Real-time inventory tracking",
        "Climate-controlled storage",
        "24/7 security monitoring",
        "Flexible storage solutions",
      ],
      image: "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?auto=format&fit=crop&q=80&w=1920",
      alt: "Modern Warehouse Interior",
    },
    {
      id: "freight",
      icon: <Ship className="h-5 w-5" />,
      title: "International Freight Forwarding",
      shortTitle: "Freight",
      description:
        "We ensure a seamless flow from shipper to carrier to customer, providing bulk and container transportation by rail, road, and sea.",
      features: [
        "Air, sea, and land freight options",
        "Container and bulk shipping",
        "Expedited delivery services",
        "Global network coverage",
      ],
      image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Container Ship at Port",
    },
    {
      id: "customs",
      icon: <FileCheck className="h-5 w-5" />,
      title: "Customs Clearing & Consulting",
      shortTitle: "Customs",
      description:
        "To help expedite our clients' transport and storage logistics, we offer a full range of Customs Brokerage services.",
      features: [
        "Customs documentation preparation",
        "Regulatory compliance assistance",
        "Tariff classification services",
        "Import/export consulting",
      ],
      image: "https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&q=80&w=1920",
      alt: "Customs Clearance Process",
    },
    {
      id: "transport",
      icon: <Truck className="h-5 w-5" />,
      title: "Transport Solutions",
      shortTitle: "Transport",
      description:
        "We have the most extensive network of first-class vetted carriers, ensuring goods arrive at their destination safely and on time.",
      features: [
        "Fleet management services",
        "Route optimization",
        "GPS tracking and monitoring",
        "Specialized vehicle options",
      ],
      image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=1920",
      alt: "Truck Fleet",
    },
    {
      id: "project",
      icon: <Package2 className="h-5 w-5" />,
      title: "Project Cargo",
      shortTitle: "Cargo",
      description:
        "Proven expertise in handling complex Project Cargo and heavy lift shipments to and from Southern Africa.",
      features: [
        "Heavy lift capabilities",
        "Oversized cargo handling",
        "Project planning and execution",
        "Risk assessment and management",
      ],
      image: "https://images.unsplash.com/photo-1493946740644-2d8a1f1a6aff?q=80&w=1190&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Heavy Lift Operation",
    },
    {
      id: "supply",
      icon: <BarChart3 className="h-5 w-5" />,
      title: "Supply Chain Management",
      shortTitle: "Supply",
      description:
        "Comprehensive supply chain management services leveraging advanced technology and industry expertise.",
      features: [
        "End-to-end supply chain visibility",
        "Demand forecasting",
        "Inventory optimization",
        "Performance analytics",
      ],
      image: "https://images.unsplash.com/photo-1723134085573-67cbef4d5bd0?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Supply Chain Management",
    },
  ]

  return (
    <section id="services" className="py-20 md:py-28 bg-muted/30" ref={ref}>
      {mounted && (
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-10 md:mb-14"
        >
          <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase mb-3">What We Do</p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.1] max-w-xl">
              Our Services
            </h2>
            <p className="text-muted-foreground text-sm md:text-base max-w-md">
              We offer comprehensive logistics solutions tailored to your specific needs.
            </p>
          </div>
        </motion.div>

        {/* Tabs */}
        <Tabs defaultValue="warehousing" className="w-full">
          <TabsList className="flex bg-transparent border-b border-border gap-1 md:gap-2 mb-10 h-auto p-0 overflow-x-auto w-full">
            {services.map((service) => (
              <TabsTrigger
                key={service.id}
                value={service.id}
                className="px-4 py-2.5 text-xs md:text-sm font-medium whitespace-nowrap rounded-full transition-all data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-md data-[state=inactive]:text-muted-foreground data-[state=inactive]:hover:text-foreground"
              >
                {service.shortTitle}
              </TabsTrigger>
            ))}
          </TabsList>

          {services.map((service) => (
            <TabsContent key={service.id} value={service.id}>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-4"
              >
                {/* Main large card */}
                <Link href={`/services/${service.id}`} className="md:col-span-2">
                  <div className="group relative h-[280px] md:h-[380px] rounded-2xl overflow-hidden cursor-pointer">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowRight className="h-4 w-4 text-white" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <span className="inline-flex items-center gap-2 bg-primary text-primary-foreground text-xs font-semibold tracking-wide uppercase px-4 py-2 rounded-full mb-3">
                        {service.icon}
                        {service.shortTitle}
                      </span>
                      <h3 className="text-white text-xl md:text-2xl font-bold mb-2">{service.title}</h3>
                      <p className="text-white/70 text-sm max-w-lg line-clamp-2">{service.description}</p>
                    </div>
                  </div>
                </Link>

                {/* Feature list card */}
                <div className="bg-white rounded-2xl p-6 md:p-8 flex flex-col justify-between border border-border/50">
                  <div>
                    <h4 className="text-sm font-semibold tracking-wide uppercase text-muted-foreground mb-4">
                      Key Features
                    </h4>
                    <ul className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <motion.li
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: idx * 0.08 }}
                          className="flex items-start gap-3 text-sm"
                        >
                          <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                          <span>{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                  <Link href={`/services/${service.id}`} className="mt-6">
                    <Button className="w-full text-sm font-semibold">
                      Learn More <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
      )}
    </section>
  )
}
