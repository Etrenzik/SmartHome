// ============================================================
// MCP SERVER — Etrenzik Agentic Tools
// Model Context Protocol: Tools for AI agents to use
// ============================================================
import { PRODUCTS, searchProducts, getProductsByCategory, getDLCProducts } from '@/lib/data/products'
import { calculateROI, estimateDLCRebate, STATE_INCENTIVES, calculateSRECRevenue } from '@/lib/energy/calculations'
import type { ROIInput } from '@/lib/energy/calculations'

export interface MCPToolCall {
  tool: string
  args: Record<string, unknown>
}

export interface MCPToolResult {
  success: boolean
  data?: unknown
  error?: string
}

// ─────────────── TOOL REGISTRY ───────────────────────────────
export const MCP_TOOLS = {

  // Products
  search_products: {
    description: 'Search Etrenzik LED product catalog by name, category, or application',
    parameters: {
      query: { type: 'string', description: 'Search query (product name, type, wattage, application)' },
      category: { type: 'string', description: 'Optional category filter', optional: true },
      maxResults: { type: 'number', description: 'Max results (default 5)', optional: true },
    },
  },
  get_product_details: {
    description: 'Get full details for a specific product by slug or ID',
    parameters: {
      slug: { type: 'string', description: 'Product slug or ID' },
    },
  },
  get_dlc_products: {
    description: 'List all DLC-listed products eligible for utility rebates',
    parameters: {
      category: { type: 'string', description: 'Optional category filter', optional: true },
    },
  },
  get_price_quote: {
    description: 'Get quick price quote for a product with quantity pricing',
    parameters: {
      productSlug: { type: 'string', description: 'Product slug' },
      quantity: { type: 'number', description: 'Quantity needed' },
    },
  },

  // Energy / ROI
  calculate_roi: {
    description: 'Calculate energy savings, payback period, ROI, and CO2 reduction for LED retrofit',
    parameters: {
      currentFixtureCount: { type: 'number', description: 'Number of existing fixtures' },
      currentWattsPerFixture: { type: 'number', description: 'Current watts per fixture (e.g. 250 for 250W MH)' },
      proposedWattsPerFixture: { type: 'number', description: 'Proposed LED watts per fixture' },
      hoursPerDay: { type: 'number', description: 'Daily operating hours' },
      daysPerYear: { type: 'number', description: 'Days per year (default 365)', optional: true },
      utilityRateKwh: { type: 'number', description: 'Utility rate in $/kWh (default 0.12)', optional: true },
      implementationCost: { type: 'number', description: 'Total installation cost in dollars' },
      stateAbbr: { type: 'string', description: 'State abbreviation (e.g. GA, NC, FL)' },
    },
  },
  get_rebates: {
    description: 'Look up available utility rebates and energy incentives for a state',
    parameters: {
      state: { type: 'string', description: 'State abbreviation (e.g. GA, FL, NC)' },
      fixtureCount: { type: 'number', description: 'Number of fixtures for rebate estimate', optional: true },
      dlcTier: { type: 'string', description: '"standard" or "premium" (default: premium)', optional: true },
    },
  },
  estimate_srec: {
    description: 'Estimate Solar Renewable Energy Credit (SREC) revenue for a solar installation',
    parameters: {
      systemSizeKw: { type: 'number', description: 'Solar system size in kW' },
      state: { type: 'string', description: 'State abbreviation' },
    },
  },

  // Leads
  capture_lead: {
    description: 'Capture a new sales lead from a customer inquiry',
    parameters: {
      firstName: { type: 'string', description: 'First name' },
      lastName: { type: 'string', description: 'Last name' },
      email: { type: 'string', description: 'Email address' },
      phone: { type: 'string', description: 'Phone number', optional: true },
      company: { type: 'string', description: 'Company name', optional: true },
      interest: { type: 'string', description: 'What they are interested in' },
      projectDescription: { type: 'string', description: 'Project description', optional: true },
    },
  },
  score_lead: {
    description: 'Score a lead based on their inquiry and company profile',
    parameters: {
      leadId: { type: 'string', description: 'Lead ID' },
      signals: { type: 'object', description: 'Lead scoring signals' },
    },
  },

  // Company info
  get_company_info: {
    description: 'Get Etrenzik company information, services, certifications, and contact details',
    parameters: {
      topic: { type: 'string', description: 'Topic: "services", "contact", "certifications", "about", "location"' },
    },
  },
  check_stock: {
    description: 'Check current inventory stock for a product',
    parameters: {
      productId: { type: 'string', description: 'Product ID or SKU' },
    },
  },
}

// ─────────────── TOOL EXECUTION ──────────────────────────────
export async function executeMCPTool(tool: string, args: Record<string, unknown>): Promise<MCPToolResult> {
  try {
    switch (tool) {

      case 'search_products': {
        const query = args.query as string
        const max = (args.maxResults as number) || 5
        const results = searchProducts(query).slice(0, max)
        return {
          success: true,
          data: results.map(p => ({
            id: p.id,
            slug: p.slug,
            name: p.name,
            category: p.category,
            sku: p.sku,
            price: p.salePrice ?? p.price,
            watts: p.watts,
            lumens: p.lumens,
            dlcListed: p.dlcListed,
            rebateEligible: p.rebateEligible,
            inStock: p.inStock,
            warranty: p.warranty,
            shortDescription: p.shortDescription,
          })),
        }
      }

      case 'get_product_details': {
        const slug = args.slug as string
        const product = PRODUCTS.find(p => p.slug === slug || p.id === slug)
        if (!product) return { success: false, error: 'Product not found' }
        return { success: true, data: product }
      }

      case 'get_dlc_products': {
        const products = getDLCProducts()
        return {
          success: true,
          data: products.map(p => ({
            id: p.id,
            name: p.name,
            category: p.category,
            watts: p.watts,
            price: p.salePrice ?? p.price,
            dlcTier: 'Premium',
            rebateEligible: p.rebateEligible,
          })),
        }
      }

      case 'get_price_quote': {
        const slug = args.productSlug as string
        const qty = args.quantity as number
        const product = PRODUCTS.find(p => p.slug === slug)
        if (!product) return { success: false, error: 'Product not found' }
        const unitPrice = product.salePrice ?? product.price
        const caseQty = product.caseQty ?? 1
        const cases = Math.ceil(qty / caseQty)
        const discount = qty >= 100 ? 0.15 : qty >= 50 ? 0.10 : qty >= 25 ? 0.05 : 0
        const discountedPrice = unitPrice * (1 - discount)
        return {
          success: true,
          data: {
            product: product.name,
            sku: product.sku,
            requestedQty: qty,
            unitPrice: parseFloat(discountedPrice.toFixed(2)),
            subtotal: parseFloat((discountedPrice * qty).toFixed(2)),
            discountApplied: `${(discount * 100).toFixed(0)}%`,
            caseBreakdown: `${cases} cases × ${caseQty} = ${cases * caseQty} units`,
            note: qty < 25 ? 'Order 25+ for 5% discount, 50+ for 10%, 100+ for 15%' : `${(discount * 100).toFixed(0)}% volume discount applied`,
          },
        }
      }

      case 'calculate_roi': {
        const input: ROIInput = {
          currentFixtureCount: args.currentFixtureCount as number,
          currentWattsPerFixture: args.currentWattsPerFixture as number,
          proposedWattsPerFixture: args.proposedWattsPerFixture as number,
          hoursPerDay: args.hoursPerDay as number,
          daysPerYear: (args.daysPerYear as number) ?? 365,
          utilityRateKwh: (args.utilityRateKwh as number) ?? 0.12,
          implementationCost: args.implementationCost as number,
          stateAbbr: args.stateAbbr as string,
        }
        const result = calculateROI(input)
        return { success: true, data: result }
      }

      case 'get_rebates': {
        const state = (args.state as string).toUpperCase()
        const stateData = STATE_INCENTIVES[state]
        const fixtureCount = (args.fixtureCount as number) ?? 0
        const dlcTier = ((args.dlcTier as string) ?? 'premium') as 'standard' | 'premium'

        let rebateEstimate = null
        if (fixtureCount > 0) {
          rebateEstimate = estimateDLCRebate(fixtureCount, dlcTier)
        }

        return {
          success: true,
          data: {
            state: state,
            programs: stateData?.programs ?? [],
            rebateEstimate,
            note: !stateData
              ? `No specific programs on file for ${state}. Federal programs (179D, USDA REAP) still apply. Contact Etrenzik for a utility-specific rebate analysis.`
              : null,
          },
        }
      }

      case 'estimate_srec': {
        const result = calculateSRECRevenue(
          args.systemSizeKw as number,
          args.state as string
        )
        return { success: true, data: result }
      }

      case 'capture_lead': {
        // In production this would save to database
        const lead = {
          id: `lead_${Date.now()}`,
          ...args,
          source: 'ai-chat',
          status: 'new',
          score: 50,
          createdAt: new Date().toISOString(),
        }
        return {
          success: true,
          data: {
            leadId: lead.id,
            message: 'Lead captured successfully. A sales representative will contact you within 1 business day.',
            nextStep: 'You will receive a confirmation email shortly.',
          },
        }
      }

      case 'get_company_info': {
        const topic = args.topic as string
        const info: Record<string, unknown> = {
          services: {
            commercial_lighting: 'Turnkey LED retrofit, new installs, lighting design, maintenance',
            ev_charging: 'Level 1, 2, and DC Fast Charge commercial EV stations',
            electrical_contracting: 'Full electrical contracting services nationwide',
            smart_lighting: 'Zigbee, DALI, 0-10V controls, connected systems',
            smart_home: 'Whole-home automation, Alexa/Google compatible',
            energy_audits: 'Free lighting audits with ROI reports',
          },
          contact: {
            address: 'Norcross, GA 30071',
            phone: '(770) 555-0100',
            email: 'info@etrenzik.com',
            website: 'https://etrenzik.com',
            hours: 'Mon–Fri 7AM–6PM EST',
            emergency: '24/7 AI support available',
          },
          certifications: [
            'DLC Qualified Products Partner',
            'ENERGY STAR Partner',
            'Georgia Licensed Electrical Contractor',
            'NABCEP Certified (Solar)',
            'ICC Member',
            'IES Member',
          ],
          about: {
            founded: 2018,
            location: 'Norcross, GA (Atlanta metro)',
            coverage: 'National — serving businesses across the United States',
            speciality: 'Wholesale LED lighting supply + installation + energy efficiency consulting',
            tagline: 'Wholesale Lighting Supply & Services when and where you need it most.',
          },
        }
        return { success: true, data: info[topic] ?? info }
      }

      case 'check_stock': {
        const id = args.productId as string
        const product = PRODUCTS.find(p => p.id === id || p.sku.toLowerCase() === id.toLowerCase())
        if (!product) return { success: false, error: 'Product not found' }
        return {
          success: true,
          data: {
            productId: product.id,
            sku: product.sku,
            name: product.name,
            inStock: product.inStock,
            stockQty: product.stockQty,
            leadTime: product.inStock ? 'Same day / next day Norcross GA pickup or quick-ship' : '7-10 business days',
          },
        }
      }

      default:
        return { success: false, error: `Unknown tool: ${tool}` }
    }
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Tool execution failed' }
  }
}
