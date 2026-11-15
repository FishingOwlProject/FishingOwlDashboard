import { useNavigate } from '@tanstack/react-router'

import DataTable from '../../../Components/DataTable/DataTable'
import CustomAlert from '../../../Components/Alerts/CustomAlert'
import RecipeDeleteModal from '../RecipeDeleteModal/RecipeDeleteModal'
import { useOpenRecipeDeleteModal } from '../RecipeDeleteModal/useOpenRecipeDeleteModal'
import { useDeleteRecipe } from './useDeleteRecipe'
import { useFetchRecipe } from './useFetchRecipe'
import { useRecipeTableConfig } from './useRecipeTableConfig'
import { deleteRecipe } from '../../../api/recipe/deleteRecipe'

export default function RecipeDataTable() {
  const { data } = useFetchRecipe()
  const navigate = useNavigate()

  const {
    open,
    selectedRecipe,
    handleOpen,
    handleClose,
  } = useOpenRecipeDeleteModal()

  const { mutation, alert } = useDeleteRecipe()

  const handleUpdate = (id: number | string) => {
    navigate({
      to: '/recipe/$id/update',
      params: {
        id: String(id),
      },
    })
  }

  const {
    columns,
    paginationModel,
    getRowId,
  } = useRecipeTableConfig(
    handleOpen,
    handleUpdate,
    mutation.isPending,
  )

  const handleCancel = () => {
    if (!mutation.isPending) {
      handleClose()
    }
  }

  const handleDeleteRecipe = () => {
    if (!selectedRecipe || mutation.isPending) {
      return
    }

    mutation.mutate(selectedRecipe.id, {
      onSuccess: () => {
        handleClose()
      },
    })
  }

  return (
    <>
      <DataTable
        rows={data ?? []}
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

      <RecipeDeleteModal
        open={open}
        recipeName={selectedRecipe?.name ?? ''}
        loading={mutation.isPending}
        onCancel={handleCancel}
        onDelete={handleDeleteRecipe}
      />

      <CustomAlert {...alert} />
    </>
  )
}