import { useState } from 'react'
import { Plus, Pencil, Trash2, Eye, Check, X } from 'lucide-react'
import SEO from '../../components/SEO'
import articlesData from '../../data/articles.json'
import type { Article } from '../../types'
import { formatDateShort } from '../../utils/formatDate'
import categoriesData from '../../data/categories.json'
import type { Category } from '../../types'

const initArticles = articlesData as Article[]
const categories = categoriesData as Category[]

export default function ArticleManager() {
  const [articles, setArticles] = useState(initArticles)
  const [editId, setEditId] = useState<string | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  const handleDelete = (id: string) => {
    setArticles(a => a.filter(x => x.id !== id))
    setDeleteConfirm(null)
  }

  return (
    <>
      <SEO title="Article Manager — Admin" />
      <div className="p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-bold text-navy-900 dark:text-white text-2xl">Article Manager</h1>
            <p className="text-steel-500 text-sm mt-1">{articles.length} articles in the database</p>
          </div>
          <button
            id="admin-new-article-btn"
            className="btn btn-primary px-5 py-2.5 rounded-xl"
          >
            <Plus className="w-4 h-4" /> New Article
          </button>
        </div>

        <div className="card bg-white dark:bg-navy-900 overflow-hidden">
          <div className="table-responsive">
            <table className="w-full" aria-label="Articles table">
              <thead>
                <tr className="border-b border-steel-100 dark:border-white/06">
                  {['Title', 'Category', 'Author', 'Published', 'Views', 'Actions'].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-steel-500 dark:text-steel-400 uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-steel-100 dark:divide-white/04">
                {articles.map(a => {
                  const cat = categories.find(c => c.id.toLowerCase() === a.category.toLowerCase())
                  return (
                    <tr key={a.id} className="hover:bg-steel-50 dark:hover:bg-white/02 transition-colors">
                      <td className="px-4 py-3">
                        <div className="font-semibold text-navy-900 dark:text-white text-sm line-clamp-1 max-w-[320px]">{a.title}</div>
                        <div className="text-xs text-steel-400 mt-0.5">{a.slug}</div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="badge text-white text-xs" style={{ backgroundColor: (cat?.color || '#64748b') + 'cc' }}>
                          {cat?.name || a.category}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <img src={a.author.avatar} alt={a.author.name} className="w-6 h-6 rounded-full object-cover" />
                          <span className="text-sm text-navy-900 dark:text-steel-200 truncate max-w-[120px]">{a.author.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-steel-500 dark:text-steel-400 whitespace-nowrap">
                        {formatDateShort(a.publishedAt)}
                      </td>
                      <td className="px-4 py-3 text-sm text-steel-500 dark:text-steel-400">
                        {a.views.toLocaleString()}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <a
                            href={`/articles/${a.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-steel-400 hover:text-teal-500 hover:bg-teal-500/10 transition-colors"
                            aria-label="Preview"
                          >
                            <Eye className="w-4 h-4" />
                          </a>
                          <button
                            id={`admin-edit-${a.id}`}
                            onClick={() => setEditId(a.id)}
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-steel-400 hover:text-navy-700 dark:hover:text-gold-400 hover:bg-gold-500/10 transition-colors"
                            aria-label="Edit"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          {deleteConfirm === a.id ? (
                            <div className="flex items-center gap-1">
                              <button onClick={() => handleDelete(a.id)} className="w-7 h-7 rounded-lg flex items-center justify-center text-green-500 hover:bg-green-500/10">
                                <Check className="w-4 h-4" />
                              </button>
                              <button onClick={() => setDeleteConfirm(null)} className="w-7 h-7 rounded-lg flex items-center justify-center text-red-500 hover:bg-red-500/10">
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          ) : (
                            <button
                              id={`admin-delete-${a.id}`}
                              onClick={() => setDeleteConfirm(a.id)}
                              className="w-8 h-8 rounded-lg flex items-center justify-center text-steel-400 hover:text-red-500 hover:bg-red-500/10 transition-colors"
                              aria-label="Delete"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}
