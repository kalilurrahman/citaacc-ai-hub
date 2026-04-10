import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Brain, Mail, Lock, Eye, EyeOff, Shield, AlertCircle } from 'lucide-react'
import { useAdmin } from '../../hooks/useAdmin'
import SEO from '../../components/SEO'

export default function AdminLogin() {
  const { login } = useAdmin()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPwd, setShowPwd] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    await new Promise(r => setTimeout(r, 800)) // simulate
    const ok = login(email, password)
    if (ok) {
      navigate('/admin/dashboard')
    } else {
      setError('Invalid credentials. Try admin@citaacc.com / citaacc2025')
    }
    setLoading(false)
  }

  return (
    <>
      <SEO title="Admin Login" />
      <div className="min-h-screen gradient-bg-hero flex items-center justify-center px-4">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-gold-500 flex items-center justify-center mx-auto mb-4">
              <Brain className="w-7 h-7 text-navy-900" />
            </div>
            <h1 className="text-white font-bold text-2xl">Admin Panel</h1>
            <p className="text-steel-400 text-sm mt-1">CITAACC AI Insights</p>
          </div>

          <div className="card p-6 bg-white/05 border-white/10 backdrop-blur-lg">
            {error && (
              <div className="flex items-start gap-2.5 mb-4 p-3 rounded-lg bg-red-500/12 border border-red-500/25 text-red-300 text-sm">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" id="admin-login-form">
              <div>
                <label htmlFor="admin-email" className="block text-xs font-semibold text-steel-300 mb-1.5">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-steel-500" />
                  <input
                    id="admin-email"
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    placeholder="admin@citaacc.com"
                    className="w-full pl-10 pr-3 py-3 rounded-xl bg-white/08 border border-white/12 text-white placeholder-steel-500 text-sm focus:outline-none focus:border-gold-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="admin-password" className="block text-xs font-semibold text-steel-300 mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-steel-500" />
                  <input
                    id="admin-password"
                    type={showPwd ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-3 rounded-xl bg-white/08 border border-white/12 text-white placeholder-steel-500 text-sm focus:outline-none focus:border-gold-500 transition-colors"
                  />
                  <button
                    type="button"
                    id="admin-show-pwd"
                    onClick={() => setShowPwd(v => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-steel-500 hover:text-steel-300"
                    aria-label={showPwd ? 'Hide password' : 'Show password'}
                  >
                    {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                id="admin-login-submit"
                disabled={loading}
                className="w-full btn btn-primary justify-center py-3 rounded-xl text-base disabled:opacity-60"
              >
                {loading ? (
                  <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-navy-900/40 border-t-navy-900 rounded-full animate-spin" />Signing in…</span>
                ) : (
                  <span className="flex items-center gap-2"><Shield className="w-4 h-4" />Sign In</span>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}
