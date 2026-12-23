import { createFileRoute } from '@tanstack/react-router'

import UpdateMaterialPage from '../../../Pages/Material/UpdateMaterialPage'

export const Route = createFileRoute('/material/$id/update')({
  component: UpdateMaterialRoute,
})

function UpdateMaterialRoute() {
  const { id } = Route.useParams()

  return (
    <UpdateMaterialPage
      materialId={Number(id)}
    />
  )
}