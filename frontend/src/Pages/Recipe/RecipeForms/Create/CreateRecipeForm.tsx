import { RecipeForm } from '../../../../Components/RecipeForm/RecipeForm'
import { useCreateRecipeForm } from './useCreateRecipeForm'
import CustomAlert from '../../../../Components/Alerts/CustomAlert'

export default function CreateRecipeForm() {
  const { form, mutation, alert } = useCreateRecipeForm()

  return (
    <>
      <RecipeForm
        form={form}
        loading={mutation.isPending}
        buttonText="Create Recipe"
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