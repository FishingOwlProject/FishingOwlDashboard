import { createFileRoute } from '@tanstack/react-router'

import CreateQuizPage from '../../Pages/Quiz/CreateQuizPage'

export const Route = createFileRoute('/quiz/create')({
  component: CreateQuizRoute,
})

function CreateQuizRoute() {
  return <CreateQuizPage />
}