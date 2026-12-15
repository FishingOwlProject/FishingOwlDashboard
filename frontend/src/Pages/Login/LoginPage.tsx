import { Typography } from "@mui/material";
import MainContainer from "../../Components/MainContainer/MainContainer";
import { useLoginForm } from "./hooks/useLoginForm";
import { LoginForm } from "./components/LoginForm";
import { useUserLoginMutation } from "./hooks/useUserLoginMutation";
import type { AuthState } from "../../auth/auth";
import type { UseNavigateResult } from "@tanstack/react-router";

type LoginPageProps = {
  auth: AuthState
  navigate: UseNavigateResult<"/login">
}

export default function LoginPage({
  auth,
  navigate,
}: LoginPageProps) {
  const mutation = useUserLoginMutation(auth, navigate)
  
  const form = useLoginForm({
    onSubmit: mutation.mutateAsync
  })

  return (
    <>
      <MainContainer>
        <Typography 
          variant='h1' 
          sx={{
            fontWeight: 400
          }}
        >
          Logowanie
        </Typography>
        <LoginForm
          form={form}
        />
      </MainContainer>
    </>
  )
}