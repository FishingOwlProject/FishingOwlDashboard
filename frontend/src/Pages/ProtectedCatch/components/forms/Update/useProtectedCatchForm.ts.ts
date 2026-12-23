import { protectedCatchUpdateSchema, type ProtectedCatchUpdate } from '../../../../../api/protectedCatch/protectedCatchUpdateSchema.ts.ts'
import { useAppForm } from '../../../../../Components/Form/form.ts'
import { defaultProtectedCatchValues } from './protectedCatchFormTypes.ts'

type UseProtectedCatchFormOptions = {
  initialValues?: ProtectedCatchUpdate
  onSubmit: (values: ProtectedCatchUpdate) => void
}

export const useProtectedCatchForm = ({
  initialValues,
  onSubmit,
}: UseProtectedCatchFormOptions) => {
  const form = useAppForm({
    defaultValues: {
      ...(initialValues ?? defaultProtectedCatchValues),
    },

    validators: {
      onSubmit: protectedCatchUpdateSchema,
    },

    onSubmitInvalid: ({ formApi }) => {
      console.log('Protected catch form submission blocked!')
      console.log('Errors:', formApi.state.errors)
      console.log('Field errors:', formApi.state.fieldMeta)
    },

    onSubmit: async ({ value }) => {
      onSubmit(value)
    },
  })

  return { form }
}