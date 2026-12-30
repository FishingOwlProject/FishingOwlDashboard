import { Box, Button, Paper, Stack } from '@mui/material'
import type { FormEvent, ReactNode } from 'react'

import SubmitFormButton from './SubmitFormButton'
import { ButtonLink } from '../Links/ButtonLink'

type FormProps = {
  children?: ReactNode
  loading?: boolean
  buttonText?: string
  useMultipartFormData: boolean
  error?: boolean
  cancelTo?: '/waterEtiquette'
  onCancel?: () => void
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
  useMultipartFormData = false,
  cancelTo,
  onCancel,
}: FormProps) {
  return (
    <Paper
      elevation={2}
      sx={{
        py: 4,
        px: { xs: 2, sm: 3, md: 4 },
        width: '100%',
        maxWidth: 'none',
        boxSizing: 'border-box',
        '& form': {
          display: 'flex',
          flexDirection: 'column',
          rowGap: 4,
        },
      }}
    >
      <form
        encType={
          useMultipartFormData
            ? 'multipart/form-data'
            : undefined
        }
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

        {cancelTo ? (
          <Stack
            direction="row"
            spacing={2}
            sx={{ justifyContent: 'center' }}
          >
            <SubmitFormButton
              text={buttonText}
              loading={loading}
            />

            <ButtonLink
              to={cancelTo}
              variant="outlined"
              size="large"
              color="inherit"
              disabled={loading}
            >
              Anuluj
            </ButtonLink>
          </Stack>
        ) : (
          <Stack
            direction="row"
            spacing={2}
            sx={{
              justifyContent: 'center',
              width: '100%',
            }}
          >
            {onCancel && (
              <ButtonLink
                to="/waterEtiquette"
                variant="outlined"
                size="large"
                color="inherit"
                disabled={loading}
              >
                Anuluj
              </ButtonLink>
            )}

            <SubmitFormButton
              text={buttonText}
              loading={loading}
            />
          </Stack>
        )}
      </form>
    </Paper>
  )
}