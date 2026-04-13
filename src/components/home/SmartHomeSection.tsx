import Link from 'next/link'
import { Music, Tv, Wifi, Lightbulb, Sunset, Wind, DoorOpen, ShieldCheck, Home, ArrowRight } from 'lucide-react'

const SMART_HOME_SERVICES = [
  {
    icon: Music,
    title: 'Whole Home Audio',
    description: 'Multi-room audio streaming to every corner of your home. Wired, wireless, in-ceiling speakers, and all your favorite sources.',
    href: '/smart-home/whole-home-audio',
    color: '#00d4ff',
  },
  {
    icon: Tv,
    title: 'Home Theater',
    description: 'Jaw-dropping Dolby surround sound, 4K projectors, and motorized screens — all voice and app controlled.',
    href: '/smart-home/home-theater',
    color: '#a855f7',
  },
  {
    icon: Wifi,
    title: 'Networking & Wi-Fi',
    description: 'Mesh Wi-Fi with zero dead zones, Starlink satellite integration, and nationwide coverage for any connection type.',
    href: '/smart-home/networking-wifi',
    color: '#39ff14',
  },
  {
    icon: Lightbulb,
    title: 'Smart Lighting & Climate',
    description: 'Automated lighting scenes, smart thermostats, occupancy-based control, and energy monitoring — all in one.',
    href: '/smart-home/smart-lighting',
    color: '#ffd700',
  },
  {
    icon: Sunset,
    title: 'Outdoor AV & Lighting',
    description: 'Weather-resistant outdoor speakers, displays, and landscape lighting systems that transform your yard.',
    href: '/smart-home/outdoor-av',
    color: '#ff8c00',
  },
  {
    icon: Wind,
    title: 'Smart Blinds',
    description: 'Motorized shades and blinds — scheduled, voice-controlled, and fully integrated with your smart home.',
    href: '/smart-home/smart-blinds',
    color: '#00d4ff',
  },
  {
    icon: DoorOpen,
    title: 'Garage Automation',
    description: 'Open, close, schedule, and monitor your garage from anywhere. Guest access codes and real-time alerts included.',
    href: '/smart-home/garage-automation',
    color: '#39ff14',
  },
  {
    icon: ShieldCheck,
    title: 'Security & Cameras',
    description: 'HD cameras, smart locks, fire/CO/water detection, and 24/7 professional monitoring for complete peace of mind.',
    href: '/smart-home/security-cameras',
    color: '#ff4545',
  },
]

export default function SmartHomeSection() {
  return (
    <section className="section-pad" style={{ background: '#070712' }} id="smart-home">
      <div className="container-max">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="badge-cyan mb-4">Smart Home</span>
          <h2 className="section-title">
            Your Home, Fully<br />
            <span className="text-gradient">Automated</span>
          </h2>
          <p className="section-subtitle">
            Etrenzik designs and installs complete smart home automation systems — from audio and security
            to lighting, climate, and everything in between. One integrated ecosystem, one simple app.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SMART_HOME_SERVICES.map((service) => {
            const Icon = service.icon
            return (
              <Link
                key={service.title}
                href={service.href}
                className="glow-card p-6 group block product-card-hover"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: `${service.color}15`,
                    border: `1px solid ${service.color}30`,
                    boxShadow: `0 0 20px ${service.color}10`,
                  }}
                >
                  <Icon style={{ color: service.color }} className="w-5 h-5" />
                </div>
                <h3 className="font-display text-sm font-bold text-white mb-2 group-hover:text-brand-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-brand-muted text-xs leading-relaxed mb-3">
                  {service.description}
                </p>
                <span
                  className="inline-flex items-center gap-1.5 text-xs font-semibold transition-all duration-200 group-hover:gap-2.5"
                  style={{ color: service.color }}
                >
                  Learn More <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            )
          })}
        </div>

        <div className="text-center mt-12 flex flex-col sm:flex-row gap-4 items-center justify-center">
          <Link href="/smart-home" className="btn-primary">
            <Home className="w-4 h-4" /> Explore Smart Home
          </Link>
          <Link href="/contact?type=smart-home" className="btn-secondary">
            Get a Free Quote <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
