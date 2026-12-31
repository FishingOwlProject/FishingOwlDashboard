import CreateFishingMethodForm from './FishingMethodForms/Create/CreateFishingMethodForm'

import type { FishingEntityType } from './FishingTable/useFishingActions'
import PageLayout from '../../Components/Page/PageLayout'

type CreateFishingMethodPageProps = {
  type: FishingEntityType
}

const pageTitles = {
  method: 'Dodawanie metody połowu',
  technique: 'Dodawanie podmetody połowu',
}

export default function CreateFishingMethodPage({
  type,
}: CreateFishingMethodPageProps) {
  return (
    <PageLayout
      title=''
      description=''
    >
      <CreateFishingMethodForm type={type} />
    </PageLayout>

  )
}