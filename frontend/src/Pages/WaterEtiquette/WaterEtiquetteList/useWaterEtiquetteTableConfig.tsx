import {
  GridActionsCellItem,
  type GridColDef,
  type GridRowIdGetter,
} from '@mui/x-data-grid'

import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import VisibilityIcon from '@mui/icons-material/Visibility'

import type { WaterEtiquette } from '../../../api/waterEtiquette/waterEtiquetteSchema'

const paginationModel = {
  page: 0,
  pageSize: 5,
}

const getRowId: GridRowIdGetter<WaterEtiquette> = (row) =>
  `${row.id}-${row.language}`

export const useWaterEtiquetteTableConfig = (
  onDelete: (waterEtiquette: WaterEtiquette) => void,
  onToggle: (waterEtiquette: WaterEtiquette) => void,
  onEdit: (id: number) => void,
  isDeleting: boolean,
  isToggling: boolean,
) => {
  const columns: GridColDef<WaterEtiquette>[] = [
    {
      field: 'title',
      headerName: 'Tytuł',
      minWidth: 250,
      flex: 1,
    },
    {
      field: 'isPublished',
      headerName: 'Opublikowana',
      minWidth: 150,
      valueGetter: (value: boolean) =>
        value ? 'Tak' : 'Nie',
    },
    {
      field: 'language',
      headerName: 'Język',
      minWidth: 100,
      valueGetter: (value: string) =>
        value.toUpperCase(),
    },
    {
      field: 'description',
      headerName: 'Opis',
      minWidth: 300,
      flex: 2,
      valueGetter: (value: string) =>
        value
          ?.replace(/\\+r\\+n|\\+n|\r?\n/g, ' ')
          .replace(/\s+/g, ' ')
          .trim() || 'Brak',
    },
    {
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
          disabled={isToggling || isDeleting}
          onClick={() => onToggle(params.row)}
        />,

        <GridActionsCellItem
          key="edit"
          icon={<EditIcon sx={{ color: 'primary.main' }} />}
          label="Edytuj"
          disabled={isDeleting || isToggling}
          onClick={() => onEdit(params.row.id)}
        />,

        <GridActionsCellItem
          key="delete"
          icon={<DeleteIcon sx={{ color: 'error.main' }} />}
          label="Usuń"
          disabled={isDeleting || isToggling}
          onClick={() => onDelete(params.row)}
        />,
      ],
    },
  ]

  return {
    columns,
    paginationModel,
    getRowId,
  }
}