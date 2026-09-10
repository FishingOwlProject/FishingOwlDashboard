import { createFileRoute } from '@tanstack/react-router'
import FishCreatePage from '../../Pages/FishCreatePage'

export const Route = createFileRoute('/fish/create')({
  component: FishCreatePage,
})