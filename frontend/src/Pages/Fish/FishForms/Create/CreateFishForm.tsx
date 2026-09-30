import { FishForm } from '../../../../Components/FishForm/FishForm'
import { useCreateFishForm } from './useCreateFishForm'
import CustomAlert from '../../../../Components/Alerts/CustomAlert'

export default function CreateFishForm() {
  const { form, mutation, alert } = useCreateFishForm()

  return (
    <>
      <FishForm
        form={form}
        loading={mutation.isPending}
        buttonText="Create Fish"
      />
      
      <CustomAlert
        isVisible={alert.isVisible}
        message={alert.message}
        onClose={alert.onClose}
        severity={alert.severity} 
      />
    </>
  )
}
