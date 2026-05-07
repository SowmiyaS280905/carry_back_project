'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '../context/AuthContext'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import TruckAnimation from '../components/TruckAnimation'
import { FlaskConical, Weight, CheckCircle, AlertTriangle, Zap, Wind, ChevronDown } from 'lucide-react'

const MATERIALS = ['Wet Sand', 'Clay', 'Mud', 'Gravel', 'Iron Ore', 'Coal', 'Limestone']

function decide(residual) {
  if (residual <= 0) return { level:'clear', action:'No Action Required', actionDetail:'Truck is fully empty — no carry-back detected.', icon:CheckCircle, color:'#22c55e', status:'TRUCK FULLY CLEARED' }
  if (residual <= 1) return { level:'low', action:'Increase Tilt Angle', actionDetail:'Small residue detected. Increase dump bed tilt to maximum angle for complete clearance.', icon:ChevronDown, color:'#f59e0b', status:'MINOR CARRY-BACK' }
  if (residual <= 3) return { level:'mid', action:'Activate Vibration System', actionDetail:'Medium residue detected. Engage vibration system to dislodge compacted material from bed.', icon:Zap, color:'#f97316', status:'MODERATE CARRY-BACK' }
  return { level:'high', action:'Deploy Air Jet System', actionDetail:'Heavy carry-back detected. Activate high-pressure air jet system for forced material ejection.', icon:Wind, color:'#ef4444', status:'CRITICAL CARRY-BACK' }
}

export default function AnalysisPage() {
  const { currentUser, loading } = useAuth()
  const router = useRouter()
  const [form, setForm] = useState({ empty:'', loaded:'', afterDump:'', material:'Wet Sand' })
  const [result, setResult] = useState(null)
  const [playing, setPlaying] = useState(false)
  const [history, setHistory] = useState([])

  useEffect(() => {
    if (!loading && !currentUser) router.push('/login')
  }, [currentUser, loading, router])

  const handleAnalyze = (e) => {
    e.preventDefault()
    const empty = parseFloat(form.empty)
    const loaded = parseFloat(form.loaded)
    const afterDump = parseFloat(form.afterDump)
    if (isNaN(empty) || isNaN(loaded) || isNaN(afterDump)) return
    const residual = afterDump - empty
    const decision = decide(residual)
    const res = { ...decision, residual, empty, loaded, afterDump, material: form.material, timestamp: new Date().toLocaleTimeString() }
    setResult(res)
    setPlaying(true)
    setHistory(h => [res, ...h.slice(0, 4)])
    setTimeout(() => setPlaying(false), 3500)
  }

  if (loading || !currentUser) return (
    <div style={{ minHeight:'100vh', background:'#020617', display:'flex', alignItems:'center', justifyContent:'center' }}>
      <div style={{ width:40, height:40, border:'3px solid #1e293b', borderTopColor:'#f59e0b', borderRadius:'50%', animation:'spin 0.8s linear infinite' }} />
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  )

  return (
    <div style={{ minHeight:'100vh', background:'#020617', display:'flex' }}>
      <Sidebar />
      <div style={{ flex:1, marginLeft:260, display:'flex', flexDirection:'column' }}>
        <Navbar title="Carry-Back Analysis" />
        <main style={{ flex:1, padding:'1.75rem', overflowY:'auto' }}>

          <div style={{ marginBottom:'1.5rem' }}>
            <h2 style={{ fontSize:'1.3rem', fontWeight:800, color:'#f8fafc', marginBottom:'0.25rem', display:'flex', alignItems:'center', gap:'0.5rem' }}>
              <FlaskConical size={20} color="#f59e0b" /> Smart Carry-Back Detection
            </h2>
            <p style={{ fontSize:'0.82rem', color:'#64748b' }}>Enter truck weight data to analyze carry-back and receive automated system recommendations.</p>
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1.5rem' }}>

            {/* Input Form */}
            <div style={{ display:'flex', flexDirection:'column', gap:'1.25rem' }}>
              <div style={{ background:'#0f172a', border:'1px solid #1e293b', borderRadius:'1rem', padding:'1.5rem' }}>
                <h3 style={{ fontSize:'0.9rem', fontWeight:700, color:'#f8fafc', marginBottom:'1.25rem', display:'flex', alignItems:'center', gap:'0.5rem' }}>
                  <Weight size={16} color="#f59e0b" /> Weight Input Parameters
                </h3>
                <form onSubmit={handleAnalyze} style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
                  {[
                    { key:'empty', label:'Empty Truck Weight (tons)', placeholder:'e.g. 258.0' },
                    { key:'loaded', label:'Loaded Weight (tons)', placeholder:'e.g. 510.0' },
                    { key:'afterDump', label:'Weight After Dumping (tons)', placeholder:'e.g. 261.4' },
                  ].map(({ key, label, placeholder }) => (
                    <div key={key}>
                      <label style={{ fontSize:'0.78rem', fontWeight:600, color:'#94a3b8', display:'block', marginBottom:'0.35rem' }}>{label}</label>
                      <input
                        type="number" step="0.1" required
                        className="input-field" placeholder={placeholder}
                        value={form[key]}
                        onChange={e => setForm({ ...form, [key]: e.target.value })}
                      />
                    </div>
                  ))}

                  <div>
                    <label style={{ fontSize:'0.78rem', fontWeight:600, color:'#94a3b8', display:'block', marginBottom:'0.35rem' }}>Material Type</label>
                    <select className="input-field" value={form.material} onChange={e => setForm({ ...form, material: e.target.value })}
                      style={{ appearance:'none', cursor:'pointer' }}>
                      {MATERIALS.map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                  </div>

                  {/* Material info */}
                  <div style={{
                    background:'rgba(245,158,11,0.06)', border:'1px solid rgba(245,158,11,0.15)',
                    borderRadius:'0.5rem', padding:'0.75rem', fontSize:'0.75rem', color:'#94a3b8',
                  }}>
                    <strong style={{ color:'#f59e0b' }}>{form.material}</strong> — High adhesion material.
                    {form.material === 'Wet Sand' && ' Retains moisture, significantly increases carry-back risk.'}
                    {form.material === 'Clay' && ' Sticky composition, extreme adhesion to truck bed surfaces.'}
                    {form.material === 'Mud' && ' Variable density, risk increases with water content.'}
                    {form.material === 'Gravel' && ' Lower adhesion, minimal carry-back risk under normal conditions.'}
                    {form.material === 'Iron Ore' && ' High density particles, concentrate in low bed areas.'}
                    {form.material === 'Coal' && ' Fine particles, bind strongly in humid conditions.'}
                    {form.material === 'Limestone' && ' Moderate carry-back, increases with humidity.'}
                  </div>

                  <button type="submit" className="btn-primary"
                    style={{ width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:'0.5rem', fontSize:'0.95rem' }}>
                    <FlaskConical size={18} /> Run Carry-Back Analysis
                  </button>
                </form>
              </div>

              {/* Formula display */}
              <div style={{ background:'#0f172a', border:'1px solid #1e293b', borderRadius:'1rem', padding:'1.25rem' }}>
                <div style={{ fontSize:'0.75rem', color:'#475569', fontWeight:600, letterSpacing:'0.08em', marginBottom:'0.75rem' }}>DETECTION FORMULA</div>
                <div style={{ fontFamily:'monospace', fontSize:'0.82rem', color:'#94a3b8', lineHeight:2 }}>
                  <div style={{ color:'#f8fafc' }}>Residual = After Dump − Empty Weight</div>
                  <div>≤ 0 tons → <span style={{ color:'#22c55e' }}>Truck Clear</span></div>
                  <div>0 – 1 ton → <span style={{ color:'#f59e0b' }}>Increase Tilt</span></div>
                  <div>1 – 3 tons → <span style={{ color:'#f97316' }}>Activate Vibration</span></div>
                  <div>&gt; 3 tons → <span style={{ color:'#ef4444' }}>Deploy Air Jet</span></div>
                </div>
              </div>
            </div>

            {/* Animation + Results */}
            <div style={{ display:'flex', flexDirection:'column', gap:'1.25rem' }}>
              <div style={{ background:'#0f172a', border:'1px solid #1e293b', borderRadius:'1rem', padding:'1.5rem' }}>
                <h3 style={{ fontSize:'0.9rem', fontWeight:700, color:'#f8fafc', marginBottom:'1.25rem' }}>Live Truck Simulation</h3>
                <div style={{ display:'flex', justifyContent:'center' }}>
                  <TruckAnimation playing={playing} result={result} />
                </div>
              </div>

              {/* Result card */}
              {result && (
                <div style={{
                  background:'#0f172a', border:`1px solid ${result.color}44`,
                  borderRadius:'1rem', padding:'1.5rem',
                  boxShadow:`0 0 30px ${result.color}18`,
                  animation:'fadeInUp 0.5s ease forwards',
                }}>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'1rem' }}>
                    <div>
                      <div style={{ fontSize:'0.7rem', color:'#475569', fontWeight:600, letterSpacing:'0.08em', marginBottom:'0.4rem' }}>
                        ANALYSIS RESULT
                      </div>
                      <div style={{ fontSize:'1.3rem', fontWeight:800, color:result.color }}>{result.status}</div>
                    </div>
                    <result.icon size={32} color={result.color} />
                  </div>

                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0.75rem', marginBottom:'1rem' }}>
                    {[
                      { label:'Residual Weight', val: result.residual <= 0 ? '0.0 tons' : `${result.residual.toFixed(2)} tons`, c: result.color },
                      { label:'Material', val: result.material, c:'#94a3b8' },
                      { label:'Load Capacity Used', val: `${(((result.loaded - result.empty) / result.empty) * 100).toFixed(1)}%`, c:'#3b82f6' },
                      { label:'Analysis Time', val: result.timestamp, c:'#64748b' },
                    ].map(({ label, val, c }) => (
                      <div key={label} style={{ background:'rgba(30,41,59,0.5)', borderRadius:'0.5rem', padding:'0.75rem' }}>
                        <div style={{ fontSize:'0.68rem', color:'#475569', marginBottom:'0.2rem', fontWeight:600 }}>{label}</div>
                        <div style={{ fontSize:'0.9rem', fontWeight:700, color:c }}>{val}</div>
                      </div>
                    ))}
                  </div>

                  <div style={{ background:`${result.color}12`, border:`1px solid ${result.color}33`, borderRadius:'0.75rem', padding:'1rem' }}>
                    <div style={{ fontSize:'0.72rem', color:result.color, fontWeight:700, marginBottom:'0.3rem', letterSpacing:'0.06em' }}>
                      RECOMMENDED ACTION
                    </div>
                    <div style={{ fontSize:'1rem', fontWeight:700, color:'#f8fafc', marginBottom:'0.4rem' }}>{result.action}</div>
                    <div style={{ fontSize:'0.8rem', color:'#94a3b8', lineHeight:1.5 }}>{result.actionDetail}</div>
                  </div>
                </div>
              )}

              {/* History */}
              {history.length > 0 && (
                <div style={{ background:'#0f172a', border:'1px solid #1e293b', borderRadius:'1rem', padding:'1.25rem' }}>
                  <div style={{ fontSize:'0.75rem', color:'#475569', fontWeight:600, letterSpacing:'0.08em', marginBottom:'0.75rem' }}>SESSION HISTORY</div>
                  {history.map((h, i) => (
                    <div key={i} style={{
                      display:'flex', justifyContent:'space-between', alignItems:'center',
                      padding:'0.5rem 0', borderBottom: i < history.length-1 ? '1px solid #1e293b':'none',
                    }}>
                      <div style={{ fontSize:'0.78rem', color:'#94a3b8' }}>
                        <span style={{ color:h.color, fontWeight:700 }}>{h.residual<=0?'Clear':`${h.residual.toFixed(2)}t`}</span>
                        {' · '}{h.material}{' · '}{h.action.split(' ').slice(0,2).join(' ')}
                      </div>
                      <span style={{ fontSize:'0.68rem', color:'#475569' }}>{h.timestamp}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
