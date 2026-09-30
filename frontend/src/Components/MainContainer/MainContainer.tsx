import { colors, Container, Grid, Stack } from "@mui/material";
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
  const { drawerWidth } = useSidebar()

  return (
    <Grid
      sx={{
        minHeight: "100vh",
        pb: 6,
        backgroundColor: colors.grey['100'],
      }}
    >
      <TopBar />
      <Sidebar />
      <Grid
        size={12}
        sx={{
          ml: {
            xs: 0,
            sm: "240px",
          },
          width: {
            xs: "90%",
            sm: `calc(100% - ${drawerWidth}px)`,
          },
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          pt: {
            xs: 8,
            sm: 0,
          },
          mt: 3
        }}
      >
        <main
          style={{
            paddingInline: 32,
            width: '100%',
          }}
        >
          <Container
            sx={{
              maxWidth: {
                md: 'lg',
                sm: 'sm'
              }
            }}
          >
            <Stack
              direction='column'
              spacing={4}
              sx={{
                alignItems: 'center'
              }}    
            >
              { children }
            </Stack>
          </Container>
        </main>
      </Grid>
    </Grid>
  );
}