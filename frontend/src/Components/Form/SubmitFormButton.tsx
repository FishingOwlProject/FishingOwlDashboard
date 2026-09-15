import { Button } from "@mui/material"

type SubmitFormButtonProps = {
  loading: boolean
}

export default function SubmitFormButton ({
  loading = false
}: SubmitFormButtonProps) {
  return (
    <Button
      variant='contained'
      type='submit'
      size='large'
      loading={loading}
      loadingPosition='start'
      sx={{
        maxWidth: '10rem',
      }}
    >
      Submit
    </Button>
  )     
}