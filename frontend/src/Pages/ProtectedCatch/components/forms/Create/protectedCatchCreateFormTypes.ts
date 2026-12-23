import type { ProtectedCatchCreate } from "../../../../../api/protectedCatch/protectedCatchCreateSchema"
import { Language } from "../../../../../hooks/useLanguage"

export const defaultProtectedCatchCreateValues: ProtectedCatchCreate = {
  language: Language.PL,
  sectionTitle: '',
  sectionContent: '',
  isPublished: false,
}

export const protectedCatchLanguageOptions = [
  {
    value: Language.PL,
    label: 'Polski',
  },
  {
    value: Language.EN,
    label: 'Angielski',
  },
]