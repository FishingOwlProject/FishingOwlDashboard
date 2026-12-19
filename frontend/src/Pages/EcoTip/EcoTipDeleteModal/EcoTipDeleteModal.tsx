import { Button, Stack } from '@mui/material'
import BaseModal from '../../../Components/Modal/BaseModal'

type EcoTipDeleteModalProps = {
  open: boolean
  title: string
  loading: boolean
  onCancel: () => void
  onDelete: () => void
}

export default function EcoTipDeleteModal({
  open,
  title,
  loading,
  onCancel,
  onDelete,
}: EcoTipDeleteModalProps) {
  return (
    <BaseModal
      open={open}
      handleClose={loading ? undefined : onCancel}
      headerText="Usuń poradę ekologiczną"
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