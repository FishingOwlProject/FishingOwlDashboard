import { Box } from '@mui/material'
import React, { createContext, useContext, useState, useEffect } from 'react'
import { loginUser } from '../api/user/loginUser'
import type { UserLogin } from '../api/user/userSchema'
import { getApiUrl } from '../api/getApiUrl'

interface User {
  email: string
  password: string
}

export interface AuthState {
  isAuthenticated: boolean
  user: User | null
  login: (user: UserLogin) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthState | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

   // Restore auth state on app load
  useEffect(() => {
    const token = localStorage.getItem('auth-token')
    if (token) {
      // Validate token with your API
      fetch(`${getApiUrl()}/api/v1/users/validateToken`, {
        headers: { Authorization: `Bearer ${token}` },
        method: 'POST'
      })
        .then((response) => response.json())
        .then((userData) => {
          if (userData.valid) {
            setUser(userData.user)
            setIsAuthenticated(true)
          } else {
            localStorage.removeItem('auth-token')
          }
        })
        .catch(() => {
          console.error('Something went wrong')
          localStorage.removeItem('auth-token')
        })
        .finally(() => {
          setIsLoading(false)
        })
    } else {
      setIsLoading(false)
    }

    console.log(token)
  }, [])

  // Show loading state while checking auth
  if (isLoading) {
    return (
      <Box>
        Sprawdzanie poufności
      </Box>
    )
  }

  const login = async (user: UserLogin) => {
    // Replace with your authentication logic
    const response = await loginUser(user)

    if (response) {
      console.log(response)
      setUser(response)
      setIsAuthenticated(true)
      // Store token for persistence
      localStorage.setItem('auth-token', response)
    } else {
      throw new Error('Authentication failed')
    }
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem('auth-token')
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}