'use client'
import { useAuth } from '../context/AuthContext'
import { Bell, Cpu, ChevronDown } from 'lucide-react'
import { useState } from 'react'

const NOTIFS = [
  { id:1, msg:'Truck CAT-797F-001: 2.4t carry-back detected', time:'2m ago', type:'alert' },
  { id:2, msg:'Truck CAT-795AC-003: Air Jet activated', time:'18m ago', type:'warn' },
  { id:3, msg:'Trip #248 completed successfully', time:'1h ago', type:'ok' },
  { id:4, msg:'System maintenance scheduled for Sunday', time:'3h ago', type:'info' },
]

export default function Navbar({ title }) {
  const { currentUser } = useAuth()
  const [notifOpen, setNotifOpen] = useState(false)

  return (
    <header style={{
      height: 64, background: '#0a0f1a', borderBottom: '1px solid #1e293b',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 1.5rem', position: 'sticky', top: 0, zIndex: 30,
    }}>
      {/* Title */}
      <div style={{ display:'flex', alignItems:'center', gap:'0.5rem' }}>
        <Cpu size={18} color="#f59e0b" />
        <span style={{ fontSize:'0.95rem', fontWeight:600, color:'#f8fafc' }}>{title || 'Mining Intelligence Platform'}</span>
      </div>

      {/* Right side */}
      <div style={{ display:'flex', alignItems:'center', gap:'1rem' }}>
        {/* Live indicator */}
        <div style={{ display:'flex', alignItems:'center', gap:'0.4rem' }}>
          <div style={{ position:'relative', width:8, height:8 }}>
            <div style={{ position:'absolute', inset:0, borderRadius:'50%', background:'#22c55e' }} />
            <div className="animate-pulse-ring" style={{
              position:'absolute', inset:-3, borderRadius:'50%',
              border:'2px solid #22c55e', opacity:0.5
            }} />
          </div>
          <span style={{ fontSize:'0.7rem', color:'#22c55e', fontWeight:600, letterSpacing:'0.05em' }}>LIVE</span>
        </div>

        {/* Notifications */}
        <div style={{ position:'relative' }}>
          <button onClick={() => setNotifOpen(!notifOpen)} style={{
            position:'relative', background:'rgba(30,41,59,0.8)', border:'1px solid #334155',
            borderRadius:'0.5rem', padding:'0.5rem', cursor:'pointer',
            display:'flex', alignItems:'center', justifyContent:'center',
          }}>
            <Bell size={18} color="#94a3b8" />
            <span style={{
              position:'absolute', top:-4, right:-4, width:16, height:16,
              background:'#ef4444', borderRadius:'50%', fontSize:'0.6rem',
              fontWeight:700, color:'white', display:'flex', alignItems:'center', justifyContent:'center'
            }}>3</span>
          </button>

          {notifOpen && (
            <div style={{
              position:'absolute', right:0, top:'calc(100% + 8px)', width:320,
              background:'#0f172a', border:'1px solid #334155', borderRadius:'0.75rem',
              boxShadow:'0 20px 60px rgba(0,0,0,0.5)', zIndex:100, overflow:'hidden'
            }}>
              <div style={{ padding:'0.875rem 1rem', borderBottom:'1px solid #1e293b', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <span style={{ fontSize:'0.85rem', fontWeight:700, color:'#f8fafc' }}>Notifications</span>
                <span className="badge badge-alert">3 new</span>
              </div>
              {NOTIFS.map(n => (
                <div key={n.id} style={{
                  padding:'0.875rem 1rem', borderBottom:'1px solid #1e293b',
                  display:'flex', gap:'0.75rem', alignItems:'flex-start',
                  transition:'background 0.2s', cursor:'pointer',
                }}
                  onMouseEnter={e => e.currentTarget.style.background='rgba(30,41,59,0.5)'}
                  onMouseLeave={e => e.currentTarget.style.background='transparent'}
                >
                  <div style={{
                    width:8, height:8, borderRadius:'50%', marginTop:5, flexShrink:0,
                    background: n.type==='alert'?'#ef4444':n.type==='warn'?'#f59e0b':n.type==='ok'?'#22c55e':'#3b82f6'
                  }} />
                  <div>
                    <div style={{ fontSize:'0.8rem', color:'#e2e8f0', lineHeight:1.4 }}>{n.msg}</div>
                    <div style={{ fontSize:'0.7rem', color:'#475569', marginTop:2 }}>{n.time}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* User */}
        {currentUser && (
          <div style={{ display:'flex', alignItems:'center', gap:'0.5rem' }}>
            <div style={{
              width:34, height:34, borderRadius:'50%',
              background:'linear-gradient(135deg,#f59e0b,#ef4444)',
              display:'flex', alignItems:'center', justifyContent:'center',
              fontSize:'0.85rem', fontWeight:700, color:'#020617'
            }}>
              {currentUser.name?.charAt(0)}
            </div>
            <div style={{ display:'flex', flexDirection:'column' }}>
              <span style={{ fontSize:'0.8rem', fontWeight:600, color:'#f8fafc', lineHeight:1.2 }}>{currentUser.name?.split(' ')[0]}</span>
              <span style={{ fontSize:'0.65rem', color:'#64748b' }}>{currentUser.empId}</span>
            </div>
            <ChevronDown size={14} color="#64748b" />
          </div>
        )}
      </div>
    </header>
  )
}
