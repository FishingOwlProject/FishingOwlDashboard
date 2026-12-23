import { Box, List, ListItem, ListItemText, Typography } from "@mui/material"

type EditedProtectedCatchesCardContentProps = {
  content: string
}

const editContent = (content: string) => {
  return content
    .trim()
    .split(/\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .map((paragraph) => {
      if (paragraph.startsWith('•')) {
        return {
          type: 'bullet' as const,
          content: paragraph.replace(/^•\s*/, ''),
        }
      }

      if (/^\d+\./.test(paragraph)) {
        return {
          type: 'numbered' as const,
          content: paragraph,
        }
      }

      return {
        type: 'paragraph' as const,
        content: paragraph,
      }
    })
}

export default function EditedProtectedCatchesCardContent ({ 
  content 
}: EditedProtectedCatchesCardContentProps) {
  const paragraphs = editContent(content)

  return (
    <Box>
      {paragraphs.map((paragraph, index) => {
        if (paragraph.type === 'bullet') {
          return (
            <List key={index} disablePadding>
              <ListItem sx={{ display: 'list-item', listStyleType: 'disc', ml: 2, mb: 1 }}>
                <ListItemText primary={paragraph.content} />
              </ListItem>
            </List>
          )
        }

        if (paragraph.type === 'numbered') {
          return (
            <Typography
              key={index}
              component="p"
              sx={{ mb: 2, mt: 4 }}
            >
              {paragraph.content}
            </Typography>
          )
        }

        return (
          <Typography
            key={index}
            component="p"
            sx={{ mb: 1.5, lineHeight: 1.7 }}
          >
            {paragraph.content}
          </Typography>
        )
      })}
    </Box>
  )
}