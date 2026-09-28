import { Paper } from '@mui/material'
import type { ReactNode } from 'react'
import SubmitFormButton from './SubmitFormButton'

interface FormProps {
  children?: ReactNode
  form: {
    handleSubmit: () => void
  }
  loading?: boolean
  buttonText?: string
}

export default function FormBase({
  children,
  form,
  buttonText,
  loading = false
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

        <SubmitFormButton
          text={buttonText}
          loading={loading}
        />
      </form>
    </Paper>
  )
}
