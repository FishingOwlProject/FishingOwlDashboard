import { Typography } from "@mui/material";
import MainContainer from "../Components/MainContainer/MainContainer";
import FishCreateForm from "../Components/FishCreateForm/FishCreateForm";

export default function SamplePage() {
  return (
    <MainContainer>
        <Typography variant='h1'>
          Fish Page
        </Typography>
        <FishCreateForm />
    </MainContainer>
  )
}