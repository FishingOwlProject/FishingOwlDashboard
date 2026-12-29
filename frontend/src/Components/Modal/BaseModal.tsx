
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Modal from '@mui/material/Modal'
import type { PropsWithChildren } from 'react'

type ModalVariant = 'regular' | 'error'

export type BaseModalProps = PropsWithChildren & {
  open: boolean
  headerText: string
  bodyText: string
  variant?: ModalVariant
  maxWidth?: number
  handleClose?: () => void
}

export default function BaseModal({
  open,
  handleClose,
  headerText,
  bodyText,
  maxWidth,
  variant = 'regular',
  children,
}: BaseModalProps) {
  const isError = variant === 'error'

  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
      sx={{
        backdropFilter: 'blur(4px)',
        backgroundColor: 'rgba(0, 0, 0, 0.35)',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 'calc(100% - 32px)',
          maxWidth: maxWidth ?? 440,
          maxHeight: '90vh',
          overflowY: 'auto',
          p: { xs: 2.5, sm: 3.5 },
          borderRadius: 3,
          bgcolor: 'background.paper',
          border: '1px solid',
          borderColor: 'divider',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.45)',
          outline: 'none',
        }}
      >
        <Box
          sx={{
            width: 36,
            height: 4,
            borderRadius: 2,
            bgcolor: isError ? 'error.main' : 'primary.main',
            mb: 2.5,
          }}
        />

        <Typography
          id="modal-modal-title"
          variant="h5"
          component="h2"
          sx={{
            fontWeight: 700,
            color: isError ? 'error.main' : 'text.primary',
          }}
        >
          {headerText}
        </Typography>

        <Typography
          id="modal-modal-description"
          sx={{
            mt: 1.5,
            mb: 3,
            color: 'text.secondary',
            lineHeight: 1.7,
          }}
        >
          {bodyText}
        </Typography>

        {children}
      </Box>
    </Modal>
  )
}
