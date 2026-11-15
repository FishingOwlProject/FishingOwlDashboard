import { Button } from "@mui/material"

type SubmitFormButtonProps = {
  loading: boolean
  text?: string
}

export default function SubmitFormButton ({
  loading = false,
  text
}: SubmitFormButtonProps) {
  return (
    <Button
      variant='contained'
      type='submit'
      size='large'
      loading={loading}
      loadingPosition='start'
      sx={{
        alignSelf: 'flex-start',
      }}
    >
      {
        text
        ? text
        : 'Zapisz'
      }
    </Button>
  )     
}