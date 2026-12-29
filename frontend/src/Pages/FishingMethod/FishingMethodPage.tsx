import AddIcon from '@mui/icons-material/Add'
import { Box, Button, Typography } from '@mui/material'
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
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 5,
        width: '100%',
      }}
    >
      {/* Metody połowu */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
          width: '100%',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'center' },
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 2,
          }}
        >
          <Box>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                letterSpacing: '-0.7px',
                mb: 0.5,
              }}
            >
              Zarządzanie metodami połowu
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Dodawaj i zarządzaj metodami połowu.
            </Typography>
          </Box>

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
            sx={{
              borderRadius: 2,
              textTransform: 'none',
              fontWeight: 650,
              px: 2.5,
              py: 1.2,
              width: 'fit-content',
            }}
          >
            Dodaj metodę połowu
          </Button>
        </Box>

        <FishingDataTable
          type="method"
          onEdit={(id) => handleEdit('method', id)}
          rows={methods}
          isLoading={methodsQuery.isLoading}
          isError={methodsQuery.isError}
          errorMessage="Nie udało się pobrać metod połowu."
        />
      </Box>

      {/* Podmetody połowu */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
          width: '100%',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'center' },
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 2,
          }}
        >
          <Box>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                letterSpacing: '-0.7px',
                mb: 0.5,
              }}
            >
              Zarządzanie podmetodami połowu
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Dodawaj i zarządzaj podmetodami przypisanymi do metod połowu.
            </Typography>
          </Box>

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
            sx={{
              borderRadius: 2,
              textTransform: 'none',
              fontWeight: 650,
              px: 2.5,
              py: 1.2,
              width: 'fit-content',
            }}
          >
            Dodaj podmetodę połowu
          </Button>
        </Box>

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
      </Box>
    </Box>
  )
}
