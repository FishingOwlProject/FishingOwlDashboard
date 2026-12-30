
import { useQuery } from '@tanstack/react-query'

import {
  educationQuizzesQueryKey,
  fetchEducationQuizzes,
  type EducationQuiz,
} from '../api/quiz/educationQuiz'

export const useFetchEducationQuizzes = () => {
  return useQuery<EducationQuiz[]>({
    queryKey: educationQuizzesQueryKey,
    queryFn: fetchEducationQuizzes,
  })
}
