// TODO: Change the function to use language avaiable after loging in
export const Language = {
  'PL':'pl',
  'EN': 'en'
} as const

export type Language = (typeof Language)[keyof typeof Language]

export const useLanguage = (): Language => {
  const language = localStorage.getItem('language')

  if (!language) {
    localStorage.setItem('language', Language.PL)
    return Language.PL
  }

  return language as Language
}