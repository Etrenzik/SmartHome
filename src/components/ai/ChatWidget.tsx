'use client'

import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Minimize2, Bot, Sparkles, Zap } from 'lucide-react'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

const QUICK_PROMPTS = [
  'What LED panel replaces 2-lamp T8 fluorescent?',
  'Calculate savings for 100 metal halide fixtures',
  'Do you have DLC-listed high bay lights?',
  'What utility rebates are available in Georgia?',
  'Price quote for 50 LED wall packs',
]

const WELCOME_MSG: Message = {
  id: 'welcome',
  role: 'assistant',
  content: `Hi! I'm Etrenzik's AI assistant — available 24/7. I can help you with:\n\n• **Product recommendations** — LED panels, high bays, outdoor, controls\n• **ROI calculations** — exact savings, payback, and CO₂ impact\n• **Utility rebates** — DLC product rebate lookups by state\n• **Quotes** — volume pricing and custom project quotes\n• **Energy codes** — ASHRAE 90.1, DLC, ENERGY STAR compliance\n\nWhat can I help you with today?`,
  timestamp: new Date(),
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([WELCOME_MSG])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  async function sendMessage(text?: string) {
    const userText = text || input.trim()
    if (!userText || isLoading) return
    setInput('')

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: userText,
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, userMsg])
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({ role: m.role, content: m.content })),
        }),
      })

      if (!response.ok) throw new Error('Chat error')
      const data = await response.json()

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: data.content || 'Sorry, something went wrong. Please try again or call us at (770) 555-0100.',
          timestamp: new Date(),
        },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: 'I\'m having trouble connecting right now. Please call us at **(770) 555-0100** or email **info@etrenzik.com** — we\'re here to help!',
          timestamp: new Date(),
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  function formatContent(content: string) {
    // Simple markdown-like formatting
    return content
      .split('\n')
      .map((line, i) => {
        const formatted = line
          .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
          .replace(/\*(.*?)\*/g, '<em>$1</em>')
          .replace(/•/g, '•')
        return <p key={i} className="mb-1" dangerouslySetInnerHTML={{ __html: formatted }} />
      })
  }

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-brand-primary flex items-center justify-center shadow-glow-md hover:shadow-glow-lg transition-all duration-300 group ${isOpen ? 'hidden' : 'flex'}`}
        aria-label="Open AI Chat"
      >
        <MessageCircle className="w-6 h-6 text-brand-dark fill-brand-dark group-hover:scale-110 transition-transform" />
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-brand-primary/30 animate-ping" />
        {/* Badge */}
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-accent rounded-full flex items-center justify-center">
          <span className="text-[8px] font-black text-brand-dark">AI</span>
        </span>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[380px] h-[580px] glass-card border-brand-primary/20 shadow-glow-md flex flex-col overflow-hidden rounded-2xl">
          {/* Header */}
          <div className="bg-gradient-to-r from-brand-primary/10 to-brand-secondary/10 border-b border-brand-border px-4 py-3 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-brand-primary/15 border border-brand-primary/30 flex items-center justify-center">
                <Bot className="w-5 h-5 text-brand-primary" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm flex items-center gap-1.5">
                  Etrenzik AI
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
                </p>
                <p className="text-brand-muted text-xs">Online 24/7 — LED Lighting Expert</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setIsOpen(false)} className="p-1.5 text-brand-muted hover:text-white transition-colors rounded-lg hover:bg-brand-primary/10" aria-label="Minimize">
                <Minimize2 className="w-4 h-4" />
              </button>
              <button onClick={() => setIsOpen(false)} className="p-1.5 text-brand-muted hover:text-white transition-colors rounded-lg hover:bg-brand-primary/10" aria-label="Close">
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.role === 'assistant' && (
                  <div className="w-6 h-6 rounded-lg bg-brand-primary/15 border border-brand-primary/20 flex items-center justify-center mr-2 flex-shrink-0 mt-1">
                    <Zap className="w-3 h-3 text-brand-primary" />
                  </div>
                )}
                <div className={msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}>
                  <div className="text-xs leading-relaxed">
                    {formatContent(msg.content)}
                  </div>
                  <p className="text-[10px] text-brand-muted/60 mt-1.5 text-right">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="w-6 h-6 rounded-lg bg-brand-primary/15 border border-brand-primary/20 flex items-center justify-center mr-2 flex-shrink-0">
                  <Zap className="w-3 h-3 text-brand-primary" />
                </div>
                <div className="chat-bubble-ai">
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-brand-primary animate-bounce"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick prompts */}
          {messages.length <= 1 && (
            <div className="px-4 pb-2 flex-shrink-0">
              <div className="flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.slice(0, 3).map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => sendMessage(prompt)}
                    className="text-[10px] text-brand-primary bg-brand-primary/10 border border-brand-primary/20 rounded-full px-2.5 py-1 hover:bg-brand-primary/20 transition-all truncate max-w-full"
                  >
                    {prompt.length > 30 ? prompt.slice(0, 30) + '…' : prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="border-t border-brand-border p-3 flex-shrink-0">
            <form
              onSubmit={(e) => { e.preventDefault(); sendMessage() }}
              className="flex items-center gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about LED products, prices, rebates..."
                className="flex-1 bg-brand-dark border border-brand-border rounded-xl px-3 py-2 text-xs text-white placeholder:text-brand-muted/50 focus:border-brand-primary focus:outline-none transition-all"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="w-8 h-8 rounded-xl bg-brand-primary flex items-center justify-center flex-shrink-0 disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-glow-sm transition-all"
                aria-label="Send"
              >
                <Send className="w-3.5 h-3.5 text-brand-dark" />
              </button>
            </form>
            <p className="text-[10px] text-brand-muted/40 text-center mt-2">
              Powered by Etrenzik AI · MCP Agentic System
            </p>
          </div>
        </div>
      )}
    </>
  )
}
