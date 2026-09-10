import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Modal from '@mui/material/Modal'

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid',
  borderColor: 'error.main',
  boxShadow: 24,
  p: 4,
}

type ModalProps = {
  open: boolean
  handleClose: () => void
  headerText: string
  bodyText: string
}

export default function BaseModal({
  open,
  handleClose,
  headerText,
  bodyText,
}: ModalProps) {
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
            color: 'error.main',
            fontWeight: 700
          }}
        >
          {headerText}
        </Typography>

        <Typography id="modal-modal-description" sx={{ mt: 2 }}>
          {bodyText}
        </Typography>
      </Box>
    </Modal>
  )
}