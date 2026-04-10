import { useEffect, useState } from 'react'
import { Search, X, Clock, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Fuse from 'fuse.js'
import type { Article } from '../../types'

interface SearchModalProps {
  open: boolean
  onClose: () => void
  articles: Article[]
}

export default function SearchModal({ open, onClose, articles }: SearchModalProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Article[]>([])

  const fuse = new Fuse(articles, {
    keys: ['title', 'excerpt', 'tags', 'author.name', 'category'],
    threshold: 0.4,
  })

  useEffect(() => {
    if (!query.trim()) { setResults([]); return }
    setResults(fuse.search(query).slice(0, 6).map(r => r.item))
  }, [query])

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
      setTimeout(() => document.getElementById('search-input')?.focus(), 50)
    } else {
      document.body.style.overflow = ''
      setQuery('')
      setResults([])
    }
    return () => { document.body.style.overflow = '' }
  }, [open])

  useEffect(() => {
    const handle = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handle)
    return () => document.removeEventListener('keydown', handle)
  }, [onClose])

  if (!open) return null

  return (
    <>
      <div className="modal-backdrop" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search articles"
        className="fixed inset-0 z-[101] flex items-start justify-center pt-[10vh] px-4"
      >
        <div className="w-full max-w-2xl bg-white dark:bg-navy-900 rounded-2xl shadow-card-hover border border-steel-200 dark:border-white/10 animate-slide-down overflow-hidden">
          <div className="flex items-center gap-3 px-4 py-3.5 border-b border-steel-100 dark:border-white/08">
            <Search className="w-5 h-5 text-steel-400 flex-shrink-0" />
            <input
              id="search-input"
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search articles, tags, authors…"
              className="flex-1 bg-transparent text-navy-900 dark:text-white placeholder-steel-400 text-base focus:outline-none"
              autoComplete="off"
            />
            <button onClick={onClose} id="search-close-btn" aria-label="Close search" className="p-1 rounded-lg text-steel-400 hover:text-steel-700 dark:hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>

          {results.length > 0 && (
            <ul className="divide-y divide-steel-100 dark:divide-white/06 max-h-[60vh] overflow-y-auto" role="listbox">
              {results.map(a => (
                <li key={a.id} role="option" aria-selected="false">
                  <Link
                    to={`/articles/${a.slug}`}
                    onClick={onClose}
                    className="flex gap-3 px-4 py-3 hover:bg-steel-50 dark:hover:bg-white/04 transition-colors"
                  >
                    <img src={a.heroImage} alt="" className="w-14 h-12 object-cover rounded-lg flex-shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-navy-900 dark:text-white line-clamp-1">{a.title}</div>
                      <div className="text-xs text-steel-500 dark:text-steel-400 mt-0.5 line-clamp-1">{a.excerpt}</div>
                      <div className="flex items-center gap-1.5 mt-1 text-xs text-steel-400">
                        <Clock className="w-3 h-3" />{a.readTime}m · {a.category}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-steel-300 self-center ml-auto flex-shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {query.trim() && results.length === 0 && (
            <div className="px-4 py-8 text-center text-steel-400 text-sm">
              No results for "<span className="text-navy-900 dark:text-white font-medium">{query}</span>"
            </div>
          )}

          {!query.trim() && (
            <div className="px-4 py-4 text-xs text-steel-400 text-center">
              Start typing to search 6+ articles on AI in engineering
            </div>
          )}
        </div>
      </div>
    </>
  )
}
