import List from '@mui/material/List';
import FolderIcon from '@mui/icons-material/Folder'
import PhishingIcon from '@mui/icons-material/Phishing';
import WaterIcon from '@mui/icons-material/Water'
import FishingMethodIcon from '@mui/icons-material/AutoStories'
import SidebarLink from './SidebarLink';
import Person2Icon from '@mui/icons-material/Person2';
import FrontHandIcon from '@mui/icons-material/FrontHand';
import ArticleIcon from '@mui/icons-material/Article';
import { useAuth } from '../../auth/auth';
import QuizIcon from '@mui/icons-material/Quiz'

export default function SidebarLinks() {
  const { isAuthenticated } = useAuth()
  
  return (
    <nav aria-label="Menu główne">
      <List>
        {
          isAuthenticated ?
            <>
              <SidebarLink 
                to='/fish'
                text='Ryby'
                icon={PhishingIcon}
              />

              <SidebarLink
                to='/fishingMethod'
                text='Metody połowu'
                icon={FishingMethodIcon}
              />

              <SidebarLink
                to='/ecoTip'
                text='Jak zachować się nad wodą'
                icon={WaterIcon}
              />
      
              <SidebarLink 
                to="/material" 
                text="Materiały" 
                icon={FolderIcon} 
              />

              <SidebarLink 
                to="/quiz" 
                text="Quizy" 
                icon={QuizIcon} 
              />

              <SidebarLink 
                to="/protectedCatch" 
                text="Obchodzenie się z rybami chronionymi" 
                icon={FrontHandIcon} 
              />
              <SidebarLink 
                to="/articles" 
                text="Artykuły" 
                icon={ArticleIcon} 
              />
            </>
          : null
        }

        {
          isAuthenticated ? 
            null :
            <SidebarLink 
                to='/login'
                text='Logowanie'
                icon={Person2Icon}
              />
        }
      </List>
    </nav>
  )
}