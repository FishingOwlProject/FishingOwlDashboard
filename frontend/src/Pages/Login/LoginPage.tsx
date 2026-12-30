
import { useState } from "react"
import { Box, Typography } from "@mui/material";

import { useLoginForm } from "./hooks/useLoginForm"
import { LoginForm } from "./components/LoginForm"
import { useUserLoginMutation } from "./hooks/useUserLoginMutation"

import type { AuthState } from "../../auth/auth"
import type { UseNavigateResult } from "@tanstack/react-router"

import CustomAlert from "../../Components/Alerts/CustomAlert"

type LoginPageProps = {
  auth: AuthState
  navigate: UseNavigateResult<"/login">
}

export default function LoginPage({
  auth,
  navigate,
}: LoginPageProps) {
  const [alert, setAlert] = useState<{
    visible: boolean
    severity: "success" | "error"
  }>({
    visible: false,
    severity: "success",
  })

  const mutation = useUserLoginMutation(auth, navigate, {
    onLoginSuccess: () => {
      setAlert({
        visible: true,
        severity: "success",
      })
    },

    onLoginError: () => {
      setAlert({
        visible: true,
        severity: "error",
      })
    },
  })

  const form = useLoginForm({
    onSubmit: mutation.mutateAsync,
  })

  return (
  <>
    <Box
      sx={{
        width: '100%',
        maxWidth: 420,
        mx: 'auto',
      }}
    >
      <Typography
        variant="h1"
        sx={{
          fontWeight: 700,
          fontSize: 32,
          mb: 3,
          textAlign: 'center',
        }}
      >
        Logowanie
      </Typography>

      <LoginForm form={form} />
    </Box>

    <CustomAlert
      severity={alert.severity}
      title={
        alert.severity === "success"
          ? "Sukces!"
          : "Błąd logowania"
      }
      message={
        alert.severity === "success"
          ? "Logowanie zakończone pomyślnie."
          : "Nie udało się zalogować. Sprawdź adres e-mail i hasło."
      }
      isVisible={alert.visible}
      onClose={() =>
        setAlert((prev) => ({
          ...prev,
          visible: false,
        }))
      }
    />
  </>
  )}
