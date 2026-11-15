import List from '@mui/material/List';
import PhishingIcon from '@mui/icons-material/Phishing';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import SidebarLink from './SidebarLink';

export default function SidebarLinks() {
  return (
    <nav aria-label="Menu główne">
      <List>
        <SidebarLink 
          to='/fish'
          text='Ryby'
          icon={PhishingIcon}
        />

        <SidebarLink
          to='/recipe'
          text='Przepisy'
          icon={RestaurantIcon}
        />
      </List>
    </nav>
  )
}