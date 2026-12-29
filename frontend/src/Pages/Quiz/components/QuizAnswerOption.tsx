
import {
  Box,
  IconButton,
  Radio,
  TextField,
  Typography,
} from '@mui/material'

import DeleteIcon from '@mui/icons-material/Delete'

import type { QuizOption } from '../../../types/QuizOption'

type QuizAnswerOptionProps = {
  option: QuizOption
  optionIndex: number
  disabled: boolean
  onChange: (
    field: 'content_pl' | 'content_en',
    value: string,
  ) => void
  onSetCorrect: () => void
  onRemove: () => void
}

export default function QuizAnswerOption({
  option,
  optionIndex,
  disabled,
  onChange,
  onSetCorrect,
  onRemove,
}: QuizAnswerOptionProps) {
  const textFieldSx = {
    '& .MuiOutlinedInput-root': {
      borderRadius: 2,
      backgroundColor: 'background.default',
    },
  }

  return (
    <Box
      sx={{
        p: 1.75,
        border: option.is_correct ? '2px solid' : '1px solid',
        borderColor: option.is_correct ? 'success.main' : 'divider',
        borderRadius: 2.5,
        bgcolor: 'background.paper',
        display: 'flex',
        flexDirection: 'column',
        gap: 1.5,
        transition: 'border-color 0.2s ease',
        minWidth: 0,
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Radio
            checked={option.is_correct}
            onChange={onSetCorrect}
            disabled={disabled}
            color="success"
            size="small"
            sx={{ p: 0.5 }}
          />

          <Typography
            variant="body2"
            sx={{
              fontWeight: 700,
              color: option.is_correct ? 'success.main' : 'text.primary',
            }}
          >
            Odpowiedź {optionIndex + 1}
          </Typography>

          {option.is_correct && (
            <Typography
              variant="caption"
              sx={{
                color: 'success.main',
                fontWeight: 700,
              }}
            >
              Poprawna
            </Typography>
          )}
        </Box>

        <IconButton
          size="small"
          onClick={onRemove}
          disabled={disabled}
          aria-label="Usuń odpowiedź"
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

      <TextField
        label="Treść po polsku"
        value={option.content_pl}
        onChange={(event) =>
          onChange('content_pl', event.target.value)
        }
        disabled={disabled}
        required
        fullWidth
        size="small"
        sx={textFieldSx}
      />

      <TextField
        label="Answer in English"
        value={option.content_en}
        onChange={(event) =>
          onChange('content_en', event.target.value)
        }
        disabled={disabled}
        required
        fullWidth
        size="small"
        sx={textFieldSx}
      />
    </Box>
  )
}
