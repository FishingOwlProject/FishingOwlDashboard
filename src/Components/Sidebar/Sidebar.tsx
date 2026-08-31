import { useState } from "react";
import {
  AppBar,
  Box,
  Divider,
  Drawer,
  IconButton,
  Toolbar,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import SidebarLinks from "./SidebarLinks";

const drawerWidth = 240;

export default function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen((prev) => !prev);
  };

  const drawer = (
    <Box
      component="aside"
      sx={{
        bgcolor: "background.paper",
        height: "100%",
      }}
    >
      <Toolbar />
      <Divider />
      <SidebarLinks />
    </Box>
  );

  return (
    <>
      {/* Mobile hamburger */}
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          display: {
            xs: "block",
            sm: "none",
          },
          backgroundColor: "transparent",
        }}
      >
        <Toolbar>
          <IconButton
            aria-label="open navigation"
            onClick={handleDrawerToggle}
            sx={{
              color: "text.primary",
            }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        sx={{
          display: {
            xs: "block",
            sm: "none",
          },
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: drawerWidth,
          },
        }}
      >
        {drawer}
      </Drawer>

      {/* Desktop sidebar */}
      <Drawer
        variant="permanent"
        open
        sx={{
          display: {
            xs: "none",
            sm: "block",
          },
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: drawerWidth,
          },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
}
