'use client'
import { useState, useEffect } from 'react'

export default function TruckAnimation({ playing = false, result = null }) {
  const [phase, setPhase] = useState('idle') // idle | tilting | dumping | resetting

  useEffect(() => {
    if (!playing) { setPhase('idle'); return }
    setPhase('tilting')
    const t1 = setTimeout(() => setPhase('dumping'), 800)
    const t2 = setTimeout(() => setPhase('resetting'), 2400)
    const t3 = setTimeout(() => setPhase('idle'), 3200)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [playing])

  const bedAngle = phase === 'tilting' || phase === 'dumping' ? 32 : 0
  const showParticles = phase === 'dumping'

  const statusColor = result
    ? result.level === 'clear' ? '#22c55e'
      : result.level === 'low'  ? '#f59e0b'
      : result.level === 'mid'  ? '#f97316'
      : '#ef4444'
    : '#475569'

  const particles = Array.from({ length: 12 }, (_, i) => ({
    x: 80 + Math.random() * 60, delay: i * 80, size: 6 + Math.random() * 10,
    color: ['#78350f','#92400e','#a16207','#713f12'][i % 4]
  }))

  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'1.5rem' }}>
      {/* Scene */}
      <div style={{
        position:'relative', width:380, height:220,
        background:'linear-gradient(180deg,#0a0f1a 0%,#1e293b 100%)',
        borderRadius:'1rem', border:'1px solid #334155', overflow:'hidden',
      }}>
        {/* Ground */}
        <div style={{
          position:'absolute', bottom:0, left:0, right:0, height:40,
          background:'linear-gradient(0deg,#1e293b,#0f172a)',
          borderTop:'2px solid #334155',
        }} />
        {/* Ground markings */}
        {[0,1,2,3,4].map(i => (
          <div key={i} style={{
            position:'absolute', bottom:16, left:20+i*70, width:40, height:3,
            background:'#f59e0b', opacity:0.3, borderRadius:2
          }} />
        ))}

        {/* Truck SVG */}
        <svg
          viewBox="0 0 320 160"
          style={{ position:'absolute', bottom:30, left:'50%', transform:'translateX(-50%)', width:320, height:160 }}
        >
          {/* Chassis */}
          <rect x="20" y="100" width="280" height="30" rx="4" fill="#1e293b" stroke="#334155" strokeWidth="1.5" />

          {/* Dump Bed - rotates from rear pivot */}
          <g style={{
            transformOrigin:'40px 100px',
            transform:`rotate(-${bedAngle}deg)`,
            transition:'transform 0.8s cubic-bezier(0.4,0,0.2,1)'
          }}>
            <rect x="20" y="55" width="170" height="50" rx="4" fill="#334155" stroke="#475569" strokeWidth="1.5" />
            {/* Bed ribs */}
            {[40,65,90,115,140,165].map(x => (
              <line key={x} x1={x} y1="55" x2={x} y2="105" stroke="#475569" strokeWidth="1" />
            ))}
            {/* Material inside bed */}
            <ellipse cx="105" cy="62" rx="72" ry="14"
              fill={result ? statusColor : '#78350f'}
              opacity={phase === 'dumping' ? 0 : 0.85}
              style={{ transition:'opacity 0.4s ease' }}
            />
            {/* Hydraulic */}
            <rect x="80" y="90" width="8" height="30" rx="3"
              fill="#f59e0b"
              style={{
                transformOrigin:'84px 120px',
                transform:`rotate(${bedAngle * 0.5}deg)`,
                transition:'transform 0.8s ease'
              }}
            />
          </g>

          {/* Cab */}
          <rect x="200" y="50" width="100" height="60" rx="8" fill="#1e293b" stroke="#334155" strokeWidth="1.5" />
          {/* Windshield */}
          <rect x="212" y="58" width="75" height="35" rx="4" fill="#1e40af" opacity="0.7" />
          {/* Cab accent stripe */}
          <rect x="200" y="95" width="100" height="8" rx="0" fill="#f59e0b" opacity="0.8" />
          {/* Exhaust */}
          <rect x="290" y="30" width="6" height="25" rx="3" fill="#334155" />
          {/* Exhaust smoke */}
          {playing && [0,1,2].map(i => (
            <circle key={i} cx="293" cy={26 - i*8} r={4+i*2} fill="#475569" opacity={0.3 - i*0.08}
              style={{ animation:`float ${1+i*0.3}s ease-in-out infinite`, animationDelay:`${i*200}ms` }}
            />
          ))}

          {/* Wheels */}
          {[75, 185, 255].map(cx => (
            <g key={cx}>
              <circle cx={cx} cy="130" r="22" fill="#0f172a" stroke="#475569" strokeWidth="3" />
              <circle cx={cx} cy="130" r="12" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
              {[0,60,120,180,240,300].map(angle => (
                <line key={angle}
                  x1={cx} y1="130"
                  x2={cx + 10 * Math.cos(angle * Math.PI / 180)}
                  y2={130 + 10 * Math.sin(angle * Math.PI / 180)}
                  stroke="#64748b" strokeWidth="1.5"
                />
              ))}
            </g>
          ))}

          {/* Headlight */}
          <rect x="295" y="65" width="8" height="14" rx="3" fill="#fbbf24" opacity="0.9" />
        </svg>

        {/* Falling particles */}
        {showParticles && particles.map((p, i) => (
          <div key={i} style={{
            position:'absolute', bottom:40, left:p.x,
            width:p.size, height:p.size, borderRadius:'30%',
            background:p.color, opacity:0,
            animation:`particleFall 0.9s ease-out ${p.delay}ms forwards`,
          }} />
        ))}

        {/* Status overlay badge */}
        {result && (
          <div style={{
            position:'absolute', top:12, right:12,
            background:`${statusColor}22`, border:`1px solid ${statusColor}55`,
            borderRadius:'0.5rem', padding:'0.3rem 0.75rem',
            fontSize:'0.7rem', fontWeight:700, color:statusColor, letterSpacing:'0.06em'
          }}>
            {result.level === 'clear' ? '✓ CLEAR' : `⚠ ${result.residual?.toFixed(1)}t CARRY-BACK`}
          </div>
        )}

        {/* Scan line when playing */}
        {playing && (
          <div style={{
            position:'absolute', left:0, right:0, height:2,
            background:'linear-gradient(90deg,transparent,#f59e0b88,transparent)',
            animation:'scanLine 2s linear infinite',
          }} />
        )}
      </div>

      {/* Phase label */}
      <div style={{ display:'flex', alignItems:'center', gap:'0.5rem' }}>
        <div style={{
          width:8, height:8, borderRadius:'50%',
          background: phase==='idle'?'#475569':phase==='dumping'?'#ef4444':'#f59e0b',
          boxShadow: phase!=='idle'?`0 0 8px ${phase==='dumping'?'#ef4444':'#f59e0b'}`:'none'
        }} />
        <span style={{ fontSize:'0.75rem', color:'#64748b', fontWeight:600, letterSpacing:'0.05em', textTransform:'uppercase' }}>
          {phase==='idle'?'Standby':phase==='tilting'?'Initiating Dump Sequence':phase==='dumping'?'Dumping Material':'Resetting Position'}
        </span>
      </div>
    </div>
  )
}
