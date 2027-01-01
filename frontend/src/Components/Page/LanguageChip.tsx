import { Chip } from '@mui/material'

export default function LanguageChip({ language }: { language: string }) {
  return (
    <Chip
      size="small"
      variant="outlined"
      label={language.toUpperCase()}
      sx={{ fontWeight: 700, color: 'secondary.main', borderColor: 'secondary.main' }}
    />
  )
}
