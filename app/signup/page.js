'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '../context/AuthContext'
import { Truck, User, Hash, Mail, Lock, Briefcase, CheckCircle, AlertCircle, ArrowRight } from 'lucide-react'

const ROLES = ['Truck Operator', 'Fleet Manager', 'Admin']

export default function SignupPage() {
  const { signup } = useAuth()
  const router = useRouter()
  const [form, setForm] = useState({ name:'', empId:'', email:'', password:'', role:'Truck Operator' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const field = (key) => ({
    value: form[key],
    onChange: e => setForm({ ...form, [key]: e.target.value }),
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return }
    setLoading(true); setError('')
    await new Promise(r => setTimeout(r, 700))
    const result = signup(form)
    if (result.success) {
      setSuccess(true)
      setTimeout(() => router.push('/login'), 1800)
    } else {
      setError(result.error)
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center',
      background:'#020617',
      backgroundImage:'radial-gradient(ellipse at 70% 30%, rgba(245,158,11,0.05) 0%, transparent 60%)',
      padding:'2rem 1rem',
    }}>
      <div style={{ position:'fixed', inset:0, opacity:0.08, pointerEvents:'none',
        backgroundImage:'linear-gradient(#334155 1px,transparent 1px),linear-gradient(90deg,#334155 1px,transparent 1px)',
        backgroundSize:'50px 50px' }} />

      <div style={{ width:'100%', maxWidth:480 }}>
        {/* Logo */}
        <div style={{ textAlign:'center', marginBottom:'1.75rem' }}>
          <div style={{
            display:'inline-flex', alignItems:'center', justifyContent:'center',
            width:50, height:50, borderRadius:'0.875rem',
            background:'linear-gradient(135deg,#f59e0b,#d97706)', marginBottom:'0.75rem',
          }}>
            <Truck size={26} color="#020617" />
          </div>
          <h1 style={{ fontSize:'1.5rem', fontWeight:800, color:'#f8fafc', marginBottom:'0.25rem' }}>Create Account</h1>
          <p style={{ fontSize:'0.85rem', color:'#64748b' }}>Join the Mining Fleet Intelligence Platform</p>
        </div>

        <div className="glass-card" style={{ borderRadius:'1.25rem', padding:'2rem' }}>
          {success ? (
            <div style={{ textAlign:'center', padding:'1rem 0' }}>
              <CheckCircle size={56} color="#22c55e" style={{ margin:'0 auto 1rem' }} />
              <h2 style={{ fontSize:'1.25rem', fontWeight:700, color:'#f8fafc', marginBottom:'0.5rem' }}>Account Created!</h2>
              <p style={{ color:'#64748b', fontSize:'0.875rem' }}>Redirecting to login...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>

              {/* Name + ID row */}
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0.875rem' }}>
                <div>
                  <label style={{ fontSize:'0.78rem', fontWeight:600, color:'#94a3b8', display:'block', marginBottom:'0.35rem' }}>Full Name</label>
                  <div style={{ position:'relative' }}>
                    <User size={15} color="#475569" style={{ position:'absolute', left:10, top:'50%', transform:'translateY(-50%)' }} />
                    <input required className="input-field" placeholder="John Smith" {...field('name')} style={{ paddingLeft:'2.1rem' }} />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize:'0.78rem', fontWeight:600, color:'#94a3b8', display:'block', marginBottom:'0.35rem' }}>Employee ID</label>
                  <div style={{ position:'relative' }}>
                    <Hash size={15} color="#475569" style={{ position:'absolute', left:10, top:'50%', transform:'translateY(-50%)' }} />
                    <input required className="input-field" placeholder="CAT-0XX" {...field('empId')} style={{ paddingLeft:'2.1rem' }} />
                  </div>
                </div>
              </div>

              {/* Email */}
              <div>
                <label style={{ fontSize:'0.78rem', fontWeight:600, color:'#94a3b8', display:'block', marginBottom:'0.35rem' }}>Email Address</label>
                <div style={{ position:'relative' }}>
                  <Mail size={15} color="#475569" style={{ position:'absolute', left:10, top:'50%', transform:'translateY(-50%)' }} />
                  <input type="email" required className="input-field" placeholder="you@caterpillar.com" {...field('email')} style={{ paddingLeft:'2.1rem' }} />
                </div>
              </div>

              {/* Password */}
              <div>
                <label style={{ fontSize:'0.78rem', fontWeight:600, color:'#94a3b8', display:'block', marginBottom:'0.35rem' }}>Password</label>
                <div style={{ position:'relative' }}>
                  <Lock size={15} color="#475569" style={{ position:'absolute', left:10, top:'50%', transform:'translateY(-50%)' }} />
                  <input type="password" required className="input-field" placeholder="Min. 6 characters" {...field('password')} style={{ paddingLeft:'2.1rem' }} />
                </div>
              </div>

              {/* Role */}
              <div>
                <label style={{ fontSize:'0.78rem', fontWeight:600, color:'#94a3b8', display:'block', marginBottom:'0.35rem' }}>Role</label>
                <div style={{ position:'relative' }}>
                  <Briefcase size={15} color="#475569" style={{ position:'absolute', left:10, top:'50%', transform:'translateY(-50%)' }} />
                  <select required className="input-field" {...field('role')}
                    style={{ paddingLeft:'2.1rem', appearance:'none', cursor:'pointer' }}>
                    {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
              </div>

              {/* Role info */}
              <div style={{ display:'flex', gap:'0.5rem', flexWrap:'wrap' }}>
                {[
                  { r:'Truck Operator', c:'#22c55e', d:'Operates trucks & runs analysis' },
                  { r:'Fleet Manager', c:'#3b82f6', d:'Manages fleet & views reports' },
                  { r:'Admin', c:'#ef4444', d:'Full system access' },
                ].map(({ r, c, d }) => (
                  <div key={r} onClick={() => setForm({...form, role:r})} style={{
                    flex:'1 1 calc(33% - 0.5rem)', padding:'0.5rem 0.6rem', borderRadius:'0.5rem',
                    background: form.role===r ? `${c}18` : 'rgba(30,41,59,0.5)',
                    border: `1px solid ${form.role===r ? c+'44' : '#334155'}`,
                    cursor:'pointer', transition:'all 0.2s',
                  }}>
                    <div style={{ fontSize:'0.68rem', fontWeight:700, color: form.role===r ? c : '#64748b' }}>{r}</div>
                    <div style={{ fontSize:'0.62rem', color:'#475569', lineHeight:1.4 }}>{d}</div>
                  </div>
                ))}
              </div>

              {/* Error */}
              {error && (
                <div style={{ background:'rgba(239,68,68,0.1)', border:'1px solid rgba(239,68,68,0.3)',
                  borderRadius:'0.5rem', padding:'0.75rem', display:'flex', gap:'0.5rem', alignItems:'center' }}>
                  <AlertCircle size={16} color="#ef4444" />
                  <span style={{ fontSize:'0.82rem', color:'#fca5a5' }}>{error}</span>
                </div>
              )}

              <button type="submit" className="btn-primary" disabled={loading}
                style={{ width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:'0.5rem',
                  opacity:loading?0.7:1, cursor:loading?'not-allowed':'pointer' }}>
                {loading ? (
                  <><div style={{ width:16, height:16, border:'2px solid #020617', borderTopColor:'transparent',
                    borderRadius:'50%', animation:'spin 0.7s linear infinite' }} /> Creating Account...</>
                ) : (
                  <>Create Account <ArrowRight size={16} /></>
                )}
              </button>
            </form>
          )}

          <p style={{ textAlign:'center', marginTop:'1.25rem', fontSize:'0.82rem', color:'#64748b' }}>
            Already have an account?{' '}
            <Link href="/login" style={{ color:'#f59e0b', fontWeight:600, textDecoration:'none' }}>Sign in</Link>
          </p>
        </div>
        <p style={{ textAlign:'center', marginTop:'1rem', fontSize:'0.72rem', color:'#334155' }}>
          <Link href="/" style={{ color:'#475569', textDecoration:'none' }}>← Back to Home</Link>
        </p>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
