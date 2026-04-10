import { Link } from 'react-router-dom'
import { Clock, Eye, Heart, ArrowRight } from 'lucide-react'
import type { Article, Category } from '../../types'
import { formatDateShort } from '../../utils/formatDate'

interface ArticleCardProps {
  article: Article
  categories: Category[]
  variant?: 'default' | 'featured' | 'compact'
}

export default function ArticleCard({ article, categories, variant = 'default' }: ArticleCardProps) {
  const cat = categories.find(c => c.id.toLowerCase() === article.category.toLowerCase())

  if (variant === 'compact') {
    return (
      <article className="flex gap-3 group">
        <img
          src={article.heroImage}
          alt={article.title}
          className="w-20 h-16 object-cover rounded-lg flex-shrink-0 group-hover:brightness-90 transition-all"
          loading="lazy"
        />
        <div className="min-w-0">
          <CategoryPill cat={cat} article={article} />
          <Link
            to={`/articles/${article.slug}`}
            className="mt-1 text-sm font-semibold text-navy-900 dark:text-white hover:text-gold-500 dark:hover:text-gold-400 line-clamp-2 leading-snug block transition-colors"
          >
            {article.title}
          </Link>
          <div className="flex items-center gap-2 mt-1 text-xs text-steel-400">
            <Clock className="w-3 h-3" />
            {article.readTime}m
          </div>
        </div>
      </article>
    )
  }

  if (variant === 'featured') {
    return (
      <article className="card group relative overflow-hidden flex flex-col h-full">
        <div className="relative overflow-hidden aspect-video">
          <img
            src={article.heroImage}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
          <div className="absolute top-3 left-3">
            <CategoryPill cat={cat} article={article} />
          </div>
          {article.featured && (
            <div className="absolute top-3 right-3 badge bg-gold-500 text-navy-900 text-xs">Featured</div>
          )}
        </div>
        <div className="p-5 flex flex-col flex-grow">
          <Link
            to={`/articles/${article.slug}`}
            className="font-bold text-navy-900 dark:text-white hover:text-gold-500 dark:hover:text-gold-400 line-clamp-2 leading-snug text-lg transition-colors"
          >
            {article.title}
          </Link>
          <p className="mt-2 text-steel-500 dark:text-steel-400 text-sm line-clamp-2 leading-relaxed">
            {article.excerpt}
          </p>
          <div className="mt-4 flex items-center gap-3 pt-4 border-t border-steel-100 dark:border-white/06">
            <img src={article.author.avatar} alt={article.author.name} className="w-7 h-7 rounded-full object-cover" />
            <div className="min-w-0">
              <div className="text-xs font-semibold text-navy-800 dark:text-steel-200 truncate">{article.author.name}</div>
              <div className="text-xs text-steel-400">Batch {article.author.batch}</div>
            </div>
            <div className="ml-auto flex items-center gap-3 text-xs text-steel-400">
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{article.readTime}m</span>
              <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{article.views.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </article>
    )
  }

  // default
  return (
    <article className="card group flex flex-col h-full overflow-hidden">
      <div className="relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
        <img
          src={article.heroImage}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 left-3">
          <CategoryPill cat={cat} article={article} />
        </div>
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <Link
          to={`/articles/${article.slug}`}
          className="font-bold text-navy-900 dark:text-white hover:text-gold-500 dark:hover:text-gold-400 line-clamp-2 leading-snug transition-colors"
        >
          {article.title}
        </Link>
        <p className="mt-2 text-steel-500 dark:text-steel-400 text-sm line-clamp-2 leading-relaxed flex-grow">
          {article.excerpt}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src={article.author.avatar} alt={article.author.name} className="w-6 h-6 rounded-full object-cover" />
            <span className="text-xs text-steel-500 dark:text-steel-400 truncate max-w-[120px]">{article.author.name}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-steel-400">
            <Clock className="w-3 h-3" />
            {article.readTime}m read
          </div>
        </div>
      </div>
    </article>
  )
}

function CategoryPill({ cat, article }: { cat?: Category; article: Article }) {
  const color = cat?.color || '#f59e0b'
  return (
    <span
      className="badge text-white text-xs"
      style={{ backgroundColor: color + 'cc' }}
    >
      {cat?.name || article.category}
    </span>
  )
}
