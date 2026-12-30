import { useMutation } from "@tanstack/react-query"
import type { AuthState } from "../../../auth/auth"
import type { UseNavigateResult } from "@tanstack/react-router"
import type { UserLogin } from "../../../Api/user/userSchema"

export const useUserLoginMutation = (auth: AuthState, navigate: UseNavigateResult<"/login">) => {
  const mutation = useMutation({
    mutationFn: (userLogin: UserLogin) => auth.login(userLogin),
  
    onSuccess: () => {
      console.log('Successfully Logged In')
      navigate({ to: '/home'})
    },
  
    onError: (error) => {
      console.error(`Something went wrong: ${error.message?.split(', ')[1]}`)
    }
  })

  return mutation
} 