import AddIcon from '@mui/icons-material/Add'
import { Button, Typography } from '@mui/material'
import { useNavigate } from '@tanstack/react-router'

import type { FishingEntityType } from './FishingTable/useFishingActions'
import FishingDataTable from './FishingTable/FishingDataTable'

import {
  useFetchFishingMethods,
  useFetchFishingTechniques,
} from './FishingTable/useFetchFishingData'

export default function FishingMethodPage() {
  const navigate = useNavigate()

  const handleEdit = (
    type: FishingEntityType,
    id: number,
  ) => {
    navigate({
      to: '/fishingMethod/$id/update',
      params: {
        id: String(id),
      },
      search: {
        type,
      },
    })
  }

  const methodsQuery = useFetchFishingMethods()
  const techniquesQuery = useFetchFishingTechniques()

  const methods = methodsQuery.data ?? []
  const techniques = techniquesQuery.data ?? []

  const getMethodName = (
    id: number,
    language: 'pl' | 'en',
  ) => {
    return (
      methods.find(
        (method) =>
          method.id === id &&
          method.language === language,
      )?.title ??
      methods.find(
        (method) => method.id === id,
      )?.title ??
      `ID: ${id}`
    )
  }

  const techniqueRows = techniques.map((technique) => ({
    ...technique,
    parentName: getMethodName(
      technique.fishingMethodId,
      technique.language,
    ),
  }))

  return (
    <>
      <Typography variant="h1">
        Zarządzanie metodami połowu
      </Typography>

      <Button
        variant="contained"
        size="large"
        startIcon={<AddIcon />}
        onClick={() =>
          navigate({
            to: '/fishingMethod/create',
            search: { type: 'method' },
          })
        }
      >
        Dodaj metodę połowu
      </Button>

      <FishingDataTable
        type="method"
        onEdit={(id) => handleEdit('method', id)}
        rows={methods}
        isLoading={methodsQuery.isLoading}
        isError={methodsQuery.isError}
        errorMessage="Nie udało się pobrać metod połowu."
      />

      <Typography variant="h1">
        Zarządzanie podmetodami połowu
      </Typography>

      <Button
        variant="contained"
        size="large"
        startIcon={<AddIcon />}
        onClick={() =>
          navigate({
            to: '/fishingMethod/create',
            search: { type: 'technique' },
          })
        }
      >
        Dodaj podmetodę połowu
      </Button>

      <FishingDataTable
        type="technique"
        onEdit={(id) => handleEdit('technique', id)}
        rows={techniqueRows}
        isLoading={
          techniquesQuery.isLoading ||
          methodsQuery.isLoading
        }
        isError={techniquesQuery.isError}
        errorMessage="Nie udało się pobrać podmetod połowu."
        parentColumnName="Metoda połowu"
      />
    </>
  )
}