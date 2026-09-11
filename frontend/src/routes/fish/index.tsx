import { createFileRoute } from '@tanstack/react-router'
import FishPage from '../../Pages/Fish/FishPage'

export const Route = createFileRoute('/fish/')({
  component: FishPage,
})
