// ============================================================
// ETRENZIK PLATFORM — Shared TypeScript Types
// ============================================================

export interface Product {
  id: string
  slug: string
  name: string
  category: ProductCategory
  subcategory: string
  sku: string
  price: number
  salePrice?: number
  unit: 'each' | 'case' | 'pair' | 'roll' | 'kit'
  caseQty?: number
  description: string
  shortDescription: string
  features: string[]
  specifications: Record<string, string>
  images: string[]
  thumbnail: string
  inStock: boolean
  stockQty?: number
  dlcListed: boolean          // DesignLights Consortium
  energyStarCertified: boolean
  rebateEligible: boolean
  watts: number
  lumens: number
  colorTemp: string           // e.g. "4000K"
  cri: number                 // Color Rendering Index
  lifeHours: number
  warranty: string
  dimming: boolean
  dimmingProtocol?: string
  voltageRange: string
  isNew: boolean
  isFeatured: boolean
  tags: string[]
  relatedProductIds: string[]
  createdAt: string
  updatedAt: string
}

export type ProductCategory =
  | 'commercial-indoor'
  | 'commercial-outdoor'
  | 'industrial'
  | 'street-roadway'
  | 'retrofit-kits'
  | 'controls-smart'
  | 'ev-charging'
  | 'specialty'
  | 'residential'

export interface Lead {
  id: string
  firstName: string
  lastName: string
  email: string
  phone?: string
  company?: string
  jobTitle?: string
  address?: string
  city?: string
  state?: string
  zip?: string
  source: LeadSource
  status: LeadStatus
  score: number
  interest: string[]
  estimatedValue?: number
  projectDescription?: string
  timeline?: string
  createdAt: string
  updatedAt: string
  assignedTo?: string
  notes?: LeadNote[]
  activities?: LeadActivity[]
}

export type LeadSource =
  | 'website-form'
  | 'ai-chat'
  | 'phone'
  | 'email'
  | 'referral'
  | 'trade-show'
  | 'google-ads'
  | 'organic-search'

export type LeadStatus =
  | 'new'
  | 'contacted'
  | 'qualified'
  | 'proposal-sent'
  | 'negotiating'
  | 'won'
  | 'lost'
  | 'nurturing'

export interface LeadNote {
  id: string
  content: string
  createdAt: string
  createdBy: string
}

export interface LeadActivity {
  id: string
  type: 'email' | 'call' | 'meeting' | 'ai-chat' | 'quote' | 'proposal'
  description: string
  createdAt: string
}

export interface EnergyAudit {
  id: string
  leadId?: string
  companyName: string
  facilityType: FacilityType
  squareFootage: number
  currentFixtures: AuditFixture[]
  proposedFixtures: AuditFixture[]
  currentAnnualKwh: number
  proposedAnnualKwh: number
  annualSavingsKwh: number
  annualSavingsDollars: number
  implementationCost: number
  simplePbYears: number
  roi5Year: number
  co2ReductionLbs: number
  utilityRateKwh: number
  state: string
  rebateEstimate: number
  srecEstimate?: number
  dlcRebateEligible: boolean
  ashraeCompliant: boolean
  leedPoints?: number
  createdAt: string
}

export type FacilityType =
  | 'office'
  | 'retail'
  | 'warehouse'
  | 'manufacturing'
  | 'parking-garage'
  | 'parking-lot'
  | 'street-roadway'
  | 'school'
  | 'healthcare'
  | 'hospitality'
  | 'multifamily'

export interface AuditFixture {
  fixtureType: string
  quantity: number
  watts: number
  hoursPerDay: number
  daysPerYear: number
}

export interface WorkflowDefinition {
  id: string
  name: string
  description: string
  trigger: WorkflowTrigger
  steps: WorkflowStep[]
  isActive: boolean
  lastRun?: string
  runCount: number
}

export interface WorkflowTrigger {
  type: 'lead-created' | 'lead-status-changed' | 'product-inquiry' | 'chat-qualified' | 'schedule' | 'webhook'
  config?: Record<string, unknown>
}

export interface WorkflowStep {
  id: string
  name: string
  type: 'send-email' | 'send-sms' | 'create-task' | 'update-lead' | 'notify-slack' | 'delay' | 'condition' | 'ai-analyze'
  config: Record<string, unknown>
  nextStepId?: string
  conditionTrue?: string
  conditionFalse?: string
}

export interface MCPTool {
  name: string
  description: string
  inputSchema: Record<string, unknown>
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: string
  metadata?: {
    leadId?: string
    toolUsed?: string
    confidence?: number
  }
}

export interface EnergyIncentive {
  id: string
  state: string
  name: string
  type: 'rebate' | 'tax-credit' | 'grant' | 'loan' | 'srec'
  provider: string
  technology: string[]
  amount: string
  maxAmount?: number
  expiration?: string
  requirements: string[]
  applicationUrl: string
}

export interface SRECData {
  state: string
  currentPrice: number
  priceHistory: { date: string; price: number }[]
  forecastedPrice: number
  systemSizeKw: number
  annualProductionKwh: number
  annualSRECs: number
  annualRevenue: number
}

export interface ESGReport {
  year: number
  companyName: string
  environmental: {
    totalEnergyReductionMwh: number
    co2AvoidedTons: number
    treesEquivalent: number
    homesPoweredEquivalent: number
    ledFixturesInstalled: number
    dlcListedPercent: number
  }
  social: {
    jobsSupported: number
    localSourcingPercent: number
    communityProjectsCount: number
    trainingHours: number
  }
  governance: {
    complianceScore: number
    certifications: string[]
    auditCompletedDate: string
  }
  sdgAlignment: SDGGoal[]
}

export interface SDGGoal {
  number: number
  name: string
  contribution: string
}

export interface QuoteRequest {
  id: string
  leadId: string
  products: { productId: string; qty: number; unitPrice: number }[]
  services: { name: string; description: string; price: number }[]
  subtotal: number
  discount?: number
  tax: number
  total: number
  validUntil: string
  status: 'draft' | 'sent' | 'accepted' | 'declined'
  createdAt: string
}
