import { Box, IconButton, Paper, Typography } from "@mui/material"
import type { DeleteProtectedCatchSectionArguments } from "../../../../api/protectedCatch/deleteProtectedCatchSection"
import type { ProtectedCatchApiResponse } from "../../../../api/protectedCatch/ProtectedCatchApiResponse"
import EditedProtectedCatchesCardContent from "./EditedProtectedCatchesCardContent"
import { DeleteForever, Visibility } from "@mui/icons-material"


type ProtectedCatchesCardProps = {
  section: ProtectedCatchApiResponse
  openDeleteModal: (section: DeleteProtectedCatchSectionArguments) => void
}

export default function ProtectedCatchesCard({
  section,
  openDeleteModal
}: ProtectedCatchesCardProps) {
  return (
     <Paper
        key={section.id}
        elevation={0}
        sx={{
          px: 8,
          py: 6,
          mb: 6,
          borderRadius: 2,
          border: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Box
          sx={{
            marginBottom: 4,
            display: 'flex',
            gap: 3
          }}
        >
          <Typography
            variant="body1"
            component={'p'}
            color="textSecondary"
          >
            {
              section.isPublished ? 'Opublikowana' : 'Nie opublikowana'
            }
          </Typography>
          <IconButton
            sx={{
              marginLeft: 'auto',
              borderRadius: '50%',
              aspectRatio: '1/1',
              backgroundColor: 'warning.main',
              '&:hover': {
                backgroundColor: 'warning.dark',
              },
            }}
          >
            <Visibility fontSize="medium"></Visibility>
          </IconButton>
          <IconButton
            onClick={() => openDeleteModal({ id: section.id, language: section.language }) }
            sx={{
              borderRadius: '50%',
              aspectRatio: '1/1',
              backgroundColor: 'error.main',
              '&:hover': {
                backgroundColor: 'error.dark',
              },
            }}
          >
            <DeleteForever fontSize="medium"></DeleteForever>
        </IconButton>
        </Box>
        <Typography
          variant="h5"
          component="h2"
          sx={{ mb: 4, fontWeight: 600, fontSize: 32 }}
        >
          {section.sectionTitle}
        </Typography>

        <EditedProtectedCatchesCardContent content={section.sectionContent} />
      </Paper>
  )
}