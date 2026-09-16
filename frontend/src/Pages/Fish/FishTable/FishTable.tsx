import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow } from "@mui/material";
import { useFishTable } from "./useFishTable"

interface Column {
  id: 'name' | 'minProtectionLength' | 'maxProtectionLength' | 'isEndangered' | 'description' | 'appearance' | 'feedingPlaces' | 'preferences' | 'handling'
  label: string
  minWidth?: number
  align?: 'right'
  formatNumber?: (value: number) => string
  formatBool?: (value: boolean) => string
}

const columns: readonly Column[] = [
  { id: 'name', label: 'Name', minWidth: 170 },
  { id: 'isEndangered', label: 'Is endangered', minWidth: 80, formatBool: (value: boolean) => value ? 'Yes' : 'No' },
  { id: 'minProtectionLength', label: 'Min protection length', minWidth: 100, formatNumber: (value: number) => `${value.toFixed(2)} kg` },
  { id: 'maxProtectionLength', label: 'Max protection length', minWidth: 100, formatNumber: (value: number) => `${value.toFixed(2)} kg`},
  { id: 'appearance', label: 'Appearance', minWidth: 150 },
]


export default function FishTable() {
  const { data, page, rowsPerPage, handleChangePage, handleChangeRowsPerPage } = useFishTable()
  
  return (
    <Paper sx={{ width: '100%', overflow: 'hidden' }}>
      <TableContainer sx={{ maxHeight: 440 }}>
        <Table stickyHeader aria-label="sticky table">
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={column.align}
                  style={{ minWidth: column.minWidth }}
                >
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            { 
              !data 
              ? null
              : data
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((d) => {
                  return (
                    <TableRow hover key={d.name}>
                      {columns.map((column) => {
                        const value = d[column.id];
                        return (
                          <TableCell
                            key={column.id}
                            component={column.id === 'name' ? 'th' : 'td'}
                            scope={column.id === 'name' ? 'row' : undefined}
                            align={column.align}
                          >
                            {column.formatNumber && typeof value === 'number'
                              ? column.formatNumber(value)
                              : column.formatBool && typeof value === 'boolean' 
                                ? column.formatBool(value)
                                : value
                            }
                            {/* {column.formatBool && typeof value === 'boolean'
                              ? column.formatBool(value)
                              : value
                            } */}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  );
                })}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[10, 25, 100]}
        component="div"
        count={data?.length ?? 0}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
  )
}