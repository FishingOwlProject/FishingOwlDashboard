
import { Paper } from '@mui/material'
import {
  DataGrid,
  type DataGridProps,
} from '@mui/x-data-grid'

type DataTableProps = DataGridProps & {}

export default function DataTable({
  rows,
  columns,
  paginationModel,
  getRowId,
  ...props
}: DataTableProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        height: {
          xs: 450,
          md: 520,
        },
        width: '100%',
        overflow: 'hidden',
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
        backgroundColor: 'background.paper',
      }}
    >
      <DataGrid
        rows={rows}
        columns={columns}
        rowHeight={64}
        columnHeaderHeight={58}
        initialState={{
          pagination: { paginationModel },
        }}
        pageSizeOptions={[5, 10, 25]}
        getRowId={getRowId}
        disableColumnMenu
        disableRowSelectionOnClick
        sx={{
          border: 0,
          color: 'text.primary',
          backgroundColor: 'background.paper',

       
          '& .MuiDataGrid-columnHeaders': {
            backgroundColor: '#273449',
            borderBottom: '1px solid',
            borderColor: 'divider',
            minHeight: '58px !important',
            maxHeight: '58px !important',
          },

          '& .MuiDataGrid-columnHeader': {
            px: 2,
            '&:focus, &:focus-within': {
              outline: 'none',
            },
          },

          '& .MuiDataGrid-columnHeaders [role="columnheader"]:first-of-type': {
            pl: 4,
          },

          '& .MuiDataGrid-columnHeaderTitle': {
            fontWeight: 600,
            fontSize: '0.85rem',
            color: '#D1D5DB',
          },

          '& .MuiDataGrid-cell': {
            px: 2,
            borderColor: 'divider',
            display: 'flex',
            alignItems: 'center',
            fontSize: '0.875rem',
            color: 'text.primary',
            '&:focus, &:focus-within': {
              outline: 'none',
            },
          },

          '& .MuiDataGrid-row [role="gridcell"]:first-of-type': {
            pl: 4,
          },

          '& .MuiDataGrid-cell[data-field="actions"]': {
            justifyContent: 'center',
            gap: 0.5,
          },

          '& .MuiDataGrid-cell[data-field="actions"] .MuiIconButton-root': {
            padding: '5px',
          },

          '& .MuiDataGrid-cell[data-field="actions"] .MuiSvgIcon-root': {
            fontSize: '1.2rem',
          },

          '& .MuiDataGrid-row': {
            transition: 'background-color 0.2s ease',
          },

          '& .MuiDataGrid-row:hover': {
            backgroundColor: 'rgba(93, 135, 255, 0.06)',
          },

          '& .MuiDataGrid-row.Mui-selected': {
            backgroundColor: 'rgba(93, 135, 255, 0.12)',
          },

          '& .MuiDataGrid-row.Mui-selected:hover': {
            backgroundColor: 'rgba(93, 135, 255, 0.18)',
          },

          '& .MuiDataGrid-footerContainer': {
            minHeight: 60,
            borderTop: '1px solid',
            borderColor: 'divider',
          },

          '& .MuiTablePagination-root': {
            color: 'text.secondary',
          },

          '& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows': {
            fontSize: '0.8rem',
          },

          '& .MuiTablePagination-select': {
            borderRadius: 1,
          },

          '& .MuiDataGrid-iconButtonContainer': {
            color: 'text.secondary',
          },

          '& .MuiDataGrid-sortIcon': {
            color: 'primary.main',
          },

          '& .MuiDataGrid-overlay': {
            backgroundColor: 'background.paper',
          },

          '& .MuiDataGrid-scrollbar': {
            scrollbarWidth: 'thin',
          },

          '& .MuiDataGrid-columnSeparator': {
            color: 'divider',
          },
        }}
        {...props}
      />
    </Paper>
  )
}
