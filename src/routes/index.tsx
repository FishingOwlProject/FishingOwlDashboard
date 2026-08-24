import { createFileRoute } from '@tanstack/react-router'
import MainContainer from '../Components/MainContainer/MainContainer'

export const Route = createFileRoute('/')({
  component: MainContainer,
})

