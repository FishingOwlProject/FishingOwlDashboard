import { createFileRoute } from '@tanstack/react-router'
import UpdateRecipePage from '../../../Pages/Recipe/UpdateRecipePage'

export const Route = createFileRoute('/recipe/$id/update')({
  component: UpdateRecipePage,
})