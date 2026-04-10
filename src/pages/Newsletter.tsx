import { useState } from 'react'
import SEO from '../components/SEO'
import NewsletterBand from '../components/ui/NewsletterBand'
import { Mail, Calendar, ExternalLink, BookOpen } from 'lucide-react'

const ISSUES = [
  {
    id: 'nl-001',
    title: 'Issue #1 — The AI and Engineering Convergence',
    date: '2025-11-01',
    summary: 'Introducing our AI Insights platform. AlphaFold\'s impact on chemical engineering. AI-powered structural health monitoring in India. Resources round-up.',
    tags: ['AlphaFold', 'Civil', 'CSE'],
  },
  {
    id: 'nl-002',
    title: 'Issue #2 — LLMs at the Development Frontier',
    date: '2025-10-01',
    summary: 'Copilot one year in: What changed? GPT-4o for ECE testing workflows. Interview with a CIT CSE alum at OpenAI.',
    tags: ['LLMs', 'ECE', 'AI Tools'],
  },
  {
    id: 'nl-003',
    title: 'Issue #3 — Smart Grids & AI',
    date: '2025-09-01',
    summary: 'Renewable energy at scale — how AI is managing India\'s grid transitions. CIT EEE alumni at Power Grid. Community Q&A.',
    tags: ['Smart Grid', 'EEE', 'Renewable'],
  },
]

export default function Newsletter() {
  const [form, setForm] = useState({ name: '', email: '', dept: '', batch: '' })
  const [done, setDone] = useState(false)

  const handle = (e: React.FormEvent) => {
    e.preventDefault()
    setDone(true)
  }

  return (
    <>
      <SEO title="Newsletter" description="Subscribe to the CITAACC AI Insights monthly newsletter for curated AI content for engineering professionals." />

      <div className="pt-24 pb-10 bg-gradient-to-b from-steel-50 dark:from-navy-950 to-transparent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <Mail className="w-6 h-6 text-gold-500" />
            <h1 className="font-bold text-navy-900 dark:text-white text-3xl lg:text-4xl">Newsletter</h1>
          </div>
          <p className="text-steel-500 dark:text-steel-400 max-w-2xl">
            Monthly curated AI insights for engineers — research, tools, career advice, and community highlights from the CIT alumni network.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 space-y-12">

        {/* Subscribe Form */}
        <div className="card p-8">
          <h2 className="font-bold text-navy-900 dark:text-white text-xl mb-6">Subscribe to AI Insights</h2>
          {done ? (
            <div className="text-center py-8">
              <div className="text-4xl mb-3">🎉</div>
              <p className="font-bold text-navy-900 dark:text-white text-lg">You're subscribed!</p>
              <p className="text-steel-500 text-sm mt-2">Welcome to the CITAACC AI Insights newsletter. Expect your first issue next month.</p>
            </div>
          ) : (
            <form onSubmit={handle} className="space-y-4" id="newsletter-page-form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: 'Full Name', id: 'nl-name', type: 'text', value: form.name, key: 'name', placeholder: 'Your name', required: true },
                  { label: 'Email Address', id: 'nl-email', type: 'email', value: form.email, key: 'email', placeholder: 'your@email.com', required: true },
                  { label: 'Department', id: 'nl-dept', type: 'text', value: form.dept, key: 'dept', placeholder: 'e.g. CSE, ECE', required: false },
                  { label: 'Batch Year', id: 'nl-batch', type: 'text', value: form.batch, key: 'batch', placeholder: 'e.g. 2010', required: false },
                ].map(f => (
                  <div key={f.id}>
                    <label htmlFor={f.id} className="block text-xs font-semibold text-steel-600 dark:text-steel-300 mb-1.5">
                      {f.label}{f.required && <span className="text-red-400 ml-1">*</span>}
                    </label>
                    <input
                      id={f.id}
                      type={f.type}
                      value={f.value}
                      onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                      placeholder={f.placeholder}
                      required={f.required}
                      className="w-full px-4 py-2.5 rounded-xl border border-steel-200 dark:border-white/12 bg-white dark:bg-white/04 text-sm text-navy-900 dark:text-white placeholder-steel-400 focus:outline-none focus:border-gold-500 transition-colors"
                    />
                  </div>
                ))}
              </div>
              <button type="submit" id="newsletter-page-submit" className="btn btn-primary px-8 py-3 rounded-xl">
                Subscribe for Free →
              </button>
              <p className="text-xs text-steel-400">No spam. Unsubscribe anytime. Read by 3,200+ CIT alumni.</p>
            </form>
          )}
        </div>

        {/* Archive */}
        <section aria-label="Past newsletter issues">
          <div className="flex items-center gap-2 mb-5">
            <BookOpen className="w-5 h-5 text-teal-500" />
            <h2 className="font-bold text-navy-900 dark:text-white text-xl">Past Issues</h2>
          </div>
          <div className="space-y-4">
            {ISSUES.map(issue => (
              <div key={issue.id} className="card p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="font-bold text-navy-900 dark:text-white">{issue.title}</h3>
                    <div className="flex items-center gap-1.5 text-xs text-steel-400 mt-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(issue.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long' })}
                    </div>
                    <p className="text-steel-500 dark:text-steel-400 text-sm mt-2 leading-relaxed">{issue.summary}</p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {issue.tags.map(t => (
                        <span key={t} className="badge bg-steel-100 dark:bg-white/08 text-steel-500 dark:text-steel-400 text-xs normal-case">{t}</span>
                      ))}
                    </div>
                  </div>
                  <a
                    href="#"
                    className="flex-shrink-0 flex items-center gap-1.5 btn btn-secondary text-xs px-3 py-2"
                  >
                    <ExternalLink className="w-3 h-3" /> Read
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
