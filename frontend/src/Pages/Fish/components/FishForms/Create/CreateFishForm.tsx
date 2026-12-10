import CustomAlert from '../../../../../Components/Alerts/CustomAlert'
import { FishForm, selectLanguageLabels } from '../../../../../Components/FishForm/FishForm'
import { useCreateFishForm } from './useCreateFishForm'

export default function CreateFishForm() {
  const { form, mutation, alert } = useCreateFishForm()

  const languages = selectLanguageLabels([])
  
  return (
    <>
      <FishForm
        form={form}
        loading={mutation.isPending}
        buttonText="Dodaj rybę"
        languages={languages}
      />
      
      <CustomAlert
        {...alert}
      />
    </>
  )
}
