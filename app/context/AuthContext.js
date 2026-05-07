'use client'
import { createContext, useContext, useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

const AuthContext = createContext(null)

const DEMO_USERS = [
  { name: 'James Hartwell', email: 'james@caterpillar.com', password: 'demo123', empId: 'CAT-001', role: 'Fleet Manager', truck: 'CAT-797F-001', trips: 247, alerts: 3, fuelSaved: '12.4L', maintenance: '18%' },
  { name: 'Sarah Mitchell', email: 'sarah@caterpillar.com', password: 'demo123', empId: 'CAT-002', role: 'Truck Operator', truck: 'CAT-795AC-003', trips: 189, alerts: 1, fuelSaved: '9.2L', maintenance: '14%' },
  { name: 'Admin User', email: 'admin@caterpillar.com', password: 'admin123', empId: 'CAT-000', role: 'Admin', truck: 'ALL', trips: 0, alerts: 7, fuelSaved: '—', maintenance: '—' },
]

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const stored = localStorage.getItem('cb_user')
    if (stored) setCurrentUser(JSON.parse(stored))
    const storedUsers = localStorage.getItem('cb_users')
    if (storedUsers) setUsers(JSON.parse(storedUsers))
    else {
      setUsers(DEMO_USERS)
      localStorage.setItem('cb_users', JSON.stringify(DEMO_USERS))
    }
    setLoading(false)
  }, [])

  const login = (email, password) => {
    const allUsers = JSON.parse(localStorage.getItem('cb_users') || '[]')
    const user = allUsers.find(u => u.email === email && u.password === password)
    if (user) {
      setCurrentUser(user)
      localStorage.setItem('cb_user', JSON.stringify(user))
      return { success: true, user }
    }
    return { success: false, error: 'Invalid email or password' }
  }

  const signup = (userData) => {
    const allUsers = JSON.parse(localStorage.getItem('cb_users') || '[]')
    if (allUsers.find(u => u.email === userData.email))
      return { success: false, error: 'Email already registered' }
    const newUser = {
      ...userData, trips: 0, alerts: 0,
      truck: `CAT-${Math.floor(Math.random()*900+100)}-00${allUsers.length + 1}`,
      fuelSaved: '0L', maintenance: '0%',
    }
    const updated = [...allUsers, newUser]
    setUsers(updated)
    localStorage.setItem('cb_users', JSON.stringify(updated))
    return { success: true }
  }

  const logout = () => {
    setCurrentUser(null)
    localStorage.removeItem('cb_user')
    router.push('/')
  }

  return (
    <AuthContext.Provider value={{ currentUser, users, login, signup, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
