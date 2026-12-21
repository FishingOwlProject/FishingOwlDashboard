import { createFileRoute } from '@tanstack/react-router'

import FishingMethodPage from '../../Pages/FishingMethod/FishingMethodPage'

export const Route = createFileRoute('/fishingMethod/')({
  component: FishingMethodPage,
})