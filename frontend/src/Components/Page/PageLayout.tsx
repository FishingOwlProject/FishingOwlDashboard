import type { ReactNode } from 'react'
import { Box, Typography } from '@mui/material'

type PageLayoutProps = {
  title: string
  description?: string
  children: ReactNode
}

export default function PageLayout({ title, description, children }: PageLayoutProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, width: '100%' }}>
      <Box component="header" sx={{ mb: 2 }}>
        <Typography
          variant="h4"
          component="h1"
          sx={{
            fontWeight: 800,
            letterSpacing: '-0.2px',
            mb: 0.5,
            fontSize: { xs: '2.25rem', md: '4rem' },
          }}
        >
          {title}
        </Typography>

        {description && (
          <Typography color="textSecondary" sx={{ fontSize: '1rem' }}>
            {description}
          </Typography>
        )}
      </Box>

      {children}
    </Box>
  )
}
