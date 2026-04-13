'use client'

import { useState } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { DollarSign, Leaf, BarChart3, Zap, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react'
import { calculateROI, estimateDLCRebate, STATE_INCENTIVES, ENERGY_CODES, ASHRAE_901_LPD } from '@/lib/energy/calculations'

// NOTE: This is a client component; metadata moved to metadata.ts in server parent
// The full page is split: server layout + this client calculator

const STATES = ['GA', 'FL', 'NC', 'SC', 'TN', 'AL', 'TX', 'OH', 'PA', 'NJ', 'MA', 'CA', 'NY']

export default function EnergyPageClient() {
  const [form, setForm] = useState({
    currentFixtureCount: 50,
    currentWattsPerFixture: 250,
    proposedWattsPerFixture: 100,
    hoursPerDay: 10,
    daysPerYear: 300,
    utilityRateKwh: 0.12,
    implementationCost: 15000,
    stateAbbr: 'GA',
    dlcTier: 'premium' as 'standard' | 'premium',
  })
  const [result, setResult] = useState<ReturnType<typeof calculateROI> | null>(null)
  const [rebates, setRebates] = useState<ReturnType<typeof estimateDLCRebate> | null>(null)

  function handleCalculate() {
    const roi = calculateROI({
      ...form,
      dlcRebatePerFixture: form.dlcTier === 'premium' ? 45 : 25,
    })
    const reb = estimateDLCRebate(form.currentFixtureCount, form.dlcTier)
    setResult(roi)
    setRebates(reb)
  }

  const stateIncentives = STATE_INCENTIVES[form.stateAbbr]

  return (
    <div className="min-h-screen bg-brand-dark pt-24">
      {/* Header */}
      <div className="bg-gradient-to-b from-brand-card to-brand-dark border-b border-brand-border">
        <div className="container-max px-4 sm:px-6 lg:px-8 py-16 text-center">
          <span className="badge-green mb-4">Energy & Sustainability</span>
          <h1 className="font-display text-5xl font-black text-white leading-tight mb-5">
            Maximize Savings.<br />
            <span className="text-gradient-green">Minimize Your Footprint.</span>
          </h1>
          <p className="text-brand-muted text-lg max-w-2xl mx-auto">
            ROI calculator, utility rebate finder, SREC tracker, ESG reporting, and energy code compliance —
            all in one place.
          </p>
        </div>
      </div>

      <div className="container-max px-4 sm:px-6 lg:px-8 py-14 space-y-20">
        {/* ROI Calculator */}
        <section id="calculator">
          <div className="text-center mb-10">
            <h2 className="section-title">
              LED ROI <span className="text-gradient">Calculator</span>
            </h2>
            <p className="section-subtitle">See your exact savings before you buy anything.</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Inputs */}
            <div className="glass-card p-8">
              <h3 className="font-semibold text-white mb-6">Your Project Details</h3>
              <div className="space-y-4">
                {[
                  { key: 'currentFixtureCount', label: 'Number of Existing Fixtures', min: 1, max: 10000 },
                  { key: 'currentWattsPerFixture', label: 'Current Watts / Fixture', min: 10, max: 2000 },
                  { key: 'proposedWattsPerFixture', label: 'Proposed LED Watts / Fixture', min: 5, max: 1000 },
                  { key: 'hoursPerDay', label: 'Operating Hours / Day', min: 1, max: 24 },
                  { key: 'daysPerYear', label: 'Days / Year', min: 1, max: 365 },
                  { key: 'utilityRateKwh', label: 'Utility Rate ($/kWh)', min: 0.05, max: 0.50, step: 0.01 },
                  { key: 'implementationCost', label: 'Total Implementation Cost ($)', min: 0, max: 10000000 },
                ].map(({ key, label, min, max, step }) => (
                  <div key={key}>
                    <label className="text-brand-muted text-xs mb-1.5 block">{label}</label>
                    <input
                      type="number"
                      min={min}
                      max={max}
                      step={step ?? 1}
                      value={form[key as keyof typeof form] as number}
                      onChange={(e) => setForm({ ...form, [key]: parseFloat(e.target.value) || 0 })}
                      className="form-input"
                    />
                  </div>
                ))}

                <div>
                  <label className="text-brand-muted text-xs mb-1.5 block">State</label>
                  <select
                    value={form.stateAbbr}
                    onChange={(e) => setForm({ ...form, stateAbbr: e.target.value })}
                    className="form-input"
                  >
                    {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                <div>
                  <label className="text-brand-muted text-xs mb-1.5 block">DLC Tier</label>
                  <select
                    value={form.dlcTier}
                    onChange={(e) => setForm({ ...form, dlcTier: e.target.value as 'standard' | 'premium' })}
                    className="form-input"
                  >
                    <option value="premium">DLC Premium (higher rebates)</option>
                    <option value="standard">DLC Standard</option>
                  </select>
                </div>

                <button onClick={handleCalculate} className="btn-accent w-full justify-center mt-2">
                  Calculate My Savings <Zap className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Results */}
            <div className="space-y-5">
              {!result ? (
                <div className="glass-card p-10 text-center text-brand-muted">
                  <BarChart3 className="w-12 h-12 mx-auto mb-4 opacity-30" />
                  <p>Enter your project details and click Calculate to see your ROI</p>
                </div>
              ) : (
                <>
                  {/* Top savings card */}
                  <div className="glass-card p-7 border-brand-accent/30 bg-gradient-to-br from-brand-accent/5 to-transparent">
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <p className="text-brand-muted text-xs">Annual Savings</p>
                        <p className="font-display text-3xl font-black text-brand-accent">
                          ${result.annualSavingsDollars.toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-brand-muted text-xs">Payback Period</p>
                        <p className="font-display text-3xl font-black text-brand-primary">
                          {result.simplePaybackYears}yr
                        </p>
                      </div>
                      <div>
                        <p className="text-brand-muted text-xs">Energy Reduction</p>
                        <p className="font-display text-2xl font-black text-white">
                          {result.percentEnergyReduction}%
                        </p>
                      </div>
                      <div>
                        <p className="text-brand-muted text-xs">5-Year ROI</p>
                        <p className="font-display text-2xl font-black text-brand-gold">
                          {result.roi5Year}%
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Detail grid */}
                  <div className="glass-card p-6 grid grid-cols-2 gap-4">
                    {[
                      { label: 'Annual kWh Saved', value: `${result.annualSavingsKwh.toLocaleString()} kWh` },
                      { label: 'CO₂ Avoided / Year', value: `${result.annualCO2AvoidedTons} tons` },
                      { label: 'Total Rebates', value: `$${result.totalRebates.toLocaleString()}` },
                      { label: 'Net Cost After Rebates', value: `$${result.netCost.toLocaleString()}` },
                      { label: 'Trees Equivalent', value: `${result.treesEquivalent.toLocaleString()}` },
                      { label: '10-Year NPV', value: `$${result.npv10Year.toLocaleString()}` },
                    ].map(({ label, value }) => (
                      <div key={label}>
                        <p className="text-brand-muted text-xs">{label}</p>
                        <p className="text-white font-semibold text-sm">{value}</p>
                      </div>
                    ))}
                  </div>

                  {rebates && (
                    <div className="glass-card p-5 border-brand-primary/20">
                      <div className="flex items-start gap-3">
                        <DollarSign className="w-5 h-5 text-brand-primary flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-white font-semibold text-sm">Estimated Utility Rebate</p>
                          <p className="font-display text-2xl text-brand-primary font-black">
                            ${rebates.total.toLocaleString()}
                          </p>
                          <p className="text-brand-muted text-xs mt-1">{rebates.note}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  <Link href="/contact?type=audit" className="btn-primary w-full justify-center">
                    Get My Full Energy Report <ArrowRight className="w-4 h-4" />
                  </Link>
                </>
              )}
            </div>
          </div>
        </section>

        {/* State Incentives */}
        <section id="rebates">
          <div className="text-center mb-10">
            <h2 className="section-title">
              Utility Rebates &<br />
              <span className="text-gradient">State Incentives</span>
            </h2>
            <p className="section-subtitle">
              Programs in {form.stateAbbr || 'your area'} — updated regularly from DSIRE database.
            </p>
          </div>
          {stateIncentives ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {stateIncentives.programs.map((prog) => (
                <div key={prog.name} className="glass-card p-6">
                  <span className="badge-cyan mb-3">{prog.type}</span>
                  <h3 className="text-white font-semibold mb-2">{prog.name}</h3>
                  <p className="text-brand-accent font-mono text-sm font-bold mb-2">{prog.amount}</p>
                  <p className="text-brand-muted text-xs mb-4">Provider: {prog.provider}</p>
                  {prog.dlcRequired && (
                    <div className="flex items-center gap-1.5 text-xs text-brand-primary mb-3">
                      <CheckCircle2 className="w-3.5 h-3.5" /> DLC listing required — Etrenzik products qualify
                    </div>
                  )}
                  <a href={prog.url} target="_blank" rel="noopener noreferrer" className="text-brand-primary text-xs font-semibold hover:underline">
                    View Program Details →
                  </a>
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-card p-8 text-center">
              <AlertCircle className="w-8 h-8 text-brand-muted mx-auto mb-3" />
              <p className="text-brand-muted">Select a state above to view available incentive programs.</p>
              <p className="text-brand-muted text-sm mt-2">Federal programs (179D, USDA REAP) apply in all states.</p>
            </div>
          )}
        </section>

        {/* Energy Codes */}
        <section id="energy-codes">
          <div className="text-center mb-10">
            <h2 className="section-title">
              Energy Code<br />
              <span className="text-gradient">Compliance</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(ENERGY_CODES).map(([key, code]) => (
              <div key={key} className="glass-card p-6">
                <h3 className="font-display text-base font-bold text-brand-primary mb-2">{code.name}</h3>
                <p className="text-gray-300 text-sm mb-3">{code.description}</p>
                <p className="text-brand-muted text-xs leading-relaxed">{code.lightingRequirement}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ASHRAE LPD Table */}
        <section id="esg">
          <div className="glass-card p-8">
            <h2 className="font-display text-2xl font-bold text-white mb-2">
              ASHRAE 90.1-2019 Lighting Power Density (LPD)
            </h2>
            <p className="text-brand-muted text-sm mb-6">
              Max allowed watts per square foot by space type. Etrenzik LED products meet all LPD limits.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-brand-border">
                    <th className="text-left py-3 text-brand-muted font-medium">Space Type</th>
                    <th className="text-right py-3 text-brand-muted font-medium">Max LPD (W/sqft)</th>
                    <th className="text-right py-3 text-brand-muted font-medium">Standard</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(ASHRAE_901_LPD).map(([type, data]) => (
                    <tr key={type} className="border-b border-brand-border/30">
                      <td className="py-3 text-gray-300 capitalize">{type.replace(/_/g, ' ')}</td>
                      <td className="py-3 text-brand-primary font-mono text-right">{data.w_per_sqft}</td>
                      <td className="py-3 text-brand-muted text-right text-xs">{data.standard}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
