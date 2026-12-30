import { Box, CircularProgress } from '@mui/material'
import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import { loginUser, type AuthUser } from '../Api/user/loginUser'
import { logoutUser } from '../Api/user/tokenApi'
import type { UserLogin } from '../Api/user/userSchema'
import { onSessionExpired, renewSession, setAccessToken } from '../api/authFetch'


export interface AuthState {
  isAuthenticated: boolean
  user: AuthUser | null
  login: (user: UserLogin) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthState | undefined>(
  undefined,
)

export function AuthProvider({
  children,
}: {
  children: ReactNode
}) {
  const [user, setUser] = useState<AuthUser | null>(null)

  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    onSessionExpired(() => setUser(null))

    renewSession()
      .then((session) => {
        if (session) setUser(session.user)
      })
      .catch(() => console.error('Nie udało się zweryfikować sesji.'))
      .finally(() => setIsLoading(false))

  }, [])

  const login = async (credentials: UserLogin) => {
    const response = await loginUser(credentials)
    setAccessToken(response.access_token)
    setUser(response.user)
  }

  const logout = () => {
    setAccessToken(null)
    setUser(null)
    void logoutUser().catch(() =>
      console.error('Nie udało się usunąć ciasteczka sesji.'),
    )
  }

  if (isLoading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
        }}
      >
        <CircularProgress />
      </Box>
    )
  }

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: user !== null,
        user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (context === undefined) {
    throw new Error(
      'useAuth must be used within an AuthProvider',
    )
  }

  return context
}