import type { Fish } from "../../api/fish/fishSchema";
import { Language } from "../../hooks/useLanguage";

export const defaultFishValues: Fish = {
  id: 0,
  name: '',
  minProtectionLength: 0,
  maxProtectionLength: 0,
  description: '',
  appearance: '',
  feedingPlaces: '',
  preferences: '',
  handling: '',
  language: Language.PL,
  image_file: null,
  image: ''
}