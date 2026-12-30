import { Button } from '@mui/material'

type SubmitFormButtonProps = {
  loading: boolean
  text?: string
}

export default function SubmitFormButton({
  loading = false,
  text,
}: SubmitFormButtonProps) {
  return (
    <Button
      variant="contained"
      type="submit"
      size="large"
      loading={loading}
      loadingPosition="start"
      disabled={loading}
      sx={{
        borderRadius: 2,
        px: 3,
        fontWeight: 650,
      }}
    >
      {text ?? 'Zapisz'}
    </Button>
  )
}