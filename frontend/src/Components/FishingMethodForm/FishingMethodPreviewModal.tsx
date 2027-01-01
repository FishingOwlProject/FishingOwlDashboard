import { useState } from 'react'
import { Box, Button, Typography } from '@mui/material'

import PreviewModal from '../PreviewModal/PreviewModal'

import { usePrevieTheme } from '../../hooks/usePreviewTheme'
import type { PreviewLanguage } from '../../hooks/usePreviewLanguage'

import type { FishingEntityType } from '../../Pages/FishingMethod/FishingDataList/useFishingActions'
import type { FishingTranslationFormValues } from './fishingMethodFormTypes'

type FishingPreviewModalProps = {
  type: FishingEntityType
  values: Partial<Record<PreviewLanguage, FishingTranslationFormValues>>
  initialLanguage?: PreviewLanguage
  onClose: () => void
}

export default function FishingPreviewModal({
  type,
  values,
  initialLanguage = 'pl',
  onClose,
}: FishingPreviewModalProps) {
  const [language, setLanguage] =
    useState<PreviewLanguage>(initialLanguage)

  const { colors, themeMode, toggleTheme } = usePrevieTheme()

  const isMethod = type === 'method'

  const renderPreview = (code: PreviewLanguage) => {
    const title = values[code]?.title.trim()

    const content = values[code]?.content
      .replace(/\\+r\\+n|\\+n|\r\n?/g, '\n')
      .trim()

    const pl = code === 'pl'

    return (
      <>
        <Box
          key={code}
          sx={{
            backgroundColor: colors.background.app,
            color: colors.text.main,
            borderRadius: '28px',
            padding: '18px',
            maxWidth: 390,
            width: '100%',
            boxSizing: 'border-box',
            mx: 'auto',
            mt: 2,
            minHeight: 'min(420px, 55vh)',
            maxHeight: '55vh',
            overflowY: 'auto',
            overflowWrap: 'anywhere',
          }}
        >
          <Typography
            sx={{
              color: colors.text.main,
              fontSize: '24px',
              fontWeight: 800,
              mb: 3,
            }}
          >
            {isMethod
              ? pl
                ? 'Metody połowu'
                : 'Fishing methods'
              : pl
                ? 'Podmetody połowu'
                : 'Fishing techniques'}
          </Typography>

          <Box
            sx={{
              backgroundColor: colors.background.card,
              border: `1px solid ${colors.border.subtle}`,
              borderRadius: '20px',
              padding: '18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            <Typography
              sx={{
                color: colors.text.main,
                fontSize: '18px',
                fontWeight: 800,
                lineHeight: '24px',
                overflowWrap: 'anywhere',
              }}
            >
              {title || (pl ? 'Brak tytułu' : 'No title')}
            </Typography>

            <Typography
              sx={{
                color: colors.text.muted,
                fontSize: '15px',
                lineHeight: '23px',
                whiteSpace: 'pre-wrap',
                overflowWrap: 'anywhere',
              }}
            >
              {content || (pl ? 'Brak opisu' : 'No description')}
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            mt: 3,
          }}
        >
          <Button
            type="button"
            variant="contained"
            onClick={onClose}
          >
            Zamknij
          </Button>
        </Box>
      </>
    )
  }

  return (
    <PreviewModal
      open
      handleClose={onClose}
      maxWidth={520}
      headerText={
        isMethod
          ? 'Podgląd metody połowu'
          : 'Podgląd podmetody połowu'
      }
      bodyText="Podgląd treści w aplikacji mobilnej."
      previewLanguage={language}
      previewTheme={themeMode}
      togglePreviewTheme={toggleTheme}
      setLanguage={setLanguage}
      PlChildren={renderPreview('pl')}
      EnChildren={renderPreview('en')}
    />
  )
}