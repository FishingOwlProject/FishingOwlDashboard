
import { useMemo } from 'react'
import { Box, Typography } from '@mui/material'
import { editContent } from './utils/editContent'

type EditedContentProps = {
  content: string
  textColor: string
}

export default function EditedContent({
  content,
  textColor,
}: EditedContentProps) {
  const paragraphs = useMemo(
    () => editContent(content),
    [content],
  )

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
      {paragraphs.map((paragraph, index) => {
        const isBullet = paragraph.startsWith('•')
        const isNumbered = /^\d+\./.test(paragraph)

        if (isBullet) {
          return (
            <Box
              key={index}
              sx={{
                display: 'flex',
                alignItems: 'flex-start',
                pl: 1,
                gap: 1.5,
              }}
            >
              <Box
                sx={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  backgroundColor: textColor,
                  mt: '9px',
                  flexShrink: 0,
                }}
              />

              <Typography
                sx={{
                  fontSize: 16,
                  lineHeight: 1.5,
                  color: textColor,
                }}
              >
                {paragraph.replace(/^•\s*/, '')}
              </Typography>
            </Box>
          )
        }

        return (
          <Typography
            key={index}
            sx={{
              fontSize: 16,
              lineHeight: 1.5,
              color: textColor,
              fontWeight: isNumbered ? 600 : 400,
              mt: isNumbered ? 1 : 0,
            }}
          >
            {paragraph}
          </Typography>
        )
      })}
    </Box>
  )
}
