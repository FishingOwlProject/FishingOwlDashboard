
import AddIcon from '@mui/icons-material/Add'
import { Box, Typography } from '@mui/material'

import { ButtonLink } from '../../Components/Links/ButtonLink'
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
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', sm: 'center' },
          flexDirection: { xs: 'column', sm: 'row' },
          gap: 2,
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

        <ButtonLink
          to="/quiz/create"
          variant="contained"
          size="large"
          startIcon={<AddIcon />}
          sx={{
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 650,
            px: 2.5,
            py: 1.2,
          }}
        >
          Dodaj quiz
        </ButtonLink>
      </Box>

      <QuizDataTable />
    </Box>
  )
}
