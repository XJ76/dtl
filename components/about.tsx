"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Calendar, Users, Award, TrendingUp } from "lucide-react"
import Image from "next/image"

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const stats = [
    { icon: <Calendar />, value: "2015", label: "Established" },
    { icon: <Users />, value: "500+", label: "Clients Served" },
    { icon: <Award />, value: "100%", label: "Satisfaction" },
    { icon: <TrendingUp />, value: "24/7", label: "Support" },
  ]

  return (
    <section id="about" className="py-16 md:py-24 bg-muted/30" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 tracking-tight">About DTL International</h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-5"></div>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            We pride ourselves on being more than a service provider—we are your strategic logistics ally.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold mb-4">Your Trusted Logistics Partner Since 2015</h3>
            <p className="text-muted-foreground">
              DTL International has been a trusted logistics partner since 2015. We pride ourselves on being more than a
              service provider—we are your strategic logistics ally. With expertise spanning warehousing, international
              freight forwarding, customs clearing & consulting, transport solutions, and project cargo, we ensure that
              every shipment reaches its destination efficiently and safely.
            </p>

            <div className="relative h-[200px] rounded-xl overflow-hidden my-6">
              <Image
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=1920"
                alt="DTL International Team"
                fill
                className="object-cover"
              />
            </div>

            <p className="text-muted-foreground">
              Our approach is guided by a commitment to excellence, reliability, and innovation. Whether it's managing
              complex project cargo or navigating the intricacies of international customs regulations, our dedicated
              team leverages cutting-edge technologies and an in-depth understanding of global logistics to deliver
              unmatched results.
            </p>
          </motion.div>

          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="relative h-[300px] rounded-xl overflow-hidden shadow-xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?auto=format&fit=crop&q=80&w=1920"
                alt="Global Logistics Network"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent flex items-end">
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-2">Global Network</h3>
                  <p className="text-white/80">Connecting businesses across Sub-Saharan Africa and beyond</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="grid grid-cols-2 gap-6"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className="bg-card p-5 rounded-xl border border-border shadow-card hover:shadow-card-hover transition-shadow duration-200 flex flex-col items-center text-center"
                >
                  <div className="text-primary mb-3">{stat.icon}</div>
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
