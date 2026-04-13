'use client'

import { useState, useEffect } from 'react'
import { Users, Package, TrendingUp, Zap, RefreshCw, ChevronUp, ChevronDown } from 'lucide-react'

// ── Types ──────────────────────────────────────────────────────────────────
interface Lead {
  id: string
  name: string
  email: string
  company?: string
  phone?: string
  source: string
  score: number
  status: string
  createdAt: string
  projectDescription?: string
}

interface WorkflowRun {
  workflowId: string
  workflowName: string
  status: string
  triggeredAt: string
  context: Record<string, unknown>
}

// ── StatsCard ─────────────────────────────────────────────────────────────
function StatsCard({ title, value, sub, icon: Icon, trend, color }: {
  title: string; value: string | number; sub?: string;
  icon: React.ElementType; trend?: number; color: string
}) {
  return (
    <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
      <div className="flex justify-between items-start mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
          <Icon className="w-6 h-6" />
        </div>
        {trend !== undefined && (
          <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${trend >= 0 ? 'text-green-400 bg-green-400/10' : 'text-red-400 bg-red-400/10'}`}>
            {trend >= 0 ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>
      <div className="text-3xl font-bold text-white mb-1">{value}</div>
      <div className="text-gray-400 text-sm">{title}</div>
      {sub && <div className="text-gray-500 text-xs mt-1">{sub}</div>}
    </div>
  )
}

// ── LeadsTable ─────────────────────────────────────────────────────────────
function LeadsTable({ leads, loading }: { leads: Lead[]; loading: boolean }) {
  const scoreColor = (s: number) => s >= 75 ? 'text-green-400 bg-green-400/10' : s >= 50 ? 'text-yellow-400 bg-yellow-400/10' : 'text-gray-400 bg-gray-400/10'
  const srcColors: Record<string, string> = {
    'contact-form': 'text-blue-400', 'chat': 'text-purple-400', 'ai-chat': 'text-cyan-400', 'audit': 'text-green-400'
  }

  return (
    <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
      <div className="px-6 py-4 border-b border-white/10">
        <h3 className="font-semibold text-white">Recent Leads</h3>
        <p className="text-gray-400 text-sm">{leads.length} total captured</p>
      </div>
      {loading ? (
        <div className="p-8 text-center text-gray-400">Loading leads...</div>
      ) : leads.length === 0 ? (
        <div className="p-8 text-center text-gray-400">No leads yet. Share the site to start capturing!</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs text-gray-500 uppercase border-b border-white/5">
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3">Company</th>
                <th className="px-6 py-3">Source</th>
                <th className="px-6 py-3">Score</th>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {leads.slice(0, 20).map(lead => (
                <tr key={lead.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-3">
                    <div className="font-medium text-sm">{lead.name}</div>
                    <div className="text-gray-500 text-xs">{lead.email}</div>
                  </td>
                  <td className="px-6 py-3 text-gray-300 text-sm">{lead.company || '—'}</td>
                  <td className="px-6 py-3">
                    <span className={`text-xs font-medium ${srcColors[lead.source] || 'text-gray-400'}`}>{lead.source}</span>
                  </td>
                  <td className="px-6 py-3">
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${scoreColor(lead.score)}`}>{lead.score}</span>
                  </td>
                  <td className="px-6 py-3 text-gray-400 text-xs whitespace-nowrap">
                    {new Date(lead.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-3 text-gray-400 text-xs max-w-xs truncate">{lead.projectDescription || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

// ── WorkflowMonitor ────────────────────────────────────────────────────────
function WorkflowMonitor({ runs }: { runs: WorkflowRun[] }) {
  const statusColor: Record<string, string> = {
    completed: 'text-green-400 bg-green-400/10',
    running: 'text-yellow-400 bg-yellow-400/10',
    failed: 'text-red-400 bg-red-400/10',
    triggered: 'text-blue-400 bg-blue-400/10',
  }
  return (
    <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
      <div className="px-6 py-4 border-b border-white/10">
        <h3 className="font-semibold text-white">Workflow Activity</h3>
        <p className="text-gray-400 text-sm">{runs.length} workflows triggered</p>
      </div>
      {runs.length === 0 ? (
        <div className="p-8 text-center text-gray-400">No workflow runs yet.</div>
      ) : (
        <div className="divide-y divide-white/5">
          {runs.slice(0, 10).map((r, i) => (
            <div key={i} className="px-6 py-3 flex items-center justify-between gap-4 hover:bg-white/5 transition-colors">
              <div>
                <div className="text-sm font-medium text-white">{r.workflowName || r.workflowId}</div>
                <div className="text-xs text-gray-500 mt-0.5">
                  {r.context?.leadName ? `Lead: ${r.context.leadName}` : 'System trigger'}
                </div>
              </div>
              <div className="text-right shrink-0">
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${statusColor[r.status] || 'text-gray-400 bg-gray-400/10'}`}>
                  {r.status}
                </span>
                <div className="text-xs text-gray-500 mt-1">{new Date(r.triggeredAt).toLocaleString()}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ── Main Dashboard Page ────────────────────────────────────────────────────
export default function DashboardPage() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [workflowRuns, setWorkflowRuns] = useState<WorkflowRun[]>([])
  const [loading, setLoading] = useState(true)
  const [lastRefresh, setLastRefresh] = useState(new Date())

  const fetchData = async () => {
    setLoading(true)
    try {
      const [leadsRes] = await Promise.all([
        fetch('/api/leads', { headers: { 'x-admin-secret': process.env.NEXT_PUBLIC_ADMIN_SECRET || 'changeme' } }),
      ])
      if (leadsRes.ok) {
        const data = await leadsRes.json()
        setLeads(data.leads || [])
        setWorkflowRuns(data.workflowRuns || [])
      }
    } catch {
      // ignore
    } finally {
      setLoading(false)
      setLastRefresh(new Date())
    }
  }

  useEffect(() => { fetchData() }, [])

  const hotLeads = leads.filter(l => l.score >= 75).length
  const avgScore = leads.length > 0 ? Math.round(leads.reduce((a, l) => a + l.score, 0) / leads.length) : 0
  const todayLeads = leads.filter(l => new Date(l.createdAt).toDateString() === new Date().toDateString()).length

  return (
    <main className="min-h-screen bg-[#050510] text-white pt-24">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-gray-400 mt-1">Last updated: {lastRefresh.toLocaleTimeString()}</p>
          </div>
          <button
            onClick={fetchData}
            className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors text-sm"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard title="Total Leads" value={leads.length} sub={`${todayLeads} today`} icon={Users} trend={12} color="bg-blue-500/10 text-blue-400" />
          <StatsCard title="Hot Leads (75+)" value={hotLeads} sub="Score ≥ 75" icon={TrendingUp} trend={8} color="bg-green-500/10 text-green-400" />
          <StatsCard title="Avg Lead Score" value={avgScore} sub="Out of 100" icon={Zap} color="bg-yellow-500/10 text-yellow-400" />
          <StatsCard title="Products In Stock" value="500+" sub="Norcross, GA" icon={Package} color="bg-cyan-500/10 text-cyan-400" />
        </div>

        {/* Leads table + workflow monitor */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <LeadsTable leads={leads} loading={loading} />
          </div>
          <div>
            <WorkflowMonitor runs={workflowRuns} />
          </div>
        </div>

        {/* Quick actions */}
        <div className="mt-8 grid sm:grid-cols-4 gap-4">
          <a href="/dashboard/ai" className="bg-white/5 rounded-xl p-4 border border-cyan-500/20 hover:bg-cyan-500/5 transition-colors text-center text-sm">
            <div className="text-cyan-400 font-semibold">AI Provider</div>
            <div className="text-gray-400 text-xs mt-1">Ollama / Claude / OpenAI</div>
          </a>
          <a href="/api/leads" target="_blank" className="bg-white/5 rounded-xl p-4 border border-white/10 hover:bg-white/10 transition-colors text-center text-sm">
            <div className="text-cyan-400 font-semibold">Export Leads</div>
            <div className="text-gray-400 text-xs mt-1">View raw JSON</div>
          </a>
          <a href="/api/workflows" target="_blank" className="bg-white/5 rounded-xl p-4 border border-white/10 hover:bg-white/10 transition-colors text-center text-sm">
            <div className="text-purple-400 font-semibold">View Workflows</div>
            <div className="text-gray-400 text-xs mt-1">All definitions</div>
          </a>
          <a href="/api/mcp" target="_blank" className="bg-white/5 rounded-xl p-4 border border-white/10 hover:bg-white/10 transition-colors text-center text-sm">
            <div className="text-green-400 font-semibold">MCP Tool List</div>
            <div className="text-gray-400 text-xs mt-1">Available AI tools</div>
          </a>
        </div>
      </div>
    </main>
  )
}
