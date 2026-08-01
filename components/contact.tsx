"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Phone, Mail, Clock, MapPin, Send, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { postForm, FormsApiError } from "@/lib/forms-api"

export default function Contact() {
  const whatsappMessage = "Hello DTL International, I would like assistance with your logistics services."
  const whatsappLink = `https://wa.me/260976789125?text=${encodeURIComponent(whatsappMessage)}`
  const whatsappLinkAlt = `https://wa.me/255740688688?text=${encodeURIComponent(whatsappMessage)}`

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [sending, setSending] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    try {
      await postForm("/forms/contact-quick", formData)
      setFormData({ name: "", email: "", subject: "", message: "" })
      alert("Thank you for your message. We'll get back to you soon!")
    } catch (err) {
      const msg =
        err instanceof FormsApiError
          ? err.message
          : "Something went wrong. Please try again or email us directly."
      alert(msg)
    } finally {
      setSending(false)
    }
  }

  const contactInfo = [
    {
      icon: <Phone className="h-5 w-5" />,
      title: "Phone",
      details: "WhatsApp Contacts",
    },
    {
      icon: <Mail className="h-5 w-5" />,
      title: "Email",
      details: "info@dtlinternational.co.za",
    },
    {
      icon: <Clock className="h-5 w-5" />,
      title: "Working Hours",
      details: "Monday to Saturday, 9:00 AM – 6:00 PM",
    },
    {
      icon: <MapPin className="h-5 w-5" />,
      title: "Location",
      details: "DRC, Zimbabwe, and Zambia",
    },
  ]

  return (
    <section id="contact" className="py-20 md:py-28 bg-white" ref={ref}>
      {mounted && (
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-10 md:mb-14"
        >
          <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase mb-3">Get In Touch</p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.1] max-w-xl">
              Contact Us
            </h2>
            <p className="text-muted-foreground text-sm md:text-base max-w-md">
              Have questions or need a quote? Reach out to our team and we'll get back to you as soon as possible.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Left — Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-4"
          >
            {contactInfo.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-5 rounded-2xl bg-muted/40 border border-border/50"
              >
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <div className="text-primary">{item.icon}</div>
                </div>
                <div>
                  <h4 className="text-sm font-semibold mb-1">{item.title}</h4>
                  {item.title === "Phone" ? (
                    <div className="flex flex-col gap-0.5">
                      <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground text-sm hover:text-primary transition-colors"
                      >
                        +260 976789125
                      </a>
                      <a
                        href={whatsappLinkAlt}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground text-sm hover:text-primary transition-colors"
                      >
                        +255 740688688
                      </a>
                      <p className="text-xs text-muted-foreground/70 mt-0.5">Chat with us on WhatsApp</p>
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-sm">{item.details}</p>
                  )}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="bg-muted/30 p-6 md:p-8 rounded-2xl border border-border/50 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Your Name
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="rounded-xl bg-white border-border/50 h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Your Email
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="rounded-xl bg-white border-border/50 h-11"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject" className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Subject
                </Label>
                <Input
                  id="subject"
                  name="subject"
                  placeholder="How can we help you?"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="rounded-xl bg-white border-border/50 h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message" className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Message
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Your message here..."
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="rounded-xl bg-white border-border/50 resize-none"
                />
              </div>
              <Button type="submit" size="lg" className="w-full text-sm font-semibold" disabled={sending}>
                {sending ? "Sending..." : <>Send Message <Send className="ml-2 h-4 w-4" /></>}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
      )}
    </section>
  )
}
