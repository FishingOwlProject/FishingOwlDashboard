import { Typography } from "@mui/material";
import MainContainer from "../../Components/MainContainer/MainContainer";
import UpdateFishForm from "./components/FishForms/Update/UpdateFishForm";

type UpdateFishPageProps = {
  fishId: number
  language: string
}

export default function UpdateFishPage({
  fishId,
  language
}: UpdateFishPageProps) {
  return (
    <MainContainer>
      <Typography 
        variant='h1' 
        sx={{
          fontWeight: 400
        }}
      >
        Edytuj rybę
      </Typography>
      <UpdateFishForm 
        language={language}
        fishId={fishId}
      />
    </MainContainer>
  )
}