
import {
  Box,
  CircularProgress,
} from '@mui/material'

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  type ReactNode,
} from 'react'

import CustomAlert from '../Components/Alerts/CustomAlert'
import { logoutUser, refreshToken, validateToken } from '../api/user/tokenApi'
import { loginUser, type AuthUser } from '../Api/user/loginUser'
import type { UserLogin } from '../Api/user/userSchema'

const TOKEN_KEY = 'auth-token'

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

  const [logoutAlert, setLogoutAlert] = useState(false)

  const sessionVersion = useRef(0)

  useEffect(() => {
    let active = true
    let checking = false

    const checkAuthentication = async () => {
      if (checking) {
        return
      }

      checking = true

      const version = sessionVersion.current

      const isCurrentSession = () =>
        active && version === sessionVersion.current

      try {
        const token = localStorage.getItem(TOKEN_KEY)

        if (!token) {
          if (isCurrentSession()) {
            setUser(null)
          }

          return
        }

        const validatedUser = await validateToken(token)

        if (!isCurrentSession()) {
          return
        }

        if (validatedUser) {
          setUser(validatedUser)
          return
        }

        const refreshedSession = await refreshToken()

        if (!isCurrentSession()) {
          return
        }

        if (refreshedSession) {
          localStorage.setItem(
            TOKEN_KEY,
            refreshedSession.access_token,
          )

          setUser(refreshedSession.user)
          return
        }

        localStorage.removeItem(TOKEN_KEY)
        setUser(null)
      } catch {
        if (isCurrentSession()) {
          console.error(
            'Nie udało się zweryfikować sesji.',
          )

          setUser(null)
        }
      } finally {
        checking = false

        if (isCurrentSession()) {
          setIsLoading(false)
        }
      }
    }

    void checkAuthentication()

    const interval = window.setInterval(() => {
      if (localStorage.getItem(TOKEN_KEY)) {
        void checkAuthentication()
      }
    }, 60_000)

    const handleFocus = () => {
      void checkAuthentication()
    }

    window.addEventListener('focus', handleFocus)

    return () => {
      active = false

      window.clearInterval(interval)

      window.removeEventListener(
        'focus',
        handleFocus,
      )
    }
  }, [])

  const login = async (credentials: UserLogin) => {
    const version = ++sessionVersion.current

    const response = await loginUser(credentials)

    if (version !== sessionVersion.current) {
      return
    }

    localStorage.setItem(
      TOKEN_KEY,
      response.access_token,
    )

    setUser(response.user)
  }

  const logout = () => {
    sessionVersion.current += 1

    localStorage.removeItem(TOKEN_KEY)

    setUser(null)

    setLogoutAlert(true)

    void logoutUser().catch(() => {
      console.error(
        'Nie udało się usunąć ciasteczka sesji.',
      )
    })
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

      <CustomAlert
        severity="success"
        title="Wylogowano pomyślnie!"
        message="Twoja sesja została bezpiecznie zakończona."
        isVisible={logoutAlert}
        onClose={() => setLogoutAlert(false)}
      />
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
