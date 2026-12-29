
import { Box, TextField, Typography } from '@mui/material'

type QuizBasicInfoProps = {
  titlePl: string
  setTitlePl: (value: string) => void
  descriptionPl: string
  setDescriptionPl: (value: string) => void
  titleEn: string
  setTitleEn: (value: string) => void
  descriptionEn: string
  setDescriptionEn: (value: string) => void
  disabled: boolean
}

export default function QuizBasicInfo({
  titlePl,
  setTitlePl,
  descriptionPl,
  setDescriptionPl,
  titleEn,
  setTitleEn,
  descriptionEn,
  setDescriptionEn,
  disabled,
}: QuizBasicInfoProps) {
  const panelSx = {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    p: { xs: 1.5, sm: 2 },
    border: '1px solid',
    borderColor: 'divider',
    borderRadius: 2.5,
    minWidth: 0,
    bgcolor: 'background.default',
  }

  const fieldSx = {
    width: '100%',
    '& .MuiOutlinedInput-root': {
      borderRadius: 2,
      backgroundColor: 'background.paper',
    },
  }

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr)',
        gap: 2,
        alignItems: 'stretch',
      }}
    >
      <Box sx={panelSx}>
        <Box>
          <Typography sx={{ fontWeight: 700 }}>
            Polski
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Podstawowa wersja językowa
          </Typography>
        </Box>

        <TextField
          label="Tytuł quizu"
          value={titlePl}
          onChange={(event) => setTitlePl(event.target.value)}
          disabled={disabled}
          required
          fullWidth
          sx={fieldSx}
          slotProps={{ htmlInput: { maxLength: 255 } }}
        />

        <TextField
          label="Opis quizu"
          value={descriptionPl}
          onChange={(event) => setDescriptionPl(event.target.value)}
          disabled={disabled}
          multiline
          minRows={4}
          required
          fullWidth
          sx={fieldSx}
        />
      </Box>

      <Box sx={panelSx}>
        <Box>
          <Typography sx={{ fontWeight: 700 }}>
            English
          </Typography>
          <Typography variant="caption" color="text.secondary">
            English version of the quiz
          </Typography>
        </Box>

        <TextField
          label="Quiz title"
          value={titleEn}
          onChange={(event) => setTitleEn(event.target.value)}
          disabled={disabled}
          required
          fullWidth
          sx={fieldSx}
          slotProps={{ htmlInput: { maxLength: 255 } }}
        />

        <TextField
          label="Quiz description"
          value={descriptionEn}
          onChange={(event) => setDescriptionEn(event.target.value)}
          disabled={disabled}
          multiline
          minRows={4}
          required
          fullWidth
          sx={fieldSx}
        />
      </Box>
    </Box>
  )
}
