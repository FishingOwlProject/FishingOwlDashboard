import { useNavigate } from '@tanstack/react-router'

import {
  Alert,
  CircularProgress,
} from '@mui/material'

import FishingMethodForm from '../../../../Components/FishingMethodForm/FishingMethodForm'
import CustomAlert from '../../../../Components/Alerts/CustomAlert'

import { useUpdateFishingMethodForm } from './useUpdateFishingMethodForm'

import type { FishingEntityType } from '../../FishingDataList/useFishingActions'

type UpdateFishingMethodFormProps = {
  type: FishingEntityType
  id: number
}

export default function UpdateFishingMethodForm({
  type,
  id,
}: UpdateFishingMethodFormProps) {
  const navigate = useNavigate()

  const {
    query,
    mutation,
    alert,
  } = useUpdateFishingMethodForm(type, id)

  if (query.isLoading) {
    return <CircularProgress />
  }

  if (query.isError || !query.data) {
    return (
      <Alert severity="error">
        Nie udało się pobrać danych do edycji.
      </Alert>
    )
  }

  return (
    <>
      <FishingMethodForm
        key={`${type}-${id}`}
        type={type}
        initialValues={query.data}
        isEdit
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