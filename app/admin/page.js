'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '../context/AuthContext'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import { ShieldCheck, Users, Truck, AlertTriangle, TrendingUp, CheckCircle } from 'lucide-react'

const TRUCKS = [
  { id:'CAT-797F-001', operator:'James Hartwell', status:'Alert',       trips:247, lastCarryback:'2.4t', efficiency:88 },
  { id:'CAT-795AC-003',operator:'Sarah Mitchell', status:'Active',      trips:189, lastCarryback:'1.1t', efficiency:94 },
  { id:'CAT-793F-007', operator:'Mike Donovan',   status:'Active',      trips:312, lastCarryback:'None', efficiency:98 },
  { id:'CAT-785D-009', operator:'Priya Sharma',   status:'Maintenance', trips:156, lastCarryback:'0.6t', efficiency:72 },
  { id:'CAT-795F-011', operator:'Chen Wei',        status:'Active',      trips:201, lastCarryback:'None', efficiency:96 },
  { id:'CAT-797F-015', operator:'Luis Garcia',     status:'Active',      trips:178, lastCarryback:'3.1t', efficiency:85 },
]

const SYSTEM_ALERTS = [
  { time:'08:42', truck:'CAT-797F-001', type:'Critical', msg:'2.4t carry-back — Air Jet deployed' },
  { time:'08:25', truck:'CAT-795AC-003',type:'Warning',  msg:'1.1t residual — Vibration activated' },
  { time:'07:58', truck:'CAT-785D-009', type:'Info',     msg:'Maintenance mode entered' },
  { time:'07:30', truck:'CAT-797F-015', type:'Warning',  msg:'3.1t residual — Air Jet deployed' },
  { time:'06:55', truck:'CAT-793F-007', type:'Success',  msg:'Trip #312 — Truck fully cleared' },
]

const statusColor = { Active:'#22c55e', Alert:'#ef4444', Maintenance:'#f59e0b' }
const alertColor  = { Critical:'#ef4444', Warning:'#f97316', Info:'#3b82f6', Success:'#22c55e' }

export default function AdminPage() {
  const { currentUser, users, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !currentUser) router.push('/login')
  }, [currentUser, loading, router])

  if (loading || !currentUser) return (
    <div style={{ minHeight:'100vh',background:'#020617',display:'flex',alignItems:'center',justifyContent:'center' }}>
      <div style={{ width:40,height:40,border:'3px solid #1e293b',borderTopColor:'#f59e0b',borderRadius:'50%',animation:'spin 0.8s linear infinite' }} />
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  )

  const activeCount = TRUCKS.filter(t=>t.status==='Active').length
  const alertCount  = TRUCKS.filter(t=>t.status==='Alert').length
  const maintCount  = TRUCKS.filter(t=>t.status==='Maintenance').length
  const avgEfficiency = Math.round(TRUCKS.reduce((s,t)=>s+t.efficiency,0)/TRUCKS.length)

  return (
    <div style={{ minHeight:'100vh',background:'#020617',display:'flex' }}>
      <Sidebar />
      <div style={{ flex:1,marginLeft:260,display:'flex',flexDirection:'column' }}>
        <Navbar title="Admin Panel" />
        <main style={{ flex:1,padding:'1.75rem',overflowY:'auto' }}>

          <div style={{ marginBottom:'1.5rem' }}>
            <h2 style={{ fontSize:'1.3rem',fontWeight:800,color:'#f8fafc',marginBottom:'0.2rem',display:'flex',alignItems:'center',gap:'0.5rem' }}>
              <ShieldCheck size={20} color="#f59e0b" /> Administration Panel
            </h2>
            <p style={{ fontSize:'0.82rem',color:'#64748b' }}>System-wide fleet monitoring and employee management</p>
          </div>

          {/* KPIs */}
          <div style={{ display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'1rem',marginBottom:'1.75rem' }}>
            {[
              { icon:Truck,        label:'Active Trucks',  val:activeCount, color:'#22c55e' },
              { icon:AlertTriangle,label:'Alert Trucks',   val:alertCount,  color:'#ef4444' },
              { icon:Users,        label:'Total Employees',val:users.length,color:'#3b82f6' },
              { icon:TrendingUp,   label:'Avg Efficiency', val:`${avgEfficiency}%`,color:'#f59e0b' },
            ].map(({ icon:Icon, label, val, color }) => (
              <div key={label} style={{ background:'#0f172a',border:'1px solid #1e293b',borderRadius:'0.875rem',padding:'1.1rem 1.25rem',
                display:'flex',alignItems:'center',gap:'1rem' }}>
                <div style={{ width:44,height:44,borderRadius:'0.625rem',background:`${color}18`,border:`1px solid ${color}33`,
                  display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}>
                  <Icon size={20} color={color} />
                </div>
                <div>
                  <div style={{ fontSize:'0.68rem',color:'#475569',fontWeight:600,letterSpacing:'0.05em' }}>{label.toUpperCase()}</div>
                  <div style={{ fontSize:'1.5rem',fontWeight:800,color }}>{val}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display:'grid',gridTemplateColumns:'1fr 360px',gap:'1.5rem',marginBottom:'1.5rem' }}>

            {/* Fleet grid */}
            <div style={{ background:'#0f172a',border:'1px solid #1e293b',borderRadius:'1rem',padding:'1.5rem' }}>
              <h3 style={{ fontSize:'0.9rem',fontWeight:700,color:'#f8fafc',marginBottom:'1.25rem',display:'flex',alignItems:'center',gap:'0.5rem' }}>
                <Truck size={16} color="#f59e0b" /> Fleet Status
              </h3>
              <div style={{ display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))',gap:'0.875rem' }}>
                {TRUCKS.map(t => (
                  <div key={t.id} style={{
                    background:'rgba(30,41,59,0.5)',border:`1px solid ${statusColor[t.status]}33`,
                    borderRadius:'0.75rem',padding:'1rem',borderTop:`3px solid ${statusColor[t.status]}`,
                    transition:'transform 0.2s',cursor:'default',
                  }}
                    onMouseEnter={e=>e.currentTarget.style.transform='translateY(-2px)'}
                    onMouseLeave={e=>e.currentTarget.style.transform='translateY(0)'}
                  >
                    <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'0.6rem' }}>
                      <span style={{ fontSize:'0.8rem',fontWeight:700,color:'#f8fafc' }}>{t.id}</span>
                      <span className={`badge badge-${t.status==='Active'?'active':t.status==='Alert'?'alert':'warn'}`} style={{ fontSize:'0.6rem' }}>
                        {t.status}
                      </span>
                    </div>
                    <div style={{ fontSize:'0.72rem',color:'#64748b',marginBottom:'0.4rem' }}>{t.operator}</div>
                    <div style={{ display:'flex',justifyContent:'space-between',marginBottom:'0.5rem' }}>
                      <span style={{ fontSize:'0.7rem',color:'#94a3b8' }}>Trips: <strong style={{ color:'#f8fafc' }}>{t.trips}</strong></span>
                      <span style={{ fontSize:'0.7rem',color:'#94a3b8' }}>CB: <strong style={{ color:t.lastCarryback==='None'?'#22c55e':'#ef4444' }}>{t.lastCarryback}</strong></span>
                    </div>
                    {/* Efficiency bar */}
                    <div>
                      <div style={{ display:'flex',justifyContent:'space-between',marginBottom:'0.2rem' }}>
                        <span style={{ fontSize:'0.65rem',color:'#475569' }}>Efficiency</span>
                        <span style={{ fontSize:'0.65rem',color:statusColor[t.status],fontWeight:700 }}>{t.efficiency}%</span>
                      </div>
                      <div style={{ height:4,background:'#1e293b',borderRadius:2 }}>
                        <div style={{ height:'100%',width:`${t.efficiency}%`,borderRadius:2,
                          background:`linear-gradient(90deg,${statusColor[t.status]},${statusColor[t.status]}88)`,
                          transition:'width 1s ease' }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Alerts */}
            <div style={{ background:'#0f172a',border:'1px solid #1e293b',borderRadius:'1rem',padding:'1.5rem' }}>
              <h3 style={{ fontSize:'0.9rem',fontWeight:700,color:'#f8fafc',marginBottom:'1.25rem',display:'flex',alignItems:'center',gap:'0.5rem' }}>
                <AlertTriangle size={16} color="#f59e0b" /> System Alert Log
              </h3>
              <div style={{ display:'flex',flexDirection:'column',gap:'0.625rem' }}>
                {SYSTEM_ALERTS.map((a,i) => (
                  <div key={i} style={{ background:'rgba(30,41,59,0.5)',borderRadius:'0.625rem',padding:'0.75rem',
                    borderLeft:`3px solid ${alertColor[a.type]}` }}>
                    <div style={{ display:'flex',justifyContent:'space-between',marginBottom:'0.2rem' }}>
                      <span style={{ fontSize:'0.7rem',fontWeight:700,color:alertColor[a.type] }}>{a.type}</span>
                      <span style={{ fontSize:'0.65rem',color:'#475569' }}>{a.time}</span>
                    </div>
                    <div style={{ fontSize:'0.72rem',color:'#f59e0b',fontWeight:600,marginBottom:'0.1rem' }}>{a.truck}</div>
                    <div style={{ fontSize:'0.75rem',color:'#94a3b8' }}>{a.msg}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Employee table */}
          <div style={{ background:'#0f172a',border:'1px solid #1e293b',borderRadius:'1rem',padding:'1.5rem' }}>
            <h3 style={{ fontSize:'0.9rem',fontWeight:700,color:'#f8fafc',marginBottom:'1.25rem',display:'flex',alignItems:'center',gap:'0.5rem' }}>
              <Users size={16} color="#f59e0b" /> Employee Directory
            </h3>
            <div style={{ overflowX:'auto' }}>
              <table style={{ width:'100%',borderCollapse:'collapse' }}>
                <thead>
                  <tr>{['Name','Employee ID','Email','Role','Truck','Trips','Status'].map(h=>(
                    <th key={h} style={{ padding:'0.55rem 0.875rem',textAlign:'left',fontSize:'0.68rem',
                      color:'#475569',fontWeight:600,letterSpacing:'0.06em',borderBottom:'1px solid #1e293b' }}>{h.toUpperCase()}</th>
                  ))}</tr>
                </thead>
                <tbody>
                  {users.map((u,i)=>(
                    <tr key={i} style={{ borderBottom:'1px solid #0f172a',transition:'background 0.15s' }}
                      onMouseEnter={e=>e.currentTarget.style.background='rgba(30,41,59,0.4)'}
                      onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                      <td style={{ padding:'0.65rem 0.875rem',fontSize:'0.82rem',fontWeight:600,color:'#f8fafc',display:'flex',alignItems:'center',gap:'0.6rem' }}>
                        <div style={{ width:30,height:30,borderRadius:'50%',background:'linear-gradient(135deg,#f59e0b,#ef4444)',
                          display:'flex',alignItems:'center',justifyContent:'center',fontSize:'0.72rem',fontWeight:700,color:'#020617',flexShrink:0 }}>
                          {u.name?.charAt(0)}
                        </div>
                        {u.name}
                      </td>
                      <td style={{ padding:'0.65rem 0.875rem',fontSize:'0.75rem',color:'#94a3b8',fontFamily:'monospace' }}>{u.empId}</td>
                      <td style={{ padding:'0.65rem 0.875rem',fontSize:'0.75rem',color:'#64748b' }}>{u.email}</td>
                      <td style={{ padding:'0.65rem 0.875rem' }}>
                        <span className={`badge badge-${u.role==='Admin'?'alert':u.role==='Fleet Manager'?'info':'active'}`} style={{ fontSize:'0.65rem' }}>{u.role}</span>
                      </td>
                      <td style={{ padding:'0.65rem 0.875rem',fontSize:'0.75rem',color:'#94a3b8',fontFamily:'monospace' }}>{u.truck}</td>
                      <td style={{ padding:'0.65rem 0.875rem',fontSize:'0.78rem',fontWeight:700,color:'#f8fafc' }}>{u.trips}</td>
                      <td style={{ padding:'0.65rem 0.875rem' }}>
                        <div style={{ display:'flex',alignItems:'center',gap:'0.4rem' }}>
                          <CheckCircle size={13} color="#22c55e" />
                          <span style={{ fontSize:'0.72rem',color:'#22c55e',fontWeight:600 }}>Active</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
