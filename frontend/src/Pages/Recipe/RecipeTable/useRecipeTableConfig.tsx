import {
  GridActionsCellItem,
  type GridColDef,
  type GridRowIdGetter,
} from '@mui/x-data-grid'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import VisibilityIcon from '@mui/icons-material/Visibility'
import type { Recipe } from '../../../Api/recipe/recipeSchema'

type SelectedRecipe = {
  id: number
  name: string
}

const paginationModel = {
  page: 0,
  pageSize: 5,
}

const getRowId: GridRowIdGetter<Recipe> = (row) =>
  `${row.id}-${row.language}`

export const useRecipeTableConfig = (
  onDelete: (recipe: SelectedRecipe) => void,
  onToggle: (recipe: Recipe) => void,
  onEdit: (id: number | string) => void,
  isDeleting: boolean,
  isToggling: boolean,
) => {
  const columns: GridColDef<Recipe>[] = [
    {
      field: 'name',
      headerName: 'Nazwa',
      minWidth: 250,
      flex: 1,
    },
    {
      field: 'isPublished',
      headerName: 'Opublikowany',
      minWidth: 150,
      valueGetter: (value: boolean) => value ? 'Tak' : 'Nie',
    },
    {
      field: 'language',
      headerName: 'Język',
      minWidth: 100,
      valueGetter: (value: string) => value.toUpperCase(),
    },
    {
      field: 'fish',
      headerName: 'Ryby',
      minWidth: 200,
      flex: 1,
      valueGetter: (value: string | null) =>
        value?.replace(/\\+r\\+n|\\+n|\r?\n/g, ', ') || 'Brak',
    },
    {
      field: 'ingredients',
      headerName: 'Składniki',
      minWidth: 250,
      flex: 1,
      valueGetter: (value: string | null) =>
        value?.replace(/\\+r\\+n|\\+n|\r?\n/g, ', ') || 'Brak',
    },
    {
      field: 'actions',
      headerName: 'Akcje',
      type: 'actions',
      width: 150,
      getActions: (params) => [
        <GridActionsCellItem
          key="toggle"
          icon={
            <VisibilityIcon
              sx={{
                color: params.row.isPublished
                  ? 'success.main'
                  : 'text.secondary',
              }}
            />
          }
          label="Zmień status publikacji"
          disabled={isToggling}
          onClick={() => onToggle(params.row)}
        />,

        <GridActionsCellItem
          key="edit"
          icon={<EditIcon sx={{ color: 'primary.main' }} />}
          label="Edytuj"
          onClick={() => onEdit(params.row.id)}
        />,

        <GridActionsCellItem
          key="delete"
          icon={<DeleteIcon sx={{ color: 'error.main' }} />}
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