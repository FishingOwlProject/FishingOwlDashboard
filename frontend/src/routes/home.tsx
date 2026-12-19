import { createFileRoute } from '@tanstack/react-router'
import { Typography } from '@mui/material'
import MainContainer from '../Components/MainContainer/MainContainer'

export const Route = createFileRoute('/home')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <MainContainer>
      <Typography variant="h1">
        Panel administratora FishEdu
      </Typography>
    </MainContainer>
  )
}