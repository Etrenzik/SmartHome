import { NextRequest, NextResponse } from 'next/server'
import { executeWorkflow, WORKFLOW_DEFINITIONS } from '@/lib/workflows/engine'

// ============================================================
// WORKFLOW API — POST /api/workflows (trigger workflow)
//                GET  /api/workflows (list workflows)
// ============================================================

export async function POST(req: NextRequest) {
  try {
    // Verify secret for external triggers
    const secret = req.headers.get('x-workflow-secret')
    if (process.env.WORKFLOW_WEBHOOK_SECRET && secret && secret !== process.env.WORKFLOW_WEBHOOK_SECRET) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { workflowId, context } = await req.json()

    if (!workflowId) {
      return NextResponse.json({ error: 'workflowId required' }, { status: 400 })
    }

    const result = await executeWorkflow(workflowId, context || {})
    return NextResponse.json(result)
  } catch (error) {
    console.error('[/api/workflows]', error)
    return NextResponse.json({ error: 'Workflow execution failed' }, { status: 500 })
  }
}

export async function GET() {
  return NextResponse.json({
    workflows: WORKFLOW_DEFINITIONS.map((w) => ({
      id: w.id,
      name: w.name,
      description: w.description,
      trigger: w.trigger,
      isActive: w.isActive,
      stepCount: w.steps.length,
    })),
  })
}
