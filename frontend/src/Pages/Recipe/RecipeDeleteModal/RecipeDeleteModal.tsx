import BaseModal from '../../../Components/Modal/BaseModal'
import RecipeDeleteModalButtons from './RecipeDeleteModalButtons'

type RecipeDeleteModalProps = {
  open: boolean
  recipeName: string
  loading: boolean
  onDelete: () => void
  onCancel: () => void
}

export default function RecipeDeleteModal({
  open,
  recipeName,
  loading,
  onCancel,
  onDelete,
}: RecipeDeleteModalProps) {
  return (
    <BaseModal
      open={open}
      handleClose={loading ? undefined : onCancel}
      headerText="Usuń przepis"
      bodyText={`Czy na pewno chcesz usunąć przepis „${recipeName}”? Tej operacji nie można cofnąć.`}
      variant="error"
    >
      <RecipeDeleteModalButtons
        onCancel={onCancel}
        onDelete={onDelete}
        loading={loading}
      />
    </BaseModal>
  )
}