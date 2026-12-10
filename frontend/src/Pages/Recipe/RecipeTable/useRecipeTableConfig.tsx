import {
  GridActionsCellItem,
  type GridColDef,
  type GridRowIdGetter,
} from '@mui/x-data-grid'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import type { Recipe } from '../../../api/recipe/recipeSchema'


type SelectedRecipe = {
  id: number
  name: string
}

const paginationModel = {
  page: 0,
  pageSize: 5,
}

const getRowId: GridRowIdGetter<Recipe> = (row) => row.id

export const useRecipeTableConfig = (
  onDelete: (recipe: SelectedRecipe) => void,
  onEdit: (id: number | string) => void,
  isDeleting: boolean,
) => {
  const columns: GridColDef<Recipe>[] = [
    {
      field: 'name',
      headerName: 'Nazwa',
      minWidth: 300,
    },
    {
      field: 'content',
      headerName: 'Treść',
      minWidth: 300,
      flex: 1,
    },
    {
      field: 'actions',
      headerName: 'Akcje',
      type: 'actions',
      width: 110,
      getActions: (params) => [
        <GridActionsCellItem
          key="edit"
          icon={<EditIcon sx={{ color: 'primary.main' }}/>}
          label="Edytuj"
          onClick={() => onEdit(params.id)}
        />,

        <GridActionsCellItem
          key="delete"
          icon={<DeleteIcon sx={{ color: 'error.main' }}/>}
          label="Usuń"
          disabled={isDeleting}
          onClick={() =>
            onDelete({
              id: params.row.id,
              name: params.row.name,
            })
          }
        />,
      ],
    },
  ]

  return {
    columns,
    paginationModel,
    getRowId,
  }
}