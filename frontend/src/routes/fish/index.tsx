import { createFileRoute } from '@tanstack/react-router'
import FishPage from '../../Pages/FishPage'

export const Route = createFileRoute('/fish/')({
  component: FishPage,
})
