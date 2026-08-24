import { createFileRoute } from '@tanstack/react-router'
import SamplePage2 from '../Pages/SamplePage2'

export const Route = createFileRoute('/sample2')({
  component: SamplePage2,
})
