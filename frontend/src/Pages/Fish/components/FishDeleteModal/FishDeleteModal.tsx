import BaseModal from '../../../../Components/Modal/BaseModal'
import FishDeleteModalButtons from './FishDeleteModalButtons'

type FishDeleteModalProps = {
  open: boolean
  fishName: string
  loading: boolean
  onDelete: () => void
  onCancel: () => void
}

export default function FishDeleteModal({
  open,
  fishName,
  loading,
  onCancel,
  onDelete,
}: FishDeleteModalProps) {
  return (
    <BaseModal
      open={open}
      handleClose={loading ? undefined : onCancel}
      headerText="Usuń rybę"
      bodyText={`Czy na pewno chcesz usunąć rybę „${fishName}” i jej wszystkie tłumaczenia? Tej operacji nie można cofnąć.`}
      variant="error"
    >
      <FishDeleteModalButtons
        onCancel={onCancel}
        onDelete={onDelete}
        loading={loading}
      />
    </BaseModal>
  )
}