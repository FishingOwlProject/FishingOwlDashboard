import { useMutation } from "@tanstack/react-query"
import type { UseNavigateResult } from "@tanstack/react-router"
import type { AuthState } from "../../../auth/auth"
import type { UserLogin } from "../../../api/user/userSchema"

type LoginMutationOptions = {
  onLoginSuccess: () => void
  onLoginError: () => void
}

export const useUserLoginMutation = (
  auth: AuthState,
  navigate: UseNavigateResult<"/login">,
  options: LoginMutationOptions
) => {
  return useMutation({
    mutationFn: (userLogin: UserLogin) => auth.login(userLogin),

    onSuccess: () => {
      options.onLoginSuccess()

      setTimeout(() => {
        navigate({ to: "/home" })
      }, 1500)
    },

    onError: (error) => {
      console.error("Login failed:", error)
      options.onLoginError()
    }
  })
}
