import { useState, useCallback } from 'react'

const ADMIN_EMAIL = 'admin@citaacc.com'
const ADMIN_PASSWORD = 'citaacc2025'
const SESSION_KEY = 'citaacc-admin-session'

interface AdminSession {
  email: string
  loggedInAt: string
}

export function useAdmin() {
  const [session, setSession] = useState<AdminSession | null>(() => {
    try {
      const stored = localStorage.getItem(SESSION_KEY)
      return stored ? JSON.parse(stored) : null
    } catch {
      return null
    }
  })

  const login = useCallback((email: string, password: string): boolean => {
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      const s: AdminSession = { email, loggedInAt: new Date().toISOString() }
      localStorage.setItem(SESSION_KEY, JSON.stringify(s))
      setSession(s)
      return true
    }
    return false
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY)
    setSession(null)
  }, [])

  return {
    isLoggedIn: !!session,
    session,
    login,
    logout,
  }
}
