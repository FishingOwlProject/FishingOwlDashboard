import { Button, Stack } from '@mui/material'

import BaseModal from '../../../Components/Modal/BaseModal'

import type { FishingEntityType } from '../FishingTable/useFishingActions'

type FishingDeleteModalProps = {
  open: boolean
  type: FishingEntityType
  title: string
  loading: boolean
  onCancel: () => void
  onDelete: () => void
}

const deleteLabels = {
  method: 'metodę połowu',
  technique: 'podmetodę połowu',
  rig: 'zestaw',
}

export default function FishingDeleteModal({
  open,
  type,
  title,
  loading,
  onCancel,
  onDelete,
}: FishingDeleteModalProps) {
  const label = deleteLabels[type]

  return (
    <BaseModal
      open={open}
      handleClose={loading ? undefined : onCancel}
      headerText={`Usuń ${label}`}
      bodyText={`Czy na pewno chcesz usunąć ${label} „${title}”? Tej operacji nie można cofnąć.`}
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