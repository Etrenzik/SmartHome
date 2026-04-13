const TESTIMONIALS = [
  {
    name: 'Marcus T.',
    role: 'Facilities Director',
    company: 'Distribution Center, Atlanta, GA',
    quote: 'Etrenzik retrofitted our entire 200,000 sq ft warehouse with LED high bays. We went from 400W metal halide to 150W LED. The energy bills speak for themselves — we\'re saving $8,400 a month.',
    savings: '$8,400/mo saved',
    stars: 5,
  },
  {
    name: 'Jennifer K.',
    role: 'VP Operations',
    company: 'Retail Chain (23 locations)',
    quote: 'They managed rebate applications for all 23 locations. We collected over $140,000 in utility rebates we would have left on the table. The DLC Premium products they stocked made it seamless.',
    savings: '$140K in rebates',
    stars: 5,
  },
  {
    name: 'Robert A.',
    role: 'City Manager',
    company: 'Municipal Roadway Project, NC',
    quote: 'Their LED street lights with NEMA 7-pin smart controls let us integrate with our city management system. 65% energy reduction and the streets look better than ever.',
    savings: '65% energy reduction',
    stars: 5,
  },
  {
    name: 'Sandra M.',
    role: 'Owner',
    company: 'Car Wash Chain, South GA',
    quote: 'The vapor-tight LED fixtures they recommended are perfect for our wet environment. Three years later, not a single failure. The 5-year warranty gives me peace of mind.',
    savings: 'Zero failures in 3 years',
    stars: 5,
  },
]

export default function TestimonialsSection() {
  return (
    <section className="section-pad bg-brand-dark" id="testimonials">
      <div className="container-max">
        <div className="text-center mb-16">
          <span className="badge-gold mb-4">Customer Stories</span>
          <h2 className="section-title">
            Real Results,<br />
            <span className="text-gradient">Real Savings</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="glow-card p-7 relative">
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <svg key={i} className="w-4 h-4 fill-brand-gold" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-300 text-sm leading-relaxed mb-6 italic">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-brand-muted text-xs">{t.role} · {t.company}</p>
                </div>
                <span className="badge-green">{t.savings}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
