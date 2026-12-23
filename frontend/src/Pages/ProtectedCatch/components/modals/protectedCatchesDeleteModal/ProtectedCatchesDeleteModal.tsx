import { Box, Button } from '@mui/material';
import BaseModal from '../../../../../Components/Modal/BaseModal';

type ProtectedCatchesDeleteModalProps = {
  open: boolean
  handleDelete: () => void
  handleCancel: () => void
  isDeleting: boolean
}

export default function ProtectedCatchesDeleteModal({
  open,
  handleCancel,
  handleDelete,
  isDeleting
}: ProtectedCatchesDeleteModalProps) {
  return (
    <BaseModal
      bodyText='Czy na pewno chcesz usunąć tę sekcję?'
      headerText='Usuń sekcję'
      variant='error'
      open={open}
    >
      <Box
        sx={{
          mt: 5,
          display: 'flex',
          gap: 2
        }}
      >
        <Button
          onClick={() => handleDelete()}
          variant='contained'
          color='error'
          size='large'
          sx={{
            marginLeft: 'auto'
          }}
        >
          Usuń
        </Button>

        <Button
          disabled={isDeleting}
          onClick={() => handleCancel()}
          variant='text'
          color='primary'
          size='large'
        >
          Anuluj
        </Button>
      </Box>
    </BaseModal>
  )
}