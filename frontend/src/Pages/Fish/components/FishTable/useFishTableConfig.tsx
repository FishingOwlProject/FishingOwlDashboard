
import {
  GridActionsCellItem,
  type GridColDef,
} from '@mui/x-data-grid'

import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import VisibilityIcon from '@mui/icons-material/Visibility'

import type { SelectedFish } from '../../hooks/useSelectedFish'
import type { FishResponse } from '../../../../api/fish/fishSchema'


const paginationModel = {
  page: 0,
  pageSize: 5,
}

const getRowId = (row: FishResponse) => {
  return `${row.id}-${row.language}`
}

export const useFishTableConfig = (
  onDelete: (fish: SelectedFish) => void,
  onToggle: (fish: SelectedFish) => void,
  onEdit: (id: number | string, language: string) => void,
  isDeleting: boolean,
  isToggling: boolean,
) => {
  const columns: readonly GridColDef[] = [
    {
      field: 'name',
      headerName: 'Nazwa',
      minWidth: 170,
      flex: 1,
    },
    {
      field: 'latinName',
      headerName: 'Nazwa łacińska',
      minWidth: 180,
      flex: 1,
    },
    {
      field: 'description',
      headerName: 'Opis',
      minWidth: 250,
      flex: 2,
    },
    {
      field: 'language',
      headerName: 'Język',
      width: 90,
      valueGetter: (value: string) => value.toUpperCase(),
    },
    {
      field: 'actions',
      headerName: 'Akcje',
      type: 'actions',
      width: 130,
      align: 'center',
      headerAlign: 'center',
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
          disabled={isToggling || isDeleting}
          onClick={() =>
            onToggle({
              id: params.row.id,
              name: params.row.name,
              language: params.row.language,
            })
          }
        />,

        <GridActionsCellItem
          key="edit"
          icon={<EditIcon sx={{ color: 'primary.main' }} />}
          label="Edytuj"
          disabled={isDeleting || isToggling}
          onClick={() =>
            onEdit(
              params.row.id,
              params.row.language,
            )
          }
        />,

        <GridActionsCellItem
          key="delete"
          icon={<DeleteIcon sx={{ color: 'error.main' }} />}
          label="Usuń"
          disabled={isDeleting || isToggling}
          onClick={() =>
            onDelete({
              id: params.row.id,
              name: params.row.name,
              language: params.row.language,
            })
          }
        />,
      ],
    },
  ]

  return {
    paginationModel,
    columns,
    getRowId,
  }
}
