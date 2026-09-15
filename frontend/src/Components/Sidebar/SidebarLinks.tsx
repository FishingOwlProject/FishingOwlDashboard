import List from '@mui/material/List';
import PhishingIcon from '@mui/icons-material/Phishing';
import SidebarLink from './SidebarLink';

export default function SidebarLinks() {
  return (
    <nav aria-label="sample sample2">
      <List>
        <SidebarLink 
          to='/fish'
          text='Fish'
          icon={PhishingIcon}
        />
      </List>
    </nav>
  )
}