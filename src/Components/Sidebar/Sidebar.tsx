import Box from '@mui/material/Box';
import SidebarLinks from './SidebarLinks';

export default function Sidebar() {
 return (
    <Box sx={{ 
      width: '100%', 
      maxWidth: '20vw', 
      bgcolor: 'background.paper', 
      borderRight: '1px solid gray',
      minHeight: '100vh' 
    }}>
      <SidebarLinks />
    </Box>
  )
}