import { Grid } from "@mui/material";
import Sidebar from "../Sidebar/Sidebar";
import type React from "react";

interface MainContainerProps {
  children?: React.ReactNode;
}

export default function MainContainer({
  children,
}: MainContainerProps) {
  return (
    <Grid
      container
      sx={{
        minHeight: "100vh",
      }}
    >
      <Sidebar />

      <Grid
        size={12}
        sx={{
          ml: {
            xs: 0,
            sm: "240px",
          },
          width: {
            xs: "100%",
            sm: "calc(100% - 240px)",
          },
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          pt: {
            xs: 8,
            sm: 0,
          },
        }}
      >
        {children}
      </Grid>
    </Grid>
  );
}