import { useState, type FormEvent } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { Alert, Box, MenuItem, Stack, TextField, Typography } from '@mui/material'

import { materialFilesQueryKey } from '../../Api/material/materialFiles'
import { uploadMaterial } from '../../Api/material/uploadMaterial'
import FormBase from '../../Components/Form/FormBase'
import FormRow from '../../Components/Form/FormRow'
import { ButtonLink } from '../../Components/Links/ButtonLink'
import MainContainer from '../../Components/MainContainer/MainContainer'

export default function CreateMaterialPage() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (pending) return

    const data = new FormData(event.currentTarget)

    setPending(true)
    setError('')

    try {
      await uploadMaterial(data)
      await queryClient.invalidateQueries({ queryKey: materialFilesQueryKey })

      await navigate({
        to: '/material',
        search: { added: true },
        replace: true,
      })
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : 'Nie udało się dodać materiału.',
      )
    } finally {
      setPending(false)
    }
  }

  return (
    <MainContainer>
      <Typography variant="h1" sx={{ fontWeight: 400 }}>
        Dodaj materiał
      </Typography>

      {error && <Alert severity="error">{error}</Alert>}

      <FormBase
        onSubmit={handleSubmit}
        loading={pending}
        buttonText="Dodaj materiał"
      >
        <h3>Wersja polska</h3>

        <FormRow>
          <TextField
            name="title_pl"
            label="Tytuł po polsku"
            variant="filled"
            required
          />
        </FormRow>

        <FormRow>
          <TextField
            name="description_pl"
            label="Opis po polsku"
            variant="filled"
            multiline
            minRows={6}
            required
          />
        </FormRow>

        <h3>Wersja angielska</h3>

        <FormRow>
          <TextField
            name="title_en"
            label="Tytuł po angielsku"
            variant="filled"
            required
          />
        </FormRow>

        <FormRow>
          <TextField
            name="description_en"
            label="Opis po angielsku"
            variant="filled"
            multiline
            minRows={6}
            required
          />
        </FormRow>

        <FormRow>
          <TextField select name="level" label="Poziom" defaultValue="beginner">
            <MenuItem value="beginner">Początkujący</MenuItem>
            <MenuItem value="advanced">Zaawansowany</MenuItem>
          </TextField>
        </FormRow>

        <Stack spacing={1}>
          <label htmlFor="material-file">Plik PDF, MP4 lub zdjęcie</label>

          <Box
            component="input"
            id="material-file"
            name="file"
            type="file"
            accept=".pdf,.mp4,.jpg,.jpeg,.png,.webp"
            required
            sx={{
              '&::file-selector-button': {
                color: '#000',
                backgroundColor: '#e0e0e0',
                border: '1px solid #bdbdbd',
                borderRadius: 1,
                px: 1.5,
                py: 0.75,
                mr: 1.5,
                cursor: 'pointer',
              },
            }}
          />
        </Stack>
      </FormBase>

      <ButtonLink to="/material" variant="outlined">
        Wróć do materiałów
      </ButtonLink>
    </MainContainer>
  )
}