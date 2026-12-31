import type { ReactNode } from 'react'

import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import type { SvgIconComponent } from '@mui/icons-material'

import AccountTreeIcon from '@mui/icons-material/AccountTreeOutlined'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ErrorIcon from '@mui/icons-material/ErrorOutlineOutlined'
import InfoIcon from '@mui/icons-material/InfoOutlined'
import LeafIcon from '@mui/icons-material/EnergySavingsLeafOutlined'
import FishIcon from '@mui/icons-material/SetMealOutlined'
import ShieldIcon from '@mui/icons-material/VerifiedUserOutlined'
import StarIcon from '@mui/icons-material/StarBorder'
import WaterIcon from '@mui/icons-material/WaterDropOutlined'

import { getFishPreviewStyles } from './previewStyles'
import { useCreateFishPreviewImageUrl } from './useCreateFishPreviewImageUrl'

import type { Fish } from '../../../../Api/fish/fishSchema'
import type { PreviewAppColors } from '../../../../types/PreviewAppColors'
import type { Language } from '../../../../hooks/useLanguage'

type FishPreviewContentProps = {
  fish: Fish
  colors: PreviewAppColors
  language: Language
}

export default function FishPreviewContent({
  fish,
  colors,
  language,
}: FishPreviewContentProps) {
  const imageUrl = useCreateFishPreviewImageUrl(fish)
  const styles = getFishPreviewStyles(colors)

  const t = (en: string, pl: string) => (language === 'en' ? en : pl)

  const statusColor = fish.isInvasive ? colors.danger : colors.primary
  const StatusIcon = fish.isInvasive ? ErrorIcon : LeafIcon

  const protectionRows = [
    {
      label: t('Minimum protection length', 'Minimalny wymiar ochronny'),
      value: fish.minProtectionLength,
    },
    {
      label: t('Maximum protection length', 'Maksymalny wymiar ochronny'),
      value: fish.maxProtectionLength,
    },
  ].filter((row) => row.value !== null)

  const section = (
    title: string,
    Icon: SvgIconComponent,
    children: ReactNode,
  ) => (
    <Box sx={styles.section}>
      <Box sx={styles.sectionHeading}>
        <Icon sx={{ fontSize: 20, color: colors.primary }} />
        <Typography sx={styles.sectionTitle}>{title}</Typography>
      </Box>
      {children}
    </Box>
  )

  const paragraph = (value: string) => (
    <Typography sx={styles.description}>{value}</Typography>
  )

  return (
    <Box sx={styles.screen}>
      <Box sx={styles.heroContainer}>
        {imageUrl ? (
          <Box
            component="img"
            src={imageUrl}
            alt={fish.name}
            sx={styles.heroImage}
          />
        ) : (
          <Box sx={styles.imagePlaceholder}>
            <FishIcon sx={{ fontSize: 58 }} />
          </Box>
        )}

        <Box sx={styles.imageOverlay} />

        <Box sx={styles.backButton}>
          <ChevronLeftIcon sx={{ fontSize: 22 }} />
          {t('Back', 'Wstecz')}
        </Box>

        <Box sx={styles.heroText}>
          <Typography sx={styles.fishName}>{fish.name}</Typography>
          <Typography sx={styles.latinName}>{fish.latinName}</Typography>
        </Box>

        <Box sx={styles.favoriteButton}>
          <StarIcon sx={{ fontSize: 27 }} />
        </Box>
      </Box>

      <Box sx={styles.detailsContent}>
        <Box sx={styles.card}>
          <Box sx={styles.statusRow}>
            <StatusIcon sx={{ fontSize: 21, color: statusColor }} />
            <Typography sx={{ ...styles.statusText, color: statusColor }}>
              {fish.isInvasive
                ? t('Invasive species', 'Gatunek inwazyjny')
                : t('Native species', 'Gatunek rodzimy')}
            </Typography>
          </Box>

          <Box sx={styles.divider} />
          {section(t('Family', 'Rodzina'), AccountTreeIcon, paragraph(fish.family))}

          <Box sx={styles.divider} />
          {section(t('Description', 'Opis'), InfoIcon, paragraph(fish.description))}

          <Box sx={styles.divider} />
          {section(t('Habitat', 'Siedlisko'), WaterIcon, paragraph(fish.habitatType))}

          <Box sx={styles.divider} />
          {section(
            t('Protection in Poland', 'Ochrona w Polsce'),
            ShieldIcon,
            protectionRows.length > 0 ? (
              <Box sx={styles.protectionValues}>
                {protectionRows.map((row) => (
                  <Box key={row.label} sx={styles.protectionRow}>
                    <Typography sx={styles.protectionLabel}>
                      {row.label}
                    </Typography>
                    <Typography sx={styles.protectionValue}>
                      {row.value} cm
                    </Typography>
                  </Box>
                ))}
              </Box>
            ) : (
              paragraph(t('None', 'Brak'))
            ),
          )}
        </Box>
      </Box>
    </Box>
  )
}