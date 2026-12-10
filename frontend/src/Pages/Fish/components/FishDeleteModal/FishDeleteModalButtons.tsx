import { Button, Stack } from '@mui/material'

type FishDeleteModalButtonsProps = {
  onCancel: () => void
  onDelete: () => void
  loading: boolean
}

export default function FishDeleteModalButtons({
  onCancel,
  onDelete,
  loading,
}: FishDeleteModalButtonsProps) {
  return (
    <Stack
      spacing={2}
      direction="row"
      sx={{ pt: 3 }}
    >
      <Button
        variant="contained"
        color="error"
        size="medium"
        loading={loading}
        onClick={onDelete}
      >
        Usuń rybę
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