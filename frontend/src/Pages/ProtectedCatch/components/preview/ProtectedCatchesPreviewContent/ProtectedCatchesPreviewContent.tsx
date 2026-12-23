import { Box, Typography } from '@mui/material'
import type { ProtectedCatchApiResponse } from '../../../../../api/protectedCatch/ProtectedCatchApiResponse'
import type { Language } from '../../../../../hooks/useLanguage'
import PreviewHeader from './PreviewHeader'
import ProtectedCatchSection from './ProtectedCatchSection'
import type { PreviewAppColors, ThemeMode } from '../../../../../types/PreviewAppColors'


type ProtectedCatchesPreviewContentProps = {
  protectedCatches: ProtectedCatchApiResponse[]
  language: Language
  colors: PreviewAppColors
  toggleTheme: () => void
  themeMode: ThemeMode
}

export default function ProtectedCatchesPreviewContent({
  protectedCatches,
  language,
  colors,
  themeMode,
  toggleTheme
}: ProtectedCatchesPreviewContentProps) {
  

  return (
    <Box
      sx={{
        minHeight: '100%',
        backgroundColor: colors.background.app,
        color: colors.text,
        transition: 'background-color 0.25s ease, color 0.25s ease',
        borderRadius: 2,
        overflow: 'hidden',
        mt: 4,
        border: 'none'
      }}
    >
      <PreviewHeader
        themeMode={themeMode}
        language={language}
        buttonBackground={colors.background.app}
        buttonHover={colors.primary}
        textColor={colors.text.main}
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
              color: colors.text.muted,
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
                textColor={colors.text.main}
              />
            : null
          ))
        )}
      </Box>
    </Box>
  )
}
