import { Typography } from "@mui/material";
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
    <>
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
    </>
  )
}