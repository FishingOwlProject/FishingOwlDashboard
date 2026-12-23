import { protectedCatchCreateSchema, type ProtectedCatchCreate } from '../../../../../api/protectedCatch/protectedCatchCreateSchema'
import { useAppForm } from '../../../../../Components/Form/form'
import { defaultProtectedCatchCreateValues } from './protectedCatchCreateFormTypes'

type UseProtectedCatchCreateFormOptions = {
  onSubmit: (values: ProtectedCatchCreate) => Promise<void>
}

export const useProtectedCatchCreateForm = ({
  onSubmit,
}: UseProtectedCatchCreateFormOptions) => {
  const form = useAppForm({
    defaultValues: {
      ...defaultProtectedCatchCreateValues,
    },

    validators: {
      onSubmit: protectedCatchCreateSchema,
    },

    onSubmitInvalid: ({ formApi }) => {
      console.log('Protected catch creation blocked!')
      console.log('Errors:', formApi.state.errors)
      console.log('Field errors:', formApi.state.fieldMeta)
    },

    onSubmit: async ({ value }) => {
      await onSubmit(value)
    },
  })

  return { form }
}