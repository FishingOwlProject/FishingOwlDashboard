import { Box, Button, Paper } from '@mui/material'
import type { FormEvent, ReactNode } from 'react'

import SubmitFormButton from './SubmitFormButton'
import { ButtonLink } from '../Links/ButtonLink'

type FormProps = {
  children?: ReactNode
  loading?: boolean
  buttonText?: string
  useMultipartFormData: boolean
  error?: boolean
  cancelTo?:
    | '/waterEtiquette'
    | '/fish'
    | '/material'
    | '/quiz'
    | '/articles'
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

const actionButtonSx = {
  borderRadius: 2,
  px: 3,
  fontWeight: 600,
}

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
        backgroundColor: 'inherit'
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

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: 2,
            pt: 1,
          }}
        >
          {cancelTo ? (
            <ButtonLink
              to={cancelTo}
              variant="outlined"
              color="inherit"
              size="large"
              disabled={loading}
              sx={actionButtonSx}
            >
              Anuluj
            </ButtonLink>
          ) : onCancel ? (
            <Button
              type="button"
              variant="outlined"
              color="inherit"
              size="large"
              disabled={loading}
              onClick={onCancel}
              sx={actionButtonSx}
            >
              Anuluj
            </Button>
          ) : null}

          <SubmitFormButton
            text={buttonText}
            loading={loading}
          />
        </Box>
      </form>
    </Paper>
  )
}