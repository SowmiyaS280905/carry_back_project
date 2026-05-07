'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '../context/AuthContext'
import {
  LayoutDashboard, FlaskConical, FileBarChart2,
  ShieldCheck, LogOut, Truck, Menu, X
} from 'lucide-react'
import { useState } from 'react'

const NAV = [
  { href: '/dashboard', label: 'Dashboard',  icon: LayoutDashboard },
  { href: '/analysis',  label: 'Analysis',   icon: FlaskConical },
  { href: '/reports',   label: 'Reports',    icon: FileBarChart2 },
  { href: '/admin',     label: 'Admin Panel', icon: ShieldCheck },
]

export default function Sidebar() {
  const { currentUser, logout } = useAuth()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const roleColor = {
    'Admin': 'badge-alert',
    'Fleet Manager': 'badge-info',
    'Truck Operator': 'badge-active',
  }

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setOpen(!open)}
        style={{ position:'fixed', top:'1rem', left:'1rem', zIndex:60,
          background:'#1e293b', border:'1px solid #334155',
          borderRadius:'0.5rem', padding:'0.5rem', cursor:'pointer',
          display:'flex', alignItems:'center', justifyContent:'center' }}
        className="lg:hidden"
      >
        {open ? <X size={20} color="#f59e0b" /> : <Menu size={20} color="#f59e0b" />}
      </button>

      {/* Overlay */}
      {open && (
        <div onClick={() => setOpen(false)}
          style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.6)', zIndex:40 }}
          className="lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside style={{
        position: 'fixed', top: 0, left: 0, height: '100vh', width: '260px',
        background: '#0a0f1a', borderRight: '1px solid #1e293b',
        zIndex: 50, display: 'flex', flexDirection: 'column',
        transition: 'transform 0.3s ease',
        transform: open ? 'translateX(0)' : undefined,
      }}
        className={!open ? 'max-lg:translate-x-[-100%]' : ''}
      >
        {/* Logo */}
        <div style={{ padding: '1.5rem 1.25rem', borderBottom: '1px solid #1e293b' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              width: 40, height: 40, borderRadius: '0.5rem',
              background: 'linear-gradient(135deg,#f59e0b,#d97706)',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <Truck size={22} color="#020617" />
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#f8fafc', lineHeight: 1.2 }}>ANTI CARRY-BACK</div>
              <div style={{ fontSize: '0.65rem', color: '#f59e0b', fontWeight: 600, letterSpacing: '0.08em' }}>MINING INTELLIGENCE</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '1rem 0.75rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <div style={{ fontSize: '0.65rem', color: '#475569', fontWeight: 700, letterSpacing: '0.1em', padding: '0.5rem 0.5rem 0.25rem' }}>
            NAVIGATION
          </div>
          {NAV.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} className={`sidebar-link ${pathname === href ? 'active' : ''}`}
              onClick={() => setOpen(false)}>
              <Icon size={18} />
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        {/* User info */}
        {currentUser && (
          <div style={{ padding: '1rem 1.25rem', borderTop: '1px solid #1e293b' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <div style={{
                width: 38, height: 38, borderRadius: '50%',
                background: 'linear-gradient(135deg,#f59e0b,#ef4444)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.9rem', fontWeight: 700, color: '#020617'
              }}>
                {currentUser.name?.charAt(0)}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#f8fafc', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {currentUser.name}
                </div>
                <div>
                  <span className={`badge ${roleColor[currentUser.role] || 'badge-info'}`} style={{ fontSize: '0.6rem' }}>
                    {currentUser.role}
                  </span>
                </div>
              </div>
            </div>
            <button onClick={logout} style={{
              width: '100%', display: 'flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.6rem 0.75rem', borderRadius: '0.5rem', background: 'rgba(239,68,68,0.08)',
              border: '1px solid rgba(239,68,68,0.2)', color: '#ef4444',
              cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600, fontFamily: 'Inter,sans-serif',
              transition: 'all 0.2s ease',
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.15)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(239,68,68,0.08)'}
            >
              <LogOut size={16} /> Logout
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
