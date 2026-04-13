import Link from 'next/link'
import { DoorOpen, Smartphone, Bell, Users, MapPin, Home, CheckCircle2, ArrowRight, Phone, Lock } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Garage Door Automation — Etrenzik Smart Home',
  description:
    'Smart garage door control from your smartphone. Open, close, schedule, monitor, and share access — with real-time alerts and full smart home integration.',
  alternates: { canonical: 'https://etrenzik.com/smart-home/garage-automation' },
}

const FEATURES = [
  { icon: Smartphone, color: '#39ff14', title: 'Smartphone Control', desc: 'Open or close your garage door from anywhere in the world — with your phone. Check status in real time before you leave the office.' },
  { icon: Bell, color: '#00d4ff', title: 'Real-Time Alerts', desc: 'Receive instant notifications when your garage opens, closes, or is left open for too long. Never wonder if you left it open again.' },
  { icon: Users, color: '#ffd700', title: 'Guest Access Codes', desc: 'Grant temporary or scheduled access to family, friends, or service providers — with full control over who can enter and when.' },
  { icon: MapPin, color: '#ff8c00', title: 'Location-Based Control', desc: 'Geo-fencing lets your garage automatically open as you pull into your driveway and close when you leave home.' },
]

const SERVICES = [
  'Smart garage door opener installation (myQ, Chamberlain, LiftMaster)',
  'Retrofit smart controller for existing openers',
  'Smartphone app setup & configuration',
  'Real-time open/close alert programming',
  'Scheduled close time automation',
  'Location-based (geo-fence) open/close automation',
  'Guest & family access code management',
  'Smart home system integration (Alexa, Google, HomeKit)',
  'Garage security camera integration',
  'Package delivery access automation',
  'Multiple garage door unit management',
]

const REASONS = [
  { icon: Home, color: '#39ff14', title: 'Control From Anywhere', desc: 'Whether you\'re at work or on vacation — your garage is always in reach. Remote access from the myQ or smart home app.' },
  { icon: Lock, color: '#00d4ff', title: 'Enhanced Security', desc: 'Auto-close timers, real-time monitoring, and access logs ensure your garage is never left open unintentionally.' },
  { icon: Bell, color: '#ffd700', title: 'Peace of Mind', desc: 'Did I close the garage? Never ask again. Instant notifications confirm every open and close event, automatically.' },
  { icon: Users, color: '#ff8c00', title: 'Simple Guest Access', desc: 'No more hiding keys. Grant and revoke access to anyone in seconds from your phone — with full audit history.' },
]

export default function GarageAutomationPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[55vh] flex items-center section-pad bg-brand-dark overflow-hidden">
        <div className="orb w-[500px] h-[500px] bg-brand-accent/5 -top-32 -left-32" />
        <div className="bg-grid absolute inset-0 opacity-40" />
        <div className="container-max relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <Link href="/smart-home" className="text-brand-muted text-sm hover:text-brand-primary transition-colors">Smart Home</Link>
              <span className="text-brand-muted/40">/</span>
              <span className="text-brand-accent text-sm">Garage Automation</span>
            </div>
            <span className="badge-green mb-5 block w-fit">Garage Automation</span>
            <h1 className="font-display text-5xl md:text-6xl font-black text-white leading-tight mb-6">
              Smart Garage<br />
              <span className="text-gradient-green">Door Automation</span>
            </h1>
            <p className="text-brand-muted text-xl leading-relaxed mb-8 max-w-2xl">
              Control and monitor your garage door from anywhere. Automated schedules, guest access,
              real-time alerts, and geo-fencing — your garage is now fully part of your smart home.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact?type=smart-home&service=garage-automation" className="btn-primary">
                Get a Free Quote <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="tel:+14047591882" className="btn-secondary">
                <Phone className="w-4 h-4" /> Call Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="led-line" />

      {/* Feature Cards */}
      <section className="section-pad bg-brand-dark">
        <div className="container-max">
          <div className="text-center mb-14">
            <h2 className="section-title">
              Your Garage, <span className="text-gradient-green">Smarter</span>
            </h2>
            <p className="section-subtitle">
              A smart garage system gives you full visibility and control over one of the largest entry points
              to your home — with minimal hardware and zero complexity.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map(({ icon: Icon, color, title, desc }) => (
              <div key={title} className="glow-card p-6 text-center">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ background: `${color}15`, border: `1px solid ${color}30` }}>
                  <Icon className="w-6 h-6" style={{ color }} />
                </div>
                <h3 className="font-display text-sm font-bold text-white mb-2">{title}</h3>
                <p className="text-brand-muted text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="led-line" />

      {/* Split content */}
      <section className="section-pad" style={{ background: '#070712' }}>
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="font-display text-3xl font-bold text-white mb-5">
                Why Automate Your <span className="text-gradient-green">Garage?</span>
              </h2>
              <p className="text-brand-muted text-base leading-relaxed mb-6">
                Your garage door is one of the most-used entry points in your home — and often the most
                overlooked when it comes to smart home automation. A smart garage controller adds security,
                convenience, and peace of mind that most homeowners quickly can't live without.
              </p>
              <p className="text-brand-muted text-base leading-relaxed mb-8">
                From simple retrofits that connect to your existing opener, to full new smart opener installations,
                Etrenzik installs and programs systems that work seamlessly with Alexa, Google Assistant, Apple HomeKit,
                and other smart home platforms.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {REASONS.map(({ icon: Icon, color, title, desc }) => (
                  <div key={title} className="glass-card p-4 rounded-xl border-l-2" style={{ borderColor: color }}>
                    <h4 className="font-display text-xs font-bold text-white mb-1">{title}</h4>
                    <p className="text-brand-muted text-xs leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-7 rounded-2xl">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-brand-accent/10 border border-brand-accent/30">
                  <DoorOpen className="w-5 h-5 text-brand-accent" />
                </div>
                <h3 className="font-display text-lg font-bold text-white">Garage Automation Services</h3>
              </div>
              <div className="space-y-3">
                {SERVICES.map((s) => (
                  <div key={s} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-brand-accent mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300 text-sm">{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="led-line" />

      {/* CTA */}
      <section className="section-pad bg-brand-dark">
        <div className="container-max text-center">
          <div className="max-w-2xl mx-auto">
            <DoorOpen className="w-12 h-12 text-brand-accent mx-auto mb-5" />
            <h2 className="section-title mb-4">Never Worry About Your Garage Again</h2>
            <p className="section-subtitle mb-8">
              Etrenzik installs and programs smart garage systems that give you total control and peace of mind —
              whether you're at home, at work, or on the other side of the world.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact?type=smart-home&service=garage-automation" className="btn-primary">
                Schedule a Consultation <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/smart-home" className="btn-secondary">← Back to Smart Home</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
