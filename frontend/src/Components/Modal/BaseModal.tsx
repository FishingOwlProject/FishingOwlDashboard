import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Modal from '@mui/material/Modal'
import type { PropsWithChildren } from 'react'

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 'calc(100% - 32px)',
  maxWidth: 440,
  borderRadius: 2,
  bgcolor: 'background.paper',
  boxShadow: 24,
  outline: 'none',
  p: 4,
}

const modalColor = {
  regular: 'text.primary',
  error: 'error.main',
}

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
  variant: modalVariant,
  children
}: BaseModalProps) {
  
  const color = modalColor[modalVariant ?? 'regular']

  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box
        sx={{
          ...style,
          maxWidth: maxWidth ?? 440,
          maxHeight: '90vh',
          overflowY: 'auto',
          p: { xs: 2, sm: 4 },
        }}
      >
        <Typography
          id="modal-modal-title"
          variant="h4"
          component="h2"
          sx={{
            color: color,
            fontWeight: 700
          }}
        >
          { headerText }
        </Typography>

        <Typography id="modal-modal-description" sx={{ mt: 2 }}>
          { bodyText }
        </Typography>

        { children }
      </Box>
    </Modal>
  )
}