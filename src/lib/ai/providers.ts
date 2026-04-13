/**
 * Multi-provider AI abstraction layer
 * Supports: OpenAI, Anthropic (Claude), Ollama (local — Gemma, Llama, Mistral)
 *
 * Set AI_PROVIDER in .env.local to: "openai" | "anthropic" | "ollama"
 * Ollama runs entirely on your machine — no API key needed.
 */

export type AIProvider = 'openai' | 'anthropic' | 'ollama'

export interface AIMessage {
  role: 'system' | 'user' | 'assistant' | 'tool'
  content: string
  tool_call_id?: string
  tool_calls?: ToolCall[]
}

export interface ToolCall {
  id: string
  type: 'function'
  function: { name: string; arguments: string }
}

export interface ToolDefinition {
  type: 'function'
  function: {
    name: string
    description: string
    parameters: {
      type: 'object'
      properties: Record<string, unknown>
      required?: string[]
    }
  }
}

export interface AICompletionResponse {
  content: string
  model: string
  provider: AIProvider
  tool_calls?: ToolCall[]
  finish_reason: string
}

// ─────────────────────────────────────────────────────────────────────────────
// Config helpers
// ─────────────────────────────────────────────────────────────────────────────
export function getActiveProvider(): AIProvider {
  const p = (process.env.AI_PROVIDER || 'openai').toLowerCase()
  if (p === 'anthropic' || p === 'claude') return 'anthropic'
  if (p === 'ollama' || p === 'local') return 'ollama'
  return 'openai'
}

export function getActiveModel(): string {
  const provider = getActiveProvider()
  if (provider === 'anthropic') return process.env.ANTHROPIC_MODEL || 'claude-3-5-haiku-20241022'
  if (provider === 'ollama') return process.env.OLLAMA_MODEL || 'gemma3:4b'
  return process.env.AI_MODEL || 'gpt-4o'
}

export function getOllamaBaseURL(): string {
  return process.env.OLLAMA_BASE_URL || 'http://localhost:11434'
}

// ─────────────────────────────────────────────────────────────────────────────
// OpenAI (also used for Ollama — OpenAI-compatible API)
// ─────────────────────────────────────────────────────────────────────────────
async function callOpenAICompatible(
  messages: AIMessage[],
  tools: ToolDefinition[],
  opts: { model: string; apiKey: string; baseURL: string }
): Promise<AICompletionResponse> {
  const body: Record<string, unknown> = {
    model: opts.model,
    messages,
    temperature: 0.4,
    max_tokens: 1000,
  }
  if (tools.length > 0) {
    body.tools = tools
    body.tool_choice = 'auto'
  }

  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  if (opts.apiKey) headers['Authorization'] = `Bearer ${opts.apiKey}`

  const res = await fetch(`${opts.baseURL}/v1/chat/completions`, {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  })

  if (!res.ok) {
    const txt = await res.text()
    throw new Error(`[${opts.baseURL}] ${res.status}: ${txt.slice(0, 300)}`)
  }

  const data = await res.json()
  const choice = data.choices?.[0]
  return {
    content: choice?.message?.content || '',
    model: opts.model,
    provider: opts.baseURL.includes('localhost') ? 'ollama' : 'openai',
    tool_calls: choice?.message?.tool_calls,
    finish_reason: choice?.finish_reason || 'stop',
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Anthropic (Claude) — uses native Messages API
// ─────────────────────────────────────────────────────────────────────────────
async function callAnthropic(
  messages: AIMessage[],
  tools: ToolDefinition[],
  systemPrompt: string,
  model: string
): Promise<AICompletionResponse> {
  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) throw new Error('ANTHROPIC_API_KEY not set')

  // Convert tool definitions to Anthropic format
  const anthropicTools = tools.map((t) => ({
    name: t.function.name,
    description: t.function.description,
    input_schema: t.function.parameters,
  }))

  // Filter out system messages and convert tool messages
  const anthropicMessages = messages
    .filter((m) => m.role !== 'system')
    .map((m) => {
      if (m.role === 'tool') {
        return {
          role: 'user' as const,
          content: [{ type: 'tool_result', tool_use_id: m.tool_call_id, content: m.content }],
        }
      }
      if (m.role === 'assistant' && m.tool_calls?.length) {
        return {
          role: 'assistant' as const,
          content: m.tool_calls.map((tc) => ({
            type: 'tool_use',
            id: tc.id,
            name: tc.function.name,
            input: JSON.parse(tc.function.arguments || '{}'),
          })),
        }
      }
      return { role: m.role as 'user' | 'assistant', content: m.content }
    })

  const body: Record<string, unknown> = {
    model,
    max_tokens: 1024,
    system: systemPrompt,
    messages: anthropicMessages,
  }
  if (anthropicTools.length > 0) body.tools = anthropicTools

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify(body),
  })

  if (!res.ok) {
    const txt = await res.text()
    throw new Error(`[Anthropic] ${res.status}: ${txt.slice(0, 300)}`)
  }

  const data = await res.json()

  // Extract text content or tool_use blocks
  const toolUseBlocks = (data.content || []).filter((b: { type: string }) => b.type === 'tool_use')
  const textContent = (data.content || [])
    .filter((b: { type: string }) => b.type === 'text')
    .map((b: { text: string }) => b.text)
    .join('')

  // Convert tool_use back to OpenAI-compatible ToolCall format
  const tool_calls: ToolCall[] = toolUseBlocks.map((b: { id: string; name: string; input: unknown }) => ({
    id: b.id,
    type: 'function' as const,
    function: { name: b.name, arguments: JSON.stringify(b.input) },
  }))

  return {
    content: textContent,
    model,
    provider: 'anthropic',
    tool_calls: tool_calls.length > 0 ? tool_calls : undefined,
    finish_reason: data.stop_reason === 'tool_use' ? 'tool_calls' : 'stop',
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Main unified call — auto-routes based on active provider
// ─────────────────────────────────────────────────────────────────────────────
export async function callAI(
  messages: AIMessage[],
  tools: ToolDefinition[],
  systemPrompt: string
): Promise<AICompletionResponse> {
  const provider = getActiveProvider()
  const model = getActiveModel()

  if (provider === 'anthropic') {
    return callAnthropic(messages, tools, systemPrompt, model)
  }

  if (provider === 'ollama') {
    const ollamaURL = getOllamaBaseURL()
    // Ollama prepend system as first user message if it doesn't support system role
    const messagesWithSystem: AIMessage[] = [
      { role: 'system', content: systemPrompt },
      ...messages,
    ]
    return callOpenAICompatible(messagesWithSystem, tools, {
      model,
      apiKey: '', // Ollama doesn't require auth
      baseURL: ollamaURL,
    })
  }

  // Default: OpenAI
  const apiKey = process.env.OPENAI_API_KEY || ''
  const messagesWithSystem: AIMessage[] = [
    { role: 'system', content: systemPrompt },
    ...messages,
  ]
  return callOpenAICompatible(messagesWithSystem, tools, {
    model,
    apiKey,
    baseURL: 'https://api.openai.com',
  })
}

// ─────────────────────────────────────────────────────────────────────────────
// Provider health checks
// ─────────────────────────────────────────────────────────────────────────────
export async function checkProviderHealth(): Promise<{
  openai: boolean
  anthropic: boolean
  ollama: boolean
  ollamaModels: string[]
  activeProvider: AIProvider
  activeModel: string
}> {
  const results = {
    openai: false,
    anthropic: false,
    ollama: false,
    ollamaModels: [] as string[],
    activeProvider: getActiveProvider(),
    activeModel: getActiveModel(),
  }

  // Check OpenAI
  if (process.env.OPENAI_API_KEY) {
    try {
      const r = await fetch('https://api.openai.com/v1/models', {
        headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
      })
      results.openai = r.ok
    } catch {}
  }

  // Check Anthropic
  if (process.env.ANTHROPIC_API_KEY) {
    try {
      // Simple test call
      const r = await fetch('https://api.anthropic.com/v1/models', {
        headers: { 'x-api-key': process.env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
      })
      results.anthropic = r.ok
    } catch {}
  }

  // Check Ollama
  try {
    const baseURL = getOllamaBaseURL()
    const r = await fetch(`${baseURL}/api/tags`, { signal: AbortSignal.timeout(2000) })
    if (r.ok) {
      const data = await r.json()
      results.ollama = true
      results.ollamaModels = (data.models || []).map((m: { name: string }) => m.name)
    }
  } catch {}

  return results
}
