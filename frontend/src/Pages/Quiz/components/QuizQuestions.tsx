import { Box, Button } from '@mui/material'

import AddIcon from '@mui/icons-material/Add'

import QuizQuestionCard from './QuizQuestionCard'
import type { QuizQuestion } from '../../../types/QuizOption'
import { dashedButtonSx } from '../../../Components/Page/formStyles'
import StatusChip from '../../../Components/Page/StatusChip'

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
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Box sx={{ alignSelf: 'flex-start' }}>
        <StatusChip label={`Liczba pytań: ${questions.length}`} />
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
        sx={dashedButtonSx}
      >
        Dodaj kolejne pytanie
      </Button>
    </Box>
  )
}
