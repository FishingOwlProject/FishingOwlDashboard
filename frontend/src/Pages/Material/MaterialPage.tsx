import { Box, Typography } from '@mui/material'

import MaterialDataTable from './MaterialDataTable'

export default function MaterialPage() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, width: '100%' }}>
      <Box>
        <Typography
          variant="h4"
          sx={{ fontWeight: 800, letterSpacing: '-0.7px', mb: 0.5 }}
        >
          Zarządzanie materiałami
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Dodawaj i zarządzaj materiałami edukacyjnymi.
        </Typography>
      </Box>

      <MaterialDataTable />
    </Box>
  )
}