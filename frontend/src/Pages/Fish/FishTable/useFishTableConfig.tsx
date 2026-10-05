import type { Fish } from "../../../api/fish/fishSchema"
import { GridActionsCellItem, type GridColDef } from "@mui/x-data-grid"

import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { useState } from "react";

const paginationModel = { page: 0, pageSize: 5 }

const getRowId = (row: Fish) => {
  return row?.id ?? 1
}

export const useFishTableConfig = (
  onDelete: (id: number | string) => void,
  onEdit: (id: number | string) => void
) => {
  const [ deleteFishId, setDeleteFishId ] = useState<number>(0)

  const columns: readonly GridColDef[] = [
    {
      field: 'name',
      headerName: 'Name',
      minWidth: 170,
    },
    {
      field: 'isEndangered',
      headerName: 'Is endangered',
      minWidth: 120,
      valueGetter: (value: boolean) => value ? 'Yes' : 'No',
    },
    {
      field: 'minProtectionLength',
      headerName: 'Min protection length',
      minWidth: 170,
      valueGetter: (value: number | null) =>
        `${value === 0 || value === null ? 'None' : value.toFixed(2) + ' kg'}`,
    },
    {
      field: 'maxProtectionLength',
      headerName: 'Max protection length',
      minWidth: 170,
      valueGetter: (value: number | null) =>
        `${value === 0 || value === null ? 'None' : value.toFixed(2) + ' kg'}`,
    },
    {
      field: 'appearance',
      headerName: 'Appearance',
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
          onClick={() => onEdit(params.id)}
        />,

        <GridActionsCellItem
          icon={<DeleteIcon />}
          label="Delete"
          onClick={() => {
            onDelete(params.id)
            setDeleteFishId(Number(params.id))
          }}
        />,
      ],
    },
  ]
  
  return {
    paginationModel,
    columns,
    getRowId,
    deleteFishId
  }
}