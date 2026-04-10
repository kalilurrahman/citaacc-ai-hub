import { Link, useNavigate, Outlet, useLocation } from 'react-router-dom'
import {
  Brain, LayoutDashboard, FileText, Users, Library,
  Settings, LogOut, Home, ChevronRight
} from 'lucide-react'
import { useAdmin } from '../../hooks/useAdmin'
import SEO from '../../components/SEO'

const NAV = [
  { label: 'Dashboard',   href: '/admin/dashboard',    icon: LayoutDashboard },
  { label: 'Articles',    href: '/admin/articles',      icon: FileText        },
  { label: 'Subscribers', href: '/admin/subscribers',   icon: Users           },
  { label: 'Resources',   href: '/admin/resources',     icon: Library         },
  { label: 'Settings',    href: '/admin/settings',      icon: Settings        },
]

const STATS = [
  { label: 'Total Articles',   value: '6',    delta: '+1 this month' },
  { label: 'Subscribers',      value: '3,241', delta: '+87 this week' },
  { label: 'Monthly Views',    value: '17.4K', delta: '+23% vs last month' },
  { label: 'Avg Read Time',    value: '9.5m',  delta: 'across all articles' },
]

export function AdminLayout() {
  const { isLoggedIn, session, logout } = useAdmin()
  const navigate = useNavigate()
  const location = useLocation()

  if (!isLoggedIn) {
    navigate('/admin')
    return null
  }

  const handleLogout = () => {
    logout()
    navigate('/admin')
  }

  return (
    <div className="min-h-screen bg-steel-50 dark:bg-navy-950 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-navy-900 text-white flex flex-col border-r border-white/06 flex-shrink-0">
        {/* Logo */}
        <div className="p-5 border-b border-white/08">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gold-500 flex items-center justify-center">
              <Brain className="w-4.5 h-4.5 text-navy-900" />
            </div>
            <div>
              <div className="font-bold text-sm">CITAACC Admin</div>
              <div className="text-xs text-steel-400">{session?.email}</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1" aria-label="Admin navigation">
          {NAV.map(item => (
            <Link
              key={item.label}
              to={item.href}
              id={`admin-nav-${item.label.toLowerCase()}`}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                location.pathname.startsWith(item.href)
                  ? 'bg-gold-500/15 text-gold-400'
                  : 'text-steel-300 hover:text-white hover:bg-white/06'
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Footer actions */}
        <div className="p-4 border-t border-white/08 space-y-1">
          <Link to="/" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-steel-400 hover:text-white hover:bg-white/06 transition-colors">
            <Home className="w-4 h-4" /> View Site
          </Link>
          <button
            id="admin-logout-btn"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-400 hover:bg-red-500/10 transition-colors"
          >
            <LogOut className="w-4 h-4" /> Log Out
          </button>
        </div>
      </aside>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        <Outlet />
      </div>
    </div>
  )
}

export default function AdminDashboard() {
  return (
    <>
      <SEO title="Admin Dashboard" />
      <div className="p-8">
        <div className="mb-8">
          <h1 className="font-bold text-navy-900 dark:text-white text-2xl">Dashboard</h1>
          <p className="text-steel-500 dark:text-steel-400 text-sm mt-1">Welcome back. Here's what's happening on CITAACC AI Insights.</p>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {STATS.map(s => (
            <div key={s.label} className="card p-5 bg-white dark:bg-navy-900">
              <div className="text-2xl font-black text-navy-900 dark:text-white">{s.value}</div>
              <div className="text-sm font-semibold text-navy-700 dark:text-steel-200 mt-0.5">{s.label}</div>
              <div className="text-xs text-steel-400 mt-1">{s.delta}</div>
            </div>
          ))}
        </div>

        {/* Quick links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {NAV.slice(1).map(item => (
            <Link
              key={item.label}
              to={item.href}
              className="card p-4 bg-white dark:bg-navy-900 flex items-center gap-3 hover:border-gold-400/40 transition-colors group"
            >
              <div className="w-9 h-9 rounded-lg bg-gold-500/12 flex items-center justify-center group-hover:bg-gold-500/25 transition-colors">
                <item.icon className="w-4.5 h-4.5 text-gold-500" />
              </div>
              <span className="font-semibold text-navy-900 dark:text-white text-sm">{item.label}</span>
              <ChevronRight className="w-4 h-4 text-steel-300 ml-auto" />
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}
