import { getApiUrl } from '../../api/getApiUrl'
import type { AuthUser, LoginResponse } from './loginUser'



const baseUrl = `${getApiUrl()}/api/v1/users`

export const validateToken = async (
  token: string,
): Promise<AuthUser | null> => {
  const response = await fetch(
    `${baseUrl}/validateToken`,
    {
      method: 'POST',
      credentials: 'include',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  )

  if (response.status === 401) {
    return null
  }

  if (!response.ok) {
    throw new Error(
      'Nie udało się zweryfikować tokenu.',
    )
  }

  const data = await response.json()

  return data.valid ? data.user : null
}

let refreshPromise: Promise<LoginResponse | null> | null = null

export const refreshToken = (): Promise<LoginResponse | null> => {
  if (refreshPromise) {
    return refreshPromise
  }

  refreshPromise = (async () => {
    const response = await fetch(
      `${baseUrl}/refreshToken`,
      {
        method: 'POST',
        credentials: 'include',
      },
    )

    if (response.status === 401) {
      return null
    }

    if (!response.ok) {
      throw new Error(
        'Nie udało się odświeżyć tokenu.',
      )
    }

    const data: LoginResponse = await response.json()

    return data
  })().finally(() => {
    refreshPromise = null
  })

  return refreshPromise
}

export const logoutUser = async (): Promise<void> => {
  const response = await fetch(
    `${baseUrl}/logout`,
    {
      method: 'POST',
      credentials: 'include',
    },
  )

  if (!response.ok) {
    throw new Error(
      'Nie udało się zakończyć sesji na serwerze.',
    )
  }
}