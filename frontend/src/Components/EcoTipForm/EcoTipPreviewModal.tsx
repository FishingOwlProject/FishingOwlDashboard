import { useState } from 'react'
import { Box, Button, Typography } from '@mui/material'

import BaseModal from '../Modal/BaseModal'
import type { EcoTipFormValues } from './ecoTipFormTypes'
import { normalizeNewlines } from './ecoTipUtils'

type EcoTipPreviewModalProps = {
  open: boolean
  handleClose: () => void
  values: EcoTipFormValues
}

const lightColors = {
  background: '#f0f4f8',
  card: '#ffffff',
  primarySoft: '#e7f4fb',
  border: '#d9e2ec',
  title: '#1a365d',
  description: '#627d98',
  primary: '#0e87cc',
}

const darkColors = {
  background: '#10202d',
  card: '#172d3d',
  primarySoft: '#153d58',
  border: '#3b5a6e',
  title: '#edf6fb',
  description: '#b1c4d2',
  primary: '#3ca9e8',
}

export default function EcoTipPreviewModal({
  open,
  handleClose,
  values,
}: EcoTipPreviewModalProps) {
  const [language, setLanguage] = useState<'pl' | 'en'>('pl')
  const [darkMode, setDarkMode] = useState(false)

  const colors = darkMode ? darkColors : lightColors
  const ecoTip = values[language]

  const description = normalizeNewlines(ecoTip.description)

  return (
    <BaseModal
      open={open}
      handleClose={handleClose}
      headerText="Podgląd w aplikacji mobilnej"
      bodyText=""
      maxWidth={520}
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          gap: 1,
          mb: 2,
        }}
      >
        <Button
          variant={language === 'pl' ? 'contained' : 'outlined'}
          onClick={() => setLanguage('pl')}
        >
          PL
        </Button>

        <Button
          variant={language === 'en' ? 'contained' : 'outlined'}
          onClick={() => setLanguage('en')}
        >
          EN
        </Button>

        <Button
          variant="outlined"
          onClick={() => setDarkMode((previous) => !previous)}
        >
          {darkMode ? 'Jasny motyw' : 'Ciemny motyw'}
        </Button>
      </Box>

      <Box
        sx={{
          backgroundColor: colors.background,
          borderRadius: '28px',
          padding: '18px',
          maxWidth: 390,
          width: '100%',
          boxSizing: 'border-box',
          mx: 'auto',
          minHeight: 420,
          maxHeight: '55vh',
          overflowY: 'auto',
        }}
      >
        <Typography
          sx={{
            color: colors.title,
            fontSize: '24px',
            fontWeight: 800,
            mb: 3,
          }}
        >
          {language === 'pl'
            ? 'Porady ekologiczne'
            : 'Eco tips'}
        </Typography>

        <Box
          sx={{
            backgroundColor: colors.card,
            border: `1px solid ${colors.border}`,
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
                backgroundColor: colors.primarySoft,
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
                color: colors.title,
                fontSize: '18px',
                fontWeight: 800,
                lineHeight: '24px',
                overflowWrap: 'anywhere',
              }}
            >
              {ecoTip.title.trim() ||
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
                      color: colors.description,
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
                )
              )
            ) : (
              <Typography
                sx={{
                  color: colors.description,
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
    </BaseModal>
  )
}