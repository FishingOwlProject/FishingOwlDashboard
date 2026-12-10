import { createFileRoute } from '@tanstack/react-router'
import CreateMaterialPage from '../../Pages/Material/CreateMaterialPage'

export const Route = createFileRoute('/material/create')({
  component: CreateMaterialPage,
})