import { Alert, CircularProgress } from '@mui/material'
import { useQuery } from '@tanstack/react-query'

import { fetchEcoTipById } from '../../../../Api/ecoTip/fetchEcoTipById'
import type { EcoTip } from '../../../../Api/ecoTip/ecoTipSchema'

import CustomAlert from '../../../../Components/Alerts/CustomAlert'
import { EcoTipForm } from '../../../../Components/EcoTipForm/EcoTipForm'
import { useUpdateEcoTipForm } from './useUpdateEcoTipForm'

type UpdateEcoTipFormProps = {
  ecoTipId: number
}

type LoadedEcoTipFormProps = {
  ecoTipId: number
  data: {
    pl: EcoTip | null
    en: EcoTip | null
  }
}

function LoadedEcoTipForm({
  ecoTipId,
  data,
}: LoadedEcoTipFormProps) {
  const {
    form,
    mutation,
    alert,
  } = useUpdateEcoTipForm(ecoTipId, data)

  return (
    <>
      <EcoTipForm
        form={form}
        loading={mutation.isPending}
        buttonText="Zapisz zmiany"
      />

      <CustomAlert {...alert} />
    </>
  )
}

export default function UpdateEcoTipForm({
  ecoTipId,
}: UpdateEcoTipFormProps) {
  const {
    data,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['ecoTip', ecoTipId],

    queryFn: async () => {
      const [pl, en] = await Promise.all([
        fetchEcoTipById(ecoTipId, 'pl'),
        fetchEcoTipById(ecoTipId, 'en'),
      ])

      if (!pl && !en) {
        throw new Error('Eco tip not found')
      }

      return { pl, en }
    },

    refetchOnWindowFocus: false,
    gcTime: 0,
    retry: false,
  })

  if (isLoading) {
    return <CircularProgress />
  }

  if (isError || !data) {
    return (
      <Alert severity="error">
        Nie udało się pobrać porady ekologicznej.
      </Alert>
    )
  }

  return (
    <LoadedEcoTipForm
      key={ecoTipId}
      ecoTipId={ecoTipId}
      data={data}
    />
  )
}