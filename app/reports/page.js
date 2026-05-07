'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '../context/AuthContext'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import { FileBarChart2, Download, TrendingDown } from 'lucide-react'
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  PieChart, Pie, Cell, AreaChart, Area
} from 'recharts'

const tripData = [
  { trip:'T-241', truck:'CAT-797F-001',  material:'Wet Sand',  carryback:2.4, action:'Air Jet',   fuel:14.2, date:'2025-05-06', status:'Resolved' },
  { trip:'T-242', truck:'CAT-795AC-003', material:'Clay',      carryback:1.1, action:'Vibration', fuel:8.7,  date:'2025-05-06', status:'Resolved' },
  { trip:'T-243', truck:'CAT-793F-007',  material:'Gravel',    carryback:0,   action:'None',      fuel:0,    date:'2025-05-06', status:'Clear' },
  { trip:'T-244', truck:'CAT-785D-009',  material:'Mud',       carryback:0.6, action:'Tilt',      fuel:4.1,  date:'2025-05-07', status:'Resolved' },
  { trip:'T-245', truck:'CAT-797F-001',  material:'Iron Ore',  carryback:3.8, action:'Air Jet',   fuel:18.9, date:'2025-05-07', status:'Resolved' },
  { trip:'T-246', truck:'CAT-793F-007',  material:'Coal',      carryback:1.7, action:'Vibration', fuel:10.3, date:'2025-05-07', status:'Resolved' },
  { trip:'T-247', truck:'CAT-785D-009',  material:'Wet Sand',  carryback:0,   action:'None',      fuel:0,    date:'2025-05-07', status:'Clear' },
  { trip:'T-248', truck:'CAT-795AC-003', material:'Limestone', carryback:0.4, action:'Tilt',      fuel:3.2,  date:'2025-05-07', status:'Resolved' },
]
const weeklyBar = [
  { week:'Week 1', carryback:18, cleared:42 },
  { week:'Week 2', carryback:14, cleared:48 },
  { week:'Week 3', carryback:21, cleared:39 },
  { week:'Week 4', carryback:9,  cleared:55 },
]
const materialPie = [
  { name:'Wet Sand',value:32 },{ name:'Clay',value:24 },{ name:'Mud',value:18 },
  { name:'Iron Ore',value:14 },{ name:'Gravel',value:8 },{ name:'Other',value:4 },
]
const PIE_COLORS = ['#f59e0b','#ef4444','#3b82f6','#a855f7','#22c55e','#64748b']
const fuelLine = [
  { month:'Nov',saved:180 },{ month:'Dec',saved:210 },{ month:'Jan',saved:195 },
  { month:'Feb',saved:240 },{ month:'Mar',saved:228 },{ month:'Apr',saved:270 },{ month:'May',saved:142 },
]

const TT = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background:'#0f172a',border:'1px solid #334155',borderRadius:'0.5rem',padding:'0.75rem 1rem' }}>
      <div style={{ fontSize:'0.72rem',color:'#64748b',marginBottom:'0.3rem' }}>{label}</div>
      {payload.map((p,i)=><div key={i} style={{ fontSize:'0.8rem',color:p.color,fontWeight:600 }}>{p.name}: {p.value}</div>)}
    </div>
  )
}

export default function ReportsPage() {
  const { currentUser, loading } = useAuth()
  const router = useRouter()
  useEffect(() => { if (!loading && !currentUser) router.push('/login') }, [currentUser, loading, router])

  if (loading || !currentUser) return (
    <div style={{ minHeight:'100vh',background:'#020617',display:'flex',alignItems:'center',justifyContent:'center' }}>
      <div style={{ width:40,height:40,border:'3px solid #1e293b',borderTopColor:'#f59e0b',borderRadius:'50%',animation:'spin 0.8s linear infinite' }} />
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  )

  return (
    <div style={{ minHeight:'100vh',background:'#020617',display:'flex' }}>
      <Sidebar />
      <div style={{ flex:1,marginLeft:260,display:'flex',flexDirection:'column' }}>
        <Navbar title="Reports & Analytics" />
        <main style={{ flex:1,padding:'1.75rem',overflowY:'auto' }}>

          <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'1.75rem' }}>
            <div>
              <h2 style={{ fontSize:'1.3rem',fontWeight:800,color:'#f8fafc',marginBottom:'0.2rem',display:'flex',alignItems:'center',gap:'0.5rem' }}>
                <FileBarChart2 size={20} color="#f59e0b" /> Fleet Reports
              </h2>
              <p style={{ fontSize:'0.82rem',color:'#64748b' }}>Carry-back trends, fuel savings & trip history</p>
            </div>
            <button className="btn-outline" style={{ display:'flex',alignItems:'center',gap:'0.5rem',fontSize:'0.82rem',padding:'0.6rem 1.25rem' }}
              onClick={() => alert('CSV export in production.')}>
              <Download size={15} /> Export CSV
            </button>
          </div>

          {/* KPIs */}
          <div style={{ display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'1rem',marginBottom:'1.75rem' }}>
            {[
              { label:'Trips Analysed',  val:'248', color:'#f59e0b' },
              { label:'Carry-Back Found',val:'63',  color:'#ef4444' },
              { label:'Fuel Saved (L)',  val:'1,465',color:'#22c55e' },
              { label:'Detection Rate',  val:'99.2%',color:'#3b82f6' },
            ].map(({ label, val, color }) => (
              <div key={label} style={{ background:'#0f172a',border:'1px solid #1e293b',borderRadius:'0.875rem',padding:'1.1rem 1.25rem' }}>
                <div style={{ fontSize:'0.68rem',color:'#475569',fontWeight:600,letterSpacing:'0.06em',marginBottom:'0.3rem' }}>{label.toUpperCase()}</div>
                <div style={{ fontSize:'1.75rem',fontWeight:800,color }}>{val}</div>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1.5rem',marginBottom:'1.5rem' }}>
            <div style={{ background:'#0f172a',border:'1px solid #1e293b',borderRadius:'1rem',padding:'1.5rem' }}>
              <h3 style={{ fontSize:'0.9rem',fontWeight:700,color:'#f8fafc',marginBottom:'0.2rem' }}>Weekly Carry-Back Trends</h3>
              <p style={{ fontSize:'0.72rem',color:'#475569',marginBottom:'1.1rem' }}>Incidents detected vs trips cleared</p>
              <ResponsiveContainer width="100%" height={210}>
                <BarChart data={weeklyBar} margin={{ top:5,right:10,left:-20,bottom:0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="week" tick={{ fontSize:11,fill:'#475569' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize:11,fill:'#475569' }} axisLine={false} tickLine={false} />
                  <Tooltip content={<TT />} />
                  <Legend wrapperStyle={{ fontSize:'0.72rem',color:'#64748b' }} />
                  <Bar dataKey="carryback" name="Carry-back" fill="#ef4444" radius={[4,4,0,0]} />
                  <Bar dataKey="cleared"   name="Cleared"    fill="#22c55e" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div style={{ background:'#0f172a',border:'1px solid #1e293b',borderRadius:'1rem',padding:'1.5rem' }}>
              <h3 style={{ fontSize:'0.9rem',fontWeight:700,color:'#f8fafc',marginBottom:'0.2rem' }}>Material Breakdown</h3>
              <p style={{ fontSize:'0.72rem',color:'#475569',marginBottom:'1.1rem' }}>Incidents by material type</p>
              <ResponsiveContainer width="100%" height={210}>
                <PieChart>
                  <Pie data={materialPie} cx="50%" cy="50%" outerRadius={80} dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent*100).toFixed(0)}%`}
                    labelLine={{ stroke:'#475569' }}>
                    {materialPie.map((_,i)=><Cell key={i} fill={PIE_COLORS[i]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background:'#0f172a',border:'1px solid #334155',borderRadius:'0.5rem',fontSize:'0.78rem' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Fuel savings */}
          <div style={{ background:'#0f172a',border:'1px solid #1e293b',borderRadius:'1rem',padding:'1.5rem',marginBottom:'1.5rem' }}>
            <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'1.1rem' }}>
              <div>
                <h3 style={{ fontSize:'0.9rem',fontWeight:700,color:'#f8fafc',marginBottom:'0.2rem',display:'flex',alignItems:'center',gap:'0.5rem' }}>
                  <TrendingDown size={15} color="#22c55e" /> Fuel Savings Trend
                </h3>
                <p style={{ fontSize:'0.72rem',color:'#475569' }}>Monthly litres saved via carry-back elimination</p>
              </div>
              <div style={{ background:'rgba(34,197,94,0.1)',border:'1px solid rgba(34,197,94,0.3)',borderRadius:'0.5rem',padding:'0.5rem 0.875rem',textAlign:'right' }}>
                <div style={{ fontSize:'0.62rem',color:'#22c55e',fontWeight:600 }}>YTD TOTAL</div>
                <div style={{ fontSize:'1.1rem',fontWeight:800,color:'#22c55e' }}>1,465 L</div>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={170}>
              <AreaChart data={fuelLine} margin={{ top:5,right:10,left:-20,bottom:0 }}>
                <defs>
                  <linearGradient id="fuelGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="month" tick={{ fontSize:11,fill:'#475569' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize:11,fill:'#475569' }} axisLine={false} tickLine={false} />
                <Tooltip content={<TT />} />
                <Area type="monotone" dataKey="saved" stroke="#22c55e" strokeWidth={2.5} fill="url(#fuelGrad)" name="Saved (L)" dot={{ r:3,fill:'#22c55e' }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Trip table */}
          <div style={{ background:'#0f172a',border:'1px solid #1e293b',borderRadius:'1rem',padding:'1.5rem' }}>
            <h3 style={{ fontSize:'0.9rem',fontWeight:700,color:'#f8fafc',marginBottom:'1.1rem' }}>Trip History</h3>
            <div style={{ overflowX:'auto' }}>
              <table style={{ width:'100%',borderCollapse:'collapse' }}>
                <thead>
                  <tr>{['Trip','Truck','Material','Carry-back','Action','Fuel','Date','Status'].map(h=>(
                    <th key={h} style={{ padding:'0.55rem 0.875rem',textAlign:'left',fontSize:'0.68rem',
                      color:'#475569',fontWeight:600,letterSpacing:'0.06em',borderBottom:'1px solid #1e293b' }}>{h.toUpperCase()}</th>
                  ))}</tr>
                </thead>
                <tbody>
                  {tripData.map((r,i)=>(
                    <tr key={i} onMouseEnter={e=>e.currentTarget.style.background='rgba(30,41,59,0.4)'}
                      onMouseLeave={e=>e.currentTarget.style.background='transparent'} style={{ borderBottom:'1px solid #0f172a',transition:'background 0.15s' }}>
                      <td style={{ padding:'0.65rem 0.875rem',fontSize:'0.8rem',color:'#f8fafc',fontWeight:600 }}>{r.trip}</td>
                      <td style={{ padding:'0.65rem 0.875rem',fontSize:'0.75rem',color:'#94a3b8' }}>{r.truck}</td>
                      <td style={{ padding:'0.65rem 0.875rem',fontSize:'0.75rem',color:'#94a3b8' }}>{r.material}</td>
                      <td style={{ padding:'0.65rem 0.875rem',fontSize:'0.8rem',fontWeight:700,color:r.carryback>0?'#ef4444':'#22c55e' }}>
                        {r.carryback>0?`${r.carryback}t`:'—'}
                      </td>
                      <td style={{ padding:'0.65rem 0.875rem' }}>
                        <span className={`badge badge-${r.action==='Air Jet'?'alert':r.action==='Vibration'?'warn':r.action==='Tilt'?'info':'active'}`}>{r.action}</span>
                      </td>
                      <td style={{ padding:'0.65rem 0.875rem',fontSize:'0.78rem',color:r.fuel>0?'#22c55e':'#475569',fontWeight:600 }}>{r.fuel>0?`${r.fuel} L`:'—'}</td>
                      <td style={{ padding:'0.65rem 0.875rem',fontSize:'0.72rem',color:'#64748b' }}>{r.date}</td>
                      <td style={{ padding:'0.65rem 0.875rem' }}>
                        <span className={`badge badge-${r.status==='Resolved'?'active':'info'}`}>{r.status}</span>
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
