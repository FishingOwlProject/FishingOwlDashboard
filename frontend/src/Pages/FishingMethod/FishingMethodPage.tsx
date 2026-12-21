import AddIcon from '@mui/icons-material/Add'
import { Button, Typography } from '@mui/material'
import { useNavigate } from '@tanstack/react-router'

import MainContainer from '../../Components/MainContainer/MainContainer'
import type { FishingEntityType } from './FishingTable/useFishingActions'
import FishingDataTable from './FishingTable/FishingDataTable'

import {
  useFetchFishingMethods,
  useFetchFishingTechniques,
  useFetchFishingRigs,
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
    const rigsQuery = useFetchFishingRigs()

    const methods = methodsQuery.data ?? []
    const techniques = techniquesQuery.data ?? []
    const rigs = rigsQuery.data ?? []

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

  const getTechniqueName = (
    id: number,
    language: 'pl' | 'en',
  ) => {
    return (
      techniques.find(
        (technique) =>
          technique.id === id &&
          technique.language === language,
      )?.title ??
      techniques.find(
        (technique) => technique.id === id,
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

  const rigRows = rigs.map((rig) => {
    const assignedMethods = rig.fishingMethodIds.map(
      (id) => getMethodName(id, rig.language),
    )

    const assignedTechniques =
      rig.fishingTechniqueIds.map(
        (id) => getTechniqueName(id, rig.language),
      )

    return {
      ...rig,
      parentName:
        [...assignedMethods, ...assignedTechniques].join(', ') ||
        'Brak',
    }
  })


  return (
    <MainContainer>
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
                search: {type: 'method'},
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
                search: {type: 'technique'},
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

      <Typography variant="h1">
        Zarządzanie zestawami
      </Typography>

      <Button
        variant="contained"
        size="large"
        startIcon={<AddIcon />}
        onClick={() =>
            navigate({
                to: '/fishingMethod/create',
                search: {type: 'rig'},
            })
        }
      >
        Dodaj zestaw
      </Button>

      <FishingDataTable
        type="rig"
        onEdit={(id) => handleEdit('rig', id)}
        rows={rigRows}
        isLoading={
          rigsQuery.isLoading ||
          methodsQuery.isLoading ||
          techniquesQuery.isLoading
        }
        isError={rigsQuery.isError}
        errorMessage="Nie udało się pobrać zestawów."
        parentColumnName="Metody i podmetody"
      />
    </MainContainer>
  )
}