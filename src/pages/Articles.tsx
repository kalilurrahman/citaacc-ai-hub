import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, Search, ChevronLeft, ChevronRight } from 'lucide-react'
import SEO from '../components/SEO'
import ArticleCard from '../components/ui/ArticleCard'
import Sidebar from '../components/layout/Sidebar'
import articlesData from '../data/articles.json'
import categoriesData from '../data/categories.json'
import type { Article, Category } from '../types'

const articles = articlesData as Article[]
const categories = categoriesData as Category[]
const PER_PAGE = 6

export default function Articles() {
  const [params, setParams] = useSearchParams()
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState<'newest' | 'popular' | 'longest'>('newest')

  const activeCategory = params.get('category') || 'all'
  const activeTag = params.get('tag') || ''

  const filtered = useMemo(() => {
    let list = [...articles]
    if (activeCategory !== 'all') list = list.filter(a => a.category.toLowerCase() === activeCategory)
    if (activeTag) list = list.filter(a => a.tags.some(t => t.toLowerCase() === activeTag.toLowerCase()))
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(a =>
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.author.name.toLowerCase().includes(q) ||
        a.tags.some(t => t.toLowerCase().includes(q))
      )
    }
    if (sortBy === 'newest')  list.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    if (sortBy === 'popular') list.sort((a, b) => b.views - a.views)
    if (sortBy === 'longest') list.sort((a, b) => b.readTime - a.readTime)
    return list
  }, [activeCategory, activeTag, search, sortBy])

  const [page, setPage] = useState(1)
  const totalPages = Math.ceil(filtered.length / PER_PAGE)
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const setCategory = (id: string) => {
    setPage(1)
    if (id === 'all') { params.delete('category'); setParams(params) }
    else { params.set('category', id); setParams(params) }
  }

  return (
    <>
      <SEO title="Articles" description="Browse all AI articles from CIT Coimbatore alumni across engineering disciplines." />

      <div className="pt-20 pb-12 bg-gradient-to-b from-steel-50 dark:from-navy-950 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="font-bold text-navy-900 dark:text-white text-3xl lg:text-4xl mb-3">All Articles</h1>
            <p className="text-steel-500 dark:text-steel-400">
              {articles.length} in-depth articles on AI across engineering from CIT alumni worldwide.
            </p>
          </div>

          {/* Filters */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-steel-400" />
              <input
                id="articles-search"
                type="search"
                value={search}
                onChange={e => { setSearch(e.target.value); setPage(1) }}
                placeholder="Search articles, authors, tags…"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-steel-200 dark:border-white/12 bg-white dark:bg-navy-900 text-sm text-navy-900 dark:text-white placeholder-steel-400 focus:outline-none focus:border-gold-500 transition-colors"
              />
            </div>
            <select
              id="articles-sort"
              value={sortBy}
              onChange={e => setSortBy(e.target.value as typeof sortBy)}
              className="px-4 py-2.5 rounded-xl border border-steel-200 dark:border-white/12 bg-white dark:bg-navy-900 text-sm text-navy-900 dark:text-white focus:outline-none focus:border-gold-500 cursor-pointer"
            >
              <option value="newest">Newest First</option>
              <option value="popular">Most Popular</option>
              <option value="longest">Longest Read</option>
            </select>
          </div>

          {/* Category pills */}
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              id="articles-cat-all"
              onClick={() => setCategory('all')}
              className={`badge cursor-pointer transition-all ${activeCategory === 'all' ? 'bg-navy-800 text-white' : 'bg-steel-100 dark:bg-white/08 text-steel-600 dark:text-steel-300 hover:bg-steel-200 dark:hover:bg-white/14'}`}
            >All</button>
            {categories.map(cat => (
              <button
                key={cat.id}
                id={`articles-cat-${cat.id}`}
                onClick={() => setCategory(cat.id)}
                className={`badge cursor-pointer transition-all ${activeCategory === cat.id ? 'text-white' : 'bg-steel-100 dark:bg-white/08 text-steel-600 dark:text-steel-300'}`}
                style={activeCategory === cat.id ? { backgroundColor: cat.color } : {}}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex items-center justify-between mb-6">
          <p className="text-steel-500 dark:text-steel-400 text-sm">
            {filtered.length} article{filtered.length !== 1 ? 's' : ''}
            {activeTag && <span> tagged <strong className="text-navy-800 dark:text-white">"{activeTag}"</strong></span>}
          </p>
          {active  && (
            <button onClick={() => { params.delete('tag'); setParams(params) }} className="text-xs text-steel-400 hover:text-red-400 transition-colors">
              Clear tag filter ×
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">
          <main>
            {paged.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {paged.map(a => <ArticleCard key={a.id} article={a} categories={categories} />)}
              </div>
            ) : (
              <div className="text-center py-20 text-steel-400">
                <Search className="w-10 h-10 mx-auto mb-3 opacity-40" />
                <p>No articles found. Try a different search or category.</p>
              </div>
            )}

            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-10">
                <button
                  id="articles-prev-page"
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="btn btn-ghost w-9 h-9 p-0 rounded-lg disabled:opacity-40"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                  <button
                    key={n}
                    id={`articles-page-${n}`}
                    onClick={() => setPage(n)}
                    className={`w-9 h-9 rounded-lg text-sm font-semibold transition-colors ${n === page ? 'bg-navy-800 text-white' : 'btn btn-ghost'}`}
                  >
                    {n}
                  </button>
                ))}
                <button
                  id="articles-next-page"
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="btn btn-ghost w-9 h-9 p-0 rounded-lg disabled:opacity-40"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </main>

          <Sidebar articles={articles} />
        </div>
      </div>
    </>
  )
}
