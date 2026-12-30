
import { Box } from '@mui/material'
import { useState } from 'react'
import SidebarLinks from './SidebarLinks'

const drawer = (
  <Box
    component="aside"
    sx={{
      bgcolor: 'background.paper',
      height: '100%',
      py: 3,
      borderRight: '1px solid',
      borderColor: 'divider',
      display: 'flex',
      flexDirection: 'column',
    }}
  >
    <SidebarLinks />
  </Box>
)

export const useSidebar = () => {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleDrawerToggle = () => {
    setMobileOpen((prev) => !prev)
  }

  const drawerWidth = 240

  return {
    drawer,
    mobileOpen,
    drawerWidth,
    handleDrawerToggle,
  }
}
