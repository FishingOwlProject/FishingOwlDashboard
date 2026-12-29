import { useAppForm } from '../Form/form'
import { defaultWaterEtiquetteValues, type WaterEtiquetteFormValues } from './waterEtiquetteFormTypes'

type UseWaterEtiquetteFormOptions = {
  initialValues?: WaterEtiquetteFormValues
  onSubmit: (waterEtiquette: WaterEtiquetteFormValues) => void
}

export const useWaterEtiquetteForm = ({
  initialValues,
  onSubmit,
}: UseWaterEtiquetteFormOptions) => {
  const form = useAppForm({
    defaultValues: initialValues ?? defaultWaterEtiquetteValues,

    onSubmit: async ({ value }) => {
      onSubmit(value)
    },
  })

  return { form }
}