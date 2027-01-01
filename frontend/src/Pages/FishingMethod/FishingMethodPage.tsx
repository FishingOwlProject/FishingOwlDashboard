import { useState, useEffect } from 'react'

import { Box } from '@mui/material'

import { useNavigate, useSearch } from '@tanstack/react-router'

import type { FishingEntityType } from './FishingDataList/useFishingActions'
import FishingDataList from './FishingDataList/FishingDataList'
import PageLayout from '../../Components/Page/PageLayout'
import SegmentedTabs from '../../Components/Page/SegmentedTabs'

import {
  useFetchFishingMethods,
  useFetchFishingTechniques,
} from './FishingDataList/useFetchFishingData'

export default function FishingMethodPage() {
  const navigate = useNavigate()
  const search = useSearch({ from: '/fishingMethod/' })

  const [activeTab, setActiveTab] = useState<FishingEntityType>(
    search.type === 'technique' ? 'technique' : 'method',
  )

  useEffect(() => {
    setActiveTab(
      search.type === 'technique' ? 'technique' : 'method',
    )
  }, [search.type])

  // const handleTabChange = (type: FishingEntityType) => {
  //   setActiveTab(type)

  //   navigate({
  //     to: '/fishingMethod',
  //     search: { type },
  //   })
  // }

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
    <PageLayout
      title="Zarządzanie metodami połowu"
      description="Dodawaj, edytuj i zarządzaj metodami oraz podmetodami połowu."
    >
      <SegmentedTabs
        value={activeTab}
        onChange={setActiveTab}
        options={[
          { value: 'method', label: 'Metody połowu' },
          { value: 'technique', label: 'Podmetody połowu' },
        ]}
      />

      <Box
        sx={{
          display: activeTab === 'method' ? 'flex' : 'none',
          flexDirection: 'column',
          gap: 3,
        }}
      >
        <FishingDataList
          type="method"
          rows={methods}
          isLoading={methodsQuery.isLoading}
          isError={methodsQuery.isError}
          errorMessage="Nie udało się pobrać metod połowu."
          onEdit={(id) => handleEdit('method', id)}
          onCreate={() => handleCreate('method')}
        />
      </Box>

      <Box
        sx={{
          display: activeTab === 'technique' ? 'flex' : 'none',
          flexDirection: 'column',
          gap: 3,
        }}
      >
        <FishingDataList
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
    </PageLayout>
  )
}