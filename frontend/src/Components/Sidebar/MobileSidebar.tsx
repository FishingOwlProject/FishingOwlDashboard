import { AppBar, Drawer, IconButton, Toolbar } from "@mui/material"
import { useSidebar } from "./useSidebar"
import MenuIcon from '@mui/icons-material/Menu'

export default function MobileSidebar() {
  const { drawer, drawerWidth, handleDrawerToggle, mobileOpen } = useSidebar()

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          display: {
            xs: "block",
            sm: "none",
          },
          backgroundColor: "transparent",
        }}
      >
        <Toolbar>
          <IconButton
            aria-label="open navigation"
            onClick={handleDrawerToggle}
            sx={{
              color: "text.primary",
            }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>
      
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        sx={{
          display: {
            xs: "block",
            sm: "none",
          },
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: drawerWidth,
          },
        }}
      >
        {drawer}
      </Drawer>
    </>

  )
}