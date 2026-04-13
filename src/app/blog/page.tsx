import type { Metadata } from 'next'
import Link from 'next/link'
import { Calendar, Clock, Tag, ArrowRight, TrendingUp, Zap } from 'lucide-react'

export const metadata: Metadata = {
  title: 'LED Lighting Blog | Energy Savings Tips | Etrenzik',
  description: 'Expert insights on LED lighting, energy savings, utility rebates, ASHRAE 90.1, SREC markets, and ESG reporting. Written by Etrenzik\'s certified energy consultants.',
}

const POSTS = [
  {
    slug: 'led-vs-hid-true-cost-comparison',
    title: 'LED vs. HID High Bay: The True 10-Year Cost Comparison',
    excerpt: 'HID high bays might have a lower upfront price, but the 10-year total cost of ownership tells a very different story. We break down energy, maintenance, and rebate numbers for a 100-fixture warehouse.',
    category: 'Cost Savings',
    readTime: '7 min',
    date: '2024-11-15',
    featured: true,
    tags: ['LED', 'HID', 'High Bay', 'ROI', 'Warehouse'],
  },
  {
    slug: 'dlc-5-rebate-guide-2024',
    title: 'DLC 5.1 Qualification: How to Maximize Utility Rebates in 2024',
    excerpt: 'Georgia Power, Duke Energy, and Florida Power & Light all require DLC 5.1 qualification for lighting rebates. Here\'s exactly how to submit a claim and what products qualify.',
    category: 'Rebates',
    readTime: '9 min',
    date: '2024-10-28',
    featured: true,
    tags: ['DLC', 'Rebates', 'Georgia Power', 'Utility'],
  },
  {
    slug: 'ashrae-901-2019-lighting-requirements',
    title: 'ASHRAE 90.1-2019 Lighting Requirements: What You Must Know',
    excerpt: 'The 2019 edition of ASHRAE 90.1 introduced tighter LPD limits for commercial buildings. This guide explains which spaces are affected and how to comply using modern LED technology.',
    category: 'Energy Codes',
    readTime: '11 min',
    date: '2024-10-10',
    featured: false,
    tags: ['ASHRAE', 'Energy Codes', 'LPD', 'Compliance'],
  },
  {
    slug: 'srec-market-guide-led-solar',
    title: 'SRECs and LED Upgrades: A Powerful Combination for Building Owners',
    excerpt: 'Reducing load with LED upgrades before installing solar dramatically increases SREC revenue. We explain the math behind load reduction + solar capacity optimization.',
    category: 'Renewable Energy',
    readTime: '8 min',
    date: '2024-09-22',
    featured: false,
    tags: ['SREC', 'Solar', 'Renewable', 'Net Zero'],
  },
  {
    slug: 'esg-lighting-strategy-corporate',
    title: 'Building Your ESG Lighting Strategy: A Corporate Playbook',
    excerpt: 'Scope 2 emissions from purchased electricity are under intense scrutiny. LED upgrades are one of the fastest, most measurable ways to reduce your carbon footprint and earn ESG points.',
    category: 'ESG',
    readTime: '10 min',
    date: '2024-09-05',
    featured: false,
    tags: ['ESG', 'Sustainability', 'Carbon', 'Scope 2'],
  },
  {
    slug: 'smart-lighting-controls-roi',
    title: 'Smart Lighting Controls: Adding Another 30% on Top of LED Savings',
    excerpt: 'Occupancy sensors, daylight harvesting, and schedule controls add a significant secondary layer of savings after LED conversion. Here\'s how to calculate the incremental ROI.',
    category: 'Smart Controls',
    readTime: '6 min',
    date: '2024-08-18',
    featured: false,
    tags: ['Smart Controls', 'Occupancy', 'IoT', 'BAS'],
  },
  {
    slug: 'warehouse-lighting-layout-guide',
    title: 'Warehouse LED Lighting Layout: A Step-by-Step Photometric Guide',
    excerpt: 'Getting the right footcandle levels in a warehouse requires more than picking a high-efficiency fixture. This guide walks through IES RP-36 recommendations and common layout mistakes.',
    category: 'Technical',
    readTime: '12 min',
    date: '2024-08-01',
    featured: false,
    tags: ['Warehouse', 'Photometric', 'IES', 'Footcandles'],
  },
  {
    slug: 'ev-charging-led-lighting-commercial',
    title: 'Commercial EV Charging + Canopy LED Lighting: The Full Package',
    excerpt: 'EV charging stations require proper canopy lighting. We cover IES RP-20 standards for parking garages and canopies, plus how to bundle EV + LED projects for maximum incentive capture.',
    category: 'EV Charging',
    readTime: '7 min',
    date: '2024-07-14',
    featured: false,
    tags: ['EV Charging', 'Canopy', 'Parking', 'IES RP-20'],
  },
  {
    slug: 'section-179-bonus-depreciation-led',
    title: 'Section 179 & Bonus Depreciation for LED Upgrades: Your Tax Guide',
    excerpt: 'LED retrofits can qualify for Section 179 expensing AND bonus depreciation in the same tax year. In 2024, 60% bonus depreciation is available. Here\'s how to structure the purchase.',
    category: 'Tax Incentives',
    readTime: '8 min',
    date: '2024-07-02',
    featured: false,
    tags: ['Section 179', 'Tax', 'Depreciation', 'Finance'],
  },
]

const CATEGORIES = ['All', 'Cost Savings', 'Rebates', 'Energy Codes', 'Renewable Energy', 'ESG', 'Smart Controls', 'Technical', 'EV Charging', 'Tax Incentives']

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

export default function BlogPage({ searchParams }: { searchParams: { cat?: string } }) {
  const cat = searchParams.cat || 'All'
  const posts = cat === 'All' ? POSTS : POSTS.filter(p => p.category === cat)
  const featured = POSTS.filter(p => p.featured)

  return (
    <main className="min-h-screen bg-[#050510] text-white pt-24">
      {/* Hero */}
      <section className="py-16 px-4 text-center">
        <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full px-4 py-2 mb-6">
          <TrendingUp className="w-4 h-4 text-cyan-400" />
          <span className="text-cyan-400 text-sm font-medium">LED Lighting & Energy Industry Insights</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          The <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-green-400">Etrenzik</span> Blog
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Expert guides on LED technology, energy codes, utility rebates, SREC markets, and ESG reporting — written by our certified consultants.
        </p>
      </section>

      {/* Featured */}
      <section className="max-w-7xl mx-auto px-4 pb-12">
        <h2 className="text-xl font-semibold text-gray-300 mb-6 flex items-center gap-2">
          <Zap className="w-5 h-5 text-yellow-400" /> Featured Articles
        </h2>
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {featured.map(post => (
            <PostCard key={post.slug} post={post} large />
          ))}
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map(c => (
            <Link
              key={c}
              href={c === 'All' ? '/blog' : `/blog?cat=${encodeURIComponent(c)}`}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${cat === c ? 'bg-cyan-500 text-black' : 'bg-white/5 text-gray-300 border border-white/10 hover:bg-white/10'}`}
            >
              {c}
            </Link>
          ))}
        </div>

        {/* All posts */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map(post => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-4 pb-24 text-center">
        <div className="bg-gradient-to-br from-cyan-900/30 to-blue-900/30 rounded-3xl p-12 border border-cyan-500/20">
          <h3 className="text-3xl font-bold mb-4">Want a Custom Energy Analysis?</h3>
          <p className="text-gray-400 mb-6">Our consultants provide free facility audits with detailed ROI models, rebate projections, and ASHRAE compliance reports.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl hover:from-cyan-400 hover:to-blue-500 transition-all">
            Schedule a Free Audit <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </main>
  )
}

function PostCard({ post, large }: { post: typeof POSTS[0]; large?: boolean }) {
  const catColors: Record<string, string> = {
    'Cost Savings': 'text-green-400 bg-green-400/10',
    'Rebates': 'text-yellow-400 bg-yellow-400/10',
    'Energy Codes': 'text-blue-400 bg-blue-400/10',
    'Renewable Energy': 'text-emerald-400 bg-emerald-400/10',
    'ESG': 'text-teal-400 bg-teal-400/10',
    'Smart Controls': 'text-purple-400 bg-purple-400/10',
    'Technical': 'text-cyan-400 bg-cyan-400/10',
    'EV Charging': 'text-orange-400 bg-orange-400/10',
    'Tax Incentives': 'text-rose-400 bg-rose-400/10',
  }

  return (
    <Link href={`/blog/${post.slug}`} className={`group bg-white/5 rounded-2xl border border-white/10 hover:border-cyan-500/30 transition-all overflow-hidden block ${large ? 'p-8' : 'p-6'}`}>
      <div className="flex items-start justify-between gap-4 mb-4">
        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${catColors[post.category] || 'text-gray-400 bg-gray-400/10'}`}>
          {post.category}
        </span>
        {post.featured && (
          <span className="text-xs font-semibold px-3 py-1 rounded-full text-yellow-400 bg-yellow-400/10">Featured</span>
        )}
      </div>
      <h3 className={`font-bold group-hover:text-cyan-400 transition-colors mb-3 ${large ? 'text-xl' : 'text-lg'}`}>{post.title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed mb-4">{post.excerpt}</p>
      <div className="flex items-center gap-4 text-gray-500 text-xs">
        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{formatDate(post.date)}</span>
        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime} read</span>
      </div>
      <div className="flex flex-wrap gap-1 mt-3">
        {post.tags.slice(0, 3).map(t => (
          <span key={t} className="text-xs px-2 py-0.5 bg-white/5 rounded border border-white/10 text-gray-400">
            <Tag className="w-2.5 h-2.5 inline mr-1" />{t}
          </span>
        ))}
      </div>
    </Link>
  )
}
