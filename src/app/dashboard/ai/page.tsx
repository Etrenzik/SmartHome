'use client'

import { useState, useEffect } from 'react'
import {
  Cpu, Wifi, WifiOff, RefreshCw, CheckCircle, XCircle, Zap,
  Play, Terminal, Copy, ExternalLink, ChevronRight, AlertTriangle,
} from 'lucide-react'

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────
interface ProviderHealth {
  openai: boolean
  anthropic: boolean
  ollama: boolean
  ollamaModels: string[]
  activeProvider: string
  activeModel: string
}

interface TestResult {
  ok?: boolean
  content?: string
  error?: string
  provider?: string
  model?: string
}

// ─────────────────────────────────────────────────────────────────────────────
// Ollama models with descriptions
// ─────────────────────────────────────────────────────────────────────────────
const OLLAMA_FEATURED = [
  { name: 'gemma3:4b', label: 'Gemma 3 4B', badge: 'Google', size: '2.5 GB', desc: 'Fast, efficient. Great for Q&A and product lookups.' },
  { name: 'gemma3:12b', label: 'Gemma 3 12B', badge: 'Google', size: '7.5 GB', desc: 'Higher quality responses, needs more RAM.' },
  { name: 'llama3.2:3b', label: 'Llama 3.2 3B', badge: 'Meta', size: '2.0 GB', desc: 'Extremely fast, good for chat applications.' },
  { name: 'llama3.1:8b', label: 'Llama 3.1 8B', badge: 'Meta', size: '4.7 GB', desc: 'Best balance of speed and quality for local use.' },
  { name: 'mistral:7b', label: 'Mistral 7B', badge: 'Mistral AI', size: '4.1 GB', desc: 'Excellent at instruction following and tool use.' },
  { name: 'phi4:14b', label: 'Phi-4 14B', badge: 'Microsoft', size: '8.9 GB', desc: 'Top-tier reasoning, great for complex questions.' },
  { name: 'qwen2.5:7b', label: 'Qwen 2.5 7B', badge: 'Alibaba', size: '4.7 GB', desc: 'Great multilingual support and tool calling.' },
]

const ANTHROPIC_MODELS = [
  { value: 'claude-3-5-haiku-20241022', label: 'Claude 3.5 Haiku', desc: 'Fastest, most cost-efficient Claude model.' },
  { value: 'claude-3-5-sonnet-20241022', label: 'Claude 3.5 Sonnet', desc: 'Best balance of speed and intelligence.' },
  { value: 'claude-3-opus-20240229', label: 'Claude 3 Opus', desc: 'Most powerful for complex reasoning tasks.' },
]

const OPENAI_MODELS = [
  { value: 'gpt-4o-mini', label: 'GPT-4o Mini', desc: 'Fastest and most affordable GPT-4o variant.' },
  { value: 'gpt-4o', label: 'GPT-4o', desc: 'Latest frontier model, multimodal support.' },
  { value: 'gpt-4-turbo', label: 'GPT-4 Turbo', desc: 'High quality, 128K context window.' },
]

// ─────────────────────────────────────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────────────────────────────────────
function StatusBadge({ online }: { online: boolean }) {
  return (
    <span className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${online ? 'text-green-400 bg-green-400/10' : 'text-gray-500 bg-gray-500/10'}`}>
      {online ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
      {online ? 'Connected' : 'Not configured'}
    </span>
  )
}

function CopyButton({ text, label }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }
  return (
    <button onClick={copy} className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors px-2 py-1 bg-white/5 rounded border border-white/10 hover:border-white/20">
      <Copy className="w-3 h-3" />
      {copied ? 'Copied!' : (label || 'Copy')}
    </button>
  )
}

function CodeBlock({ code }: { code: string }) {
  return (
    <div className="relative bg-black/50 rounded-xl border border-white/10 p-4 font-mono text-sm text-green-300 mt-2 group">
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <CopyButton text={code} />
      </div>
      <pre className="whitespace-pre-wrap break-words pr-16">{code}</pre>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Main page
// ─────────────────────────────────────────────────────────────────────────────
export default function AIDashboard() {
  const [health, setHealth] = useState<ProviderHealth | null>(null)
  const [loading, setLoading] = useState(true)
  const [testPrompt, setTestPrompt] = useState("What's your best LED high bay for a 30ft warehouse ceiling?")
  const [testProvider, setTestProvider] = useState('openai')
  const [testModel, setTestModel] = useState('gpt-4o-mini')
  const [testResult, setTestResult] = useState<TestResult | null>(null)
  const [testing, setTesting] = useState(false)
  const [activeTab, setActiveTab] = useState<'openai' | 'anthropic' | 'ollama'>('ollama')

  const fetchHealth = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/ai-status')
      if (res.ok) setHealth(await res.json())
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchHealth()
    const interval = setInterval(fetchHealth, 15000)
    return () => clearInterval(interval)
  }, [])

  const runTest = async () => {
    setTesting(true)
    setTestResult(null)
    try {
      const res = await fetch('/api/ai-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ provider: testProvider, model: testModel, prompt: testPrompt }),
      })
      setTestResult(await res.json())
    } catch (e) {
      setTestResult({ error: String(e) })
    } finally {
      setTesting(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#050510] text-white pt-24">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <Cpu className="w-8 h-8 text-cyan-400" />
              AI Provider Dashboard
            </h1>
            <p className="text-gray-400 mt-1">
              Active: <span className="text-cyan-400 font-semibold">{health?.activeProvider || '...'}</span>
              {' / '}
              <span className="text-white">{health?.activeModel || '...'}</span>
            </p>
          </div>
          <button onClick={fetchHealth} disabled={loading} className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors text-sm disabled:opacity-50">
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>

        {/* Active provider notice */}
        {health && (
          <div className="mb-6 p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-xl flex items-center gap-3">
            <Zap className="w-5 h-5 text-cyan-400 shrink-0" />
            <div>
              <span className="text-cyan-400 font-semibold">Active Provider: </span>
              <span className="text-white capitalize">{health.activeProvider}</span>
              {' — '}<span className="text-gray-300">Set </span>
              <code className="text-yellow-300 text-sm">AI_PROVIDER</code>
              <span className="text-gray-300"> in .env.local to switch. Options: </span>
              <code className="text-green-300 text-sm">openai</code>
              <span className="text-gray-400">, </span>
              <code className="text-purple-300 text-sm">anthropic</code>
              <span className="text-gray-400">, </span>
              <code className="text-blue-300 text-sm">ollama</code>
            </div>
          </div>
        )}

        {/* Provider status cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {/* OpenAI */}
          <div className={`rounded-2xl p-6 border transition-all ${activeTab === 'openai' ? 'border-cyan-500/50 bg-cyan-500/5' : 'border-white/10 bg-white/5'}`}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="font-bold text-lg">OpenAI</div>
                <div className="text-gray-400 text-sm">GPT-4o, GPT-4o Mini</div>
              </div>
              <StatusBadge online={health?.openai ?? false} />
            </div>
            <div className="text-gray-300 text-sm mb-4">Cloud API. Best quality, requires API key from <code className="text-cyan-300">platform.openai.com</code></div>
            <button onClick={() => setActiveTab('openai')} className="text-sm text-cyan-400 hover:text-cyan-300 flex items-center gap-1">
              Configure <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Anthropic */}
          <div className={`rounded-2xl p-6 border transition-all ${activeTab === 'anthropic' ? 'border-purple-500/50 bg-purple-500/5' : 'border-white/10 bg-white/5'}`}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="font-bold text-lg">Claude (Anthropic)</div>
                <div className="text-gray-400 text-sm">Haiku, Sonnet, Opus</div>
              </div>
              <StatusBadge online={health?.anthropic ?? false} />
            </div>
            <div className="text-gray-300 text-sm mb-4">Cloud API. Excellent reasoning, tool use, and long context. <code className="text-purple-300">console.anthropic.com</code></div>
            <button onClick={() => setActiveTab('anthropic')} className="text-sm text-purple-400 hover:text-purple-300 flex items-center gap-1">
              Configure <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Ollama */}
          <div className={`rounded-2xl p-6 border transition-all ${activeTab === 'ollama' ? 'border-green-500/50 bg-green-500/5' : 'border-white/10 bg-white/5'}`}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="font-bold text-lg flex items-center gap-2">
                  Ollama
                  <span className="text-xs bg-green-400/10 text-green-400 px-2 py-0.5 rounded-full border border-green-400/20">LOCAL / FREE</span>
                </div>
                <div className="text-gray-400 text-sm">Gemma 3, Llama 3, Mistral</div>
              </div>
              <StatusBadge online={health?.ollama ?? false} />
            </div>
            <div className="text-gray-300 text-sm mb-3">
              Runs <strong>100% on your machine</strong>. No API key. Works offline. Powered by your GPU/CPU.
            </div>
            {health?.ollamaModels && health.ollamaModels.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-3">
                {health.ollamaModels.map(m => (
                  <span key={m} className="text-xs bg-green-500/10 text-green-400 px-2 py-0.5 rounded border border-green-500/20">{m}</span>
                ))}
              </div>
            )}
            <button onClick={() => setActiveTab('ollama')} className="text-sm text-green-400 hover:text-green-300 flex items-center gap-1">
              Setup guide <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tab content */}
        <div className="grid lg:grid-cols-2 gap-8 mb-10">
          {/* Config panel */}
          <div className="bg-white/5 rounded-2xl border border-white/10 p-6">

            {/* Ollama setup */}
            {activeTab === 'ollama' && (
              <div>
                <h2 className="text-xl font-bold mb-1 flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-green-400" /> Ollama Local Setup
                </h2>
                <p className="text-gray-400 text-sm mb-5">Run Google Gemma 3, Meta Llama, or Mistral on your own hardware — completely free.</p>

                <div className="space-y-5">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-6 h-6 rounded-full bg-green-500/20 text-green-400 text-xs flex items-center justify-center font-bold">1</span>
                      <span className="font-semibold">Install Ollama for Windows</span>
                      <a href="https://ollama.com/download" target="_blank" rel="noopener noreferrer" className="ml-auto text-xs text-cyan-400 flex items-center gap-1 hover:underline">
                        ollama.com <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                    <p className="text-gray-400 text-sm ml-8">Download the Windows installer. Installs as a system service automatically.</p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-6 h-6 rounded-full bg-green-500/20 text-green-400 text-xs flex items-center justify-center font-bold">2</span>
                      <span className="font-semibold">Pull a model (open PowerShell)</span>
                    </div>
                    <CodeBlock code="# Recommended: Gemma 3 (Google) — Fast + smart
ollama pull gemma3:4b

# OR larger/better options:
ollama pull llama3.2:3b    # Meta — very fast
ollama pull mistral:7b     # Mistral AI — great tool use
ollama pull phi4:14b       # Microsoft Phi-4 — best reasoning" />
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-6 h-6 rounded-full bg-green-500/20 text-green-400 text-xs flex items-center justify-center font-bold">3</span>
                      <span className="font-semibold">Start Ollama server</span>
                    </div>
                    <CodeBlock code="ollama serve" />
                    <p className="text-gray-400 text-xs mt-1 ml-8">Starts at http://localhost:11434 (runs in background after install)</p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-6 h-6 rounded-full bg-green-500/20 text-green-400 text-xs flex items-center justify-center font-bold">4</span>
                      <span className="font-semibold">Set .env.local</span>
                    </div>
                    <CodeBlock code={`AI_PROVIDER=ollama
OLLAMA_MODEL=gemma3:4b
OLLAMA_BASE_URL=http://localhost:11434`} />
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-6 h-6 rounded-full bg-green-500/20 text-green-400 text-xs flex items-center justify-center font-bold">5</span>
                      <span className="font-semibold">Restart dev server</span>
                    </div>
                    <CodeBlock code="npm run dev" />
                  </div>
                </div>

                {/* Model selector */}
                <div className="mt-6">
                  <h3 className="font-semibold text-sm mb-3 text-gray-300">Available Models to Pull</h3>
                  <div className="space-y-2">
                    {OLLAMA_FEATURED.map(m => (
                      <div key={m.name} className={`flex items-start gap-3 p-3 rounded-xl border transition-colors ${health?.ollamaModels?.includes(m.name) ? 'border-green-500/40 bg-green-500/5' : 'border-white/10 bg-white/5'}`}>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-sm">{m.label}</span>
                            <span className="text-xs text-gray-500 bg-white/5 px-1.5 py-0.5 rounded">{m.badge}</span>
                            <span className="text-xs text-gray-500">{m.size}</span>
                            {health?.ollamaModels?.includes(m.name) && (
                              <span className="text-xs text-green-400 flex items-center gap-1"><CheckCircle className="w-3 h-3" />Installed</span>
                            )}
                          </div>
                          <div className="text-xs text-gray-400 mt-0.5">{m.desc}</div>
                        </div>
                        <CopyButton text={`ollama pull ${m.name}`} label="Pull" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* OpenAI config */}
            {activeTab === 'openai' && (
              <div>
                <h2 className="text-xl font-bold mb-1 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-cyan-400" /> OpenAI Configuration
                </h2>
                <p className="text-gray-400 text-sm mb-5">
                  Connect to GPT-4o. Get your API key at{' '}
                  <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">platform.openai.com</a>
                </p>

                <div className="space-y-4">
                  <div>
                    <div className="text-sm font-medium text-gray-300 mb-2">Add to .env.local</div>
                    <CodeBlock code={`AI_PROVIDER=openai
OPENAI_API_KEY=sk-...your-key-here...
AI_MODEL=gpt-4o-mini`} />
                  </div>

                  <div>
                    <div className="text-sm font-medium text-gray-300 mb-2">Available Models</div>
                    <div className="space-y-2">
                      {OPENAI_MODELS.map(m => (
                        <div key={m.value} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10">
                          <div>
                            <div className="font-medium text-sm">{m.label}</div>
                            <div className="text-xs text-gray-400">{m.desc}</div>
                          </div>
                          <CopyButton text={m.value} label={m.value} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Anthropic/Claude config */}
            {activeTab === 'anthropic' && (
              <div>
                <h2 className="text-xl font-bold mb-1 flex items-center gap-2 text-purple-400">
                  Claude (Anthropic) Configuration
                </h2>
                <p className="text-gray-400 text-sm mb-5">
                  Connect to Claude — excellent at tool use and reasoning. Get your key at{' '}
                  <a href="https://console.anthropic.com" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:underline">console.anthropic.com</a>
                </p>

                <div className="space-y-4">
                  <div>
                    <div className="text-sm font-medium text-gray-300 mb-2">Add to .env.local</div>
                    <CodeBlock code={`AI_PROVIDER=anthropic
ANTHROPIC_API_KEY=sk-ant-...your-key-here...
ANTHROPIC_MODEL=claude-3-5-haiku-20241022`} />
                  </div>

                  <div>
                    <div className="text-sm font-medium text-gray-300 mb-2">Available Models</div>
                    <div className="space-y-2">
                      {ANTHROPIC_MODELS.map(m => (
                        <div key={m.value} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10">
                          <div>
                            <div className="font-medium text-sm">{m.label}</div>
                            <div className="text-xs text-gray-400">{m.desc}</div>
                          </div>
                          <CopyButton text={m.value} label="Copy name" />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                      <div className="text-xs text-gray-300">
                        Claude uses the Anthropic Messages API which has a slightly different format than OpenAI. The provider layer handles the conversion automatically — tool calls, system prompts, and multi-turn conversation all work seamlessly.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Test console */}
          <div className="bg-white/5 rounded-2xl border border-white/10 p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Play className="w-5 h-5 text-yellow-400" /> Live Test Console
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Provider</label>
                <select
                  value={testProvider}
                  onChange={e => { setTestProvider(e.target.value); setTestModel(e.target.value === 'openai' ? 'gpt-4o-mini' : e.target.value === 'anthropic' ? 'claude-3-5-haiku-20241022' : 'gemma3:4b') }}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm focus:border-cyan-500/50 outline-none"
                >
                  <option value="openai">OpenAI</option>
                  <option value="anthropic">Anthropic (Claude)</option>
                  <option value="ollama">Ollama (Local)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Model</label>
                {testProvider === 'ollama' ? (
                  <select
                    value={testModel}
                    onChange={e => setTestModel(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm focus:border-cyan-500/50 outline-none"
                  >
                    {health?.ollamaModels && health.ollamaModels.length > 0
                      ? health.ollamaModels.map(m => <option key={m} value={m}>{m}</option>)
                      : OLLAMA_FEATURED.map(m => <option key={m.name} value={m.name}>{m.name}</option>)
                    }
                  </select>
                ) : (
                  <select
                    value={testModel}
                    onChange={e => setTestModel(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm focus:border-cyan-500/50 outline-none"
                  >
                    {(testProvider === 'anthropic' ? ANTHROPIC_MODELS : OPENAI_MODELS).map(m => (
                      <option key={m.value} value={m.value}>{m.label}</option>
                    ))}
                  </select>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Test Prompt</label>
                <textarea
                  rows={3}
                  value={testPrompt}
                  onChange={e => setTestPrompt(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm resize-none focus:border-cyan-500/50 outline-none placeholder-gray-600"
                  placeholder="Ask something..."
                />
              </div>

              <button
                onClick={runTest}
                disabled={testing || !testPrompt}
                className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:from-cyan-400 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
              >
                {testing ? (
                  <><RefreshCw className="w-4 h-4 animate-spin" /> Testing...</>
                ) : (
                  <><Play className="w-4 h-4" /> Run Test</>
                )}
              </button>

              {/* Test result */}
              {testResult && (
                <div className={`rounded-xl p-4 border text-sm ${testResult.ok ? 'bg-green-500/5 border-green-500/20' : 'bg-red-500/5 border-red-500/20'}`}>
                  {testResult.error ? (
                    <div>
                      <div className="text-red-400 font-semibold flex items-center gap-1 mb-2">
                        <XCircle className="w-4 h-4" /> Error
                      </div>
                      <div className="text-gray-300 font-mono text-xs">{testResult.error}</div>
                    </div>
                  ) : (
                    <div>
                      <div className="text-green-400 font-semibold flex items-center gap-1 mb-2">
                        <CheckCircle className="w-4 h-4" /> Response from {testResult.provider} / {testResult.model}
                      </div>
                      <div className="text-gray-200 leading-relaxed whitespace-pre-wrap">{testResult.content}</div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* .env.local quick reference */}
        <div className="bg-white/5 rounded-2xl border border-white/10 p-6">
          <h2 className="text-xl font-bold mb-4">Complete .env.local AI Config Reference</h2>
          <CodeBlock code={`# ── AI Provider ───────────────────────────────────────────────
# Options: openai | anthropic | ollama
AI_PROVIDER=ollama

# ── OpenAI (https://platform.openai.com/api-keys)
OPENAI_API_KEY=sk-...
AI_MODEL=gpt-4o-mini

# ── Anthropic / Claude (https://console.anthropic.com)
ANTHROPIC_API_KEY=sk-ant-...
ANTHROPIC_MODEL=claude-3-5-haiku-20241022

# ── Ollama (local — free, runs on your PC)
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=gemma3:4b
# Pull models: ollama pull gemma3:4b`} />
          <p className="text-gray-500 text-xs mt-3">
            After editing .env.local, restart the dev server with <code className="text-green-300">npm run dev</code>
          </p>
        </div>
      </div>
    </main>
  )
}
