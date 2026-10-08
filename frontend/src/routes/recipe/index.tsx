import { createFileRoute } from '@tanstack/react-router'
import RecipePage from '../../Pages/Recipe/RecipePage'

export const Route = createFileRoute('/recipe/')({
  component: RecipePage,
})