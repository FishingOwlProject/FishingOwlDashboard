import CustomAlert from "../../../../Components/Alerts/CustomAlert";
import { FishForm, selectLanguageLabels } from "../../../../Components/FishForm/FishForm";
import { useUpdateFishForm } from "./useUpdateFishForm";

type UpdateFishFormProps = {
  fishId: number
}

export default function UpdateFishForm({
  fishId
}: UpdateFishFormProps) {
  const { language, alert, form, mutation } = useUpdateFishForm(fishId)

  const languages = selectLanguageLabels([language])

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