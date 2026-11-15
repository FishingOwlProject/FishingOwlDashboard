import { Typography } from "@mui/material";
import MainContainer from "../../Components/MainContainer/MainContainer";
import UpdateFishForm from "./FishForms/Update/UpdateFishForm";

type UpdateFishPageProps = {
  fishId: number
}

export default function UpdateFishPage({
  fishId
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
        fishId={fishId}
      />
    </MainContainer>
  )
}