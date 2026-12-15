import CssBaseline from '@mui/material/CssBaseline'
import { AuthProvider, useAuth } from './auth/auth';
import { RouterProvider } from '@tanstack/react-router';
import { router } from './router';
import { ThemeProvider } from '@emotion/react';
import { theme } from './theme';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const client = new QueryClient()

function InnerApp() {
  const auth = useAuth()
  
  return (
     <>
      <ThemeProvider theme={theme}>
        <CssBaseline enableColorScheme />
        <QueryClientProvider client={client}>
          <RouterProvider router={router} context={{ auth }} />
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
