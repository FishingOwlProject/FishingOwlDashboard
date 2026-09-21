import { Paper } from "@mui/material";
import { DataGrid, type DataGridProps } from "@mui/x-data-grid";

type DataTableProps = DataGridProps & {}

export default function DataTable({
  rows,
  columns,
  paginationModel,
  getRowId,
  ...props
}: DataTableProps) {
  return (
    <Paper sx={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{ pagination: { paginationModel } }}
        pageSizeOptions={[5, 10]}
        sx={{ border: 0 }}
        getRowId={getRowId}
        {...props}
      />
    </Paper>
  )
}