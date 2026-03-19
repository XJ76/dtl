import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  FileCheck,
  GraduationCap,
  Package2,
  Ship,
  Truck,
  Warehouse,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import Footer from '@/components/footer';
import Navbar from '@/components/navbar';
import { Button } from '@/components/ui/button';

// Define service data
const servicesData = {
  warehousing: {
    icon: <Warehouse className="h-12 w-12" />,
    title: "Warehousing",
    description:
      "We provide advanced technology for cargo visibility, real-time monitoring, and robust security, ensuring efficiency and cost savings across Sub-Saharan Africa.",
    longDescription:
      "Our warehousing solutions are designed to meet the diverse needs of businesses across Sub-Saharan Africa. With strategically located facilities equipped with state-of-the-art technology, we offer secure, efficient, and cost-effective storage options for all types of goods. Our warehouses feature advanced inventory management systems, climate-controlled environments, and 24/7 security monitoring to ensure your products are stored in optimal conditions. Whether you need short-term storage, long-term warehousing, or distribution services, our flexible solutions can be tailored to your specific requirements.",
    features: [
      "Real-time inventory tracking and management",
      "Climate-controlled storage for sensitive goods",
      "24/7 security monitoring and access control",
      "Flexible storage solutions for varying needs",
      "Cross-docking capabilities for efficient distribution",
      "Value-added services including kitting and assembly",
      "Strategic locations for optimal distribution",
      "Scalable space to accommodate business growth",
    ],
    benefits: [
      "Reduced operational costs through outsourced warehousing",
      "Improved inventory accuracy and reduced losses",
      "Enhanced supply chain visibility and control",
      "Faster order fulfillment and delivery times",
      "Flexible capacity to handle seasonal fluctuations",
    ],
    image: "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?auto=format&fit=crop&q=80&w=1920",
    additionalImages: [
      "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=1920",
      "https://images.unsplash.com/photo-1586528116493-ce4c9c05ddbe?auto=format&fit=crop&q=80&w=1920",
    ],
    alt: "Modern Warehouse Interior",
  },
  freight: {
    icon: <Ship className="h-12 w-12" />,
    title: "International Freight Forwarding",
    description:
      "We ensure a seamless flow from shipper to carrier to customer, providing bulk and container transportation by rail, road, and sea. Our supply chain solutions cover the complete logistics process.",
    longDescription:
      "Our International Freight Forwarding service provides comprehensive solutions for moving goods across borders efficiently and cost-effectively. With extensive global connections and expertise in international shipping regulations, we handle all aspects of your freight transportation needs. From documentation and customs clearance to carrier selection and cargo tracking, our team ensures your shipments reach their destination on time and in perfect condition. We offer air, sea, and land freight options, with specialized services for oversized cargo, hazardous materials, and time-sensitive deliveries.",
    features: [
      "Air, sea, and land freight transportation options",
      "Container and bulk shipping capabilities",
      "Expedited delivery services for time-sensitive cargo",
      "Global network coverage with local expertise",
      "Customs documentation and clearance assistance",
      "Cargo insurance options for added protection",
      "Specialized handling for oversized and project cargo",
      "Real-time shipment tracking and visibility",
    ],
    benefits: [
      "Simplified international shipping process",
      "Reduced transit times and improved reliability",
      "Cost savings through optimized routing and consolidation",
      "Expert handling of complex customs requirements",
      "Single point of contact for all shipping needs",
    ],
    image: "https://images.unsplash.com/photo-1577396682757-8cb5798c1f55?auto=format&fit=crop&q=80&w=1920",
    additionalImages: [
      "https://images.unsplash.com/photo-1605281317010-fe5ffe798166?auto=format&fit=crop&q=80&w=1920",
      "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&q=80&w=1920",
    ],
    alt: "Container Ship at Port",
  },
  customs: {
    icon: <FileCheck className="h-12 w-12" />,
    title: "Customs Clearing & Consulting",
    description:
      "To help expedite our clients' transport and storage logistics, we offer a full range of Customs Brokerage services, which may include the support from strategically-selected, third-party specialists.",
    longDescription:
      "Navigating the complex world of customs regulations and international trade compliance requires specialized knowledge and experience. Our Customs Clearing & Consulting services provide expert guidance and support to ensure smooth border crossings and regulatory compliance. Our team of licensed customs brokers and trade consultants stays up-to-date with the latest regulations and procedures across multiple jurisdictions. We handle all aspects of customs documentation, classification, valuation, and duty determination, while also providing strategic consulting to optimize your international trade operations and minimize costs.",
    features: [
      "Comprehensive customs documentation preparation",
      "Regulatory compliance assistance and guidance",
      "Tariff classification and valuation services",
      "Import/export consulting and strategy development",
      "Duty drawback services to recover eligible duties",
      "Trade compliance training for your team",
      "Representation during customs inspections and audits",
      "Special customs program applications and management",
    ],
    benefits: [
      "Reduced risk of customs delays and penalties",
      "Lower duty costs through proper classification",
      "Faster clearance times for improved supply chain efficiency",
      "Expert guidance on complex regulatory requirements",
      "Strategic advice for international trade optimization",
    ],
    image: "https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&q=80&w=1920",
    additionalImages: [
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=1920",
      "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?auto=format&fit=crop&q=80&w=1920",
    ],
    alt: "Customs Clearance Process",
  },
  transport: {
    icon: <Truck className="h-12 w-12" />,
    title: "Transport Solutions",
    description:
      "We have the most extensive network of first-class vetted carriers, so we can guarantee our customers and other stakeholders of the supply chain, ensuring that the goods under our custody arrive at their destination safely and on time.",
    longDescription:
      "Our Transport Solutions provide reliable, efficient, and cost-effective movement of goods across Sub-Saharan Africa. With our extensive fleet of vehicles and network of trusted carriers, we offer comprehensive transportation services tailored to your specific needs. Our advanced tracking systems provide real-time visibility of your shipments, while our experienced logistics coordinators ensure optimal routing and scheduling. From standard deliveries to specialized transport for oversized or sensitive cargo, we have the equipment, expertise, and regional knowledge to ensure your goods arrive safely and on time.",
    features: [
      "Comprehensive fleet management services",
      "Advanced route optimization for efficiency",
      "Real-time GPS tracking and monitoring systems",
      "Specialized vehicle options for various cargo types",
      "Temperature-controlled transport for sensitive goods",
      "Last-mile delivery services with proof of delivery",
      "Multi-modal transport coordination",
      "Dedicated and shared transport options",
    ],
    benefits: [
      "Reduced transportation costs through optimization",
      "Improved delivery reliability and on-time performance",
      "Enhanced visibility and control of shipments",
      "Flexible capacity to meet changing volume requirements",
      "Reduced environmental impact through efficient routing",
    ],
    image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=1920",
    additionalImages: [
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=1920",
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1920",
    ],
    alt: "Truck Fleet",
  },
  project: {
    icon: <Package2 className="h-12 w-12" />,
    title: "Project Cargo",
    description:
      "We have the proven expertise and skills in handling complex Project Cargo and heavy lift shipments to and from Southern Africa, and will do so securely, cost-effectively, and within the given timescales.",
    longDescription:
      "Our Project Cargo service specializes in the transportation of oversized, heavy, high-value, or complex pieces of equipment. We understand that project cargo requires specialized planning, equipment, and expertise to ensure safe and efficient delivery. Our team of project logistics specialists works closely with you from the initial planning stages through to final delivery, developing customized solutions for even the most challenging shipments. With extensive experience in handling industrial equipment, construction materials, and infrastructure components, we manage all aspects of your project cargo needs, including route surveys, permits, specialized equipment, and coordinated delivery schedules.",
    features: [
      "Specialized heavy lift capabilities for oversized items",
      "Expert handling of oversized and out-of-gauge cargo",
      "Comprehensive project planning and execution",
      "Detailed risk assessment and management protocols",
      "Specialized equipment provision for unique requirements",
      "Multi-modal transport coordination for complex routes",
      "Route surveys and infrastructure assessments",
      "Permit acquisition and escort arrangements",
    ],
    benefits: [
      "Single point of responsibility for complex logistics projects",
      "Reduced risk through expert planning and execution",
      "Cost savings through efficient project management",
      "Specialized expertise for challenging cargo requirements",
      "Timely delivery within project schedules",
    ],
    image: "https://images.unsplash.com/photo-1626455613744-39c3e6ec4e7e?auto=format&fit=crop&q=80&w=1920",
    additionalImages: [
      "https://images.unsplash.com/photo-1530777780045-c4fb9a9add8b?auto=format&fit=crop&q=80&w=1920",
      "https://images.unsplash.com/photo-1504432842672-1a79f78e4084?auto=format&fit=crop&q=80&w=1920",
    ],
    alt: "Heavy Lift Operation",
  },
  supply: {
    icon: <BarChart3 className="h-12 w-12" />,
    title: "Supply Chain Management",
    description:
      "We provide comprehensive supply chain management services, leveraging advanced technology and industry expertise to optimize your entire product lifecycle, from raw material sourcing to final delivery.",
    longDescription:
      "Our Supply Chain Management services offer end-to-end solutions to optimize your entire supply chain network. We combine industry expertise, advanced technology, and data analytics to create efficient, resilient, and cost-effective supply chains tailored to your business needs. From strategic planning and network design to daily operational execution, our team works as an extension of your business to enhance visibility, reduce costs, and improve service levels. We focus on continuous improvement, identifying opportunities for optimization and implementing best practices across your supply chain to drive sustainable competitive advantage.",
    features: [
      "End-to-end supply chain visibility and control",
      "Advanced demand forecasting and planning",
      "Inventory optimization and management",
      "Comprehensive performance analytics and reporting",
      "Strategic supply chain consulting and design",
      "Technology integration and systems implementation",
      "Vendor management and sourcing optimization",
      "Continuous improvement and process optimization",
    ],
    benefits: [
      "Reduced overall supply chain costs",
      "Improved inventory management and working capital",
      "Enhanced customer service and satisfaction",
      "Greater supply chain resilience and risk mitigation",
      "Data-driven decision making for ongoing optimization",
    ],
    image: "https://images.unsplash.com/photo-1586528116493-ce4c9c05ddbe?auto=format&fit=crop&q=80&w=1920",
    additionalImages: [
      "https://images.unsplash.com/photo-1581092921461-7d65ca45ec1e?auto=format&fit=crop&q=80&w=1920",
      "https://images.unsplash.com/photo-1581092160607-ee22731c2eaf?auto=format&fit=crop&q=80&w=1920",
    ],
    alt: "Supply Chain Management",
  },
  training: {
    icon: <GraduationCap className="h-12 w-12" />,
    title: "Training",
    description:
      "Our training programs are designed to equip professionals with industry expertise and facilitate knowledge sharing across various sectors.",
    longDescription:
      "DTL International's training programs are crafted to empower professionals with the latest industry knowledge, practical skills, and leadership capabilities. We offer a diverse range of workshops, conferences, and capacity-building sessions led by experienced trainers. Our focus is on delivering impactful learning experiences that drive professional growth and organizational success. Whether you are looking to upskill your team, attend a specialized workshop, or participate in a sector-specific conference, our training department is here to support your development journey.",
    features: [
      "Comprehensive training programs",
      "Industry expertise",
      "Knowledge sharing",
      "Professional development",
      "Capacity building",
      "Conferencing",
    ],
    benefits: [
      "Enhanced professional skills and competencies",
      "Access to industry best practices",
      "Networking opportunities with peers and experts",
      "Customized training solutions for organizations",
      "Support for career advancement",
    ],
    image: "https://images.unsplash.com/photo-1506477331477-33d5d8b3dc85?auto=format&fit=crop&q=80&w=1920",
    additionalImages: [
      "/images/ruth.jpg",
      "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&q=80&w=1920",
    ],
    alt: "Training Programs",
  },
}

export default function ServiceDetailPage({ params }: { params: { service: string } }) {
  const { service } = params
  const serviceData = servicesData[service as keyof typeof servicesData]

  // If service doesn't exist, return 404
  if (!serviceData) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-28 md:pt-36 pb-16 md:pb-24">
        <div className="absolute inset-0 z-0">
          <Image src={serviceData.image || "/placeholder.svg"} alt={serviceData.alt} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a]/90 via-[#0f172a]/80 to-[#0f172a]/70" />
        </div>
        <div className="container mx-auto px-4 lg:px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="text-white mb-4 flex justify-center">{serviceData.icon}</div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 tracking-tight leading-[1.1] text-white">{serviceData.title}</h1>
            <p className="text-lg md:text-xl text-white/70">{serviceData.description}</p>
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase mb-3">Service Details</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 tracking-tight leading-[1.1]">Overview</h2>
              <p className="text-muted-foreground mb-8">{serviceData.longDescription}</p>

              <h3 className="text-2xl font-semibold mb-4">Key Features</h3>
              <ul className="space-y-3 mb-8">
                {serviceData.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-3 flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <h3 className="text-2xl font-semibold mb-4">Benefits</h3>
              <ul className="space-y-3 mb-8">
                {serviceData.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-primary mr-3 flex-shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-4 mt-8">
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

            <div className="space-y-6">
              <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src={serviceData.image || "/placeholder.svg"}
                  alt={serviceData.alt}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-6">
                {serviceData.additionalImages.map((image, idx) => (
                  <div key={idx} className="relative h-[200px] rounded-2xl overflow-hidden shadow-xl">
                    <Image
                      src={image || "/placeholder.svg"}
                      alt={`${serviceData.title} - Additional Image ${idx + 1}`}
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

      {/* Related Services */}
      <section className="py-20 md:py-28 bg-[#0f172a]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase mb-3">Explore More</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white tracking-tight leading-[1.1]">Related Services</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Object.entries(servicesData)
              .filter(([key]) => key !== service)
              .slice(0, 3)
              .map(([key, relatedService]) => (
                <div key={key} className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10">
                  <div className="relative h-48">
                    <Image
                      src={relatedService.image || "/placeholder.svg"}
                      alt={relatedService.alt}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent flex items-end">
                      <div className="p-6">
                        <div className="bg-primary/90 text-white p-2 rounded-full inline-block">
                          {relatedService.icon}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-3 text-white">{relatedService.title}</h3>
                    <p className="text-white/60 mb-4 line-clamp-2">{relatedService.description}</p>
                    <Link href={`/services/${key}`}>
                      <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10">
                        Learn More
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