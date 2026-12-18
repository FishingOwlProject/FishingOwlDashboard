import { createFileRoute } from '@tanstack/react-router'
import CreateEcoTipPage from '../../Pages/EcoTip/CreateEcoTipPage'

export const Route = createFileRoute('/ecoTip/create')({
  component: CreateEcoTipPage,
})