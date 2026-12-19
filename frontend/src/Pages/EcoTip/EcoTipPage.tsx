import AddIcon from '@mui/icons-material/Add'
import { Typography } from '@mui/material'

import MainContainer from '../../Components/MainContainer/MainContainer'
import { ButtonLink } from '../../Components/Links/ButtonLink'
import EcoTipDataTable from './EcoTipTable/EcoTipDataTable'

export default function EcoTipPage() {
  return (
    <MainContainer>
      <Typography variant="h1">
        Zarządzanie poradami ekologicznymi
      </Typography>

      <ButtonLink
        variant="contained"
        size="large"
        startIcon={<AddIcon />}
        to="/ecoTip/create"
      >
        Dodaj poradę
      </ButtonLink>

      <EcoTipDataTable />
    </MainContainer>
  )
}