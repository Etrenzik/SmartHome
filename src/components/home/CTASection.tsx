import Link from 'next/link'
import { ArrowRight, Phone, Mail } from 'lucide-react'

export default function CTASection() {
  return (
    <section className="section-pad bg-gradient-to-b from-brand-card to-brand-dark relative overflow-hidden">
      {/* Glow */}
      <div className="orb w-[600px] h-[400px] bg-brand-primary/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="container-max relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <span className="badge-cyan mb-6">Ready to Start?</span>
          <h2 className="section-title mb-6">
            Let&apos;s Build the<br />
            <span className="text-gradient">Future Together</span>
          </h2>
          <p className="text-brand-muted text-lg mb-10 leading-relaxed">
            Get a free lighting audit, see your exact savings, and let Etrenzik handle everything —
            products, installation, rebates, and ongoing support. No obligation.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link href="/contact?type=audit" className="btn-primary text-sm px-10 py-4 shadow-glow-md">
              Set Up a Free Consultation <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/products" className="btn-secondary px-10 py-4">
              Browse Products
            </Link>
          </div>

          {/* Contact options */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6 border-t border-brand-border">
            <a href="tel:+17705550100" className="flex items-center gap-2.5 text-gray-400 hover:text-brand-primary transition-colors">
              <Phone className="w-5 h-5 text-brand-primary" />
              <span className="text-sm font-medium">(770) 555-0100</span>
            </a>
            <a href="mailto:info@etrenzik.com" className="flex items-center gap-2.5 text-gray-400 hover:text-brand-primary transition-colors">
              <Mail className="w-5 h-5 text-brand-primary" />
              <span className="text-sm font-medium">info@etrenzik.com</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
