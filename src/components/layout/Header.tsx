import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  Brain, Menu, X, Search, Sun, Moon,
  ChevronDown, LogIn, BookOpen, LayoutGrid,
  Library, Info, Mail, Shield
} from 'lucide-react'

interface HeaderProps {
  dark: boolean
  onToggleDark: () => void
  onSearchOpen: () => void
}

const NAV_ITEMS = [
  { label: 'Home',      href: '/',           icon: Brain },
  { label: 'Articles',  href: '/articles',   icon: BookOpen },
  { label: 'Categories',href: '/articles',   icon: LayoutGrid },
  { label: 'Resources', href: '/resources',  icon: Library },
  { label: 'About',     href: '/about',      icon: Info },
  { label: 'Newsletter',href: '/newsletter', icon: Mail },
]

export default function Header({ dark, onToggleDark, onSearchOpen }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const mobileRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 dark:bg-navy-950/95 backdrop-blur-lg border-b border-steel-200 dark:border-white/10 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group" aria-label="CITAACC AI Insights Home">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center shadow-glow-gold group-hover:scale-105 transition-transform">
              <Brain className="w-5 h-5 text-navy-900" />
            </div>
            <div className="hidden sm:block">
              <div className="font-bold text-navy-900 dark:text-white leading-tight text-sm">CITAACC</div>
              <div className="text-xs text-gold-500 font-semibold leading-tight tracking-wide">AI INSIGHTS</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1" role="navigation" aria-label="Main navigation">
            {NAV_ITEMS.map(item => (
              <Link
                key={item.label}
                to={item.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                  location.pathname === item.href
                    ? 'text-gold-500 bg-gold-500/10'
                    : 'text-steel-600 dark:text-steel-300 hover:text-navy-800 dark:hover:text-white hover:bg-steel-100 dark:hover:bg-white/08'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              id="header-search-btn"
              onClick={onSearchOpen}
              className="p-2 rounded-lg text-steel-500 dark:text-steel-400 hover:text-navy-800 dark:hover:text-white hover:bg-steel-100 dark:hover:bg-white/08 transition-colors"
              aria-label="Open search"
            >
              <Search className="w-4.5 h-4.5" />
            </button>

            <button
              id="header-darkmode-btn"
              onClick={onToggleDark}
              className="p-2 rounded-lg text-steel-500 dark:text-steel-400 hover:text-navy-800 dark:hover:text-white hover:bg-steel-100 dark:hover:bg-white/08 transition-colors"
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {dark ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            <Link
              to="/admin"
              id="header-admin-btn"
              className="hidden md:flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-navy-800 hover:bg-navy-700 text-white text-sm font-semibold transition-colors"
            >
              <Shield className="w-3.5 h-3.5" />
              Admin
            </Link>

            {/* Mobile hamburger */}
            <button
              id="mobile-menu-btn"
              className="lg:hidden p-2 rounded-lg text-steel-500 dark:text-steel-400 hover:bg-steel-100 dark:hover:bg-white/08 transition-colors"
              onClick={() => setMobileOpen(v => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          ref={mobileRef}
          className="lg:hidden border-t border-steel-200 dark:border-white/10 bg-white/98 dark:bg-navy-950/98 backdrop-blur-lg animate-slide-down"
          id="mobile-menu"
        >
          <nav className="max-w-7xl mx-auto px-4 py-3 space-y-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map(item => (
              <Link
                key={item.label}
                to={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  location.pathname === item.href
                    ? 'text-gold-500 bg-gold-500/10'
                    : 'text-steel-700 dark:text-steel-200 hover:bg-steel-100 dark:hover:bg-white/08'
                }`}
              >
                <item.icon className="w-4 h-4 opacity-60" />
                {item.label}
              </Link>
            ))}
            <Link
              to="/admin"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-white bg-navy-800 hover:bg-navy-700 transition-colors"
            >
              <Shield className="w-4 h-4" />
              Admin Dashboard
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
