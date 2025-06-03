import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { ThemeToggle } from "@/components/theme-toggle"
import Image from "next/image"
import { Calendar, Users, Award, TrendingUp, CheckCircle2, Globe, Building2, BarChart3 } from "lucide-react"

export default function AboutPage() {
  const stats = [
    { icon: <Calendar className="h-6 w-6" />, value: "2015", label: "Established" },
    { icon: <Users className="h-6 w-6" />, value: "500+", label: "Clients Served" },
    { icon: <Award className="h-6 w-6" />, value: "100%", label: "Satisfaction" },
    { icon: <TrendingUp className="h-6 w-6" />, value: "24/7", label: "Support" },
  ]

  const milestones = [
    {
      year: "2015",
      title: "Company Founded",
      description: "DTL International was established with a vision to transform logistics across Sub-Saharan Africa.",
    },
    {
      year: "2017",
      title: "Regional Expansion",
      description: "Expanded operations to cover multiple countries in the region, establishing key partnerships.",
    },
    {
      year: "2019",
      title: "Technology Integration",
      description: "Implemented advanced tracking and logistics management systems for enhanced service delivery.",
    },
    {
      year: "2021",
      title: "Fleet Expansion",
      description: "Significantly expanded our transportation fleet and warehousing capabilities.",
    },
    {
      year: "2023",
      title: "Sustainability Initiative",
      description: "Launched comprehensive sustainability program to reduce environmental impact of operations.",
    },
  ]

  const values = [
    {
      icon: <CheckCircle2 className="h-8 w-8" />,
      title: "Integrity",
      description: "We conduct our business with the highest ethical standards and transparency.",
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Global Perspective",
      description: "We think globally while acting locally to provide the best logistics solutions.",
    },
    {
      icon: <Building2 className="h-8 w-8" />,
      title: "Reliability",
      description: "We deliver on our promises, ensuring consistent and dependable service.",
    },
    {
      icon: <BarChart3 className="h-8 w-8" />,
      title: "Excellence",
      description: "We strive for excellence in every aspect of our operations and service delivery.",
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <div className="fixed bottom-4 right-4 z-50">
        <ThemeToggle />
      </div>
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?auto=format&fit=crop&q=80&w=1920"
            alt="Global Logistics Network"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-background/80 dark:bg-background/90" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About DTL International</h1>
            <p className="text-xl text-muted-foreground">
              Your strategic logistics ally since 2015, providing comprehensive solutions across Sub-Saharan Africa.
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Company</h2>
              <p className="text-muted-foreground mb-6">
                DTL International has been a trusted logistics partner since 2015. We pride ourselves on being more than
                a service provider—we are your strategic logistics ally. With expertise spanning warehousing,
                international freight forwarding, customs clearing & consulting, transport solutions, and project cargo,
                we ensure that every shipment reaches its destination efficiently and safely.
              </p>
              <p className="text-muted-foreground mb-6">
                Our approach is guided by a commitment to excellence, reliability, and innovation. Whether it's managing
                complex project cargo or navigating the intricacies of international customs regulations, our dedicated
                team leverages cutting-edge technologies and an in-depth understanding of global logistics to deliver
                unmatched results.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-primary mb-2 flex justify-center">{stat.icon}</div>
                    <div className="text-3xl font-bold mb-1">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <div className="relative h-[300px] rounded-xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=1920"
                  alt="DTL International Team"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative h-[200px] rounded-xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1920"
                  alt="DTL International Meeting"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Core Values</h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
            <p className="text-muted-foreground">
              These principles guide our actions and decisions as we strive to be the leading logistics provider in
              Sub-Saharan Africa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-xl border border-border text-center hover:shadow-lg transition-shadow"
              >
                <div className="text-primary mb-4 flex justify-center">{value.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company History */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Journey</h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
            <p className="text-muted-foreground">
              From our humble beginnings to becoming a leading logistics provider, our journey has been defined by
              growth, innovation, and unwavering commitment to excellence.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary/20"></div>

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className="relative">
                  <div
                    className={`flex items-center ${index % 2 === 0 ? "flex-row-reverse" : "flex-row"} justify-center`}
                  >
                    <div className="w-1/2 px-8">
                      <div
                        className={`${
                          index % 2 === 0 ? "text-left" : "text-right"
                        } bg-card p-6 rounded-xl border border-border shadow-md`}
                      >
                        <h3 className="text-xl font-semibold mb-2">{milestone.title}</h3>
                        <p className="text-muted-foreground">{milestone.description}</p>
                      </div>
                    </div>
                    <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary text-white rounded-full w-12 h-12 flex items-center justify-center font-bold z-10">
                      {milestone.year}
                    </div>
                    <div className="w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
