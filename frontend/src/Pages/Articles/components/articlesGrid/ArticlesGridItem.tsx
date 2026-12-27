import Grid from "@mui/material/Grid"
import type { ArticleApiResponse } from "../../../../api/article/ArticleApiTypes"
import { Box, IconButton, Paper, Stack, Typography } from "@mui/material"
import { Delete, Edit, Visibility } from "@mui/icons-material"
import { ButtonLink } from "../../../../Components/Links/ButtonLink"

type ArticlesGridItemProps = {
  article: ArticleApiResponse
  openPublicationStatusModal: (article: { id: ArticleApiResponse["id"] }) => void
  openDeleteModal: (article: { id: ArticleApiResponse["id"] }) => void
}

export default function ArticlesGridItem({
  article,
  openPublicationStatusModal,
  openDeleteModal,
}: ArticlesGridItemProps) {
  return (
    <Grid size={{ xs: 12, sm: 6, md: 4 }}>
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

        <Box sx={{ flex: 1, minWidth: 0 }}>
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
        </Box>
      </Paper>
    </Grid>
  )
}