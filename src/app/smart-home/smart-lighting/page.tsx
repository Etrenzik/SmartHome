import Link from 'next/link'
import { Lightbulb, Thermometer, Clock, Moon, Smartphone, Leaf, CheckCircle2, ArrowRight, Phone } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Smart Lighting & Climate Control — Etrenzik Smart Home',
  description:
    'Automate lighting scenes, schedules, and temperature control with smart home technology. Voice control, occupancy sensing, sunrise/sunset automation, and smart thermostat installation.',
  alternates: { canonical: 'https://etrenzik.com/smart-home/smart-lighting' },
}

const LIGHTING_FEATURES = [
  { icon: Smartphone, color: '#ffd700', title: 'App & Voice Control', desc: 'Adjust brightness, color temperature, and ambiance with a tap or voice command — Alexa, Google, and Apple HomeKit compatible.' },
  { icon: Clock, color: '#00d4ff', title: 'Schedules & Scenes', desc: 'Set lighting schedules, create custom scenes for any mood, and automate your lights to respond to your daily routine.' },
  { icon: Moon, color: '#a855f7', title: 'Sunrise & Security', desc: 'Wake up gently with a gradual sunrise effect, or deter intruders with lights that turn on automatically while you\'re away.' },
  { icon: Leaf, color: '#39ff14', title: 'Energy Efficient', desc: 'Smart lighting reduces energy consumption by ensuring lights are only on when and where they\'re needed. Track usage in real time.' },
]

const CLIMATE_FEATURES = [
  { icon: Thermometer, color: '#ff4545', title: 'Smart Thermostats', desc: 'Smart thermostats learn your preferences and adjust automatically based on your schedule, occupancy, and the weather outside.' },
  { icon: Clock, color: '#00d4ff', title: 'Schedule-Based Control', desc: 'Set precise schedules for heating and cooling. Return home to the perfect temperature without wasting energy.' },
  { icon: Smartphone, color: '#a855f7', title: 'Remote Control', desc: 'Fine-tune your environment from anywhere in real time. Adjust temperature from your phone before you arrive home.' },
  { icon: Leaf, color: '#39ff14', title: 'Maximize Savings', desc: 'Reduce HVAC energy use significantly by automating temperature control around occupancy and daily schedules.' },
]

const LIGHTING_SERVICES = [
  'Smart dimmer & switch installation (Lutron, Leviton)',
  'Smart bulb & fixture setup',
  'Whole-home lighting automation programming',
  'Occupancy & motion sensor setup',
  'Daylight harvesting configuration',
  'Scene creation (Morning, Evening, Movie Night, Away)',
  'Sunrise/sunset automation',
  'Security lighting automation',
  'Voice assistant integration (Alexa, Google, HomeKit)',
  'Outdoor smart lighting control',
]

const CLIMATE_SERVICES = [
  'Smart thermostat installation & programming (Nest, Ecobee, Honeywell)',
  'Multi-zone temperature control setup',
  'Schedule-based HVAC automation',
  'Occupancy-based temperature control',
  'Away mode & vacation scheduling',
  'Whole-home climate monitoring',
  'Humidity & air quality sensor integration',
  'Smart vent installation',
]

export default function SmartLightingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[55vh] flex items-center section-pad bg-brand-dark overflow-hidden">
        <div className="orb w-[500px] h-[500px] bg-yellow-500/6 -top-32 -right-32" />
        <div className="bg-grid absolute inset-0 opacity-40" />
        <div className="container-max relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <Link href="/smart-home" className="text-brand-muted text-sm hover:text-brand-primary transition-colors">Smart Home</Link>
              <span className="text-brand-muted/40">/</span>
              <span className="text-brand-primary text-sm">Smart Lighting & Climate</span>
            </div>
            <span className="badge-gold mb-5 block w-fit">Lighting & Climate</span>
            <h1 className="font-display text-5xl md:text-6xl font-black text-white leading-tight mb-6">
              Smart Lighting &amp;<br />
              <span className="bg-gradient-to-r from-yellow-400 to-brand-primary bg-clip-text text-transparent">Climate Control</span>
            </h1>
            <p className="text-brand-muted text-xl leading-relaxed mb-8 max-w-2xl">
              Transform the way your home looks, feels, and breathes. With just a tap or voice command,
              adjust lighting scenes and temperature to match any moment — and save energy every day.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact?type=smart-home&service=lighting" className="btn-primary">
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

      {/* Smart Lighting */}
      <section className="section-pad bg-brand-dark">
        <div className="container-max">
          <div className="text-center mb-14">
            <span className="badge-gold mb-4 block w-fit mx-auto">Smart Lighting</span>
            <h2 className="section-title">
              Beautiful, Efficient &amp; <span className="text-gradient">Intuitive</span>
            </h2>
            <p className="section-subtitle">
              Smart home lighting goes beyond simple on and off. Set schedules, create custom scenes,
              and bring your home to life while saving energy and simplifying everyday living.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {LIGHTING_FEATURES.map(({ icon: Icon, color, title, desc }) => (
              <div key={title} className="glow-card p-6 text-center">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ background: `${color}15`, border: `1px solid ${color}30` }}>
                  <Icon className="w-6 h-6" style={{ color }} />
                </div>
                <h3 className="font-display text-sm font-bold text-white mb-2">{title}</h3>
                <p className="text-brand-muted text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <div className="glass-card p-7 rounded-2xl">
            <h3 className="font-display text-xl font-bold text-white mb-5">Lighting <span className="text-gradient">Services</span></h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {LIGHTING_SERVICES.map((s) => (
                <div key={s} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-brand-gold mt-0.5 flex-shrink-0" />
                  <span className="text-gray-300 text-sm">{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="led-line" />

      {/* Smart Climate */}
      <section className="section-pad" style={{ background: '#070712' }}>
        <div className="container-max">
          <div className="text-center mb-14">
            <span className="badge-cyan mb-4 block w-fit mx-auto" style={{ borderColor: '#ff454530', color: '#ff4545', background: '#ff454515' }}>Smart Climate</span>
            <h2 className="section-title">
              Comfort That <span className="bg-gradient-to-r from-red-400 to-brand-primary bg-clip-text text-transparent">Adapts to You</span>
            </h2>
            <p className="section-subtitle">
              Smart thermostats learn your preferences and adjust automatically based on your schedule,
              occupancy, and even the weather — ensuring comfort when you need it and savings when you don&apos;t.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {CLIMATE_FEATURES.map(({ icon: Icon, color, title, desc }) => (
              <div key={title} className="glow-card p-6 text-center">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ background: `${color}15`, border: `1px solid ${color}30` }}>
                  <Icon className="w-6 h-6" style={{ color }} />
                </div>
                <h3 className="font-display text-sm font-bold text-white mb-2">{title}</h3>
                <p className="text-brand-muted text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <div className="glass-card p-7 rounded-2xl">
            <h3 className="font-display text-xl font-bold text-white mb-5">Climate Control <span className="text-gradient">Services</span></h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {CLIMATE_SERVICES.map((s) => (
                <div key={s} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-300 text-sm">{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="led-line" />

      {/* CTA */}
      <section className="section-pad bg-brand-dark">
        <div className="container-max text-center">
          <div className="max-w-2xl mx-auto">
            <div className="flex justify-center gap-4 mb-5">
              <Lightbulb className="w-10 h-10 text-brand-gold" />
              <Thermometer className="w-10 h-10 text-red-400" />
            </div>
            <h2 className="section-title mb-4">Ready for a Smarter, More Comfortable Home?</h2>
            <p className="section-subtitle mb-8">
              From waking up to the ideal temperature to coming home to a perfectly lit space —
              let&apos;s design your smart lighting and climate system today.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact?type=smart-home&service=lighting" className="btn-primary">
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
