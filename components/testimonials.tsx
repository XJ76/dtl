"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import Image from "next/image"
import { Quote } from "lucide-react"
import { useState } from "react"

export default function Testimonials() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [activeIndex, setActiveIndex] = useState(0)

  const testimonials = [
    {
      quote:
        "DTL International has transformed our supply chain operations across Africa. Their expertise in logistics and commitment to excellence has significantly improved our distribution efficiency.",
      author: "Sarah Johnson",
      position: "Supply Chain Director",
      company: "Global Pharmaceuticals Ltd",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1288",
    },
    {
      quote:
        "The team at DTL International handled our complex project cargo with exceptional professionalism. Their attention to detail and problem-solving capabilities ensured our equipment arrived safely and on time.",
      author: "Michael Chen",
      position: "Operations Manager",
      company: "African Mining Corporation",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=1470",
    },
    {
      quote:
        "Working with DTL International has been a game-changer for our business. Their customs clearing expertise and efficient transport solutions have significantly reduced our import times and costs.",
      author: "Amara Okafor",
      position: "CEO",
      company: "Sunrise Imports Ltd",
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=1287",
    },
  ]

  const nextTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-16 md:py-24" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 tracking-tight">What Our Clients Say</h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-5"></div>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            Hear from our satisfied clients about their experience working with DTL International.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: index === activeIndex ? 1 : 0 }}
                transition={{ duration: 0.5 }}
                className={`${
                  index === activeIndex ? "block" : "hidden"
                } bg-card p-8 md:p-12 rounded-xl border border-border shadow-card`}
              >
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden flex-shrink-0">
                    <Image
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.author}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-grow">
                    <div className="text-primary mb-4">
                      <Quote className="h-8 w-8" />
                    </div>
                    <p className="text-lg md:text-xl italic mb-6">{testimonial.quote}</p>
                    <div>
                      <h4 className="font-semibold text-lg">{testimonial.author}</h4>
                      <p className="text-muted-foreground">
                        {testimonial.position}, {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Navigation buttons */}
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-3 h-3 rounded-full ${index === activeIndex ? "bg-primary" : "bg-muted-foreground/30"}`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
