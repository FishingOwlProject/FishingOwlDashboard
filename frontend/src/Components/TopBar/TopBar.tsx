
import {
  AppBar,
  Avatar,
  Box,
  Button,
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
        borderBottom: '1px solid',
        borderColor: 'divider',
        pl: {
          xs: 0,
          sm: '260px',
        },
      }}
    >
      <Toolbar
        sx={{
          minHeight: 76,
          px: {
            xs: 2,
            sm: 3,
          },
        }}
      >
        <Box sx={{ flexGrow: 1 }}>
          <Typography
            variant="h6"
            sx={{ fontWeight: 700, letterSpacing: 0.2 }}
          >
            FishingOwl
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Panel administratora
          </Typography>
        </Box>

        {isLoggedIn ? (
          <Avatar
            sx={{
              width: 38,
              height: 38,
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            AV
          </Avatar>
        ) : (
          <Button color="primary" variant="contained">
            Zaloguj się
          </Button>
        )}
      </Toolbar>
    </AppBar>
  )
}
