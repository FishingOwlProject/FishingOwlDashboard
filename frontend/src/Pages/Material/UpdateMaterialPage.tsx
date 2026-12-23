import {
  Alert,
  CircularProgress,
  Typography,
} from '@mui/material'

import { useQuery } from '@tanstack/react-query'

import {
  fetchMaterialVersions,
} from '../../Api/material/materialFiles'

import MaterialForm from './MaterialForm'

type UpdateMaterialPageProps = {
  materialId: number
}

export default function UpdateMaterialPage({
  materialId,
}: UpdateMaterialPageProps) {
  const query = useQuery({
    queryKey: ['material-editor', materialId],
    queryFn: () => fetchMaterialVersions(materialId),
    gcTime: 0,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
  })

  return (
    <>
      <Typography
        variant="h1"
        sx={{ fontWeight: 400 }}
      >
        Edytuj materiał
      </Typography>

      {query.isPending && (
        <CircularProgress />
      )}

      {query.isError && (
        <Alert severity="error">
          {query.error.message}
        </Alert>
      )}

      {query.isSuccess && (
        <MaterialForm
          key={materialId}
          initial={query.data}
        />
      )}
    </>
  )
}