import { createFileRoute } from '@tanstack/react-router'
import { Typography } from '@mui/material'

export const Route = createFileRoute('/home')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
      <Typography variant="h1">
        Panel administratora FishingOwl
      </Typography>
  )
}