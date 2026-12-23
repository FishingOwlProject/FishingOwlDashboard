import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRef } from 'react'
import { useSaveSuccess } from '../../../../Components/Alerts/SaveSuccessProvider'
import { createRecipe } from '../../../../Api/recipe/createRecipe'
import { createRecipeTranslation } from '../../../../Api/recipe/createRecipeTranslation'
import { useRecipeForm } from '../../../../Components/RecipeForm/useRecipeForm'
import { useAlert } from '../../../../Components/Alerts/useAlert'
import { normalizeRecipeTranslation } from '../../../../Components/RecipeForm/recipeUtils'
import type {
  RecipeFormValues,
  RecipeTranslationFormValues,
} from '../../../../Components/RecipeForm/recipeFormTypes'

export const useCreateRecipeForm = () => {
  const queryClient = useQueryClient()
  const { alert, showError } = useAlert()
  const { goToTable } = useSaveSuccess()

  const savedRecipe = useRef<{
    id: number
    pl: RecipeTranslationFormValues
  } | null>(null)

  const mutation = useMutation({
    mutationFn: async (recipe: RecipeFormValues) => {
      const pl = normalizeRecipeTranslation(recipe.pl)
      const en = normalizeRecipeTranslation(recipe.en)

      if (
        pl.name.length < 2 ||
        en.name.length < 2 ||
        pl.name.length > 255 ||
        en.name.length > 255
      ) {
        throw new Error(
          'Nazwy przepisów muszą mieć od 2 do 255 znaków.'
        )
      }

      if (!savedRecipe.current) {
        const createdRecipe = await createRecipe({
          ...pl,
          language: 'pl',
        })

        savedRecipe.current = {
          id: createdRecipe.id,
          pl,
        }
      }

      if (
        JSON.stringify(savedRecipe.current.pl) !== JSON.stringify(pl)
      ) {
        throw new Error(
          'Polska wersja została już zapisana. Przywróć jej poprzednią treść lub edytuj ją z poziomu tabeli.'
        )
      }

      await createRecipeTranslation(savedRecipe.current.id, {
        ...en,
        language: 'en',
      })
    },

    onSuccess: async () => {
      savedRecipe.current = null

      await queryClient.invalidateQueries({
        queryKey: ['recipes'],
      })

      await goToTable(
        '/recipe',
        'Przepis został dodany.',
      )
    },

    onError: async (error: Error) => {
      if (savedRecipe.current) {
        await queryClient.invalidateQueries({
          queryKey: ['recipes'],
        })
      }

      if (
        error.message.includes('Nazwy przepisów') ||
        error.message.includes('Polska wersja')
      ) {
        showError(error.message)
        return
      }

      if (savedRecipe.current) {
        showError(
          'Zapisano polską wersję, ale nie udało się dodać angielskiej. Spróbuj ponownie.'
        )
        return
      }

      showError('Nie udało się dodać przepisu.')
    },
  })

  const form = useRecipeForm({
    onSubmit: (recipe) => {
      mutation.mutate(recipe)
    },
  }).form

  return {
    form,
    mutation,
    alert,
  }
}