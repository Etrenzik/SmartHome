import Link from 'next/link'
import {
  Music, Speaker, Wifi, Radio, Smartphone, CheckCircle2,
  ArrowRight, Phone, Headphones, Volume2, PhoneCall
} from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Whole Home Audio Systems — Multi-Room Music by Etrenzik',
  description:
    'Etrenzik designs and installs whole home audio systems that deliver music to every room. Wired or wireless, single zone or multi-zone, Spotify & Pandora compatible.',
  alternates: { canonical: 'https://etrenzik.com/smart-home/whole-home-audio' },
}

const FEATURES = [
  { icon: Volume2, color: '#00d4ff', title: 'Multi-Room Streaming', desc: 'Play the same music everywhere or different music in different rooms simultaneously.' },
  { icon: Wifi, color: '#39ff14', title: 'Wired & Wireless', desc: 'Wired in-ceiling systems for pristine clarity or wireless for flexible whole-home coverage.' },
  { icon: Smartphone, color: '#a855f7', title: 'App & Voice Control', desc: 'Control your audio with a smartphone, tablet, or voice commands via Alexa and Google.' },
  { icon: Radio, color: '#ffd700', title: 'All Your Sources', desc: 'Access Spotify, Pandora, Apple Music, Sirius/XM, AM/FM, and more from one interface.' },
]

const SERVICES = [
  'In-ceiling & in-wall speakers (wired & wireless)',
  'Indoor & outdoor speaker placement',
  'Single source, single zone systems',
  'Single source, multiple zones',
  'Multiple sources, multiple zones',
  'HD stereo systems',
  'Pre-wiring for new construction',
  'Whole-home network audio integration',
  'Smartphone & tablet control setup',
  'Voice assistant pairing (Alexa, Google, Siri)',
]

const BRANDS = ['Sonos', 'Denon HEOS', 'Klipsch', 'Polk Audio', 'Bose', 'Yamaha MusicCast', 'Lutron']

export default function WholeHomeAudioPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[55vh] flex items-center section-pad bg-brand-dark overflow-hidden">
        <div className="orb w-[500px] h-[500px] bg-brand-primary/8 -top-32 -right-32" />
        <div className="bg-grid absolute inset-0 opacity-40" />
        <div className="container-max relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <Link href="/smart-home" className="text-brand-muted text-sm hover:text-brand-primary transition-colors">Smart Home</Link>
              <span className="text-brand-muted/40">/</span>
              <span className="text-brand-primary text-sm">Whole Home Audio</span>
            </div>
            <span className="badge-cyan mb-5 block w-fit">Audio Systems</span>
            <h1 className="font-display text-5xl md:text-6xl font-black text-white leading-tight mb-6">
              Whole Home<br />
              <span className="text-gradient">Audio</span>
            </h1>
            <p className="text-brand-muted text-xl leading-relaxed mb-8 max-w-2xl">
              Imagine all of your family's favorite music available through a single system, accessible
              anywhere in your home. Whether you're working, playing, or relaxing — your music follows you.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact?type=smart-home&service=audio" className="btn-primary">
                Get a Free Quote <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="tel:+14047591882" className="btn-secondary">
                <Phone className="w-4 h-4" /> Call Us Today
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
            <h2 className="section-title">Why Whole Home Audio?</h2>
            <p className="section-subtitle">
              Etrenzik's whole home audio systems create immediate, memorable experiences for
              all your guests the moment they walk through your front door.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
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

          {/* Content split */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl font-bold text-white mb-5">
                Custom Designed for <span className="text-gradient">Your Home</span>
              </h2>
              <p className="text-brand-muted leading-relaxed mb-4">
                Whole home audio can be distributed throughout your home with wired or wireless
                connections; however, most people consider pre-wiring in the main rooms or a
                dedicated listening area.
              </p>
              <p className="text-brand-muted leading-relaxed mb-4">
                Each audio system is customized, designed, and installed for our clients based on
                their family's individual needs. Users have full access and control of the music they
                want to hear on the interface they prefer, such as tablets and smartphones.
              </p>
              <p className="text-brand-muted leading-relaxed mb-8">
                Whole home audio can access CDs, iPods, AM/FM radio, Sirius/XM radio, and internet
                sources like Pandora, Spotify, and many more.
              </p>
              <div className="flex flex-wrap gap-2">
                {BRANDS.map((b) => (
                  <span key={b} className="badge-cyan text-xs">{b}</span>
                ))}
              </div>
            </div>

            {/* Services list */}
            <div className="glass-card p-7 rounded-2xl">
              <h3 className="font-display text-xl font-bold text-white mb-5">
                <span className="text-gradient">What We Offer</span>
              </h3>
              <ul className="space-y-3">
                {SERVICES.map((s) => (
                  <li key={s} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-brand-primary mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300 text-sm">{s}</span>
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
            <Headphones className="w-12 h-12 text-brand-primary mx-auto mb-5" />
            <h2 className="section-title mb-4">Ready to Hear the Difference?</h2>
            <p className="section-subtitle mb-8">
              Let's design a whole home audio system that matches your home, your taste, and your budget.
              Free design consultation included.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact?type=smart-home&service=audio" className="btn-primary">
                Schedule a Consultation <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/smart-home" className="btn-secondary">
                ← Back to Smart Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
