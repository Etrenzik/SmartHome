import Link from 'next/link'
import { Blinds, Smartphone, Clock, Sun, Moon, Home, CheckCircle2, ArrowRight, Phone, Wind } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Smart Blinds & Motorized Shades — Etrenzik Smart Home',
  description:
    'Motorized blinds and smart shade automation for your home. Schedule, voice control, scene integration, and room-by-room privacy control with Alexa, Google, and Apple HomeKit.',
  alternates: { canonical: 'https://etrenzik.com/smart-home/smart-blinds' },
}

const FEATURES = [
  { icon: Smartphone, color: '#00d4ff', title: 'App & Voice Control', desc: 'Open, close, or adjust your blinds from your phone or with a voice command. Compatible with Alexa, Google Assistant, and Apple HomeKit.' },
  { icon: Clock, color: '#ffd700', title: 'Scheduled Automation', desc: 'Program your blinds to rise with the sun, close when you leave, and adjust throughout the day based on your schedule and light levels.' },
  { icon: Sun, color: '#ff8c00', title: 'Light & Privacy Control', desc: 'Fine-tune exactly how much light enters each room. Protect privacy while still enjoying natural light with precision shade positioning.' },
  { icon: Home, color: '#39ff14', title: 'Smart Home Integration', desc: 'Tie your blinds into your full smart home ecosystem — trigger shades based on temperature, time of day, presence, or custom scenes.' },
]

const SERVICES = [
  'Motorized blind & shade installation (Hunter Douglas, Lutron Serena, IKEA Tradfri)',
  'Custom fit cellular, roller, and Roman shade automation',
  'Whole-home blind scheduling & programming',
  'Room-by-room independent control setup',
  'Scene integration (Morning, Privacy, Movie Night, Away)',
  'Voice control setup (Alexa, Google, Siri/HomeKit)',
  'Temperature & light sensor-based automation',
  'Retrofit motorization of existing blinds & shades',
  'Smart home hub integration (Home Assistant, SmartThings, Apple Home)',
  'Multi-story & hard-to-reach window automation',
]

const BENEFITS = [
  { title: 'Comfort Without Moving', desc: 'Adjust all blinds in your home from bed, the couch, or anywhere — no cords to pull, no getting up.' },
  { title: 'Energy Savings', desc: 'Automated shades reduce solar heat gain in summer and retain warmth in winter, lowering heating and cooling bills.' },
  { title: 'Enhanced Privacy', desc: 'Schedule privacy shades to close automatically at dusk, or trigger instantly from your phone or a scene.' },
  { title: 'Safety for Children', desc: 'Cordless motorized blinds eliminate strangulation hazards while still offering full automated functionality.' },
  { title: 'Better Sleep', desc: 'Blackout shades that close on a schedule or automatically help regulate your sleep cycle effortlessly.' },
  { title: 'Impressive Aesthetics', desc: 'Clean, cord-free windows with precision motorized shades look stunning in any room or decor style.' },
]

export default function SmartBlindsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[55vh] flex items-center section-pad bg-brand-dark overflow-hidden">
        <div className="orb w-[500px] h-[500px] bg-brand-primary/5 -top-32 -right-32" />
        <div className="bg-grid absolute inset-0 opacity-40" />
        <div className="container-max relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <Link href="/smart-home" className="text-brand-muted text-sm hover:text-brand-primary transition-colors">Smart Home</Link>
              <span className="text-brand-muted/40">/</span>
              <span className="text-brand-primary text-sm">Smart Blinds</span>
            </div>
            <span className="badge-cyan mb-5 block w-fit">Smart Blinds</span>
            <h1 className="font-display text-5xl md:text-6xl font-black text-white leading-tight mb-6">
              Motorized Smart<br />
              <span className="text-gradient">Blinds &amp; Shades</span>
            </h1>
            <p className="text-brand-muted text-xl leading-relaxed mb-8 max-w-2xl">
              Automate your window coverings for perfect light control, privacy, and energy efficiency.
              Schedule, voice command, or integrate into any smart home scene — effortlessly.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact?type=smart-home&service=smart-blinds" className="btn-primary">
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
              Precision Control for <span className="text-gradient">Every Window</span>
            </h2>
            <p className="section-subtitle">
              Smart blinds let you command your entire home's window coverings with a tap, a word, or
              a pre-set schedule — no more climbing furniture or fiddling with cords.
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
                Why Choose <span className="text-gradient">Smart Shades?</span>
              </h2>
              <p className="text-brand-muted text-base leading-relaxed mb-6">
                Traditional blinds are a manual chore. Motorized smart shades integrate directly into your lifestyle —
                opening with sunrise, closing for privacy at night, adjusting with the temperature, or responding to
                your voice or a single tap.
              </p>
              <p className="text-brand-muted text-base leading-relaxed mb-8">
                Etrenzik works with leading brands like Hunter Douglas, Lutron Serena, and others to ensure you get
                the best-looking and most reliable motorized blinds for your home — professionally installed and
                calibrated to work flawlessly with your existing smart home platform.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {BENEFITS.map(({ title, desc }) => (
                  <div key={title} className="glass-card p-4 rounded-xl border-l-2 border-brand-primary">
                    <h4 className="font-display text-xs font-bold text-white mb-1">{title}</h4>
                    <p className="text-brand-muted text-xs leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-7 rounded-2xl">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-brand-primary/10 border border-brand-primary/30">
                  <Wind className="w-5 h-5 text-brand-primary" />
                </div>
                <h3 className="font-display text-lg font-bold text-white">Smart Blind Services</h3>
              </div>
              <div className="space-y-3">
                {SERVICES.map((s) => (
                  <div key={s} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-brand-primary mt-0.5 flex-shrink-0" />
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
            <Moon className="w-12 h-12 text-brand-primary mx-auto mb-5" />
            <h2 className="section-title mb-4">Automate Every Window in Your Home</h2>
            <p className="section-subtitle mb-8">
              From single-room retrofits to whole-home motorized shade installations — Etrenzik handles
              design, custom sizing, installation, and smart home integration.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact?type=smart-home&service=smart-blinds" className="btn-primary">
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
