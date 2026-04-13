import Link from 'next/link'
import { Volume2, Mic, Monitor, Film, Smartphone, CheckCircle2, ArrowRight, Phone } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Surround Sound & Home Theaters — Custom Installation by Etrenzik',
  description:
    'Custom home theater and surround sound systems by Etrenzik. Projectors, 4K displays, Dolby Atmos, in-wall speakers, and smart control. Turn every night into movie night.',
  alternates: { canonical: 'https://etrenzik.com/smart-home/home-theater' },
}

const FEATURES = [
  { icon: Volume2, color: '#a855f7', title: 'Immersive Surround Sound', desc: 'Feel every moment with room-filling audio that places you right in the center of the action — Dolby Atmos and DTS:X compatible.' },
  { icon: Monitor, color: '#00d4ff', title: 'Stunning Visuals', desc: 'From 4K OLED displays to full-scale projection systems, we deliver crystal-clear visuals in any room or dedicated space.' },
  { icon: Smartphone, color: '#39ff14', title: 'Smart Integration', desc: 'Control your full theater experience — TV, sound, streaming, lighting, blinds — from a single intuitive app or voice command.' },
  { icon: Mic, color: '#ffd700', title: 'Voice Control', desc: 'Use voice or smartphone to control TV, music, and speakers without touching a remote.' },
]

const WHAT_WE_DO = [
  'Custom dedicated home theater design',
  'Surround sound systems (5.1, 7.1, Dolby Atmos)',
  'Projectors & drop-down screens',
  '4K and 8K OLED / QLED displays',
  'In-wall and in-ceiling speaker installation',
  'Acoustic treatment & soundproofing',
  'Multi-room entertainment control',
  'Set up control via phone, voice, or remote',
  'Streaming device integration (Apple TV, Roku, etc.)',
  'Seating & room layout consultation',
  'Rack, wiring, and equipment installation',
]

const EQUIPMENT = ['Sony', 'Samsung', 'LG OLED', 'Epson Projectors', 'Klipsch', 'Polk Audio', 'Denon', 'Marantz', 'Sonos Arc', 'Apple TV 4K']

export default function HomeTheaterPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[55vh] flex items-center section-pad bg-brand-dark overflow-hidden">
        <div className="orb w-[500px] h-[500px] bg-purple-500/8 -top-32 -right-32" />
        <div className="bg-grid absolute inset-0 opacity-40" />
        <div className="container-max relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <Link href="/smart-home" className="text-brand-muted text-sm hover:text-brand-primary transition-colors">Smart Home</Link>
              <span className="text-brand-muted/40">/</span>
              <span className="text-brand-primary text-sm">Home Theater</span>
            </div>
            <span className="badge-cyan mb-5 block w-fit" style={{ borderColor: '#a855f750', color: '#a855f7', background: '#a855f715' }}>Home Theater</span>
            <h1 className="font-display text-5xl md:text-6xl font-black text-white leading-tight mb-6">
              Surround Sound &amp;<br />
              <span className="bg-gradient-to-r from-purple-400 to-brand-primary bg-clip-text text-transparent">Home Theaters</span>
            </h1>
            <p className="text-brand-muted text-xl leading-relaxed mb-8 max-w-2xl">
              Bring the cinematic experience home with immersive surround sound and custom theater solutions.
              Rich, room-filling audio places you right in the center of the action.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact?type=smart-home&service=theater" className="btn-primary">
                Design My Theater <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="tel:+14047591882" className="btn-secondary">
                <Phone className="w-4 h-4" /> Call Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="led-line" />

      {/* Features */}
      <section className="section-pad bg-brand-dark">
        <div className="container-max">
          <div className="text-center mb-14">
            <h2 className="section-title">
              Your Home.<br />
              <span className="bg-gradient-to-r from-purple-400 to-brand-primary bg-clip-text text-transparent">Your Cinema.</span>
            </h2>
            <p className="section-subtitle">
              Crisp dialogue, deep bass, and precise sound placement transform ordinary viewing into
              something extraordinary. Designed to match your space and lifestyle.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {FEATURES.map(({ icon: Icon, color, title, desc }) => (
              <div key={title} className="glow-card p-6 text-center" style={{ borderColor: color + '20' }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ background: `${color}15`, border: `1px solid ${color}30` }}>
                  <Icon className="w-6 h-6" style={{ color }} />
                </div>
                <h3 className="font-display text-sm font-bold text-white mb-2">{title}</h3>
                <p className="text-brand-muted text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          {/* Main content grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="font-display text-3xl font-bold text-white mb-5">
                Make Your Home the <span className="bg-gradient-to-r from-purple-400 to-brand-primary bg-clip-text text-transparent">Ultimate Destination</span>
              </h2>
              <p className="text-brand-muted leading-relaxed mb-4">
                Modern home theater systems blend cutting-edge technology with seamless control.
                From discreet in-wall speakers to full-scale theater setups, you can enjoy powerful
                performance without sacrificing style.
              </p>
              <p className="text-brand-muted leading-relaxed mb-4">
                With intuitive controls and smart integration, your perfect entertainment experience
                is always just a tap away. Turn every night into movie night and make your home the
                ultimate destination for entertainment.
              </p>
              <p className="text-brand-muted leading-relaxed mb-8">
                Whether you&apos;re watching the latest blockbuster, streaming your favorite series, or
                gaming with friends — the experience is designed to impress.
              </p>
              <div>
                <div className="text-xs font-semibold text-brand-muted uppercase tracking-widest mb-3">Trusted Brands We Install</div>
                <div className="flex flex-wrap gap-2">
                  {EQUIPMENT.map((e) => (
                    <span key={e} className="px-3 py-1 rounded-full text-xs font-medium bg-brand-card border border-brand-border text-gray-400">{e}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="glass-card p-7 rounded-2xl">
              <h3 className="font-display text-xl font-bold text-white mb-5">
                <span className="text-gradient">What We Offer</span>
              </h3>
              <ul className="space-y-3">
                {WHAT_WE_DO.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="led-line" />

      {/* CTA */}
      <section className="section-pad" style={{ background: '#070712' }}>
        <div className="container-max text-center">
          <div className="max-w-2xl mx-auto">
            <Film className="w-12 h-12 text-purple-400 mx-auto mb-5" />
            <h2 className="section-title mb-4">Ready for Movie Night — Every Night?</h2>
            <p className="section-subtitle mb-8">
              Let us design and install a custom theater or surround sound system that transforms
              your space. Free design consultation included.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact?type=smart-home&service=theater" className="btn-primary">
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
