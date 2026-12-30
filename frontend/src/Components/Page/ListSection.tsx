import type { ReactNode } from 'react'
import { Box, CircularProgress, Pagination, Typography } from '@mui/material'
import type { PaginationState } from './usePagination'

type ListSectionProps = {
  heading: string
  pagination: PaginationState
  isLoading?: boolean
  emptyTitle: string
  children: ReactNode
}

export default function ListSection({
  heading,
  pagination,
  isLoading = false,
  emptyTitle,
  children,
}: ListSectionProps) {
  const { page, count, setPage, total, from, to } = pagination

  const renderContent = () => {
    if (isLoading) {
      return (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      )
    }

    if (total === 0) {
      return (
        <Box sx={{ py: 5, textAlign: 'center' }}>
          <Typography sx={{ fontWeight: 600, color: 'text.secondary' }}>
            {emptyTitle}
          </Typography>
          <Typography variant="body2" color="text.disabled" sx={{ mt: 0.5 }}>
            Zmień kryteria wyszukiwania lub wyczyść filtry.
          </Typography>
        </Box>
      )
    }

    return children
  }

  return (
    <Box component="section" sx={{ width: '100%' }}>
      <Typography variant="h6" component="h2" sx={{ pt: 2, fontWeight: 700, fontSize: '2rem' }}>
        {heading}
      </Typography>

      <Box sx={{ py: { xs: 2, sm: 3 }, display: 'flex', flexDirection: 'column', gap: 2, minHeight: 150 }}>
        {renderContent()}
      </Box>

      {!isLoading && total > 0 && (
        <Box
          sx={{
            py: 1.75,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 1.5,
          }}
        >
          <Typography variant="body2" color="text.secondary">
            Wyświetlono {from}–{to} z {total}
          </Typography>

          <Pagination
            count={count}
            page={page}
            onChange={(_, value) => setPage(value)}
            color="primary"
            shape="rounded"
          />
        </Box>
      )}
    </Box>
  )
}
