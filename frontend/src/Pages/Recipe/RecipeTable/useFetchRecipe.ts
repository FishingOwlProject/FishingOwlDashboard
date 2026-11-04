import { useQuery } from "@tanstack/react-query"
import { useLanguage } from "../../../hooks/useLanguage"
import { fetchRecipes } from "../../../api/recipe/fetchRecipe"
import type { Recipe } from "../../../Api/recipe/recipeSchema"

export const useFetchRecipe = () => {
  const language = useLanguage()

  const { data, isError, error } = useQuery<Recipe[]>({
    queryKey: ['recipes'],
    queryFn: async () => await fetchRecipes(language),
  })

  return {
    data,
    isError,
    error,
  }
}