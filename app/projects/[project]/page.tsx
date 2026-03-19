import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import Image from "next/image"
import { Calendar, MapPin, ArrowRight, CheckCircle2, Building, Users, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { notFound } from "next/navigation"

// Define project data
const projectsData = {
  "mining-equipment": {
    title: "Mining Equipment Transport",
    description:
      "Successfully transported heavy mining equipment to a remote location in the Democratic Republic of Congo, overcoming significant logistical challenges.",
    fullDescription:
      "This complex project involved the transportation of critical mining equipment weighing over 200 tons to a remote mining site in the Democratic Republic of Congo. The project required careful planning and coordination across multiple transport modes, including sea freight, specialized road transport, and final installation. Our team navigated challenging terrain, limited infrastructure, and complex customs procedures to deliver the equipment safely and on schedule. The successful completion of this project enabled our client to begin their mining operations on time, avoiding costly delays in their production timeline.",
    challenge:
      "The primary challenges included the remote location with limited road infrastructure, the oversized and heavy nature of the equipment, complex customs requirements in the DRC, and the need for precise coordination across multiple transport modes and borders.",
    solution:
      "Our team developed a comprehensive logistics plan that included detailed route surveys, specialized heavy-lift equipment, custom-built temporary bridges for river crossings, and coordination with local authorities for permits and escorts. We established a dedicated project team that maintained constant communication with all stakeholders throughout the project lifecycle.",
    results: [
      "Successfully delivered all equipment to the remote site within the scheduled timeframe",
      "Zero safety incidents or equipment damage during the entire transport operation",
      "Effective customs clearance that avoided potential delays at border crossings",
      "Client was able to begin mining operations on schedule, avoiding production delays",
    ],
    image: "https://images.unsplash.com/photo-1626455613744-39c3e6ec4e7e?auto=format&fit=crop&q=80&w=1920",
    gallery: [
      "https://images.unsplash.com/photo-1504432842672-1a79f78e4084?auto=format&fit=crop&q=80&w=1920",
      "https://images.unsplash.com/photo-1566041510639-8d95a2490bfb?auto=format&fit=crop&q=80&w=1920",
      "https://images.unsplash.com/photo-1530777780045-c4fb9a9add8b?auto=format&fit=crop&q=80&w=1920",
    ],
    category: "Heavy Lift",
    location: "Democratic Republic of Congo",
    date: "January 2023",
    client: "Major Mining Corporation",
    duration: "3 months",
    team: "12 logistics specialists",
    services: ["Project Cargo", "Heavy Lift", "Customs Clearing", "Transport Solutions"],
  },
  pharmaceutical: {
    title: "Pharmaceutical Supply Chain",
    description:
      "Established a temperature-controlled supply chain for pharmaceutical products across multiple African countries, ensuring product integrity and timely delivery.",
    fullDescription:
      "This project involved designing and implementing a comprehensive temperature-controlled supply chain for sensitive pharmaceutical products across five African countries. The client, a leading pharmaceutical manufacturer, needed to ensure product integrity throughout the distribution process while meeting strict regulatory requirements. Our team developed a seamless cold chain solution that included specialized warehousing, temperature-controlled vehicles, real-time monitoring systems, and detailed contingency planning. The result was a reliable and compliant pharmaceutical distribution network that maintained product quality from manufacturing to end-user delivery.",
    challenge:
      "Maintaining strict temperature control across diverse climatic conditions, ensuring regulatory compliance in multiple countries, establishing reliable distribution in areas with limited infrastructure, and implementing real-time monitoring across the entire supply chain.",
    solution:
      "We deployed a network of temperature-controlled warehouses at strategic locations, utilized specialized refrigerated vehicles with backup power systems, implemented advanced IoT monitoring technology for real-time temperature tracking, and established comprehensive standard operating procedures for handling, storage, and distribution.",
    results: [
      "Achieved 99.8% temperature compliance across the entire supply chain",
      "Reduced product loss due to temperature excursions by 97%",
      "Successfully passed all regulatory inspections in all five countries",
      "Decreased delivery times by 35% while maintaining product integrity",
    ],
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&q=80&w=1920",
    gallery: [
      "https://images.unsplash.com/photo-1581093458791-9d09da56c5d5?auto=format&fit=crop&q=80&w=1920",
      "https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?auto=format&fit=crop&q=80&w=1920",
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1920",
    ],
    category: "Supply Chain",
    location: "Multiple Countries",
    date: "March 2023",
    client: "Leading Pharmaceutical Manufacturer",
    duration: "6 months",
    team: "15 supply chain specialists",
    services: ["Supply Chain Management", "Warehousing", "Transport Solutions", "International Freight Forwarding"],
  },
  "solar-panels": {
    title: "Solar Panel Distribution",
    description:
      "Coordinated the import, warehousing, and distribution of solar panels for a major renewable energy project in Tanzania.",
    fullDescription:
      "This project involved managing the logistics for a large-scale solar energy installation in Tanzania. Our team coordinated the import of over 10,000 solar panels and associated equipment from manufacturers in Asia and Europe, established secure warehousing facilities, and managed the distribution to multiple installation sites across the country. The project required careful handling of fragile solar panels, precise inventory management, and coordinated delivery schedules to align with the installation teams' progress. Our comprehensive logistics solution enabled the client to complete their renewable energy project on schedule, bringing sustainable power to numerous communities.",
    challenge:
      "Coordinating shipments from multiple international suppliers, ensuring safe handling of fragile solar equipment, managing inventory across multiple warehouses and installation sites, and navigating complex import regulations for renewable energy equipment.",
    solution:
      "We established a centralized project management office to coordinate all logistics activities, implemented specialized handling procedures for fragile solar panels, developed a custom inventory management system for real-time tracking, and worked closely with customs authorities to streamline the import process for renewable energy equipment.",
    results: [
      "Successfully imported and distributed over 10,000 solar panels with less than 0.1% damage rate",
      "Maintained 100% inventory accuracy across multiple warehouses and installation sites",
      "Reduced import clearance times by 40% through proactive customs management",
      "Enabled on-time completion of the solar installation project, bringing renewable energy to rural communities",
    ],
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=1920",
    gallery: [
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=1920",
      "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&q=80&w=1920",
      "https://images.unsplash.com/photo-1559302995-f1d7e5f67f3b?auto=format&fit=crop&q=80&w=1920",
    ],
    category: "Distribution",
    location: "Tanzania",
    date: "May 2023",
    client: "Renewable Energy Developer",
    duration: "4 months",
    team: "10 logistics specialists",
    services: ["International Freight Forwarding", "Warehousing", "Distribution", "Customs Clearing"],
  },
  agricultural: {
    title: "Agricultural Equipment Import",
    description:
      "Managed the customs clearance and transport of agricultural machinery for a large-scale farming initiative in Zambia.",
    fullDescription:
      "This project involved the import and delivery of specialized agricultural equipment for a major farming initiative aimed at increasing food production in Zambia. Our team managed the entire logistics process, from coordinating with international suppliers to handling customs clearance and delivering the equipment to multiple rural farming locations. The project included tractors, harvesters, irrigation systems, and other specialized farming equipment from suppliers in Europe, Asia, and North America. Our efficient handling of the logistics enabled the farming initiative to begin operations on schedule, contributing to improved agricultural productivity in the region.",
    challenge:
      "Coordinating shipments of diverse equipment from multiple global suppliers, navigating complex agricultural import regulations, arranging specialized transport for oversized machinery, and ensuring timely delivery to remote farming locations.",
    solution:
      "We established a dedicated import coordination team, developed relationships with agricultural regulatory authorities to streamline approvals, utilized specialized transport equipment for oversized machinery, and implemented a phased delivery schedule aligned with the farm development timeline.",
    results: [
      "Successfully imported and delivered over 50 pieces of specialized agricultural equipment",
      "Reduced import duties through proper classification and agricultural incentive programs",
      "Achieved on-time delivery to all farming locations despite challenging rural conditions",
      "Enabled the farming initiative to begin operations as scheduled, supporting food security goals",
    ],
    image: "https://images.unsplash.com/photo-1592982537447-7440770faae9?auto=format&fit=crop&q=80&w=1920",
    gallery: [
      "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1920",
      "https://images.unsplash.com/photo-1570333269870-7677ad096664?auto=format&fit=crop&q=80&w=1920",
      "https://images.unsplash.com/photo-1591696331111-ef9586a5b17a?auto=format&fit=crop&q=80&w=1920",
    ],
    category: "Customs & Transport",
    location: "Zambia",
    date: "July 2023",
    client: "Agricultural Development Corporation",
    duration: "3 months",
    team: "8 logistics specialists",
    services: ["Customs Clearing", "Transport Solutions", "International Freight Forwarding"],
  },
  "retail-network": {
    title: "Retail Distribution Network",
    description:
      "Developed and implemented an efficient distribution network for a major retail chain expanding across Southern Africa.",
    fullDescription:
      "This project involved designing and implementing a comprehensive distribution network for a major retail chain expanding its operations across multiple countries in Southern Africa. Our team conducted detailed market analyses, identified optimal warehouse locations, established efficient transportation routes, and implemented inventory management systems to support the client's rapid expansion strategy. The project required coordination with local partners, navigation of diverse regulatory environments, and integration of technology solutions to provide end-to-end visibility across the supply chain. The resulting distribution network enabled the client to achieve their ambitious growth targets while maintaining product availability and controlling logistics costs.",
    challenge:
      "Creating a scalable distribution network across diverse markets with varying infrastructure quality, establishing consistent service levels across multiple countries, managing inventory effectively to prevent stockouts while minimizing holding costs, and navigating different regulatory requirements in each market.",
    solution:
      "We developed a hub-and-spoke distribution model with strategically located regional distribution centers, implemented a cloud-based inventory management system with predictive analytics capabilities, established partnerships with reliable local transportation providers, and created standardized operating procedures adaptable to local conditions.",
    results: [
      "Reduced average delivery time from distribution centers to retail stores by 42%",
      "Decreased overall logistics costs by 28% through network optimization",
      "Improved inventory accuracy to 99.7% across all distribution centers",
      "Enabled successful expansion into 5 new markets within 12 months",
    ],
    image: "https://images.unsplash.com/photo-1586528116493-ce4c9c05ddbe?auto=format&fit=crop&q=80&w=1920",
    gallery: [
      "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=1920",
      "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&q=80&w=1920",
      "https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&q=80&w=1920",
    ],
    category: "Distribution Network",
    location: "Southern Africa",
    date: "September 2023",
    client: "Major Retail Corporation",
    duration: "9 months",
    team: "18 logistics specialists",
    services: ["Supply Chain Management", "Warehousing", "Transport Solutions", "Distribution"],
  },
  "oil-equipment": {
    title: "Oil & Gas Equipment Transport",
    description:
      "Coordinated the multi-modal transport of specialized oil and gas equipment to an offshore drilling site in Angola.",
    fullDescription:
      "This project involved the complex logistics of transporting specialized oil and gas equipment from multiple global suppliers to an offshore drilling site in Angola. Our team managed the entire process, including international freight forwarding, customs clearance, port handling, and specialized offshore transport. The project required precise coordination of multiple shipments to ensure all components arrived in the correct sequence to support the drilling operation timeline. Our expertise in handling oversized and high-value equipment, combined with our knowledge of offshore logistics, enabled the successful delivery of all equipment without delays or damage, allowing the drilling operation to commence as scheduled.",
    challenge:
      "Coordinating multiple shipments from different global origins to arrive in the correct sequence, managing the complex customs requirements for oil and gas equipment in Angola, arranging specialized offshore transport with limited availability, and ensuring compliance with strict safety and environmental regulations for offshore operations.",
    solution:
      "We established a dedicated project management team with oil and gas industry expertise, developed a detailed master logistics plan with critical path analysis, secured specialized vessels and equipment well in advance, implemented real-time tracking for all shipments, and worked closely with Angolan authorities to streamline customs procedures for the project.",
    results: [
      "Successfully delivered all equipment to the offshore site according to the required sequence",
      "Achieved zero safety incidents or environmental issues throughout the project",
      "Reduced overall logistics costs by 15% through efficient consolidation and routing",
      "Enabled the drilling operation to commence on schedule, avoiding costly standby charges",
    ],
    image: "https://images.unsplash.com/photo-1518544866330-3b71bed2d1c9?auto=format&fit=crop&q=80&w=1920",
    gallery: [
      "https://images.unsplash.com/photo-1626455613744-39c3e6ec4e7e?auto=format&fit=crop&q=80&w=1920",
      "https://images.unsplash.com/photo-1504432842672-1a79f78e4084?auto=format&fit=crop&q=80&w=1920",
      "https://images.unsplash.com/photo-1577396682757-8cb5798c1f55?auto=format&fit=crop&q=80&w=1920",
    ],
    category: "Project Cargo",
    location: "Angola",
    date: "November 2023",
    client: "International Oil & Gas Company",
    duration: "5 months",
    team: "14 logistics specialists",
    services: ["Project Cargo", "International Freight Forwarding", "Customs Clearing", "Transport Solutions"],
  },
}

export default function ProjectDetailPage({ params }: { params: { project: string } }) {
  const { project } = params
  const projectData = projectsData[project as keyof typeof projectsData]

  // If project doesn't exist, return 404
  if (!projectData) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-28 md:pt-36 pb-16 md:pb-24">
        <div className="absolute inset-0 z-0">
          <Image src={projectData.image || "/placeholder.svg"} alt={projectData.title} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a]/90 via-[#0f172a]/80 to-[#0f172a]/70" />
        </div>
        <div className="container mx-auto px-4 lg:px-6 relative z-10">
          <div className="max-w-3xl mx-auto">
            <div className="inline-block bg-primary text-primary-foreground text-xs font-semibold tracking-[0.2em] uppercase px-5 py-2 rounded-full mb-5">
              {projectData.category}
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 tracking-tight leading-[1.1] text-white">{projectData.title}</h1>
            <div className="flex flex-wrap items-center text-white/60 mb-6 gap-4">
              <div className="flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-primary" />
                <span className="text-white/70">{projectData.date}</span>
              </div>
              <div className="flex items-center">
                <MapPin className="h-5 w-5 mr-2 text-primary" />
                <span className="text-white/70">{projectData.location}</span>
              </div>
              <div className="flex items-center">
                <Building className="h-5 w-5 mr-2 text-primary" />
                <span className="text-white/70">{projectData.client}</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-5 w-5 mr-2 text-primary" />
                <span className="text-white/70">{projectData.duration}</span>
              </div>
              <div className="flex items-center">
                <Users className="h-5 w-5 mr-2 text-primary" />
                <span className="text-white/70">{projectData.team}</span>
              </div>
            </div>
            <p className="text-xl text-white/80">{projectData.description}</p>
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase mb-3">Case Study</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 tracking-tight leading-[1.1]">Project Overview</h2>
              <p className="text-muted-foreground mb-8">{projectData.fullDescription}</p>

              <h3 className="text-2xl font-semibold mb-4">The Challenge</h3>
              <p className="text-muted-foreground mb-8">{projectData.challenge}</p>

              <h3 className="text-2xl font-semibold mb-4">Our Solution</h3>
              <p className="text-muted-foreground mb-8">{projectData.solution}</p>

              <h3 className="text-2xl font-semibold mb-4">Results</h3>
              <ul className="space-y-3 mb-8">
                {projectData.results.map((result, idx) => (
                  <li key={idx} className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-3 flex-shrink-0 mt-0.5" />
                    <span>{result}</span>
                  </li>
                ))}
              </ul>

              <h3 className="text-2xl font-semibold mb-4">Services Utilized</h3>
              <div className="flex flex-wrap gap-2 mb-8">
                {projectData.services.map((service, idx) => (
                  <Link key={idx} href={`/services/${service.toLowerCase().replace(/\s+/g, "-")}`}>
                    <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium hover:bg-primary/20 transition-colors">
                      {service}
                    </div>
                  </Link>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <Link href="/contact">
                  <Button size="lg" className="bg-primary hover:bg-primary/90">
                    Discuss Your Project
                  </Button>
                </Link>
                <Link href="/projects">
                  <Button size="lg" variant="outline">
                    View All Projects
                  </Button>
                </Link>
              </div>
            </div>

            <div className="space-y-6">
              <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src={projectData.image || "/placeholder.svg"}
                  alt={projectData.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-6">
                {projectData.gallery.map((image, idx) => (
                  <div key={idx} className="relative h-[200px] rounded-2xl overflow-hidden shadow-xl">
                    <Image
                      src={image || "/placeholder.svg"}
                      alt={`${projectData.title} - Gallery Image ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      <section className="py-20 md:py-28 bg-[#0f172a]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase mb-3">More Projects</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.1]">Related Projects</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Object.entries(projectsData)
              .filter(([key]) => key !== project)
              .slice(0, 3)
              .map(([key, relatedProject]) => (
                <div key={key} className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10">
                  <div className="relative h-48">
                    <Image
                      src={relatedProject.image || "/placeholder.svg"}
                      alt={relatedProject.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                      {relatedProject.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-3 text-white">{relatedProject.title}</h3>
                    <div className="flex items-center text-white/50 mb-4 text-sm">
                      <Calendar className="h-4 w-4 mr-2" />
                      <span className="mr-4">{relatedProject.date}</span>
                      <MapPin className="h-4 w-4 mr-2" />
                      <span>{relatedProject.location}</span>
                    </div>
                    <p className="text-white/60 mb-4 line-clamp-2">{relatedProject.description}</p>
                    <Link href={`/projects/${key}`}>
                      <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10">
                        View Project Details <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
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
