import { Typography } from "@mui/material";
import CreateFishForm from "./components/FishForms/Create/CreateFishForm";

export default function FishCreatePage() {
  return (
    <>
      <Typography 
        variant='h1' 
        sx={{
          fontWeight: 400
        }}
      >
        Dodaj rybę
      </Typography>
      <CreateFishForm />
    </>
  )
}