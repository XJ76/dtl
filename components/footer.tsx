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
    <footer className="bg-[#0f172a] text-white pt-16 md:pt-20 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block mb-5">
              <Image src="/dtl-logo.png" alt="DTL International Logo" width={150} height={50} className="h-9 w-auto brightness-0 invert" />
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Your strategic logistics ally since 2015, providing comprehensive solutions across Sub-Saharan Africa.
            </p>
            <div className="flex gap-3">
              {[
                { icon: <Facebook size={16} />, label: "Facebook" },
                { icon: <Twitter size={16} />, label: "Twitter" },
                { icon: <Instagram size={16} />, label: "Instagram" },
                { icon: <Linkedin size={16} />, label: "LinkedIn" },
              ].map((social) => (
                <Link
                  key={social.label}
                  href="#"
                  className="h-9 w-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
                >
                  {social.icon}
                  <span className="sr-only">{social.label}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/40 mb-5">Our Services</h3>
            <ul className="space-y-3">
              {[
                { label: "Warehousing", href: "/services/warehousing" },
                { label: "International Freight", href: "/services/freight" },
                { label: "Customs Clearing", href: "/services/customs" },
                { label: "Transport Solutions", href: "/services/transport" },
                { label: "Project Cargo", href: "/services/project" },
                { label: "Supply Chain", href: "/services/supply" },
                { label: "Training", href: "/training" },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-white/50 text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/40 mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Training", href: "/training" },
                { label: "Projects", href: "/projects" },
                { label: "Contact", href: "/contact" },
                { label: "Request a Quote", href: "/quote" },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-white/50 text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/40 mb-5">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                <div className="flex flex-col gap-0.5">
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/50 text-sm hover:text-white transition-colors"
                  >
                    +260 976789125
                  </a>
                  <a
                    href={whatsappLinkAlt}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/50 text-sm hover:text-white transition-colors"
                  >
                    +255 740688688
                  </a>
                  <span className="text-[11px] text-white/30">Chat on WhatsApp</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-white/50 text-sm">info@dtlinternational.co.za</span>
              </li>
              <li>
                <p className="text-white/50 text-sm">Monday to Saturday, 9:00 AM – 6:00 PM</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/30 text-xs">
              &copy; {currentYear} DTL International. All rights reserved.
            </p>
            <p className="text-white/30 text-xs">
              Developed by <Link href="https://wyveninc.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-white/60">Wyven Inc</Link>
            </p>
            <div className="flex gap-6">
              <Link href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">
                Terms of Service
              </Link>
              <Link href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
