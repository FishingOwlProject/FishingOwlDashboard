import {
  AppBar,
  Avatar,
  Box,
  Button,
  colors,
  Toolbar,
  Typography,
} from '@mui/material'

export default function TopBar() {
  const isLoggedIn = true

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        bgcolor: 'background.paper',
        color: 'text.primary',
        borderBottom: 1,
        borderColor: 'divider',
        pl: {
          sm: '240px',
        },
      }}
    >
      <Toolbar
        sx={{
          pl: {
            xs: 8,
            sm: 3,
          },
        }}
      >
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h6">
            FishEdu
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Panel administratora
          </Typography>
        </Box>

        {isLoggedIn ? (
          <Avatar sx={{ bgcolor: colors.lightBlue[700] }}>
            AV
          </Avatar>
        ) : (
          <Button color="inherit">
            Zaloguj się
          </Button>
        )}
      </Toolbar>
    </AppBar>
  )
}