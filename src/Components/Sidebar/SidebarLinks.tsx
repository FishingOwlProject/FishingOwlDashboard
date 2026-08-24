import List from '@mui/material/List';
import InboxIcon from '@mui/icons-material/Inbox';
import DraftsIcon from '@mui/icons-material/Drafts';
import SidebarLink from './SidebarLink';

export default function SidebarLinks() {
  return (
    <nav aria-label="sample sample2">
      <List>
        <SidebarLink 
          to='/sample'
          text='Sample Page 1'
          icon={DraftsIcon}
        />

        <SidebarLink 
          to='/sample2'
          text='Sample Page 2'
          icon={InboxIcon}
        />     
      </List>
    </nav>
  )
}