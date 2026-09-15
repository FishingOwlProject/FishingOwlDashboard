import { Container, Grid, Stack } from "@mui/material";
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
      sx={{
        minHeight: "100vh",
        pb: 6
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
            xs: "90%",
            sm: "calc(100% - 240px)",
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