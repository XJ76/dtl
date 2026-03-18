"use client"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import { Warehouse, Ship, FileCheck, Truck, Package2, BarChart3, ChevronRight, Plus, Minus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Image from "next/image"
import Link from "next/link"

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.1 })
  const [expandedCard, setExpandedCard] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const services = [
    {
      id: "warehousing",
      icon: <Warehouse className="h-8 w-8 md:h-10 md:w-10" />,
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
      icon: <Ship className="h-8 w-8 md:h-10 md:w-10" />,
      title: "International Freight Forwarding",
      shortTitle: "Freight",
      description:
        "We ensure a seamless flow from shipper to carrier to customer, providing bulk and container transportation by rail, road, and sea. Our supply chain solutions cover the complete logistics process.",
      features: [
        "Air, sea, and land freight options",
        "Container and bulk shipping",
        "Expedited delivery services",
        "Global network coverage",
      ],
      image: "https://images.unsplash.com/photo-1577396682757-8cb5798c1f55?auto=format&fit=crop&q=80&w=1920",
      alt: "Container Ship at Port",
    },
    {
      id: "customs",
      icon: <FileCheck className="h-8 w-8 md:h-10 md:w-10" />,
      title: "Customs Clearing & Consulting",
      shortTitle: "Customs",
      description:
        "To help expedite our clients' transport and storage logistics, we offer a full range of Customs Brokerage services, which may include the support from strategically-selected, third-party specialists.",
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
      icon: <Truck className="h-8 w-8 md:h-10 md:w-10" />,
      title: "Transport Solutions",
      shortTitle: "Transport",
      description:
        "We have the most extensive network of first-class vetted carriers, so we can guarantee our customers and other stakeholders of the supply chain, ensuring that the goods under our custody arrive at their destination safely and on time.",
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
      icon: <Package2 className="h-8 w-8 md:h-10 md:w-10" />,
      title: "Project Cargo",
      shortTitle: "Cargo",
      description:
        "We have the proven expertise and skills in handling complex Project Cargo and heavy lift shipments to and from Southern Africa, and will do so securely, cost-effectively, and within the given timescales.",
      features: [
        "Heavy lift capabilities",
        "Oversized cargo handling",
        "Project planning and execution",
        "Risk assessment and management",
      ],
      image: "https://images.unsplash.com/photo-1626455613744-39c3e6ec4e7e?auto=format&fit=crop&q=80&w=1920",
      alt: "Heavy Lift Operation",
    },
    {
      id: "supply",
      icon: <BarChart3 className="h-8 w-8 md:h-10 md:w-10" />,
      title: "Supply Chain Management",
      shortTitle: "Supply",
      description:
        "We provide comprehensive supply chain management services, leveraging advanced technology and industry expertise to optimize your entire product lifecycle, from raw material sourcing to final delivery.",
      features: [
        "End-to-end supply chain visibility",
        "Demand forecasting",
        "Inventory optimization",
        "Performance analytics",
      ],
      image: "https://images.unsplash.com/photo-1586528116493-ce4c9c05ddbe?auto=format&fit=crop&q=80&w=1920",
      alt: "Supply Chain Management",
    },
  ]

  const toggleCard = (id: string) => {
    if (expandedCard === id) {
      setExpandedCard(null)
    } else {
      setExpandedCard(id)
    }
  }

  // Get short tab label (max 10 chars, 1-2 words)
  const getTabLabel = (service: typeof services[0]) => {
    return service.shortTitle
  }

  return (
    <section id="services" className="py-16 md:py-24" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-14"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 tracking-tight">Our Services</h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-5"></div>
          <p className="text-muted-foreground max-w-3xl mx-auto text-sm md:text-base">
            We offer comprehensive logistics solutions tailored to your specific needs.
          </p>
        </motion.div>

        <Tabs defaultValue="warehousing" className="w-full">
          <TabsList className="flex bg-transparent border-b border-border gap-1 md:gap-2 mb-8 md:mb-10 h-auto p-0 overflow-x-auto w-full">
            {services.map((service) => (
              <TabsTrigger key={service.id} value={service.id} className="px-3 md:px-4 py-2 md:py-2.5 text-xs md:text-sm font-medium whitespace-nowrap rounded-full transition-all data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-md data-[state=inactive]:text-muted-foreground data-[state=inactive]:hover:text-foreground">
                {getTabLabel(service)}
              </TabsTrigger>
            ))}
          </TabsList>

          {services.map((service, index) => (
            <TabsContent key={service.id} value={service.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-center"
              >
                <div>
                  <motion.div
                    className="text-primary mb-4"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    {service.icon}
                  </motion.div>
                  <h3 className="text-xl md:text-2xl font-semibold mb-3 md:mb-4">{service.title}</h3>
                  <p className="text-muted-foreground mb-4 md:mb-6 text-sm md:text-base">{service.description}</p>
                  <ul className="space-y-1 md:space-y-2 mb-4 md:mb-6">
                    {service.features.map((feature, idx) => (
                      <motion.li
                        key={idx}
                        className="flex items-center text-sm md:text-base"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: idx * 0.1 }}
                      >
                        <ChevronRight className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                        <span>{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                  <Link href={`/services/${service.id}`}>
                    <motion.button
                      asChild
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Button className="bg-primary hover:bg-primary/90 group w-full sm:w-auto">
                        Learn More
                        <motion.span
                          className="inline-block ml-2"
                          initial={{ x: 0 }}
                          whileHover={{ x: 5 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronRight className="h-4 w-4" />
                        </motion.span>
                      </Button>
                    </motion.button>
                  </Link>
                </div>

                <motion.div
                  className="rounded-xl overflow-hidden shadow-xl h-[250px] sm:h-[300px] md:h-[400px] relative mt-4 lg:mt-0"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                >
                  <Image src={service.image || "/placeholder.svg"} alt={service.alt} fill className="object-cover" />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent flex items-end"
                    initial={{ opacity: 0.6 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="p-4 md:p-6">
                      <h4 className="text-lg md:text-xl font-semibold text-white">{service.title}</h4>
                    </div>
                  </motion.div>
                </motion.div>
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mt-10 md:mt-16"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              layoutId={`card-${service.id}`}
              className={`${expandedCard === service.id ? "sm:col-span-2 sm:row-span-2" : ""}`}
            >
              <Card
                className={`overflow-hidden h-full cursor-pointer transition-all duration-300 ${
                  expandedCard === service.id ? "scale-100" : "hover:shadow-lg"
                }`}
                onClick={() => toggleCard(service.id)}
              >
                <div className="relative h-36 sm:h-48">
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={service.alt}
                    fill
                    className={`object-cover transition-transform duration-500 ${
                      expandedCard === service.id ? "scale-105" : "group-hover:scale-110"
                    }`}
                  />
                  <motion.div
                    className="absolute top-3 right-3 md:top-4 md:right-4 bg-background/80 backdrop-blur-sm p-1.5 md:p-2 rounded-full"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {expandedCard === service.id ? (
                      <Minus className="h-3 w-3 md:h-4 md:w-4 text-primary" />
                    ) : (
                      <Plus className="h-3 w-3 md:h-4 md:w-4 text-primary" />
                    )}
                  </motion.div>
                </div>
                <CardHeader className="p-4 md:p-6">
                  <motion.div className="text-primary mb-2" whileHover={{ rotate: 5 }} transition={{ duration: 0.2 }}>
                    {service.icon}
                  </motion.div>
                  <CardTitle className="text-lg md:text-xl">{service.title}</CardTitle>
                  <CardDescription
                    className={`text-xs md:text-sm ${expandedCard === service.id ? "" : "line-clamp-2"}`}
                  >
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-4 pt-0 md:p-6 md:pt-0">
                  <AnimatePresence>
                    {expandedCard === service.id ? (
                      <motion.ul
                        className="space-y-1 md:space-y-2"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        {service.features.map((feature, idx) => (
                          <motion.li
                            key={idx}
                            className="flex items-center text-xs md:text-sm"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.2, delay: idx * 0.1 }}
                          >
                            <ChevronRight className="h-3 w-3 md:h-4 md:w-4 text-primary mr-1 md:mr-2 flex-shrink-0" />
                            <span>{feature}</span>
                          </motion.li>
                        ))}
                      </motion.ul>
                    ) : (
                      <ul className="space-y-1">
                        {service.features.slice(0, 2).map((feature, idx) => (
                          <li key={idx} className="flex items-center text-xs md:text-sm">
                            <ChevronRight className="h-3 w-3 text-primary mr-1 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </AnimatePresence>
                </CardContent>
                <CardFooter className="p-4 pt-0 md:p-6 md:pt-0">
                  <Link href={`/services/${service.id}`} className="w-full">
                    <motion.button
                      asChild
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <Button variant="ghost" className="text-primary w-full group text-xs md:text-sm">
                        Learn More
                        <ChevronRight className="ml-1 h-3 w-3 md:h-4 md:w-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </motion.button>
                  </Link>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
