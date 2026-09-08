import { Button, Paper } from '@mui/material'
import type { ReactNode } from 'react'

interface FormProps {
  children?: ReactNode
  form: {
    handleSubmit: () => void
  }
}

export default function FormBase({
  children,
  form,
}: FormProps) {
  return (
    <Paper
      elevation={2}
      sx={{
        py: 4,
        px: 6,
        width: {
          sm: '100%',
          md: '70%',
        },
        '& form': {
          display: 'flex',
          flexDirection: 'column',
          rowGap: 5
        }
      }}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()

          form.handleSubmit()
        }}
      >
        {children}

        <Button
          variant='contained'
          type='submit'
          size='large'
          sx={{
            maxWidth: '10rem',
          }}
        >
          Submit
        </Button>
      </form>
    </Paper>
  )
}
