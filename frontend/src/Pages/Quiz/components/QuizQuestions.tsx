
import { Box, Button, Chip, Typography } from '@mui/material'

import AddIcon from '@mui/icons-material/Add'

import QuizQuestionCard from './QuizQuestionCard'
import type { QuizQuestion } from '../../../types/QuizOption'

type QuizQuestionsProps = {
  questions: QuizQuestion[]
  disabled: boolean
  onQuestionChange: (
    questionIndex: number,
    field: 'content_pl' | 'content_en',
    value: string,
  ) => void
  onOptionChange: (
    questionIndex: number,
    optionIndex: number,
    field: 'content_pl' | 'content_en',
    value: string,
  ) => void
  onSetCorrectOption: (
    questionIndex: number,
    optionIndex: number,
  ) => void
  onAddQuestion: () => void
  onRemoveQuestion: (questionIndex: number) => void
  onAddOption: (questionIndex: number) => void
  onRemoveOption: (
    questionIndex: number,
    optionIndex: number,
  ) => void
}

export default function QuizQuestions({
  questions,
  disabled,
  onQuestionChange,
  onOptionChange,
  onSetCorrectOption,
  onAddQuestion,
  onRemoveQuestion,
  onAddOption,
  onRemoveOption,
}: QuizQuestionsProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 1.5,
        }}
      >
        <Box>
          <Typography sx={{ fontWeight: 700 }}>
            Lista pytań
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Zarządzaj pytaniami i odpowiedziami.
          </Typography>
        </Box>

        <Chip
          label={`${questions.length} ${
            questions.length === 1 ? 'pytanie' : 'pytań'
          }`}
          variant="outlined"
          sx={{
            fontWeight: 600,
            borderRadius: 2,
            borderColor: 'divider',
            color: 'text.secondary',
          }}
        />
      </Box>

      {questions.map((question, questionIndex) => (
        <QuizQuestionCard
          key={questionIndex}
          question={question}
          questionIndex={questionIndex}
          disabled={disabled}
          onQuestionChange={(field, value) =>
            onQuestionChange(questionIndex, field, value)
          }
          onOptionChange={(optionIndex, field, value) =>
            onOptionChange(questionIndex, optionIndex, field, value)
          }
          onSetCorrectOption={(optionIndex) =>
            onSetCorrectOption(questionIndex, optionIndex)
          }
          onAddOption={() => onAddOption(questionIndex)}
          onRemoveOption={(optionIndex) =>
            onRemoveOption(questionIndex, optionIndex)
          }
          onRemoveQuestion={() => onRemoveQuestion(questionIndex)}
        />
      ))}

      <Button
        type="button"
        variant="outlined"
        startIcon={<AddIcon />}
        onClick={onAddQuestion}
        disabled={disabled}
        fullWidth
        sx={{
          py: 1.4,
          borderRadius: 2,
          borderStyle: 'dashed',
          borderColor: 'divider',
          color: 'text.secondary',
          textTransform: 'none',
          fontWeight: 650,
          '&:hover': {
            borderStyle: 'dashed',
            borderColor: 'primary.main',
            bgcolor: 'action.hover',
            color: 'primary.main',
          },
        }}
      >
        Dodaj kolejne pytanie
      </Button>
    </Box>
  )
}
