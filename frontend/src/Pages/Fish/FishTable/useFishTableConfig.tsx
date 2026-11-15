import type { Fish } from "../../../api/fish/fishSchema"
import { GridActionsCellItem, type GridColDef } from "@mui/x-data-grid"

import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

const paginationModel = { page: 0, pageSize: 5 }

const getRowId = (row: Fish) => {
  return row?.id ?? 1
}

export const useFishTableConfig = (
  onDelete: (fish: { id: number; name: string }) => void,
  onEdit: (id: number | string) => void,
  isDeleting: boolean,
) => {

  const columns: readonly GridColDef[] = [
    {
      field: 'name',
      headerName: 'Nazwa',
      minWidth: 170,
    },
    //{
    //  field: 'isEndangered',
    //  headerName: 'Gatunek zagrożony',
    //  minWidth: 120,
    //  valueGetter: (value: boolean) => value ? 'Tak' : 'Nie',
    //},
    {
      field: 'minProtectionLength',
      headerName: 'Min. wymiar ochronny',
      minWidth: 170,
      valueGetter: (value: number | null) =>
        `${value === 0 || value === null ? 'Brak' : value.toFixed(2) + ' kg'}`,
    },
    {
      field: 'maxProtectionLength',
      headerName: 'Maks. wymiar ochronny',
      minWidth: 170,
      valueGetter: (value: number | null) =>
        `${value === 0 || value === null ? 'Brak' : value.toFixed(2) + ' kg'}`,
    },
    {
      field: 'appearance',
      headerName: 'Wygląd',
      minWidth: 300,
    },
    {
      field: 'actions',
      headerName: 'Akcje',
      type: 'actions',
      getActions: (params) => [
        <GridActionsCellItem
          icon={<EditIcon sx={{ color: 'primary.main' }}/>}
          label="Edytuj"
          onClick={() => onEdit(params.id)}
        />,

        <GridActionsCellItem
          key="delete"
          icon={<DeleteIcon sx={{ color: 'error.main' }}/>}
          label="Usuń"
          disabled={isDeleting}
          onClick={() =>
            onDelete({
              id: Number(params.id),
              name: params.row.name,
            })
          }
        />,
      ],
    },
  ]
  
  return {
    paginationModel,
    columns,
    getRowId
  }
}