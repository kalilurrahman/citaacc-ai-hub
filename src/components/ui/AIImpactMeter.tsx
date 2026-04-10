import { useEffect, useRef, useState } from 'react'
import { TrendingUp } from 'lucide-react'

const METRICS = [
  { label: 'AI Jobs in India YoY',      value: 47,  unit: '%',  suffix: 'growth',     color: '#f59e0b' },
  { label: 'CIT Alumni in AI Roles',    value: 1240, unit: '+', suffix: 'worldwide',  color: '#14b8a6' },
  { label: 'Avg Salary Premium (AI)',   value: 38,  unit: '%',  suffix: 'above peers', color: '#5568f5' },
  { label: 'AI Patents Filed (India)',  value: 11.2, unit: 'K', suffix: 'in 2024',    color: '#ef4444' },
]

function useIntersecting(ref: React.RefObject<Element | null>) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.3 })
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [ref])
  return visible
}

function Counter({ target, unit, color }: { target: number; unit: string; color: string }) {
  const [val, setVal] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const visible = useIntersecting(ref)

  useEffect(() => {
    if (!visible) return
    const steps = 60
    const step  = target / steps
    let cur = 0
    const id = setInterval(() => {
      cur = Math.min(cur + step, target)
      setVal(cur)
      if (cur >= target) clearInterval(id)
    }, 25)
    return () => clearInterval(id)
  }, [visible, target])

  return (
    <div ref={ref} className="text-4xl font-black" style={{ color }}>
      {target % 1 === 0 ? Math.floor(val).toLocaleString() : val.toFixed(1)}{unit}
    </div>
  )
}

export default function AIImpactMeter() {
  return (
    <section className="gradient-bg-hero rounded-2xl p-8 text-white" aria-label="AI Impact Statistics">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-8 h-8 rounded-lg bg-gold-500/20 flex items-center justify-center">
          <TrendingUp className="w-4 h-4 text-gold-400" />
        </div>
        <div>
          <h2 className="font-bold text-lg">AI Impact Meter</h2>
          <p className="text-steel-400 text-xs">Live pulse of AI in Engineering</p>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {METRICS.map(m => (
          <div key={m.label} className="text-center">
            <Counter target={m.value} unit={m.unit} color={m.color} />
            <div className="text-steel-300 text-sm mt-1 font-medium">{m.label}</div>
            <div className="text-steel-500 text-xs mt-0.5">{m.suffix}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
