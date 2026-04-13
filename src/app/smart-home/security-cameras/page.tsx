import Link from 'next/link'
import { ShieldCheck, Camera, Lock, Flame, Droplets, Smartphone, Bell, Eye, CheckCircle2, ArrowRight, Phone } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Security & Camera Systems — Etrenzik Smart Home',
  description:
    'Comprehensive smart home security: HD/4K cameras, smart locks, fire and CO detection, water leak sensors, 24/7 professional monitoring, and mobile access — all in one integrated system.',
  alternates: { canonical: 'https://etrenzik.com/smart-home/security-cameras' },
}

const FEATURES = [
  { icon: Camera, color: '#ff4545', title: 'HD & 4K Cameras', desc: 'Indoor and outdoor cameras with crisp HD and 4K resolution, night vision, two-way audio, and intelligent motion detection.' },
  { icon: Lock, color: '#00d4ff', title: 'Smart Locks', desc: 'Keypad, fingerprint, and app-based smart locks let you grant and revoke access, check who came and went, and lock/unlock remotely.' },
  { icon: Flame, color: '#ff8c00', title: 'Fire & CO Protection', desc: 'Smart smoke and carbon monoxide detectors that alert you instantly on your phone — and automatically notify emergency services.' },
  { icon: Droplets, color: '#39ff14', title: 'Water & Leak Detection', desc: 'Sensors under sinks, behind appliances, and in utility rooms detect moisture instantly before water damage becomes a disaster.' },
]

const FEATURES_2 = [
  { icon: Bell, color: '#ffd700', title: '24/7 Monitoring', desc: 'Professional monitoring services ensure that when an alarm triggers, help is on the way — day or night, whether you\'re home or away.' },
  { icon: Smartphone, color: '#00d4ff', title: 'Mobile Access', desc: 'Monitor live camera feeds, arm/disarm your system, receive alerts, and control all security devices directly from your smartphone.' },
  { icon: Eye, color: '#a855f7', title: 'Smart Detection', desc: 'AI-powered person, vehicle, and package detection reduces false alerts and keeps you informed about what actually matters.' },
  { icon: ShieldCheck, color: '#ff4545', title: 'Whole-Home Coverage', desc: 'Comprehensive protection for every entry point — doors, windows, garages, attics, basements, and mechanical rooms.' },
]

const SERVICES = [
  'Indoor & outdoor security camera installation (Ring, Nest, Arlo, Hikvision, Axis)',
  'Smart doorbell camera setup & programming',
  'Smart lock installation (Schlage, Yale, Kwikset Smart)',
  'Smart alarm system design, installation & monitoring setup',
  'Smoke & CO detector installation & smart integration',
  'Whole-home fire protection in attics, garages & mechanical rooms',
  'Water & flood leak sensor placement & integration',
  'Mobile alert & notification configuration',
  'Video storage & cloud backup setup',
  'Smart home platform integration (Ring Alarm, ADT, SimpliSafe)',
  'Multi-site monitoring for vacation homes or rental properties',
  'Package delivery detection & notification setup',
]

const PROTECTION_ZONES = [
  { label: 'Front Door', note: 'Smart lock + doorbell camera' },
  { label: 'Backyard & Patio', note: 'Weatherproof cameras + lighting' },
  { label: 'Interior Zones', note: 'Motion sensors + cameras' },
  { label: 'Garage', note: 'Camera + smart opener + sensor' },
  { label: 'Attic', note: 'Smoke & heat detection' },
  { label: 'Basement / Utility', note: 'Water sensors + CO detection' },
]

export default function SecurityCamerasPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[55vh] flex items-center section-pad bg-brand-dark overflow-hidden">
        <div className="orb w-[500px] h-[500px] bg-red-500/6 -top-32 -right-32" />
        <div className="bg-grid absolute inset-0 opacity-40" />
        <div className="container-max relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <Link href="/smart-home" className="text-brand-muted text-sm hover:text-brand-primary transition-colors">Smart Home</Link>
              <span className="text-brand-muted/40">/</span>
              <span className="text-red-400 text-sm">Security & Cameras</span>
            </div>
            <span className="inline-block mb-5 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest" style={{ background: '#ff454515', border: '1px solid #ff454530', color: '#ff4545' }}>Security Systems</span>
            <h1 className="font-display text-5xl md:text-6xl font-black text-white leading-tight mb-6">
              Smart Security &amp;<br />
              <span className="bg-gradient-to-r from-red-400 to-brand-primary bg-clip-text text-transparent">Camera Systems</span>
            </h1>
            <p className="text-brand-muted text-xl leading-relaxed mb-8 max-w-2xl">
              Protect what matters most. From HD cameras and smart locks to fire, CO, and water detection —
              Etrenzik designs and installs whole-home security systems with full smart home integration.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact?type=smart-home&service=security" className="btn-primary">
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

      {/* Feature Cards R1 */}
      <section className="section-pad bg-brand-dark">
        <div className="container-max">
          <div className="text-center mb-14">
            <h2 className="section-title">
              Complete <span className="bg-gradient-to-r from-red-400 to-brand-primary bg-clip-text text-transparent">Home Protection</span>
            </h2>
            <p className="section-subtitle">
              Smart security isn&apos;t just cameras — it&apos;s an integrated system that covers every entry point,
              every hazard, and every moment. Here&apos;s what we protect your home with.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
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

          {/* Feature Cards R2 */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES_2.map(({ icon: Icon, color, title, desc }) => (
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
                Protection for Every <span className="bg-gradient-to-r from-red-400 to-brand-primary bg-clip-text text-transparent">Zone of Your Home</span>
              </h2>
              <p className="text-brand-muted text-base leading-relaxed mb-6">
                True whole-home security means more than a camera at the front door. Etrenzik designs
                layered protection systems that cover every vulnerabile area — from entry points and garages
                to attics, utility rooms, and outdoor perimeters.
              </p>
              <p className="text-brand-muted text-base leading-relaxed mb-8">
                We work with leading brands like Ring, Nest, Arlo, ADT, and SimpliSafe to build a system
                tailored to your property, budget, and lifestyle. Every component integrates with your
                existing smart home platform for centralized control.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {PROTECTION_ZONES.map(({ label, note }) => (
                  <div key={label} className="glass-card p-4 rounded-xl border-l-2 border-red-500/50">
                    <h4 className="font-display text-xs font-bold text-white mb-1">{label}</h4>
                    <p className="text-brand-muted text-xs">{note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-7 rounded-2xl">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: '#ff454515', border: '1px solid #ff454530' }}>
                  <ShieldCheck className="w-5 h-5 text-red-400" />
                </div>
                <h3 className="font-display text-lg font-bold text-white">Security Services</h3>
              </div>
              <div className="space-y-3">
                {SERVICES.map((s) => (
                  <div key={s} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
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
            <ShieldCheck className="w-12 h-12 text-red-400 mx-auto mb-5" />
            <h2 className="section-title mb-4">Protect Your Home &amp; Family Today</h2>
            <p className="section-subtitle mb-8">
              Let Etrenzik design a comprehensive smart security system tailored to your home —
              with expert installation and full smart home integration.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact?type=smart-home&service=security" className="btn-primary">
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
