
import Box from '@mui/material/Box'
import FishPreviewContent from './FishPreviewContent'
import type { PreviewAppColors } from '../../../../types/PreviewAppColors'
import type { Fish } from '../../../../api/fish/fishSchema'
import BaseModal from '../../../../Components/Modal/BaseModal'
import { Typography } from '@mui/material'

type FishPreviewModalProps = {
  open: boolean
  handleClose: () => void
  fish: Fish | null
  colors: PreviewAppColors
}

export default function FishPreviewModal({
  open,
  handleClose,
  fish,
  colors,
}: FishPreviewModalProps) {
  return (
    <BaseModal
      open={open}
      handleClose={handleClose}
      headerText="Podgląd ryby"
      bodyText="Tak będzie wyglądać strona ryby w aplikacji mobilnej."
    >
      {fish ? (
        <Box sx={{ mt: 2 }}>
          <FishPreviewContent
            language={fish.language}
            fish={fish}
            colors={colors}
          />
        </Box>
      ) : <Typography>Brak danych o rybie</Typography>}
    </BaseModal>
  )
}
