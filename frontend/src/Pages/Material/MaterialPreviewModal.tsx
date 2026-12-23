import { useState } from 'react'

import { Box, Button, Stack, Typography } from '@mui/material'

import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined'
import PlayArrowIcon from '@mui/icons-material/PlayArrow'
import StarOutlineIcon from '@mui/icons-material/StarBorder'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'

import BaseModal from '../../Components/Modal/BaseModal'

import { lightColors, darkColors } from '../../types/PreviewAppColors'

import type { MaterialType } from '../../Api/material/materialFiles'

export function getMaterialType(
  file: File | null,
): MaterialType | null {
  const name = file?.name.toLowerCase() ?? ''

  if (name.endsWith('.pdf')) return 'pdf'
  if (name.endsWith('.mp4')) return 'video'

  return null
}

const labels = {
  pl: {
    pdf: 'Poradniki PDF',
    video: 'Filmy',
    unknown: 'Wybierz plik materiału',
    untitled: 'Tytuł materiału',
    back: 'Edukacja',
    open: 'Otwórz materiał',
    beginner: 'Początkujący',
    advanced: 'Zaawansowany',
  },
  en: {
    pdf: 'PDF guides',
    video: 'Videos',
    unknown: 'Select a material file',
    untitled: 'Material title',
    back: 'Education',
    open: 'Open material',
    beginner: 'Beginner',
    advanced: 'Advanced',
  },
}

type MaterialPreviewModalProps = {
  data: FormData
  onClose: () => void
  existingType?: MaterialType
}

export default function MaterialPreviewModal({
  data,
  onClose,
  existingType,
}: MaterialPreviewModalProps) {
  const [language, setLanguage] =
    useState<'pl' | 'en'>('pl')

  const [view, setView] =
    useState<'card' | 'details'>('card')

  const [darkMode, setDarkMode] = useState(false)

  const colors = darkMode ? darkColors : lightColors

  const copy = labels[language]

  const file = data.get('file')

  const type =
    file instanceof File && file.name
      ? getMaterialType(file)
      : existingType ?? null

  const title =
    String(
      data.get(`title_${language}`) ?? '',
    ).trim() || copy.untitled

  const description = String(
    data.get(`description_${language}`) ?? '',
  ).trim()

  const level =
    data.get('level') === 'advanced'
      ? copy.advanced
      : copy.beginner

  const TypeIcon =
    type === 'video'
      ? PlayArrowIcon
      : DescriptionOutlinedIcon

  const isCard = view === 'card'

  const previewIcon = (
    <Box
      sx={{
        aspectRatio: isCard ? 1.35 : 1.65,
        display: 'grid',
        placeItems: 'center',
        bgcolor: colors.background.primarySoft,
        color: colors.primary,
        overflow: 'hidden',
        borderRadius: isCard ? 0 : '8px',
      }}
    >
      {type ? (
        <TypeIcon
          sx={{ fontSize: isCard ? 34 : 48 }}
        />
      ) : (
        <Typography sx={{ p: 2 }}>
          {copy.unknown}
        </Typography>
      )}
    </Box>
  )

  return (
    <BaseModal
      open
      handleClose={onClose}
      headerText="Podgląd materiału"
      bodyText="Sprawdź wygląd materiału przed zapisaniem."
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
          variant={isCard ? 'contained' : 'outlined'}
          onClick={() => setView('card')}
        >
          Karta
        </Button>

        <Button
          type="button"
          variant={!isCard ? 'contained' : 'outlined'}
          onClick={() => setView('details')}
        >
          Szczegóły
        </Button>
      </Stack>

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

      <Typography variant="body2" sx={{ mt: 1 }}>
        Poziom · {level}
      </Typography>

      <Box
        sx={{
          mt: 2,
          p: 2,
          borderRadius: 2,
          bgcolor: colors.background.app,
          color: colors.text.main,
        }}
      >
        {isCard ? (
          <Box
            sx={{
              width: 'calc((100% - 26px) / 2)',
              minWidth: 130,
              bgcolor: colors.background.card,
              border: `1px solid ${colors.border.card}`,
              borderRadius: '8px',
              overflow: 'hidden',
            }}
          >
            {previewIcon}

            <Stack spacing={1} sx={{ p: 1.5 }}>
              <Typography
                sx={{
                  color: colors.text.main,
                  fontSize: 16,
                  lineHeight: '21px',
                  fontWeight: 600,
                  overflowWrap: 'anywhere',
                  display: '-webkit-box',
                  WebkitBoxOrient: 'vertical',
                  WebkitLineClamp: 2,
                  overflow: 'hidden',
                }}
              >
                {title}
              </Typography>

              <Typography
                sx={{
                  color: colors.primary,
                  fontSize: 12,
                  fontWeight: 600,
                }}
              >
                {type ? copy[type] : copy.unknown}
              </Typography>
            </Stack>
          </Box>
        ) : (
          <Stack spacing={2.5}>
            <Button
              type="button"
              startIcon={<ChevronLeftIcon />}
              onClick={() => setView('card')}
              sx={{
                alignSelf: 'flex-start',
                color: colors.primary,
                textTransform: 'none',
              }}
            >
              {copy.back}
            </Button>

            {previewIcon}

            <Stack spacing={1}>
              <Stack
                direction="row"
                spacing={1.5}
                sx={{ justifyContent: 'space-between' }}
              >
                <Typography
                  sx={{
                    minWidth: 0,
                    overflowWrap: 'anywhere',
                    color: colors.text.main,
                    fontSize: 28,
                    fontWeight: 700,
                  }}
                >
                  {title}
                </Typography>

                <StarOutlineIcon
                  sx={{
                    color: colors.favorite,
                    flexShrink: 0,
                  }}
                />
              </Stack>

              {description && (
                <Typography
                  sx={{
                    color: colors.text.main,
                    whiteSpace: 'pre-wrap',
                    overflowWrap: 'anywhere',
                  }}
                >
                  {description}
                </Typography>
              )}
            </Stack>

            {type && (
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 1,
                  p: 1.75,
                  borderRadius: '8px',
                  bgcolor: colors.primary,
                  color: colors.text.onPrimary,
                  fontWeight: 600,
                }}
              >
                <OpenInNewIcon fontSize="small" />
                {copy.open}
              </Box>
            )}
          </Stack>
        )}
      </Box>
    </BaseModal>
  )
}