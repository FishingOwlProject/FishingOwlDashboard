import { Typography } from "@mui/material";
import MainContainer from "../../Components/MainContainer/MainContainer";
import FishCreateForm from "./FishCreateForm/FishCreateForm";

export default function FishCreatePage() {
  return (
    <MainContainer>
      <Typography variant='h1'>
        Create Fish
      </Typography>
      <FishCreateForm />
    </MainContainer>
  )
}