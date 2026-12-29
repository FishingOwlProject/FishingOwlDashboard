import CssBaseline from '@mui/material/CssBaseline'
import { AuthProvider, useAuth } from './auth/auth';
import { RouterProvider } from '@tanstack/react-router';
import { queryClient, router } from './router';
import { ThemeProvider } from '@mui/material/styles'
import { theme } from './theme';
import { QueryClientProvider } from '@tanstack/react-query';

function InnerApp() {
  const auth = useAuth()
  
  return (
     <>
      <ThemeProvider theme={theme}>
        <CssBaseline enableColorScheme />
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} context={{ auth, queryClient }} />
        </QueryClientProvider>
      </ThemeProvider>
    </>
  )
}



function App() {
  return (
    <AuthProvider>
      <InnerApp />
    </AuthProvider>
  )
}

export default App
