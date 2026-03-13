import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Twitter,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const whatsappMessage = "Hello DTL International, I would like assistance with your logistics services."
  const whatsappLink = `https://wa.me/260976789125?text=${encodeURIComponent(whatsappMessage)}`
  const whatsappLinkAlt = `https://wa.me/255740688688?text=${encodeURIComponent(whatsappMessage)}`

  return (
    <footer className="bg-muted/50 pt-16 pb-8 relative">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1506477331477-33d5d8b3dc85?auto=format&fit=crop&q=80&w=1920"
          alt="Footer Background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-background/95 dark:bg-background/98" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <Link href="/" className="inline-block mb-6">
              <Image src="/dtl-logo.png" alt="DTL International Logo" width={150} height={50} className="h-10 w-auto" />
            </Link>
            <p className="text-muted-foreground mb-6">
              Your strategic logistics ally since 2015, providing comprehensive solutions across Sub-Saharan Africa.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook size={20} />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter size={20} />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram size={20} />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin size={20} />
                <span className="sr-only">LinkedIn</span>
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Our Services</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/services/warehousing"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Warehousing
                </Link>
              </li>
              <li>
                <Link href="/services/freight" className="text-muted-foreground hover:text-primary transition-colors">
                  International Freight Forwarding
                </Link>
              </li>
              <li>
                <Link href="/services/customs" className="text-muted-foreground hover:text-primary transition-colors">
                  Customs Clearing & Consulting
                </Link>
              </li>
              <li>
                <Link href="/services/transport" className="text-muted-foreground hover:text-primary transition-colors">
                  Transport Solutions
                </Link>
              </li>
              <li>
                <Link href="/services/project" className="text-muted-foreground hover:text-primary transition-colors">
                  Project Cargo
                </Link>
              </li>
              <li>
                <Link href="/services/supply" className="text-muted-foreground hover:text-primary transition-colors">
                  Supply Chain Management
                </Link>
              </li>
              <li>
                <Link href="/training" className="text-muted-foreground hover:text-primary transition-colors">
                  Training
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-muted-foreground hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/training" className="text-muted-foreground hover:text-primary transition-colors">
                  Training
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-muted-foreground hover:text-primary transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/quote" className="text-muted-foreground hover:text-primary transition-colors">
                  Request a Quote
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <Phone className="h-5 w-5 mr-3 text-primary flex-shrink-0 mt-0.5" />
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
                  <span className="text-xs text-muted-foreground">Chat with us on WhatsApp</span>
                </div>
              </li>
              <li className="flex items-start">
                <Mail className="h-5 w-5 mr-3 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-muted-foreground">info@dtlinternational.co.za</span>
              </li>
              <li className="flex items-start">
                <span className="text-muted-foreground">Monday to Saturday, 9:00 AM – 6:00 PM</span>
              </li>
            </ul>

            <div className="mt-6 relative h-24 rounded-lg overflow-hidden">
              <Image
                src="https://constanttech.com/wp-content/uploads/2023/05/command-center-installation.jpg"
                alt="Logistics Control Center"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-primary/30" />
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-muted-foreground text-sm mb-2 md:mb-0">
              &copy; {currentYear} DTL International. All rights reserved.
            </p>
            <p className="text-muted-foreground text-sm mb-4 md:mb-0">
              Developed by <Link href="https://wyveninc.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">Wyven Inc</Link>
            </p>
            <div className="flex space-x-6">
              <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Terms of Service
              </Link>
              <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
