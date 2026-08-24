import { createFileRoute } from '@tanstack/react-router'
import SamplePage from '../Pages/SamplePage'

export const Route = createFileRoute('/sample')({
  component: SamplePage,
})
