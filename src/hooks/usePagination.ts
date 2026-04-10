import { useState, useCallback } from 'react'

interface PaginationResult<T> {
  page: number
  perPage: number
  totalPages: number
  items: T[]
  nextPage: () => void
  prevPage: () => void
  goToPage: (n: number) => void
  hasNext: boolean
  hasPrev: boolean
}

export function usePagination<T>(data: T[], perPage = 9): PaginationResult<T> {
  const [page, setPage] = useState(1)
  const totalPages = Math.max(1, Math.ceil(data.length / perPage))
  const items = data.slice((page - 1) * perPage, page * perPage)

  const nextPage = useCallback(() => setPage(p => Math.min(p + 1, totalPages)), [totalPages])
  const prevPage = useCallback(() => setPage(p => Math.max(p - 1, 1)), [])
  const goToPage = useCallback((n: number) => setPage(Math.max(1, Math.min(n, totalPages))), [totalPages])

  return {
    page,
    perPage,
    totalPages,
    items,
    nextPage,
    prevPage,
    goToPage,
    hasNext: page < totalPages,
    hasPrev: page > 1,
  }
}
