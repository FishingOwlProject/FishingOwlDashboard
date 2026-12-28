import { createFileRoute } from '@tanstack/react-router'

import QuizPage from '../../Pages/Quiz/QuizPage'

export const Route = createFileRoute('/quiz/')({
  component: QuizPage,
})