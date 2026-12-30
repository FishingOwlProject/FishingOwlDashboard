
import { Box, Typography } from '@mui/material'

import QuizDataTable from './QuizDataTable'

export default function QuizPage() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 3,
        width: '100%',
      }}
    >
      <Box>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 800,
            letterSpacing: '-0.7px',
            mb: 0.5,
          }}
        >
          Zarządzanie quizami
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Twórz, edytuj i zarządzaj quizami edukacyjnymi.
        </Typography>
      </Box>

      <QuizDataTable />
    </Box>
  )
}
