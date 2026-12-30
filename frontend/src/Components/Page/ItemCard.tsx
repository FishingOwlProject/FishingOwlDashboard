import type { ReactNode } from 'react'
import { Box, Divider, Paper, Typography } from '@mui/material'
import { colors } from './colors'

type ItemCardProps = {
  title: string
  subtitle?: string
  description?: string
  /** Small line under the description. */
  meta?: string
  actions: ReactNode
  /** Chips shown under the divider. */
  chips: ReactNode
  /** Any extra content, e.g. a preview button. */
  children?: ReactNode
}

export default function ItemCard({
  title,
  subtitle,
  description,
  meta,
  actions,
  chips,
  children,
}: ItemCardProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 1.75, sm: 2.25 },
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
        backgroundColor: 'inherit',
        backgroundImage: 'none',
        transition: 'all 0.2s ease',
        '&:hover': {
          borderColor: colors.accentBorder,
          backgroundColor: colors.surfaceHover,
          transform: 'translateY(-1px)',
        },
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 2 }}>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography
            variant="subtitle1"
            component="h3"
            sx={{ fontWeight: 700, overflowWrap: 'anywhere', mb: subtitle ? 0.25 : 1 }}
          >
            {title}
          </Typography>

          {subtitle && (
            <Typography variant="body2" sx={{ color: 'secondary.main', fontStyle: 'italic', mb: 1 }}>
              {subtitle}
            </Typography>
          )}

          {description && (
            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                lineHeight: 1.7,
                display: '-webkit-box',
                WebkitLineClamp: 3,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                overflowWrap: 'anywhere',
              }}
            >
              {description}
            </Typography>
          )}

          {meta && (
            <Typography variant="caption" sx={{ display: 'block', mt: 1, color: 'text.secondary' }}>
              {meta}
            </Typography>
          )}

          {children && <Box sx={{ mt: 1.5 }}>{children}</Box>}
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexShrink: 0 }}>{actions}</Box>
      </Box>

      <Divider sx={{ my: 1.5 }} />

      <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>{chips}</Box>
    </Paper>
  )
}
