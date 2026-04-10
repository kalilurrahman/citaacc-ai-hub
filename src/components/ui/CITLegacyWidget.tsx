import { useEffect, useState } from 'react'
import { GraduationCap, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react'
import alumniData from '../../data/alumni.json'
import type { Alumni } from '../../types'

const alumni = alumniData as Alumni[]

export default function CITLegacyWidget() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setActive(a => (a + 1) % alumni.length)
    }, 4500)
    return () => clearInterval(id)
  }, [])

  const a = alumni[active]

  return (
    <div className="card overflow-hidden">
      <div className="bg-gradient-to-br from-navy-800 to-navy-900 p-5 text-white">
        <div className="flex items-center gap-2 mb-4">
          <GraduationCap className="w-4 h-4 text-gold-400" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">CIT Legacy</h3>
          <div className="ml-auto text-xs text-steel-400">{active + 1} / {alumni.length}</div>
        </div>

        <div className="flex gap-4 items-start">
          <img
            src={a.avatar}
            alt={a.name}
            className="w-14 h-14 rounded-xl object-cover border-2 border-gold-400/40 flex-shrink-0"
          />
          <div className="min-w-0">
            <div className="font-bold text-base leading-tight">{a.name}</div>
            <div className="text-gold-400 text-xs font-medium mt-0.5">{a.role}</div>
            <div className="text-steel-400 text-xs mt-1">{a.dept} · Batch of {a.batch}</div>
          </div>
        </div>

        <p className="mt-4 text-steel-300 text-sm leading-relaxed line-clamp-3">{a.bio}</p>

        <div className="flex items-center gap-2 mt-4">
          <button
            id="legacy-prev-btn"
            onClick={() => setActive(a => (a - 1 + alumni.length) % alumni.length)}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/08 hover:bg-white/14 text-steel-300 text-xs font-medium transition-colors"
            aria-label="Previous alumni"
          >
            <ChevronLeft className="w-3.5 h-3.5" /> Prev
          </button>
          <a
            href={a.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-900 text-xs font-bold transition-colors"
          >
            <ExternalLink className="w-3 h-3" /> Profile
          </a>
          <button
            id="legacy-next-btn"
            onClick={() => setActive(a => (a + 1) % alumni.length)}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/08 hover:bg-white/14 text-steel-300 text-xs font-medium transition-colors"
            aria-label="Next alumni"
          >
            Next <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Indicator dots */}
      <div className="flex justify-center gap-1.5 py-3 bg-navy-900/50 border-t border-white/06">
        {alumni.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`rounded-full transition-all duration-300 ${
              i === active ? 'w-5 h-1.5 bg-gold-400' : 'w-1.5 h-1.5 bg-white/25 hover:bg-white/50'
            }`}
            aria-label={`Alumni ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
