import { Box, Button, Typography } from '@mui/material'

import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'

import PreviewModal from '../../../../Components/PreviewModal/PreviewModal'
import { usePrevieTheme } from '../../../../hooks/usePreviewTheme'
import {
  usePreviewLanguage,
  type PreviewLanguage,
} from '../../../../hooks/usePreviewLanguage'

import {
  asFish,
  hasText,
  type FishFormValues,
} from '../../../../Components/FishForm/fishFormTypes'

import FishPreviewContent from './FishPreviewContent'

type FishPreviewModalProps = {
  open: boolean
  handleClose: () => void
  values: FishFormValues
}

export default function FishPreviewModal({
  open,
  handleClose,
  values,
}: FishPreviewModalProps) {
  const { colors, themeMode, toggleTheme } = usePrevieTheme()
  const { previewLanguage, setPreviewLanguage } = usePreviewLanguage()

  const renderPreview = (language: PreviewLanguage) => (
    <Box
      sx={{
        mt: 2,
        borderRadius: 2,
        bgcolor: colors.background.app,
        color: colors.text.main,
      }}
    >
      <Button
        type="button"
        onClick={handleClose}
        startIcon={<ChevronLeftIcon />}
        sx={{
          color: colors.primary,
          textTransform: 'none',
          ml: 1,
          mt: 1,
        }}
      >
        {language === 'pl' ? 'Wróć' : 'Back'}
      </Button>

      {hasText(values[language]) ? (
        <FishPreviewContent
          key={language}
          fish={asFish(values, language)}
          language={language}
          colors={colors}
        />
      ) : (
        <Typography
          sx={{
            p: 2,
            color: colors.text.muted,
          }}
        >
          {language === 'pl'
            ? 'Uzupełnij polską wersję.'
            : 'Enter the English translation.'}
        </Typography>
      )}
    </Box>
  )

  return (
    <PreviewModal
      open={open}
      handleClose={handleClose}
      headerText="Podgląd ryby"
      bodyText="Tak będzie wyglądać strona ryby w aplikacji mobilnej."
      previewLanguage={previewLanguage}
      previewTheme={themeMode}
      togglePreviewTheme={toggleTheme}
      setLanguage={setPreviewLanguage}
      PlChildren={renderPreview('pl')}
      EnChildren={renderPreview('en')}
    />
  )
}