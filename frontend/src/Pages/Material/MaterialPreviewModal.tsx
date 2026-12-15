import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined'
import ImageOutlinedIcon from '@mui/icons-material/ImageOutlined'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'
import PlayCircleOutlineIcon from '@mui/icons-material/PlayArrow'
import StarOutlineIcon from '@mui/icons-material/StarBorder'
import { Box, Button, Stack, Typography } from '@mui/material'
import { useEffect, useState } from 'react'

import BaseModal from '../../Components/Modal/BaseModal'
import { lightColors as colors } from '../../types/PreviewAppColors'

type MaterialType = 'pdf' | 'video' | 'image'

export function getMaterialType(file: File | null): MaterialType | null {
  const name = file?.name.toLowerCase() ?? ''

  if (name.endsWith('.pdf')) return 'pdf'
  if (name.endsWith('.mp4')) return 'video'
  if (/\.(jpe?g|png|webp)$/.test(name)) return 'image'

  return null
}

const labels = {
  pl: {
    pdf: 'Poradniki PDF',
    video: 'Filmy',
    image: 'Zdjęcie',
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
    image: 'Image',
    unknown: 'Select a material file',
    untitled: 'Material title',
    back: 'Education',
    open: 'Open material',
    beginner: 'Beginner',
    advanced: 'Advanced',
  },
}

export default function MaterialPreviewModal({
  data,
  onClose,
}: {
  data: FormData
  onClose: () => void
}) {
  const [language, setLanguage] = useState<'pl' | 'en'>('pl')
  const [view, setView] = useState<'card' | 'details'>('card')
  const [imageUrl, setImageUrl] = useState<string | null>(null)

  const copy = labels[language]
  const file = data.get('file')
  const thumbnail = data.get('thumbnail')
  const type = getMaterialType(file instanceof File ? file : null)
  const image = type === 'image' && file instanceof File
    ? file
    : thumbnail instanceof File && thumbnail.size > 0
      ? thumbnail
      : null

  useEffect(() => {
    if (!image) return

    const url = URL.createObjectURL(image)
    setImageUrl(url)

    return () => URL.revokeObjectURL(url)
  }, [image])

  const title = String(data.get(`title_${language}`) ?? '').trim() || copy.untitled
  const description = String(data.get(`description_${language}`) ?? '').trim()
  const level = data.get('level') === 'advanced' ? copy.advanced : copy.beginner
  const TypeIcon = type === 'pdf'
    ? DescriptionOutlinedIcon
    : type === 'video' ? PlayCircleOutlineIcon : ImageOutlinedIcon

  const isCard = view === 'card'

  const previewImage = (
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
      {imageUrl ? (
        <Box
          component="img"
          src={imageUrl}
          alt=""
          sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      ) : (
        <TypeIcon sx={{ fontSize: isCard ? 34 : 48 }} />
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
      <Stack direction="row" spacing={1} useFlexGap sx={{ mt: 2, flexWrap: 'wrap' }}>
        <Button
          aria-pressed={isCard}
          variant={isCard ? 'contained' : 'outlined'}
          onClick={() => setView('card')}
        >
          Karta
        </Button>
        <Button
          aria-pressed={!isCard}
          variant={!isCard ? 'contained' : 'outlined'}
          onClick={() => setView('details')}
        >
          Szczegóły
        </Button>
        <Button aria-pressed={language === 'pl'} onClick={() => setLanguage('pl')}>
          Polski
        </Button>
        <Button aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>
          Angielski
        </Button>
      </Stack>

      <Typography variant="body2" sx={{ mt: 1 }}>
        Poziom · {level}
      </Typography>

      <Box sx={{ mt: 2, p: 2, borderRadius: 2, bgcolor: colors.background.app }}>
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
            {previewImage}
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
              <Typography sx={{ color: colors.primary, fontSize: 12, fontWeight: 600 }}>
                {type ? copy[type] : copy.unknown}
              </Typography>
            </Stack>
          </Box>
        ) : (
          <Stack spacing={2.5}>
            <Button
              startIcon={<ChevronLeftIcon />}
              onClick={() => setView('card')}
              sx={{ alignSelf: 'flex-start', color: colors.primary, textTransform: 'none' }}
            >
              {copy.back}
            </Button>

            {previewImage}

            <Stack spacing={1}>
              <Stack direction="row" spacing={1.5} sx={{ justifyContent: 'space-between' }}>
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
                <StarOutlineIcon sx={{ color: colors.favorite, flexShrink: 0 }} />
              </Stack>

              {description && (
                <Typography sx={{ color: colors.text.muted, whiteSpace: 'pre-wrap' }}>
                  {description}
                </Typography>
              )}
            </Stack>

            {description && (
              <Typography sx={{ color: colors.text.main, whiteSpace: 'pre-wrap' }}>
                {description}
              </Typography>
            )}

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