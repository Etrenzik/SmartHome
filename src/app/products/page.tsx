import type { Metadata } from 'next'
import Link from 'next/link'
import { PRODUCTS, PRODUCT_CATEGORIES } from '@/lib/data/products'
import { ShieldCheck, Tag, Zap, Filter, Search, ArrowRight } from 'lucide-react'
import type { ProductCategory } from '@/types'

export const metadata: Metadata = {
  title: 'LED Lighting Products Catalog — DLC Premium, In-Stock Norcross GA',
  description:
    'Shop 500+ in-stock commercial LED products: high bays, panels, wall packs, street lights, smart controls, EV chargers. DLC Premium. Wholesale pricing. Volume discounts.',
  alternates: { canonical: 'https://etrenzik.com/products' },
  openGraph: {
    title: 'LED Lighting Catalog | Etrenzik Norcross GA',
    description: '500+ in-stock LED products at wholesale prices. DLC Premium. Volume discounts 5-15%.',
  },
}

interface PageProps {
  searchParams: { cat?: string; dlc?: string; q?: string }
}

export default function ProductsPage({ searchParams }: PageProps) {
  const catFilter = searchParams.cat as ProductCategory | undefined
  const dlcOnly = searchParams.dlc === 'true'
  const query = searchParams.q?.toLowerCase() || ''

  let filtered = PRODUCTS
  if (catFilter) filtered = filtered.filter((p) => p.category === catFilter)
  if (dlcOnly) filtered = filtered.filter((p) => p.dlcListed)
  if (query) {
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.tags.some((t) => t.includes(query)) ||
        p.shortDescription.toLowerCase().includes(query) ||
        p.sku.toLowerCase().includes(query)
    )
  }

  // Enrich category counts
  const catsWithCounts = PRODUCT_CATEGORIES.map((cat) => ({
    ...cat,
    count: PRODUCTS.filter((p) => p.category === cat.id).length,
  }))

  return (
    <div className="min-h-screen bg-brand-dark pt-24">
      {/* Page Header */}
      <div className="bg-gradient-to-b from-brand-card to-brand-dark border-b border-brand-border">
        <div className="container-max px-4 sm:px-6 lg:px-8 py-14">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
            <div>
              <span className="badge-green mb-4">In-Stock Norcross, GA</span>
              <h1 className="font-display text-4xl md:text-5xl font-black text-white leading-tight">
                LED Product <span className="text-gradient">Catalog</span>
              </h1>
              <p className="text-brand-muted mt-3 max-w-xl">
                500+ DLC Premium LED products at wholesale prices. Same-day availability. Moving fast.
              </p>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <span className="badge-cyan"><ShieldCheck className="w-3 h-3" /> All DLC Premium</span>
              <span className="badge-green"><Tag className="w-3 h-3" /> Rebate Eligible</span>
              <span className="badge-gold"><Zap className="w-3 h-3" /> In Stock</span>
            </div>
          </div>

          {/* Search */}
          <div className="mt-8 max-w-xl relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-muted" />
            <form method="GET">
              <input
                name="q"
                defaultValue={query}
                placeholder="Search by product name, type, wattage, SKU..."
                className="form-input pl-11"
              />
            </form>
          </div>
        </div>
      </div>

      <div className="container-max px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <div className="glass-card p-5 sticky top-28">
              <div className="flex items-center gap-2 mb-5">
                <Filter className="w-4 h-4 text-brand-primary" />
                <h2 className="font-semibold text-white text-sm">Filter Products</h2>
              </div>

              {/* Categories */}
              <div className="mb-6">
                <p className="text-brand-muted text-xs uppercase tracking-widest mb-3">Category</p>
                <ul className="space-y-1">
                  <li>
                    <Link
                      href="/products"
                      className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all ${!catFilter && !dlcOnly ? 'bg-brand-primary/10 text-brand-primary' : 'text-gray-400 hover:text-white hover:bg-brand-primary/5'}`}
                    >
                      <span>All Products</span>
                      <span className="text-xs">{PRODUCTS.length}</span>
                    </Link>
                  </li>
                  {catsWithCounts.map((cat) => (
                    <li key={cat.id}>
                      <Link
                        href={`/products?cat=${cat.id}`}
                        className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all ${catFilter === cat.id ? 'bg-brand-primary/10 text-brand-primary' : 'text-gray-400 hover:text-white hover:bg-brand-primary/5'}`}
                      >
                        <span>{cat.label}</span>
                        <span className="text-xs">{cat.count}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* DLC Filter */}
              <div className="mb-6">
                <p className="text-brand-muted text-xs uppercase tracking-widest mb-3">Certifications</p>
                <Link
                  href={dlcOnly ? '/products' : '/products?dlc=true'}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all ${dlcOnly ? 'bg-brand-accent/10 text-brand-accent' : 'text-gray-400 hover:text-white hover:bg-brand-primary/5'}`}
                >
                  <ShieldCheck className="w-4 h-4" />
                  DLC Premium Only
                </Link>
              </div>

              {/* CTA */}
              <div className="border-t border-brand-border pt-5">
                <p className="text-xs text-brand-muted mb-3">Need help choosing?</p>
                <Link href="/contact?type=quote" className="btn-primary w-full justify-center text-xs">
                  Request Custom Quote
                </Link>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Results count */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-brand-muted text-sm">
                Showing <strong className="text-white">{filtered.length}</strong> products
                {catFilter && <> in <strong className="text-brand-primary">{catsWithCounts.find(c => c.id === catFilter)?.label}</strong></>}
              </p>
              <p className="text-brand-muted text-sm hidden sm:block">Volume discounts up to 15%</p>
            </div>

            {filtered.length === 0 ? (
              <div className="glass-card p-12 text-center">
                <p className="text-brand-muted text-lg mb-4">No products found matching your filters.</p>
                <Link href="/products" className="btn-secondary">Clear Filters</Link>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filtered.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    className="glow-card overflow-hidden group product-card-hover block"
                  >
                    {/* Image */}
                    <div
                      className="h-40 flex items-center justify-center relative border-b border-brand-border"
                      style={{ background: 'radial-gradient(ellipse at center, rgba(0,212,255,0.08) 0%, #0d0d1f 70%)' }}
                    >
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                        {product.dlcListed && <span className="badge-cyan text-[10px]">DLC</span>}
                        {product.isNew && <span className="badge-gold text-[10px]">NEW</span>}
                        {product.salePrice && <span className="badge-green text-[10px]">SALE</span>}
                      </div>
                      <div className="w-14 h-14 rounded-full bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center group-hover:shadow-glow-sm transition-all">
                        <Zap className="w-7 h-7 text-brand-primary" />
                      </div>
                    </div>

                    {/* Info */}
                    <div className="p-4">
                      <p className="font-mono text-brand-muted text-[10px] mb-1">{product.sku}</p>
                      <h3 className="text-white font-semibold text-xs leading-snug mb-2 group-hover:text-brand-primary transition-colors line-clamp-2">
                        {product.name}
                      </h3>

                      {/* Quick specs */}
                      <div className="flex flex-wrap gap-x-3 gap-y-1 mb-3">
                        {product.watts > 0 && <span className="text-[10px] text-gray-500">{product.watts}W</span>}
                        {product.lumens > 0 && <span className="text-[10px] text-gray-500">{product.lumens.toLocaleString()}lm</span>}
                        {product.colorTemp !== 'N/A' && <span className="text-[10px] text-gray-500">{product.colorTemp}</span>}
                        {product.warranty && <span className="text-[10px] text-brand-accent">{product.warranty}</span>}
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          {product.salePrice ? (
                            <div className="flex items-center gap-1.5">
                              <span className="text-brand-primary font-bold text-sm">${product.salePrice.toFixed(2)}</span>
                              <span className="text-gray-500 text-xs line-through">${product.price.toFixed(2)}</span>
                            </div>
                          ) : (
                            <span className="text-brand-primary font-bold text-sm">${product.price.toFixed(2)}</span>
                          )}
                          <span className="text-[10px] text-brand-muted">/{product.unit}</span>
                        </div>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${product.inStock ? 'bg-brand-accent/10 text-brand-accent' : 'bg-red-500/10 text-red-400'}`}>
                          {product.inStock ? '● In Stock' : '○ Lead Time'}
                        </span>
                      </div>
                    </div>

                    <div className="px-4 pb-4">
                      <span className="flex items-center gap-1 text-brand-primary text-[11px] font-semibold group-hover:gap-2 transition-all">
                        View Details <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
