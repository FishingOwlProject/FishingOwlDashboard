import { getApiUrl } from '../getApiUrl'
import type { UserLogin } from './userSchema'

export type AuthUser = {
  id: number
  email: string
}

export type LoginResponse = {
  access_token: string
  user: AuthUser
}

export const loginUser = async (
  userLogin: UserLogin,
): Promise<LoginResponse> => {
  const response = await fetch(
    `${getApiUrl()}/api/v1/users/login`,
    {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userLogin),
    },
  )

  const json = await response.json()

  if (!response.ok) {
    throw new Error(
      json?.details?.[0]?.message ??
      'Nie udało się zalogować.',
    )
  }

  return json
}