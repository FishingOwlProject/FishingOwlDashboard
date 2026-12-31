import {
  Alert,
  CircularProgress,
  Typography,
} from '@mui/material'
import { useQuery } from '@tanstack/react-query'

import { fetchEducationQuiz } from '../../api/quiz/educationQuiz'
import QuizForm from './components/QuizForm'

type UpdateQuizPageProps = {
  quizId: number
}

export default function UpdateQuizPage({ quizId }: UpdateQuizPageProps) {
  const query = useQuery({
    queryKey: ['quiz-editor', quizId],
    queryFn: () => fetchEducationQuiz(quizId),
    gcTime: 0,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
  })

  return (
    <>
      <Typography variant="h1" sx={{ fontWeight: 400 }}>
        Edytuj quiz
      </Typography>

      {query.isPending && <CircularProgress />}

      {query.isError && (
        <Alert severity="error">
          {query.error.message}
        </Alert>
      )}

      {query.isSuccess && (
        <QuizForm
          key={quizId}
          initial={query.data}
        />
      )}
    </>
  )
}