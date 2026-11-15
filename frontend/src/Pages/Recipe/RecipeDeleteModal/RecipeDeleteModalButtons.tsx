import { Button, Stack } from '@mui/material'

type RecipeDeleteModalButtonsProps = {
  onCancel: () => void
  onDelete: () => void
  loading: boolean
}

export default function RecipeDeleteModalButtons({
  onCancel,
  onDelete,
  loading,
}: RecipeDeleteModalButtonsProps) {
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
        Usuń przepis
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