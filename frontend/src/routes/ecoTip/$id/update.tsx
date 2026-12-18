import { createFileRoute } from '@tanstack/react-router'
import UpdateEcoTipPage from '../../../Pages/EcoTip/UpdateEcoTipPage'

export const Route = createFileRoute('/ecoTip/$id/update')({
  component: UpdateEcoTipPage,
})