import Link from 'next/link'
import { Zap, Mail, Phone, MapPin, Linkedin, Facebook, Twitter, Instagram } from 'lucide-react'

const FOOTER_LINKS = {
  Products: [
    { label: 'Commercial Indoor', href: '/products?cat=commercial-indoor' },
    { label: 'Industrial High Bay', href: '/products?cat=industrial' },
    { label: 'Outdoor & Parking', href: '/products?cat=commercial-outdoor' },
    { label: 'Street & Roadway', href: '/products?cat=street-roadway' },
    { label: 'Retrofit Kits', href: '/products?cat=retrofit-kits' },
    { label: 'Smart Controls', href: '/products?cat=controls-smart' },
    { label: 'EV Charging', href: '/products?cat=ev-charging' },
  ],
  Services: [
    { label: 'Commercial Lighting', href: '/services#commercial' },
    { label: 'Lighting Design', href: '/services#design' },
    { label: 'Free Energy Audit', href: '/contact?type=audit' },
    { label: 'EV Charging Install', href: '/services#ev' },
    { label: 'Smart Lighting', href: '/services#smart' },
    { label: 'Electrical Contracting', href: '/services#electrical' },
  ],
  'Energy & Rebates': [
    { label: 'ROI Calculator', href: '/energy#calculator' },
    { label: 'Utility Rebates', href: '/energy#rebates' },
    { label: 'SREC Tracker', href: '/energy#srec' },
    { label: 'ESG Reporting', href: '/energy#esg' },
    { label: 'ASHRAE 90.1', href: '/energy#energy-codes' },
    { label: 'DLC Products', href: '/products?dlc=true' },
  ],
  Company: [
    { label: 'About Etrenzik', href: '/about' },
    { label: 'Blog & Insights', href: '/blog' },
    { label: 'Careers', href: '/about#careers' },
    { label: 'Media & Press', href: '/about#media' },
    { label: 'Contact Us', href: '/contact' },
    { label: 'Partner Login', href: '/dashboard' },
  ],
}

const CERTIFICATIONS = [
  'DLC Partner',
  'ENERGY STAR',
  'UL Listed',
  'ISO 9001',
  'GA Licensed EC',
]

export default function Footer() {
  return (
    <footer className="bg-brand-card border-t border-brand-border mt-20">
      {/* Newsletter Strip */}
      <div className="bg-gradient-to-r from-brand-primary/10 via-brand-secondary/10 to-brand-primary/10 border-b border-brand-border">
        <div className="container-max px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-xl font-bold text-white">Stay Ahead of Energy Savings</h3>
              <p className="text-brand-muted text-sm mt-1">Rebate alerts, new products, and lighting insights — straight to your inbox.</p>
            </div>
            <form className="flex gap-3 w-full md:w-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="your@company.com"
                className="form-input flex-1 md:w-72"
                required
              />
              <button type="submit" className="btn-primary whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-max px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 bg-brand-primary rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-brand-dark fill-brand-dark" />
              </div>
              <span className="font-display text-xl font-black tracking-wider">
                ETREN<span className="text-brand-primary">ZIK</span>
              </span>
            </Link>
            <p className="text-brand-muted text-sm leading-relaxed mb-6">
              Wholesale LED Lighting Supply & Services — when and where you need it most. Serving businesses nationwide from our Norcross, GA location.
            </p>
            {/* Contact */}
            <div className="space-y-3">
              <a href="tel:+17705550100" className="flex items-center gap-3 text-sm text-gray-400 hover:text-brand-primary transition-colors">
                <Phone className="w-4 h-4 text-brand-primary flex-shrink-0" />
                (770) 555-0100
              </a>
              <a href="mailto:info@etrenzik.com" className="flex items-center gap-3 text-sm text-gray-400 hover:text-brand-primary transition-colors">
                <Mail className="w-4 h-4 text-brand-primary flex-shrink-0" />
                info@etrenzik.com
              </a>
              <span className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin className="w-4 h-4 text-brand-primary flex-shrink-0 mt-0.5" />
                Norcross, GA 30071 (Atlanta Metro)
              </span>
            </div>
            {/* Social */}
            <div className="flex items-center gap-3 mt-6">
              {[
                { icon: Linkedin, href: '#', label: 'LinkedIn' },
                { icon: Facebook, href: '#', label: 'Facebook' },
                { icon: Twitter, href: '#', label: 'Twitter' },
                { icon: Instagram, href: '#', label: 'Instagram' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  className="w-9 h-9 rounded-lg border border-brand-border flex items-center justify-center text-gray-500 hover:text-brand-primary hover:border-brand-primary/40 transition-all"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-semibold text-sm mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-brand-muted text-sm hover:text-brand-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="led-line my-10" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-3">
            {CERTIFICATIONS.map((cert) => (
              <span key={cert} className="badge-cyan text-xs">{cert}</span>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-brand-muted">
            <Link href="/privacy" className="hover:text-brand-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-brand-primary transition-colors">Terms of Service</Link>
            <Link href="/sitemap.xml" className="hover:text-brand-primary transition-colors">Sitemap</Link>
          </div>
        </div>
        <p className="text-center text-brand-muted text-xs mt-6">
          © {new Date().getFullYear()} Etrenzik. All Rights Reserved. Wholesale LED Lighting Supply & Services — Norcross, GA.
        </p>
      </div>
    </footer>
  )
}
