"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import {
  Calendar,
  User,
  Mail,
  Phone,
  MapPin,
  Building,
  CreditCard,
  FileText,
  CheckCircle,
  AlertCircle,
} from "lucide-react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { useToast } from "@/hooks/use-toast"
import { postForm, FormsApiError } from "@/lib/forms-api"

const trainingPrograms = [
  { id: "women-in-stem", name: "Women in STEM Conference", price: 299, duration: "2 Days" },
  { id: "power-systems", name: "Power Systems Workshop", price: 899, duration: "5 Days" },
  { id: "fidic-workshops", name: "FIDIC Workshops", price: 699, duration: "3 Days" },
  { id: "lightning-protection", name: "Lightning Protection", price: 449, duration: "2 Days" },
  { id: "water-conservation", name: "Water Scarcity and Conservation Workshop", price: 599, duration: "4 Days" },
]

const upcomingSessions = {
  "women-in-stem": [
    { date: "March 15-16, 2024", location: "Lusaka, Zambia" },
    { date: "June 20-21, 2024", location: "Harare, Zimbabwe" },
  ],
  "power-systems": [
    { date: "April 8-12, 2024", location: "Lusaka, Zambia" },
    { date: "July 15-19, 2024", location: "Cape Town, South Africa" },
  ],
  "fidic-workshops": [
    { date: "May 6-8, 2024", location: "Lusaka, Zambia" },
    { date: "August 12-14, 2024", location: "Accra, Ghana" },
  ],
  "lightning-protection": [
    { date: "March 25-26, 2024", location: "Lusaka, Zambia" },
    { date: "June 10-11, 2024", location: "Kampala, Uganda" },
  ],
  "water-conservation": [
    { date: "May 20-23, 2024", location: "Gaborone, Botswana" },
    { date: "August 26-29, 2024", location: "Lusaka, Zambia" },
  ],
}

export default function TrainingRegistrationPage() {
  const whatsappMessage = "Hello DTL International, I need support with training registration."
  const whatsappLink = `https://wa.me/260976789125?text=${encodeURIComponent(whatsappMessage)}`
  const whatsappLinkAlt = `https://wa.me/255740688688?text=${encodeURIComponent(whatsappMessage)}`

  const [selectedProgram, setSelectedProgram] = useState("")
  const [selectedSession, setSelectedSession] = useState("")
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    position: "",
    address: "",
    city: "",
    country: "",
    experience: "",
    dietaryRequirements: "",
    specialNeeds: "",
    paymentMethod: "",
    agreeTerms: false,
    marketingConsent: false,
  })
  const { toast } = useToast()
  const [submitting, setSubmitting] = useState(false)

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!selectedProgram || !selectedSession || !formData.agreeTerms) {
      toast({
        title: "Registration Incomplete",
        description: "Please fill in all required fields and accept the terms and conditions.",
        variant: "destructive",
      })
      return
    }

    setSubmitting(true)
    try {
      await postForm("/forms/training", {
        programId: selectedProgram,
        session: selectedSession,
        ...formData,
      })
      toast({
        title: "Registration Submitted!",
        description: "We'll contact you within 24 hours to confirm your registration and payment details.",
      })
      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        company: "",
        position: "",
        address: "",
        city: "",
        country: "",
        experience: "",
        dietaryRequirements: "",
        specialNeeds: "",
        paymentMethod: "",
        agreeTerms: false,
        marketingConsent: false,
      })
      setSelectedProgram("")
      setSelectedSession("")
    } catch (err) {
      toast({
        title: "Submission failed",
        description:
          err instanceof FormsApiError ? err.message : "Please try again or contact training@dtlinternational.co.za.",
        variant: "destructive",
      })
    } finally {
      setSubmitting(false)
    }
  }

  const selectedProgramData = trainingPrograms.find((p) => p.id === selectedProgram)
  const availableSessions = selectedProgram
    ? upcomingSessions[selectedProgram as keyof typeof upcomingSessions] || []
    : []

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/images/logistics-team.jpg" alt="Training Registration" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a]/90 via-[#0f172a]/80 to-[#0f172a]/70" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center text-white">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 tracking-tight leading-[1.1]">Training Registration</h1>
          <p className="text-xl mb-6 max-w-2xl mx-auto text-white/70">
            Register for our professional training programs and advance your career
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Registration Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Program Selection */}
              <Card className="rounded-2xl border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Calendar className="mr-2 h-5 w-5 text-primary" />
                    Select Training Program
                  </CardTitle>
                  <CardDescription>Choose the program you'd like to attend</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="program">Training Program *</Label>
                    <Select value={selectedProgram} onValueChange={setSelectedProgram}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a training program" />
                      </SelectTrigger>
                      <SelectContent>
                        {trainingPrograms.map((program) => (
                          <SelectItem key={program.id} value={program.id}>
                            {program.name} - ${program.price} ({program.duration})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {selectedProgram && (
                    <div>
                      <Label htmlFor="session">Select Session *</Label>
                      <Select value={selectedSession} onValueChange={setSelectedSession}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a session date" />
                        </SelectTrigger>
                        <SelectContent>
                          {availableSessions.map((session, index) => (
                            <SelectItem key={index} value={`${session.date}-${session.location}`}>
                              {session.date} - {session.location}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Personal Information */}
              <Card className="rounded-2xl border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <User className="mr-2 h-5 w-5 text-primary" />
                    Personal Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e) => handleInputChange("firstName", e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) => handleInputChange("lastName", e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Professional Information */}
              <Card className="rounded-2xl border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Building className="mr-2 h-5 w-5 text-primary" />
                    Professional Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="company">Company/Organization</Label>
                      <Input
                        id="company"
                        value={formData.company}
                        onChange={(e) => handleInputChange("company", e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="position">Job Title/Position</Label>
                      <Input
                        id="position"
                        value={formData.position}
                        onChange={(e) => handleInputChange("position", e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="experience">Years of Experience</Label>
                    <Select
                      value={formData.experience}
                      onValueChange={(value) => handleInputChange("experience", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select your experience level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0-2">0-2 years</SelectItem>
                        <SelectItem value="3-5">3-5 years</SelectItem>
                        <SelectItem value="6-10">6-10 years</SelectItem>
                        <SelectItem value="10+">10+ years</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* Address Information */}
              <Card className="rounded-2xl border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MapPin className="mr-2 h-5 w-5 text-primary" />
                    Address Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="address">Street Address</Label>
                    <Input
                      id="address"
                      value={formData.address}
                      onChange={(e) => handleInputChange("address", e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        value={formData.city}
                        onChange={(e) => handleInputChange("city", e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="country">Country</Label>
                      <Input
                        id="country"
                        value={formData.country}
                        onChange={(e) => handleInputChange("country", e.target.value)}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Special Requirements */}
              <Card className="rounded-2xl border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FileText className="mr-2 h-5 w-5 text-primary" />
                    Special Requirements
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="dietary">Dietary Requirements</Label>
                    <Textarea
                      id="dietary"
                      placeholder="Please specify any dietary restrictions or preferences"
                      value={formData.dietaryRequirements}
                      onChange={(e) => handleInputChange("dietaryRequirements", e.target.value)}
                    />
                  </div>

                  <div>
                    <Label htmlFor="special">Special Needs/Accessibility</Label>
                    <Textarea
                      id="special"
                      placeholder="Please specify any accessibility requirements or special needs"
                      value={formData.specialNeeds}
                      onChange={(e) => handleInputChange("specialNeeds", e.target.value)}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Payment Method */}
              <Card className="rounded-2xl border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CreditCard className="mr-2 h-5 w-5 text-primary" />
                    Payment Method
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup
                    value={formData.paymentMethod}
                    onValueChange={(value) => handleInputChange("paymentMethod", value)}
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="bank-transfer" id="bank-transfer" />
                      <Label htmlFor="bank-transfer">Bank Transfer</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="credit-card" id="credit-card" />
                      <Label htmlFor="credit-card">Credit Card</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="company-invoice" id="company-invoice" />
                      <Label htmlFor="company-invoice">Company Invoice</Label>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>

              {/* Terms and Conditions */}
              <Card className="rounded-2xl border-border/50">
                <CardContent className="pt-6 space-y-4">
                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="terms"
                      checked={formData.agreeTerms}
                      onCheckedChange={(checked) => handleInputChange("agreeTerms", checked as boolean)}
                    />
                    <Label htmlFor="terms" className="text-sm leading-relaxed">
                      I agree to the{" "}
                      <a href="#" className="text-primary hover:underline">
                        Terms and Conditions
                      </a>{" "}
                      and
                      <a href="#" className="text-primary hover:underline ml-1">
                        Privacy Policy
                      </a>{" "}
                      *
                    </Label>
                  </div>

                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="marketing"
                      checked={formData.marketingConsent}
                      onCheckedChange={(checked) => handleInputChange("marketingConsent", checked as boolean)}
                    />
                    <Label htmlFor="marketing" className="text-sm leading-relaxed">
                      I would like to receive updates about future training programs and events
                    </Label>
                  </div>
                </CardContent>
              </Card>

              <Button type="submit" size="lg" className="w-full" disabled={submitting}>
                <CheckCircle className="mr-2 h-5 w-5" />
                {submitting ? "Submitting..." : "Submit Registration"}
              </Button>
            </form>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Registration Summary */}
            {selectedProgramData && (
              <Card className="rounded-2xl border-border/50">
                <CardHeader>
                  <CardTitle>Registration Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-semibold">{selectedProgramData.name}</h3>
                    <p className="text-sm text-muted-foreground">{selectedProgramData.duration}</p>
                  </div>

                  {selectedSession && (
                    <div>
                      <h4 className="font-medium">Selected Session:</h4>
                      <p className="text-sm text-muted-foreground">{selectedSession}</p>
                    </div>
                  )}

                  <Separator />

                  <div className="flex justify-between items-center">
                    <span className="font-semibold">Total Cost:</span>
                    <span className="text-2xl font-bold text-primary">${selectedProgramData.price}</span>
                  </div>

                  <div className="bg-primary/10 p-4 rounded-2xl">
                    <div className="flex items-start">
                      <AlertCircle className="h-5 w-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                      <div className="text-sm">
                        <p className="font-medium text-foreground">Early Bird Discount Available</p>
                        <p className="text-muted-foreground">Register 30 days in advance and save 15%</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Contact Information */}
            <Card className="rounded-2xl border-border/50">
              <CardHeader>
                <CardTitle>Need Assistance?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start">
                  <Phone className="mr-3 h-4 w-4 text-primary" />
                  <div className="flex flex-col">
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm hover:text-primary transition-colors"
                    >
                      +260 976789125
                    </a>
                    <a
                      href={whatsappLinkAlt}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm hover:text-primary transition-colors"
                    >
                      +255 740688688
                    </a>
                    <span className="text-xs text-muted-foreground">Open WhatsApp chat with a prefilled message.</span>
                  </div>
                </div>
                <div className="flex items-center">
                  <Mail className="mr-3 h-4 w-4 text-primary" />
                  <span className="text-sm">training@dtlinternational.co.za</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="mr-3 h-4 w-4 text-primary" />
                  <span className="text-sm">Lusaka, Zambia</span>
                </div>
              </CardContent>
            </Card>

            {/* What's Included */}
            <Card className="rounded-2xl border-border/50">
              <CardHeader>
                <CardTitle>What's Included</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    Training materials and resources
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    Certificate of completion
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    Lunch and refreshments
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    Networking opportunities
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    Post-training support
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
