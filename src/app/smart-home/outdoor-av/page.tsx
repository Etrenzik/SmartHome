import Link from 'next/link'
import { Speaker, Monitor, Sunset, Lamp, Smartphone, CloudRain, Music, CheckCircle2, ArrowRight, Phone } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Outdoor AV & Lighting — Etrenzik Smart Home',
  description:
    'Weather-resistant outdoor speakers, displays, landscape lighting, and smart scene control. Extend your smart home experience into your backyard and beyond.',
  alternates: { canonical: 'https://etrenzik.com/smart-home/outdoor-av' },
}

const FEATURES = [
  { icon: Speaker, color: '#ff8c00', title: 'Outdoor Audio', desc: 'Weather-resistant speakers deliver crystal-clear sound for patios, pools, decks, and backyards — blending seamlessly into any landscape.' },
  { icon: Monitor, color: '#00d4ff', title: 'Outdoor Video', desc: 'Weatherproof outdoor TVs and displays bring movies, sports, and entertainment outside. Enjoy cinema-quality visuals in any environment.' },
  { icon: Lamp, color: '#ffd700', title: 'Landscape Lighting', desc: 'Professionally designed landscape and pathway lighting creates ambiance, highlights architectural features, and enhances curb appeal.' },
  { icon: Smartphone, color: '#39ff14', title: 'Smart Scene Control', desc: 'Control your entire outdoor environment from one app. Set scenes for entertaining, relaxing, or a quiet evening with just one tap.' },
]

const SERVICES = [
  'Weather-resistant outdoor speaker installation & calibration',
  'Outdoor TV & weatherproof display mounting',
  'Landscape & garden LED lighting design & installation',
  'Pathway, driveway, and step lighting',
  'Pool & water feature lighting',
  'Patio string light & pergola lighting automation',
  'Smart outdoor lighting scene programming',
  'Voice control integration (Alexa, Google Assistant, Siri)',
  'Outdoor audio zoning & multi-source control',
  'Integration with interior smart home systems',
  'Motorized awning & outdoor shade automation',
  'Sunset/sunrise & motion-based lighting automation',
]

const USE_CASES = [
  { title: 'Backyard Entertaining', desc: 'Perfect music, ambient lighting, and an outdoor screen — all activated with a single scene.' },
  { title: 'Family Movie Nights', desc: 'Weatherproof outdoor projector setups for unforgettable alfresco movie experiences.' },
  { title: 'Pool & Patio Ambiance', desc: 'Underwater LED color changing, synchronized with outdoor audio for any mood.' },
  { title: 'Security & Curb Appeal', desc: 'Motion-activated pathway and perimeter lighting deters trespassers while beautifying your property.' },
]

export default function OutdoorAVPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[55vh] flex items-center section-pad bg-brand-dark overflow-hidden">
        <div className="orb w-[500px] h-[500px] bg-orange-500/6 -top-32 -left-32" />
        <div className="bg-grid absolute inset-0 opacity-40" />
        <div className="container-max relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <Link href="/smart-home" className="text-brand-muted text-sm hover:text-brand-primary transition-colors">Smart Home</Link>
              <span className="text-brand-muted/40">/</span>
              <span className="text-[#ff8c00] text-sm">Outdoor AV & Lighting</span>
            </div>
            <span className="inline-block mb-5 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest" style={{ background: '#ff8c0015', border: '1px solid #ff8c0030', color: '#ff8c00' }}>Outdoor Living</span>
            <h1 className="font-display text-5xl md:text-6xl font-black text-white leading-tight mb-6">
              Outdoor AV &amp;<br />
              <span className="bg-gradient-to-r from-orange-400 to-brand-gold bg-clip-text text-transparent">Landscape Lighting</span>
            </h1>
            <p className="text-brand-muted text-xl leading-relaxed mb-8 max-w-2xl">
              Bring your outdoor living spaces to life. Weather-resistant audio, stunning outdoor displays,
              and intelligent landscape lighting transform your backyard into a true extension of your smart home.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact?type=smart-home&service=outdoor-av" className="btn-primary">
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
              Your Backyard, Fully <span className="bg-gradient-to-r from-orange-400 to-brand-gold bg-clip-text text-transparent">Connected</span>
            </h2>
            <p className="section-subtitle">
              Everything you love about your indoor smart home — brought outside into the fresh air.
              Weather-resistant, durable, and beautifully designed.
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
                The Outdoors, <span className="bg-gradient-to-r from-orange-400 to-brand-gold bg-clip-text text-transparent">Reimagined</span>
              </h2>
              <p className="text-brand-muted text-base leading-relaxed mb-6">
                Your backyard deserves the same level of automation, quality, and attention as any room inside your home.
                Whether you're hosting a party, watching the game outdoors, or enjoying a quiet evening by the fire pit,
                Etrenzik designs and installs outdoor entertainment systems that are built to last through any weather.
              </p>
              <p className="text-brand-muted text-base leading-relaxed mb-8">
                Our landscape lighting designs enhance your property's beauty, safety, and security — automatically
                adapting to the time of day or your custom scenes. Control everything with your voice or phone, or let
                automation handle it all for you.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {USE_CASES.map(({ title, desc }) => (
                  <div key={title} className="glass-card p-4 rounded-xl border-l-2" style={{ borderColor: '#ff8c00' }}>
                    <h4 className="font-display text-xs font-bold text-white mb-1">{title}</h4>
                    <p className="text-brand-muted text-xs leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-7 rounded-2xl">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: '#ff8c0015', border: '1px solid #ff8c0030' }}>
                  <Sunset className="w-5 h-5 text-[#ff8c00]" />
                </div>
                <h3 className="font-display text-lg font-bold text-white">Outdoor Services</h3>
              </div>
              <div className="space-y-3">
                {SERVICES.map((s) => (
                  <div key={s} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: '#ff8c00' }} />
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
            <Sunset className="w-12 h-12 mx-auto mb-5" style={{ color: '#ff8c00' }} />
            <h2 className="section-title mb-4">Bring the Smart Home Outside</h2>
            <p className="section-subtitle mb-8">
              Let's design an outdoor audio, video, and lighting system that elevates every moment outdoors.
              Contact Etrenzik for a free consultation and site assessment.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact?type=smart-home&service=outdoor-av" className="btn-primary">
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
