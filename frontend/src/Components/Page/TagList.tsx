import { Box, Chip } from '@mui/material'

type TagListProps = {
  tags: string[]
  /** Tags above this number are summed up as "+N". */
  max?: number
}

const tagSx = {
  maxWidth: '100%',
  height: 22,
  borderRadius: 1,
  fontSize: '0.75rem',
  fontWeight: 600,
  color: 'secondary.main',
  backgroundColor: 'rgba(73, 190, 255, 0.12)',
} as const

export default function TagList({ tags, max = 4 }: TagListProps) {
  if (tags.length === 0) {
    return null
  }

  const hidden = tags.slice(max)

  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
      {tags.slice(0, max).map((tag) => (
        <Chip key={tag} size="small" label={tag} sx={tagSx} />
      ))}

      {hidden.length > 0 && (
        <Chip size="small" label={`+${hidden.length}`} title={hidden.join(', ')} sx={tagSx} />
      )}
    </Box>
  )
}
