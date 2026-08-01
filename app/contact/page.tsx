"use client"

import { useState, type FormEvent } from "react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import PageHero from "@/components/page-hero"
import Image from "next/image"
import { postForm, FormsApiError } from "@/lib/forms-api"
import { Phone, Mail, Clock, MapPin, Send, Building, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function ContactPage() {
  const whatsappMessage = "Hello DTL International, I would like assistance with your logistics services."
  const whatsappLink = `https://wa.me/260976789125?text=${encodeURIComponent(whatsappMessage)}`
  const whatsappLinkAlt = `https://wa.me/255740688688?text=${encodeURIComponent(whatsappMessage)}`

  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [company, setCompany] = useState("")
  const [service, setService] = useState("")
  const [message, setMessage] = useState("")
  const [sending, setSending] = useState(false)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSending(true)
    try {
      await postForm("/forms/contact", {
        firstName,
        lastName,
        email,
        phone,
        company,
        service,
        message,
      })
      setFirstName("")
      setLastName("")
      setEmail("")
      setPhone("")
      setCompany("")
      setService("")
      setMessage("")
      alert("Thank you for your message. We'll get back to you soon!")
    } catch (err) {
      alert(
        err instanceof FormsApiError
          ? err.message
          : "Something went wrong. Please try again or email info@dtlinternational.co.za."
      )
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
      icon: <Building className="h-5 w-5" />,
      title: "Headquarters",
      details: "DRC, Zimbabwe, and Zambia",
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <PageHero
        title="Get in Touch"
        description="Get in touch with our team to discuss your logistics needs or request a quote."
        image="https://images.unsplash.com/photo-1568992687947-868a62a9f521?auto=format&fit=crop&q=80&w=1920"
        imageAlt="Contact Background"
      />

      {/* Contact Information */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase mb-3">Contact</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.1]">How to Reach Us</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((item, index) => (
              <Card key={index} className="border border-border/50 rounded-2xl">
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <div className="bg-primary/10 p-4 rounded-2xl text-primary mb-4">{item.icon}</div>
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  {item.title === "Phone" ? (
                    <div className="flex flex-col items-center gap-1 text-center">
                      <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        +260 976789125
                      </a>
                      <a
                        href={whatsappLinkAlt}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        +255 740688688
                      </a>
                      <p className="text-xs text-muted-foreground">Chat with us on WhatsApp</p>
                    </div>
                  ) : (
                    <p className="text-muted-foreground">{item.details}</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase mb-3">Message Us</p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 tracking-tight leading-[1.1]">Send Us a Message</h2>
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      placeholder="John"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      placeholder="Doe"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      placeholder="+1 (555) 000-0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">Company</Label>
                  <Input
                    id="company"
                    placeholder="Your Company Name"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="service">Service of Interest</Label>
                  <Select value={service} onValueChange={setService}>
                    <SelectTrigger id="service">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="warehousing">Warehousing</SelectItem>
                      <SelectItem value="freight">International Freight Forwarding</SelectItem>
                      <SelectItem value="customs">Customs Clearing & Consulting</SelectItem>
                      <SelectItem value="transport">Transport Solutions</SelectItem>
                      <SelectItem value="project">Project Cargo</SelectItem>
                      <SelectItem value="supply">Supply Chain Management</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Please provide details about your logistics needs..."
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={sending}>
                  {sending ? "Sending..." : <>Send Message <Send className="ml-2 h-4 w-4" /></>}
                </Button>
              </form>
            </div>

            {/* Map and Office Info */}
            <div>
              <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase mb-3">Find Us</p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 tracking-tight leading-[1.1]">Our Location</h2>
              <div className="bg-card rounded-2xl overflow-hidden border border-border/50 mb-8">
                <div className="aspect-video relative">
                  <Image
                    src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1920"
                    alt="DTL International Location Map"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-primary text-white p-3 rounded-full">
                      <MapPin className="h-6 w-6" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-2xl border border-border/50 p-6 mb-8">
                <h3 className="text-xl font-semibold mb-4">Request a Quote</h3>
                <p className="text-muted-foreground mb-6">
                  Need a detailed quote for your logistics requirements? Fill out our comprehensive quote request form.
                </p>
                <Button className="w-full" variant="outline">
                  <FileText className="mr-2 h-4 w-4" /> Request Detailed Quote
                </Button>
              </div>

              <div className="bg-primary/10 rounded-2xl p-6">
                <h3 className="text-xl font-semibold mb-4">Emergency Contact</h3>
                <p className="text-muted-foreground mb-4">
                  For urgent logistics matters requiring immediate attention, please contact our 24/7 emergency response
                  team.
                </p>
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-primary mt-0.5" />
                  <div className="flex flex-col gap-1">
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold hover:text-primary transition-colors"
                    >
                      +260 976789125
                    </a>
                    <a
                      href={whatsappLinkAlt}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold hover:text-primary transition-colors"
                    >
                      +255 740688688
                    </a>
                    <p className="text-sm text-muted-foreground">Tap a number to start a WhatsApp chat.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Offices Section */}
      <section className="py-20 md:py-28 bg-[#0f172a]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase mb-3">Offices</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 tracking-tight leading-[1.1] text-white">Our Regional Offices</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                city: "Lubumbashi",
                country: "Democratic Republic of Congo",
                address: "1423, of mission Avenue, Lubumbashi, DRC",
                image: "https://images.unsplash.com/photo-1516496636080-14fb876e029d?auto=format&fit=crop&q=80&w=1288",
              },
              {
                city: "Bulawayo",
                country: "Zimbabwe",
                address: "18419, healthfield crescent, northend, bulawayo, Zimbabwe",
                image: "https://images.unsplash.com/photo-1577948000111-9c970dfe3743?auto=format&fit=crop&q=80&w=1288",
              },
              {
                city: "Kafue",
                country: "Zambia",
                address: "P2/10, estate road, Kafue, Lusaka province, Zambia",
                image: "https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?auto=format&fit=crop&q=80&w=1288",
              },
            ].map((office, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 h-full">
                <div className="relative h-48">
                  <Image src={office.image || "/placeholder.svg"} alt={office.city} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <h3 className="text-xl font-semibold text-white">{office.city}</h3>
                    <p className="text-white/80">{office.country}</p>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-start mb-4">
                    <MapPin className="h-5 w-5 mr-3 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-white/60 break-words leading-relaxed">{office.address}</p>
                  </div>
                  <div className="flex items-start mb-4">
                    <Phone className="h-5 w-5 mr-3 text-primary" />
                    <div className="flex flex-col">
                      <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/60 hover:text-primary transition-colors"
                      >
                        +260 976789125
                      </a>
                      <a
                        href={whatsappLinkAlt}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/60 hover:text-primary transition-colors"
                      >
                        +255 740688688
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Mail className="h-5 w-5 mr-3 text-primary" />
                    <p className="text-white/60">info@dtlinternational.co.za</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
