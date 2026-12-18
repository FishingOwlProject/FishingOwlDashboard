import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { Alert } from '@mui/material'

import DataTable from '../../../Components/DataTable/DataTable'
import CustomAlert from '../../../Components/Alerts/CustomAlert'

import EcoTipDeleteModal from '../EcoTipDeleteModal/EcoTipDeleteModal'
import EcoTipTogglePublicationStatusModal from '../EcoTipTogglePublicationStatusModal/EcoTipTogglePublicationStatusModal'

import { useFetchEcoTips } from './useFetchEcoTips'
import { useEcoTipTableConfig } from './useEcoTipTableConfig'
import { useDeleteEcoTip } from './useDeleteEcoTip'
import { useToggleEcoTipPublicationStatus } from './useToggleEcoTipPublicationStatus'

import type { EcoTip } from '../../../Api/ecoTip/ecoTipSchema'

export default function EcoTipDataTable() {
  const navigate = useNavigate()

  const {
    data,
    isLoading,
    isError,
  } = useFetchEcoTips()

  const [deleteEcoTip, setDeleteEcoTip] =
    useState<EcoTip | null>(null)

  const [toggleEcoTip, setToggleEcoTip] =
    useState<EcoTip | null>(null)

  const {
    mutation: deleteMutation,
    alert: deleteAlert,
  } = useDeleteEcoTip()

  const {
    mutation: toggleMutation,
    alert: toggleAlert,
  } = useToggleEcoTipPublicationStatus()

  const handleUpdate = (id: number) => {
    navigate({
      to: '/ecoTip/$id/update',
      params: {
        id: String(id),
      },
    })
  }

  const handleDelete = () => {
    if (!deleteEcoTip || deleteMutation.isPending) {
      return
    }

    deleteMutation.mutate(deleteEcoTip.id, {
      onSuccess: () => {
        setDeleteEcoTip(null)
      },
    })
  }

  const handleToggle = () => {
    if (!toggleEcoTip || toggleMutation.isPending) {
      return
    }

    toggleMutation.mutate(
      {
        id: toggleEcoTip.id,
        language: toggleEcoTip.language,
      },
      {
        onSuccess: () => {
          setToggleEcoTip(null)
        },
      },
    )
  }

  const {
    columns,
    paginationModel,
    getRowId,
  } = useEcoTipTableConfig(
    setDeleteEcoTip,
    setToggleEcoTip,
    handleUpdate,
    deleteMutation.isPending,
    toggleMutation.isPending,
  )

  if (isError && !data) {
    return (
      <Alert severity="error">
        Nie udało się pobrać porad ekologicznych.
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

      <EcoTipDeleteModal
        open={deleteEcoTip !== null}
        title={deleteEcoTip?.title ?? ''}
        loading={deleteMutation.isPending}
        onCancel={() => setDeleteEcoTip(null)}
        onDelete={handleDelete}
      />

      <EcoTipTogglePublicationStatusModal
        open={toggleEcoTip !== null}
        title={toggleEcoTip?.title ?? ''}
        language={toggleEcoTip?.language ?? ''}
        isPublished={toggleEcoTip?.isPublished ?? false}
        loading={toggleMutation.isPending}
        onCancel={() => setToggleEcoTip(null)}
        onToggle={handleToggle}
      />

      <CustomAlert {...deleteAlert} />
      <CustomAlert {...toggleAlert} />
    </>
  )
}