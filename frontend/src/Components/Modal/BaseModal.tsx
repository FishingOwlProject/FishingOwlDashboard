import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Modal from '@mui/material/Modal'
import { colors } from '@mui/material'
import type { PropsWithChildren } from 'react'

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  boxShadow: 24,
  outline: 'none',
  p: 4,
}

const modalColor = {
  'regular': colors.grey['800'],
  'error': colors.red['800']
}

type ModalVariant = 'regular' | 'error'

type ModalProps = PropsWithChildren & {
  open: boolean
  handleClose?: () => void
  headerText: string
  bodyText: string
  variant?: ModalVariant
}

export default function BaseModal({
  open,
  handleClose,
  headerText,
  bodyText,
  variant: modalVariant,
  children
}: ModalProps) {
  
  const color = modalColor[modalVariant ?? 'regular']

  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style}>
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