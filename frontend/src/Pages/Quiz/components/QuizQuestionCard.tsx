
import {
  Box,
  Button,
  Divider,
  IconButton,
  Paper,
  TextField,
  Typography,
} from '@mui/material'

import AddIcon from '@mui/icons-material/Add'
import DeleteIcon from '@mui/icons-material/Delete'

import QuizAnswerOption from './QuizAnswerOption'
import type { QuizQuestion } from '../../../types/QuizOption'

type QuizQuestionCardProps = {
  question: QuizQuestion
  questionIndex: number
  disabled: boolean
  onQuestionChange: (
    field: 'content_pl' | 'content_en',
    value: string,
  ) => void
  onOptionChange: (
    optionIndex: number,
    field: 'content_pl' | 'content_en',
    value: string,
  ) => void
  onSetCorrectOption: (optionIndex: number) => void
  onAddOption: () => void
  onRemoveOption: (optionIndex: number) => void
  onRemoveQuestion: () => void
}

export default function QuizQuestionCard({
  question,
  questionIndex,
  disabled,
  onQuestionChange,
  onOptionChange,
  onSetCorrectOption,
  onAddOption,
  onRemoveOption,
  onRemoveQuestion,
}: QuizQuestionCardProps) {
  const textFieldSx = {
    '& .MuiOutlinedInput-root': {
      borderRadius: 2,
      backgroundColor: 'background.default',
    },
  }

  return (
    <Paper
      variant="outlined"
      sx={{
        p: { xs: 2, sm: 2.5 },
        borderRadius: 2.5,
        boxShadow: 'none',
        borderColor: 'divider',
        bgcolor: 'background.paper',
        minWidth: 0,
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Box>
            <Typography sx={{ fontWeight: 700 }}>
              Pytanie {questionIndex + 1}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {question.options.length} odpowiedzi
            </Typography>
          </Box>

          <IconButton
            onClick={onRemoveQuestion}
            disabled={disabled}
            aria-label="Usuń pytanie"
            size="small"
            sx={{
              color: 'text.secondary',
              borderRadius: 2,
              '&:hover': {
                color: 'error.main',
                bgcolor: 'action.hover',
              },
            }}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Box>

        <Divider />

        <Box>
          <Typography sx={{ fontWeight: 700, mb: 0.5 }}>
            Treść pytania
          </Typography>

          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: 'block', mb: 1.5 }}
          >
            Uzupełnij treść w obu językach.
          </Typography>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: 'minmax(0, 1fr)',
                sm: 'repeat(2, minmax(0, 1fr))',
              },
              gap: 1.5,
            }}
          >
            <TextField
              label="Treść pytania po polsku"
              value={question.content_pl}
              onChange={(event) =>
                onQuestionChange('content_pl', event.target.value)
              }
              disabled={disabled}
              multiline
              minRows={2}
              required
              fullWidth
              sx={textFieldSx}
            />

            <TextField
              label="Question in English"
              value={question.content_en}
              onChange={(event) =>
                onQuestionChange('content_en', event.target.value)
              }
              disabled={disabled}
              multiline
              minRows={2}
              required
              fullWidth
              sx={textFieldSx}
            />
          </Box>
        </Box>

        <Divider />

        <Box>
          <Box sx={{ mb: 1.5 }}>
            <Typography sx={{ fontWeight: 700 }}>
              Odpowiedzi
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Zaznacz jedną prawidłową odpowiedź.
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: 'minmax(0, 1fr)',
                xl: 'repeat(2, minmax(0, 1fr))',
              },
              gap: 1.5,
            }}
          >
            {question.options.map((option, optionIndex) => (
              <QuizAnswerOption
                key={optionIndex}
                option={option}
                optionIndex={optionIndex}
                disabled={disabled}
                onChange={(field, value) =>
                  onOptionChange(optionIndex, field, value)
                }
                onSetCorrect={() => onSetCorrectOption(optionIndex)}
                onRemove={() => onRemoveOption(optionIndex)}
              />
            ))}
          </Box>
        </Box>

        <Button
          type="button"
          variant="outlined"
          startIcon={<AddIcon />}
          onClick={onAddOption}
          disabled={disabled}
          sx={{
            alignSelf: 'flex-start',
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 650,
            borderStyle: 'dashed',
            borderColor: 'divider',
            color: 'text.secondary',
            px: 2,
            py: 1,
            '&:hover': {
              borderStyle: 'dashed',
              borderColor: 'primary.main',
              bgcolor: 'action.hover',
              color: 'primary.main',
            },
          }}
        >
          Dodaj odpowiedź
        </Button>
      </Box>
    </Paper>
  )
}
