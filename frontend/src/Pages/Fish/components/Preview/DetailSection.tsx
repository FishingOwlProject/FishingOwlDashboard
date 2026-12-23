import { useState } from 'react'

import ButtonBase from '@mui/material/ButtonBase'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

import ExpandMore from '@mui/icons-material/ExpandMore'
import ExpandLess from '@mui/icons-material/ExpandLess'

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
  const [expanded, setExpanded] = useState(false)

  const styles = getFishPreviewStyles(colors)

  const content = Array.isArray(children)
    ? children.filter(Boolean)
    : [children]

  return (
    <Box sx={styles.sectionCard}>
      <ButtonBase
        type="button"
        aria-expanded={expanded}
        onClick={() =>
          setExpanded((value) => !value)
        }
        sx={{
          ...styles.sectionHeader,
          width: '100%',
          textAlign: 'left',
        }}
      >
        <Box
          component="span"
          sx={styles.sectionIconContainer}
        >
          <Icon
            sx={{
              fontSize: 28,
              color: colors.primary,
            }}
          />
        </Box>

        <Typography
          component="span"
          sx={styles.sectionTitle}
        >
          {title}
        </Typography>

        {expanded ? <ExpandLess /> : <ExpandMore />}
      </ButtonBase>

      <Box
        hidden={!expanded}
        sx={{
          ...styles.sectionContent,
          display: expanded ? 'flex' : 'none',
        }}
      >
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