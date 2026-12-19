import { Button, Stack } from '@mui/material'
import BaseModal from '../../../Components/Modal/BaseModal'

type RecipeTogglePublicationStatusModalProps = {
  open: boolean
  recipeName: string
  language: string
  isPublished: boolean
  loading: boolean
  onCancel: () => void
  onToggle: () => void
}

export default function RecipeTogglePublicationStatusModal({
  open,
  recipeName,
  language,
  isPublished,
  loading,
  onCancel,
  onToggle,
}: RecipeTogglePublicationStatusModalProps) {
  return (
    <BaseModal
      open={open}
      handleClose={loading ? undefined : onCancel}
      headerText="Zmień status publikacji"
      bodyText={`Czy na pewno chcesz ${
        isPublished ? 'wycofać publikację przepisu' : 'opublikować przepis'
      } „${recipeName}” (${language.toUpperCase()})?`}
      variant="regular"
    >
      <Stack
        spacing={2}
        direction="row"
        sx={{ pt: 3 }}
      >
        <Button
          variant="contained"
          color="primary"
          onClick={onToggle}
          disabled={loading}
        >
          {isPublished ? 'Wycofaj publikację' : 'Opublikuj'}
        </Button>

        <Button
          variant="outlined"
          onClick={onCancel}
          disabled={loading}
        >
          Anuluj
        </Button>
      </Stack>
    </BaseModal>
  )
}