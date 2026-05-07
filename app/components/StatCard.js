'use client'
import { useEffect, useState } from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

export default function StatCard({ label, value, unit = '', icon: Icon, color = '#f59e0b', trend, trendUp = true, delay = 0 }) {
  const [displayed, setDisplayed] = useState(0)
  const numericVal = parseFloat(String(value).replace(/[^0-9.]/g, '')) || 0

  useEffect(() => {
    const timeout = setTimeout(() => {
      let start = 0
      const step = numericVal / 40
      const interval = setInterval(() => {
        start += step
        if (start >= numericVal) { setDisplayed(numericVal); clearInterval(interval) }
        else setDisplayed(start)
      }, 30)
      return () => clearInterval(interval)
    }, delay)
    return () => clearTimeout(timeout)
  }, [numericVal, delay])

  const displayValue = Number.isInteger(numericVal)
    ? Math.round(displayed).toLocaleString()
    : displayed.toFixed(1)

  return (
    <div style={{
      background: '#0f172a', border: '1px solid #1e293b',
      borderRadius: '0.875rem', padding: '1.25rem 1.5rem',
      position: 'relative', overflow: 'hidden',
      transition: 'transform 0.2s, box-shadow 0.2s', cursor: 'default',
    }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-3px)'
        e.currentTarget.style.boxShadow = `0 12px 40px ${color}22`
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      {/* Background glow */}
      <div style={{
        position:'absolute', top:-20, right:-20, width:100, height:100,
        background: color, opacity:0.06, borderRadius:'50%', filter:'blur(20px)',
      }} />

      {/* Top row */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'0.75rem' }}>
        <span style={{ fontSize:'0.75rem', color:'#64748b', fontWeight:600, letterSpacing:'0.05em', textTransform:'uppercase' }}>
          {label}
        </span>
        <div style={{
          width:36, height:36, borderRadius:'0.5rem',
          background:`${color}18`, border:`1px solid ${color}33`,
          display:'flex', alignItems:'center', justifyContent:'center'
        }}>
          {Icon && <Icon size={18} color={color} />}
        </div>
      </div>

      {/* Value */}
      <div style={{ display:'flex', alignItems:'baseline', gap:'0.25rem', marginBottom:'0.5rem' }}>
        <span style={{ fontSize:'1.9rem', fontWeight:800, color:'#f8fafc', lineHeight:1 }}>
          {displayValue}
        </span>
        {unit && <span style={{ fontSize:'0.85rem', color:'#64748b', fontWeight:600 }}>{unit}</span>}
      </div>

      {/* Trend */}
      {trend && (
        <div style={{ display:'flex', alignItems:'center', gap:'0.3rem' }}>
          {trendUp
            ? <TrendingUp size={13} color="#22c55e" />
            : <TrendingDown size={13} color="#ef4444" />}
          <span style={{ fontSize:'0.72rem', color: trendUp ? '#22c55e' : '#ef4444', fontWeight:600 }}>
            {trend}
          </span>
          <span style={{ fontSize:'0.72rem', color:'#475569' }}>vs last week</span>
        </div>
      )}

      {/* Bottom accent bar */}
      <div style={{
        position:'absolute', bottom:0, left:0, right:0, height:2,
        background:`linear-gradient(90deg, ${color}, transparent)`,
      }} />
    </div>
  )
}
