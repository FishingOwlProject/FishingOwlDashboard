import { useNavigate } from '@tanstack/react-router'

import FishingMethodForm from '../../../../Components/FishingMethodForm/FishingMethodForm'
import CustomAlert from '../../../../Components/Alerts/CustomAlert'

import { useCreateFishingMethodForm } from './useCreateFishingMethodForm'

import type { FishingEntityType } from '../../FishingDataList/useFishingActions'

type CreateFishingMethodFormProps = {
  type: FishingEntityType
}

export default function CreateFishingMethodForm({
  type,
}: CreateFishingMethodFormProps) {
  const navigate = useNavigate()

  const {
    mutation,
    alert,
    formKey,
  } = useCreateFishingMethodForm(type)

  return (
    <>
      <FishingMethodForm
        key={`${type}-${formKey}`}
        type={type}
        isPending={mutation.isPending}
        onSubmit={(values) => {
          mutation.mutate(values)
        }}
        onCancel={() => {
          navigate({
            to: '/fishingMethod',
            search: { type: 'method' }
          })
        }}
      />

      <CustomAlert {...alert} />
    </>
  )
}