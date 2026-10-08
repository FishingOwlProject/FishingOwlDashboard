import { createFileRoute } from '@tanstack/react-router'
import CreateRecipePage from '../../Pages/Recipe/CreateRecipePage'

export const Route = createFileRoute('/recipe/create')({
  component: CreateRecipePage,
})