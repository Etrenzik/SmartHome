import { NextRequest, NextResponse } from 'next/server'
import { executeMCPTool } from '@/lib/mcp/tools'

// ============================================================
// MCP SERVER ENDPOINT — POST /api/mcp
// Exposes all Etrenzik MCP tools via HTTP
// Used by external AI agents and integrations
// ============================================================

export async function POST(req: NextRequest) {
  try {
    // Verify webhook secret
    const secret = req.headers.get('x-mcp-secret')
    if (process.env.WORKFLOW_WEBHOOK_SECRET && secret !== process.env.WORKFLOW_WEBHOOK_SECRET) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { tool, args } = await req.json()

    if (!tool || typeof tool !== 'string') {
      return NextResponse.json({ error: 'Missing required field: tool' }, { status: 400 })
    }

    const result = await executeMCPTool(tool, args || {})

    return NextResponse.json(result)
  } catch (error) {
    console.error('[/api/mcp]', error)
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 })
  }
}

// GET: List available tools
export async function GET() {
  const { MCP_TOOLS } = await import('@/lib/mcp/tools')
  return NextResponse.json({
    tools: Object.entries(MCP_TOOLS).map(([name, tool]) => ({
      name,
      description: tool.description,
      parameters: tool.parameters,
    })),
    version: '1.0',
    provider: 'Etrenzik AI Platform',
  })
}
