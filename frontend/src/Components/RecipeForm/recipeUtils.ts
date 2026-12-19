import type {
  RecipeTranslationFormValues,
} from './recipeFormTypes'

export const normalizeNewlines = (
  value: string | null | undefined,
): string =>
  (value ?? '').replace(/\\+r\\+n|\\+n|\r\n?/g, '\n')

export const normalizeRecipeTranslation = (
  recipe: RecipeTranslationFormValues,
): RecipeTranslationFormValues => ({
  name: recipe.name.trim(),
  fish: normalizeNewlines(recipe.fish),
  ingredients: normalizeNewlines(recipe.ingredients),
  preparation: normalizeNewlines(recipe.preparation),
  how_to_use: normalizeNewlines(recipe.how_to_use),
})