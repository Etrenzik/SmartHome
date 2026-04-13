import { NextRequest, NextResponse } from 'next/server'
import { executeWorkflow } from '@/lib/workflows/engine'

// ============================================================
// LEADS API — POST /api/leads (capture lead)
//              GET  /api/leads (list leads - admin only)
// ============================================================

// In-memory store for demo (replace with Prisma/DB in production)
const LEADS_STORE: Record<string, unknown>[] = []

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { firstName, lastName, email, phone, company, interest, projectDescription, timeline, source } = body

    // Input validation
    if (!firstName || !lastName || !email) {
      return NextResponse.json({ error: 'firstName, lastName, and email are required' }, { status: 400 })
    }

    // Basic email validation
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 })
    }

    const lead = {
      id: `lead_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      firstName: String(firstName).slice(0, 100),
      lastName: String(lastName).slice(0, 100),
      email: String(email).slice(0, 254),
      phone: phone ? String(phone).slice(0, 30) : undefined,
      company: company ? String(company).slice(0, 200) : undefined,
      interest: interest || [],
      projectDescription: projectDescription ? String(projectDescription).slice(0, 2000) : undefined,
      timeline,
      source: source || 'website-form',
      status: 'new',
      score: calculateLeadScore({ company, projectDescription, phone, interest }),
      createdAt: new Date().toISOString(),
    }

    LEADS_STORE.push(lead)

    // Trigger new lead workflow (non-blocking)
    executeWorkflow('wf-new-lead-nurture', {
      leadId: lead.id,
      leadEmail: lead.email,
      leadName: `${lead.firstName} ${lead.lastName}`,
      leadCompany: lead.company,
      productInterest: Array.isArray(lead.interest) ? lead.interest.join(', ') : String(lead.interest),
    }).catch(console.error)

    // If high score, also trigger hot lead workflow
    if (lead.score >= 75) {
      executeWorkflow('wf-hot-lead-escalate', {
        leadId: lead.id,
        leadEmail: lead.email,
        leadName: `${lead.firstName} ${lead.lastName}`,
        estimatedValue: undefined,
      }).catch(console.error)
    }

    return NextResponse.json({
      success: true,
      leadId: lead.id,
      message: 'Your inquiry has been received. A specialist will contact you within 1 business day.',
    })
  } catch (error) {
    console.error('[/api/leads]', error)
    return NextResponse.json({ error: 'Failed to submit inquiry' }, { status: 500 })
  }
}

function calculateLeadScore(data: {
  company?: string
  projectDescription?: string
  phone?: string
  interest?: string | string[]
}): number {
  let score = 40 // baseline
  if (data.company) score += 15
  if (data.phone) score += 10
  if (data.projectDescription && String(data.projectDescription).length > 50) score += 15
  if (Array.isArray(data.interest) && data.interest.length > 1) score += 10
  const desc = String(data.projectDescription || '').toLowerCase()
  if (desc.includes('warehouse') || desc.includes('commercial') || desc.includes('project')) score += 10
  return Math.min(score, 100)
}

// Admin endpoint to list leads (requires auth in production)
export async function GET(req: NextRequest) {
  const adminToken = req.headers.get('x-admin-token')
  if (adminToken !== process.env.WORKFLOW_WEBHOOK_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  return NextResponse.json({ leads: LEADS_STORE, total: LEADS_STORE.length })
}
