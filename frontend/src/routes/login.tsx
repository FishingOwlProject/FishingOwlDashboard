import { createFileRoute, redirect } from '@tanstack/react-router'
import LoginPage from '../Pages/Login/LoginPage'

export const Route = createFileRoute('/login')({
    validateSearch: (search) => ({
    redirect: (search.redirect as string) || '/',
  }),
  beforeLoad: ({ context, search }) => {
    // Redirect if already authenticated
    if (context.auth.isAuthenticated) {
      throw redirect({ to: search.redirect })
    }
  },
  
  component: LoginComponent,
})

function LoginComponent() {
  const { auth } = Route.useRouteContext()
  const navigate = Route.useNavigate()

  return (
    <LoginPage 
      auth={auth}
      navigate={navigate}
    />
  )
}
