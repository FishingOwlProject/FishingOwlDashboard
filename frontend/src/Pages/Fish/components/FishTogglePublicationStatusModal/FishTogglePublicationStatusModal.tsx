import BaseModal from '../../../../Components/Modal/BaseModal'
import FishTogglePublishedStatusModalButtons from './FishTogglePublishedStatusModalButtons'

type FishDeleteModalProps = {
  open: boolean
  fishName: string
  loading: boolean
  onToggle: () => void
  onCancel: () => void
}

export default function FishTogglePublicationStatusModal({
  open,
  fishName,
  loading,
  onCancel,
  onToggle,
}: FishDeleteModalProps) {
  return (
    <BaseModal
      open={open}
      handleClose={loading ? undefined : onCancel}
      headerText="Zmień status publikacji"
      bodyText={`Czy na pewno chcesz zmienić status publikacji ryby „${fishName}”?`}
      variant="regular"
    >
      <FishTogglePublishedStatusModalButtons
        onCancel={onCancel}
        onToggle={onToggle}
        loading={loading}
      />
    </BaseModal>
  )
}