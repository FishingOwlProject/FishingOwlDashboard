import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/protectedCatch/create')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/protectedCatch/create"!</div>
}
