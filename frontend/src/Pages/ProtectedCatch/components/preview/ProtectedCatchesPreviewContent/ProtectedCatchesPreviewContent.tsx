
import { useState } from 'react'
import { Box, Typography } from '@mui/material'

import type { ProtectedCatchApiResponse } from '../../../../../api/protectedCatch/ProtectedCatchApiResponse'
import { type PreviewAppColors, darkColors, lightColors } from '../../../../../types/PreviewAppColors'
import type { Language } from '../../../../../hooks/useLanguage'
import { getPreviewTheme, type ThemeMode } from './utils/getPreviewTheme'
import PreviewHeader from './PreviewHeader'
import ProtectedCatchSection from './ProtectedCatchSection'


type ProtectedCatchesPreviewContentProps = {
  protectedCatches: ProtectedCatchApiResponse[]
  language: Language
}

export default function ProtectedCatchesPreviewContent({
  protectedCatches,
  language,
}: ProtectedCatchesPreviewContentProps) {
  
  const [themeMode, setThemeMode] = useState<ThemeMode>('light')

const colors: PreviewAppColors =
  themeMode === 'light' ? lightColors : darkColors

  const theme = getPreviewTheme(themeMode, colors)

  const toggleTheme = () => {
    setThemeMode((previous) =>
      previous === 'light' ? 'dark' : 'light',
    )
  }

  return (
    <Box
      sx={{
        minHeight: '100%',
        backgroundColor: theme.background,
        color: theme.text,
        transition: 'background-color 0.25s ease, color 0.25s ease',
        borderRadius: 2,
        overflow: 'hidden',
        mt: 4
      }}
    >
      <PreviewHeader
        themeMode={themeMode}
        language={language}
        buttonBackground={theme.buttonBackground}
        buttonHover={theme.buttonHover}
        textColor={theme.text}
        borderColor={theme.border}
        onToggleTheme={toggleTheme}
      />

      <Box
        sx={{
          maxWidth: 1000,
          width: '100%',
          mx: 'auto',
          px: { xs: 2, sm: 3, md: 4 },
          py: 4,
          boxSizing: 'border-box',
        }}
      >
        {protectedCatches.length === 0 ? (
          <Typography
            sx={{
              color: theme.muted,
              fontSize: 16,
              textAlign: 'center',
              py: 6,
            }}
          >
            {language === 'pl'
              ? 'Brak dostępnych informacji.'
              : 'No information available.'}
          </Typography>
        ) : (
          protectedCatches.map((section) => (
            section.isPublished
            ?
              <ProtectedCatchSection
                key={section.id}
                section={section}
                textColor={theme.text}
              />
            : null
          ))
        )}
      </Box>
    </Box>
  )
}
