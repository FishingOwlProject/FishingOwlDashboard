import { Typography } from "@mui/material";
import MainContainer from "../../Components/MainContainer/MainContainer";
import FishForm from "./FishForm/FishForm";

export default function FishCreatePage() {
  return (
    <MainContainer>
      <Typography 
        variant='h1' 
        sx={{
          fontWeight: 400
        }}
      >
        Create Fish
      </Typography>
      <FishForm />
    </MainContainer>
  )
}