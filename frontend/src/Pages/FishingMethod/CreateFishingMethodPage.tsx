import { Typography } from '@mui/material'

import MainContainer from '../../Components/MainContainer/MainContainer'

import CreateFishingMethodForm from './FishingMethodForms/Create/CreateFishingMethodForm'

import type { FishingEntityType } from './FishingTable/useFishingActions'

type CreateFishingMethodPageProps = {
  type: FishingEntityType
}

const pageTitles = {
  method: 'Dodawanie metody połowu',
  technique: 'Dodawanie podmetody połowu',
  rig: 'Dodawanie zestawu',
}

export default function CreateFishingMethodPage({
  type,
}: CreateFishingMethodPageProps) {
  return (
    <MainContainer>
      <Typography variant="h1">
        {pageTitles[type]}
      </Typography>

      <CreateFishingMethodForm type={type} />
    </MainContainer>
  )
}