import {
  useFetchFishingMethods,
} from '../../Pages/FishingMethod/FishingDataList/useFetchFishingData'

type TranslatedEntry = {
  id: number
  title: string
  language: 'pl' | 'en'
}

const getUniqueEntries = <T extends TranslatedEntry>(
  entries: T[],
): T[] => {
  const uniqueEntries = new Map<number, T>()

  for (const entry of entries) {
    if (
      !uniqueEntries.has(entry.id) ||
      entry.language === 'pl'
    ) {
      uniqueEntries.set(entry.id, entry)
    }
  }

  return Array.from(uniqueEntries.values()).sort(
    (first, second) =>
      first.title.localeCompare(second.title, 'pl'),
  )
}

export const useFishingMethodFormOptions = () => {
  const methodsQuery = useFetchFishingMethods()

  const methods = methodsQuery.data ?? []

  return {
    methodsForTechniques: getUniqueEntries(methods),
    isLoading: methodsQuery.isLoading,
    isError: methodsQuery.isError,
  }
}