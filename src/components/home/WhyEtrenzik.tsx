import { Clock, Headphones, TrendingDown, Award, Package, Globe } from 'lucide-react'

const WHY_ITEMS = [
  {
    icon: Package,
    title: 'In-Stock — Ship Today',
    description: 'Massive inventory in Norcross, GA. Commercial panels, high bays, outdoor, street lights, controls — all in-stock and ready to move.',
    metric: '500+ SKUs in stock',
  },
  {
    icon: TrendingDown,
    title: 'Wholesale Pricing',
    description: 'Direct-to-business wholesale pricing. Volume discounts up to 15%. No middleman. DLC Premium products at prices that win.',
    metric: 'Up to 15% volume discount',
  },
  {
    icon: Award,
    title: 'DLC Premium Only',
    description: 'We stock DLC Premium products so your projects qualify for top-tier utility rebates. We even help you file the paperwork.',
    metric: '$45 avg utility rebate/fixture',
  },
  {
    icon: Headphones,
    title: 'AI-Powered 24/7 Support',
    description: 'Our AI assistant handles product Q&A, ROI calculations, rebate lookups, and lead capture around the clock. No waiting.',
    metric: '24/7/365 response time',
  },
  {
    icon: Clock,
    title: 'One-Stop Turnkey',
    description: 'Products + installation + audits + rebate filing + controls + EV charging — all from one partner. Simple.',
    metric: 'Full turnkey service',
  },
  {
    icon: Globe,
    title: 'Nationwide Coverage',
    description: 'Products ship nationwide. Installation via our network of licensed electrical contractors in every state.',
    metric: 'All 50 states served',
  },
]

export default function WhyEtrenzik() {
  return (
    <section className="section-pad bg-brand-card" id="why">
      <div className="container-max">
        <div className="text-center mb-16">
          <span className="badge-cyan mb-4">Why Etrenzik</span>
          <h2 className="section-title">
            The Smart Choice for<br />
            <span className="text-gradient">LED Lighting</span>
          </h2>
          <p className="section-subtitle">
            We&apos;re not just a supplier — we&apos;re your lighting partner. From audit to install to ongoing support,
            we make commercial LED easy.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_ITEMS.map((item, i) => {
            const Icon = item.icon
            return (
              <div key={item.title} className="glass-card p-6 relative overflow-hidden group hover:border-brand-primary/30 transition-all duration-300">
                {/* Number */}
                <div className="absolute top-4 right-4 font-display text-5xl font-black text-brand-primary/5 group-hover:text-brand-primary/10 transition-colors">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div className="w-12 h-12 rounded-xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-brand-primary" />
                </div>
                <h3 className="text-white font-bold text-base mb-2">{item.title}</h3>
                <p className="text-brand-muted text-sm leading-relaxed mb-4">{item.description}</p>
                <div className="text-brand-accent text-xs font-semibold font-mono">{item.metric}</div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
