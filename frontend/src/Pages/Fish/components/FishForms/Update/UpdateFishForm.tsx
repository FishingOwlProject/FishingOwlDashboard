import CustomAlert from "../../../../../Components/Alerts/CustomAlert";
import { FishForm, selectLanguageLabels } from "../../../../../Components/FishForm/FishForm";
import { Language } from "../../../../../hooks/useLanguage";
import { useUpdateFishForm } from "./useUpdateFishForm";

type UpdateFishFormProps = {
  fishId: number
  language: string
}

export default function UpdateFishForm({
  fishId,
  language
}: UpdateFishFormProps) {
  const { alert, form, mutation } = useUpdateFishForm(fishId, language)

  const languages = selectLanguageLabels([language as Language])

  return (
    <>
      <FishForm 
        form={form}
        loading={mutation.isPending}
        buttonText='Zapisz zmiany'
        languages={languages}
      />

      <CustomAlert 
        {...alert}
      />
    </>
  )
}