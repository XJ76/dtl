import {
  BarChart3,
  CheckCircle2,
  ChevronRight,
  FileCheck,
  GraduationCap,
  Package2,
  Ship,
  Truck,
  Warehouse,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import Footer from '@/components/footer';
import Navbar from '@/components/navbar';
import PageHero from '@/components/page-hero';
import { Button } from '@/components/ui/button';

export default function ServicesPage() {
  const services = [
    {
      id: "warehousing",
      icon: <Warehouse className="h-10 w-10" />,
      title: "Warehousing",
      description:
        "We provide advanced technology for cargo visibility, real-time monitoring, and robust security, ensuring efficiency and cost savings across Sub-Saharan Africa.",
      features: [
        "Real-time inventory tracking",
        "Climate-controlled storage",
        "24/7 security monitoring",
        "Flexible storage solutions",
        "Cross-docking capabilities",
        "Value-added services",
      ],
      image: "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?auto=format&fit=crop&q=80&w=1920",
      alt: "Modern Warehouse Interior",
    },
    {
      id: "freight",
      icon: <Ship className="h-10 w-10" />,
      title: "International Freight Forwarding",
      description:
        "We ensure a seamless flow from shipper to carrier to customer, providing bulk and container transportation by rail, road, and sea. Our supply chain solutions cover the complete logistics process.",
      features: [
        "Air, sea, and land freight options",
        "Container and bulk shipping",
        "Expedited delivery services",
        "Global network coverage",
        "Customs documentation assistance",
        "Cargo insurance options",
      ],
      image: "https://images.unsplash.com/photo-1605745341112-85968b19335b?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Container Ship at Port",
    },
    {
      id: "customs",
      icon: <FileCheck className="h-10 w-10" />,
      title: "Customs Clearing & Consulting",
      description:
        "To help expedite our clients' transport and storage logistics, we offer a full range of Customs Brokerage services, which may include the support from strategically-selected, third-party specialists.",
      features: [
        "Customs documentation preparation",
        "Regulatory compliance assistance",
        "Tariff classification services",
        "Import/export consulting",
        "Duty drawback services",
        "Trade compliance training",
      ],
      image: "https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&q=80&w=1920",
      alt: "Customs Clearance Process",
    },
    {
      id: "transport",
      icon: <Truck className="h-10 w-10" />,
      title: "Transport Solutions",
      description:
        "We have the most extensive network of first-class vetted carriers, so we can guarantee our customers and other stakeholders of the supply chain, ensuring that the goods under our custody arrive at their destination safely and on time.",
      features: [
        "Fleet management services",
        "Route optimization",
        "GPS tracking and monitoring",
        "Specialized vehicle options",
        "Temperature-controlled transport",
        "Last-mile delivery services",
      ],
      image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=1920",
      alt: "Truck Fleet",
    },
    {
      id: "project",
      icon: <Package2 className="h-10 w-10" />,
      title: "Project Cargo",
      description:
        "We have the proven expertise and skills in handling complex Project Cargo and heavy lift shipments to and from Southern Africa, and will do so securely, cost-effectively, and within the given timescales.",
      features: [
        "Heavy lift capabilities",
        "Oversized cargo handling",
        "Project planning and execution",
        "Risk assessment and management",
        "Specialized equipment provision",
        "Multi-modal transport coordination",
      ],
      image: "https://images.unsplash.com/photo-1756402751986-15f343b1437f?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Heavy Lift Operation",
    },
    {
      id: "supply",
      icon: <BarChart3 className="h-10 w-10" />,
      title: "Supply Chain Management",
      description:
        "We provide comprehensive supply chain management services, leveraging advanced technology and industry expertise to optimize your entire product lifecycle, from raw material sourcing to final delivery.",
      features: [
        "End-to-end supply chain visibility",
        "Demand forecasting",
        "Inventory optimization",
        "Performance analytics",
        "Supply chain consulting",
        "Technology integration",
      ],
      image: "https://images.unsplash.com/photo-1700716465891-9e5e9f501d7d?q=80&w=1193&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Supply Chain Management",
    },
    {
      id: "training",
      icon: <GraduationCap className="h-10 w-10" />,
      title: "Training",
      description:
        "Our training programs are designed to equip professionals with industry expertise and facilitate knowledge sharing across various sectors.",
      features: [
        "Comprehensive training programs",
        "Industry expertise",
        "Knowledge sharing",
        "Professional development",
        "Capacity building",
        "Conferencing",
      ],
      image: "https://images.unsplash.com/photo-1506477331477-33d5d8b3dc85?auto=format&fit=crop&q=80&w=1920",
      alt: "Training Programs",
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <PageHero
        title="Our Services"
        description="Comprehensive logistics solutions tailored to your specific needs across Sub-Saharan Africa."
        image="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1920"
        imageAlt="Logistics Services"
      />

      {/* Services Overview */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase mb-3">What We Offer</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.1]">Our Services</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={service.id}
                className="bg-card rounded-2xl overflow-hidden border border-border/50 shadow-card hover:shadow-card-hover transition-shadow duration-200 h-full flex flex-col"
              >
                <div className="relative h-48">
                  <Image src={service.image || "/placeholder.svg"} alt={service.alt} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end">
                    <div className="p-6">
                      <div className="bg-primary text-primary-foreground p-3 rounded-full inline-block mb-2">{service.icon}</div>
                    </div>
                  </div>
                </div>
                <div className="p-6 flex-grow">
                  <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <ul className="space-y-2 mb-6">
                    {service.features.slice(0, 3).map((feature, idx) => (
                      <li key={idx} className="flex items-center">
                        <CheckCircle2 className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-6 pt-0 mt-auto">
                  <Link href={`/services/${service.id}`}>
                    <Button className="w-full bg-primary hover:bg-primary/90">
                      Learn More <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase mb-3">Why DTL</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 tracking-tight leading-[1.1]">Why Choose Our Services?</h2>
              <p className="text-muted-foreground mb-6">
                At DTL International, we differentiate ourselves through our commitment to excellence, reliability, and
                customer satisfaction. Our comprehensive approach to logistics ensures that your goods are handled with
                the utmost care and efficiency from origin to destination.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <CheckCircle2 className="h-6 w-6 text-primary mr-3 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold mb-1">Experienced Team</h4>
                    <p className="text-muted-foreground">
                      Our team of logistics professionals brings years of industry experience and expertise to every
                      project.
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-6 w-6 text-primary mr-3 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold mb-1">Advanced Technology</h4>
                    <p className="text-muted-foreground">
                      We leverage cutting-edge technology for real-time tracking, monitoring, and management of your
                      shipments.
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-6 w-6 text-primary mr-3 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold mb-1">Customized Solutions</h4>
                    <p className="text-muted-foreground">
                      We understand that each client has unique needs, and we tailor our services accordingly.
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-6 w-6 text-primary mr-3 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold mb-1">Global Network</h4>
                    <p className="text-muted-foreground">
                      Our extensive network of partners and agents ensures seamless logistics operations worldwide.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=1920"
                alt="Logistics Operations"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 md:py-28 bg-[#0f172a]">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase mb-3">Get Started</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 tracking-tight leading-[1.1] text-white">Ready to Optimize Your Logistics?</h2>
            <p className="text-xl text-white/60 mb-8">
              Contact us today to discuss how our comprehensive logistics solutions can benefit your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  Contact Us
                </Button>
              </Link>
              <Link href="/quote">
                <Button size="lg" variant="outline">
                  Request a Quote
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
