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
  } = useUpdateRecipeForm(recipeId)

  if (isLoading) {
    return <div>Ładowanie...</div>
  }

  return (
    <>
      <RecipeForm
        form={form}
        loading={mutation.isPending}
        buttonText="Zapisz zmiany"
      />

      <CustomAlert
        isVisible={alert.isVisible}
        message={alert.message}
        onClose={alert.onClose}
        severity={alert.severity}
      />
    </>
  )
}