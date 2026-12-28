
import AddIcon from '@mui/icons-material/Add'
import { Typography } from '@mui/material'

import { ButtonLink } from '../../Components/Links/ButtonLink'
import QuizDataTable from './QuizDataTable'

export default function QuizPage() {
  return (
    <>
      <Typography variant="h1">
        Zarządzanie quizami
      </Typography>

      <ButtonLink
        to="/quiz/create"
        variant="contained"
        size="large"
        startIcon={<AddIcon />}
      >
        Dodaj quiz
      </ButtonLink>

      <QuizDataTable />
    </>
  )
}
