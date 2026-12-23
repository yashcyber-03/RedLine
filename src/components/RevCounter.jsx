import { useEffect, useState } from 'react'
import './revcounter.css'
const at = (deg, r) => [60 + r * Math.sin(deg * Math.PI / 180), 60 - r * Math.cos(deg * Math.PI / 180)]
const arc = (a, b) => `M${at(a, 50)}A50 50 0 ${b - a > 180 ? 1 : 0} 1 ${at(b, 50)}`

export default function RevCounter() {
  const [p, set] = useState(0)
  useEffect(() => {
    const f = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      set(max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0)
    }
    const watch = new ResizeObserver(f) // page height changes with View All and filters
    watch.observe(document.body)
    addEventListener('scroll', f, { passive: true }); addEventListener('resize', f)
    return () => { watch.disconnect(); removeEventListener('scroll', f); removeEventListener('resize', f) }
  }, [])
  return (
    <div className={p > .93 ? 'rev limit' : 'rev'} aria-hidden="true">
      <svg viewBox="0 0 120 112">
        <path d={arc(-120, 120)} className="track" />
        <path d={arc(90, 120)} className="zone" />
        {Array.from({ length: 9 }, (_, i) => {
          const d = -120 + i * 30, [x, y] = at(d, 35)
          return <g key={i}><path d={`M${at(d, 47)}L${at(d, 42)}`} className={i > 6 ? 'tick hot' : 'tick'} /><text x={x} y={y + 3}>{i}</text></g>
        })}
        <g className="needle" style={{ transform: `rotate(${-120 + p * 240}deg)` }}><path d="M58.5 68L60 16L61.5 68Z" /></g>
        <circle cx="60" cy="60" r="6" />
        <text x="60" y="88" className="gear">{p > .93 ? 'MAX' : 'G' + Math.min(6, 1 + Math.floor(p * 6))}</text>
        <text x="60" y="100">RPM x1000</text>
      </svg>
    </div>
  )
}
