import { createFileRoute } from '@tanstack/react-router'
import UpdateWaterEtiquettePage from '../../../Pages/WaterEtiquette/UpdateWaterEtiquettePage'

export const Route = createFileRoute('/waterEtiquette/$id/update')({
  component: UpdateWaterEtiquettePage,
})