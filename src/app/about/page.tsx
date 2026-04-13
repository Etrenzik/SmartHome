import type { Metadata } from 'next'
import { Zap, Award, Users, TrendingUp, Shield, Globe, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Etrenzik | LED Lighting & Energy Solutions | Norcross, GA',
  description: 'Learn about Etrenzik — the Southeast\'s leading wholesale LED lighting and energy solutions company. DLC-listed products, certified electricians, energy audits, and expert installations in Norcross, GA.',
}

const TEAM = [
  { name: 'Eric Trenzik', role: 'Founder & CEO', bio: '20+ years in electrical contracting and energy solutions. Licensed Master Electrician, GA License #EN213245.' },
  { name: 'Sarah Mitchell', role: 'Energy Consultant', bio: 'Certified Energy Auditor (CEA), specializing in ASHRAE 90.1 compliance and utility rebate maximization.' },
  { name: 'Marcus Johnson', role: 'LED Lighting Specialist', bio: 'DesignLights Consortium (DLC) product expert. Manages our 500+ product catalog and technical specifications.' },
  { name: 'Diana Reyes', role: 'Project Manager', bio: '10 years managing commercial and industrial LED retrofit projects across the Southeast.' },
]

const CERTS = [
  { name: 'DLC Qualified', desc: 'DesignLights Consortium', color: 'from-blue-500 to-cyan-500' },
  { name: 'ENERGY STAR', desc: 'EPA Certified Products', color: 'from-green-500 to-emerald-500' },
  { name: 'UL Listed', desc: 'Underwriters Laboratories', color: 'from-yellow-500 to-orange-500' },
  { name: 'GA Licensed', desc: 'Electrical Contractor', color: 'from-purple-500 to-pink-500' },
  { name: 'NABCEP', desc: 'Solar + Storage', color: 'from-cyan-500 to-blue-500' },
  { name: 'ISO 9001', desc: 'Quality Management', color: 'from-red-500 to-rose-500' },
]

const MILESTONES = [
  { year: '2008', event: 'Founded in Norcross, GA as electrical contracting firm' },
  { year: '2012', event: 'Expanded into LED lighting distribution and retrofit projects' },
  { year: '2016', event: 'Became DLC Qualified Products dealer. First 1-million sq ft retrofit' },
  { year: '2019', event: 'Launched smart controls and IoT building solutions practice' },
  { year: '2021', event: 'Added EV charging station installation and service division' },
  { year: '2023', event: 'Surpassed 50,000 LED fixtures installed across SE United States' },
  { year: '2024', event: 'Launched AI-powered energy audit and ROI modeling platform' },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#050510] text-white pt-24">
      {/* Hero */}
      <section className="py-20 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-900/20 to-transparent pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full px-4 py-2 mb-6">
            <Zap className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-400 text-sm font-medium">Norcross, GA — Serving the Southeast Since 2008</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            The LED Lighting Experts<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-green-400">Built for Your Bottom Line</span>
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed">
            Etrenzik is a wholesale LED lighting supplier and certified electrical contractor based in Norcross, GA. We help commercial, industrial, and municipal clients cut energy costs, earn utility rebates, and meet energy codes — all from one trusted partner.
          </p>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y border-white/10 bg-white/5">
        <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { n: '50,000+', l: 'Fixtures Installed' },
            { n: '500+', l: 'Products In Stock' },
            { n: '$12M+', l: 'Client Savings Generated' },
            { n: '15+', l: 'Years in Business' },
          ].map(({ n, l }) => (
            <div key={l}>
              <div className="text-3xl font-bold text-cyan-400">{n}</div>
              <div className="text-gray-400 text-sm mt-1">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-7xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            Energy waste is a real business problem. The average commercial building wastes 30% of the energy it consumes — and lighting accounts for up to 40% of electrical costs. We exist to fix that.
          </p>
          <p className="text-gray-300 leading-relaxed mb-6">
            From our warehouse in Norcross, we stock hundreds of DLC-qualified LED fixtures ready to ship same-day. Our in-house energy consultants calculate your exact ROI, maximum utility rebates, and compliance with ASHRAE 90.1 before we sell you a single bulb.
          </p>
          <div className="space-y-3">
            {[
              'DLC & ENERGY STAR certified products only',
              'Utility rebate maximization on every project',
              'Licensed electricians for turnkey installations',
              'ASHRAE 90.1 and Title 24 compliance support',
              'Net-zero and ESG reporting for sustainability goals',
            ].map(item => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 shrink-0" />
                <span className="text-gray-300">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { Icon: Zap, title: 'Energy Savings', desc: 'Average 70% reduction in lighting energy costs' },
            { Icon: Award, title: 'Certified Quality', desc: 'All products are DLC-qualified with full specs' },
            { Icon: Users, title: 'Local Experts', desc: 'Georgia-based team with Southeast market expertise' },
            { Icon: TrendingUp, title: 'Fast ROI', desc: 'Most projects achieve payback in 18–30 months' },
            { Icon: Shield, title: 'Compliance', desc: 'ASHRAE 90.1 and local energy code support' },
            { Icon: Globe, title: 'ESG Reporting', desc: 'CO₂ reduction and sustainability metrics for reporting' },
          ].map(({ Icon, title, desc }) => (
            <div key={title} className="bg-white/5 rounded-xl p-4 border border-white/10">
              <Icon className="w-6 h-6 text-cyan-400 mb-2" />
              <div className="font-semibold text-sm mb-1">{title}</div>
              <div className="text-gray-400 text-xs">{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center mb-12">Our Journey</h2>
        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400 to-transparent" />
          <div className="space-y-8 pl-16">
            {MILESTONES.map(({ year, event }) => (
              <div key={year} className="relative">
                <div className="absolute -left-10 top-0 w-4 h-4 rounded-full bg-cyan-400 border-2 border-[#050510]" />
                <div className="text-cyan-400 font-bold text-sm mb-1">{year}</div>
                <div className="text-gray-300">{event}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center mb-4">Our Team</h2>
        <p className="text-gray-400 text-center mb-12 max-w-xl mx-auto">The lighting and energy professionals behind every project</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM.map(({ name, role, bio }) => (
            <div key={name} className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-cyan-500/30 transition-colors">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-2xl font-bold mb-4">
                {name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="font-bold text-lg mb-1">{name}</div>
              <div className="text-cyan-400 text-sm mb-3">{role}</div>
              <div className="text-gray-400 text-sm leading-relaxed">{bio}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="max-w-7xl mx-auto px-4 pb-24">
        <h2 className="text-3xl font-bold text-center mb-12">Certifications & Partnerships</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CERTS.map(({ name, desc, color }) => (
            <div key={name} className="bg-white/5 rounded-2xl p-5 border border-white/10 text-center hover:bg-white/10 transition-colors">
              <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${color} mx-auto mb-3 flex items-center justify-center text-white font-bold text-xs`}>
                {name.slice(0, 2)}
              </div>
              <div className="font-bold text-sm mb-1">{name}</div>
              <div className="text-gray-500 text-xs">{desc}</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
