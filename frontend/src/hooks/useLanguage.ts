// TODO: Change the function to use language avaiable after loging in
export const Language = {
  'PL':'pl',
  'EN': 'en',
  'ALL': 'all'
} as const

export type Language = (typeof Language)[keyof typeof Language]

export const useLanguage = (): Language => {
  return Language.PL
  
  // const language = localStorage.getItem('language')

  // if (!language) {
  //   localStorage.setItem('language', Language.EN)
  //   return Language.EN
  // }

  // return language as Language
}