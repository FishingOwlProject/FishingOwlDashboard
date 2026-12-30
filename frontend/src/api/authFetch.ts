
import { getApiUrl } from "./getApiUrl"
import { refreshToken } from "./user/tokenApi"

let accessToken: string | null = null
let version = 0 // changes on every login and logout
let handleExpired = () => {}

export const setAccessToken = (token: string | null) => {
  version += 1
  accessToken = token
}

export const onSessionExpired = (handler: () => void) => {
  handleExpired = handler
}

export const renewSession = async () => {
  const startedAt = version
  const session = await refreshToken()

  if (startedAt !== version) return null // user logged in or out meanwhile

  accessToken = session?.access_token ?? null
  return session
}

export const authFetch = async (path: string, init: RequestInit = {}) => {
  const send = () => {
    const headers = new Headers(init.headers)
    if (accessToken) headers.set('Authorization', `Bearer ${accessToken}`)
    return fetch(`${getApiUrl()}${path}`, { ...init, headers })
  }

  const response = await send()
  
  if (response.status !== 401) 
    return response

  const startedAt = version
  
  if (await renewSession())
    return send()
  
  if (startedAt === version) 
    handleExpired()
  
  return response
}