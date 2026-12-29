import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { Alert } from '@mui/material'

import DataTable from '../../../Components/DataTable/DataTable'
import CustomAlert from '../../../Components/Alerts/CustomAlert'

import type { WaterEtiquette } from '../../../api/waterEtiquette/waterEtiquetteSchema'
import { useFetchWaterEtiquette } from './useFetchWaterEtiquette'
import { useDeleteWaterEtiquetteTip } from './useDeleteWaterEtiquetteTip'
import { useToggleWaterEtiquetteTipPublicationStatus } from './useToggleWaterEtiquetteTipPublicationStatus'
import { useWaterEtiquetteTableConfig } from './useWaterEtiquetteTableConfig'
import WaterEtiquetteDeleteModal from '../WaterEtiquetteDeleteModal/WaterEtiquetteDeleteModal'
import WaterEtiquetteTogglePublicationStatusModal from '../WaterEtiquetteTogglePublicationStatusModal/WaterEtiquetteTogglePublicationStatusModal'

export default function WaterEtiquetteDataTable() {
  const navigate = useNavigate()

  const {
    data,
    isLoading,
    isError,
  } = useFetchWaterEtiquette()

  const [deletewaterEtiquette, setDeletewaterEtiquette] =
    useState<WaterEtiquette | null>(null)

  const [togglewaterEtiquette, setTogglewaterEtiquette] =
    useState<WaterEtiquette | null>(null)

  const {
    mutation: deleteMutation,
    alert: deleteAlert,
  } = useDeleteWaterEtiquetteTip()

  const {
    mutation: toggleMutation,
    alert: toggleAlert,
  } = useToggleWaterEtiquetteTipPublicationStatus()

  const handleUpdate = (id: number) => {
    navigate({
      to: '/waterEtiquette/$id/update',
      params: {
        id: String(id),
      },
    })
  }

  const handleDelete = () => {
    if (!deletewaterEtiquette || deleteMutation.isPending) {
      return
    }

    deleteMutation.mutate(deletewaterEtiquette.id, {
      onSuccess: () => {
        setDeletewaterEtiquette(null)
      },
    })
  }

  const handleToggle = () => {
    if (!togglewaterEtiquette || toggleMutation.isPending) {
      return
    }

    toggleMutation.mutate(
      {
        id: togglewaterEtiquette.id,
        language: togglewaterEtiquette.language,
      },
      {
        onSuccess: () => {
          setTogglewaterEtiquette(null)
        },
      },
    )
  }

  const {
    columns,
    paginationModel,
    getRowId,
  } = useWaterEtiquetteTableConfig(
    setDeletewaterEtiquette,
    setTogglewaterEtiquette,
    handleUpdate,
    deleteMutation.isPending,
    toggleMutation.isPending,
  )

  if (isError && !data) {
    return (
      <Alert severity="error">
        Nie udało się pobrać porad.
      </Alert>
    )
  }

  return (
    <>
      <DataTable
        rows={data ?? []}
        columns={columns}
        loading={isLoading}
        initialState={{
          pagination: {
            paginationModel,
          },
        }}
        pageSizeOptions={[5, 10]}
        sx={{ border: 0 }}
        getRowId={getRowId}
        disableRowSelectionOnClick
      />

      <WaterEtiquetteDeleteModal
        open={deletewaterEtiquette !== null}
        title={deletewaterEtiquette?.title ?? ''}
        loading={deleteMutation.isPending}
        onCancel={() => setDeletewaterEtiquette(null)}
        onDelete={handleDelete}
      />

      <WaterEtiquetteTogglePublicationStatusModal
        open={togglewaterEtiquette !== null}
        title={togglewaterEtiquette?.title ?? ''}
        language={togglewaterEtiquette?.language ?? ''}
        isPublished={togglewaterEtiquette?.isPublished ?? false}
        loading={toggleMutation.isPending}
        onCancel={() => setTogglewaterEtiquette(null)}
        onToggle={handleToggle}
      />

      <CustomAlert {...deleteAlert} />
      <CustomAlert {...toggleAlert} />
    </>
  )
}