import { Link } from 'react-router-dom'
import { Clock, Eye, Heart, TrendingUp, Tag, Mail } from 'lucide-react'
import type { Article } from '../../types'
import { formatDateShort } from '../../utils/formatDate'

interface SidebarProps {
  articles: Article[]
}

const ALL_TAGS = [
  'Machine Learning', 'Deep Learning', 'LLMs', 'Computer Vision',
  'Digital Twins', 'Smart Grid', 'Industry 4.0', 'Transformers',
  'Drug Discovery', 'AlphaFold', 'AI Agents', 'Predictive Maintenance',
]

export default function Sidebar({ articles }: SidebarProps) {
  const topArticles = [...articles].sort((a, b) => b.views - a.views).slice(0, 5)

  return (
    <aside className="space-y-6" aria-label="Sidebar">

      {/* Top Articles */}
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-4 h-4 text-gold-500" />
          <h3 className="font-bold text-navy-900 dark:text-white text-sm uppercase tracking-wider">Trending</h3>
        </div>
        <ol className="space-y-4" aria-label="Top articles">
          {topArticles.map((article, i) => (
            <li key={article.id} className="flex gap-3">
              <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-navy-800/10 dark:bg-gold-500/10 flex items-center justify-center text-xs font-bold text-navy-800 dark:text-gold-400">
                {i + 1}
              </span>
              <div className="min-w-0">
                <Link
                  to={`/articles/${article.slug}`}
                  className="text-sm font-semibold text-navy-900 dark:text-white hover:text-gold-500 dark:hover:text-gold-400 leading-snug line-clamp-2 transition-colors"
                >
                  {article.title}
                </Link>
                <div className="flex items-center gap-2 mt-1 text-xs text-steel-400">
                  <Eye className="w-3 h-3" />
                  {article.views.toLocaleString()}
                  <span>·</span>
                  <Clock className="w-3 h-3" />
                  {article.readTime}m
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Tag Cloud */}
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Tag className="w-4 h-4 text-teal-500" />
          <h3 className="font-bold text-navy-900 dark:text-white text-sm uppercase tracking-wider">Tags</h3>
        </div>
        <div className="flex flex-wrap gap-2" aria-label="Tag cloud">
          {ALL_TAGS.map(tag => (
            <Link
              key={tag}
              to={`/articles?tag=${encodeURIComponent(tag)}`}
              className="badge bg-steel-100 dark:bg-white/08 text-steel-600 dark:text-steel-300 hover:bg-gold-500/15 hover:text-gold-600 dark:hover:text-gold-400 transition-colors text-xs normal-case font-medium"
            >
              {tag}
            </Link>
          ))}
        </div>
      </div>

      {/* Newsletter CTA */}
      <div className="card p-5 bg-gradient-to-br from-navy-800 to-navy-900 border-0 text-white">
        <div className="flex items-center gap-2 mb-3">
          <Mail className="w-4 h-4 text-gold-400" />
          <h3 className="font-bold text-sm">Join the Newsletter</h3>
        </div>
        <p className="text-steel-300 text-xs mb-4 leading-relaxed">
          Monthly AI insights curated by CIT alumni, straight to your inbox.
        </p>
        <Link
          to="/newsletter"
          id="sidebar-newsletter-cta"
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-900 text-sm font-bold transition-colors"
        >
          Subscribe Free →
        </Link>
      </div>

      {/* Quick Resources */}
      <div className="card p-5">
        <h3 className="font-bold text-navy-900 dark:text-white text-sm uppercase tracking-wider mb-4">Quick Resources</h3>
        <ul className="space-y-2.5">
          {[
            { label: 'Best AI Courses', href: '/resources' },
            { label: 'Research Papers', href: '/resources' },
            { label: 'AI Tools Directory', href: '/resources' },
            { label: 'Video Lectures', href: '/resources' },
            { label: 'Community Links', href: '/resources' },
          ].map(r => (
            <li key={r.label}>
              <Link
                to={r.href}
                className="flex items-center text-sm text-steel-600 dark:text-steel-300 hover:text-gold-500 dark:hover:text-gold-400 transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500 mr-2.5 flex-shrink-0" />
                {r.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}
