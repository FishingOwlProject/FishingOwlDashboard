import { createFileRoute } from '@tanstack/react-router'
import MaterialPage from '../../Pages/Material/MaterialPage'

export const Route = createFileRoute('/material/')({
  validateSearch: (search): { added?: boolean } =>
    search.added === true ? { added: true } : {},
  component: MaterialPage,
})