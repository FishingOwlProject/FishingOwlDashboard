
export type QuizOption = {
  content_pl: string
  content_en: string
  is_correct: boolean
}

export type QuizQuestion = {
  content_pl: string
  content_en: string
  options: QuizOption[]
}
