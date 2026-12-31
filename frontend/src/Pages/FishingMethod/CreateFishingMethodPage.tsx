import CreateFishingMethodForm from './FishingMethodForms/Create/CreateFishingMethodForm'

import type { FishingEntityType } from './FishingDataList/useFishingActions'
import PageLayout from '../../Components/Page/PageLayout'

type CreateFishingMethodPageProps = {
  type: FishingEntityType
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