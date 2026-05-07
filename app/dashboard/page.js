'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '../context/AuthContext'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import StatCard from '../components/StatCard'
import {
  Truck, AlertTriangle, Fuel, Wrench, BarChart3, Activity,
  CheckCircle, Clock, MapPin, TrendingUp
} from 'lucide-react'
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, Area, AreaChart
} from 'recharts'

const activityData = [
  { day:'Mon', trips:34, carryback:3 },
  { day:'Tue', trips:41, carryback:5 },
  { day:'Wed', trips:38, carryback:2 },
  { day:'Thu', trips:45, carryback:6 },
  { day:'Fri', trips:52, carryback:4 },
  { day:'Sat', trips:29, carryback:1 },
  { day:'Sun', trips:12, carryback:0 },
]

const ALERTS = [
  { id:1, truck:'CAT-797F-001', msg:'2.4t carry-back detected — Air Jet activated', time:'2m ago', sev:'high' },
  { id:2, truck:'CAT-795AC-003', msg:'1.1t residual — Vibration mode engaged', time:'18m ago', sev:'med' },
  { id:3, truck:'CAT-793F-007', msg:'Trip #312 completed — Truck fully cleared', time:'45m ago', sev:'ok' },
  { id:4, truck:'CAT-797F-001', msg:'Scheduled maintenance reminder', time:'2h ago', sev:'info' },
  { id:5, truck:'CAT-785D-009', msg:'0.6t residual — Tilt increased', time:'3h ago', sev:'low' },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background:'#0f172a', border:'1px solid #334155', borderRadius:'0.5rem', padding:'0.75rem 1rem' }}>
      <div style={{ fontSize:'0.75rem', color:'#64748b', marginBottom:'0.4rem' }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ fontSize:'0.8rem', color:p.color, fontWeight:600 }}>
          {p.name}: {p.value}
        </div>
      ))}
    </div>
  )
}

export default function DashboardPage() {
  const { currentUser, loading } = useAuth()
  const router = useRouter()
  const [timeStr, setTimeStr] = useState('')

  useEffect(() => {
    if (!loading && !currentUser) router.push('/login')
  }, [currentUser, loading, router])

  useEffect(() => {
    const update = () => setTimeStr(new Date().toLocaleTimeString('en-US', { hour:'2-digit', minute:'2-digit', second:'2-digit' }))
    update(); const iv = setInterval(update, 1000)
    return () => clearInterval(iv)
  }, [])

  if (loading || !currentUser) return (
    <div style={{ minHeight:'100vh', background:'#020617', display:'flex', alignItems:'center', justifyContent:'center' }}>
      <div style={{ width:40, height:40, border:'3px solid #1e293b', borderTopColor:'#f59e0b', borderRadius:'50%', animation:'spin 0.8s linear infinite' }} />
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  )

  const sevColor = { high:'#ef4444', med:'#f97316', low:'#f59e0b', ok:'#22c55e', info:'#3b82f6' }

  return (
    <div style={{ minHeight:'100vh', background:'#020617', display:'flex' }}>
      <Sidebar />
      <div style={{ flex:1, marginLeft:260, display:'flex', flexDirection:'column', minHeight:'100vh' }}>
        <Navbar title="Fleet Dashboard" />
        <main style={{ flex:1, padding:'1.75rem', overflowY:'auto' }}>

          {/* Welcome banner */}
          <div style={{
            background:'linear-gradient(135deg,rgba(245,158,11,0.12),rgba(239,68,68,0.06))',
            border:'1px solid rgba(245,158,11,0.2)', borderRadius:'1rem',
            padding:'1.5rem 1.75rem', marginBottom:'1.75rem',
            display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'1rem',
          }}>
            <div>
              <div style={{ fontSize:'0.75rem', color:'#f59e0b', fontWeight:600, letterSpacing:'0.06em', marginBottom:'0.25rem' }}>
                WELCOME BACK
              </div>
              <h2 style={{ fontSize:'1.6rem', fontWeight:800, color:'#f8fafc', marginBottom:'0.25rem' }}>
                {currentUser.name}
              </h2>
              <div style={{ display:'flex', gap:'1rem', flexWrap:'wrap' }}>
                <span style={{ fontSize:'0.8rem', color:'#94a3b8' }}>
                  <span style={{ color:'#64748b' }}>Employee ID:</span> {currentUser.empId}
                </span>
                <span style={{ fontSize:'0.8rem', color:'#94a3b8' }}>
                  <span style={{ color:'#64748b' }}>Assigned Truck:</span> {currentUser.truck}
                </span>
                <span className={`badge badge-${currentUser.role==='Admin'?'alert':currentUser.role==='Fleet Manager'?'info':'active'}`}>
                  {currentUser.role}
                </span>
              </div>
            </div>
            <div style={{ textAlign:'right' }}>
              <div style={{ fontSize:'0.7rem', color:'#475569', marginBottom:'0.25rem' }}>LIVE SYSTEM TIME</div>
              <div style={{ fontSize:'1.4rem', fontWeight:700, color:'#f59e0b', fontVariantNumeric:'tabular-nums', fontFamily:'monospace' }}>
                {timeStr}
              </div>
              <div style={{ fontSize:'0.7rem', color:'#475569' }}>
                {new Date().toLocaleDateString('en-US', { weekday:'long', month:'short', day:'numeric' })}
              </div>
            </div>
          </div>

          {/* Stats grid */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:'1rem', marginBottom:'1.75rem' }}>
            <StatCard label="Trips Completed" value={currentUser.trips} icon={Truck} color="#f59e0b" trend="+12%" trendUp delay={0} />
            <StatCard label="Carry-Back Alerts" value={currentUser.alerts} icon={AlertTriangle} color="#ef4444" trend="-8%" trendUp={false} delay={100} />
            <StatCard label="Fuel Saved" value={parseFloat(currentUser.fuelSaved)||0} unit="L" icon={Fuel} color="#22c55e" trend="+5.2%" trendUp delay={200} />
            <StatCard label="Maintenance Reduction" value={parseInt(currentUser.maintenance)||0} unit="%" icon={Wrench} color="#3b82f6" trend="+3%" trendUp delay={300} />
            <StatCard label="Fleet Efficiency" value={94} unit="%" icon={TrendingUp} color="#a855f7" trend="+1.8%" trendUp delay={400} />
            <StatCard label="Active Trucks" value={12} icon={Activity} color="#f97316" trend="stable" trendUp delay={500} />
          </div>

          {/* Chart + Alerts */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 380px', gap:'1.5rem' }}>

            {/* Activity Chart */}
            <div style={{ background:'#0f172a', border:'1px solid #1e293b', borderRadius:'1rem', padding:'1.5rem' }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1.25rem' }}>
                <div>
                  <h3 style={{ fontSize:'0.9rem', fontWeight:700, color:'#f8fafc', marginBottom:'0.2rem' }}>Weekly Activity</h3>
                  <p style={{ fontSize:'0.75rem', color:'#475569' }}>Trips & carry-back incidents this week</p>
                </div>
                <div style={{ display:'flex', gap:'1rem' }}>
                  {[{c:'#f59e0b',l:'Trips'},{c:'#ef4444',l:'Carry-back'}].map(({c,l}) => (
                    <div key={l} style={{ display:'flex', alignItems:'center', gap:'0.35rem' }}>
                      <div style={{ width:10, height:3, borderRadius:2, background:c }} />
                      <span style={{ fontSize:'0.7rem', color:'#64748b' }}>{l}</span>
                    </div>
                  ))}
                </div>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={activityData} margin={{ top:5, right:10, left:-20, bottom:0 }}>
                  <defs>
                    <linearGradient id="tripGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="cbGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="day" tick={{ fontSize:12, fill:'#475569' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize:11, fill:'#475569' }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="trips" stroke="#f59e0b" strokeWidth={2.5} fill="url(#tripGrad)" name="Trips" dot={{ r:3, fill:'#f59e0b' }} />
                  <Area type="monotone" dataKey="carryback" stroke="#ef4444" strokeWidth={2} fill="url(#cbGrad)" name="Carry-back" dot={{ r:3, fill:'#ef4444' }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Alerts */}
            <div style={{ background:'#0f172a', border:'1px solid #1e293b', borderRadius:'1rem', padding:'1.5rem' }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1.25rem' }}>
                <h3 style={{ fontSize:'0.9rem', fontWeight:700, color:'#f8fafc' }}>Recent Alerts</h3>
                <span className="badge badge-alert">{ALERTS.filter(a=>a.sev==='high'||a.sev==='med').length} active</span>
              </div>
              <div style={{ display:'flex', flexDirection:'column', gap:'0.75rem' }}>
                {ALERTS.map(a => (
                  <div key={a.id} style={{
                    background:'rgba(30,41,59,0.5)', border:'1px solid #1e293b',
                    borderRadius:'0.625rem', padding:'0.75rem',
                    borderLeft:`3px solid ${sevColor[a.sev]}`,
                    transition:'background 0.2s', cursor:'pointer',
                  }}
                    onMouseEnter={e => e.currentTarget.style.background='rgba(30,41,59,0.9)'}
                    onMouseLeave={e => e.currentTarget.style.background='rgba(30,41,59,0.5)'}
                  >
                    <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'0.2rem' }}>
                      <span style={{ fontSize:'0.72rem', fontWeight:700, color:sevColor[a.sev] }}>{a.truck}</span>
                      <span style={{ fontSize:'0.68rem', color:'#475569' }}>{a.time}</span>
                    </div>
                    <div style={{ fontSize:'0.78rem', color:'#94a3b8', lineHeight:1.4 }}>{a.msg}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
