
import { Box, Typography } from '@mui/material'

import FishDataTable from './components/FishTable/FishDataTable'

export default function FishPage() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 3,
        width: '100%',
      }}
    >
      <Box>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 800,
            letterSpacing: '-0.7px',
            mb: 0.5,
          }}
        >
          Zarządzanie rybami
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Dodawaj, edytuj i zarządzaj bazą ryb.
        </Typography>
      </Box>

      <FishDataTable />
    </Box>
  )
}
