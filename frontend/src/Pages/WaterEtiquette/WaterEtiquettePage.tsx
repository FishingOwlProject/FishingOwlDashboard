
import { Box, Typography } from '@mui/material'

import WaterEtiquetteDataTable from './WaterEtiquetteTable/WaterEtiquetteDataTable'

export default function WaterEtiquettePage() {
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
          Jak zachować się nad wodą
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Dodawaj i zarządzaj poradami dotyczącymi zachowania nad wodą.
        </Typography>
      </Box>

      <WaterEtiquetteDataTable />
    </Box>
  )
}
