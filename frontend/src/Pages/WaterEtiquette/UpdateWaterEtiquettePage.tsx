import { Typography } from '@mui/material'
import { useParams } from '@tanstack/react-router'
import WaterEtiquetteTipForm from './Forms/Update/UpdateWaterEtiquetteForm'

export default function UpdateWaterEtiquettePage() {
  const { id } = useParams({
    from: '/waterEtiquette/$id/update',
  })

  return (
    <>
      <Typography
        variant="h1"
        sx={{
          fontWeight: 400,
        }}
      >
        Edytuj poradę ekologiczną
      </Typography>

      <WaterEtiquetteTipForm waterEtiquetteId={Number(id)} />
    </>
  )
}