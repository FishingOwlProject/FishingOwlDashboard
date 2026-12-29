import { Button, Stack } from '@mui/material'
import BaseModal from '../../../Components/Modal/BaseModal'

type WaterEtiquetteTogglePublicationModalProps = {
  open: boolean
  title: string
  language: string
  isPublished: boolean
  loading: boolean
  onCancel: () => void
  onToggle: () => void
}

export default function WaterEtiquetteTogglePublicationStatusModal({
  open,
  title,
  language,
  isPublished,
  loading,
  onCancel,
  onToggle,
}: WaterEtiquetteTogglePublicationModalProps) {
  return (
    <BaseModal
      open={open}
      handleClose={loading ? undefined : onCancel}
      headerText="Zmień status publikacji"
      bodyText={`Czy na pewno chcesz ${
        isPublished
          ? 'wycofać publikację porady'
          : 'opublikować poradę'
      } „${title}” (${language.toUpperCase()})?`}
      variant="regular"
    >
      <Stack
        direction="row"
        spacing={2}
        sx={{ pt: 3 }}
      >
        <Button
          variant="contained"
          color="primary"
          onClick={onToggle}
          disabled={loading}
        >
          {isPublished ? 'Wycofaj publikację' : 'Opublikuj'}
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