import DataTable from '../../../Components/DataTable/DataTable'
import { useFishTableConfig } from './useFishTableConfig'
import { useFetchFish } from '../../../hooks/useFetchFish'
import { useUpdateFish } from './useUpdateFish'
import FishDeleteModal from '../FishDeleteModal/FishDeleteModal'
import { useOpenFishDeleteModal } from '../FishDeleteModal/useOpenFishDeleteModal'
import { useDeleteFish } from './useDeleteFish'
import CustomAlert from '../../../Components/Alerts/CustomAlert'

export default function FishDataTable() {
  const { handleClose, handleOpen, open } = useOpenFishDeleteModal()
  const { data, refetch } = useFetchFish()
  const { handleUpdate } = useUpdateFish()
  const { mutation, alert } = useDeleteFish(refetch)
  
  const { getRowId, paginationModel, columns, deleteFishId } = useFishTableConfig(handleOpen, handleUpdate)
  
  const handleDeleteFish = () => {
    mutation.mutate(deleteFishId)

    if(!mutation.isPending) {
      handleClose()
    }

    if(!mutation.isSuccess) {
    }
  }

  return (
    <>
      <DataTable
        rows={data}
        columns={columns}
        initialState={{
          pagination: { paginationModel },
        }}
        pageSizeOptions={[5, 10]}
        checkboxSelection
        sx={{ border: 0 }}
        getRowId={getRowId}
      />

      <FishDeleteModal 
        open={open}
        onCancel={handleClose}
        onDelete={handleDeleteFish}
      />

      <CustomAlert 
        {...alert}
      />
    </>
  )
}
