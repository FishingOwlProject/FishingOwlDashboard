
import { userLoginSchema, type UserLogin } from "../../../api/user/userSchema"
import { useAppForm } from "../../../Components/Form/form"
import { defaultUserLoginValues } from "../userLoginTypes"

type UseLoginFormOptions = {
  initialValues?: UserLogin
  onSubmit: (value: UserLogin) => Promise<unknown>
}

export const useLoginForm = ({
  initialValues,
  onSubmit
}: UseLoginFormOptions) => {
  const form = useAppForm({
      defaultValues: {
        ...(initialValues ?? defaultUserLoginValues),
      },
  
      validators: {
        onSubmit: userLoginSchema,
      },
  
      onSubmitInvalid: ({ formApi }) => {
        console.log('Form submission blocked!')
        console.log('Errors:', formApi.state.errors)
        console.log('Field errors:', formApi.state.fieldMeta)
    },
  
      onSubmit: async ({ value }) => {
        console.log('Submitting:', value)
        await onSubmit(value)
      },
    })

    return form
}