import Link from 'next/link'
import { Wifi, Globe, Satellite, Signal, Shield, Zap, CheckCircle2, ArrowRight, Phone, Router } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Home Networking, Wi-Fi & Starlink Installation by Etrenzik',
  description:
    'Fast, reliable whole-home Wi-Fi networks with zero dead zones. Mesh networking, Starlink satellite internet, cellular booster installation, and more.',
  alternates: { canonical: 'https://etrenzik.com/smart-home/networking-wifi' },
}

const FEATURES = [
  { icon: Wifi, color: '#39ff14', title: 'Whole-Home Coverage', desc: 'Mesh Wi-Fi systems that eliminate dead zones and deliver consistent signal to every corner of your home — indoors and out.' },
  { icon: Zap, color: '#00d4ff', title: 'Faster Performance', desc: 'High-performance equipment tailored to your home ensures faster speeds and a smoother online experience for every device.' },
  { icon: Satellite, color: '#ffd700', title: 'Starlink Integration', desc: 'High-speed, low-latency Starlink satellite internet for rural areas or as a reliable backup. Professional installation and integration.' },
  { icon: Shield, color: '#a855f7', title: 'Enhanced Security', desc: 'Network segmentation, secure guest Wi-Fi, parental controls, and firewall protection built in from the start.' },
]

const WIFI_SERVICES = [
  'Whole-home mesh Wi-Fi design & installation',
  'Access point placement for full coverage',
  'Indoor & outdoor Wi-Fi extension',
  'Wired Ethernet backbone installation',
  'Network switch & router configuration',
  'Guest network setup',
  'Parental controls & content filtering',
  'VPN & advanced firewall setup',
  'Wi-Fi calling enhancement',
  'Cellular signal booster installation',
]

const STARLINK_FEATURES = [
  { title: 'High-Speed Anywhere', desc: 'Bring broadband-level internet to rural homes and properties where traditional providers can\'t reach.' },
  { title: 'Low Latency', desc: 'Improved speeds and reduced lag compared to traditional satellite services — perfect for video calls, streaming, and gaming.' },
  { title: 'Seamless Integration', desc: 'Your Starlink dish connects directly into your home\'s Wi-Fi for strong, reliable coverage throughout your space.' },
  { title: 'Quick & Professional Setup', desc: 'We handle everything from dish mounting and cable routing to full integration with your home network.' },
]

const CONNECTIVITY_TYPES = [
  { label: 'Internet', icon: Globe },
  { label: 'Telephone', icon: Phone },
  { label: 'Television', icon: Signal },
  { label: 'Satellite', icon: Satellite },
  { label: 'Wireless', icon: Wifi },
  { label: 'Cable', icon: Router },
]

export default function NetworkingWifiPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[55vh] flex items-center section-pad bg-brand-dark overflow-hidden">
        <div className="orb w-[500px] h-[500px] bg-green-500/6 -top-32 -right-32" />
        <div className="bg-grid absolute inset-0 opacity-40" />
        <div className="container-max relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <Link href="/smart-home" className="text-brand-muted text-sm hover:text-brand-primary transition-colors">Smart Home</Link>
              <span className="text-brand-muted/40">/</span>
              <span className="text-brand-primary text-sm">Networking & Wi-Fi</span>
            </div>
            <span className="badge-green mb-5 block w-fit">Networking & Connectivity</span>
            <h1 className="font-display text-5xl md:text-6xl font-black text-white leading-tight mb-6">
              Networking &amp; Wi-Fi<br />
              <span className="text-gradient-green">Everywhere.</span>
            </h1>
            <p className="text-brand-muted text-xl leading-relaxed mb-8 max-w-2xl">
              Stay connected everywhere with fast, reliable networking designed for modern living.
              We build seamless Wi-Fi systems that deliver strong, consistent coverage to every
              corner of your home — indoors and out.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact?type=smart-home&service=networking" className="btn-primary">
                Get a Network Quote <ArrowRight className="w-4 h-4" />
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
              No More Dead Zones.<br />
              <span className="text-gradient-green">No More Slow Speeds.</span>
            </h2>
            <p className="section-subtitle">
              Using advanced mesh technology, your devices automatically connect to the best signal
              so you can stream, work, and browse without interruptions anywhere in your home.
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

          {/* Wi-Fi Services + Connectivity Types */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <div className="glass-card p-7 rounded-2xl">
              <h3 className="font-display text-xl font-bold text-white mb-5">
                Wi-Fi &amp; Network <span className="text-gradient">Services</span>
              </h3>
              <ul className="space-y-3">
                {WIFI_SERVICES.map((s) => (
                  <li key={s} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-brand-accent mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300 text-sm">{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-2xl font-bold text-white mb-4">
                All Connectivity Types <span className="text-gradient-green">Supported</span>
              </h3>
              <p className="text-brand-muted leading-relaxed mb-6">
                Whether you&apos;re on DSL, cable, or fiber, our networks are optimized to work with any
                internet provider and deliver the performance you expect. Struggling with dropped calls
                or weak cellular signal? We have solutions for that too.
              </p>
              <div className="grid grid-cols-3 gap-3 mb-6">
                {CONNECTIVITY_TYPES.map(({ label, icon: Icon }) => (
                  <div key={label} className="flex flex-col items-center gap-2 p-4 rounded-xl bg-brand-primary/5 border border-brand-primary/15">
                    <Icon className="w-5 h-5 text-brand-primary" />
                    <span className="text-xs font-semibold text-white">{label}</span>
                  </div>
                ))}
              </div>
              <p className="text-brand-muted text-sm leading-relaxed">
                If your current connection feels slow or unreliable, we&apos;ll upgrade your network with
                high-performance equipment tailored to your needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Starlink Section */}
      <section className="section-pad" style={{ background: '#070712' }}>
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="badge-gold mb-5 block w-fit">Satellite Internet</span>
              <h2 className="font-display text-4xl font-bold text-white mb-5">
                Starlink — High-Speed Internet <span className="text-gradient">Anywhere</span>
              </h2>
              <p className="text-brand-muted leading-relaxed mb-4">
                Stay connected no matter where you live with Starlink satellite internet — bringing
                high-speed, low-latency service to areas traditional providers can&apos;t reach.
              </p>
              <p className="text-brand-muted leading-relaxed mb-8">
                Stream, work, game, and browse with confidence thanks to improved speeds and reduced
                lag. Break free from connectivity limitations and experience internet designed for modern
                living — anywhere.
              </p>
              <Link href="/contact?type=smart-home&service=starlink" className="btn-primary">
                Get Starlink Installed <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {STARLINK_FEATURES.map(({ title, desc }) => (
                <div key={title} className="glow-card p-5">
                  <Satellite className="w-6 h-6 text-brand-gold mb-3" />
                  <h4 className="font-display text-sm font-bold text-white mb-2">{title}</h4>
                  <p className="text-brand-muted text-xs leading-relaxed">{desc}</p>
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
            <Router className="w-12 h-12 text-brand-accent mx-auto mb-5" />
            <h2 className="section-title mb-4">Ready for Reliable Whole-Home Wi-Fi?</h2>
            <p className="section-subtitle mb-8">
              We&apos;ll assess your home and design a network that delivers fast, reliable coverage
              everywhere you need it. Free consultation included.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact?type=smart-home&service=networking" className="btn-primary">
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
