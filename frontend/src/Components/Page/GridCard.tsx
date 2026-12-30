import type { ReactNode } from 'react'
import { Box, Paper, Typography } from '@mui/material'
import { colors } from './colors'
import TagList from './TagList'

type GridCardProps = {
  title: string
  /** Top-left content, e.g. a <StatusChip />. */
  status?: ReactNode
  /** Top-right icon buttons. */
  actions?: ReactNode
  tags?: string[]
  /** Pinned to the bottom of the card. */
  children?: ReactNode
}

export default function GridCard({ title, status, actions, tags = [], children }: GridCardProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        height: '37ch',
        minWidth: 0,
        boxSizing: 'border-box',
        p: 3,
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
        backgroundColor: 'inherit',
        backgroundImage: 'none',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        transition: 'all 0.2s ease',
        '&:hover': {
          borderColor: colors.accentBorder,
          backgroundColor: colors.surfaceHover,
          transform: 'translateY(-1px)',
        },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
        <Box sx={{ flex: 1, minWidth: 0 }}>{status}</Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexShrink: 0 }}>{actions}</Box>
      </Box>

      <Typography
        variant="h5"
        component="h2"
        sx={{
          fontWeight: 600,
          fontSize: { xs: 22, md: 26 },
          overflowWrap: 'anywhere',
          display: '-webkit-box',
          WebkitBoxOrient: 'vertical',
          WebkitLineClamp: 3,
          overflow: 'hidden',
          flexShrink: 0,
        }}
      >
        {title}
      </Typography>

      {/* Takes the free space; extra tag rows are clipped instead of pushing the button out. */}
      <Box sx={{ flex: 1, minHeight: 0, overflow: 'hidden', mt: 2 }}>
        <TagList tags={tags} />
      </Box>

      {children && <Box sx={{ mt: 2 }}>{children}</Box>}
    </Paper>
  )
}
