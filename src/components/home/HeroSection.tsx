'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowRight, Zap, ShieldCheck, Star, MapPin } from 'lucide-react'

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Animated particle field simulating LED light beams
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number; hue: number }[] = []
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.6 + 0.1,
        hue: Math.random() > 0.7 ? 145 : 193, // cyan or green
      })
    }

    let animId: number
    function animate() {
      if (!ctx || !canvas) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `hsla(${p.hue}, 100%, 65%, ${p.opacity})`
        ctx.fill()

        // glow
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2)
        ctx.fillStyle = `hsla(${p.hue}, 100%, 65%, ${p.opacity * 0.15})`
        ctx.fill()
      })

      animId = requestAnimationFrame(animate)
    }
    animate()

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-brand-dark">
      {/* Particle bg */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />

      {/* Gradient orbs */}
      <div className="orb w-[600px] h-[600px] bg-brand-primary/10 top-[-100px] left-[-200px]" />
      <div className="orb w-[500px] h-[500px] bg-brand-secondary/10 bottom-[-100px] right-[-150px]" />
      <div className="orb w-[300px] h-[300px] bg-brand-accent/5 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid z-0" />

      {/* Content */}
      <div className="relative z-10 container-max px-4 sm:px-6 lg:px-8 text-center pt-28 pb-16">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 mb-8">
          <span className="badge-cyan animate-pulse-slow">
            <MapPin className="w-3 h-3" /> Norcross, GA — In-Stock & Ready to Ship
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-black text-white leading-tight mb-6">
          <span className="block">Wholesale LED</span>
          <span className="block text-gradient">Lighting Supply</span>
          <span className="block text-4xl sm:text-5xl md:text-6xl xl:text-7xl text-gray-300">& Services</span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed">
          Cut energy costs <strong className="text-brand-accent">60–80%</strong> with DLC Premium LED products.
          Huge in-stock inventory in Norcross, GA. Free energy audits. Utility rebates handled for you.
          AI-powered 24/7 support.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <Link href="/products" className="btn-primary text-sm px-10 py-4 shadow-glow-md group">
            Shop LED Products
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link href="/contact?type=audit" className="btn-secondary text-sm px-10 py-4">
            Get Free Energy Audit
          </Link>
          <Link href="/energy#calculator" className="text-brand-muted hover:text-brand-primary text-sm font-medium transition-colors underline underline-offset-4">
            Calculate My Savings →
          </Link>
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          {[
            { icon: ShieldCheck, text: 'DLC Premium Listed', sub: 'Max Utility Rebates' },
            { icon: Zap, text: 'In-Stock Norcross GA', sub: 'Same-Day Availability' },
            { icon: Star, text: '5-Year Warranty', sub: 'On All Products' },
            { icon: ShieldCheck, text: 'ENERGY STAR Certified', sub: 'Verified Efficiency' },
          ].map(({ icon: Icon, text, sub }) => (
            <div key={text} className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg bg-brand-primary/10 flex items-center justify-center border border-brand-primary/20">
                <Icon className="w-4 h-4 text-brand-primary" />
              </div>
              <div className="text-left">
                <p className="text-white text-xs font-semibold">{text}</p>
                <p className="text-brand-muted text-xs">{sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Hero image strip */}
        <div className="mt-16 relative">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary/60 to-transparent" />
          <div
            className="w-full h-72 sm:h-96 rounded-2xl overflow-hidden border border-brand-border shadow-glow-md"
            style={{
              background: 'linear-gradient(135deg, #0d0d1f 0%, #0a1628 50%, #0d0d1f 100%)',
            }}
          >
            {/* LED product visual grid — replace with real images */}
            <div className="grid grid-cols-4 h-full">
              {[
                { label: 'Commercial Panels', color: '#00d4ff' },
                { label: 'High Bay Lights', color: '#39ff14' },
                { label: 'Outdoor Fixtures', color: '#00d4ff' },
                { label: 'Smart Controls', color: '#ffd700' },
              ].map(({ label, color }) => (
                <div
                  key={label}
                  className="flex flex-col items-center justify-center border-r border-brand-border last:border-0 gap-3 p-4"
                  style={{ background: `radial-gradient(ellipse at center, ${color}08 0%, transparent 70%)` }}
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{ background: `${color}15`, border: `1px solid ${color}40`, boxShadow: `0 0 20px ${color}30` }}
                  >
                    <Zap style={{ color }} className="w-8 h-8" />
                  </div>
                  <span className="text-xs font-medium text-gray-400 text-center">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
