import { Box, Button } from '@mui/material';
import BaseModal from '../../../../Components/Modal/BaseModal';

type ProtectedCatchesTogglePublicationStatusModalProps = {
  open: boolean
  handleCancel: () => void
  handleConfirm: () => void
  isUpdating: boolean
}

export default function ProtectedCatchesTogglePublicationStatusModal({
  open,
  handleCancel,
  handleConfirm,
  isUpdating,
}: ProtectedCatchesTogglePublicationStatusModalProps) {
  return (
    <BaseModal
      bodyText='Czy na pewno chcesz zmienić status publikacji tej sekcji?'
      headerText='Zmień status publickacji sekcji'
      variant='regular'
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
          onClick={handleConfirm}
          disabled={isUpdating}
          variant='contained'
          color='primary'
          size='large'
          sx={{
            marginLeft: 'auto'
          }}
        >
          {isUpdating ? 'Aktualizowanie...' : 'Zmień status publikacji'}
        </Button>

        <Button
          disabled={isUpdating}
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