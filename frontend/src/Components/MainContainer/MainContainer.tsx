
import { Grid, Box } from "@mui/material";
import Sidebar from "../Sidebar/Sidebar";
import type React from "react";
import { useSidebar } from "../Sidebar/useSidebar";
import TopBar from "../TopBar/TopBar";

interface MainContainerProps {
  children?: React.ReactNode;
}

export default function MainContainer({
  children,
}: MainContainerProps) {
  const { drawerWidth } = useSidebar();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        pb: 6,
        backgroundColor: "background.default",
        width: "100%",
      }}
    >
      <TopBar />
      <Sidebar />

      <Box
        component="main"
        sx={{
          ml: {
            xs: 0,
            sm: `${drawerWidth}px`,
          },
          width: {
            xs: "100%",
            sm: `calc(100% - ${drawerWidth}px)`,
          },
          pt: {
            xs: 8,
            sm: 3,
          },
          mt: {
            xs: 3,
            sm: 0,
          },
          px: {
            xs: 2,
            sm: 3,
            lg: 4,
            xl: 5,
          },
          boxSizing: "border-box",
          minWidth: 0,
        }}
      >
        <Box
          sx={{
            width: "100%",
            maxWidth: 1900,
            mx: "auto",
            display: "flex",
            flexDirection: "column",
            gap: 4,
            alignItems: "stretch",
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}
