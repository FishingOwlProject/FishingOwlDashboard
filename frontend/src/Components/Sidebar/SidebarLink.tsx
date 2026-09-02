import {
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";

import type { OverridableComponent } from "@mui/material/OverridableComponent";
import type { SvgIconTypeMap } from "@mui/material/SvgIcon";

import { Link, type ToOptions } from "@tanstack/react-router";

type SidebarIcon = OverridableComponent<SvgIconTypeMap<{}, "svg">>;

interface SidebarLinkProps extends ToOptions {
  text: string;
  icon: SidebarIcon;
}

export default function SidebarLink({
  text,
  icon: Icon,
  ...props
}: SidebarLinkProps) {
  return (
    <ListItem disablePadding>
      <Link
        {...props}
        
        style={{
          color: "inherit",
          textDecoration: "none",
          width: "100%",
        }}
      >
        <ListItemButton>
          <ListItemIcon>
            <Icon />
          </ListItemIcon>

          <ListItemText primary={text} />
        </ListItemButton>
      </Link>
    </ListItem>
  );
}