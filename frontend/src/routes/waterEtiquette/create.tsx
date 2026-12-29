import { createFileRoute } from '@tanstack/react-router'
import CreateWaterEtiquettePage from '../../Pages/WaterEtiquette/CreateWaterEtiquettePage'

export const Route = createFileRoute('/waterEtiquette/create')({
  component: CreateWaterEtiquettePage,
})