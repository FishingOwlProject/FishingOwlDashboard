import { Typography } from '@mui/material'
import { useParams } from '@tanstack/react-router'

import MainContainer from '../../Components/MainContainer/MainContainer'
import UpdateEcoTipForm from './EcoTipForms/Update/UpdateEcoTipForm'

export default function UpdateEcoTipPage() {
  const { id } = useParams({
    from: '/ecoTip/$id/update',
  })

  return (
    <MainContainer>
      <Typography
        variant="h1"
        sx={{
          fontWeight: 400,
        }}
      >
        Edytuj poradę ekologiczną
      </Typography>

      <UpdateEcoTipForm ecoTipId={Number(id)} />
    </MainContainer>
  )
}