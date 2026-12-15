import { getApiUrl } from "../getApiUrl"
import type { UserLogin } from "./userSchema"

export const loginUser = async (userLogin: UserLogin) => {
  const url = `${getApiUrl()}/api/v1/users/login`

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(userLogin),
  })

  const json = await response.json()
  
  if(!response.ok) {
    throw new Error(json.details[0].message)
  }

  return json 
}