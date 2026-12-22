
import { useState } from 'react'


import { useFishTableConfig } from './useFishTableConfig'
import { useUpdateFish } from './useUpdateFish'
import { useDeleteFish } from './useDeleteFish'
import { useToggleFishPublicationStatus } from './useToggleFishPublicationStatus'


import FishDeleteModal from '../FishDeleteModal/FishDeleteModal'
import FishTogglePublicationStatusModal from '../FishTogglePublicationStatusModal/FishTogglePublicationStatusModal'
import { useFetchFish } from '../../../../hooks/useFetchFish'
import { useSelectedFish, type SelectedFish } from '../../hooks/useSelectedFish'
import DataTable from '../../../../Components/DataTable/DataTable'
import type { ReturnedAlert } from '../../../../Components/Alerts/useAlert'
import CustomAlert from '../../../../Components/Alerts/CustomAlert'


type ActiveModal = 'delete' | 'toggle' | null

export default function FishDataTable() {
  const { data, refetch } = useFetchFish(false)
  const { selectedFish, setSelectedFish } = useSelectedFish()
  const [ activeModal, setActiveModal ] = useState<ActiveModal>(null)

  const { handleUpdate } = useUpdateFish()

  const {
    mutation: deleteMutation,
    alert: deleteAlert
  } = useDeleteFish(refetch)
  const {
    mutation: togglePublicationMutation,
    alert: togglePublicationAlert
  } = useToggleFishPublicationStatus(refetch)

  const handleOpenDeleteModal = (fish: SelectedFish) => {
    setSelectedFish(fish)
    setActiveModal('delete')
  }

  const handleOpenToggleModal = (fish: SelectedFish) => {
    setSelectedFish(fish)
    setActiveModal('toggle')
  }

  const handleCloseModal = () => {
    setActiveModal(null)
    setSelectedFish(null)
  }

  const handleDeleteFish = () => {
    if (!selectedFish || deleteMutation.isPending) {
      return
    }

    deleteMutation.mutate(selectedFish.id, {
      onSuccess: () => {
        handleCloseModal()
      },
    })
  }

  const handleCancelDeleteFish = () => {
    if (!deleteMutation.isPending) {
      handleCloseModal()
    }
  }

  const handleToggleFishPublicationStatus = () => {
    if (!selectedFish || togglePublicationMutation.isPending) {
      return
    }

    togglePublicationMutation.mutate(
      {
        id: selectedFish.id,
        language: selectedFish.language,
      },
      {
        onSuccess: () => {
          handleCloseModal()
        },
      }
    )
  }

  const handleCancelToggleFishPublicationStatus = () => {
    if (!togglePublicationMutation.isPending) {
      handleCloseModal()
    }
  }

  const {
    columns,
    paginationModel,
    getRowId,
  } = useFishTableConfig(
    handleOpenDeleteModal,
    handleOpenToggleModal,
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
        disableRowSelectionOnClick
        sx={{ border: 0 }}
        getRowId={getRowId}
      />

      <FishDeleteModal
        open={activeModal === 'delete'}
        fishName={selectedFish?.name ?? ''}
        loading={deleteMutation.isPending}
        onCancel={handleCancelDeleteFish}
        onDelete={handleDeleteFish}
      />

      <FishTogglePublicationStatusModal
        open={activeModal === 'toggle'}
        fishName={selectedFish?.name ?? ''}
        loading={togglePublicationMutation.isPending}
        onCancel={handleCancelToggleFishPublicationStatus}
        onToggle={handleToggleFishPublicationStatus}
      />

      <AlertSection
        deleteAlert={deleteAlert}
        togglePublicationAlert={togglePublicationAlert}
      />
    </>
  )
}

type AlertSectionProps = {
  deleteAlert: ReturnedAlert
  togglePublicationAlert: ReturnedAlert
}

function AlertSection({
  deleteAlert,
  togglePublicationAlert,
}: AlertSectionProps) {
  return (
    <>
      <CustomAlert {...deleteAlert} />
      <CustomAlert {...togglePublicationAlert} />
    </>
  )
}
