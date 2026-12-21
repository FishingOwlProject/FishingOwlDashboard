import { useState } from 'react'

import { Alert } from '@mui/material'

import {
  GridActionsCellItem,
  type GridColDef,
} from '@mui/x-data-grid'

import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import VisibilityIcon from '@mui/icons-material/Visibility'

import DataTable from '../../../Components/DataTable/DataTable'
import CustomAlert from '../../../Components/Alerts/CustomAlert'

import type { FishingMethod } from '../../../Api/fishingMethod/fishingMethodSchema'
import FishingTogglePublicationStatusModal from '../FishingTogglePublicationStatusModal/FishingTogglePublicationStatusModal'
import FishingDeleteModal from '../FishingDeleteModal/FishingDeleteModal'
import {
  useFishingActions,
  type FishingEntityType,
} from './useFishingActions'

export type FishingTableRow = FishingMethod & {
  parentName?: string
}

type FishingDataTableProps = {
  type: FishingEntityType
  rows: FishingTableRow[]
  isLoading: boolean
  isError: boolean
  errorMessage: string
  parentColumnName?: string
  onEdit?: (id: number) => void
}

const paginationModel = {
  page: 0,
  pageSize: 5,
}

export default function FishingDataTable({
  type,
  rows,
  isLoading,
  isError,
  errorMessage,
  parentColumnName,
  onEdit,
}: FishingDataTableProps) {
  const [deleteItem, setDeleteItem] =
    useState<FishingTableRow | null>(null)

  const [toggleItem, setToggleItem] =
    useState<FishingTableRow | null>(null)

  const {
    deleteMutation,
    toggleMutation,
    alert,
  } = useFishingActions(type)

  const isPending =
    deleteMutation.isPending || toggleMutation.isPending

  const handleDelete = () => {
    if (!deleteItem || isPending) {
      return
    }

    deleteMutation.mutate(deleteItem.id, {
      onSettled: () => {
        setDeleteItem(null)
      },
    })
  }

  const handleToggle = () => {
    if (!toggleItem || isPending) {
      return
    }

    toggleMutation.mutate(
      {
        id: toggleItem.id,
        language: toggleItem.language,
      },
      {
        onSettled: () => {
          setToggleItem(null)
        },
      },
    )
  }

  const columns: GridColDef<FishingTableRow>[] = [
    {
      field: 'title',
      headerName: 'Tytuł',
      minWidth: 180,
      flex: 1,
    },
    {
      field: 'isPublished',
      headerName: 'Publikacja',
      minWidth: 110,
      valueGetter: (value: boolean) =>
        value ? 'Tak' : 'Nie',
    },
    {
      field: 'language',
      headerName: 'Język',
      minWidth: 90,
      valueGetter: (value: string) =>
        value.toUpperCase(),
    },
    {
      field: 'content',
      headerName: 'Treść',
      minWidth: 200,
      flex: 2,
      valueGetter: (value: string) =>
        value
          ?.replace(/\\+r\\+n|\\+n|\r?\n/g, ' ')
          .replace(/\s+/g, ' ')
          .trim() || 'Brak',
    },
  ]

  if (parentColumnName) {
    columns.push({
      field: 'parentName',
      headerName: parentColumnName,
      minWidth: 180,
      flex: 1,
    })
  }

  columns.push({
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
        disabled={isPending}
        onClick={() => setToggleItem(params.row)}
      />,

      <GridActionsCellItem
        key="edit"
        icon={
          <EditIcon
            sx={{ color: 'primary.main' }}
          />
        }
        label="Edytuj"
        disabled={isPending || !onEdit}
        onClick={() => onEdit?.(params.row.id)}
      />,

      <GridActionsCellItem
        key="delete"
        icon={
          <DeleteIcon
            sx={{ color: 'error.main' }}
          />
        }
        label="Usuń"
        disabled={isPending}
        onClick={() => setDeleteItem(params.row)}
      />,
    ],
  })

  if (isError) {
    return (
      <Alert severity="error">
        {errorMessage}
      </Alert>
    )
  }

  return (
    <>
      <DataTable
        rows={rows}
        columns={columns}
        loading={isLoading}
        initialState={{
          pagination: {
            paginationModel,
          },
        }}
        pageSizeOptions={[5, 10]}
        sx={{ border: 0 }}
        getRowId={(row) => `${row.id}-${row.language}`}
        disableRowSelectionOnClick
      />

      <FishingDeleteModal
        open={deleteItem !== null}
        type={type}
        title={deleteItem?.title ?? ''}
        loading={deleteMutation.isPending}
        onCancel={() => setDeleteItem(null)}
        onDelete={handleDelete}
        />

      <FishingTogglePublicationStatusModal
        open={toggleItem !== null}
        type={type}
        title={toggleItem?.title ?? ''}
        language={toggleItem?.language ?? ''}
        isPublished={toggleItem?.isPublished ?? false}
        loading={toggleMutation.isPending}
        onCancel={() => setToggleItem(null)}
        onToggle={handleToggle}
      />

      <CustomAlert {...alert} />
    </>
  )
}