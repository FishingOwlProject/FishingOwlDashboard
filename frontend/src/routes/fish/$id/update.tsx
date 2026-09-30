import { createFileRoute } from '@tanstack/react-router'
import UpdateFishPage from '../../../Pages/Fish/UpdateFishPage'

export const Route = createFileRoute('/fish/$id/update')({
  component: UpdateFishPage,
})
