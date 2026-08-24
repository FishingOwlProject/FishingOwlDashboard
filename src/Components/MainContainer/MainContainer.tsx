import { Grid } from "@mui/material";
// import SamplePage from "../../Pages/SamplePage";
import Sidebar from "../Sidebar/Sidebar";
import type React from "react";

interface MainContainerProps {
  children?: React.ReactNode
}

export default function MainContainer({ children }: MainContainerProps) {
  return (
    <Grid container spacing={2}>
      <Grid size={4}>
        <Sidebar />
      </Grid>
      
      <Grid size={8}>
        { children }
      </Grid>
    </Grid>
  )
}