import { FishForm, selectLanguageLabels } from '../../../../Components/FishForm/FishForm'
import { useCreateFishForm } from './useCreateFishForm'
import CustomAlert from '../../../../Components/Alerts/CustomAlert'

export default function CreateFishForm() {
  const { form, mutation, alert } = useCreateFishForm()

  const languages = selectLanguageLabels([])
  
  return (
    <>
      <FishForm
        form={form}
        loading={mutation.isPending}
        buttonText="Create Fish"
        languages={languages}
      />
      
      <CustomAlert
        {...alert}
      />
    </>
  )
}
