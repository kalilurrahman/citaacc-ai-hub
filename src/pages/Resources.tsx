import { useState } from 'react'
import { ExternalLink, BookOpen, Wrench, FileText, Youtube, Users, ChevronDown, ChevronUp, Star } from 'lucide-react'
import SEO from '../components/SEO'
import resourcesData from '../data/resources.json'

const { courses, tools, papers, videos, communities } = resourcesData

const SECTIONS = [
  { id: 'courses',     label: 'Courses',      icon: BookOpen,  data: courses     },
  { id: 'tools',       label: 'Tools',        icon: Wrench,    data: tools       },
  { id: 'papers',      label: 'Papers',       icon: FileText,  data: papers      },
  { id: 'videos',      label: 'Videos',       icon: Youtube,   data: videos      },
  { id: 'communities', label: 'Communities',  icon: Users,     data: communities },
]

function Accordion({ section }: { section: typeof SECTIONS[0] }) {
  const [open, setOpen] = useState(true)
  const Icon = section.icon

  return (
    <div className="card overflow-hidden mb-4">
      <button
        id={`resource-section-${section.id}`}
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center gap-3 px-5 py-4 text-left hover:bg-steel-50 dark:hover:bg-white/04 transition-colors"
        aria-expanded={open}
      >
        <div className="w-8 h-8 rounded-lg bg-gold-500/12 flex items-center justify-center">
          <Icon className="w-4 h-4 text-gold-500" />
        </div>
        <span className="font-bold text-navy-900 dark:text-white">{section.label}</span>
        <span className="ml-2 badge bg-steel-100 dark:bg-white/08 text-steel-500 dark:text-steel-400 text-xs normal-case font-medium">{section.data.length}</span>
        <div className="ml-auto">
          {open ? <ChevronUp className="w-4 h-4 text-steel-400" /> : <ChevronDown className="w-4 h-4 text-steel-400" />}
        </div>
      </button>

      {open && (
        <div className="px-5 pb-5 border-t border-steel-100 dark:border-white/06 pt-4 space-y-4">
          {section.id === 'courses' && (courses as typeof courses).map(c => (
            <div key={c.id} className="flex gap-4 items-start">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-navy-900 dark:text-white text-sm">{c.title}</span>
                  {c.free && <span className="badge bg-teal-500/15 text-teal-600 dark:text-teal-400 text-xs">Free</span>}
                </div>
                <div className="text-xs text-steel-500 dark:text-steel-400 mt-0.5">{c.provider}{c.instructor ? ` · ${c.instructor}` : ''} · {c.duration}</div>
                <div className="flex flex-wrap gap-1 mt-1.5">
                  {c.tags.map(t => <span key={t} className="badge bg-steel-100 dark:bg-white/06 text-steel-500 dark:text-steel-400 text-xs normal-case">{t}</span>)}
                </div>
              </div>
              <a href={c.url} target="_blank" rel="noopener noreferrer" className="flex-shrink-0 flex items-center gap-1.5 btn btn-secondary text-xs px-3 py-1.5">
                <ExternalLink className="w-3 h-3" /> Visit
              </a>
            </div>
          ))}

          {section.id === 'tools' && (tools as typeof tools).map(t => (
            <div key={t.id} className="flex gap-4 items-start">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-navy-900 dark:text-white text-sm">{t.name}</span>
                  {t.free && <span className="badge bg-teal-500/15 text-teal-600 dark:text-teal-400 text-xs">Free</span>}
                  <span className="badge bg-steel-100 dark:bg-white/06 text-steel-500 text-xs normal-case">{t.category}</span>
                </div>
                <p className="text-xs text-steel-500 dark:text-steel-400 mt-1">{t.description}</p>
              </div>
              <a href={t.url} target="_blank" rel="noopener noreferrer" className="flex-shrink-0 btn btn-secondary text-xs px-3 py-1.5 flex items-center gap-1">
                <ExternalLink className="w-3 h-3" /> Open
              </a>
            </div>
          ))}

          {section.id === 'papers' && (papers as typeof papers).map(p => (
            <div key={p.id} className="border-l-2 border-gold-400/40 pl-4">
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="font-semibold text-navy-900 dark:text-white text-sm">{p.title}</span>
                <span className="text-xs text-steel-400">({p.year})</span>
              </div>
              <div className="text-xs text-steel-500 dark:text-steel-400 mt-0.5">{p.authors.join(', ')}</div>
              <p className="text-xs text-steel-500 dark:text-steel-400 mt-1 leading-relaxed">{p.abstract}</p>
              <div className="flex gap-2 mt-2 flex-wrap">
                {p.tags.map(t => <span key={t} className="badge bg-steel-100 dark:bg-white/06 text-steel-500 text-xs normal-case">{t}</span>)}
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="badge bg-gold-500/15 text-gold-600 dark:text-gold-400 text-xs normal-case hover:bg-gold-500/25 transition-colors">
                  arXiv ↗
                </a>
              </div>
            </div>
          ))}

          {section.id === 'videos' && (videos as typeof videos).map(v => (
            <div key={v.id} className="flex gap-4 items-start">
              <a
                href={`https://www.youtube.com/watch?v=${v.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 relative"
              >
                <img
                  src={`https://img.youtube.com/vi/${v.youtubeId}/mqdefault.jpg`}
                  alt={v.title}
                  className="w-32 h-20 object-cover rounded-lg hover:brightness-90 transition-all"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full bg-red-600/90 flex items-center justify-center">
                    <svg className="w-4 h-4 text-white ml-0.5" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                  </div>
                </div>
              </a>
              <div>
                <div className="font-semibold text-navy-900 dark:text-white text-sm leading-snug">{v.title}</div>
                <div className="text-xs text-steel-400 mt-0.5">{v.channel}</div>
                <p className="text-xs text-steel-500 dark:text-steel-400 mt-1 leading-relaxed">{v.description}</p>
                <div className="flex gap-1 mt-1.5 flex-wrap">
                  {v.tags.map(t => <span key={t} className="badge bg-steel-100 dark:bg-white/06 text-steel-500 text-xs normal-case">{t}</span>)}
                </div>
              </div>
            </div>
          ))}

          {section.id === 'communities' && (communities as typeof communities).map(c => (
            <div key={c.id} className="flex items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-navy-900 dark:text-white text-sm">{c.name}</span>
                  <span className="badge bg-steel-100 dark:bg-white/06 text-steel-500 text-xs normal-case">{c.platform}</span>
                </div>
                <p className="text-xs text-steel-500 dark:text-steel-400 mt-0.5">{c.description}</p>
                <div className="text-xs text-teal-600 dark:text-teal-400 font-semibold mt-0.5">{c.members} members</div>
              </div>
              <a href={c.url} target="_blank" rel="noopener noreferrer" className="flex-shrink-0 btn btn-secondary text-xs px-3 py-1.5 flex items-center gap-1">
                <ExternalLink className="w-3 h-3" /> Join
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Resources() {
  return (
    <>
      <SEO title="Resources" description="Curated AI courses, tools, research papers, video lectures, and communities for engineering professionals." />

      <div className="pt-24 pb-10 bg-gradient-to-b from-steel-50 dark:from-navy-950 to-transparent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-bold text-navy-900 dark:text-white text-3xl lg:text-4xl mb-3">Resource Library</h1>
          <p className="text-steel-500 dark:text-steel-400 max-w-2xl">
            Curated AI learning resources for every engineering discipline — courses, tools, research papers, video lectures, and communities, all vetted by CIT alumni.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {SECTIONS.map(s => <Accordion key={s.id} section={s} />)}
      </div>
    </>
  )
}
