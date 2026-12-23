import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
  Box,
} from '@mui/material'

import { Close } from '@mui/icons-material'

import type { ProtectedCatchCreate } from '../../../../../api/protectedCatch/protectedCatchCreateSchema'

import { useProtectedCatchCreateForm } from '../../forms/Create/useProtectedCatchCreateForm'
import { ProtectedCatchCreateForm } from '../../forms/Create/ProtectedCatchCreateForm'

type ProtectedCatchesCreateModalProps = {
  open: boolean
  onClose: () => void
  onCreate: (values: ProtectedCatchCreate) => Promise<void>
  loading: boolean
}

export default function ProtectedCatchesCreateModal({
  open,
  onClose,
  onCreate,
  loading,
}: ProtectedCatchesCreateModalProps) {
  const { form } = useProtectedCatchCreateForm({
    onSubmit: async (values) => {
      await onCreate(values)

      form.reset()
      onClose()
    },
  })

  return (
    <Dialog
      open={open}
      onClose={loading ? undefined : onClose}
      fullWidth
      maxWidth="md"
      slotProps={{
        backdrop: {
          sx: {
            backgroundColor: 'rgba(0, 0, 0, 0.75)',
          },
        },
        paper: {
          sx: {
            borderRadius: 3,
            p: 2,
            backgroundColor: '#000000',
            color: '#fff',
          },
        },
      }}
    >
      <DialogTitle
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          pb: 2,
        }}
      >
        <Typography
          variant="h5"
          component="p"
          sx={{ fontWeight: 600 }}
        >
          Dodaj nową sekcję
        </Typography>

        <IconButton
          onClick={onClose}
          disabled={loading}
          aria-label="Zamknij"
        >
          <Close />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        <Box
          sx={{
            width: '100%',
            minHeight: 400,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
            mx: 'auto',
            py: 2,
          }}
        >
          <ProtectedCatchCreateForm
            form={form}
            loading={loading}
            onCancel={onClose}
          />
        </Box>
      </DialogContent>
    </Dialog>
  )
}