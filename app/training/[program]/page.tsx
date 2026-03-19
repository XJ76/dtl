import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Calendar,
  Clock,
  Award,
  CheckCircle,
  ArrowLeft,
  Download,
  MapPin,
  Phone,
  Mail,
  BookOpen,
  Target,
  User,
} from "lucide-react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

const trainingPrograms = {
  "women-in-stem": {
    title: "Women in STEM Conference",
    description:
      "Empowering women in Science, Technology, Engineering, and Mathematics through networking, mentorship, and skill development.",
    duration: "2 Days",
    level: "All Levels",
    category: "Conference",
    price: "$299",
    image: "/images/logistics-team.jpg",
    objectives: [
      "Build professional networks within STEM fields",
      "Develop leadership and communication skills",
      "Learn about career advancement opportunities",
      "Participate in mentorship programs",
      "Explore emerging technologies and innovations",
    ],
    curriculum: [
      {
        day: "Day 1",
        topics: [
          "Opening Keynote: Women Leading Innovation",
          "Panel Discussion: Breaking Barriers in STEM",
          "Workshop: Leadership Skills for Women",
          "Networking Lunch",
          "Technical Sessions: Emerging Technologies",
          "Mentorship Speed Networking",
        ],
      },
      {
        day: "Day 2",
        topics: [
          "Workshop: Entrepreneurship in STEM",
          "Case Studies: Successful Women in Technology",
          "Skills Development: Project Management",
          "Career Fair and Exhibitions",
          "Closing Ceremony and Awards",
          "Alumni Network Registration",
        ],
      },
    ],
    prerequisites: "Open to all women in STEM fields or those interested in pursuing STEM careers",
    certification: "Certificate of Participation and Professional Development Credits",
    nextSessions: [
      { date: "March 15-16, 2024", location: "Lusaka, Zambia", status: "Available" },
      { date: "June 20-21, 2024", location: "Harare, Zimbabwe", status: "Early Bird" },
      { date: "September 10-11, 2024", location: "Nairobi, Kenya", status: "Planning" },
    ],
  },
  "power-systems": {
    title: "Power Systems Workshop",
    description:
      "Comprehensive training on electrical power systems, grid management, and energy distribution technologies.",
    duration: "5 Days",
    level: "Intermediate",
    category: "Technical Workshop",
    price: "$899",
    image: "/images/warehouse-interior.jpg",
    objectives: [
      "Understand power system fundamentals and components",
      "Learn grid management and control systems",
      "Master load flow analysis and fault calculations",
      "Explore renewable energy integration",
      "Develop skills in power system protection",
    ],
    curriculum: [
      {
        day: "Day 1-2",
        topics: [
          "Power System Fundamentals",
          "Generation, Transmission, and Distribution",
          "Load Flow Analysis",
          "Power System Components",
          "Hands-on Laboratory Sessions",
        ],
      },
      {
        day: "Day 3-4",
        topics: [
          "Grid Management and Control",
          "Protection Systems",
          "Fault Analysis and Calculations",
          "SCADA and Smart Grid Technologies",
          "Case Study Analysis",
        ],
      },
      {
        day: "Day 5",
        topics: [
          "Renewable Energy Integration",
          "Power Quality and Harmonics",
          "Economic Dispatch",
          "Final Project Presentations",
          "Certification Exam",
        ],
      },
    ],
    prerequisites: "Bachelor's degree in Electrical Engineering or equivalent experience",
    certification: "Professional Certificate in Power Systems Engineering",
    nextSessions: [
      { date: "April 8-12, 2024", location: "Lusaka, Zambia", status: "Available" },
      { date: "July 15-19, 2024", location: "Cape Town, South Africa", status: "Available" },
      { date: "October 21-25, 2024", location: "Lagos, Nigeria", status: "Planning" },
    ],
  },
  "fidic-workshops": {
    title: "FIDIC Workshops",
    description:
      "International Federation of Consulting Engineers contract management and project delivery methodologies.",
    duration: "3 Days",
    level: "Advanced",
    category: "Professional Development",
    price: "$699",
    image: "/images/logistics-control.jpg",
    objectives: [
      "Master FIDIC contract conditions and applications",
      "Understand risk allocation and management",
      "Learn dispute resolution mechanisms",
      "Develop contract administration skills",
      "Apply international best practices",
    ],
    curriculum: [
      {
        day: "Day 1",
        topics: [
          "Introduction to FIDIC Contracts",
          "Red Book, Yellow Book, Silver Book Overview",
          "Contract Structure and Key Clauses",
          "Risk Allocation Principles",
          "Case Study: Contract Selection",
        ],
      },
      {
        day: "Day 2",
        topics: [
          "Contract Administration",
          "Variations and Change Management",
          "Claims and Dispute Resolution",
          "Time and Cost Management",
          "Practical Exercises",
        ],
      },
      {
        day: "Day 3",
        topics: [
          "International Best Practices",
          "Multi-lateral Development Bank Requirements",
          "Contract Negotiation Strategies",
          "Final Assessment",
          "Certification Ceremony",
        ],
      },
    ],
    prerequisites: "5+ years experience in construction/engineering projects",
    certification: "FIDIC Certified Contract Administrator",
    nextSessions: [
      { date: "May 6-8, 2024", location: "Lusaka, Zambia", status: "Available" },
      { date: "August 12-14, 2024", location: "Accra, Ghana", status: "Early Bird" },
      { date: "November 18-20, 2024", location: "Dar es Salaam, Tanzania", status: "Planning" },
    ],
  },
  "lightning-protection": {
    title: "Lightning Protection",
    description:
      "Essential training on lightning protection systems, risk assessment, and safety protocols for infrastructure.",
    duration: "2 Days",
    level: "Intermediate",
    category: "Safety Training",
    price: "$449",
    image: "/images/warehouse.jpg",
    objectives: [
      "Understand lightning phenomena and risks",
      "Learn protection system design principles",
      "Master risk assessment methodologies",
      "Implement safety protocols and standards",
      "Conduct system inspections and maintenance",
    ],
    curriculum: [
      {
        day: "Day 1",
        topics: [
          "Lightning Physics and Characteristics",
          "Risk Assessment and Analysis",
          "Protection System Components",
          "Design Standards and Codes",
          "Site Survey and Assessment",
        ],
      },
      {
        day: "Day 2",
        topics: [
          "Installation Best Practices",
          "Testing and Commissioning",
          "Maintenance and Inspection",
          "Troubleshooting Common Issues",
          "Practical Field Exercise",
        ],
      },
    ],
    prerequisites: "Basic electrical knowledge and safety training",
    certification: "Lightning Protection Specialist Certificate",
    nextSessions: [
      { date: "March 25-26, 2024", location: "Lusaka, Zambia", status: "Available" },
      { date: "June 10-11, 2024", location: "Kampala, Uganda", status: "Available" },
      { date: "September 16-17, 2024", location: "Kigali, Rwanda", status: "Planning" },
    ],
  },
  "water-conservation": {
    title: "Water Scarcity and Conservation Workshop",
    description:
      "Currently running in Namibia - addressing water management challenges and sustainable conservation strategies.",
    duration: "4 Days",
    level: "All Levels",
    category: "Environmental",
    price: "$599",
    image: "/images/global-logistics.jpg",
    objectives: [
      "Understand water scarcity challenges in Africa",
      "Learn conservation technologies and methods",
      "Develop water management strategies",
      "Implement sustainable practices",
      "Create community engagement programs",
    ],
    curriculum: [
      {
        day: "Day 1-2",
        topics: [
          "Water Scarcity: Global and Regional Perspectives",
          "Climate Change Impact on Water Resources",
          "Water Conservation Technologies",
          "Rainwater Harvesting Systems",
          "Field Visit: Conservation Projects",
        ],
      },
      {
        day: "Day 3-4",
        topics: [
          "Water Management Strategies",
          "Community Engagement and Education",
          "Policy and Regulatory Frameworks",
          "Project Planning and Implementation",
          "Final Presentations and Action Plans",
        ],
      },
    ],
    prerequisites: "Interest in environmental sustainability and water management",
    certification: "Water Conservation Specialist Certificate",
    nextSessions: [
      { date: "Currently Running", location: "Windhoek, Namibia", status: "Active" },
      { date: "May 20-23, 2024", location: "Gaborone, Botswana", status: "Available" },
      { date: "August 26-29, 2024", location: "Lusaka, Zambia", status: "Planning" },
    ],
  },
}

export default function TrainingProgramPage({ params }: { params: { program: string } }) {
  const whatsappMessage = "Hello DTL International, I need details about this training program."
  const whatsappLink = `https://wa.me/260976789125?text=${encodeURIComponent(whatsappMessage)}`
  const whatsappLinkAlt = `https://wa.me/255740688688?text=${encodeURIComponent(whatsappMessage)}`
  const program = trainingPrograms[params.program as keyof typeof trainingPrograms]

  if (!program) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src={program.image || "/placeholder.svg"} alt={program.title} fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a]/90 via-[#0f172a]/80 to-[#0f172a]/70" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center text-white">
          <Link href="/training" className="inline-flex items-center text-white/80 hover:text-white mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Training Programs
          </Link>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 tracking-tight leading-[1.1]">{program.title}</h1>
          <p className="text-xl mb-6 max-w-3xl mx-auto text-white/70">{program.description}</p>
          <div className="flex flex-wrap justify-center gap-4 mb-6">
            <Badge className="bg-white/20 backdrop-blur-sm text-white text-lg px-4 py-2 rounded-full border-0">
              <Clock className="mr-2 h-4 w-4" />
              {program.duration}
            </Badge>
            <Badge className="bg-white/20 backdrop-blur-sm text-white text-lg px-4 py-2 rounded-full border-0">
              <Target className="mr-2 h-4 w-4" />
              {program.level}
            </Badge>
            <Badge className="bg-white/20 backdrop-blur-sm text-white text-lg px-4 py-2 rounded-full border-0">
              <BookOpen className="mr-2 h-4 w-4" />
              {program.category}
            </Badge>
          </div>
          <div className="text-3xl font-bold mb-6">{program.price}</div>
          <Button size="lg" className="bg-white text-primary hover:bg-white/90">
            <Calendar className="mr-2 h-5 w-5" />
            Register Now
          </Button>
        </div>
      </section>

      <div className="container mx-auto px-4 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Learning Objectives */}
            <Card className="rounded-2xl border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <Target className="mr-3 h-6 w-6 text-primary" />
                  Learning Objectives
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {program.objectives.map((objective, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="mr-3 h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>{objective}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Curriculum */}
            <Card className="rounded-2xl border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <BookOpen className="mr-3 h-6 w-6 text-primary" />
                  Course Curriculum
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {program.curriculum.map((section, index) => (
                    <div key={index}>
                      <h3 className="text-lg font-semibold mb-3 text-primary">{section.day}</h3>
                      <ul className="space-y-2 ml-4">
                        {section.topics.map((topic, topicIndex) => (
                          <li key={topicIndex} className="flex items-start">
                            <div className="w-2 h-2 bg-primary rounded-full mr-3 mt-2 flex-shrink-0" />
                            <span className="text-muted-foreground">{topic}</span>
                          </li>
                        ))}
                      </ul>
                      {index < program.curriculum.length - 1 && <Separator className="mt-4" />}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Prerequisites & Certification */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <User className="mr-2 h-5 w-5 text-primary" />
                    Prerequisites
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{program.prerequisites}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Award className="mr-2 h-5 w-5 text-primary" />
                    Certification
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{program.certification}</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Info */}
            <Card className="rounded-2xl border-border/50">
              <CardHeader>
                <CardTitle>Program Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Duration:</span>
                  <span className="font-semibold">{program.duration}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Level:</span>
                  <Badge variant="outline">{program.level}</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Category:</span>
                  <Badge variant="outline">{program.category}</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Price:</span>
                  <span className="text-2xl font-bold text-primary">{program.price}</span>
                </div>
                <Separator />
                <Button className="w-full" size="lg">
                  <Calendar className="mr-2 h-4 w-4" />
                  Register Now
                </Button>
                <Button variant="outline" className="w-full">
                  <Download className="mr-2 h-4 w-4" />
                  Download Brochure
                </Button>
              </CardContent>
            </Card>

            {/* Upcoming Sessions */}
            <Card className="rounded-2xl border-border/50">
              <CardHeader>
                <CardTitle>Upcoming Sessions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {program.nextSessions.map((session, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div className="text-sm font-semibold">{session.date}</div>
                        <Badge
                          variant={
                            session.status === "Available"
                              ? "default"
                              : session.status === "Early Bird"
                                ? "secondary"
                                : session.status === "Active"
                                  ? "destructive"
                                  : "outline"
                          }
                        >
                          {session.status}
                        </Badge>
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <MapPin className="mr-1 h-3 w-3" />
                        {session.location}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <Card className="rounded-2xl border-border/50">
              <CardHeader>
                <CardTitle>Need Help?</CardTitle>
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
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
