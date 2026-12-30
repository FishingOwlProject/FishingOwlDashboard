import { Button, IconButton } from "@mui/material"
import { Edit } from "@mui/icons-material"
import { createLink } from "@tanstack/react-router"
import type { ArticleApiResponse } from "../../../../api/article/ArticleApiTypes"
import ItemActions from "../../../../Components/Page/ItemActions"
import GridCard from "../../../../Components/Page/GridCard"
import StatusChip from "../../../../Components/Page/StatusChip"

const IconButtonLink = createLink(IconButton)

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
  // Assumes `tags: string[]`. For objects use: article.tags?.map((tag) => tag.name)
  const tags = article.tags ?? []

  return (
    <GridCard
      title={article.title}
      tags={tags}
      status={
        <StatusChip
          label={article.isPublished ? "Opublikowany" : "Nieopublikowany"}
          color={article.isPublished ? "success.main" : undefined}
        />
      }
      actions={
        <ItemActions
          isPublished={article.isPublished}
          onTogglePublication={() => openPublicationStatusModal({ id: article.id })}
          onDelete={() => openDeleteModal({ id: article.id })}
          editButton={
            <IconButtonLink
              to="/articles/$id/edit"
              params={{ id: String(article.id) }}
              aria-label="Edytuj"
              sx={{ color: "primary.main" }}
            >
              <Edit />
            </IconButtonLink>
          }
        />
      }
    >
      <Button
        variant="outlined"
        color="primary"
        onClick={() => openPreviewModal({ id: article.id })}
        sx={{ textTransform: "none", borderRadius: 1.5, fontWeight: 600 }}
      >
        Zobacz podgląd
      </Button>
    </GridCard>
  )
}
