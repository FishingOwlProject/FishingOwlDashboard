import AddIcon from '@mui/icons-material/Add'
import { Typography } from '@mui/material'

import { ButtonLink } from '../../Components/Links/ButtonLink'
import MaterialDataTable from './MaterialDataTable'

export default function MaterialPage() {
  return (
    <>
      <Typography variant="h1">
        Zarządzanie materiałami
      </Typography>

      <ButtonLink
        to="/material/create"
        variant="contained"
        size="large"
        startIcon={<AddIcon />}
      >
        Dodaj materiał
      </ButtonLink>

      <MaterialDataTable />
    </>
  )
}