import { Button, Stack } from '@mui/material'

import BaseModal from '../../../Components/Modal/BaseModal'

type MaterialTogglePublicationStatusModalProps = {
  open: boolean
  materialName: string
  isPublished: boolean
  loading: boolean
  onCancel: () => void
  onToggle: () => void
}

export default function MaterialTogglePublicationStatusModal({
  open,
  materialName,
  isPublished,
  loading,
  onCancel,
  onToggle,
}: MaterialTogglePublicationStatusModalProps) {
  return (
    <BaseModal
      open={open}
      handleClose={loading ? undefined : onCancel}
      headerText="Zmień status publikacji"
      bodyText={`Czy na pewno chcesz ${
        isPublished
          ? 'wycofać publikację materiału'
          : 'opublikować materiał'
      } „${materialName}”?`}
      variant="regular"
    >
      <Stack
        spacing={2}
        direction="row"
        sx={{ pt: 3 }}
      >
        <Button
          variant="contained"
          color="primary"
          onClick={onToggle}
          disabled={loading}
        >
          {isPublished
            ? 'Wycofaj publikację'
            : 'Opublikuj'}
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