import { Button, Stack } from '@mui/material'

type FishTogglePublishedStatusModalButtonsProps = {
  onCancel: () => void
  onToggle: () => void
  loading: boolean
}

export default function FishTogglePublishedStatusModalButtons({
  onCancel,
  onToggle,
  loading,
}: FishTogglePublishedStatusModalButtonsProps) {
  return (
    <Stack
      spacing={2}
      direction="row"
      sx={{ pt: 3 }}
    >
      <Button
        variant="contained"
        color="primary"
        size="medium"
        loading={loading}
        onClick={onToggle}
      >
        Zmień status publikacji
      </Button>

      <Button
        size="medium"
        onClick={onCancel}
        disabled={loading}
        autoFocus
      >
        Anuluj
      </Button>
    </Stack>
  )
}