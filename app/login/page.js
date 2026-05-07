'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '../context/AuthContext'
import { Truck, Mail, Lock, Eye, EyeOff, AlertCircle, ArrowRight } from 'lucide-react'

export default function LoginPage() {
  const { login } = useAuth()
  const router = useRouter()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const fillDemo = (type) => {
    if (type === 'operator') setForm({ email: 'sarah@caterpillar.com', password: 'demo123' })
    if (type === 'manager')  setForm({ email: 'james@caterpillar.com', password: 'demo123' })
    if (type === 'admin')    setForm({ email: 'admin@caterpillar.com', password: 'admin123' })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true); setError('')
    await new Promise(r => setTimeout(r, 600))
    const result = login(form.email, form.password)
    if (result.success) {
      router.push('/dashboard')
    } else {
      setError(result.error)
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center',
      background:'#020617',
      backgroundImage:'radial-gradient(ellipse at 30% 50%, rgba(245,158,11,0.05) 0%, transparent 60%), radial-gradient(ellipse at 70% 50%, rgba(59,130,246,0.04) 0%, transparent 60%)',
    }}>
      {/* Grid */}
      <div style={{ position:'fixed', inset:0, opacity:0.08, pointerEvents:'none',
        backgroundImage:'linear-gradient(#334155 1px,transparent 1px),linear-gradient(90deg,#334155 1px,transparent 1px)',
        backgroundSize:'50px 50px' }} />

      <div style={{ width:'100%', maxWidth:440, padding:'1.5rem' }}>
        {/* Logo */}
        <div style={{ textAlign:'center', marginBottom:'2rem' }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:'0.75rem', marginBottom:'0.75rem' }}>
            <div style={{
              width:44, height:44, borderRadius:'0.75rem',
              background:'linear-gradient(135deg,#f59e0b,#d97706)',
              display:'flex', alignItems:'center', justifyContent:'center',
            }}>
              <Truck size={24} color="#020617" />
            </div>
          </div>
          <h1 style={{ fontSize:'1.5rem', fontWeight:800, color:'#f8fafc', marginBottom:'0.25rem' }}>Welcome Back</h1>
          <p style={{ fontSize:'0.85rem', color:'#64748b' }}>Login to Mining Fleet Intelligence</p>
        </div>

        {/* Card */}
        <div className="glass-card" style={{ borderRadius:'1.25rem', padding:'2rem' }}>

          {/* Demo Quick-fill */}
          <div style={{ marginBottom:'1.5rem' }}>
            <div style={{ fontSize:'0.7rem', color:'#475569', fontWeight:600, letterSpacing:'0.08em', marginBottom:'0.5rem' }}>
              QUICK DEMO LOGIN
            </div>
            <div style={{ display:'flex', gap:'0.5rem', flexWrap:'wrap' }}>
              {[
                { label:'Fleet Manager', type:'manager', color:'#3b82f6' },
                { label:'Truck Operator', type:'operator', color:'#22c55e' },
                { label:'Admin', type:'admin', color:'#ef4444' },
              ].map(d => (
                <button key={d.type} onClick={() => fillDemo(d.type)} style={{
                  padding:'0.35rem 0.75rem', borderRadius:'0.375rem', fontSize:'0.72rem',
                  fontWeight:600, cursor:'pointer', fontFamily:'Inter,sans-serif',
                  background:`${d.color}18`, border:`1px solid ${d.color}44`, color:d.color,
                  transition:'all 0.2s ease',
                }}
                  onMouseEnter={e => e.currentTarget.style.background=`${d.color}28`}
                  onMouseLeave={e => e.currentTarget.style.background=`${d.color}18`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:'1.1rem' }}>
            {/* Email */}
            <div>
              <label style={{ fontSize:'0.8rem', fontWeight:600, color:'#94a3b8', display:'block', marginBottom:'0.4rem' }}>
                Email Address
              </label>
              <div style={{ position:'relative' }}>
                <Mail size={16} color="#475569" style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)' }} />
                <input
                  type="email" required
                  className="input-field"
                  placeholder="you@caterpillar.com"
                  value={form.email}
                  onChange={e => setForm({...form, email:e.target.value})}
                  style={{ paddingLeft:'2.25rem' }}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label style={{ fontSize:'0.8rem', fontWeight:600, color:'#94a3b8', display:'block', marginBottom:'0.4rem' }}>
                Password
              </label>
              <div style={{ position:'relative' }}>
                <Lock size={16} color="#475569" style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)' }} />
                <input
                  type={showPass ? 'text' : 'password'} required
                  className="input-field"
                  placeholder="Enter password"
                  value={form.password}
                  onChange={e => setForm({...form, password:e.target.value})}
                  style={{ paddingLeft:'2.25rem', paddingRight:'2.5rem' }}
                />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  style={{ position:'absolute', right:10, top:'50%', transform:'translateY(-50%)',
                    background:'none', border:'none', cursor:'pointer', padding:4 }}>
                  {showPass ? <EyeOff size={16} color="#475569" /> : <Eye size={16} color="#475569" />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div style={{
                background:'rgba(239,68,68,0.1)', border:'1px solid rgba(239,68,68,0.3)',
                borderRadius:'0.5rem', padding:'0.75rem', display:'flex', gap:'0.5rem', alignItems:'center',
              }}>
                <AlertCircle size={16} color="#ef4444" />
                <span style={{ fontSize:'0.82rem', color:'#fca5a5' }}>{error}</span>
              </div>
            )}

            {/* Submit */}
            <button type="submit" className="btn-primary" disabled={loading}
              style={{ width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:'0.5rem',
                opacity:loading?0.7:1, cursor:loading?'not-allowed':'pointer' }}>
              {loading ? (
                <><div style={{ width:16, height:16, border:'2px solid #020617', borderTopColor:'transparent',
                  borderRadius:'50%', animation:'spin 0.7s linear infinite' }} /> Authenticating...</>
              ) : (
                <> Login <ArrowRight size={16} /> </>
              )}
            </button>
          </form>

          <p style={{ textAlign:'center', marginTop:'1.25rem', fontSize:'0.82rem', color:'#64748b' }}>
            No account?{' '}
            <Link href="/signup" style={{ color:'#f59e0b', fontWeight:600, textDecoration:'none' }}>
              Create one here
            </Link>
          </p>
        </div>

        <p style={{ textAlign:'center', marginTop:'1rem', fontSize:'0.72rem', color:'#334155' }}>
          <Link href="/" style={{ color:'#475569', textDecoration:'none' }}>← Back to Home</Link>
        </p>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  )
}
