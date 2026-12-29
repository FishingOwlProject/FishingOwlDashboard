
import { Drawer } from '@mui/material'
import { useSidebar } from './useSidebar'

export default function DesktopSidebar() {
  const { drawer, drawerWidth } = useSidebar()

  return (
    <Drawer
      variant="permanent"
      open
      sx={{
        display: {
          xs: 'none',
          sm: 'block',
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
  )
}
