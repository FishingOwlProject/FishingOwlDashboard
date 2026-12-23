import { createFileRoute } from '@tanstack/react-router'

import MaterialPage from '../../Pages/Material/MaterialPage'

export const Route = createFileRoute('/material/')({
  component: MaterialPage,
})