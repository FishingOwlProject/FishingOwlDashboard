
import { AppBar, Drawer, IconButton, Toolbar } from '@mui/material'
import { useSidebar } from './useSidebar'
import MenuIcon from '@mui/icons-material/Menu'

export default function MobileSidebar() {
  const { drawer, drawerWidth, handleDrawerToggle, mobileOpen } =
    useSidebar()

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          display: {
            xs: 'block',
            sm: 'none',
          },
          bgcolor: 'background.paper',
          color: 'text.primary',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Toolbar>
          <IconButton
            aria-label="Otwórz menu"
            onClick={handleDrawerToggle}
            sx={{ color: 'text.primary' }}
          >
            <MenuIcon />
          </IconButton>
          <Toolbar sx={{ minHeight: 'auto', pl: 1 }}>
            Panel administratora
          </Toolbar>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        sx={{
          display: {
            xs: 'block',
            sm: 'none',
          },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: drawerWidth,
            bgcolor: 'background.paper',
            borderRight: '1px solid',
            borderColor: 'divider',
          },
        }}
      >
        {drawer}
      </Drawer>
    </>
  )
}
