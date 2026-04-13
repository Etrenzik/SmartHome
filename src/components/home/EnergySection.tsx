import Link from 'next/link'
import { DollarSign, Leaf, BarChart3, ArrowRight, CheckCircle2 } from 'lucide-react'

const ENERGY_HIGHLIGHTS = [
  {
    icon: DollarSign,
    title: 'Utility Rebates',
    description: 'DLC Premium products qualify for $25–$75 per fixture in utility rebates. We handle all the paperwork.',
    stat: '$45 avg/fixture',
    color: '#ffd700',
  },
  {
    icon: Leaf,
    title: 'ESG & CO₂ Tracking',
    description: 'Real-time CO₂ reduction reporting. SDG-aligned impact metrics for your sustainability reports.',
    stat: '0.85 lbs CO₂/kWh',
    color: '#39ff14',
  },
  {
    icon: BarChart3,
    title: 'SREC Revenue',
    description: 'Solar Renewable Energy Credits can add significant revenue. GA Power + federal incentives stack.',
    stat: 'Up to $400/MWh',
    color: '#00d4ff',
  },
]

const COMPLIANCE_ITEMS = [
  'ASHRAE 90.1-2019 Lighting Power Density',
  'IES RP-1: Office Illuminance Standards',
  'California Title 24 Part 6',
  'IECC 2021 Federal Energy Code',
  'Georgia Energy Code (2015 IECC)',
  'DLC 5.1 Premium Certification',
  'ENERGY STAR Product Specification',
  'EPA Section 179D Tax Deduction',
  'USDA REAP Grant Eligibility',
  'LEED v4.1 EA Credit Compliance',
]

export default function EnergySection() {
  return (
    <section className="section-pad bg-gradient-to-b from-brand-dark to-brand-card" id="energy">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: content */}
          <div>
            <span className="badge-green mb-4">Energy & ESG</span>
            <h2 className="section-title mb-6">
              Maximize Savings.<br />
              <span className="text-gradient-green">Minimize Impact.</span>
            </h2>
            <p className="text-brand-muted text-lg leading-relaxed mb-8">
              Every Etrenzik project comes with a full energy analysis — ROI calculation,
              utility rebate identification, CO₂ reduction metrics, and compliance verification
              against all relevant energy codes.
            </p>

            {/* Energy highlights */}
            <div className="space-y-5 mb-10">
              {ENERGY_HIGHLIGHTS.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.title} className="flex items-start gap-4">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${item.color}15`, border: `1px solid ${item.color}30` }}
                    >
                      <Icon style={{ color: item.color }} className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-white font-semibold text-sm">{item.title}</h3>
                        <span className="font-mono text-xs font-bold" style={{ color: item.color }}>{item.stat}</span>
                      </div>
                      <p className="text-brand-muted text-xs leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="flex gap-4 flex-wrap">
              <Link href="/energy#calculator" className="btn-accent">
                Calculate ROI <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/energy#rebates" className="btn-secondary">
                Find My Rebates
              </Link>
            </div>
          </div>

          {/* Right: compliance card */}
          <div className="glass-card p-8">
            <h3 className="font-display font-bold text-white text-lg mb-6 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-brand-accent" />
              Energy Code & Standard Compliance
            </h3>
            <ul className="space-y-3">
              {COMPLIANCE_ITEMS.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-accent flex-shrink-0" />
                  <span className="text-sm text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
            <div className="led-line my-6" />
            <p className="text-xs text-brand-muted">
              All products sourced by Etrenzik are vetted for current energy code compliance.
              Our team stays current with DLC, ENERGY STAR, and utility rebate program changes so you don&apos;t have to.
            </p>
            <Link href="/energy#energy-codes" className="text-brand-primary text-xs font-semibold mt-3 inline-flex items-center gap-1 hover:gap-2 transition-all">
              View Energy Code Details <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
