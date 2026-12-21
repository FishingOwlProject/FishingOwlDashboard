import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/protectedCatch/$language')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/protectedCatch/$language"!</div>
}
