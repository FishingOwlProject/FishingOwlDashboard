import {
  GridActionsCellItem,
  type GridColDef,
} from '@mui/x-data-grid'
import { useFetchFish } from './useFetchFish'
import DataTable from '../../../Components/DataTable/DataTable'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import { useFishTableConfig } from './useFishTableConfig'

const columns: readonly GridColDef[] = [
  { 
    field: 'name', 
    headerName: 'Name', 
    minWidth: 170 
  },
  { 
    field: 'isEndangered', 
    headerName: 'Is endangered', 
    minWidth: 120,
    valueGetter: (value: boolean) => value ? 'Yes' : 'No' 
  },
  { 
    field: 'minProtectionLength', 
    headerName: 'Min protection length', 
    minWidth: 170, 
    valueGetter: (value: number | null) => `${value === 0 || value === null ? 'None' : value?.toFixed(2) + ' kg'}` 
  },
  { 
    field: 'maxProtectionLength', 
    headerName: 'Max protection length', 
    minWidth: 170,
    valueGetter: (value: number | null) => `${value === 0 || value === null ? 'None' : value?.toFixed(2) + ' kg'}` 
  },
  { 
    field: 'appearance', 
    headerName: 'Appearance', 
    minWidth: 300 
  },
  {
    //TOOO: Implement actions for deleting and editing fish
    field: 'actions',
    headerName: 'Actions',
    type: 'actions',
    getActions: (params) => [
      <GridActionsCellItem
        icon={<EditIcon />}
        label="Edit"
        onClick={() => console.log(params.id)}
      />,
      
      <GridActionsCellItem
        icon={<DeleteIcon />}
        label="Delete"
        onClick={() => console.log(params.id)}
      />,
    ],
  }
]

export default function FishDataTable() {
  const { data } = useFetchFish()
  const { getRowId, paginationModel } = useFishTableConfig()
  
  return (
    <DataTable
      rows={data}
      columns={columns}
      initialState={{ pagination: { paginationModel } }}
      pageSizeOptions={[5, 10]}
      checkboxSelection
      sx={{ border: 0 }}
      getRowId={getRowId}
    />
  )
}