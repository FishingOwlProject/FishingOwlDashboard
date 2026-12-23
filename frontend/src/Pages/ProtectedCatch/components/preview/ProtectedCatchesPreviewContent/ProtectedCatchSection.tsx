
import { Box, Typography } from '@mui/material'
import type { ProtectedCatchApiResponse } from '../../../../../api/protectedCatch/ProtectedCatchApiResponse'
import EditedContent from './EditedContent'

type ProtectedCatchSectionProps = {
  section: ProtectedCatchApiResponse
  textColor: string
}

export default function ProtectedCatchSection({
  section,
  textColor,
}: ProtectedCatchSectionProps) {
  return (
    <Box
      sx={{
        mb: 8,
        '&:last-child': {
          mb: 0,
        },
      }}
    >
      <Typography
        component="h2"
        sx={{
          fontWeight: 700,
          fontSize: 24,
          pb: 1.5,
          color: textColor,
          lineHeight: 1.3,
        }}
      >
        {section.sectionTitle}
      </Typography>

      <EditedContent
        content={section.sectionContent}
        textColor={textColor}
      />
    </Box>
  )
}
