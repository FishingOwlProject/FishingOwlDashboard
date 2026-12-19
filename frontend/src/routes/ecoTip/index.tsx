import { createFileRoute } from '@tanstack/react-router'
import EcoTipPage from '../../Pages/EcoTip/EcoTipPage'

export const Route = createFileRoute('/ecoTip/')({
  component: EcoTipPage,
})