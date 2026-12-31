import type { ReactNode } from 'react'
import { Box, Typography } from '@mui/material'
import { cardSx, inputsSx } from './formStyles'

type FormSectionProps = {
  title: string
  description?: string
  /** Content on the right side of the heading, e.g. a chip. */
  aside?: ReactNode
  children: ReactNode
}

export default function FormSection({ title, description, aside, children }: FormSectionProps) {
  return (
    <Box component="section" sx={{ ...cardSx, ...inputsSx, p: { xs: 2, sm: 2.5 } }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 2, mb: 2.5 }}>
        <Box>
          <Typography variant="h6" component="h2" sx={{ fontWeight: 700 }}>
            {title}
          </Typography>

          {description && (
            <Typography variant="body2" color="text.secondary">
              {description}
            </Typography>
          )}
        </Box>

        {aside}
      </Box>

      {children}
    </Box>
  )
}
