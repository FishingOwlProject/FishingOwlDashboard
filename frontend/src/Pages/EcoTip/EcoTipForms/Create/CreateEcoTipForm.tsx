import CustomAlert from '../../../../Components/Alerts/CustomAlert'
import { EcoTipForm } from '../../../../Components/EcoTipForm/EcoTipForm'
import { useCreateEcoTipForm } from './useCreateEcoTipForm'

export default function CreateEcoTipForm() {
  const {
    form,
    mutation,
    alert,
  } = useCreateEcoTipForm()

  return (
    <>
      <EcoTipForm
        form={form}
        loading={mutation.isPending}
        buttonText="Dodaj poradę"
      />

      <CustomAlert {...alert} />
    </>
  )
}