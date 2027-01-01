import { Box, IconButton, Radio, TextField, Typography } from '@mui/material'

import DeleteIcon from '@mui/icons-material/Delete'
import type { QuizOption } from '../../../types/QuizOption'
import { cardSx, deleteButtonSx } from '../../../Components/Page/formStyles'
import StatusChip from '../../../Components/Page/StatusChip'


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
  return (
    <Box
      sx={{
        ...cardSx,
        p: 1.75,
        borderColor: option.is_correct ? 'success.main' : 'divider',
        display: 'flex',
        flexDirection: 'column',
        gap: 1.5,
        transition: 'border-color 0.2s ease',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
          <Radio
            checked={option.is_correct}
            onChange={onSetCorrect}
            disabled={disabled}
            color="success"
            size="small"
            sx={{ p: 0.5 }}
            slotProps={{ input: { 'aria-label': `Odpowiedź ${optionIndex + 1} jest poprawna` } }}
          />

          <Typography variant="body2" sx={{ fontWeight: 700 }}>
            Odpowiedź {optionIndex + 1}
          </Typography>

          {option.is_correct && <StatusChip label="Poprawna" color="success.main" />}
        </Box>

        <IconButton
          size="small"
          onClick={onRemove}
          disabled={disabled}
          aria-label="Usuń odpowiedź"
          sx={deleteButtonSx}
        >
          <DeleteIcon fontSize="small" />
        </IconButton>
      </Box>

      <TextField
        label="Treść po polsku"
        value={option.content_pl}
        onChange={(event) => onChange('content_pl', event.target.value)}
        disabled={disabled}
        required
        fullWidth
        size="small"
      />

      <TextField
        label="Answer in English"
        value={option.content_en}
        onChange={(event) => onChange('content_en', event.target.value)}
        disabled={disabled}
        required
        fullWidth
        size="small"
      />
    </Box>
  )
}
