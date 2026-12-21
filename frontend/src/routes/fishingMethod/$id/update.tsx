import {
  createFileRoute,
  notFound,
} from '@tanstack/react-router'

import UpdateFishingMethodPage from '../../../Pages/FishingMethod/UpdateFishingMethodPage'

import type { FishingEntityType } from '../../../Pages/FishingMethod/FishingTable/useFishingActions'

type FishingUpdateSearch = {
  type: FishingEntityType
}

export const Route = createFileRoute(
  '/fishingMethod/$id/update',
)({
  validateSearch: (
    search: Record<string, unknown>,
  ): FishingUpdateSearch => {
    if (
      search.type !== 'method' &&
      search.type !== 'technique' &&
      search.type !== 'rig'
    ) {
      throw new Error('Nieprawidłowy typ wpisu.')
    }

    return {
      type: search.type,
    }
  },

  component: UpdateFishingMethodRoute,
})

function UpdateFishingMethodRoute() {
  const { id } = Route.useParams()
  const { type } = Route.useSearch()

  const numericId = Number(id)

  if (!Number.isSafeInteger(numericId) || numericId <= 0) {
    throw notFound()
  }

  return (
    <UpdateFishingMethodPage
      type={type}
      id={numericId}
    />
  )
}