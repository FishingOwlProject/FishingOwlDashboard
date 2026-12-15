import { Button, MenuItem, Stack, TextField } from '@mui/material'
import { useState } from 'react'

type RecipeSectionInputProps = {
  label: string
  value: string
  onChange: (value: string) => void
  onBlur: () => void
  options?: string[]
}

export default function RecipeSectionInput({
  label,
  value,
  onChange,
  onBlur,
  options,
}: RecipeSectionInputProps) {
  const [textMode, setTextMode] = useState(false)
  const rows = value.split(/\r?\n/)

  const changeRow = (index: number, nextValue: string) => {
    const nextRows = [...rows]
    nextRows[index] = nextValue
    onChange(nextRows.join('\n'))
  }

  return (
    <Stack spacing={1.5}>
      {textMode ? (
        <TextField
          label={label}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
          multiline
          minRows={3}
          fullWidth
        />
      ) : (
        rows.map((row, index) => (
          <Stack key={index} direction="row" spacing={1}>
            {options ? (
              <TextField
                select
                fullWidth
                label={`${label} ${index + 1}`}
                value={row}
                onChange={(event) => changeRow(index, event.target.value)}
                onBlur={onBlur}
              >
                <MenuItem value="">Wybierz rybę</MenuItem>

                {row !== '' && !options.includes(row) && (
                  <MenuItem value={row}>{row}</MenuItem>
                )}

                {options.map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </TextField>
            ) : (
              <TextField
                fullWidth
                label={`${label} ${index + 1}`}
                value={row}
                onChange={(event) => changeRow(index, event.target.value)}
                onBlur={onBlur}
              />
            )}

            {rows.length > 1 && (
              <Button
                type="button"
                color="error"
                onClick={() => {
                  const remainingRows = rows.filter(
                    (_, position) => position !== index,
                  )
                  onChange(remainingRows.join('\n'))
                }}
              >
                Usuń
              </Button>
            )}
          </Stack>
        ))
      )}

      <Stack
        direction="row"
        spacing={1}
        useFlexGap
        sx={{
          alignItems: 'center',
          justifyContent: 'center',
          flexWrap: 'wrap',
          bgcolor: 'action.hover',
          borderRadius: 1,
          p: 1,
        }}
      >
        {!textMode && (
          <Button
            type="button"
            onClick={() => onChange([...rows, ''].join('\n'))}
          >
            Dodaj pozycję
          </Button>
        )}

        <Button
          type="button"
          onClick={() => setTextMode((previous) => !previous)}
        >
          {textMode ? 'Rozdziel na osobne pozycje' : 'Wpisz jako jeden tekst'}
        </Button>
      </Stack>
    </Stack>
  )
}