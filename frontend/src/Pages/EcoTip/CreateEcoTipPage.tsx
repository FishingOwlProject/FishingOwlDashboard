import { Typography } from '@mui/material'

import MainContainer from '../../Components/MainContainer/MainContainer'
import CreateEcoTipForm from './EcoTipForms/Create/CreateEcoTipForm'

export default function CreateEcoTipPage() {
  return (
    <MainContainer>
      <Typography
        variant="h1"
        sx={{
          fontWeight: 400,
        }}
      >
        Dodaj poradę ekologiczną
      </Typography>

      <CreateEcoTipForm />
    </MainContainer>
  )
}