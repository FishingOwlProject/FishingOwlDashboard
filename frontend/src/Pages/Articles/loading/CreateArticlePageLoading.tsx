import {
  Paper,
  Skeleton,
  Stack,
} from '@mui/material'

export default function CreateArticlePageLoading() {
  return (
    <Paper
      elevation={2}
      sx={{
        py: 4,
        px: 6,
        width: {
          sm: '100%',
          md: '70%',
        },
      }}
    >
      <Stack spacing={3}>
        <Skeleton
          variant="text"
          width={220}
          height={36}
        />

        <Skeleton
          variant="rounded"
          width="100%"
          height={56}
        />

        <Skeleton
          variant="rounded"
          width="100%"
          height={56}
        />

        <Stack
          direction="row"
          spacing={1}
          sx={{ alignItems: 'center' }}
        >
          <Skeleton
            variant="rounded"
            width={38}
            height={22}
          />

          <Skeleton
            variant="text"
            width={150}
            height={28}
          />
        </Stack>

        <Skeleton
          variant="text"
          width={180}
          height={36}
        />

        <Skeleton
          variant="rounded"
          width="100%"
          height={350}
        />

        <Stack
          direction="row"
          sx={{ justifyContent: 'flex-end' }}
        >
          <Skeleton
            variant="rounded"
            width={160}
            height={42}
          />
        </Stack>
      </Stack>
    </Paper>
  )
}