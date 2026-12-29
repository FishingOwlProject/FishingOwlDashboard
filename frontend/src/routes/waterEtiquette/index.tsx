import { createFileRoute } from '@tanstack/react-router'
import WaterEtiquettePage from '../../Pages/WaterEtiquette/WaterEtiquettePage'

export const Route = createFileRoute('/waterEtiquette/')({
  component: WaterEtiquettePage,
})