'use client'

import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, CheckCircle, AlertCircle, Zap } from 'lucide-react'

const INQUIRY_TYPES = [
  { value: 'quote', label: 'Request a Quote' },
  { value: 'audit', label: 'Schedule Energy Audit' },
  { value: 'consultation', label: 'LED Consultation' },
  { value: 'ev', label: 'EV Charging Install' },
  { value: 'electrical', label: 'Electrical Contracting' },
  { value: 'wholesale', label: 'Wholesale Pricing' },
  { value: 'other', label: 'Other' },
]

export default function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [formData, setFormData] = useState({
    name: '', company: '', email: '', phone: '',
    inquiryType: 'quote', projectDescription: '', fixtureCount: '', monthlyBill: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          company: formData.company,
          email: formData.email,
          phone: formData.phone,
          source: 'contact-form',
          projectDescription: `[${formData.inquiryType.toUpperCase()}] ${formData.projectDescription}${formData.fixtureCount ? ` | Fixtures: ${formData.fixtureCount}` : ''}${formData.monthlyBill ? ` | Monthly bill: $${formData.monthlyBill}` : ''}`,
        }),
      })
      if (!res.ok) throw new Error('Failed')
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const handle = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setFormData(prev => ({ ...prev, [field]: e.target.value }))

  return (
    <main className="min-h-screen bg-[#050510] text-white pt-24">
      {/* Hero */}
      <section className="py-16 px-4 text-center">
        <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full px-4 py-2 mb-6">
          <Zap className="w-4 h-4 text-cyan-400" />
          <span className="text-cyan-400 text-sm font-medium">We respond within 2 hours</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Let&apos;s <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-green-400">Light Up</span> Your Project
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          From a single fixture to a full-facility retrofit — our team delivers quotes, audits, and installations fast. Norcross, GA and surrounding metro area.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-4 pb-24 grid lg:grid-cols-3 gap-12">
        {/* Contact Info */}
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold mb-6 text-cyan-400">Contact Info</h2>
            <div className="space-y-5">
              {[
                { Icon: MapPin, label: 'Address', value: '6135 Jimmy Carter Blvd\nNorcross, GA 30071' },
                { Icon: Phone, label: 'Phone', value: '(770) 448-8880' },
                { Icon: Mail, label: 'Email', value: 'info@etrenzik.com' },
                { Icon: Clock, label: 'Hours', value: 'Mon–Fri: 8am–6pm ET\nSat: 9am–2pm' },
              ].map(({ Icon, label, value }) => (
                <div key={label} className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <div className="text-gray-400 text-sm">{label}</div>
                    <div className="text-white font-medium whitespace-pre-line">{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Map placeholder */}
          <div className="rounded-2xl overflow-hidden border border-white/10">
            <iframe
              title="Etrenzik Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3307.4!2d-84.214!3d33.940!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDU2JzI0LjAiTiA4NMKwMTInNTAuNCJX!5e0!3m2!1sen!2sus!4v1"
              width="100%"
              height="220"
              loading="lazy"
              className="grayscale opacity-80"
            />
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { n: '< 2hr', label: 'Response Time' },
              { n: '500+', label: 'Products In Stock' },
              { n: '70%', label: 'Avg Energy Savings' },
              { n: '15+', label: 'Years Experience' },
            ].map(({ n, label }) => (
              <div key={label} className="bg-white/5 rounded-xl p-4 text-center border border-white/10">
                <div className="text-2xl font-bold text-cyan-400">{n}</div>
                <div className="text-gray-400 text-xs mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-2">
          <div className="bg-white/5 rounded-2xl border border-white/10 p-8">
            {status === 'success' ? (
              <div className="text-center py-12">
                <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">Message Received!</h3>
                <p className="text-gray-400 max-w-md mx-auto">
                  Thanks! Our team will contact you within 2 business hours. Check your email for a confirmation.
                </p>
                <button onClick={() => setStatus('idle')} className="mt-6 px-6 py-3 bg-cyan-500 text-black font-semibold rounded-xl hover:bg-cyan-400 transition-colors">
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="text-2xl font-bold text-white mb-2">Get a Free Quote or Consultation</h2>
                <p className="text-gray-400 text-sm mb-6">Fill out the form and we&apos;ll get back to you fast with pricing, energy savings estimates, and rebate info.</p>

                <div className="grid md:grid-cols-2 gap-5">
                  <Field label="Your Name *" required>
                    <input required value={formData.name} onChange={handle('name')} placeholder="John Smith" className="input-style" />
                  </Field>
                  <Field label="Company / Organization">
                    <input value={formData.company} onChange={handle('company')} placeholder="ABC Warehouse Inc." className="input-style" />
                  </Field>
                </div>
                <div className="grid md:grid-cols-2 gap-5">
                  <Field label="Email Address *" required>
                    <input required type="email" value={formData.email} onChange={handle('email')} placeholder="john@company.com" className="input-style" />
                  </Field>
                  <Field label="Phone Number">
                    <input type="tel" value={formData.phone} onChange={handle('phone')} placeholder="(770) 555-0000" className="input-style" />
                  </Field>
                </div>
                <Field label="What can we help you with? *" required>
                  <select required value={formData.inquiryType} onChange={handle('inquiryType')} className="input-style">
                    {INQUIRY_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                  </select>
                </Field>
                <div className="grid md:grid-cols-2 gap-5">
                  <Field label="Approximate Fixture Count">
                    <input type="number" min="1" value={formData.fixtureCount} onChange={handle('fixtureCount')} placeholder="e.g. 150" className="input-style" />
                  </Field>
                  <Field label="Current Monthly Electric Bill ($)">
                    <input type="number" min="0" value={formData.monthlyBill} onChange={handle('monthlyBill')} placeholder="e.g. 4500" className="input-style" />
                  </Field>
                </div>
                <Field label="Project Description *" required>
                  <textarea required rows={4} value={formData.projectDescription} onChange={handle('projectDescription')} placeholder="Tell us about your facility, current lighting, and goals..." className="input-style resize-none" />
                </Field>

                {status === 'error' && (
                  <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    Something went wrong. Please call us at (770) 448-8880 or email info@etrenzik.com.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl hover:from-cyan-400 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-lg"
                >
                  {status === 'loading' ? 'Sending...' : 'Send My Message — It\'s Free'}
                </button>
                <p className="text-gray-500 text-xs text-center">
                  No spam ever. By submitting you agree to be contacted by Etrenzik regarding your project.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      <style jsx>{`
        .input-style {
          width: 100%;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 0.75rem;
          padding: 0.75rem 1rem;
          color: white;
          outline: none;
          transition: border-color 0.2s;
        }
        .input-style::placeholder { color: #6b7280; }
        .input-style:focus { border-color: rgba(0,212,255,0.5); }
        .input-style option { background: #0d0d20; color: white; }
      `}</style>
    </main>
  )
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-2">{label}{required && <span className="text-red-400 ml-1">*</span>}</label>
      {children}
    </div>
  )
}
