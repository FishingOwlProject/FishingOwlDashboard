import { useAppForm } from '../Form/form'
import {
  defaultRecipeValues,
  type RecipeFormValues,
} from './recipeFormTypes'

type UseRecipeFormOptions = {
  initialValues?: RecipeFormValues
  onSubmit: (recipe: RecipeFormValues) => void
}

export const useRecipeForm = ({
  initialValues,
  onSubmit,
}: UseRecipeFormOptions) => {
  const form = useAppForm({
    defaultValues: initialValues ?? defaultRecipeValues,

    onSubmit: async ({ value }) => {
      onSubmit(value)
    },
  })

  return { form }
}