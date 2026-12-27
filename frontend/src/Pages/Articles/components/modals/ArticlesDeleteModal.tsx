import { Box, Button } from "@mui/material"
import BaseModal from "../../../../Components/Modal/BaseModal"

type ArticlesDeleteModalProps = {
  open: boolean
  handleCancel: () => void
  handleConfirm: () => void
  isUpdating: boolean
}

export default function ArticlesDeleteModal({
  open,
  handleCancel,
  handleConfirm,
  isUpdating,
}: ArticlesDeleteModalProps) {
  return (
    <BaseModal
      bodyText="Czy na pewno chcesz usunąć ten artykuł?"
      headerText="Usuń artykuł"
      variant="error"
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
          color="error"
          size="large"
          sx={{ marginLeft: "auto" }}
        >
          {isUpdating ? "Usuwanie..." : "Usuń"}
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