import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Brain, Linkedin, Twitter, Youtube, ExternalLink, Mail, Send } from 'lucide-react'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSent(true)
    setEmail('')
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <footer className="bg-navy-950 text-white pt-16 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center">
                <Brain className="w-5 h-5 text-navy-900" />
              </div>
              <div>
                <div className="font-bold text-white text-sm">CITAACC</div>
                <div className="text-xs text-gold-400 font-semibold tracking-wide">AI INSIGHTS</div>
              </div>
            </div>
            <p className="text-steel-400 text-sm leading-relaxed">
              The official AI knowledge hub of the CIT Chennai Chapter Alumni Association — curating insights, resources, and community for CIT Coimbatore engineers.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-9 h-9 rounded-lg bg-white/08 hover:bg-blue-600 flex items-center justify-center transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="X / Twitter" className="w-9 h-9 rounded-lg bg-white/08 hover:bg-steel-600 flex items-center justify-center transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="w-9 h-9 rounded-lg bg-white/08 hover:bg-red-600 flex items-center justify-center transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-widest">Explore</h3>
            <ul className="space-y-2.5">
              {[
                { label: 'All Articles', href: '/articles' },
                { label: 'Resources', href: '/resources' },
                { label: 'Newsletter', href: '/newsletter' },
                { label: 'About CITAACC', href: '/about' },
                { label: 'Admin', href: '/admin' },
              ].map(l => (
                <li key={l.label}>
                  <Link to={l.href} className="text-steel-400 hover:text-gold-400 text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* External Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-widest">Official Sites</h3>
            <ul className="space-y-2.5">
              {[
                { label: 'cit.edu.in', href: 'https://www.cit.edu.in' },
                { label: 'citaacc.com', href: 'https://www.citaacc.com' },
                { label: 'alumni.cit.edu.in', href: 'https://alumni.cit.edu.in' },
                { label: 'CIT on LinkedIn', href: 'https://www.linkedin.com' },
              ].map(l => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-steel-400 hover:text-gold-400 text-sm transition-colors flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-3 h-3 opacity-60" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-widest">Stay Updated</h3>
            <p className="text-steel-400 text-sm mb-4">Get the latest AI insights from CIT alumni delivered to your inbox.</p>
            {sent ? (
              <div className="flex items-center gap-2 text-teal-400 text-sm font-medium">
                <span>✓</span> Subscribed! Welcome aboard.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2" id="footer-newsletter-form">
                <input
                  type="email"
                  id="footer-newsletter-email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="px-3 py-2 rounded-lg bg-white/08 border border-white/12 text-white placeholder-steel-500 text-sm focus:outline-none focus:border-gold-500 transition-colors"
                />
                <button
                  type="submit"
                  id="footer-newsletter-submit"
                  className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-900 text-sm font-semibold transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="border-t border-white/08 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-steel-500 text-sm">
            © 2025 CITAACC AI Insights. CIT Chennai Chapter Alumni Association. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-steel-500 text-sm">
            <Mail className="w-3.5 h-3.5" />
            <a href="mailto:editor@citaacc.com" className="hover:text-gold-400 transition-colors">editor@citaacc.com</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
