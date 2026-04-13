'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Zap, ChevronDown } from 'lucide-react'

const NAV_ITEMS = [
  {
    label: 'Products',
    href: '/products',
    children: [
      { label: 'Commercial Indoor', href: '/products?cat=commercial-indoor' },
      { label: 'Industrial / High Bay', href: '/products?cat=industrial' },
      { label: 'Commercial Outdoor', href: '/products?cat=commercial-outdoor' },
      { label: 'Street & Roadway', href: '/products?cat=street-roadway' },
      { label: 'Retrofit Kits & Tubes', href: '/products?cat=retrofit-kits' },
      { label: 'Smart Controls', href: '/products?cat=controls-smart' },
      { label: 'EV Charging', href: '/products?cat=ev-charging' },
    ],
  },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'Commercial Lighting', href: '/services#commercial' },
      { label: 'Lighting Design', href: '/services#design' },
      { label: 'Energy Audits', href: '/services#audit' },
      { label: 'EV Charging Install', href: '/services#ev' },
      { label: 'Smart Home', href: '/smart-home' },
      { label: 'Electrical Contracting', href: '/services#electrical' },
    ],
  },
  {
    label: 'Smart Home',
    href: '/smart-home',
    children: [
      { label: 'Overview', href: '/smart-home' },
      { label: 'Whole Home Audio', href: '/smart-home/whole-home-audio' },
      { label: 'Home Theater', href: '/smart-home/home-theater' },
      { label: 'Networking & Wi-Fi', href: '/smart-home/networking-wifi' },
      { label: 'Smart Lighting & Climate', href: '/smart-home/smart-lighting' },
      { label: 'Outdoor AV & Lighting', href: '/smart-home/outdoor-av' },
      { label: 'Smart Blinds', href: '/smart-home/smart-blinds' },
      { label: 'Garage Automation', href: '/smart-home/garage-automation' },
      { label: 'Security & Cameras', href: '/smart-home/security-cameras' },
    ],
  },
  { label: 'Energy & ESG', href: '/energy' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-brand-dark/95 backdrop-blur-md border-b border-brand-border shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="container-max">
        <div className="flex items-center justify-between h-20 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-brand-primary rounded-lg flex items-center justify-center group-hover:shadow-glow-sm transition-all duration-300">
              <Zap className="w-5 h-5 text-brand-dark fill-brand-dark" />
            </div>
            <span className="font-display text-xl font-black text-white tracking-wider">
              ETREN<span className="text-brand-primary">ZIK</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-gray-300 hover:text-brand-primary transition-colors duration-200 rounded-lg hover:bg-brand-primary/5"
                >
                  {item.label}
                  {item.children && <ChevronDown className="w-3.5 h-3.5 opacity-60" />}
                </Link>
                {item.children && activeDropdown === item.label && (
                  <div className="absolute top-full left-0 mt-1 w-56 glass-card border-brand-border shadow-glow-sm rounded-xl overflow-hidden py-2 z-50">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="flex items-center px-4 py-2.5 text-sm text-gray-400 hover:text-brand-primary hover:bg-brand-primary/5 transition-all duration-150"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Link href="/dashboard" className="text-sm font-medium text-gray-400 hover:text-brand-primary transition-colors" aria-label="Partner Login">
              Login
            </Link>
            <Link href="/contact" className="btn-primary text-xs px-6 py-2.5">
              Free Audit
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-gray-400 hover:text-white transition-colors"
            aria-label="Toggle navigation"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-brand-card border-t border-brand-border">
          <nav className="px-4 py-6 space-y-1">
            {NAV_ITEMS.map((item) => (
              <div key={item.label}>
                <Link
                  href={item.href}
                  className="block px-4 py-3 text-sm font-medium text-gray-300 hover:text-brand-primary hover:bg-brand-primary/5 rounded-lg transition-all"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="ml-4 mt-1 space-y-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="block px-4 py-2 text-xs text-gray-500 hover:text-brand-primary rounded-lg transition-all"
                        onClick={() => setIsOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4 flex flex-col gap-3">
              <Link href="/contact" className="btn-primary justify-center" onClick={() => setIsOpen(false)}>
                Free Energy Audit
              </Link>
              <Link href="/products" className="btn-secondary justify-center" onClick={() => setIsOpen(false)}>
                Shop Products
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
