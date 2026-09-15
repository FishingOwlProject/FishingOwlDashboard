import { createFileRoute } from '@tanstack/react-router'
import FishCreatePage from '../../Pages/Fish/CreateFishPage'

export const Route = createFileRoute('/fish/create')({
  component: FishCreatePage,
})