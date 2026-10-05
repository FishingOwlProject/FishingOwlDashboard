import { Button, colors, Stack } from "@mui/material";

type FishDeleteModalButtonsProps = {
  onCancel: () => void
  onDelete: () => void
}

export default function FishDeleteModalButtons({
  onCancel,
  onDelete
}: FishDeleteModalButtonsProps) {
  return (
    <Stack
      component='div'
      spacing={2}
      direction="row"
      sx={{
        pt: 3,
      }}
    >
      <Button
        variant="contained"
        sx={{
          bgcolor: colors.red[800]
        }}
        size="medium"
        onClick={onDelete}
      >
        Delete fish
      </Button>

      <Button
       size="medium"
       onClick={onCancel}
      >
        Cancel
      </Button>
    </Stack>
  )
}