"use client"

import {
  Award,
  BookOpen,
  Building,
  Calendar,
  Droplets,
  GraduationCap,
  Lightbulb,
  MapPin,
  Phone,
  UserCheck,
  Users,
  Zap,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import Footer from '@/components/footer';
import Navbar from '@/components/navbar';
import { ScrollButton } from '@/components/scroll-button';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function TrainingPage() {
  const whatsappMessage = "Hello DTL International, I would like assistance with your training programs."
  const whatsappLink = `https://wa.me/260976789125?text=${encodeURIComponent(whatsappMessage)}`
  const whatsappLinkAlt = `https://wa.me/255740688688?text=${encodeURIComponent(whatsappMessage)}`

  const trainingPrograms = [
    {
      title: "Women in STEM Conference",
      description:
        "Empowering women in Science, Technology, Engineering, and Mathematics through networking, mentorship, and skill development.",
      icon: Users,
      category: "Conference",
      duration: "2 Days",
      level: "All Levels",
    },
    {
      title: "Power Systems Workshop",
      description:
        "Comprehensive training on electrical power systems, grid management, and energy distribution technologies.",
      icon: Zap,
      category: "Technical Workshop",
      duration: "5 Days",
      level: "Intermediate",
    },
    {
      title: "FIDIC Workshops",
      description:
        "International Federation of Consulting Engineers contract management and project delivery methodologies.",
      icon: Building,
      category: "Professional Development",
      duration: "3 Days",
      level: "Advanced",
    },
    {
      title: "Lightning Protection",
      description:
        "Essential training on lightning protection systems, risk assessment, and safety protocols for infrastructure.",
      icon: Lightbulb,
      category: "Safety Training",
      duration: "2 Days",
      level: "Intermediate",
    },
    {
      title: "Water Scarcity and Conservation Workshop",
      description:
        "Not yet running but scheduled to run for August - addressing water management challenges and sustainable conservation strategies.",
      icon: Droplets,
      category: "Environmental",
      duration: "4 Days",
      level: "All Levels",
      status: "Scheduled for August",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/logistics-team.jpg"
            alt="Training and Development"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a]/90 via-[#0f172a]/80 to-[#0f172a]/70" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center text-white">
          <div className="flex items-center justify-center mb-6">
            <GraduationCap className="h-16 w-16 mr-4" />
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.1]">DTL Training Department</h1>
          </div>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-white/70">
            Training and Conferencing - Empower yourself with our comprehensive training programs and cutting-edge
            conference facilities
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <ScrollButton
              targetId="programs"
              icon={Calendar}
              size="lg"
              className="bg-white text-primary hover:bg-white/90"
            >
              View Programs
            </ScrollButton>
            <ScrollButton
              targetId="contact"
              icon={Phone}
              size="lg"
              variant="outline"
              className="border-white text-primary hover:bg-white hover:text-primary"
            >
              Contact Training Team
            </ScrollButton>
          </div>
        </div>
      </section>

      {/* Training Programs Section */}
      <section id="programs" className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase mb-3">Programs</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 tracking-tight leading-[1.1]">Our Training Programs</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Designed to equip professionals with industry expertise and facilitate knowledge sharing across various
              sectors
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trainingPrograms.map((program, index) => {
              const IconComponent = program.icon
              const programSlug = program.title
                .toLowerCase()
                .replace(/\s+/g, "-")
                .replace(/&/g, "and")
                .replace(/[^a-z0-9-]/g, "")

              return (
                <Link key={index} href={`/training/${programSlug}`}>
                  <Card className="hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2 cursor-pointer h-full rounded-2xl border-border/50">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-primary/10 rounded-2xl">
                          <IconComponent className="h-8 w-8 text-primary" />
                        </div>
                        {program.status && (
                          <Badge variant="secondary" className="bg-green-100 text-green-800">
                            {program.status}
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-xl mb-2">{program.title}</CardTitle>
                      <CardDescription className="text-base">{program.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-muted-foreground">Category:</span>
                          <Badge variant="outline">{program.category}</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-muted-foreground">Duration:</span>
                          <span className="text-sm font-semibold">{program.duration}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-muted-foreground">Level:</span>
                          <span className="text-sm font-semibold">{program.level}</span>
                        </div>
                      </div>
                      <Separator className="my-4" />
                      <Button className="w-full" variant="outline">
                        <BookOpen className="mr-2 h-4 w-4" />
                        Learn More
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* HOD Training Section */}
      <section className="py-20 md:py-28 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase mb-3">Leadership</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 tracking-tight leading-[1.1]">Meet Our HOD Training</h2>
              <p className="text-xl text-muted-foreground">
                Leading our department in delivering high-quality training programs
              </p>
            </div>

            <Card className="overflow-hidden rounded-2xl border-border/50">
              <div className="md:flex">
                <div className="md:w-1/3 relative h-64 md:h-auto">
                  <Image
                    src="/images/ruth.jpg"
                    alt="Ruth Mutale - Head of Training Department"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
                </div>
                <div className="md:w-2/3 p-8">
                  <div className="flex items-center mb-4">
                    <UserCheck className="h-8 w-8 text-primary mr-3" />
                    <div>
                      <h3 className="text-2xl font-bold">Ruth Mutale</h3>
                      <p className="text-lg text-primary font-semibold">Head of Training Department</p>
                      <p className="text-md text-muted-foreground">DTL International</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    As a seasoned training professional, Ruth has spent 9 years honing her skills in designing and delivering impactful training programs. She currently leads the training department at DTL International, where she oversees the development and implementation of training initiatives.
                  </p>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    <span className="font-semibold">Experience:</span> 9 years in training and conferencing<br />
                    <span className="font-semibold">Expertise:</span> Training, conferencing, capacity building, and development
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-primary/10 text-primary">Training</Badge>
                    <Badge className="bg-primary/10 text-primary">Conferencing</Badge>
                    <Badge className="bg-primary/10 text-primary">Capacity Building</Badge>
                    <Badge className="bg-primary/10 text-primary">Development</Badge>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase mb-3">Get in Touch</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 tracking-tight leading-[1.1]">Contact Our Training Department</h2>
              <p className="text-xl text-muted-foreground">
                Ready to enhance your skills? Get in touch with our training team
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="p-8 rounded-2xl border-border/50">
                <CardHeader className="p-0 mb-6">
                  <CardTitle className="flex items-center text-2xl">
                    <MapPin className="h-6 w-6 text-primary mr-3" />
                    Training Office Location
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <p className="text-lg mb-4">
                    Our Training Department office is located in <strong>Zambia</strong>, where we coordinate and
                    deliver our comprehensive training programs.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <Phone className="h-5 w-5 text-primary mr-3" />
                      <div>
                        <p className="font-semibold">Training Department</p>
                        <div className="flex flex-col">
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
                          <p className="text-xs text-muted-foreground">Send us a WhatsApp message anytime.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="p-8 rounded-2xl border-border/50">
                <CardHeader className="p-0 mb-6">
                  <CardTitle className="flex items-center text-2xl">
                    <Award className="h-6 w-6 text-primary mr-3" />
                    Program Registration
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <p className="text-lg mb-6">
                    Ready to register for our training programs or need more information? Contact us today to discuss
                    your training needs.
                  </p>
                  <div className="space-y-4 flex flex-col">
                    <Link href="/training/register">
                      <Button className="w-full" size="lg">
                        <Calendar className="mr-2 h-5 w-5" />
                        Register for Training
                      </Button>
                    </Link>
                    <Link href="/quote">
                      <Button variant="outline" className="w-full" size="lg">
                        <BookOpen className="mr-2 h-5 w-5" />
                        Request Information
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
