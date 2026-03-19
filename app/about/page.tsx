import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import PageHero from "@/components/page-hero"
import Image from "next/image"
import { Calendar, Users, Award, TrendingUp, CheckCircle2, Globe, Building2, BarChart3 } from "lucide-react"

const strengths = [
  "Trusted logistics experience since 2015",
  "Professional and dependable service delivery",
  "Strong focus on efficiency and operational reliability",
  "Client-centred solutions tailored to business needs",
  "Commitment to long-term partnerships",
]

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
      <Navbar />

      <PageHero
        title="About DTL International"
        description="A trusted logistics partner committed to delivering reliable, efficient and professional supply chain solutions since 2015."
        image="https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?auto=format&fit=crop&q=80&w=1920"
        imageAlt="Global Logistics Network"
      />

      {/* Corporate Profile */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            {/* Left: Corporate Profile Text */}
            <div>
              <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase mb-3">Corporate Profile</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 tracking-tight leading-[1.1]">
                Who We Are
              </h2>
              <div className="w-14 h-1 bg-primary mb-8 rounded-full" />

              <div className="space-y-5 text-[15px] leading-relaxed text-muted-foreground">
                <p>
                  DTL International is a trusted logistics partner committed to delivering reliable, efficient and
                  professional supply chain solutions. Since 2015, the company has built its reputation on dependable
                  service, practical expertise and a strong understanding of the logistics needs of businesses operating
                  in dynamic markets.
                </p>
                <p>
                  With a client-focused approach, DTL International provides integrated logistics services designed to
                  support smooth movement of goods and streamlined operations. The company works with a clear commitment
                  to service excellence, ensuring that every assignment is handled with precision, accountability and care.
                </p>
                <p>
                  DTL International understands that effective logistics is more than transportation. It is about
                  coordination, planning, compliance and timely execution. For this reason, the company offers solutions
                  that help clients reduce delays, improve operational efficiency and maintain confidence throughout the
                  supply chain process.
                </p>
                <p>
                  Driven by professionalism and a results-oriented mindset, DTL International continues to serve as a
                  dependable partner to businesses seeking logistics support they can trust. Its experience, responsive
                  service and commitment to quality position the company as a reliable name in the logistics sector.
                </p>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className="bg-card border border-border/50 rounded-2xl p-4 text-center shadow-card hover:shadow-card-hover transition-shadow duration-200"
                  >
                    <div className="text-primary mb-2 flex justify-center">{stat.icon}</div>
                    <div className="text-2xl font-bold mb-0.5 tracking-tight">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Our Strengths */}
              <div className="mt-10 bg-muted/40 rounded-2xl p-6 border border-border/50">
                <h3 className="text-base font-semibold mb-4 tracking-tight">Our Strengths</h3>
                <ul className="space-y-3">
                  {strengths.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-[15px] text-muted-foreground leading-snug">
                      <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Our Commitment */}
              <div className="mt-8 border-l-4 border-primary pl-5">
                <h3 className="text-base font-semibold mb-2 tracking-tight">Our Commitment</h3>
                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  At DTL International, we are committed to providing logistics solutions that are practical,
                  responsive and aligned with the needs of our clients. We aim to deliver value through reliability,
                  professionalism and consistent service excellence.
                </p>
              </div>
            </div>

            {/* Right: Images (sticky on desktop) */}
            <div className="space-y-6 lg:sticky lg:top-24">
              <div className="relative h-[340px] rounded-2xl overflow-hidden shadow-card">
                <Image
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=1920"
                  alt="DTL International Team"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative h-[220px] rounded-2xl overflow-hidden shadow-card">
                <Image
                  src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1920"
                  alt="DTL International Operations"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end">
                  <div className="p-5">
                    <p className="text-white font-semibold text-sm">Connecting businesses across Sub-Saharan Africa and beyond</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CEO Note */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">

            {/* Section Header */}
            <div className="text-center mb-12">
              <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase mb-3">Leadership</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.1]">
                A Note from Our CEO
              </h2>
              <div className="w-14 h-1 bg-primary mx-auto mt-5 rounded-full" />
            </div>

            {/* Letter Card */}
            <div className="bg-card rounded-2xl border border-border shadow-card relative overflow-hidden">

              {/* Decorative top bar */}
              <div className="h-1 w-full bg-primary" />

              <div className="p-8 md:p-12">
                {/* Giant decorative quote */}
                <span
                  aria-hidden="true"
                  className="absolute top-6 right-8 text-[9rem] leading-none font-serif text-primary/8 select-none pointer-events-none"
                >
                  &ldquo;
                </span>

                {/* Salutation */}
                <p className="text-lg font-semibold text-foreground mb-8 leading-snug">
                  Welcome to DTL International.
                </p>

                {/* Body */}
                <div className="space-y-5 text-[15px] leading-[1.75] text-muted-foreground">
                  <p>
                    Since our establishment in 2015, our goal has been clear: to provide dependable, efficient and
                    professional logistics solutions that our clients can trust. In an industry where timing, accuracy
                    and reliability matter every day, we have remained committed to delivering service that supports
                    our clients&rsquo; operations and long-term growth.
                  </p>
                  <p>
                    At DTL International, we understand that logistics is not just about moving goods from one point
                    to another. It is about building confidence, simplifying complexity and creating solutions that
                    help businesses operate more effectively. That understanding continues to shape the way we serve
                    our clients and the standards we set for ourselves.
                  </p>
                  <p>
                    Our growth has been built on strong relationships, consistent service delivery and a commitment to
                    excellence in everything we do. We take pride in being a trusted logistics partner and in offering
                    solutions that are practical, responsive and tailored to the needs of each client.
                  </p>
                  <p>
                    As we continue to grow, our focus remains the same: to provide value through professionalism,
                    integrity and service excellence. We appreciate the trust our clients place in us and we look
                    forward to building even stronger partnerships in the future.
                  </p>
                </div>

                {/* Closing line */}
                <p className="mt-8 text-[15px] font-medium text-foreground">
                  Thank you for choosing DTL International.
                </p>

                {/* Signature Block */}
                <div className="mt-8 pt-8 border-t border-border flex items-center gap-5">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-bold text-lg">D</span>
                  </div>
                  <div>
                    <p className="font-bold text-foreground text-base leading-tight">Dominique</p>
                    <p className="text-sm text-muted-foreground leading-snug">Chief Executive Officer</p>
                    <p className="text-sm text-primary font-medium leading-snug">DTL International</p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase mb-3">Our Values</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 tracking-tight leading-[1.1]">Our Core Values</h2>
            <div className="w-14 h-1 bg-primary mx-auto mb-6 rounded-full" />
            <p className="text-muted-foreground leading-relaxed">
              These principles guide our actions and decisions as we strive to be the leading logistics provider in
              Sub-Saharan Africa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-2xl border border-border/50 text-center shadow-card hover:shadow-card-hover transition-shadow duration-200"
              >
                <div className="text-primary mb-4 flex justify-center">{value.icon}</div>
                <h3 className="text-lg font-semibold mb-3 tracking-tight">{value.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company History */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase mb-3">Milestones</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 tracking-tight leading-[1.1]">Our Journey</h2>
            <div className="w-14 h-1 bg-primary mx-auto mb-6 rounded-full" />
            <p className="text-muted-foreground leading-relaxed">
              From our humble beginnings to becoming a leading logistics provider, our journey has been defined by
              growth, innovation and unwavering commitment to excellence.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-primary/20" />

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
                        } bg-card p-6 rounded-2xl border border-border/50 shadow-card`}
                      >
                        <h3 className="text-base font-semibold mb-2 tracking-tight">{milestone.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{milestone.description}</p>
                      </div>
                    </div>
                    <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground rounded-full w-12 h-12 flex items-center justify-center text-xs font-bold z-10 shadow-md">
                      {milestone.year}
                    </div>
                    <div className="w-1/2" />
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
