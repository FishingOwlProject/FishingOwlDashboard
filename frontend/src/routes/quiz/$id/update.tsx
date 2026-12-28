
import { createFileRoute } from '@tanstack/react-router'

import UpdateQuizPage from '../../../Pages/Quiz/UpdateQuizPage'

export const Route = createFileRoute('/quiz/$id/update')({
  component: UpdateQuizRoute,
})

function UpdateQuizRoute() {
  const { id } = Route.useParams()

  return (
    <UpdateQuizPage
      quizId={Number(id)}
    />
  )
}
