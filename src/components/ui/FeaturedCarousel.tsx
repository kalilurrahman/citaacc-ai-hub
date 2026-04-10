import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Clock, Eye } from 'lucide-react'
import type { Article, Category } from '../../types'

interface FeaturedCarouselProps {
  articles: Article[]
  categories: Category[]
}

export default function FeaturedCarousel({ articles, categories }: FeaturedCarouselProps) {
  const [active, setActive] = useState(0)
  const featured = articles.filter(a => a.featured).slice(0, 3)

  useEffect(() => {
    if (featured.length <= 1) return
    const id = setInterval(() => {
      setActive(a => (a + 1) % featured.length)
    }, 5000)
    return () => clearInterval(id)
  }, [featured.length])

  if (!featured.length) return null

  const article = featured[active]
  const cat = categories.find(c => c.id.toLowerCase() === article.category.toLowerCase())

  return (
    <div className="relative rounded-2xl overflow-hidden shadow-card-hover" aria-label="Featured articles carousel">
      {/* Background image */}
      <div className="relative aspect-[16/7] min-h-[340px]">
        {featured.map((a, i) => (
          <div
            key={a.id}
            className={`absolute inset-0 transition-opacity duration-700 ${i === active ? 'opacity-100' : 'opacity-0'}`}
            aria-hidden={i !== active}
          >
            <img
              src={a.heroImage}
              alt={a.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/50 to-transparent" />
          </div>
        ))}

        {/* Content overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8 text-white">
          <div className="flex items-center gap-3 mb-3">
            <span
              className="badge text-white text-xs"
              style={{ backgroundColor: (cat?.color || '#f59e0b') + 'cc' }}
            >
              {cat?.name || article.category}
            </span>
            <span className="badge bg-gold-500/20 text-gold-400 border border-gold-500/30 text-xs">Featured</span>
          </div>
          <Link to={`/articles/${article.slug}`}>
            <h2 className="font-bold text-2xl lg:text-3xl leading-tight mb-2 hover:text-gold-300 transition-colors line-clamp-2">
              {article.title}
            </h2>
          </Link>
          <p className="text-steel-300 text-sm line-clamp-2 max-w-xl mb-4">{article.excerpt}</p>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <img src={article.author.avatar} alt={article.author.name} className="w-7 h-7 rounded-full object-cover border-2 border-gold-400" />
              <div>
                <div className="text-sm font-semibold">{article.author.name}</div>
                <div className="text-xs text-steel-400">Batch {article.author.batch}</div>
              </div>
            </div>
            <div className="flex items-center gap-3 text-xs text-steel-400 ml-auto">
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{article.readTime}m</span>
              <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{article.views.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Prev/Next */}
        {featured.length > 1 && (
          <>
            <button
              id="carousel-prev"
              onClick={() => setActive(a => (a - 1 + featured.length) % featured.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 flex items-center justify-center text-white transition-colors backdrop-blur-sm"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              id="carousel-next"
              onClick={() => setActive(a => (a + 1) % featured.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 flex items-center justify-center text-white transition-colors backdrop-blur-sm"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {/* Dots */}
      {featured.length > 1 && (
        <div className="absolute bottom-4 right-6 flex gap-1.5" role="tablist" aria-label="Carousel navigation">
          {featured.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`rounded-full transition-all duration-300 ${
                i === active ? 'w-6 h-2 bg-gold-400' : 'w-2 h-2 bg-white/40 hover:bg-white/70'
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
