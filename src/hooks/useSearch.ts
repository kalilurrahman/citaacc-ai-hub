import Fuse from 'fuse.js'
import { useMemo, useState } from 'react'
import type { Article } from '../types'

export function useSearch(articles: Article[]) {
  const [query, setQuery] = useState('')

  const fuse = useMemo(
    () =>
      new Fuse(articles, {
        keys: ['title', 'excerpt', 'body', 'tags', 'author.name', 'category'],
        threshold: 0.35,
        includeScore: true,
      }),
    [articles]
  )

  const results = useMemo(() => {
    if (!query.trim()) return articles
    return fuse.search(query).map(r => r.item)
  }, [fuse, query, articles])

  return { query, setQuery, results }
}
