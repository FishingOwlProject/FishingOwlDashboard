import type { GridRowIdGetter } from '@mui/x-data-grid'
import type { Recipe } from '../../../Api/recipe/recipeSchema'

export const useRecipeTableConfig = () => {
  const getRowId: GridRowIdGetter<Recipe> = (row) => row.id

  const paginationModel = {
    page: 0,
    pageSize: 5,
  }

  return {
    getRowId,
    paginationModel,
  }
}