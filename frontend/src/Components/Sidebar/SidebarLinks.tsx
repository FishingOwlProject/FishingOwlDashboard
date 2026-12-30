
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import FolderIcon from '@mui/icons-material/Folder'
import PhishingIcon from '@mui/icons-material/Phishing'
import WaterIcon from '@mui/icons-material/Water'
import FishingMethodIcon from '@mui/icons-material/AutoStories'
import Person2Icon from '@mui/icons-material/Person2'
import ArticleIcon from '@mui/icons-material/Article'
import LogoutIcon from '@mui/icons-material/Logout'
import QuizIcon from '@mui/icons-material/Quiz'
import HomeIcon from '@mui/icons-material/Home'

import { useAuth } from '../../auth/auth'
import SidebarLink from './SidebarLink'
import { useNavigate } from '@tanstack/react-router'

export default function SidebarLinks() {
  const { isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    void navigate({
      to: '/login',
      search: {
        redirect: '/',
      },
    })
  }

  return (
    <nav
      aria-label="Menu główne"
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <List sx={{ flex: 1 }}>
        {isAuthenticated ? (
          <>
            <SidebarLink
              to="/home"
              text="Strona główna"
              icon={HomeIcon}
            />

            <SidebarLink
              to="/fish"
              text="Ryby"
              icon={PhishingIcon}
            />

            <SidebarLink
              to="/fishingMethod"
              text="Metody połowu"
              icon={FishingMethodIcon}
            />

            <SidebarLink
              to="/waterEtiquette"
              text="Jak zachować się nad wodą"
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
              to="/articles"
              text="Artykuły"
              icon={ArticleIcon}
            />
          </>
        ) : (
          <SidebarLink
            to="/login"
            text="Logowanie"
            icon={Person2Icon}
          />
        )}
      </List>

      {isAuthenticated && (
        <List sx={{ mt: 'auto', pb: 1 }}>
          <ListItem disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              onClick={handleLogout}
              sx={{
                mx: 1.5,
                px: 2,
                py: 1.2,
                borderRadius: 2,
                transition: 'all 0.2s ease',

                '& .MuiListItemIcon-root': {
                  minWidth: 42,
                  color: 'error.main',
                },

                '& .MuiListItemText-primary': {
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  color: 'error.main',
                },

                '&:hover': {
                  backgroundColor: 'rgba(250, 137, 107, 0.12)',
                },
              }}
            >
              <ListItemIcon>
                <LogoutIcon />
              </ListItemIcon>

              <ListItemText primary="Wyloguj się" />
            </ListItemButton>
          </ListItem>
        </List>
      )}
    </nav>
  )
}
