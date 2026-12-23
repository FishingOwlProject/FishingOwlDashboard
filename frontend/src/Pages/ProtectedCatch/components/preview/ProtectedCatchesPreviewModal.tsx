import BaseModal from '../../../../Components/Modal/BaseModal'
import type { ProtectedCatchApiResponse } from '../../../../api/protectedCatch/ProtectedCatchApiResponse'
import ProtectedCatchesPreviewContent from './ProtectedCatchesPreviewContent/ProtectedCatchesPreviewContent'

type ProtectedCatchesPreviewModalProps = {
  open: boolean
  handleClose: () => void
  protectedCatches: ProtectedCatchApiResponse[]
}

export default function ProtectedCatchesPreviewModal({
  open,
  handleClose,
  protectedCatches,
}: ProtectedCatchesPreviewModalProps) {
  return (
    <BaseModal
      open={open}
      handleClose={handleClose}
      headerText="Podgląd strony"
      bodyText="Tak będzie wyglądać strona 'Jak zachować się w przypadku złowienia ryby chronionej' w aplikacji mobilnej."
    >
      <ProtectedCatchesPreviewContent
        language={protectedCatches[0].language}
        protectedCatches={protectedCatches}
      >

      </ProtectedCatchesPreviewContent>
    </BaseModal>
  )
}
