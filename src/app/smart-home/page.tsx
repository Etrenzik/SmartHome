import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Home, Music, Tv, Wifi, Lightbulb, SunMedium, EyeOff,
  DoorOpen, ShieldCheck, ArrowRight, CheckCircle2, Phone,
  Thermometer, Speaker, Satellite
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Smart Home Automation — Technology That Makes Life Easier',
  description:
    'Etrenzik Smart Home solutions: whole home audio, home theaters, smart lighting, climate control, security, networking, outdoor AV, smart blinds, and garage automation. Expert design and installation.',
  alternates: { canonical: 'https://etrenzik.com/smart-home' },
}

const SERVICES = [
  {
    icon: Music,
    color: '#00d4ff',
    title: 'Whole Home Audio',
    description:
      'Stream your favorite music through every room from a single system — wired or wireless. Custom designed for your home and lifestyle.',
    href: '/smart-home/whole-home-audio',
    features: ['Multi-room streaming', 'Spotify, Pandora & more', 'In-ceiling & in-wall speakers', 'Single or multi-zone'],
  },
  {
    icon: Tv,
    color: '#a855f7',
    title: 'Surround Sound & Home Theaters',
    description:
      'Cinematic immersion in your own home. From discreet in-wall speakers to full-scale custom theaters with projectors and 4K displays.',
    href: '/smart-home/home-theater',
    features: ['Dolby Atmos surround', 'Custom projector rooms', '4K displays & screens', 'Voice & app control'],
  },
  {
    icon: Wifi,
    color: '#39ff14',
    title: 'Networking & Wi-Fi',
    description:
      'Whole-home mesh Wi-Fi coverage with zero dead zones. Fast, reliable connectivity for every device — indoors and out.',
    href: '/smart-home/networking-wifi',
    features: ['Mesh Wi-Fi systems', 'Starlink integration', 'Cellular signal boost', 'ISP-agnostic setup'],
  },
  {
    icon: Lightbulb,
    color: '#ffd700',
    title: 'Smart Lighting & Climate',
    description:
      'Automate lights and temperature to match your schedule and mood. Save energy while enjoying a perfectly comfortable home.',
    href: '/smart-home/smart-lighting',
    features: ['Automated scenes & schedules', 'Smart thermostats', 'Voice & app control', 'Energy monitoring'],
  },
  {
    icon: SunMedium,
    color: '#ff8c00',
    title: 'Outdoor AV & Lighting',
    description:
      'Transform your outdoor space into a full entertainment zone. Weather-resistant audio, video, and smart lighting for any occasion.',
    href: '/smart-home/outdoor-av',
    features: ['Weather-resistant speakers', 'Outdoor displays', 'Landscape & pathway lighting', 'Smart scene control'],
  },
  {
    icon: EyeOff,
    color: '#00d4ff',
    title: 'Smart Blinds',
    description:
      'Automate your window treatments on a schedule or with a single tap. Control privacy, light, and temperature effortlessly.',
    href: '/smart-home/smart-blinds',
    features: ['Motorized shades', 'Scheduled automation', 'Smart home integration', 'Room-by-room control'],
  },
  {
    icon: DoorOpen,
    color: '#39ff14',
    title: 'Garage Door Automation',
    description:
      'Open, close, and monitor your garage from anywhere. Smart access for family, guests, and service providers.',
    href: '/smart-home/garage-automation',
    features: ['Remote smartphone control', 'Real-time alerts', 'Guest access codes', 'Smart home integration'],
  },
  {
    icon: ShieldCheck,
    color: '#ff4545',
    title: 'Security & Camera Systems',
    description:
      'Professional-grade security with smart locks, cameras, sensors, and 24/7 monitoring. Protect your home from anywhere.',
    href: '/smart-home/security-cameras',
    features: ['HD & 4K cameras', 'Smart door locks', 'Fire & CO protection', '24/7 professional monitoring'],
  },
]

const KEY_BENEFITS = [
  {
    title: 'Safety',
    icon: ShieldCheck,
    color: '#ff4545',
    desc: 'Monitor your home from anywhere. Verify your security system is armed, check cameras, and get alerts for any unusual activity.',
  },
  {
    title: 'Energy Savings',
    icon: Lightbulb,
    color: '#ffd700',
    desc: 'Automate lighting and HVAC schedules so energy is only used when and where it\'s needed — cutting bills without sacrificing comfort.',
  },
  {
    title: 'Convenience',
    icon: Home,
    color: '#00d4ff',
    desc: 'Control everything from a single app or voice command. Lights, music, temperature, locks — all at your fingertips.',
  },
  {
    title: 'Protection',
    icon: CheckCircle2,
    color: '#39ff14',
    desc: 'Receive instant alerts for fire, carbon monoxide, water leaks, or freeze warnings — whether you\'re home or away.',
  },
]

const AUTOMATABLE = [
  'HVAC Systems', 'Smart Lighting', 'Security Systems', 'Garage Doors',
  'Window Blinds', 'Sound Systems', 'Electrical Outlets', 'Fire Protection',
  'Fans & Ceiling Fans', 'Door Locks', 'Video Doorbells', 'Irrigation Systems',
]

export default function SmartHomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center section-pad bg-brand-dark overflow-hidden">
        <div className="orb w-[600px] h-[600px] bg-brand-primary/8 -top-40 -right-40" />
        <div className="orb w-[400px] h-[400px] bg-purple-500/6 bottom-0 left-0" />
        <div className="bg-grid absolute inset-0 opacity-40" />

        <div className="container-max relative z-10">
          <div className="max-w-3xl">
            <span className="badge-cyan mb-6 block w-fit">Smart Home Technology</span>
            <h1 className="font-display text-5xl md:text-6xl font-black text-white leading-tight mb-6">
              Making Everyday Life<br />
              <span className="text-gradient">More Comfortable</span><br />
              and Efficient.
            </h1>
            <p className="text-brand-muted text-xl leading-relaxed mb-10 max-w-2xl">
              From whole-home audio and custom theaters to smart security and climate control —
              Etrenzik designs and installs fully integrated smart home systems tailored to your
              lifestyle and your home.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact?type=smart-home" className="btn-primary">
                Get a Free Consultation <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="tel:+14047591882" className="btn-secondary">
                <Phone className="w-4 h-4" /> Call Us Today
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="led-line" />

      {/* Key Benefits */}
      <section className="section-pad bg-brand-dark">
        <div className="container-max">
          <div className="text-center mb-16">
            <span className="badge-cyan mb-4 block w-fit mx-auto">Why Smart Home?</span>
            <h2 className="section-title">
              Key Features &amp; <span className="text-gradient">Advantages</span>
            </h2>
            <p className="section-subtitle">
              Smart home automation doesn't just add convenience — it transforms how you live,
              keeps your family safe, and helps you save on energy every month.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {KEY_BENEFITS.map(({ title, icon: Icon, color, desc }) => (
              <div key={title} className="glow-card p-6 text-center">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  style={{ background: `${color}15`, border: `1px solid ${color}30` }}
                >
                  <Icon className="w-7 h-7" style={{ color }} />
                </div>
                <h3 className="font-display text-lg font-bold text-white mb-2">{title}</h3>
                <p className="text-brand-muted text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          {/* What can be automated */}
          <div className="glass-card p-8 rounded-2xl">
            <h3 className="font-display text-2xl font-bold text-white mb-2 text-center">
              Typical Home Systems <span className="text-gradient">That Can Be Automated</span>
            </h3>
            <p className="text-brand-muted text-center mb-8 text-sm">
              Almost every system in your home can be connected, controlled, and automated.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {AUTOMATABLE.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-brand-primary/5 border border-brand-primary/15"
                >
                  <CheckCircle2 className="w-4 h-4 text-brand-primary flex-shrink-0" />
                  <span className="text-sm text-gray-300 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="led-line" />

      {/* Services Grid */}
      <section className="section-pad" style={{ background: '#070712' }}>
        <div className="container-max">
          <div className="text-center mb-16">
            <span className="badge-cyan mb-4 block w-fit mx-auto">Our Services</span>
            <h2 className="section-title">
              Complete Smart Home <span className="text-gradient">Solutions</span>
            </h2>
            <p className="section-subtitle">
              Every system is custom-designed and professionally installed. We handle everything
              from the initial design consultation through installation, programming, and ongoing support.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map(({ icon: Icon, color, title, description, href, features }) => (
              <Link
                key={title}
                href={href}
                className="glow-card p-6 group block"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                  style={{ background: `${color}15`, border: `1px solid ${color}30`, boxShadow: `0 0 20px ${color}10` }}
                >
                  <Icon className="w-6 h-6" style={{ color }} />
                </div>
                <h3 className="font-display text-base font-bold text-white mb-2 group-hover:text-brand-primary transition-colors">
                  {title}
                </h3>
                <p className="text-brand-muted text-xs leading-relaxed mb-4">{description}</p>
                <ul className="space-y-1 mb-4">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-1.5 text-xs text-gray-400">
                      <CheckCircle2 className="w-3 h-3 flex-shrink-0" style={{ color }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <span
                  className="inline-flex items-center gap-1.5 text-xs font-semibold transition-all duration-200 group-hover:gap-2.5"
                  style={{ color }}
                >
                  Learn More <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="led-line" />

      {/* Challenges + Future */}
      <section className="section-pad bg-brand-dark">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Challenges */}
            <div>
              <span className="badge-gold mb-4 block w-fit">Expert Guidance</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
                Challenges &amp; <span className="text-gradient">Considerations</span>
              </h2>
              <p className="text-brand-muted mb-6 leading-relaxed">
                Smart home automation offers incredible convenience, but it requires expert
                planning and ongoing support. With the right partner, these challenges become
                opportunities for a seamless, reliable experience.
              </p>
              <div className="space-y-4">
                {[
                  { title: 'System Compatibility', desc: 'With so many devices and platforms, ensuring everything works together is critical. We design unified systems that perform as expected.' },
                  { title: 'Network Reliability', desc: 'Smart homes depend on strong, stable connectivity. A professionally designed network ensures your system runs flawlessly.' },
                  { title: 'Updates & Maintenance', desc: 'Devices, apps, and security protocols evolve constantly. Ongoing support keeps your system up to date and secure.' },
                  { title: 'Ease of Use', desc: 'A smart home should simplify your life. Thoughtful programming ensures your system is intuitive and tailored to your lifestyle.' },
                ].map(({ title, desc }) => (
                  <div key={title} className="flex gap-4 p-4 rounded-xl bg-brand-card border border-brand-border">
                    <CheckCircle2 className="w-5 h-5 text-brand-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-white text-sm mb-1">{title}</div>
                      <div className="text-brand-muted text-sm leading-relaxed">{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Future of Smart Living */}
            <div className="lg:sticky lg:top-28">
              <span className="badge-green mb-4 block w-fit">The Future Is Now</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
                The Future of <span className="text-gradient">Smart Living</span>
              </h2>
              <p className="text-brand-muted mb-6 leading-relaxed">
                Bring your home to life with a fully integrated smart home experience designed
                for comfort, convenience, and connection. Every system works together to create
                a space that adapts to your lifestyle.
              </p>
              <p className="text-brand-muted mb-6 leading-relaxed">
                Seamlessly control lighting, climate, security, and entertainment — all from a
                single, intuitive interface. Whether you're at home or away, your system keeps
                you in control.
              </p>
              <p className="text-gray-300 mb-8 leading-relaxed italic border-l-2 border-brand-primary pl-4">
                "This isn't just technology — it's a smarter, more connected way to live."
              </p>
              <div className="space-y-3">
                <Link href="/contact?type=smart-home" className="btn-primary w-full justify-center">
                  Schedule a Free Consultation <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="tel:+14047591882" className="btn-secondary w-full justify-center">
                  <Phone className="w-4 h-4" /> Talk to an Expert
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
