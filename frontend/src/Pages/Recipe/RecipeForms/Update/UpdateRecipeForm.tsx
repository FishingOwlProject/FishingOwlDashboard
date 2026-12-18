import { Alert } from '@mui/material'
import CustomAlert from '../../../../Components/Alerts/CustomAlert'
import { RecipeForm } from '../../../../Components/RecipeForm/RecipeForm'
import { useUpdateRecipeForm } from './useUpdateRecipeForm'

type UpdateRecipeFormProps = {
  recipeId: number
}

export default function UpdateRecipeForm({
  recipeId,
}: UpdateRecipeFormProps) {
  const {
    form,
    mutation,
    alert,
    isLoading,
    isError,
  } = useUpdateRecipeForm(recipeId)

  if (isLoading) {
    return <div>Ładowanie...</div>
  }

  if (isError) {
    return (
      <Alert severity="error">
        Nie udało się pobrać przepisu.
      </Alert>
    )
  }

  return (
    <>
      <RecipeForm
        form={form}
        loading={mutation.isPending}
        buttonText="Zapisz zmiany"
      />

      <CustomAlert {...alert} />
    </>
  )
}