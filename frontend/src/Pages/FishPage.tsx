import { Typography } from "@mui/material";
import MainContainer from "../Components/MainContainer/MainContainer";
import FishAddForm from "../Components/FishAddForm/FishAddForm";

export default function SamplePage() {
  return (
    <MainContainer>
        <Typography variant='h1'>
          Fish Page
        </Typography>
        <FishAddForm />
    </MainContainer>
  )
}