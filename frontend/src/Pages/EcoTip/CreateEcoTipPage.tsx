import { Typography } from '@mui/material'

import CreateEcoTipForm from './EcoTipForms/Create/CreateEcoTipForm'

export default function CreateEcoTipPage() {
  return (
    <>
      <Typography
        variant="h1"
        sx={{
          fontWeight: 400,
        }}
      >
        Dodaj poradę ekologiczną
      </Typography>

      <CreateEcoTipForm />
    </>
  )
}