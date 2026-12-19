import { useQuery } from '@tanstack/react-query'
import { Language } from '../../../hooks/useLanguage'
import { fetchRecipes } from '../../../Api/recipe/fetchRecipe'
import type { Recipe } from '../../../api/recipe/recipeSchema'

export const useFetchRecipe = () => {
  const { data, isError, error } = useQuery<Recipe[]>({
    queryKey: ['recipes', Language.ALL],
    queryFn: () => fetchRecipes(Language.ALL),
  })

  return {
    data,
    isError,
    error,
  }
}