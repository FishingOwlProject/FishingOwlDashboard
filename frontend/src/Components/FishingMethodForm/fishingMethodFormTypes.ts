import type { FishingEntityType } from '../../Pages/FishingMethod/FishingTable/useFishingActions'

export type FishingTranslationFormValues = {
  title: string
  content: string
}

export type FishingMethodFormValues = {
  pl: FishingTranslationFormValues
  en: FishingTranslationFormValues
  fishingMethodId: number | null
  fishingMethodIds: number[]
  fishingTechniqueIds: number[]
}

export type FishingMethodFormProps = {
  type: FishingEntityType
  initialValues?: FishingMethodFormValues
  isEdit?: boolean
  isPending: boolean
  onSubmit: (values: FishingMethodFormValues) => void
  onCancel: () => void
}

export const defaultFishingMethodFormValues: FishingMethodFormValues = {
  pl: {
    title: '',
    content: '',
  },
  en: {
    title: '',
    content: '',
  },
  fishingMethodId: null,
  fishingMethodIds: [],
  fishingTechniqueIds: [],
}