'use client'

import { useEffect, useRef, useState } from 'react'

const STATS = [
  { value: 70, suffix: '%', label: 'Average Energy Savings', description: 'vs. traditional HID/fluorescent' },
  { value: 2.1, decimals: 1, suffix: 'yr', label: 'Average Payback Period', description: 'After utility rebates' },
  { value: 500, suffix: '+', label: 'Products In-Stock', description: 'Norcross, GA warehouse' },
  { value: 50000, suffix: '+', label: 'Fixtures Installed', description: 'Nationwide commercial projects' },
]

function AnimCounter({ target, decimals = 0, duration = 2000 }: { target: number; decimals?: number; duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const start = Date.now()
        const timer = setInterval(() => {
          const elapsed = Date.now() - start
          const progress = Math.min(elapsed / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3) // ease-out cubic
          setCount(parseFloat((eased * target).toFixed(decimals)))
          if (progress >= 1) clearInterval(timer)
        }, 16)
        return () => clearInterval(timer)
      }
    }, { threshold: 0.5 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target, duration, decimals])

  return <span ref={ref}>{count.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}</span>
}

export default function StatsSection() {
  return (
    <section className="py-16 bg-gradient-to-b from-brand-dark to-brand-card border-y border-brand-border">
      <div className="container-max px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={`text-center ${i < 3 ? 'lg:border-r lg:border-brand-border' : ''}`}
            >
              <div className="stat-number mb-1">
                <AnimCounter target={stat.value} decimals={stat.decimals} />
                <span>{stat.suffix}</span>
              </div>
              <p className="text-white font-semibold text-sm mb-1">{stat.label}</p>
              <p className="text-brand-muted text-xs">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
