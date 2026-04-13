import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getProductBySlug, PRODUCTS } from '@/lib/data/products'
import { ArrowLeft, ShieldCheck, Tag, Zap, Package, Phone, Mail, CheckCircle2 } from 'lucide-react'

interface PageProps {
  params: { slug: string }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const product = getProductBySlug(params.slug)
  if (!product) return { title: 'Product Not Found' }
  return {
    title: `${product.name} | Etrenzik LED Products`,
    description: product.shortDescription + ` DLC: ${product.dlcListed ? 'Premium Listed' : 'N/A'}. Warranty: ${product.warranty}. In-stock Norcross GA.`,
    alternates: { canonical: `https://etrenzik.com/products/${product.slug}` },
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: product.images[0] ? [product.images[0]] : [],
    },
  }
}

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }))
}

export default function ProductDetailPage({ params }: PageProps) {
  const product = getProductBySlug(params.slug)
  if (!product) notFound()

  const related = PRODUCTS.filter((p) => product.relatedProductIds.includes(p.id))

  return (
    <div className="min-h-screen bg-brand-dark pt-24">
      <div className="container-max px-4 sm:px-6 lg:px-8 py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-brand-muted mb-8">
          <Link href="/products" className="hover:text-brand-primary transition-colors flex items-center gap-1">
            <ArrowLeft className="w-3 h-3" /> Products
          </Link>
          <span>/</span>
          <Link href={`/products?cat=${product.category}`} className="hover:text-brand-primary transition-colors capitalize">
            {product.category.replace(/-/g, ' ')}
          </Link>
          <span>/</span>
          <span className="text-gray-400 truncate max-w-[200px]">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Left: Image */}
          <div>
            <div
              className="aspect-square rounded-2xl border border-brand-border flex items-center justify-center relative overflow-hidden"
              style={{ background: 'radial-gradient(ellipse at center, rgba(0,212,255,0.1) 0%, #0d0d1f 70%)' }}
            >
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                {product.dlcListed && <span className="badge-cyan">DLC Premium</span>}
                {product.energyStarCertified && <span className="badge-gold">ENERGY STAR</span>}
                {product.isNew && <span className="badge badge-green border-brand-accent/40 text-brand-accent">NEW</span>}
              </div>
              <div className="w-40 h-40 rounded-full bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center shadow-glow-md">
                <Zap className="w-20 h-20 text-brand-primary" />
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-4">
              {product.tags.map((tag) => (
                <span key={tag} className="text-xs text-brand-muted bg-brand-card border border-brand-border px-3 py-1 rounded-full">
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Details */}
          <div>
            <p className="font-mono text-brand-muted text-sm mb-2">SKU: {product.sku}</p>
            <h1 className="font-display text-3xl font-bold text-white leading-tight mb-4">
              {product.name}
            </h1>

            {/* Price */}
            <div className="flex items-end gap-4 mb-6">
              <div>
                {product.salePrice ? (
                  <>
                    <span className="text-brand-primary text-4xl font-black">${product.salePrice.toFixed(2)}</span>
                    <span className="text-gray-500 text-xl ml-2 line-through">${product.price.toFixed(2)}</span>
                  </>
                ) : (
                  <span className="text-brand-primary text-4xl font-black">${product.price.toFixed(2)}</span>
                )}
                <span className="text-brand-muted text-sm ml-1">/ {product.unit}</span>
              </div>
              {product.caseQty && (
                <span className="text-brand-muted text-sm">({product.caseQty}/case)</span>
              )}
            </div>

            {/* Stock + Warranty */}
            <div className="flex items-center gap-4 mb-6">
              <span className={`flex items-center gap-1.5 text-sm font-semibold ${product.inStock ? 'text-brand-accent' : 'text-orange-400'}`}>
                <Package className="w-4 h-4" />
                {product.inStock ? `In Stock — ${product.stockQty?.toLocaleString() ?? 'Available'}` : 'Lead Time 7–10 days'}
              </span>
              <span className="text-brand-muted text-sm">{product.warranty} Warranty</span>
            </div>

            <p className="text-gray-300 text-sm leading-relaxed mb-6">{product.description}</p>

            {/* Rebate + DLC banner */}
            {product.rebateEligible && (
              <div className="bg-brand-accent/5 border border-brand-accent/20 rounded-xl p-4 mb-6 flex items-start gap-3">
                <Tag className="w-5 h-5 text-brand-accent flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-brand-accent font-semibold text-sm">Utility Rebate Eligible</p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    DLC Premium listed — qualifies for top-tier utility rebates averaging $45/fixture.
                    We handle the paperwork for you.
                  </p>
                </div>
              </div>
            )}

            {/* Features */}
            <div className="mb-8">
              <h2 className="text-white font-semibold text-sm mb-3">Key Features</h2>
              <ul className="space-y-2">
                {product.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-brand-accent flex-shrink-0 mt-0.5" />
                    {feat}
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href={`/contact?type=quote&product=${product.sku}`}
                className="btn-primary flex-1 justify-center"
              >
                Request Quote / Order
              </Link>
              <a href="tel:+17705550100" className="btn-secondary flex-1 justify-center">
                <Phone className="w-4 h-4" /> Call Us
              </a>
            </div>

            <p className="text-xs text-brand-muted mt-4 text-center">
              Volume pricing available — 25, 50, 100+ unit discounts up to 15%
            </p>
          </div>
        </div>

        {/* Specifications */}
        <div className="glass-card p-8 mb-12">
          <h2 className="font-display text-xl font-bold text-white mb-6">Technical Specifications</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(product.specifications).map(([key, val]) => (
              <div key={key} className="flex items-center justify-between py-3 border-b border-brand-border last:border-0">
                <span className="text-brand-muted text-sm">{key}</span>
                <span className="text-white font-medium text-sm text-right">{val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div>
            <h2 className="font-display text-xl font-bold text-white mb-6">Related Products</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {related.map((rp) => (
                <Link key={rp.id} href={`/products/${rp.slug}`} className="glow-card p-5 group product-card-hover block">
                  <div className="w-12 h-12 rounded-xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center mb-3">
                    <Zap className="w-6 h-6 text-brand-primary" />
                  </div>
                  <h3 className="text-white font-semibold text-sm group-hover:text-brand-primary transition-colors mb-1 line-clamp-2">
                    {rp.name}
                  </h3>
                  <p className="text-brand-primary font-bold text-sm">${(rp.salePrice ?? rp.price).toFixed(2)}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
