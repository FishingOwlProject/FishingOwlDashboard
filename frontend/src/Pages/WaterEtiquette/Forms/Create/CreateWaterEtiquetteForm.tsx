import CustomAlert from '../../../../Components/Alerts/CustomAlert'
import { WaterEtiquetteForm } from '../../../../Components/WaterEtiquetteForm/WaterEtiquetteForm'
import { useCreateWaterEtiquetteTipForm } from './useCreateWaterEtiquetteTipForm'

export default function CreateWaterEtiquetteForm() {
  const {
    form,
    mutation,
    alert,
  } = useCreateWaterEtiquetteTipForm()

  return (
    <>
      <WaterEtiquetteForm
        form={form}
        loading={mutation.isPending}
        buttonText="Dodaj poradę"
        isEditing={false}
      />

      <CustomAlert {...alert} />
    </>
  )
}