import { useAppForm } from "../Form/form"
import { fishSchema, type Fish } from "../../api/fish/fishSchema"
import { defaultFishValues } from "./fishFormTypes"

type UseFishFormOptions = {
  initialValues?: Fish
  onSubmit: (fish: Fish) => void
}

export const useFishForm = ({
  initialValues,
  onSubmit,
}: UseFishFormOptions) => {  
  const form = useAppForm({
    defaultValues: {
      ...(initialValues ?? defaultFishValues),
    },

    validators: {
      onSubmit: fishSchema,
    },

    onSubmitInvalid: ({ formApi }) => {
      console.log('Form submission blocked!')
      console.log('Errors:', formApi.state.errors)
      console.log('Field errors:', formApi.state.fieldMeta)
  },

    onSubmit: async ({ value }) => {
      console.log('Submitting:', value)
      onSubmit(value)
    },
  })

  return { form }
}
