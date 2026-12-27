import { Grid, Paper, Skeleton, Stack } from '@mui/material'

export default function ArticlesPageLoading() {
  return (
    <Grid container spacing={3}>
      {Array.from({ length: 6 }).map((_, index) => (
        <Grid
          key={index}
          size={{ xs: 12, sm: 6, md: 4 }}
        >
          <Paper
            elevation={2}
            sx={{ p: 2, height: '100%' }}
          >
            <Stack spacing={2}>
              <Skeleton
                variant="text"
                width="75%"
                height={36}
              />

              <Stack direction="row" spacing={1}>
                <Skeleton
                  variant="rounded"
                  width={65}
                  height={24}
                />

                <Skeleton
                  variant="rounded"
                  width={85}
                  height={24}
                />
              </Stack>

              <Skeleton variant="text" width="100%" />
              <Skeleton variant="text" width="90%" />
              <Skeleton variant="text" width="65%" />

              <Stack
                direction="row"
                spacing={1}
                sx={{ justifyContent: 'flex-end' }}
              >
                <Skeleton
                  variant="rounded"
                  width={75}
                  height={36}
                />

                <Skeleton
                  variant="rounded"
                  width={75}
                  height={36}
                />
              </Stack>
            </Stack>
          </Paper>
        </Grid>
      ))}
    </Grid>
  )
}