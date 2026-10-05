import { useLanguage } from "../../hooks/useLanguage"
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
  const language = useLanguage()
  
  const form = useAppForm({
    defaultValues: {
      ...(initialValues ?? defaultFishValues),
      language
    },

    validators: {
      onSubmit: fishSchema,
    },

    onSubmit: async ({ value }) => {
      onSubmit({
        ...value,
        language,
      })
    },
  })

  return { form }
}
