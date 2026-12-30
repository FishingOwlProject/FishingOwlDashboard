import {
  Box,
  Checkbox,
  FormControlLabel,
  TextField,
  Typography,
} from '@mui/material'

import type { QuizLevel } from '../../../api/quiz/educationQuiz'

type QuizSettingsProps = {
  levels: QuizLevel[]
  toggleLevel: (level: QuizLevel) => void
  passingScore: string
  setPassingScore: (value: string) => void
  disabled: boolean
}

export default function QuizSettings({
  levels,
  toggleLevel,
  passingScore,
  setPassingScore,
  disabled,
}: QuizSettingsProps) {
  const levelCards = [
    {
      value: 'beginner' as QuizLevel,
      title: 'Początkujący',
      description: 'Podstawowa wiedza i proste zagadnienia.',
    },
    {
      value: 'advanced' as QuizLevel,
      title: 'Zaawansowany',
      description: 'Trudniejsze pytania i bardziej szczegółowa wiedza.',
    },
  ]

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 2.5,
      }}
    >
      <Box>
        <Typography sx={{ fontWeight: 700, mb: 0.5 }}>
          Poziom trudności
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
          Możesz wybrać jeden lub oba poziomy trudności.
        </Typography>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, minmax(0, 1fr))',
            },
            gap: 1.5,
          }}
        >
          {levelCards.map((level) => {
            const selected = levels.includes(level.value)

            return (
              <Box
                key={level.value}
                sx={{
                  border: '1px solid',
                  borderColor: selected ? 'primary.main' : 'divider',
                  borderRadius: 2,
                  bgcolor: selected ? 'action.selected' : 'background.default',
                  transition: 'border-color 0.2s ease',
                  minWidth: 0,
                }}
              >
                <FormControlLabel
                  disabled={disabled}
                  control={
                    <Checkbox
                      checked={selected}
                      onChange={() => toggleLevel(level.value)}
                      sx={{
                        ml: 0.5,
                        color: 'text.secondary',
                        '&.Mui-checked': {
                          color: 'primary.main',
                        },
                      }}
                    />
                  }
                  label={
                    <Box sx={{ py: 1.5, pr: 1 }}>
                      <Typography sx={{ fontWeight: 700 }}>
                        {level.title}
                      </Typography>

                      <Typography
                        variant="caption"
                        color="text.secondary"
                      >
                        {level.description}
                      </Typography>
                    </Box>
                  }
                  sx={{
                    m: 0,
                    width: '100%',
                    alignItems: 'flex-start',
                    '& .MuiCheckbox-root': {
                      mt: 1.25,
                    },
                    '& .MuiFormControlLabel-label': {
                      flex: 1,
                    },
                  }}
                />
              </Box>
            )
          })}
        </Box>
      </Box>

      <Box
        sx={{
          pt: 2,
          borderTop: '1px solid',
          borderColor: 'divider',
          display: 'flex',
          alignItems: { xs: 'flex-start', sm: 'center' },
          justifyContent: 'space-between',
          flexDirection: { xs: 'column', sm: 'row' },
          gap: 1.5,
        }}
      >
        <Box>
          <Typography sx={{ fontWeight: 700 }}>
            Próg zaliczenia
          </Typography>

          <Typography variant="caption" color="text.secondary">
            Minimalny wynik wymagany do zaliczenia quizu.
          </Typography>
        </Box>

        <TextField
          type="number"
          value={passingScore}
          onChange={(event) => setPassingScore(event.target.value)}
          disabled={disabled}
          required
          size="small"
          sx={{
            width: { xs: '100%', sm: 130 },
            '& .MuiOutlinedInput-root': {
              borderRadius: 2,
              bgcolor: 'background.default',
            },
          }}
          slotProps={{
            htmlInput: { min: 0, max: 100, step: 1 },
            input: {
              endAdornment: (
                <Typography color="text.secondary" sx={{ mr: 1 }}>
                  %
                </Typography>
              ),
            },
          }}
        />
      </Box>
    </Box>
  )
}