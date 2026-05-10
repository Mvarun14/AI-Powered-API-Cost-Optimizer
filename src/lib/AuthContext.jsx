import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { db } from '@/lib/storage.js'
import { genApiKey, lightHash, sanitize, validateEmail, validatePassword } from '@/lib/auth.js'
import { generateSyntheticCalls, seedFromString } from '@/lib/data.js'

const AuthCtx = createContext(null)

export function useAuth() {
  const ctx = useContext(AuthCtx)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [profile, setProfile] = useState(null)
  const [calls, setCalls] = useState([])
  const [booted, setBooted] = useState(false)

  // Boot — restore session
  useEffect(() => {
    const s = db.loadSession()
    if (s && s.email) {
      const p = db.loadProfile(s.email)
      const c = db.loadCalls(s.email)
      if (p) {
        setSession(s)
        setProfile(p)
        setCalls(c || [])
      } else {
        db.clearSession()
      }
    }
    setBooted(true)
  }, [])

  /* ============ SIGN UP ============ */
  const signup = useCallback(async ({ name, email, password, company }) => {
    const cleanEmail = sanitize(email).toLowerCase()
    const cleanName = sanitize(name)
    const cleanCompany = sanitize(company)

    if (!cleanName) throw new Error('Name is required')
    if (!validateEmail(cleanEmail)) throw new Error('Enter a valid email address')
    if (!validatePassword(password))
      throw new Error('Password must be at least 8 characters with letters and numbers')
    if (!cleanCompany) throw new Error('Company name is required')

    const users = db.loadUsers() || {}
    if (users[cleanEmail]) throw new Error('An account with this email already exists')

    // Create user record
    users[cleanEmail] = {
      email: cleanEmail,
      name: cleanName,
      hash: lightHash(password),
      createdAt: Date.now(),
    }
    db.saveUsers(users)

    // Create profile
    const profile = {
      email: cleanEmail,
      name: cleanName,
      company: cleanCompany,
      role: 'Admin',
      plan: 'Free',
      apiKey: genApiKey(),
      budgetUSD: 1000,
      alertsEmail: true,
      alertsSlack: false,
      avatarSeed: cleanEmail,
      memberSince: Date.now(),
    }
    db.saveProfile(cleanEmail, profile)

    // Seed synthetic data so dashboards have content
    const seed = seedFromString(cleanEmail)
    const generatedCalls = generateSyntheticCalls(seed, 30)
    db.saveCalls(cleanEmail, generatedCalls)

    // Open session
    const sess = { email: cleanEmail }
    db.saveSession(sess)

    setSession(sess)
    setProfile(profile)
    setCalls(generatedCalls)

    return profile
  }, [])

  /* ============ LOG IN ============ */
  const login = useCallback(async ({ email, password }) => {
    const cleanEmail = sanitize(email).toLowerCase()
    if (!validateEmail(cleanEmail)) throw new Error('Enter a valid email address')
    if (!password) throw new Error('Password is required')

    const users = db.loadUsers() || {}
    const user = users[cleanEmail]
    if (!user || user.hash !== lightHash(password)) {
      throw new Error('Invalid email or password')
    }

    const profile = db.loadProfile(cleanEmail)
    const calls = db.loadCalls(cleanEmail) || []

    const sess = { email: cleanEmail }
    db.saveSession(sess)

    setSession(sess)
    setProfile(profile)
    setCalls(calls)

    return profile
  }, [])

  /* ============ LOG OUT ============ */
  const logout = useCallback(() => {
    db.clearSession()
    setSession(null)
    setProfile(null)
    setCalls([])
  }, [])

  /* ============ UPDATE PROFILE ============ */
  const updateProfile = useCallback(
    (patch) => {
      if (!session) return null
      const next = { ...profile, ...patch }
      db.saveProfile(session.email, next)
      setProfile(next)
      return next
    },
    [profile, session]
  )

  /* ============ REFRESH CALLS (simulate live data) ============ */
  const refreshCalls = useCallback(() => {
    if (!session) return
    const seed = seedFromString(session.email + Date.now())
    const fresh = generateSyntheticCalls(seed, 1).slice(0, 8)
    const next = [...fresh, ...calls].slice(0, 4000)
    setCalls(next)
    db.saveCalls(session.email, next)
  }, [calls, session])

  /* ============ DELETE WORKSPACE ============ */
  const deleteWorkspace = useCallback(() => {
    if (!session) return
    const users = db.loadUsers() || {}
    delete users[session.email]
    db.saveUsers(users)
    db.clearSession()
    setSession(null)
    setProfile(null)
    setCalls([])
  }, [session])

  const value = {
    booted,
    session,
    profile,
    calls,
    isAuthenticated: !!session,
    signup,
    login,
    logout,
    updateProfile,
    refreshCalls,
    deleteWorkspace,
  }

  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>
}
