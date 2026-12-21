import { Typography } from '@mui/material'

import MainContainer from '../../Components/MainContainer/MainContainer'

import UpdateFishingMethodForm from './FishingMethodForms/Update/UpdateFishingMethodForm'

import type { FishingEntityType } from './FishingTable/useFishingActions'

type UpdateFishingMethodPageProps = {
  type: FishingEntityType
  id: number
}

const pageTitles = {
  method: 'Edycja metody połowu',
  technique: 'Edycja podmetody połowu',
  rig: 'Edycja zestawu',
}

export default function UpdateFishingMethodPage({
  type,
  id,
}: UpdateFishingMethodPageProps) {
  return (
    <MainContainer>
      <Typography variant="h1">
        {pageTitles[type]}
      </Typography>

      <UpdateFishingMethodForm
        type={type}
        id={id}
      />
    </MainContainer>
  )
}