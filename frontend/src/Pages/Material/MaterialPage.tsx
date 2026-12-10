import AddIcon from '@mui/icons-material/Add'
import { Typography } from '@mui/material'
import { getRouteApi } from '@tanstack/react-router'

import CustomAlert from '../../Components/Alerts/CustomAlert'
import { ButtonLink } from '../../Components/Links/ButtonLink'
import MainContainer from '../../Components/MainContainer/MainContainer'
import MaterialDataTable from './MaterialDataTable'

const routeApi = getRouteApi('/material/')

export default function MaterialPage() {
  const { added } = routeApi.useSearch()
  const navigate = routeApi.useNavigate()

  return (
    <MainContainer>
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

      <CustomAlert
        isVisible={added === true}
        severity="success"
        title="Sukces"
        message="Materiał został dodany."
        onClose={() => {
          void navigate({ to: '/material', search: {}, replace: true })
        }}
      />
    </MainContainer>
  )
}