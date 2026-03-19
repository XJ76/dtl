"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Shield, Clock, Award, Users, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"

export default function Commitment() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const commitments = [
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Excellence",
      description:
        "We strive for excellence in every aspect of our operations, ensuring the highest quality of service.",
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Reliability",
      description: "Count on us to deliver your shipments on time, every time, with consistent performance.",
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: "Innovation",
      description: "We continuously adopt new technologies and methods to improve our logistics solutions.",
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Customer Focus",
      description: "Your needs are our priority, and we tailor our services to meet your specific requirements.",
    },
  ]

  return (
    <section className="relative" ref={ref}>
      {mounted && (
      <>
      {/* Top: CTA Banner with dark background */}
      <div className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=1920"
            alt="Logistics Background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#0f172a]/90" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left — CTA text */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase mb-4">
                Our Commitment
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-white mb-6">
                Excellence, Reliability &amp; Innovation
              </h2>
              <p className="text-white/60 text-base md:text-lg max-w-lg mb-8 leading-relaxed">
                At DTL International, we are committed to excellence, reliability, and innovation in every aspect of our
                operations. Our dedicated team works tirelessly to ensure your logistics needs are met with the highest
                standards.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/quote">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-sm font-semibold px-6">
                    Get a Quote <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 text-sm font-semibold px-6">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Right — Stat card + values grid */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4"
            >
              {/* Big stat card */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <p className="text-5xl md:text-6xl font-bold text-white mb-2">500+</p>
                <p className="text-white/60 text-sm">Clients across Sub-Saharan Africa trust us with their logistics</p>
              </div>

              {/* Values grid */}
              <div className="grid grid-cols-2 gap-4">
                {commitments.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 16 }}
                    animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.08 }}
                    className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10"
                  >
                    <div className="text-primary mb-3">{item.icon}</div>
                    <h3 className="text-white text-sm font-semibold mb-1">{item.title}</h3>
                    <p className="text-white/50 text-xs leading-relaxed line-clamp-2">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      </>
      )}
    </section>
  )
}
