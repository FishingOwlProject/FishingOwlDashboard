import { Paper } from '@mui/material'
import type { FormEvent, ReactNode } from 'react'

import SubmitFormButton from './SubmitFormButton'

type FormProps = {
  children?: ReactNode
  loading?: boolean
  buttonText?: string
  useMultipartFormData: boolean
  error?: boolean
} & (
  | {
      form: { handleSubmit: () => void }
      onSubmit?: never
    }
  | {
      form?: never
      onSubmit: (event: FormEvent<HTMLFormElement>) => void
    }
)

export default function FormBase({
  children,
  form,
  onSubmit,
  buttonText,
  loading = false,
  useMultipartFormData = false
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
          rowGap: 5,
        },
      }}
    >
      {
        useMultipartFormData 
        ?
          <form
            encType="multipart/form-data"
            onSubmit={(e) => {
              e.preventDefault()
              e.stopPropagation()

              if (form) {
                form.handleSubmit()
              } else {
                onSubmit(e)
              }
            }}
          >
            {children}

            <SubmitFormButton
              text={buttonText}
              loading={loading}
            />
          </form>
        :
          <form
            onSubmit={(e) => {
              e.preventDefault()
              e.stopPropagation()

          if (form) {
            form.handleSubmit()
          } else {
            onSubmit(e)
          }
        }}
      >
        {children}

            <SubmitFormButton
              text={buttonText}
              loading={loading}
            />
          </form>
      }
    </Paper>
  )
}