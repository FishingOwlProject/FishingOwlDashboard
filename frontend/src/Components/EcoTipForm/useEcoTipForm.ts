import { useAppForm } from '../Form/form'
import {
  defaultEcoTipValues,
  type EcoTipFormValues,
} from './ecoTipFormTypes'

type UseEcoTipFormOptions = {
  initialValues?: EcoTipFormValues
  onSubmit: (ecoTip: EcoTipFormValues) => void
}

export const useEcoTipForm = ({
  initialValues,
  onSubmit,
}: UseEcoTipFormOptions) => {
  const form = useAppForm({
    defaultValues: initialValues ?? defaultEcoTipValues,

    onSubmit: async ({ value }) => {
      onSubmit(value)
    },
  })

  return { form }
}