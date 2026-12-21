import { Button, Stack } from '@mui/material'

import BaseModal from '../../../Components/Modal/BaseModal'

import type { FishingEntityType } from '../FishingTable/useFishingActions'

type FishingTogglePublicationStatusModalProps = {
  open: boolean
  type: FishingEntityType
  title: string
  language: string
  isPublished: boolean
  loading: boolean
  onCancel: () => void
  onToggle: () => void
}

const publicationLabels = {
  method: {
    publish: 'opublikować metodę połowu',
    unpublish: 'wycofać publikację metody połowu',
  },
  technique: {
    publish: 'opublikować podmetodę połowu',
    unpublish: 'wycofać publikację podmetody połowu',
  },
  rig: {
    publish: 'opublikować zestaw',
    unpublish: 'wycofać publikację zestawu',
  },
}

export default function FishingTogglePublicationStatusModal({
  open,
  type,
  title,
  language,
  isPublished,
  loading,
  onCancel,
  onToggle,
}: FishingTogglePublicationStatusModalProps) {
  const labels = publicationLabels[type]

  return (
    <BaseModal
      open={open}
      handleClose={loading ? undefined : onCancel}
      headerText="Zmień status publikacji"
      bodyText={`Czy na pewno chcesz ${
        isPublished
          ? labels.unpublish
          : labels.publish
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