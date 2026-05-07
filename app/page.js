'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Shield, Zap, TrendingDown, AlertTriangle, CheckCircle, ArrowRight, Truck, BarChart3, Cpu } from 'lucide-react'

const STATS = [
  { val: '500+', label: 'Mining Fleets' },
  { val: '2.3M', label: 'Tons Saved' },
  { val: '18%',  label: 'Fuel Reduction' },
  { val: '99.2%', label: 'Detection Accuracy' },
]

const FEATURES = [
  { icon: Cpu,          color:'#f59e0b', title:'AI-Powered Detection',   desc:'Real-time carry-back analysis using weight sensor data and machine learning algorithms.' },
  { icon: Zap,          color:'#3b82f6', title:'Instant Response',        desc:'Three-stage automated response: Tilt increase, Vibration activation, and Air Jet deployment.' },
  { icon: TrendingDown, color:'#22c55e', title:'Fuel & Cost Savings',     desc:'Reduce fuel consumption by up to 18% by eliminating unnecessary material transport weight.' },
  { icon: Shield,       color:'#a855f7', title:'Fleet Protection',        desc:'Protect truck beds from material buildup corrosion and extend maintenance intervals.' },
]

export default function LandingPage() {
  const [mounted, setMounted] = useState(false)
  const [truckY, setTruckY] = useState(0)

  useEffect(() => {
    setMounted(true)
    let frame, start
    const animate = (ts) => {
      if (!start) start = ts
      setTruckY(Math.sin((ts - start) / 1800) * 10)
      frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <div style={{ minHeight:'100vh', background:'#020617', overflowX:'hidden' }}>

      {/* ── NAVBAR ── */}
      <nav style={{
        position:'fixed', top:0, left:0, right:0, zIndex:50,
        background:'rgba(2,6,23,0.85)', backdropFilter:'blur(12px)',
        borderBottom:'1px solid rgba(30,41,59,0.8)',
        padding:'1rem 2rem', display:'flex', alignItems:'center', justifyContent:'space-between',
      }}>
        <div style={{ display:'flex', alignItems:'center', gap:'0.75rem' }}>
          <div style={{
            width:36, height:36, borderRadius:'0.5rem',
            background:'linear-gradient(135deg,#f59e0b,#d97706)',
            display:'flex', alignItems:'center', justifyContent:'center',
          }}>
            <Truck size={20} color="#020617" />
          </div>
          <div>
            <div style={{ fontSize:'0.85rem', fontWeight:800, color:'#f8fafc', lineHeight:1.2 }}>ANTI CARRY-BACK</div>
            <div style={{ fontSize:'0.6rem', color:'#f59e0b', fontWeight:600, letterSpacing:'0.1em' }}>MINING INTELLIGENCE</div>
          </div>
        </div>
        <div style={{ display:'flex', gap:'0.75rem' }}>
          <Link href="/login" style={{ textDecoration:'none' }}>
            <button className="btn-outline" style={{ padding:'0.5rem 1.25rem', fontSize:'0.85rem' }}>Login</button>
          </Link>
          <Link href="/signup" style={{ textDecoration:'none' }}>
            <button className="btn-primary" style={{ padding:'0.5rem 1.25rem', fontSize:'0.85rem' }}>Sign Up</button>
          </Link>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={{
        minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center',
        position:'relative', padding:'6rem 2rem 3rem',
        background:'radial-gradient(ellipse at 60% 50%, rgba(245,158,11,0.06) 0%, transparent 70%)',
      }}>
        {/* Grid background */}
        <div style={{
          position:'absolute', inset:0, opacity:0.15,
          backgroundImage:'linear-gradient(#334155 1px,transparent 1px),linear-gradient(90deg,#334155 1px,transparent 1px)',
          backgroundSize:'60px 60px',
        }} />

        {/* Animated circles */}
        <div style={{ position:'absolute', top:'20%', left:'10%', width:300, height:300,
          border:'1px solid rgba(245,158,11,0.1)', borderRadius:'50%', animation:'float 6s ease-in-out infinite' }} />
        <div style={{ position:'absolute', bottom:'20%', right:'8%', width:200, height:200,
          border:'1px solid rgba(59,130,246,0.1)', borderRadius:'50%', animation:'float 4s ease-in-out infinite reverse' }} />

        <div style={{ maxWidth:1200, width:'100%', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'4rem', alignItems:'center' }}>

          {/* Left */}
          <div style={{ opacity: mounted?1:0, transition:'opacity 0.8s ease, transform 0.8s ease', transform: mounted?'translateY(0)':'translateY(30px)' }}>
            <div style={{
              display:'inline-flex', alignItems:'center', gap:'0.5rem',
              background:'rgba(245,158,11,0.1)', border:'1px solid rgba(245,158,11,0.3)',
              borderRadius:'9999px', padding:'0.35rem 1rem', marginBottom:'1.5rem',
            }}>
              <div style={{ width:6, height:6, borderRadius:'50%', background:'#f59e0b', boxShadow:'0 0 8px #f59e0b' }} />
              <span style={{ fontSize:'0.75rem', color:'#f59e0b', fontWeight:600, letterSpacing:'0.06em' }}>
                CATERPILLAR-GRADE FLEET INTELLIGENCE
              </span>
            </div>

            <h1 style={{ fontSize:'3.5rem', fontWeight:900, lineHeight:1.1, marginBottom:'1.25rem', color:'#f8fafc' }}>
              Smart Anti<br />
              <span className="gradient-text">Carry-Back</span><br />
              System
            </h1>

            <p style={{ fontSize:'1.05rem', color:'#94a3b8', lineHeight:1.7, marginBottom:'2rem', maxWidth:480 }}>
              AI-powered carry-back detection for mining dump trucks. Prevent material residue,
              reduce fuel waste, and extend fleet life with real-time sensor analysis and automated response systems.
            </p>

            {/* Problem callout */}
            <div style={{
              background:'rgba(239,68,68,0.08)', border:'1px solid rgba(239,68,68,0.2)',
              borderRadius:'0.75rem', padding:'1rem 1.25rem', marginBottom:'2rem',
              display:'flex', gap:'0.75rem', alignItems:'flex-start',
            }}>
              <AlertTriangle size={20} color="#ef4444" style={{ flexShrink:0, marginTop:2 }} />
              <div>
                <div style={{ fontSize:'0.8rem', fontWeight:700, color:'#ef4444', marginBottom:'0.25rem' }}>THE CARRY-BACK PROBLEM</div>
                <div style={{ fontSize:'0.82rem', color:'#94a3b8', lineHeight:1.5 }}>
                  Wet sand, clay, and mud cling to dump truck beds after unloading — causing up to
                  <strong style={{ color:'#fca5a5' }}> 3–8 tons of residual weight</strong> per trip,
                  wasting fuel and damaging equipment.
                </div>
              </div>
            </div>

            <div style={{ display:'flex', gap:'1rem', flexWrap:'wrap' }}>
              <Link href="/signup" style={{ textDecoration:'none' }}>
                <button className="btn-primary" style={{ display:'flex', alignItems:'center', gap:'0.5rem' }}>
                  Get Started <ArrowRight size={16} />
                </button>
              </Link>
              <Link href="/login" style={{ textDecoration:'none' }}>
                <button className="btn-outline">Login to Dashboard</button>
              </Link>
            </div>
          </div>

          {/* Right — truck illustration */}
          <div style={{ display:'flex', justifyContent:'center', alignItems:'center' }}>
            <div style={{ position:'relative', transform:`translateY(${truckY}px)`, transition:'transform 0.1s ease' }}>
              {/* Glow */}
              <div style={{
                position:'absolute', bottom:-20, left:'50%', transform:'translateX(-50%)',
                width:250, height:30, background:'rgba(245,158,11,0.2)',
                borderRadius:'50%', filter:'blur(15px)',
              }} />
              <svg viewBox="0 0 400 220" style={{ width:460, height:250 }}>
                {/* Ground shadow */}
                <ellipse cx="200" cy="210" rx="180" ry="12" fill="rgba(245,158,11,0.08)" />

                {/* Chassis */}
                <rect x="30" y="145" width="340" height="38" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="2" />

                {/* Dump bed */}
                <rect x="30" y="75" width="210" height="75" rx="5" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
                {[60,90,120,150,180,210].map(x => (
                  <line key={x} x1={x} y1="75" x2={x} y2="150" stroke="#334155" strokeWidth="1" />
                ))}
                {/* Material (amber gradient) */}
                <ellipse cx="135" cy="82" rx="90" ry="18" fill="url(#materialGrad)" opacity="0.9" />
                <defs>
                  <radialGradient id="materialGrad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#b45309" />
                    <stop offset="100%" stopColor="#78350f" />
                  </radialGradient>
                  <radialGradient id="glowGrad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Hydraulic */}
                <rect x="100" y="135" width="10" height="35" rx="4" fill="#f59e0b" opacity="0.8" />

                {/* Cab */}
                <rect x="250" y="65" width="120" height="90" rx="10" fill="#0f172a" stroke="#334155" strokeWidth="2" />
                {/* Windshield */}
                <rect x="264" y="75" width="90" height="45" rx="5" fill="#1d4ed8" opacity="0.6" />
                {/* Cab amber stripe */}
                <rect x="250" y="135" width="120" height="10" rx="0" fill="#f59e0b" opacity="0.9" />
                {/* CAT logo area */}
                <rect x="300" y="120" width="45" height="16" rx="3" fill="#f59e0b" opacity="0.15" />
                <text x="322" y="132" textAnchor="middle" fontSize="8" fontWeight="800" fill="#f59e0b" fontFamily="Inter,sans-serif">CAT</text>

                {/* Exhaust pipe */}
                <rect x="358" y="35" width="8" height="35" rx="4" fill="#334155" />
                <circle cx="362" cy="30" r="6" fill="#475569" opacity="0.4" />
                <circle cx="358" cy="20" r="9" fill="#475569" opacity="0.25" />

                {/* Headlights */}
                <rect x="364" y="82" width="10" height="18" rx="4" fill="#fbbf24" opacity="0.95" />
                {/* Headlight glow */}
                <ellipse cx="374" cy="91" rx="14" ry="8" fill="#fbbf24" opacity="0.12" />

                {/* Wheels */}
                {[100, 220, 320].map(cx => (
                  <g key={cx}>
                    <circle cx={cx} cy="183" r="28" fill="#0a0f1a" stroke="#475569" strokeWidth="3" />
                    <circle cx={cx} cy="183" r="15" fill="#1e293b" stroke="#64748b" strokeWidth="2.5" />
                    <circle cx={cx} cy="183" r="5" fill="#334155" />
                    {[0,60,120,180,240,300].map(a => (
                      <line key={a}
                        x1={cx + 6 * Math.cos(a * Math.PI / 180)}
                        y1={183 + 6 * Math.sin(a * Math.PI / 180)}
                        x2={cx + 13 * Math.cos(a * Math.PI / 180)}
                        y2={183 + 13 * Math.sin(a * Math.PI / 180)}
                        stroke="#64748b" strokeWidth="2" strokeLinecap="round"
                      />
                    ))}
                  </g>
                ))}

                {/* Sensor indicators */}
                {[{x:80,y:75,c:'#22c55e'},{x:135,y:75,c:'#f59e0b'},{x:185,y:75,c:'#3b82f6'}].map((s,i) => (
                  <g key={i}>
                    <circle cx={s.x} cy={s.y} r="5" fill={s.c} opacity="0.9" />
                    <circle cx={s.x} cy={s.y} r="9" fill={s.c} opacity="0.2">
                      <animate attributeName="r" values="9;14;9" dur="2s" begin={`${i*0.6}s`} repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.2;0;0.2" dur="2s" begin={`${i*0.6}s`} repeatCount="indefinite" />
                    </circle>
                  </g>
                ))}
              </svg>

              {/* Info badge */}
              <div style={{
                position:'absolute', top:20, right:-20,
                background:'rgba(15,23,42,0.95)', border:'1px solid #334155',
                borderRadius:'0.75rem', padding:'0.6rem 0.875rem',
                boxShadow:'0 8px 32px rgba(0,0,0,0.4)',
              }}>
                <div style={{ fontSize:'0.65rem', color:'#64748b', fontWeight:600, letterSpacing:'0.06em' }}>CARRY-BACK DETECTED</div>
                <div style={{ fontSize:'1.1rem', fontWeight:800, color:'#ef4444' }}>2.4 tons</div>
                <div style={{ fontSize:'0.7rem', color:'#f59e0b', fontWeight:600 }}>→ Activate Air Jet</div>
              </div>

              <div style={{
                position:'absolute', bottom:40, left:-30,
                background:'rgba(15,23,42,0.95)', border:'1px solid #334155',
                borderRadius:'0.75rem', padding:'0.6rem 0.875rem',
                boxShadow:'0 8px 32px rgba(0,0,0,0.4)',
              }}>
                <div style={{ fontSize:'0.65rem', color:'#64748b', fontWeight:600, letterSpacing:'0.06em' }}>FUEL SAVED TODAY</div>
                <div style={{ fontSize:'1.1rem', fontWeight:800, color:'#22c55e' }}>12.4 L</div>
                <div style={{ fontSize:'0.7rem', color:'#94a3b8' }}>Across 5 trucks</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section style={{
        borderTop:'1px solid #1e293b', borderBottom:'1px solid #1e293b',
        background:'rgba(15,23,42,0.5)',
        padding:'2.5rem 2rem',
      }}>
        <div style={{ maxWidth:1000, margin:'0 auto', display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'2rem' }}>
          {STATS.map(({ val, label }, i) => (
            <div key={i} style={{ textAlign:'center' }}>
              <div style={{ fontSize:'2.25rem', fontWeight:900, color:'#f59e0b', lineHeight:1 }}>{val}</div>
              <div style={{ fontSize:'0.8rem', color:'#64748b', fontWeight:600, marginTop:'0.25rem', letterSpacing:'0.04em' }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section style={{ padding:'5rem 2rem', maxWidth:1200, margin:'0 auto' }}>
        <div style={{ textAlign:'center', marginBottom:'3rem' }}>
          <h2 style={{ fontSize:'2rem', fontWeight:800, color:'#f8fafc', marginBottom:'0.75rem' }}>
            How It <span className="gradient-text">Works</span>
          </h2>
          <p style={{ color:'#64748b', fontSize:'0.95rem', maxWidth:500, margin:'0 auto' }}>
            A complete end-to-end carry-back prevention platform built for the toughest mining environments.
          </p>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))', gap:'1.5rem' }}>
          {FEATURES.map(({ icon: Icon, color, title, desc }, i) => (
            <div key={i} className="glass-card" style={{
              borderRadius:'1rem', padding:'1.75rem',
              transition:'transform 0.2s, box-shadow 0.2s', cursor:'default',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform='translateY(-4px)'; e.currentTarget.style.boxShadow=`0 16px 40px ${color}22` }}
              onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='none' }}
            >
              <div style={{
                width:48, height:48, borderRadius:'0.75rem',
                background:`${color}18`, border:`1px solid ${color}33`,
                display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'1rem',
              }}>
                <Icon size={24} color={color} />
              </div>
              <h3 style={{ fontSize:'1rem', fontWeight:700, color:'#f8fafc', marginBottom:'0.5rem' }}>{title}</h3>
              <p style={{ fontSize:'0.85rem', color:'#64748b', lineHeight:1.6 }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{
        padding:'5rem 2rem', textAlign:'center',
        background:'radial-gradient(ellipse at center, rgba(245,158,11,0.06) 0%, transparent 70%)',
        borderTop:'1px solid #1e293b',
      }}>
        <CheckCircle size={48} color="#22c55e" style={{ margin:'0 auto 1rem' }} />
        <h2 style={{ fontSize:'2rem', fontWeight:800, color:'#f8fafc', marginBottom:'0.75rem' }}>
          Ready to Eliminate Carry-Back?
        </h2>
        <p style={{ color:'#64748b', marginBottom:'2rem', fontSize:'0.95rem' }}>
          Join 500+ mining operations already using the Smart Anti Carry-Back System.
        </p>
        <Link href="/signup" style={{ textDecoration:'none' }}>
          <button className="btn-primary" style={{ fontSize:'1rem', padding:'0.875rem 2.5rem', display:'inline-flex', alignItems:'center', gap:'0.5rem' }}>
            Create Your Account <ArrowRight size={18} />
          </button>
        </Link>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ borderTop:'1px solid #1e293b', padding:'1.5rem 2rem', textAlign:'center' }}>
        <p style={{ fontSize:'0.75rem', color:'#334155' }}>
          © 2025 Smart Anti Carry-Back System · Mining Fleet Intelligence · Built for Caterpillar-grade operations
        </p>
      </footer>
    </div>
  )
}
