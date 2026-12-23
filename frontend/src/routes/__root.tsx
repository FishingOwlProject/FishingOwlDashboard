import { Outlet, createRootRouteWithContext, redirect } from '@tanstack/react-router'
import type { AuthState } from '../auth/auth'
import MainContainer from '../Components/MainContainer/MainContainer'
import type { QueryClient } from '@tanstack/react-query'
import { SaveSuccessProvider } from '../Components/Alerts/SaveSuccessProvider'

interface MyRouterContext {
  auth: AuthState,
  queryClient: QueryClient
}


export const Route = createRootRouteWithContext<MyRouterContext>()({
  beforeLoad: ({ context, location }) => {
    const publicRoutes = ['/', '/login']

    if (
      !context.auth.isAuthenticated &&
      !publicRoutes.includes(location.pathname)
    ) {
      throw redirect({
        to: '/login',
        search: {
          redirect: location.href,
        },
        replace: true,
      })
    }
  },

  component: RootComponent,
})

function RootComponent() {
  return (
    <SaveSuccessProvider>
      <MainContainer>
        <Outlet />
      </MainContainer>
    </SaveSuccessProvider>
  )
}