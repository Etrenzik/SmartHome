import type { Metadata } from 'next'
import Link from 'next/link'
import { Lightbulb, Zap, Car, Home, Settings, Wrench, ArrowRight, CheckCircle2, Phone } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Commercial LED Lighting Services — Energy Audits, Installs & Controls',
  description:
    'Etrenzik offers commercial lighting design, LED retrofits, energy audits, EV charging installation, smart controls, and licensed electrical contracting. Free consultation.',
  alternates: { canonical: 'https://etrenzik.com/services' },
}

const SERVICES_DETAIL = [
  {
    id: 'commercial',
    icon: Lightbulb,
    color: '#00d4ff',
    title: 'Commercial LED Lighting',
    subtitle: 'Turnkey LED Retrofits & New Installations',
    description:
      'Etrenzik makes commercial lighting upgrades simple. We handle everything — from audit and design to installation and rebate filing. Reduce energy costs 60–80% guaranteed.',
    applications: [
      'Office Buildings', 'Retail Stores & Malls', 'Restaurants & Hospitality',
      'Healthcare & Medical', 'Schools & Universities', 'Houses of Worship',
    ],
    process: [
      'Free On-Site Lighting Audit',
      'Custom LED Design & Layout',
      'ROI & Rebate Analysis',
      'Product Selection & Procurement',
      'Professional Installation',
      'Rebate Application Filing',
    ],
    cta: { label: 'Request Free Audit', href: '/contact?type=audit' },
  },
  {
    id: 'industrial',
    icon: Settings,
    color: '#39ff14',
    title: 'Industrial Lighting',
    subtitle: 'Warehouses, Manufacturing & Distribution',
    description:
      'High-performance LED solutions for demanding industrial environments. Replace 250–1000W HID with efficient LED for massive energy savings and improved safety.',
    applications: [
      'Warehouses (18–40ft ceilings)', 'Manufacturing Plants', 'Distribution Centers',
      'Cold Storage Facilities', 'Airplane Hangars', 'Auto Dealerships',
    ],
    process: [
      'Photometric Analysis & Layout',
      'DLC-Listed Product Selection',
      'Energy Code Compliance Review',
      'Phased Installation Planning',
      'Commissioning & Testing',
    ],
    cta: { label: 'Get Industrial Quote', href: '/contact?type=quote' },
  },
  {
    id: 'ev',
    icon: Car,
    color: '#ffd700',
    title: 'EV Charging Stations',
    subtitle: 'Commercial Level 2 & DC Fast Charge',
    description:
      'Complete EV charging solutions for businesses, parking lots, fleets, and municipalities. OCPP compliant, networked, with real-time energy monitoring.',
    applications: [
      'Office Parking', 'Retail Shopping Centers', 'Hotels & Hospitality',
      'Municipal Lots', 'Fleet Depots', 'Multi-Family Properties',
    ],
    process: [
      'Site Assessment & Load Analysis',
      'Charger Selection (Level 2 / DCFC)',
      'Permit & NEC Design',
      'Licensed Electrical Installation',
      'Network Setup & App Configuration',
      'Ongoing Monitoring & Support',
    ],
    cta: { label: 'Plan My EV Station', href: '/contact?type=ev' },
  },
  {
    id: 'smart',
    icon: Zap,
    color: '#a855f7',
    title: 'Smart Lighting Controls',
    subtitle: 'Zigbee, DALI, 0-10V & BMS Integration',
    description:
      'Advanced lighting control systems for scheduling, occupancy sensing, daylight harvesting, and BMS integration. Reduce energy use an additional 20–30% on top of LED savings.',
    applications: [
      'Large Office Floors', 'Open Warehouses', 'Parking Structures',
      'Municipal Facilities', 'Campus Buildings', 'Industrial Plants',
    ],
    process: [
      'Control System Design',
      'Protocol Selection (Zigbee/DALI/0-10V)',
      'Sensor Placement Planning',
      'Hardware Installation',
      'Programming & Configuration',
      'Training & Documentation',
    ],
    cta: { label: 'Design My Control System', href: '/contact?type=smart' },
  },
  {
    id: 'smart-home',
    icon: Home,
    color: '#00d4ff',
    title: 'Smart Home Controls',
    subtitle: 'Whole-Home Automation & Lighting',
    description:
      'All-in-one smart home controls from a single app. Control lighting, dimming, scenes, schedules, and small appliances. Compatible with Wi-Fi, Bluetooth, and Zigbee.',
    applications: [
      'Single Family Homes', 'Luxury Condos', 'Multi-Family Units',
      'Home Offices', 'Home Theaters', 'Outdoor Entertainment',
    ],
    process: [
      'Smart Home Assessment',
      'System Design & Hub Selection',
      'Device Installation',
      'App Setup (Alexa/Google/Apple)',
      'Scene & Automation Programming',
    ],
    cta: { label: 'Plan Smart Home', href: '/contact?type=smart-home' },
  },
  {
    id: 'electrical',
    icon: Wrench,
    color: '#ff6b35',
    title: 'Electrical Contracting',
    subtitle: 'Licensed Electrical Services Nationwide',
    description:
      'Our network of licensed electrical contractors handles everything from panel upgrades and service entrance work to full new construction electrical. Available nationwide.',
    applications: [
      'New Construction', 'Service Upgrades', 'Panel Replacements',
      'Conduit & Wiring', 'Emergency Services', 'Code Compliance Repairs',
    ],
    process: [
      'Requirements Assessment',
      'Licensed Contractor Matching',
      'Permitting & Engineering',
      'Professional Installation',
      'Inspection & Sign-Off',
    ],
    cta: { label: 'Get Electrical Quote', href: '/contact?type=electrical' },
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-brand-dark pt-24">
      {/* Header */}
      <div className="bg-gradient-to-b from-brand-card to-brand-dark border-b border-brand-border">
        <div className="container-max px-4 sm:px-6 lg:px-8 py-16 text-center">
          <span className="badge-cyan mb-4">What We Do</span>
          <h1 className="font-display text-5xl font-black text-white leading-tight mb-5">
            Complete Electrical &<br />
            <span className="text-gradient">Lighting Services</span>
          </h1>
          <p className="text-brand-muted text-lg max-w-2xl mx-auto">
            Etrenzik provides a network of qualified commercial electrical services
            designed to meet the needs of businesses of all sizes and industries — nationwide.
          </p>
        </div>
      </div>

      {/* Services Detail */}
      <div className="container-max px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {SERVICES_DETAIL.map((service, i) => {
          const Icon = service.icon
          const isEven = i % 2 === 0
          return (
            <div key={service.id} id={service.id} className={`grid lg:grid-cols-2 gap-12 items-start ${!isEven ? 'lg:flex-row-reverse' : ''}`}>
              {/* Content */}
              <div className={!isEven ? 'lg:order-2' : ''}>
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                  style={{ background: `${service.color}15`, border: `1px solid ${service.color}30` }}
                >
                  <Icon style={{ color: service.color }} className="w-7 h-7" />
                </div>
                <p className="text-brand-muted text-sm uppercase tracking-widest mb-2">{service.subtitle}</p>
                <h2 className="font-display text-3xl font-bold text-white mb-4">{service.title}</h2>
                <p className="text-gray-300 leading-relaxed mb-6">{service.description}</p>

                <Link href={service.cta.href} className="btn-primary mb-8" style={{ background: service.color, color: '#050510' }}>
                  {service.cta.label} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Cards */}
              <div className={`${!isEven ? 'lg:order-1' : ''} space-y-5`}>
                <div className="glass-card p-6">
                  <h3 className="text-white font-semibold text-sm mb-4">Applications</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {service.applications.map((app) => (
                      <div key={app} className="flex items-center gap-2 text-xs text-gray-400">
                        <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: service.color }} />
                        {app}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="glass-card p-6">
                  <h3 className="text-white font-semibold text-sm mb-4">Our Process</h3>
                  <ol className="space-y-2">
                    {service.process.map((step, idx) => (
                      <li key={step} className="flex items-center gap-3 text-xs text-gray-400">
                        <span
                          className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black flex-shrink-0"
                          style={{ background: `${service.color}20`, color: service.color, border: `1px solid ${service.color}30` }}
                        >
                          {idx + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Bottom CTA */}
      <div className="bg-brand-card border-t border-brand-border">
        <div className="container-max px-4 sm:px-6 lg:px-8 py-14 text-center">
          <h2 className="font-display text-3xl font-bold text-white mb-4">
            Not Sure Where to Start?
          </h2>
          <p className="text-brand-muted max-w-lg mx-auto mb-8">
            Our free energy audit covers everything — existing fixtures, energy bills, available rebates,
            and a complete upgrade proposal with ROI numbers.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact?type=audit" className="btn-primary">
              Book Free Energy Audit <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="tel:+17705550100" className="btn-secondary">
              <Phone className="w-4 h-4" /> (770) 555-0100
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
