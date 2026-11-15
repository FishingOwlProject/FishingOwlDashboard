import DataTable from '../../../Components/DataTable/DataTable'
import CustomAlert from '../../../Components/Alerts/CustomAlert'
import { useFishTableConfig } from './useFishTableConfig'
import { useFetchFish } from '../../../hooks/useFetchFish'
import { useUpdateFish } from './useUpdateFish'
import { useDeleteFish } from './useDeleteFish'
import FishDeleteModal from '../FishDeleteModal/FishDeleteModal'
import { useOpenFishDeleteModal } from '../FishDeleteModal/useOpenFishDeleteModal'

export default function FishDataTable() {
  const { data, refetch } = useFetchFish()
  const { handleUpdate } = useUpdateFish()
  const { mutation, alert } = useDeleteFish(refetch)

  const {
    open,
    selectedFish,
    handleOpen,
    handleClose,
  } = useOpenFishDeleteModal()

  const {
    columns,
    paginationModel,
    getRowId,
  } = useFishTableConfig(
    handleOpen,
    handleUpdate,
    mutation.isPending,
  )

  const handleCancel = () => {
    if (!mutation.isPending) {
      handleClose()
    }
  }

  const handleDeleteFish = () => {
    if (!selectedFish || mutation.isPending) {
      return
    }

    mutation.mutate(selectedFish.id, {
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

      <FishDeleteModal
        open={open}
        fishName={selectedFish?.name ?? ''}
        loading={mutation.isPending}
        onCancel={handleCancel}
        onDelete={handleDeleteFish}
      />

      <CustomAlert {...alert} />
    </>
  )
}