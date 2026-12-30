import { Alert, CircularProgress } from '@mui/material'
import { useQuery } from '@tanstack/react-query'



import CustomAlert from '../../../../Components/Alerts/CustomAlert'
import { fetchWaterEtiquetteById } from '../../../../api/waterEtiquette/fetchWaterEtiquetteById'
import { WaterEtiquetteForm } from '../../../../Components/WaterEtiquetteForm/WaterEtiquetteForm'
import type { WaterEtiquette } from '../../../../api/waterEtiquette/waterEtiquetteSchema'
import { useUpdateWaterEtiquetteForm } from './useUpdateWaterEtiquetteForm'


type WaterEtiquetteTipFormProps = {
  waterEtiquetteId: number
}

type LoadedWaterEtiquetteFormProps = {
  waterEtiquetteId: number
  data: {
    pl: WaterEtiquette | null
    en: WaterEtiquette | null
  }
}

function LoadedWaterEtiquetteForm({
  waterEtiquetteId,
  data,
}: LoadedWaterEtiquetteFormProps) {
  const {
    form,
    mutation,
    alert,
  } = useUpdateWaterEtiquetteForm(waterEtiquetteId, data)

  return (
    <>
      <WaterEtiquetteForm
        form={form}
        loading={mutation.isPending}
        buttonText="Zapisz zmiany"
        isEditing={true}
      />

      <CustomAlert {...alert} />
    </>
  )
}

export default function WaterEtiquetteTipForm({
  waterEtiquetteId: waterEtiquetteId,
}: WaterEtiquetteTipFormProps) {
  const {
    data,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['waterEtiquette', waterEtiquetteId],

    queryFn: async () => {
      const [pl, en] = await Promise.all([
        fetchWaterEtiquetteById(waterEtiquetteId, 'pl'),
        fetchWaterEtiquetteById(waterEtiquetteId, 'en'),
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
        Nie udało się pobrać porady.
      </Alert>
    )
  }

  return (
    <LoadedWaterEtiquetteForm
      key={waterEtiquetteId}
      waterEtiquetteId={waterEtiquetteId}
      data={data}
    />
  )
}