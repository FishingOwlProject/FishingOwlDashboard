import { AppBar, Avatar, Box, Button, colors, Toolbar, Typography } from "@mui/material";

export default function TopBar() {
  const isLoggedIn = true
  
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar 
        position="static"
        sx={{
          backgroundColor: colors.common['white']
        }}
        elevation={0}
      >
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            News
          </Typography>
          {
            isLoggedIn 
            ? <Avatar sx={{ bgcolor: colors.lightBlue['700'] }}>AV</Avatar>
            : <Button color="inherit" sx={{color: colors.common['black']}}>Login</Button>
          }
        </Toolbar>
      </AppBar>
    </Box>
  )
}