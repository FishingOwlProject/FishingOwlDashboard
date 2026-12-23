import { useState } from 'react'

import {
  Box,
  Button,
  Stack,
  Typography,
} from '@mui/material'

import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'

import {
  darkColors,
  lightColors,
} from '../../../../types/PreviewAppColors'

import BaseModal from '../../../../Components/Modal/BaseModal'

import {
  asFish,
  hasText,
  type FishFormValues,
  type FishLanguage,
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
  const [language, setLanguage] =
    useState<FishLanguage>('pl')

  const [darkMode, setDarkMode] = useState(false)

  const colors = darkMode ? darkColors : lightColors

  return (
    <BaseModal
      open={open}
      handleClose={handleClose}
      headerText="Podgląd ryby"
      bodyText="Tak będzie wyglądać strona ryby w aplikacji mobilnej."
    >
      <Stack
        direction="row"
        sx={{
          mt: 2,
          gap: 1,
          flexWrap: 'wrap',
        }}
      >
        <Button
          type="button"
          variant={
            language === 'pl'
              ? 'contained'
              : 'outlined'
          }
          aria-pressed={language === 'pl'}
          onClick={() => setLanguage('pl')}
        >
          Polski
        </Button>

        <Button
          type="button"
          variant={
            language === 'en'
              ? 'contained'
              : 'outlined'
          }
          aria-pressed={language === 'en'}
          onClick={() => setLanguage('en')}
        >
          Angielski
        </Button>

        <Button
          type="button"
          variant="outlined"
          onClick={() =>
            setDarkMode((previous) => !previous)
          }
        >
          {darkMode ? 'Jasny motyw' : 'Ciemny motyw'}
        </Button>
      </Stack>

      {open && (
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
      )}
    </BaseModal>
  )
}