import { createFileRoute } from '@tanstack/react-router'
import { fetchProtectedCatchesSections } from '../../api/protectedCatch/fetchProtectedCatchesSections'
import { queryOptions, useQuery } from '@tanstack/react-query'
import ProtectedCatchesPage from '../../Pages/ProtectedCatch/ProtectedCatchesPage'

const protectedCatchesQueryOptions = queryOptions({
  queryKey: ['protectedCatches'],
  queryFn: () => fetchProtectedCatchesSections(),
})

export const Route = createFileRoute('/protectedCatch/')({  
  component: RouteComponent,
})

function RouteComponent() {
  const { data: protectedCatches } = useQuery(protectedCatchesQueryOptions)
  
  return (
    <ProtectedCatchesPage 
      pageContent={protectedCatches}
    />
  )
}
