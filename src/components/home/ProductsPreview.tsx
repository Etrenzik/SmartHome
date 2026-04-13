import Link from 'next/link'
import { ArrowRight, ShieldCheck, Tag, Zap } from 'lucide-react'
import { getFeaturedProducts } from '@/lib/data/products'

export default function ProductsPreview() {
  const featured = getFeaturedProducts().slice(0, 6)

  return (
    <section className="section-pad bg-gradient-to-b from-brand-card to-brand-dark" id="products">
      <div className="container-max">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="badge-green mb-4">In-Stock Norcross, GA</span>
            <h2 className="section-title">
              Featured LED<br />
              <span className="text-gradient-green">Products</span>
            </h2>
            <p className="text-brand-muted mt-3 max-w-lg">
              Moving like it&apos;s going out of style. DLC Premium products with huge quantity discounts.
              Same-day pickup or fast-ship nationwide.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/products" className="btn-accent">
              Shop All Products <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/products?dlc=true" className="btn-secondary">
              DLC Products Only
            </Link>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="glow-card overflow-hidden group product-card-hover block"
            >
              {/* Product Image Area */}
              <div
                className="h-44 flex items-center justify-center relative overflow-hidden border-b border-brand-border"
                style={{ background: 'radial-gradient(ellipse at center, rgba(0,212,255,0.08) 0%, #0d0d1f 70%)' }}
              >
                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  {product.dlcListed && <span className="badge-cyan">DLC Premium</span>}
                  {product.isNew && <span className="badge-gold">NEW</span>}
                  {product.salePrice && <span className="badge badge-green border-brand-accent/40">ON SALE</span>}
                </div>
                <div className="w-20 h-20 rounded-full bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center group-hover:shadow-glow-sm transition-all duration-300">
                  <Zap className="w-10 h-10 text-brand-primary" />
                </div>
              </div>

              {/* Product Info */}
              <div className="p-5">
                <p className="text-brand-muted text-xs mb-1 font-mono">{product.sku}</p>
                <h3 className="text-white font-semibold text-sm leading-snug mb-2 group-hover:text-brand-primary transition-colors line-clamp-2">
                  {product.name}
                </h3>
                <p className="text-brand-muted text-xs leading-relaxed mb-4 line-clamp-2">
                  {product.shortDescription}
                </p>

                {/* Specs row */}
                <div className="flex items-center gap-3 mb-4 flex-wrap">
                  {product.watts > 0 && (
                    <span className="text-xs text-gray-400">{product.watts}W</span>
                  )}
                  {product.lumens > 0 && (
                    <span className="text-xs text-gray-400">{product.lumens.toLocaleString()} lm</span>
                  )}
                  {product.colorTemp !== 'N/A' && (
                    <span className="text-xs text-gray-400">{product.colorTemp}</span>
                  )}
                  {product.warranty && (
                    <span className="text-xs text-brand-accent">{product.warranty}</span>
                  )}
                </div>

                {/* Price + CTA */}
                <div className="flex items-center justify-between">
                  <div>
                    {product.salePrice ? (
                      <div className="flex items-center gap-2">
                        <span className="text-brand-primary text-lg font-bold">${product.salePrice.toFixed(2)}</span>
                        <span className="text-gray-500 text-sm line-through">${product.price.toFixed(2)}</span>
                      </div>
                    ) : (
                      <span className="text-brand-primary text-lg font-bold">${product.price.toFixed(2)}</span>
                    )}
                    <span className="text-brand-muted text-xs">/ {product.unit}</span>
                  </div>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${product.inStock ? 'bg-brand-accent/10 text-brand-accent border border-brand-accent/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                    {product.inStock ? 'In Stock' : 'Lead Time'}
                  </span>
                </div>

                {/* Rebate hint */}
                {product.rebateEligible && (
                  <div className="mt-3 pt-3 border-t border-brand-border flex items-center gap-1.5 text-xs text-brand-muted">
                    <Tag className="w-3 h-3 text-brand-accent" />
                    Utility rebate eligible — maximize your savings
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom CTA bar */}
        <div className="mt-12 glass-card p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-brand-primary flex-shrink-0" />
            <div>
              <p className="text-white font-semibold text-sm">Volume Discounts Available</p>
              <p className="text-brand-muted text-xs">25+ units: 5% | 50+ units: 10% | 100+ units: 15%</p>
            </div>
          </div>
          <Link href="/contact?type=quote" className="btn-primary whitespace-nowrap">
            Request Volume Quote <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
