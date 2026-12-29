import { Box, Button, Typography } from '@mui/material'

import PreviewModal from '../PreviewModal/PreviewModal'
import { usePrevieTheme } from '../../hooks/usePreviewTheme'
import {
  usePreviewLanguage,
  type PreviewLanguage,
} from '../../hooks/usePreviewLanguage'

import type { PreviewAppColors } from '../../types/PreviewAppColors'
import { normalizeNewlines } from './waterEtiquetteUtils'
import type { WaterEtiquetteFormValues } from './waterEtiquetteFormTypes'

type WaterEtiquettePreviewModalProps = {
  open: boolean
  handleClose: () => void
  values: WaterEtiquetteFormValues
}

function WaterEtiquettePreviewContent({
  language,
  colors,
  values,
}: {
  language: PreviewLanguage
  colors: PreviewAppColors
  values: WaterEtiquetteFormValues
}) {
  const waterEtiquette = values[language]
  const description = normalizeNewlines(waterEtiquette.description)

  return (
    <Box
      sx={{
        backgroundColor: colors.background.app,
        borderRadius: '28px',
        padding: '18px',
        maxWidth: 390,
        width: '100%',
        boxSizing: 'border-box',
        mx: 'auto',
        mt: 2,
        minHeight: 420,
        maxHeight: '55vh',
        overflowY: 'auto',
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
        {language === 'pl'
          ? 'Jak zachować się nad wodą'
          : 'Waterside Etiquette'}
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
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <Box
            sx={{
              width: 38,
              height: 38,
              flexShrink: 0,
              borderRadius: '13px',
              backgroundColor: colors.background.primarySoft,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Typography
              sx={{
                color: colors.primary,
                fontSize: '16px',
                fontWeight: 800,
              }}
            >
              1
            </Typography>
          </Box>

          <Typography
            sx={{
              flex: 1,
              color: colors.text.main,
              fontSize: '18px',
              fontWeight: 800,
              lineHeight: '24px',
              overflowWrap: 'anywhere',
            }}
          >
            {waterEtiquette.title.trim() ||
              (language === 'pl' ? 'Brak tytułu' : 'No title')}
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
          }}
        >
          {description.trim() ? (
            description.split('\n').map((line, index) =>
              line.trim() ? (
                <Typography
                  key={index}
                  sx={{
                    color: colors.text.muted,
                    fontSize: '15px',
                    lineHeight: '23px',
                    overflowWrap: 'anywhere',
                    whiteSpace: 'pre-wrap',
                  }}
                >
                  {line}
                </Typography>
              ) : (
                <Box key={index} sx={{ height: '8px' }} />
              ),
            )
          ) : (
            <Typography
              sx={{
                color: colors.text.muted,
                fontSize: '15px',
              }}
            >
              {language === 'pl'
                ? 'Brak opisu'
                : 'No description'}
            </Typography>
          )}
        </Box>
      </Box>
    </Box>
  )
}

export default function WaterEtiquettePreviewModal({
  open,
  handleClose,
  values,
}: WaterEtiquettePreviewModalProps) {
  const { colors, themeMode, toggleTheme } = usePrevieTheme()
  const { previewLanguage, setPreviewLanguage } = usePreviewLanguage()

  const renderPreview = (language: PreviewLanguage) => (
    <>
      <WaterEtiquettePreviewContent
        language={language}
        colors={colors}
        values={values}
      />

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          mt: 3,
        }}
      >
        <Button
          variant="contained"
          onClick={handleClose}
        >
          Zamknij
        </Button>
      </Box>
    </>
  )

  return (
    <PreviewModal
      open={open}
      handleClose={handleClose}
      maxWidth={520}
      headerText="Podgląd porady"
      bodyText="Tak będzie wyglądać porada w aplikacji mobilnej."
      previewLanguage={previewLanguage}
      previewTheme={themeMode}
      togglePreviewTheme={toggleTheme}
      setLanguage={setPreviewLanguage}
      PlChildren={renderPreview('pl')}
      EnChildren={renderPreview('en')}
    />
  )
}