import Link from 'next/link'
import { Lightbulb, Zap, Car, Home, Settings, Sun, ArrowRight } from 'lucide-react'

const SERVICES = [
  {
    icon: Lightbulb,
    title: 'Commercial LED Lighting',
    description: 'Turnkey LED retrofits and new installs for offices, retail, warehouses, and more. We reduce costs, eliminate headaches, and deliver lasting results.',
    href: '/services#commercial',
    color: '#00d4ff',
    badge: 'Most Popular',
  },
  {
    icon: Sun,
    title: 'Industrial High Bay',
    description: 'High-performance LED high bays for warehouses, manufacturing, and distribution centers with 18–40ft ceilings. Replace 250–1000W HID.',
    href: '/services#industrial',
    color: '#39ff14',
  },
  {
    icon: Zap,
    title: 'EV Charging Stations',
    description: 'Level 1, Level 2, and DC Fast Charge commercial EV stations. OCPP compliant, networked, with real-time monitoring.',
    href: '/services#ev',
    color: '#ffd700',
    badge: 'Growing Fast',
  },
  {
    icon: Settings,
    title: 'Smart Lighting Controls',
    description: 'Zigbee, DALI, and 0-10V smart controls for scheduling, dimming, and occupancy sensing. Integrate with any building management system.',
    href: '/services#smart',
    color: '#a855f7',
  },
  {
    icon: Home,
    title: 'Smart Home Controls',
    description: 'All-in-one smart home lighting control via one app. Wi-Fi, Bluetooth, and Zigbee compatible. Works with Alexa, Google, and Apple HomeKit.',
    href: '/services#smart-home',
    color: '#00d4ff',
  },
  {
    icon: Zap,
    title: 'Electrical Contracting',
    description: 'Network of qualified licensed electrical contractors nationwide. New construction, service upgrades, panel work, and emergency services.',
    href: '/services#electrical',
    color: '#ff6b35',
  },
]

export default function ServicesSection() {
  return (
    <section className="section-pad bg-brand-dark" id="services">
      <div className="container-max">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="badge-cyan mb-4">What We Do</span>
          <h2 className="section-title">
            Complete Lighting &<br />
            <span className="text-gradient">Energy Solutions</span>
          </h2>
          <p className="section-subtitle">
            Etrenzik provides a full network of commercial-grade electrical and lighting services
            for businesses of all sizes, anywhere in the United States.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
            const Icon = service.icon
            return (
              <Link
                key={service.title}
                href={service.href}
                className="glow-card p-7 group block product-card-hover"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: `${service.color}15`,
                      border: `1px solid ${service.color}30`,
                      boxShadow: `0 0 20px ${service.color}10`,
                    }}
                  >
                    <Icon style={{ color: service.color }} className="w-6 h-6" />
                  </div>
                  {service.badge && (
                    <span className="badge-cyan ml-auto">{service.badge}</span>
                  )}
                </div>
                <h3 className="font-display text-lg font-bold text-white mb-3 group-hover:text-brand-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-brand-muted text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
                <span
                  className="inline-flex items-center gap-1.5 text-xs font-semibold transition-all duration-200 group-hover:gap-2.5"
                  style={{ color: service.color }}
                >
                  Learn More <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <Link href="/services" className="btn-secondary">
            View All Services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
