import { Button, Stack } from '@mui/material'
import BaseModal from '../../../Components/Modal/BaseModal'

type WaterEtiquetteDeleteModalProps = {
  open: boolean
  title: string
  loading: boolean
  onCancel: () => void
  onDelete: () => void
}

export default function WaterEtiquetteDeleteModal({
  open,
  title,
  loading,
  onCancel,
  onDelete,
}: WaterEtiquetteDeleteModalProps) {
  return (
    <BaseModal
      open={open}
      handleClose={loading ? undefined : onCancel}
      headerText="Usuń poradę"
      bodyText={`Czy na pewno chcesz usunąć poradę „${title}”? Tej operacji nie można cofnąć.`}
      variant="error"
    >
      <Stack
        direction="row"
        spacing={2}
        sx={{ pt: 3 }}
      >
        <Button
          variant="contained"
          color="error"
          onClick={onDelete}
          disabled={loading}
        >
          Usuń
        </Button>

        <Button
          variant="outlined"
          onClick={onCancel}
          disabled={loading}
        >
          Anuluj
        </Button>
      </Stack>
    </BaseModal>
  )
}