import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, Send, CheckCircle } from 'lucide-react'

export default function NewsletterBand() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  const handle = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setDone(true)
  }

  return (
    <section className="rounded-2xl overflow-hidden" aria-label="Newsletter signup">
      <div className="bg-gradient-to-r from-navy-800 via-navy-900 to-navy-800 p-8 lg:p-12 text-white relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-gold-500/08 blur-3xl pointer-events-none" />
        <div className="absolute -left-16 -bottom-16 w-64 h-64 rounded-full bg-teal-500/08 blur-3xl pointer-events-none" />

        <div className="relative max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/15 border border-gold-500/25 mb-4">
            <Mail className="w-3.5 h-3.5 text-gold-400" />
            <span className="text-gold-300 text-xs font-semibold uppercase tracking-wider">Monthly Newsletter</span>
          </div>

          <h2 className="font-bold text-3xl lg:text-4xl mb-3">
            Stay Ahead of the{' '}
            <span className="text-gold-400">AI Curve</span>
          </h2>
          <p className="text-steel-300 mb-8 text-sm lg:text-base">
            Get curated AI insights for engineers, hand-picked by CIT alumni experts. Zero spam. Unsubscribe anytime.
          </p>

          {done ? (
            <div className="flex flex-col items-center gap-3 text-teal-400">
              <CheckCircle className="w-10 h-10" />
              <p className="font-semibold text-lg">You're in! 🎉</p>
              <p className="text-steel-300 text-sm">Welcome to the CITAACC AI Insights newsletter.</p>
            </div>
          ) : (
            <form
              onSubmit={handle}
              className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto"
              id="newsletter-band-form"
            >
              <input
                type="text"
                id="newsletter-name"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Your name"
                className="flex-1 px-4 py-3 rounded-xl bg-white/08 border border-white/12 text-white placeholder-steel-500 text-sm focus:outline-none focus:border-gold-500 transition-colors"
              />
              <input
                type="email"
                id="newsletter-email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="flex-1 px-4 py-3 rounded-xl bg-white/08 border border-white/12 text-white placeholder-steel-500 text-sm focus:outline-none focus:border-gold-500 transition-colors"
              />
              <button
                type="submit"
                id="newsletter-band-submit"
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-900 font-bold text-sm transition-all hover:shadow-glow-gold whitespace-nowrap"
              >
                <Send className="w-4 h-4" />
                Subscribe
              </button>
            </form>
          )}

          <p className="mt-4 text-steel-500 text-xs">
            Join 3,200+ CIT alumni. Read our{' '}
            <Link to="/newsletter" className="text-steel-400 hover:text-gold-400 underline">past issues</Link>.
          </p>
        </div>
      </div>
    </section>
  )
}
