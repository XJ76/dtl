"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Shield, Clock, Award, Users } from "lucide-react"
import Image from "next/image"

export default function Commitment() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const commitments = [
    {
      icon: <Shield className="h-10 w-10" />,
      title: "Excellence",
      description:
        "We strive for excellence in every aspect of our operations, ensuring the highest quality of service.",
    },
    {
      icon: <Clock className="h-10 w-10" />,
      title: "Reliability",
      description: "Count on us to deliver your shipments on time, every time, with consistent performance.",
    },
    {
      icon: <Award className="h-10 w-10" />,
      title: "Innovation",
      description: "We continuously adopt new technologies and methods to improve our logistics solutions.",
    },
    {
      icon: <Users className="h-10 w-10" />,
      title: "Customer Focus",
      description: "Your needs are our priority, and we tailor our services to meet your specific requirements.",
    },
  ]

  return (
    <section className="py-16 md:py-24 relative" ref={ref}>
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=1920"
          alt="Logistics Background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-background/90" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 tracking-tight">Our Commitment</h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-5"></div>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            At DTL International, we are committed to excellence, reliability, and innovation in every aspect of our
            operations. Our dedicated team works tirelessly to ensure that your logistics needs are met with the highest
            standards of service.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {commitments.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-card/80 backdrop-blur-sm p-6 rounded-xl border border-border shadow-card hover:shadow-card-hover transition-all duration-200 text-center"
            >
              <div className="text-primary mb-4 flex justify-center">{item.icon}</div>
              <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 bg-card/80 backdrop-blur-sm p-8 rounded-xl border border-border"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-semibold mb-4">Why Choose DTL International?</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="mr-4 text-primary">
                    <Shield className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-medium">Trusted Experience</h4>
                    <p className="text-muted-foreground">
                      With years of experience in the logistics industry, we have built a reputation for reliability and
                      excellence.
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="mr-4 text-primary">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-medium">Timely Delivery</h4>
                    <p className="text-muted-foreground">
                      We understand the importance of time in logistics and ensure that your shipments reach their
                      destination on schedule.
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="mr-4 text-primary">
                    <Users className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-medium">Dedicated Support</h4>
                    <p className="text-muted-foreground">
                      Our team is available to assist you with any questions or concerns you may have about your
                      shipments.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="relative h-[300px] rounded-xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1520437358207-323b43b50729?auto=format&fit=crop&q=80&w=1920"
                alt="Cargo Plane"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent flex items-end">
                <div className="p-6">
                  <h3 className="text-2xl font-semibold text-white mb-2">Excellence in Logistics</h3>
                  <p className="text-white/80">
                    Our commitment to excellence has earned us the trust of clients across Sub-Saharan Africa.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
