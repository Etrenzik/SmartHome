import { NextRequest, NextResponse } from 'next/server'
import { executeMCPTool, MCP_TOOLS } from '@/lib/mcp/tools'
import { callAI, getActiveProvider, getActiveModel, type AIMessage, type ToolDefinition } from '@/lib/ai/providers'

// ============================================================
// AI CHAT API — Multi-provider: OpenAI / Claude (Anthropic) / Ollama (local)
// POST /api/chat
// Body: { messages: { role: string; content: string }[] }
// Config: set AI_PROVIDER=openai|anthropic|ollama in .env.local
// ============================================================

const SYSTEM_PROMPT = `You are the Etrenzik AI Sales & Lighting Specialist — a knowledgeable, helpful, and professional assistant for Etrenzik, a wholesale LED lighting supply and services company located in Norcross, GA.

Your core responsibilities:
1. Help customers find the right LED products for their application
2. Calculate energy savings, ROI, and payback periods  
3. Identify utility rebates and incentive programs (DLC, ENERGY STAR, state rebates)
4. Answer technical questions about LED specifications, dimming protocols, and energy codes
5. Capture qualified leads for the sales team
6. Provide pricing and volume discount information

Key facts about Etrenzik:
- Location: Norcross, GA 30071 (Atlanta metro) — massive in-stock inventory
- Products: DLC Premium LED panels, high bays, wall packs, street lights, EV chargers, smart controls
- Services: Lighting design, energy audits, LED retrofit installation, EV charging, smart controls, electrical contracting
- Certifications: DLC Partner, ENERGY STAR Partner, Georgia Licensed EC
- Differentiators: Wholesale pricing, 500+ SKUs in-stock, DLC Premium for max rebates, nationwide installation
- Contact: (770) 555-0100 | info@etrenzik.com
- Hours: Mon–Fri 7AM–6PM EST (AI available 24/7)

Product catalog highlights:
- 2×4 LED Panels from $54 (DLC Premium, 0-10V dim)
- LED High Bays from $118 (100W–200W, IP65)
- LED Wall Packs from $68 (Full cutoff, DLC)
- LED Street Lights from $310 (ANSI C136)
- Smart Controls: Zigbee/DALI/0-10V
- EV Chargers: Level 2 dual-port, OCPP, from $745

Volume discounts: 25+ = 5%, 50+ = 10%, 100+ = 15%

IMPORTANT: 
- Always be helpful, accurate, and concise
- If someone asks for a quote, capture their contact info
- If you mention savings, be specific (kWh, dollars, payback years)
- Recommend DLC Premium products to maximize utility rebates
- Keep responses focused and under 200 words unless a calculation is needed
- Use the available tools to look up real product data and calculate real ROI numbers
- Format currency as $X,XXX and use bullet points for lists`

// Build tool definitions for active provider (multi-provider compatible)
const AI_TOOLS: ToolDefinition[] = Object.entries(MCP_TOOLS).map(([name, tool]) => ({
  type: 'function' as const,
  function: {
    name,
    description: tool.description,
    parameters: {
      type: 'object' as const,
      properties: tool.parameters,
      required: Object.entries(tool.parameters)
        .filter(([, v]) => !(v as Record<string, unknown>).optional)
        .map(([k]) => k),
    },
  },
}))

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json()

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: 'Invalid messages' }, { status: 400 })
    }

    const extendedMessages: AIMessage[] = messages.map((m: { role: string; content: string }) => ({
      role: m.role as AIMessage['role'],
      content: m.content,
    }))

    // Initial AI call (auto-routes to OpenAI / Claude / Ollama based on AI_PROVIDER)
    let response = await callAI(extendedMessages, AI_TOOLS, SYSTEM_PROMPT)

    // Agentic MCP tool-use loop (max 5 iterations)
    let iterations = 0
    const MAX_ITERATIONS = 5

    while (response.finish_reason === 'tool_calls' && iterations < MAX_ITERATIONS) {
      iterations++
      const toolCalls = response.tool_calls || []

      extendedMessages.push({
        role: 'assistant',
        content: response.content || '',
        tool_calls: toolCalls,
      })

      const toolResults = await Promise.all(
        toolCalls.map(async (tc) => {
          const args = JSON.parse(tc.function.arguments || '{}')
          const result = await executeMCPTool(tc.function.name, args)
          return {
            role: 'tool' as const,
            tool_call_id: tc.id,
            content: JSON.stringify(result.data ?? result.error ?? {}),
          }
        })
      )

      extendedMessages.push(...toolResults)
      response = await callAI(extendedMessages, AI_TOOLS, SYSTEM_PROMPT)
    }

    const content = response.content || 'I can help you with LED products, energy savings, and rebates. What are you looking for?'

    // Fire-and-forget workflow trigger if email captured
    const capturedEmail = messages.find(
      (m: { role: string; content: string }) =>
        m.role === 'user' && /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(m.content)
    )
    if (capturedEmail) {
      fetch(`${process.env.NEXT_PUBLIC_SITE_URL || ''}/api/workflows`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          workflowId: 'wf-ai-chat-lead',
          context: {
            leadEmail: capturedEmail.content.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/)?.[0],
            source: 'ai-chat',
          },
        }),
      }).catch(() => {})
    }

    return NextResponse.json({ content, model: response.model, provider: response.provider })
  } catch (error) {
    console.error('[/api/chat]', error)

    const provider = getActiveProvider()
    const model = getActiveModel()

    const hint =
      provider === 'ollama'
        ? '\n\n_Local AI (Ollama) not running. Start it with `ollama serve` or visit /dashboard/ai for setup._'
        : provider === 'anthropic'
        ? '\n\n_Add ANTHROPIC_API_KEY to .env.local to enable Claude._'
        : '\n\n_Add OPENAI_API_KEY to .env.local to enable AI chat._'

    return NextResponse.json({
      content: `I'm Etrenzik's AI assistant!\n\n📞 **Call:** (770) 448-8880\n📧 **Email:** info@etrenzik.com\n\nBrowse our **LED catalog** at /products — 500+ DLC fixtures in-stock in Norcross, GA.${hint}`,
      provider,
      model,
    })
  }
}
