import { Alert, CircularProgress } from '@mui/material'

import { useQuery } from '@tanstack/react-query'

import { FishForm } from '../../../../../Components/FishForm/FishForm'

import { fetchVersions } from '../../../../../Components/FishForm/fishFormApi'

type UpdateFishFormProps = {
  fishId: number
  language: string
}

export default function UpdateFishForm({
  fishId,
}: UpdateFishFormProps) {
  const query = useQuery({
    queryKey: ['fish-editor', fishId],
    queryFn: () => fetchVersions(fishId),
    gcTime: 0,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
  })

  if (query.isPending) {
    return <CircularProgress />
  }

  if (query.isError) {
    return (
      <Alert severity="error">
        Nie udało się pobrać danych ryby.
      </Alert>
    )
  }

  return (
    <FishForm
      key={fishId}
      initial={query.data}
    />
  )
}