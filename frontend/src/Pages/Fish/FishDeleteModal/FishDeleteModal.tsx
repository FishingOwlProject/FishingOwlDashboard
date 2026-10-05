import BaseModal from "../../../Components/Modal/BaseModal";
import FishDeleteModalButtons from "./FishDeleteModalButtons";

type FishDeleteModalProps = {
  open: boolean
  onDelete: () => void
  onCancel: () => void
}

export default function FishDeleteModal({
  open,
  onCancel,
  onDelete
}: FishDeleteModalProps) {  
  return (
   <BaseModal
    bodyText='Are you sure you want to delete this fish?'
    headerText='Delete Fish'
    open={open}
    variant="error"
   >
    <FishDeleteModalButtons
      onCancel={onCancel}
      onDelete={onDelete}
    />
   </BaseModal>
  )
}