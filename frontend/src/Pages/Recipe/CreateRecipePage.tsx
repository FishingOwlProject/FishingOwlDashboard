import { Typography } from "@mui/material"
import MainContainer from "../../Components/MainContainer/MainContainer"
import CreateRecipeForm from "./RecipeForms/Create/CreateRecipeForm"

export default function RecipeCreatePage() {
  return (
    <MainContainer>
      <Typography
        variant='h1'
        sx={{
          fontWeight: 400
        }}
      >
        Dodaj przepis
      </Typography>

      <CreateRecipeForm />
    </MainContainer>
  )
}