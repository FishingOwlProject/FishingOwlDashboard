import {
  useFetchFishingMethods,
  useFetchFishingTechniques,
  useFetchFishingRigs,
} from '../../Pages/FishingMethod/FishingTable/useFetchFishingData'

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
  const techniquesQuery = useFetchFishingTechniques()
  const rigsQuery = useFetchFishingRigs()

  const methods = methodsQuery.data ?? []
  const techniques = techniquesQuery.data ?? []
  const rigs = rigsQuery.data ?? []

  const uniqueMethods = getUniqueEntries(methods)

  const uniqueTechniques = getUniqueEntries(techniques)

  const methodsWithTechniques = new Set(
    techniques.map(
      (technique) => technique.fishingMethodId,
    ),
  )

  const methodsWithRigs = new Set(
    rigs.flatMap(
      (rig) => rig.fishingMethodIds,
    ),
  )

  const methodsForTechniques = uniqueMethods.filter(
    (method) => !methodsWithRigs.has(method.id),
  )

  const methodsForRigs = uniqueMethods.filter(
    (method) => !methodsWithTechniques.has(method.id),
  )

  const techniquesForRigs = uniqueTechniques

  return {
    methodsForTechniques,
    methodsForRigs,
    techniquesForRigs,

    isLoading:
      methodsQuery.isLoading ||
      techniquesQuery.isLoading ||
      rigsQuery.isLoading,

    isError:
      methodsQuery.isError ||
      techniquesQuery.isError ||
      rigsQuery.isError,
  }
}