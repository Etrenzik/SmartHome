// ============================================================
// WORKFLOW AUTOMATION ENGINE
// Handles lead nurturing, quotes, email drip, slack alerts
// ============================================================

export interface WorkflowContext {
  leadId?: string
  leadEmail?: string
  leadName?: string
  leadCompany?: string
  productInterest?: string
  estimatedValue?: number
  source?: string
  [key: string]: unknown
}

export interface WorkflowResult {
  workflowId: string
  stepsCompleted: string[]
  stepsFailed: string[]
  totalTime: number
}

// ─── BUILT-IN WORKFLOW DEFINITIONS ───────────────────────────
export const WORKFLOW_DEFINITIONS = [
  {
    id: 'wf-new-lead-nurture',
    name: 'New Lead Nurture Sequence',
    description: 'Triggered when a new lead is captured. Sends welcome email, alerts sales team, creates CRM task.',
    trigger: 'lead-created',
    isActive: true,
    steps: [
      { id: 's1', action: 'send-welcome-email', delay: 0 },
      { id: 's2', action: 'notify-sales-slack', delay: 0 },
      { id: 's3', action: 'create-follow-up-task', delay: 60 * 24 }, // 24h
      { id: 's4', action: 'send-capability-email', delay: 60 * 24 * 2 }, // 48h
      { id: 's5', action: 'send-case-study-email', delay: 60 * 24 * 5 }, // 5 days
      { id: 's6', action: 'final-follow-up', delay: 60 * 24 * 10 }, // 10 days
    ],
  },
  {
    id: 'wf-hot-lead-escalate',
    name: 'Hot Lead Escalation',
    description: 'Triggered when lead score > 80. Immediate sales notification and fast-track quote.',
    trigger: 'lead-score-high',
    isActive: true,
    steps: [
      { id: 's1', action: 'notify-sales-urgent', delay: 0 },
      { id: 's2', action: 'schedule-consultation', delay: 0 },
      { id: 's3', action: 'send-custom-proposal', delay: 60 * 4 }, // 4h
    ],
  },
  {
    id: 'wf-quote-followup',
    name: 'Quote Follow-Up',
    description: 'Follows up on sent quotes that haven\'t been accepted after 3 days.',
    trigger: 'quote-sent',
    isActive: true,
    steps: [
      { id: 's1', action: 'send-quote-confirmation', delay: 0 },
      { id: 's2', action: 'send-quote-reminder', delay: 60 * 24 * 3 },
      { id: 's3', action: 'send-expiry-warning', delay: 60 * 24 * 6 },
      { id: 's4', action: 'notify-sales-expiring', delay: 60 * 24 * 7 },
    ],
  },
  {
    id: 'wf-ai-chat-lead',
    name: 'AI Chat Lead Capture',
    description: 'When AI chat captures a qualified lead, initiates all onboarding steps.',
    trigger: 'ai-chat-qualified',
    isActive: true,
    steps: [
      { id: 's1', action: 'create-crm-lead', delay: 0 },
      { id: 's2', action: 'send-ai-summary-to-sales', delay: 0 },
      { id: 's3', action: 'send-chat-transcript', delay: 5 },
      { id: 's4', action: 'add-to-nurture-sequence', delay: 60 },
    ],
  },
  {
    id: 'wf-monthly-esg',
    name: 'Monthly ESG Report',
    description: 'Runs on the 1st of each month. Compiles project energy data and generates ESG report.',
    trigger: 'schedule-monthly',
    isActive: true,
    steps: [
      { id: 's1', action: 'compile-energy-data', delay: 0 },
      { id: 's2', action: 'generate-esg-report', delay: 5 },
      { id: 's3', action: 'email-esg-to-stakeholders', delay: 10 },
      { id: 's4', action: 'update-website-stats', delay: 15 },
    ],
  },
  {
    id: 'wf-low-stock-alert',
    name: 'Low Stock Alert',
    description: 'When product stock drops below threshold, alerts purchasing and creates reorder.',
    trigger: 'inventory-low',
    isActive: true,
    steps: [
      { id: 's1', action: 'send-stock-alert', delay: 0 },
      { id: 's2', action: 'create-po-draft', delay: 30 },
      { id: 's3', action: 'notify-purchasing-manager', delay: 30 },
    ],
  },
]

// ─── EMAIL TEMPLATES ─────────────────────────────────────────
export const EMAIL_TEMPLATES = {
  'welcome': {
    subject: 'Welcome to Etrenzik — Your LED Lighting Partner in Norcross, GA',
    body: (ctx: WorkflowContext) => `
Hi ${ctx.leadName},

Thank you for reaching out to Etrenzik! We're excited to help you with your LED lighting needs.

Your inquiry has been received and one of our lighting specialists will be in touch within 1 business day.

In the meantime, here's what makes Etrenzik different:
✅ DLC Premium products for maximum utility rebates
✅ In-stock inventory in Norcross, GA — same-day availability
✅ Free lighting audit with full ROI analysis
✅ Energy savings guaranteed or we'll make it right

You can explore our full product catalog at etrenzik.com/products

Best regards,
The Etrenzik Team
info@etrenzik.com | (770) 555-0100
`,
  },
  'capabilities': {
    subject: 'See What Etrenzik Can Do For Your Business',
    body: (ctx: WorkflowContext) => `
Hi ${ctx.leadName},

We specialize in helping ${ctx.leadCompany ?? 'businesses like yours'} cut lighting energy costs by 60–80% with LED upgrades.

Our services include:
💡 Commercial LED Lighting — panels, high bays, outdoor, street lights
⚡ EV Charging Stations — Level 2 & DC Fast Charge
🏠 Smart Lighting Controls — Zigbee, DALI, 0-10V
🔌 Electrical Contracting — licensed across the Southeast

All our products are DLC-listed for maximum utility rebates, and we handle all the paperwork.

Ready to see your numbers? Get a free energy audit: etrenzik.com/energy

— Etrenzik Team
`,
  },
  'quote-confirmation': {
    subject: 'Your Etrenzik Quote — Review & Accept',
    body: (ctx: WorkflowContext) => `
Hi ${ctx.leadName},

Your custom quote has been prepared and is ready for review.

Quote Details:
• Quote ID: ${ctx.quoteId ?? 'Q-' + Date.now()}
• Estimated Value: ${ctx.estimatedValue ? '$' + ctx.estimatedValue.toLocaleString() : 'See attached'}
• Valid Until: ${ctx.validUntil ?? '30 days from today'}

View your quote online: etrenzik.com/quote/${ctx.quoteId ?? 'view'}

Questions? Reply to this email or call us at (770) 555-0100.

— Etrenzik Sales Team
`,
  },
}

// ─── WORKFLOW EXECUTOR ───────────────────────────────────────
// In production: use Bull/Redis queues for step scheduling
export async function executeWorkflow(
  workflowId: string,
  context: WorkflowContext
): Promise<WorkflowResult> {
  const workflow = WORKFLOW_DEFINITIONS.find(w => w.id === workflowId)
  if (!workflow) {
    return { workflowId, stepsCompleted: [], stepsFailed: [`Workflow ${workflowId} not found`], totalTime: 0 }
  }

  const start = Date.now()
  const completed: string[] = []
  const failed: string[] = []

  // Execute immediate steps (delay: 0) synchronously
  // Deferred steps would be queued via Bull
  for (const step of workflow.steps) {
    if (step.delay === 0) {
      try {
        await executeStep(step.action, context)
        completed.push(`${step.id}:${step.action}`)
      } catch (err) {
        failed.push(`${step.id}:${step.action}`)
        console.error(`Workflow step failed: ${step.action}`, err)
      }
    } else {
      // Would enqueue: queue.add(step.action, context, { delay: step.delay * 1000 * 60 })
      completed.push(`${step.id}:${step.action} [queued, ${step.delay}min delay]`)
    }
  }

  return {
    workflowId,
    stepsCompleted: completed,
    stepsFailed: failed,
    totalTime: Date.now() - start,
  }
}

async function executeStep(action: string, context: WorkflowContext): Promise<void> {
  // In production: each action calls the actual service (Resend, Twilio, Slack, etc.)
  switch (action) {
    case 'send-welcome-email':
    case 'send-capability-email':
    case 'send-case-study-email':
    case 'send-quote-confirmation':
    case 'send-quote-reminder':
      console.log(`[Workflow] Email action: ${action} → ${context.leadEmail}`)
      // await resendClient.emails.send({ to: context.leadEmail, ... })
      break
    case 'notify-sales-slack':
    case 'notify-sales-urgent':
    case 'send-ai-summary-to-sales':
      console.log(`[Workflow] Slack notify: ${action}`)
      // await fetch(SLACK_WEBHOOK_URL, { method: 'POST', body: JSON.stringify({ text: ... }) })
      break
    case 'create-crm-lead':
    case 'create-follow-up-task':
      console.log(`[Workflow] CRM action: ${action}`)
      // await hubspotClient.crm.contacts.basicApi.create(...)
      break
    case 'compile-energy-data':
    case 'generate-esg-report':
      console.log(`[Workflow] ESG action: ${action}`)
      break
    default:
      console.log(`[Workflow] Action: ${action}`)
  }
}
