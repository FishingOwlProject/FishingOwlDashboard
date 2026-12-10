import { Typography } from "@mui/material";
import MainContainer from "../../Components/MainContainer/MainContainer";
import CreateFishForm from "./components/FishForms/Create/CreateFishForm";

export default function FishCreatePage() {
  return (
    <MainContainer>
      <Typography 
        variant='h1' 
        sx={{
          fontWeight: 400
        }}
      >
        Dodaj rybę
      </Typography>
      <CreateFishForm />
    </MainContainer>
  )
}