import { useParams, Link, useNavigate } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Clock, Eye, Calendar, Tag, ChevronRight, ArrowLeft, User } from 'lucide-react'
import SEO from '../components/SEO'
import ReadingProgressBar from '../components/ui/ReadingProgressBar'
import SocialShare from '../components/ui/SocialShare'
import CommentSection from '../components/ui/CommentSection'
import ArticleCard from '../components/ui/ArticleCard'
import articlesData from '../data/articles.json'
import categoriesData from '../data/categories.json'
import type { Article, Category } from '../types'
import { formatDate } from '../utils/formatDate'

const articles = articlesData as Article[]
const categories = categoriesData as Category[]

export default function ArticleDetail() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const article = articles.find(a => a.slug === slug)

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="text-center">
          <div className="text-6xl mb-4">📄</div>
          <h1 className="font-bold text-navy-900 dark:text-white text-2xl mb-2">Article not found</h1>
          <Link to="/articles" className="btn btn-primary mt-4">Browse Articles</Link>
        </div>
      </div>
    )
  }

  const cat = categories.find(c => c.id.toLowerCase() === article.category.toLowerCase())
  const related = articles.filter(a => a.id !== article.id && a.category === article.category).slice(0, 3)

  return (
    <>
      <ReadingProgressBar />
      <SEO title={article.title} description={article.excerpt} image={article.heroImage} />

      {/* Hero */}
      <div className="relative pt-16">
        <div className="w-full aspect-[21/9] max-h-[520px] overflow-hidden relative">
          <img src={article.heroImage} alt={article.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 max-w-4xl mx-auto px-4 pb-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-steel-300 mb-4">
            <Link to="/" className="hover:text-gold-400 transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-50" />
            <Link to="/articles" className="hover:text-gold-400 transition-colors">Articles</Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-50" />
            <span className="text-steel-400 truncate max-w-[200px]">{article.title}</span>
          </nav>

          <div className="flex flex-wrap gap-2 mb-3">
            <span className="badge text-white text-xs" style={{ backgroundColor: (cat?.color || '#f59e0b') + 'cc' }}>
              {cat?.name || article.category}
            </span>
            {article.tags.slice(0, 3).map(t => (
              <span key={t} className="badge bg-white/12 text-white text-xs">{t}</span>
            ))}
          </div>

          <h1 className="text-white font-bold text-2xl sm:text-3xl lg:text-4xl leading-tight max-w-3xl">
            {article.title}
          </h1>
        </div>
      </div>

      {/* Meta bar */}
      <div className="border-b border-steel-200 dark:border-white/08 bg-white/80 dark:bg-navy-950/80 backdrop-blur-sm sticky top-16 z-40">
        <div className="max-w-4xl mx-auto px-4 py-3 flex flex-wrap items-center gap-4 justify-between">
          <div className="flex items-center gap-4 flex-wrap text-sm text-steel-500 dark:text-steel-400">
            <div className="flex items-center gap-2">
              <img src={article.author.avatar} alt={article.author.name} className="w-6 h-6 rounded-full object-cover" />
              <span className="font-medium text-navy-900 dark:text-white">{article.author.name}</span>
            </div>
            <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{formatDate(article.publishedAt)}</span>
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{article.readTime} min read</span>
            <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" />{article.views.toLocaleString()} views</span>
          </div>
          <SocialShare title={article.title} />
        </div>
      </div>

      {/* Body */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-10">
          <article id="article-body">
            <div className="prose prose-lg dark:prose-invert max-w-none
              prose-h2:font-bold prose-h2:text-navy-900 dark:prose-h2:text-white prose-h2:border-b prose-h2:border-gold-400/30 prose-h2:pb-2 prose-h2:mb-4
              prose-h3:text-navy-800 dark:prose-h3:text-steel-200
              prose-a:text-gold-600 dark:prose-a:text-gold-400 prose-a:no-underline hover:prose-a:underline
              prose-strong:text-navy-900 dark:prose-strong:text-white
              prose-blockquote:border-gold-400 prose-blockquote:text-steel-500 dark:prose-blockquote:text-steel-400
              prose-code:text-teal-600 dark:prose-code:text-teal-400 prose-code:bg-steel-100 dark:prose-code:bg-white/06
            ">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{article.body}</ReactMarkdown>
            </div>

            {/* Tags */}
            <div className="mt-8 pt-6 border-t border-steel-200 dark:border-white/08">
              <div className="flex flex-wrap gap-2 items-center">
                <Tag className="w-4 h-4 text-steel-400" />
                {article.tags.map(t => (
                  <Link
                    key={t}
                    to={`/articles?tag=${encodeURIComponent(t)}`}
                    className="badge bg-steel-100 dark:bg-white/08 text-steel-600 dark:text-steel-300 hover:bg-gold-500/15 hover:text-gold-600 dark:hover:text-gold-400 transition-colors text-xs normal-case font-medium"
                  >
                    {t}
                  </Link>
                ))}
              </div>
            </div>

            {/* Author Bio */}
            <div className="mt-8 card p-5 flex gap-4">
              <img src={article.author.avatar} alt={article.author.name} className="w-16 h-16 rounded-xl object-cover flex-shrink-0 border-2 border-gold-400/30" />
              <div>
                <div className="font-bold text-navy-900 dark:text-white">{article.author.name}</div>
                <div className="text-gold-500 text-xs font-semibold mt-0.5">{article.author.dept} · Batch of {article.author.batch}</div>
                <p className="text-steel-500 dark:text-steel-400 text-sm mt-2 leading-relaxed">{article.author.bio}</p>
              </div>
            </div>

            {/* Comments */}
            <div className="mt-10">
              <CommentSection />
            </div>
          </article>

          {/* Sticky sidebar */}
          <aside className="space-y-6">
            <div className="card p-5 sticky top-32">
              <h3 className="font-bold text-navy-900 dark:text-white text-sm uppercase tracking-wider mb-4">Related Articles</h3>
              <div className="space-y-4">
                {related.length > 0 ? related.map(a => (
                  <ArticleCard key={a.id} article={a} categories={categories} variant="compact" />
                )) : (
                  <p className="text-steel-400 text-sm">No related articles yet.</p>
                )}
              </div>
              <div className="mt-5 pt-4 border-t border-steel-100 dark:border-white/06">
                <button
                  onClick={() => navigate(-1)}
                  id="article-back-btn"
                  className="flex items-center gap-1.5 text-sm text-steel-400 hover:text-navy-800 dark:hover:text-white transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" /> Back to Articles
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}
