import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, PenLine, Sparkles, Brain } from 'lucide-react'
import SEO from '../components/SEO'
import ParticleBackground from '../components/ui/ParticleBackground'
import FeaturedCarousel from '../components/ui/FeaturedCarousel'
import ArticleCard from '../components/ui/ArticleCard'
import AIImpactMeter from '../components/ui/AIImpactMeter'
import CITLegacyWidget from '../components/ui/CITLegacyWidget'
import NewsletterBand from '../components/ui/NewsletterBand'
import SubmitArticleModal from '../components/ui/SubmitArticleModal'
import articlesData from '../data/articles.json'
import categoriesData from '../data/categories.json'
import type { Article, Category } from '../types'

const articles = articlesData as Article[]
const categories = categoriesData as Category[]

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [submitOpen, setSubmitOpen] = useState(false)

  const filtered = activeCategory === 'all'
    ? articles
    : articles.filter(a => a.category.toLowerCase() === activeCategory)

  return (
    <>
      <SEO title="Home" description="The official AI knowledge hub for CIT Coimbatore alumni. AI insights across Civil, ECE, EEE, CSE, Mech, and Chemical engineering." />

      {/* Hero */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center gradient-bg-hero text-white overflow-hidden pt-16"
        aria-label="Hero section"
      >
        <ParticleBackground />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/15 border border-gold-500/25 mb-6 animate-fade-in">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span className="text-gold-300 text-xs font-semibold uppercase tracking-wider">CIT Chennai Chapter · AI Knowledge Hub</span>
            </div>

            <h1 className="font-bold leading-tight mb-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              Where{' '}
              <span className="text-gold-400">CIT Engineers</span>
              <br />
              Explore Artificial
              <br />
              Intelligence
            </h1>

            <p className="text-steel-300 text-lg lg:text-xl max-w-2xl mb-8 leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
              Curated AI insights, research, and resources — written by CIT Coimbatore alumni across every engineering discipline. From smart grids to protein folding, we bridge domain expertise and machine intelligence.
            </p>

            <div className="flex flex-wrap gap-4 animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <Link
                id="hero-explore-btn"
                to="/articles"
                className="btn btn-primary px-6 py-3 text-base rounded-xl"
              >
                Explore Articles <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                id="hero-submit-btn"
                onClick={() => setSubmitOpen(true)}
                className="btn btn-secondary px-6 py-3 text-base rounded-xl !text-white !border-white/40 hover:!bg-white/12"
              >
                <PenLine className="w-4 h-4" /> Submit Article
              </button>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-8 mt-12 animate-fade-in" style={{ animationDelay: '0.5s' }}>
              {[
                { n: '6+', label: 'In-depth Articles' },
                { n: '12', label: 'Engineering Categories' },
                { n: '3.2K', label: 'Newsletter Subscribers' },
                { n: '68+', label: 'Years of CIT Excellence' },
              ].map(s => (
                <div key={s.label}>
                  <div className="text-2xl font-black text-gold-400">{s.n}</div>
                  <div className="text-xs text-steel-400 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Decorative orbs */}
        <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-teal-500/10 blur-3xl pointer-events-none animate-pulse-slow" />
        <div className="absolute bottom-10 left-1/3 w-64 h-64 rounded-full bg-gold-500/08 blur-3xl pointer-events-none" />
      </section>

      {/* Featured Carousel */}
      <section id="featured" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" aria-label="Featured articles">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-bold text-navy-900 dark:text-white text-2xl">Featured Articles</h2>
            <p className="text-steel-500 dark:text-steel-400 text-sm mt-1">Hand-picked insights from our editorial team</p>
          </div>
          <Link to="/articles" className="btn btn-ghost text-sm text-navy-700 dark:text-steel-300">View All →</Link>
        </div>
        <FeaturedCarousel articles={articles} categories={categories} />
      </section>

      {/* Category Filter Strip */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4" aria-label="Filter by category">
        <div className="flex flex-wrap gap-2">
          <button
            id="cat-filter-all"
            onClick={() => setActiveCategory('all')}
            className={`badge cursor-pointer transition-all ${
              activeCategory === 'all'
                ? 'bg-navy-800 text-white'
                : 'bg-steel-100 dark:bg-white/08 text-steel-600 dark:text-steel-300 hover:bg-steel-200 dark:hover:bg-white/14'
            }`}
          >
            All
          </button>
          {categories.filter(c => c.count > 0).map(cat => (
            <button
              key={cat.id}
              id={`cat-filter-${cat.id}`}
              onClick={() => setActiveCategory(cat.id)}
              className={`badge cursor-pointer transition-all ${
                activeCategory === cat.id
                  ? 'text-white'
                  : 'bg-steel-100 dark:bg-white/08 text-steel-600 dark:text-steel-300 hover:opacity-80'
              }`}
              style={activeCategory === cat.id ? { backgroundColor: cat.color } : {}}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </section>

      {/* Article Grid */}
      <section id="latest-articles" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" aria-label="Latest articles">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-bold text-navy-900 dark:text-white text-2xl">
            {activeCategory === 'all' ? 'Latest Articles' : categories.find(c => c.id === activeCategory)?.name + ' Articles'}
          </h2>
        </div>
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(a => (
              <ArticleCard key={a.id} article={a} categories={categories} variant="featured" />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-steel-500 dark:text-steel-400">
            No articles in this category yet. <Link to="/articles" className="text-gold-500 hover:underline">Browse all</Link>
          </div>
        )}
        <div className="text-center mt-8">
          <Link to="/articles" id="home-viewall-btn" className="btn btn-secondary px-8 py-3 rounded-xl">
            View All Articles <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* AI Impact Meter */}
      <section id="ai-impact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AIImpactMeter />
      </section>

      {/* CIT Legacy + Newsletter */}
      <section id="community" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <h2 className="font-bold text-navy-900 dark:text-white text-xl mb-4">CIT Legacy</h2>
            <CITLegacyWidget />
          </div>
          <div className="lg:col-span-2 flex flex-col justify-center">
            <NewsletterBand />
          </div>
        </div>
      </section>

      {/* Floating CTA */}
      <div className="floating-cta">
        <button
          id="floating-submit-btn"
          onClick={() => setSubmitOpen(true)}
          className="flex items-center gap-2 px-5 py-3 rounded-full bg-gold-500 hover:bg-gold-400 text-navy-900 font-bold shadow-glow-gold text-sm transition-all hover:scale-105"
          aria-label="Submit an article"
        >
          <PenLine className="w-4 h-4" />
          <span className="hidden sm:inline">Submit Article</span>
        </button>
      </div>

      <SubmitArticleModal open={submitOpen} onClose={() => setSubmitOpen(false)} />
    </>
  )
}
