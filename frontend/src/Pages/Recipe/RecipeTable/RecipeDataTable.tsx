import { useNavigate } from '@tanstack/react-router'

import DataTable from '../../../Components/DataTable/DataTable'
import CustomAlert from '../../../Components/Alerts/CustomAlert'
import RecipeDeleteModal from '../RecipeDeleteModal/RecipeDeleteModal'
import RecipeTogglePublicationStatusModal from '../RecipeTogglePublicationStatusModal/RecipeTogglePublicationStatusModal'

import { useDeleteRecipe } from './useDeleteRecipe'
import { useFetchRecipe } from './useFetchRecipe'
import { useRecipeTableConfig } from './useRecipeTableConfig'
import { useToggleRecipePublicationStatus } from './useToggleRecipePublicationStatus'
import { useOpenRecipeDeleteModal } from '../RecipeDeleteModal/useOpenRecipeDeleteModal'
import { useOpenRecipeTogglePublicationStatusModal } from '../RecipeTogglePublicationStatusModal/useOpenRecipeTogglePublicationStatusModal'

export default function RecipeDataTable() {
  const { data } = useFetchRecipe()
  const navigate = useNavigate()

  const {
    open,
    selectedRecipe,
    handleOpen,
    handleClose,
  } = useOpenRecipeDeleteModal()

  const {
    open: toggleOpen,
    selectedRecipe: toggleSelectedRecipe,
    handleOpen: handleToggleOpen,
    handleClose: handleToggleClose,
  } = useOpenRecipeTogglePublicationStatusModal()

  const {
    mutation: deleteMutation,
    alert: deleteAlert,
  } = useDeleteRecipe()

  const {
    mutation: togglePublicationMutation,
    alert: togglePublicationAlert,
  } = useToggleRecipePublicationStatus()

  const handleUpdate = (id: number | string) => {
    navigate({
      to: '/recipe/$id/update',
      params: {
        id: String(id),
      },
    })
  }

  const handleCancel = () => {
    if (!deleteMutation.isPending) {
      handleClose()
    }
  }

  const handleDeleteRecipe = () => {
    if (!selectedRecipe || deleteMutation.isPending) {
      return
    }

    deleteMutation.mutate(selectedRecipe.id, {
      onSuccess: () => {
        handleClose()
      },
    })
  }

  const handleTogglePublication = () => {
    if (!toggleSelectedRecipe || togglePublicationMutation.isPending) {
      return
    }

    togglePublicationMutation.mutate(
      {
        id: toggleSelectedRecipe.id,
        language: toggleSelectedRecipe.language,
      },
      {
        onSuccess: () => {
          handleToggleClose()
        },
      },
    )
  }

  const handleToggleCancel = () => {
    if (!togglePublicationMutation.isPending) {
      handleToggleClose()
    }
  }

  const {
    columns,
    paginationModel,
    getRowId,
  } = useRecipeTableConfig(
    handleOpen,
    handleToggleOpen,
    handleUpdate,
    deleteMutation.isPending,
    togglePublicationMutation.isPending,
  )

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
        sx={{ border: 0 }}
        getRowId={getRowId}
      />

      <RecipeDeleteModal
        open={open}
        recipeName={selectedRecipe?.name ?? ''}
        loading={deleteMutation.isPending}
        onCancel={handleCancel}
        onDelete={handleDeleteRecipe}
      />

      <RecipeTogglePublicationStatusModal
        open={toggleOpen}
        recipeName={toggleSelectedRecipe?.name ?? ''}
        language={toggleSelectedRecipe?.language ?? ''}
        isPublished={toggleSelectedRecipe?.isPublished ?? false}
        loading={togglePublicationMutation.isPending}
        onCancel={handleToggleCancel}
        onToggle={handleTogglePublication}
      />

      <CustomAlert {...deleteAlert} />
      <CustomAlert {...togglePublicationAlert} />
    </>
  )
}