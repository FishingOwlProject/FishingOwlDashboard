import type { ReactNode } from 'react'
import { Box } from '@mui/material'

type PageToolbarProps = {
  /** Main button, e.g. "Dodaj rybę". */
  action: ReactNode
  /** Optional content aligned to the right, e.g. <SearchField />. */
  children?: ReactNode
}

export default function PageToolbar({ action, children }: PageToolbarProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: { xs: 'stretch', sm: 'center' },
        flexDirection: { xs: 'column', sm: 'row' },
        gap: 4,
        mb: 1,
      }}
    >
      {action}
      {children && (
        <Box sx={{ ml: { sm: 'auto' }, width: { xs: '100%', sm: '35%' } }}>
          {children}
        </Box>
      )}
    </Box>
  )
}
