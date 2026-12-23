import { Outlet, createRootRouteWithContext } from '@tanstack/react-router'
import type { AuthState } from '../auth/auth'
import MainContainer from '../Components/MainContainer/MainContainer'
import type { QueryClient } from '@tanstack/react-query'

interface MyRouterContext {
  auth: AuthState,
  queryClient: QueryClient
}


export const Route = createRootRouteWithContext<MyRouterContext>()({
  component: RootComponent,
})

function RootComponent() {
  return (
    <MainContainer>
      <Outlet />
    </MainContainer>
  )
}
