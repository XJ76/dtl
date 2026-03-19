"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section id="about" className="py-20 md:py-28 bg-white" ref={ref}>
      {mounted && (
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — Image with stat overlay */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?auto=format&fit=crop&q=80&w=1920"
                alt="Global Logistics Network"
                fill
                className="object-cover"
              />
            </div>

            {/* Stat overlay card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="absolute -bottom-6 -right-4 md:right-8 bg-primary text-primary-foreground rounded-2xl px-6 py-5 shadow-xl"
            >
              <p className="text-3xl md:text-4xl font-bold leading-none">500+</p>
              <p className="text-sm font-medium mt-1 opacity-90">Clients served worldwide</p>
            </motion.div>
          </motion.div>

          {/* Right — Text content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase">About Us</p>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.1]">
              Your Trusted Logistics Partner Since 2015
            </h2>

            <p className="text-muted-foreground text-base leading-relaxed">
              DTL International has been a trusted logistics partner since 2015. We pride ourselves on being more than a
              service provider—we are your strategic logistics ally. With expertise spanning warehousing, international
              freight forwarding, customs clearing & consulting, transport solutions, and project cargo, we ensure that
              every shipment reaches its destination efficiently and safely.
            </p>

            <p className="text-muted-foreground text-base leading-relaxed">
              Our approach is guided by a commitment to excellence, reliability, and innovation. Whether it's managing
              complex project cargo or navigating the intricacies of international customs regulations, our dedicated
              team leverages cutting-edge technologies and an in-depth understanding of global logistics to deliver
              unmatched results.
            </p>

            {/* Stat chips */}
            <div className="flex flex-wrap gap-3 pt-2">
              {[
                { value: "2015", label: "Established" },
                { value: "100%", label: "Satisfaction" },
                { value: "24/7", label: "Support" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 bg-muted/60 rounded-full px-4 py-2"
                >
                  <span className="text-sm font-bold">{stat.value}</span>
                  <span className="text-xs text-muted-foreground">{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link href="/about">
                <Button size="lg" className="text-sm font-semibold px-6">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
      )}
    </section>
  )
}
