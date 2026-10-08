import List from '@mui/material/List';
import PhishingIcon from '@mui/icons-material/Phishing';
import RestaurantIcon from '@mui/icons-material/Restaurant';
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

        <SidebarLink
          to='/recipe'
          text='Recipes'
          icon={RestaurantIcon}
        />
      </List>
    </nav>
  )
}