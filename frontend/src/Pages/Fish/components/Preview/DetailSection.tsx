
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import type { SvgIconComponent } from '@mui/icons-material'

import { getFishPreviewStyles } from './previewStyles'
import type { PreviewAppColors } from '../../../../types/PreviewAppColors'

type DetailSectionProps = {
  title: string
  children: string | string[]
  icon: SvgIconComponent
  colors: PreviewAppColors
}

export default function DetailSection({
  title,
  children,
  icon: Icon,
  colors,
}: DetailSectionProps) {
  const styles = getFishPreviewStyles(colors)

  const content = Array.isArray(children)
    ? children.filter(Boolean)
    : [children]

  return (
    <Box sx={styles.sectionCard}>
      <Box sx={styles.sectionHeader}>
        <Box sx={styles.sectionIconContainer}>
          <Icon sx={{ fontSize: 28, color: colors.primary }} />
        </Box>

        <Typography sx={styles.sectionTitle}>
          {title}
        </Typography>
      </Box>

      <Box sx={styles.sectionContent}>
        {content.map((paragraph, index) => (
          <Typography
            key={index}
            sx={styles.description}
          >
            {paragraph}
          </Typography>
        ))}
      </Box>
    </Box>
  )
}
