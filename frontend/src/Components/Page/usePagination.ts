import { useState } from 'react'

export function usePagination<T>(items: T[], pageSize = 5) {
  const [requestedPage, setPage] = useState(1)

  const count = Math.max(1, Math.ceil(items.length / pageSize))
  // Stays valid when filtering or deleting makes the list shorter.
  const page = Math.min(requestedPage, count)
  const start = (page - 1) * pageSize

  return {
    page,
    count,
    setPage,
    total: items.length,
    from: items.length === 0 ? 0 : start + 1,
    to: Math.min(start + pageSize, items.length),
    visibleItems: items.slice(start, start + pageSize),
  }
}

export type PaginationState = Omit<ReturnType<typeof usePagination>, 'visibleItems'>
