import Grid from "@mui/material/Grid"
import type { ArticleApiResponse } from "../../../../api/article/ArticleApiTypes"
import { Box, Button, IconButton, Paper, Stack, Typography } from "@mui/material"
import { Delete, Edit, Visibility } from "@mui/icons-material"
import { ButtonLink } from "../../../../Components/Links/ButtonLink"

type ArticlesGridItemProps = {
  article: ArticleApiResponse
  openPublicationStatusModal: (article: { id: ArticleApiResponse["id"] }) => void
  openDeleteModal: (article: { id: ArticleApiResponse["id"] }) => void
  openPreviewModal: ({ id }: { id: number }) => void
}

export default function ArticlesGridItem({
  article,
  openPublicationStatusModal,
  openDeleteModal,
  openPreviewModal
}: ArticlesGridItemProps) {
  return (
   <Grid 
      size={{ xs: 12, md: 6, xl: 4 }} 
      sx={{ 
        height: '37ch',
      }}
    >
      <Paper
        elevation={0}
        sx={{
          height: "100%",
          minWidth: 0,
          boxSizing: "border-box",
          p: 3,
          borderRadius: 2,
          border: "1px solid",
          borderColor: "divider",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        <Stack
          direction="row"
          spacing={1}
          sx={{
            alignItems: "center",
            width: "100%",
            minWidth: 0,
            mb: 3,
          }}
        >
          <Typography
            variant="body2"
            color="text.secondary"
            noWrap
            sx={{ flex: 1, minWidth: 0 }}
          >
            {article.isPublished ? "Opublikowany" : "Nie opublikowany"}
          </Typography>

          <IconButton
            onClick={() => openPublicationStatusModal({ id: article.id })}
            sx={{
              flexShrink: 0,
              color: article.isPublished ? "success.main" : "text.secondary",
            }}
          >
            <Visibility />
          </IconButton>

          <ButtonLink
            to="/articles/$id/edit"
            params={{ id: String(article.id) }}
            sx={{
              flexShrink: 0,
              minWidth: 40,
              width: 40,
              height: 40,
              borderRadius: "50%",
            }}
          >
            <Edit />
          </ButtonLink>

          <IconButton
            onClick={() => openDeleteModal({ id: article.id })}
            sx={{
              flexShrink: 0,
              color: "error.main",
            }}
          >
            <Delete />
          </IconButton>
        </Stack>

        <Box sx={{ flex: 1, minWidth: 0, gap: 10, display: 'flex', flexDirection: 'column' }}>
          <Typography
            variant="h5"
            component="h2"
            sx={{
              fontWeight: 600,
              fontSize: { xs: 22, md: 26 },
              overflowWrap: "anywhere",
              display: "-webkit-box",
              WebkitBoxOrient: "vertical",
              WebkitLineClamp: 3,
              overflow: "hidden",
            }}
          >
            {article.title}
          </Typography>
          
          <Button
            onClick={() => openPreviewModal({ id: article.id })}
            variant="outlined"
            color="inherit"
            sx={{
              alignSelf: 'flex-start',
              mt: 'auto'
            }}
          >
            Zobacz podgląd
          </Button>
        </Box>
      </Paper>
    </Grid>
  )
}