import { createFileRoute } from '@tanstack/react-router'
import UpdateFishPage from '../../../Pages/Fish/UpdateFishPage'

const UpdateFishRoute = () => {
  const { id } = Route.useParams()

  return <UpdateFishPage fishId={Number(id)} />
}

export const Route = createFileRoute('/fish/$id/update')({
  component: UpdateFishRoute,
})

