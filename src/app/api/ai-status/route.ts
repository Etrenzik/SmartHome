import { NextRequest, NextResponse } from 'next/server'
import { checkProviderHealth, getActiveProvider, getActiveModel } from '@/lib/ai/providers'

// GET /api/ai-status — returns live status of all AI providers
export async function GET() {
  const health = await checkProviderHealth()
  return NextResponse.json(health)
}

// POST /api/ai-status — test chat against a specific provider/model
export async function POST(req: NextRequest) {
  try {
    const { provider, model, prompt } = await req.json()

    if (!provider || !prompt) {
      return NextResponse.json({ error: 'provider and prompt required' }, { status: 400 })
    }

    const testMsg = [{ role: 'user', content: prompt || 'Say hello in one sentence.' }]

    let baseURL = 'https://api.openai.com'
    let apiKey = ''
    let url = ''

    if (provider === 'openai') {
      baseURL = 'https://api.openai.com'
      apiKey = process.env.OPENAI_API_KEY || ''
    } else if (provider === 'ollama') {
      baseURL = process.env.OLLAMA_BASE_URL || 'http://localhost:11434'
      apiKey = ''
    } else if (provider === 'anthropic') {
      // Quick Anthropic test
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': process.env.ANTHROPIC_API_KEY || '',
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: model || 'claude-3-5-haiku-20241022',
          max_tokens: 100,
          messages: testMsg,
        }),
      })
      if (!res.ok) return NextResponse.json({ error: `Anthropic: ${res.status}` }, { status: 502 })
      const data = await res.json()
      const content = data.content?.[0]?.text || ''
      return NextResponse.json({ ok: true, content, model, provider })
    }

    // OpenAI-compatible (works for OpenAI + Ollama)
    const headers: Record<string, string> = { 'Content-Type': 'application/json' }
    if (apiKey) headers['Authorization'] = `Bearer ${apiKey}`

    const res = await fetch(`${baseURL}/v1/chat/completions`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        model: model || 'gpt-4o-mini',
        messages: testMsg,
        max_tokens: 100,
      }),
      signal: AbortSignal.timeout(10000),
    })

    if (!res.ok) {
      const txt = await res.text()
      return NextResponse.json({ error: txt.slice(0, 200) }, { status: 502 })
    }

    const data = await res.json()
    return NextResponse.json({
      ok: true,
      content: data.choices?.[0]?.message?.content || '',
      model,
      provider,
    })
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 })
  }
}
