
import { Box, IconButton, Tooltip } from '@mui/material'
import { LightMode, DarkMode } from '@mui/icons-material'
import type { Language } from '../../../../../hooks/useLanguage'
import type { ThemeMode } from './utils/getPreviewTheme'

type PreviewHeaderProps = {
  themeMode: ThemeMode
  language: Language
  buttonBackground: string
  buttonHover: string
  textColor: string
  borderColor: string
  onToggleTheme: () => void
}

export default function PreviewHeader({
  themeMode,
  language,
  buttonBackground,
  buttonHover,
  textColor,
  borderColor,
  onToggleTheme,
}: PreviewHeaderProps) {
  const isDark = themeMode === 'dark'

  const tooltip = isDark
    ? language === 'pl'
      ? 'Włącz jasny motyw'
      : 'Switch to light mode'
    : language === 'pl'
      ? 'Włącz ciemny motyw'
      : 'Switch to dark mode'

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        p: 2,
        borderBottom: `1px solid ${borderColor}`,
      }}
    >
      <Tooltip title={tooltip}>
        <IconButton
          onClick={onToggleTheme}
          aria-label={tooltip}
          sx={{
            backgroundColor: buttonBackground,
            color: textColor,
            '&:hover': {
              backgroundColor: buttonHover,
            },
          }}
        >
          {isDark ? <LightMode /> : <DarkMode />}
        </IconButton>
      </Tooltip>
    </Box>
  )
}
