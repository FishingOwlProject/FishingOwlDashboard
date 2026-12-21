import { createFileRoute } from '@tanstack/react-router'

import CreateFishingMethodPage from '../../Pages/FishingMethod/CreateFishingMethodPage'

import type { FishingEntityType } from '../../Pages/FishingMethod/FishingTable/useFishingActions'

type FishingCreateSearch = {
  type: FishingEntityType
}

export const Route = createFileRoute('/fishingMethod/create')({
  validateSearch: (
    search: Record<string, unknown>,
  ): FishingCreateSearch => ({
    type:
      search.type === 'technique' ||
      search.type === 'rig'
        ? search.type
        : 'method',
  }),

  component: CreateFishingMethodRoute,
})

function CreateFishingMethodRoute() {
  const { type } = Route.useSearch()

  return <CreateFishingMethodPage type={type} />
}