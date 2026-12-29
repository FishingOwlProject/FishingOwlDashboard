import AddIcon from '@mui/icons-material/Add'
import { Box, Typography } from '@mui/material'

import { ButtonLink } from '../../Components/Links/ButtonLink'
import MaterialDataTable from './MaterialDataTable'

export default function MaterialPage() {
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
            Zarządzanie materiałami
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Dodawaj i zarządzaj materiałami edukacyjnymi.
          </Typography>
        </Box>

        <ButtonLink
          to="/material/create"
          variant="contained"
          size="large"
          startIcon={<AddIcon />}
          sx={{
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 650,
            px: 2.5,
            py: 1.2,
            width: 'fit-content',
          }}
        >
          Dodaj materiał
        </ButtonLink>
      </Box>

      <MaterialDataTable />
    </Box>
  )
}
