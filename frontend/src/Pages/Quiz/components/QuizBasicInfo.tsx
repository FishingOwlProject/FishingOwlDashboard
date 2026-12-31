import { Box, TextField, Typography } from '@mui/material'
import LanguageChip from '../../../Components/Page/LanguageChip'
import { cardSx } from '../../../Components/Page/formStyles'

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
    ...cardSx,
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    p: { xs: 1.5, sm: 2 },
  } as const

  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: {xs: '1fr', md: '1fr 1fr'}, gap: 2 }}>
      <Box sx={panelSx}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 2 }}>
          <Box>
            <Typography sx={{ fontWeight: 700 }}>Polski</Typography>
            <Typography variant="caption" color="text.secondary">
              Podstawowa wersja językowa
            </Typography>
          </Box>
          <LanguageChip language="pl" />
        </Box>

        <TextField
          label="Tytuł quizu"
          value={titlePl}
          onChange={(event) => setTitlePl(event.target.value)}
          disabled={disabled}
          required
          fullWidth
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
        />
      </Box>

      <Box sx={panelSx}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 2 }}>
          <Box>
            <Typography sx={{ fontWeight: 700 }}>English</Typography>
            <Typography variant="caption" color="text.secondary">
              English version of the quiz
            </Typography>
          </Box>
          <LanguageChip language="en" />
        </Box>

        <TextField
          label="Quiz title"
          value={titleEn}
          onChange={(event) => setTitleEn(event.target.value)}
          disabled={disabled}
          required
          fullWidth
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
        />
      </Box>
    </Box>
  )
}
