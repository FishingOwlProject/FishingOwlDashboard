
import { createFileRoute } from '@tanstack/react-router'

import FishingMethodPage from '../../Pages/FishingMethod/FishingMethodPage'

export const Route = createFileRoute('/fishingMethod/')({
  validateSearch: (search: Record<string, unknown>) => ({
    type:
      search.type === 'technique'
        ? 'technique' as const
        : 'method' as const,
  }),
  component: FishingMethodPage,
})
