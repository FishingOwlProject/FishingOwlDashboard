import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import { useNavigate } from '@tanstack/react-router'
import {
  GridActionsCellItem,
  type GridColDef,
} from '@mui/x-data-grid'
import { useMutation, useQueryClient } from '@tanstack/react-query'

import DataTable from '../../../Components/DataTable/DataTable'
import { useFetchRecipe } from './useFetchRecipe'
import { useRecipeTableConfig } from './useRecipeTableConfig'
import { deleteRecipe } from '../../../api/recipe/deleteRecipe'

export default function RecipeDataTable() {
  const { data } = useFetchRecipe()
  const { getRowId, paginationModel } = useRecipeTableConfig()

  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const deleteMutation = useMutation({
    mutationFn: deleteRecipe,

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ['recipes'],
      })
    },
  })

  const columns: readonly GridColDef[] = [
    {
      field: 'name',
      headerName: 'Name',
      minWidth: 170,
    },
    {
      field: 'content',
      headerName: 'Content',
      minWidth: 300,
    },
    {
      field: 'actions',
      headerName: 'Actions',
      type: 'actions',
      getActions: (params) => [
        <GridActionsCellItem
          icon={<EditIcon />}
          label="Edit"
          onClick={() =>
            navigate({
              to: '/recipe/$id/update',
              params: {
                id: String(params.id),
              },
            })
          }
        />,

        <GridActionsCellItem
          icon={<DeleteIcon />}
          label="Delete"
          onClick={() => deleteMutation.mutate(Number(params.id))}
        />,
      ],
    },
  ]

  return (
    <DataTable
      rows={data}
      columns={columns}
      initialState={{
        pagination: {
          paginationModel,
        },
      }}
      pageSizeOptions={[5, 10]}
      checkboxSelection
      sx={{ border: 0 }}
      getRowId={getRowId}
    />
  )
}