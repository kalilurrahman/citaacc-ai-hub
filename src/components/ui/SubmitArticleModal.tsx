import { useState } from 'react'
import { X, PenLine, User, Mail, Link2, Tag, Send, CheckCircle } from 'lucide-react'

interface SubmitArticleModalProps {
  open: boolean
  onClose: () => void
}

export default function SubmitArticleModal({ open, onClose }: SubmitArticleModalProps) {
  const [form, setForm] = useState({ name: '', email: '', title: '', category: '', tags: '', url: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setForm({ name: '', email: '', title: '', category: '', tags: '', url: '' })
      onClose()
    }, 3000)
  }

  if (!open) return null

  return (
    <>
      <div className="modal-backdrop" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="submit-modal-title"
        className="fixed inset-0 z-[101] flex items-center justify-center p-4"
      >
        <div className="w-full max-w-lg bg-white dark:bg-navy-900 rounded-2xl shadow-card-hover border border-steel-200 dark:border-white/10 animate-slide-up overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-5 border-b border-steel-100 dark:border-white/08">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gold-500/15 flex items-center justify-center">
                <PenLine className="w-4 h-4 text-gold-500" />
              </div>
              <h2 id="submit-modal-title" className="font-bold text-navy-900 dark:text-white">Submit an Article</h2>
            </div>
            <button
              id="submit-modal-close"
              onClick={onClose}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-steel-400 hover:text-steel-700 dark:hover:text-white hover:bg-steel-100 dark:hover:bg-white/08 transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-5">
            {submitted ? (
              <div className="flex flex-col items-center gap-4 py-8 text-center">
                <CheckCircle className="w-12 h-12 text-teal-500" />
                <div>
                  <p className="font-bold text-navy-900 dark:text-white text-lg">Submission Received!</p>
                  <p className="text-steel-500 text-sm mt-1">Our editorial team will review your article and get back within 5 business days.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" id="submit-article-form">
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Your Name" id="submit-name" icon={User} placeholder="Full name">
                    <input id="submit-name" type="text" value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} required placeholder="Full name"
                      className="field-input pl-9" />
                  </Field>
                  <Field label="Email" id="submit-email" icon={Mail} placeholder="your@email.com">
                    <input id="submit-email" type="email" value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} required placeholder="your@email.com"
                      className="field-input pl-9" />
                  </Field>
                </div>
                <Field label="Article Title" id="submit-title" icon={PenLine} placeholder="Working title of your article">
                  <input id="submit-title" type="text" value={form.title} onChange={e => setForm(f => ({...f, title: e.target.value}))} required placeholder="Working title"
                    className="field-input pl-9" />
                </Field>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="submit-category" className="block text-xs font-semibold text-steel-600 dark:text-steel-300 mb-1.5">Category</label>
                    <select id="submit-category" value={form.category} onChange={e => setForm(f => ({...f, category: e.target.value}))} required
                      className="w-full px-3 py-2.5 rounded-lg border border-steel-200 dark:border-white/12 bg-white dark:bg-white/06 text-sm text-navy-900 dark:text-white focus:outline-none focus:border-gold-500 transition-colors">
                      <option value="">Select…</option>
                      {['CSE','ECE','EEE','Mech','Civil','Chemical','IT','MBA','MCA'].map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <Field label="Tags (comma separated)" id="submit-tags" icon={Tag} placeholder="ML, IoT, …">
                    <input id="submit-tags" type="text" value={form.tags} onChange={e => setForm(f => ({...f, tags: e.target.value}))} placeholder="ML, IoT, …"
                      className="field-input pl-9" />
                  </Field>
                </div>
                <Field label="Article URL or Google Doc (optional)" id="submit-url" icon={Link2} placeholder="https://docs.google.com/…">
                  <input id="submit-url" type="url" value={form.url} onChange={e => setForm(f => ({...f, url: e.target.value}))} placeholder="https://docs.google.com/…"
                    className="field-input pl-9" />
                </Field>
                <button type="submit" id="submit-article-btn" className="w-full btn btn-primary justify-center">
                  <Send className="w-4 h-4" />
                  Submit for Review
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .field-input {
          width: 100%;
          padding: 0.625rem 0.75rem;
          padding-left: 2.25rem;
          border-radius: 0.5rem;
          border: 1px solid #e2e8f0;
          background: white;
          font-size: 0.875rem;
          color: #1e293b;
          transition: border-color 0.15s;
        }
        .field-input:focus { outline: none; border-color: #f59e0b; }
        .dark .field-input { background: rgba(255,255,255,0.06); border-color: rgba(255,255,255,0.12); color: #f1f5f9; }
      `}</style>
    </>
  )
}

function Field({ label, id, icon: Icon, placeholder, children }: {
  label: string; id: string; icon: React.ElementType; placeholder: string; children: React.ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold text-steel-600 dark:text-steel-300 mb-1.5">{label}</label>
      <div className="relative">
        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-steel-400" />
        {children}
      </div>
    </div>
  )
}
