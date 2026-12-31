import type { ReactNode } from 'react'
import { Box } from '@mui/material'

type PageToolbarProps = {
  action: ReactNode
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
      {children && (
        <Box sx={{ width: { xs: '100%', sm: '35%' } }}>
          {children}
        </Box>
      )}
      {action}

    </Box>
  )
}
