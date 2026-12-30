
import { useState } from 'react'

import {
  Box,
  Tab,
  Tabs,
  Typography,
} from '@mui/material'

import { useNavigate } from '@tanstack/react-router'

import type { FishingEntityType } from './FishingTable/useFishingActions'
import FishingDataTable from './FishingTable/FishingDataTable'

import {
  useFetchFishingMethods,
  useFetchFishingTechniques,
} from './FishingTable/useFetchFishingData'

export default function FishingMethodPage() {
  const navigate = useNavigate()

  const [activeTab, setActiveTab] = useState<FishingEntityType>('method')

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

  const handleCreate = (type: FishingEntityType) => {
    navigate({
      to: '/fishingMethod/create',
      search: { type },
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
        gap: 3,
        width: '100%',
      }}
    >
      {/* NAGŁÓWEK */}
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
          Dodawaj, edytuj i zarządzaj metodami oraz podmetodami połowu.
        </Typography>
      </Box>

      {/* PRZEŁĄCZNIK */}
      <Box
        sx={{
          display: 'flex',
          gap: 1,
          p: 0.75,
          borderRadius: 2,
          backgroundColor: '#1F2937',
          width: 'fit-content',
          maxWidth: '100%',
        }}
      >
        <Box
          onClick={() => setActiveTab('method')}
          sx={{
            px: 3,
            py: 1.25,
            borderRadius: 1.5,
            cursor: 'pointer',
            backgroundColor:
              activeTab === 'method' ? '#5D87FF' : 'transparent',
            color:
              activeTab === 'method' ? '#FFFFFF' : '#9CA3AF',
            fontWeight: 650,
            textAlign: 'center',
            transition: 'all 0.2s ease',
            '&:hover': {
              backgroundColor:
                activeTab === 'method' ? '#5D87FF' : '#273449',
            },
          }}
        >
          Metody połowu
        </Box>

        <Box
          onClick={() => setActiveTab('technique')}
          sx={{
            px: 3,
            py: 1.25,
            borderRadius: 1.5,
            cursor: 'pointer',
            backgroundColor:
              activeTab === 'technique' ? '#5D87FF' : 'transparent',
            color:
              activeTab === 'technique' ? '#FFFFFF' : '#9CA3AF',
            fontWeight: 650,
            textAlign: 'center',
            transition: 'all 0.2s ease',
            '&:hover': {
              backgroundColor:
                activeTab === 'technique' ? '#5D87FF' : '#273449',
            },
          }}
        >
          Podmetody połowu
        </Box>
      </Box>

      {/* LISTA METOD */}
      <Box
        sx={{
          display: activeTab === 'method' ? 'block' : 'none',
        }}
      >
        <FishingDataTable
          type="method"
          rows={methods}
          isLoading={methodsQuery.isLoading}
          isError={methodsQuery.isError}
          errorMessage="Nie udało się pobrać metod połowu."
          onEdit={(id) => handleEdit('method', id)}
          onCreate={() => handleCreate('method')}
        />
      </Box>

      {/* LISTA PODMETOD */}
      <Box
        sx={{
          display: activeTab === 'technique' ? 'block' : 'none',
        }}
      >
        <FishingDataTable
          type="technique"
          rows={techniqueRows}
          isLoading={
            techniquesQuery.isLoading ||
            methodsQuery.isLoading
          }
          isError={techniquesQuery.isError}
          errorMessage="Nie udało się pobrać podmetod połowu."
          parentColumnName="Metoda połowu"
          onEdit={(id) => handleEdit('technique', id)}
          onCreate={() => handleCreate('technique')}
        />
      </Box>
    </Box>
  )
}
