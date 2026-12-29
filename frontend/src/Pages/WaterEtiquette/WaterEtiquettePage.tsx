import AddIcon from '@mui/icons-material/Add'
import { Box, Typography } from '@mui/material'

import { ButtonLink } from '../../Components/Links/ButtonLink'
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
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', sm: 'center' },
          flexDirection: { xs: 'column', sm: 'row' },
          gap: 2,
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

        <ButtonLink
          variant="contained"
          size="large"
          startIcon={<AddIcon />}
          to="/waterEtiquette/create"
          sx={{
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 650,
            px: 2.5,
            py: 1.2,
            width: 'fit-content',
          }}
        >
          Dodaj poradę
        </ButtonLink>
      </Box>

      <WaterEtiquetteDataTable />
    </Box>
  )
}