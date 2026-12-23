import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

import StarIcon from '@mui/icons-material/StarBorder'
import FishIcon from '@mui/icons-material/SetMeal'
import HandIcon from '@mui/icons-material/BackHand'
import ShieldIcon from '@mui/icons-material/VerifiedUser'

import DetailSection from './DetailSection'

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

  const lengthLabel = (length: number | null) =>
    length
      ? `${length} cm`
      : language === 'pl'
        ? 'Brak'
        : 'None'

  const minUnit = lengthLabel(fish.minProtectionLength)
  const maxUnit = lengthLabel(fish.maxProtectionLength)

  const minProtectionLength =
    language === 'en'
      ? `Minimum protection length: ${minUnit}`
      : `Minimalny wymiar ochronny: ${minUnit}`

  const maxProtectionLength =
    language === 'en'
      ? `Maximum protection length: ${maxUnit}`
      : `Maksymalny wymiar ochronny: ${maxUnit}`

  return (
    <Box sx={styles.screen}>
      <Box sx={styles.heroImageContainer}>
        {imageUrl && (
          <Box
            component="img"
            src={imageUrl}
            alt={fish.name}
            sx={styles.heroImage}
          />
        )}

        <Box sx={styles.imageOverlay} />

        <Typography sx={styles.fishName}>
          {fish.name}
        </Typography>

        <Box sx={styles.favoriteButton}>
          <StarIcon sx={{ fontSize: 34 }} />
        </Box>
      </Box>

      <Box sx={styles.mainCard}>
        <Box sx={styles.infoBlock}>
          <Typography sx={styles.infoTitle}>
            {language === 'en'
              ? 'Description'
              : 'Opis'}
          </Typography>

          <Typography sx={styles.description}>
            {fish.description}
          </Typography>
        </Box>

        <Box sx={styles.infoBlock}>
          <Typography sx={styles.infoTitle}>
            {language === 'en'
              ? 'Occurrence'
              : 'Występowanie'}
          </Typography>

          <Typography sx={styles.description}>
            {fish.feedingPlaces}
          </Typography>
        </Box>

        <Box sx={styles.infoBlock}>
          <Typography sx={styles.infoTitle}>
            {language === 'en'
              ? 'Appearance'
              : 'Wygląd'}
          </Typography>

          <Typography sx={styles.description}>
            {fish.appearance}
          </Typography>
        </Box>
      </Box>

      <DetailSection
        title={
          language === 'en'
            ? 'Preferences'
            : 'Preferencje'
        }
        icon={FishIcon}
        colors={colors}
      >
        {fish.preferences}
      </DetailSection>

      <DetailSection
        title={
          language === 'en'
            ? 'Handling'
            : 'Obchodzenie się'
        }
        icon={HandIcon}
        colors={colors}
      >
        {fish.handling}
      </DetailSection>

      <DetailSection
        title={
          language === 'en'
            ? 'Protection in Poland'
            : 'Ochrona w Polsce'
        }
        icon={ShieldIcon}
        colors={colors}
      >
        {[
          minProtectionLength,
          maxProtectionLength,
        ]}
      </DetailSection>
    </Box>
  )
}