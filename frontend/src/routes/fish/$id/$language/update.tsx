import { createFileRoute } from '@tanstack/react-router'
import UpdateFishPage from '../../../../Pages/Fish/UpdateFishPage'

const UpdateFishRoute = () => {
  const { id, language } = Route.useParams()

  return <UpdateFishPage fishId={Number(id)} language={language} />
}

export const Route = createFileRoute('/fish/$id/$language/update')({
  component: UpdateFishRoute,
})

