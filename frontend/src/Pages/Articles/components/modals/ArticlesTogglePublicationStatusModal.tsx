import { Box, Button } from "@mui/material"
import BaseModal from "../../../../Components/Modal/BaseModal"

type ArticlesTogglePublicationStatusModalProps = {
  open: boolean
  handleCancel: () => void
  handleConfirm: () => void
  isUpdating: boolean
}

export default function ArticlesTogglePublicationStatusModal({
  open,
  handleCancel,
  handleConfirm,
  isUpdating,
}: ArticlesTogglePublicationStatusModalProps) {
  return (
    <BaseModal
      bodyText="Czy na pewno chcesz zmienić status publikacji tego artykułu?"
      headerText="Zmień status publikacji"
      variant="regular"
      open={open}
    >
      <Box
        sx={{
          mt: 5,
          display: "flex",
          gap: 2,
        }}
      >
        <Button
          onClick={handleConfirm}
          disabled={isUpdating}
          variant="contained"
          color="primary"
          size="large"
          sx={{ marginLeft: "auto" }}
        >
          {isUpdating ? "Aktualizowanie..." : "Zmień status publikacji"}
        </Button>

        <Button
          disabled={isUpdating}
          onClick={handleCancel}
          variant="text"
          color="primary"
          size="large"
        >
          Anuluj
        </Button>
      </Box>
    </BaseModal>
  )
}