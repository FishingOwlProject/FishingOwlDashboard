import { Grid } from "@mui/material";
import SamplePage from "../../Pages/SamplePage";
import Sidebar from "../Sidebar/Sidebar";

export default function MainContainer() {
  return (
    <Grid container spacing={2}>
      <Grid size={4}>
        <Sidebar />
      </Grid>
      <Grid size={8}>
        <SamplePage />
      </Grid>
    </Grid>
  )
}