import { Typography } from '@mui/material'
import CreateWaterEtiquetteForm from './Forms/Create/CreateWaterEtiquetteForm'

export default function CreateWaterEtiquettePage() {
  return (
    <>
      <Typography
        variant="h1"
        sx={{
          fontWeight: 400,
        }}
      >
        Dodaj poradę
      </Typography>

      <CreateWaterEtiquetteForm />
    </>
  )
}