import { GridActionsCellItem, type GridColDef } from '@mui/x-data-grid'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import VisibilityIcon from '@mui/icons-material/Visibility'
import type { SelectedFish } from '../../hooks/useSelectedFish'
import type { Fish } from '../../../../Api/fish/fishSchema'

const paginationModel = {
  page: 0,
  pageSize: 5,
}

const getRowId = (row: Fish) => {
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
    },
    {
      field: 'isPublished',
      headerName: 'Opublikowana',
      minWidth: 120,
      valueGetter: (value: boolean) =>
        value ? 'Tak' : 'Nie',
    },
    {
      field: 'language',
      headerName: 'Język',
      minWidth: 120,
      valueGetter: (value: string) =>
        value.toUpperCase(),
    },
    {
      field: 'minProtectionLength',
      headerName: 'Min. wymiar ochronny',
      minWidth: 170,
      valueGetter: (value: number | null) =>
        value === 0 || value === null
          ? 'Brak'
          : value.toFixed(2) + ' cm',
    },
    {
      field: 'maxProtectionLength',
      headerName: 'Maks. wymiar ochronny',
      minWidth: 170,
      valueGetter: (value: number | null) =>
        value === 0 || value === null
          ? 'Brak'
          : value.toFixed(2) + ' cm',
    },
    {
      field: 'appearance',
      headerName: 'Wygląd',
      minWidth: 200,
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