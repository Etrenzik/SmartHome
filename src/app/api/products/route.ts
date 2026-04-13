import { NextRequest, NextResponse } from 'next/server'
import { searchProducts, PRODUCTS } from '@/lib/data/products'
import type { ProductCategory } from '@/types'

// GET /api/products?q=panel&cat=commercial-indoor&dlc=true&limit=20
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const q = searchParams.get('q') || ''
  const cat = searchParams.get('cat') as ProductCategory | null
  const dlcOnly = searchParams.get('dlc') === 'true'
  const limit = Math.min(parseInt(searchParams.get('limit') || '50'), 200)
  const offset = parseInt(searchParams.get('offset') || '0')

  let results = q ? searchProducts(q) : PRODUCTS
  if (cat) results = results.filter((p) => p.category === cat)
  if (dlcOnly) results = results.filter((p) => p.dlcListed)

  const total = results.length
  const paginated = results.slice(offset, offset + limit)

  return NextResponse.json({
    products: paginated,
    total,
    limit,
    offset,
    hasMore: offset + limit < total,
  })
}
