
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

import StarIcon from '@mui/icons-material/Star'
import FishIcon from '@mui/icons-material/SetMeal'
import HandIcon from '@mui/icons-material/BackHand'
import ShieldIcon from '@mui/icons-material/VerifiedUser'

import DetailSection from './DetailSection'
import { getFishPreviewStyles } from './previewStyles'
import type { Fish } from '../../../../api/fish/fishSchema'
import type { PreviewAppColors } from '../../../../types/PreviewAppColors'
import type { Language } from '../../../../hooks/useLanguage'
import { useCreateFishPreviewImageUrl } from './useCreateFishPreviewImageUrl'

type FishPreviewContentProps = {
  fish: Fish
  colors: PreviewAppColors
  language: Language
}

export default function FishPreviewContent({
  fish,
  colors,
  language
}: FishPreviewContentProps) {
  const image_url =useCreateFishPreviewImageUrl(fish)

  const styles = getFishPreviewStyles(colors)

  const minUnit = fish?.minProtectionLength === 0  || fish?.minProtectionLength === null && language == 'en'
    ? 'None'
    : fish?.minProtectionLength == 0 && language == 'pl'
      ? 'Brak'
      : `${fish.minProtectionLength} cm`
  
  const maxUnit = fish?.maxProtectionLength == 0 || fish.maxProtectionLength === null && language == 'en'
    ? 'None'
    : fish?.maxProtectionLength == 0 && language == 'pl'
      ? 'Brak'
      : `${fish.maxProtectionLength} cm`

  const minProtectionLength = language == 'en' 
    ? `Minimum protection length: ${minUnit}`
    : `Minimalny wymiar ochronny: ${minUnit}`

  const maxProtectionLength = language == 'en'
    ? `Maximum protection length: ${maxUnit}`
    : `Maksymalny wymiar ochronny: ${maxUnit}`

  return (
    <Box sx={styles.screen}>
      <Box sx={styles.heroImageContainer}>
        <Box
          component="img"
          src={image_url}
          alt="Fish"
          sx={styles.heroImage}
        />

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
            { 
              language == 'en'
              ? 'Description'
              : 'Opis' 
            }
          </Typography>

          <Typography sx={styles.description}>
            {fish.description}
          </Typography>
        </Box>

        <Box sx={styles.infoBlock}>
          <Typography sx={styles.infoTitle}>
            { 
              language == 'en'
              ? 'Occurence'
              : 'Występowania' 
            }
          </Typography>

          <Typography sx={styles.description}>
            {fish.feedingPlaces}
          </Typography>
        </Box>

        <Box sx={styles.infoBlock}>
          <Typography sx={styles.infoTitle}>
            { 
              language == 'en'
              ? 'Appearance'
              : 'Wygląd' 
            }
          </Typography>

          <Typography sx={styles.description}>
            {fish.appearance}
          </Typography>
        </Box>
      </Box>

      <DetailSection
        title= { 
          language == 'en'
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
          language == 'en'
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
          language == 'en'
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
