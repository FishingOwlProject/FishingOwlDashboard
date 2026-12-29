
import {
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from '@mui/material'

import type { OverridableComponent } from '@mui/material/OverridableComponent'
import type { SvgIconTypeMap } from '@mui/material/SvgIcon'

import {
  Link,
  useRouterState,
  type ToOptions,
} from '@tanstack/react-router'

type SidebarIcon = OverridableComponent<SvgIconTypeMap<{}, 'svg'>>

interface SidebarLinkProps extends ToOptions {
  text: string
  icon: SidebarIcon
}

export default function SidebarLink({
  text,
  icon: Icon,
  ...props
}: SidebarLinkProps) {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })

  const isActive =
    pathname === props.to ||
    (typeof props.to === 'string' &&
      props.to !== '/' &&
      pathname.startsWith(`${props.to}/`))

  return (
    <ListItem disablePadding sx={{ mb: 0.5 }}>
      <Link
        {...props}
        style={{
          color: 'inherit',
          textDecoration: 'none',
          width: '100%',
        }}
      >
        <ListItemButton
          selected={isActive}
          sx={{
            mx: 1.5,
            px: 2,
            py: 1.2,
            borderRadius: 2,
            transition: 'all 0.2s ease',

            '& .MuiListItemIcon-root': {
              minWidth: 42,
              color: isActive ? 'primary.main' : 'text.secondary',
            },

            '& .MuiListItemText-primary': {
              fontSize: '0.9rem',
              fontWeight: isActive ? 600 : 400,
              color: isActive ? 'primary.main' : 'text.secondary',
            },

            '&:hover': {
              backgroundColor: 'action.hover',
            },

            '&.Mui-selected': {
              backgroundColor: 'rgba(93, 135, 255, 0.13)',
            },

            '&.Mui-selected:hover': {
              backgroundColor: 'rgba(93, 135, 255, 0.2)',
            },
          }}
        >
          <ListItemIcon>
            <Icon />
          </ListItemIcon>

          <ListItemText primary={text} />
        </ListItemButton>
      </Link>
    </ListItem>
  )
}
