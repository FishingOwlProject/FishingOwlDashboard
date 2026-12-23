
import { Box } from '@mui/material'
import type { Language } from '../../../../../hooks/useLanguage'
import type { ThemeMode } from '../../../../../types/PreviewAppColors'

type PreviewHeaderProps = {
  themeMode: ThemeMode
  language: Language
  buttonBackground: string
  buttonHover: string
  textColor: string
  onToggleTheme: () => void
}

export default function PreviewHeader({
}: PreviewHeaderProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        p: 2,
      }}
    >
    </Box>
  )
}
