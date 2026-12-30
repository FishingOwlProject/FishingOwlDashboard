import { Chip } from '@mui/material'

type StatusChipProps = {
  label: string
  /** Theme colour path, e.g. "success.main". */
  color?: string
}

export default function StatusChip({ label, color = 'text.secondary' }: StatusChipProps) {
  return (
    <Chip
      size="small"
      variant="outlined"
      label={label}
      sx={{ maxWidth: '100%', fontWeight: 600, color, borderColor: color }}
    />
  )
}
