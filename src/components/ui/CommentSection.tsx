import { useState } from 'react'
import { MessageSquare, Send, User, Mail } from 'lucide-react'

interface Comment {
  id: string
  name: string
  email: string
  text: string
  createdAt: string
}

export default function CommentSection() {
  const [comments, setComments] = useState<Comment[]>([
    {
      id: '1',
      name: 'Arun Krishnan',
      email: '',
      text: 'Excellent article! The section on structural health monitoring directly relates to our work at NHAI. Would love to see more on sensor fusion approaches.',
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    },
    {
      id: '2',
      name: 'Preethi Ramachandran',
      email: '',
      text: 'Very well written. The CIT connection makes it even more relevant — proud to see our alumni at the forefront of AI in infrastructure.',
      createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    },
  ])
  const [form, setForm] = useState({ name: '', email: '', text: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.text.trim()) return
    setComments(c => [
      ...c,
      { id: Date.now().toString(), name: form.name, email: form.email, text: form.text, createdAt: new Date().toISOString() },
    ])
    setForm({ name: '', email: '', text: '' })
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section aria-label="Comments" className="space-y-6">
      <div className="flex items-center gap-2">
        <MessageSquare className="w-5 h-5 text-gold-500" />
        <h2 className="font-bold text-navy-900 dark:text-white text-xl">
          Comments ({comments.length})
        </h2>
      </div>

      {/* Existing comments */}
      <div className="space-y-4">
        {comments.map(c => (
          <div key={c.id} className="card p-4 flex gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-navy-700 to-teal-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
              {c.name[0].toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="font-semibold text-navy-900 dark:text-white text-sm">{c.name}</span>
                <span className="text-xs text-steel-400">
                  {new Date(c.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </span>
              </div>
              <p className="text-steel-600 dark:text-steel-300 text-sm mt-1 leading-relaxed">{c.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Comment form */}
      <div className="card p-5">
        <h3 className="font-bold text-navy-900 dark:text-white mb-4">Leave a Comment</h3>
        {submitted ? (
          <div className="text-teal-500 font-medium flex items-center gap-2">
            <span>✓</span> Comment posted! Thank you.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" id="comment-form">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="comment-name" className="block text-xs font-semibold text-steel-600 dark:text-steel-300 mb-1.5">
                  Name <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-steel-400" />
                  <input
                    id="comment-name"
                    type="text"
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    required
                    placeholder="Your name"
                    className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-steel-200 dark:border-white/12 bg-white dark:bg-white/04 text-sm text-navy-900 dark:text-white placeholder-steel-400 focus:outline-none focus:border-gold-500 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="comment-email" className="block text-xs font-semibold text-steel-600 dark:text-steel-300 mb-1.5">
                  Email (optional)
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-steel-400" />
                  <input
                    id="comment-email"
                    type="email"
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    placeholder="your@email.com"
                    className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-steel-200 dark:border-white/12 bg-white dark:bg-white/04 text-sm text-navy-900 dark:text-white placeholder-steel-400 focus:outline-none focus:border-gold-500 transition-colors"
                  />
                </div>
              </div>
            </div>
            <div>
              <label htmlFor="comment-text" className="block text-xs font-semibold text-steel-600 dark:text-steel-300 mb-1.5">
                Comment <span className="text-red-400">*</span>
              </label>
              <textarea
                id="comment-text"
                value={form.text}
                onChange={e => setForm(f => ({ ...f, text: e.target.value }))}
                required
                rows={4}
                placeholder="Share your thoughts or insights..."
                className="w-full px-3 py-2.5 rounded-lg border border-steel-200 dark:border-white/12 bg-white dark:bg-white/04 text-sm text-navy-900 dark:text-white placeholder-steel-400 focus:outline-none focus:border-gold-500 transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              id="comment-submit-btn"
              className="btn btn-primary"
            >
              <Send className="w-4 h-4" />
              Post Comment
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
