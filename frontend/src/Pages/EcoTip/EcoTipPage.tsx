import AddIcon from '@mui/icons-material/Add'
import { Typography } from '@mui/material'

import { ButtonLink } from '../../Components/Links/ButtonLink'
import EcoTipDataTable from './EcoTipTable/EcoTipDataTable'

export default function EcoTipPage() {
  return (
    <>
      <Typography variant="h1">
        Jak zachować się nad wodą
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
    </>
  )
}