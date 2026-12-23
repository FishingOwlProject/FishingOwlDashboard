import { Typography } from '@mui/material'

import MaterialForm from './MaterialForm'

export default function CreateMaterialPage() {
  return (
    <>
      <Typography
        variant="h1"
        sx={{ fontWeight: 400 }}
      >
        Dodaj materiał
      </Typography>

      <MaterialForm />
    </>
  )
}