"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import Image from "next/image"
import { Quote, ChevronLeft, ChevronRight } from "lucide-react"
import { useState, useEffect } from "react"

export default function Testimonials() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [activeIndex, setActiveIndex] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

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
    setActiveIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-20 md:py-28 bg-muted/30" ref={ref}>
      {mounted && (
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-10 md:mb-14"
        >
          <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase mb-3">Testimonials</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.1] max-w-xl">
            What Our Clients Say
          </h2>
        </motion.div>

        {/* Testimonial Card */}
        <div className="max-w-5xl">
          <div className="relative">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: index === activeIndex ? 1 : 0, x: index === activeIndex ? 0 : 20 }}
                transition={{ duration: 0.4 }}
                className={`${index === activeIndex ? "block" : "hidden"}`}
              >
                <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-8 items-start">
                  {/* Avatar */}
                  <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-2xl overflow-hidden flex-shrink-0">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.author}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div>
                    <Quote className="h-8 w-8 text-primary/20 mb-4" />
                    <p className="text-lg md:text-xl leading-relaxed mb-6 text-foreground/90">
                      {testimonial.quote}
                    </p>
                    <div>
                      <h4 className="font-semibold text-sm">{testimonial.author}</h4>
                      <p className="text-muted-foreground text-xs">
                        {testimonial.position}, {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Navigation */}
            <div className="flex items-center gap-4 mt-8">
              <button
                onClick={prevTestimonial}
                className="h-10 w-10 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === activeIndex ? "w-8 bg-primary" : "w-2 bg-muted-foreground/20"
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={nextTestimonial}
                className="h-10 w-10 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
      )}
    </section>
  )
}
