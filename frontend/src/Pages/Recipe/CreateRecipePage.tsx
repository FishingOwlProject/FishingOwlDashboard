import { Typography } from "@mui/material"
import CreateRecipeForm from "./RecipeForms/Create/CreateRecipeForm"

export default function RecipeCreatePage() {
  return (
    <>
      <Typography
        variant='h1'
        sx={{
          fontWeight: 400
        }}
      >
        Dodaj przepis
      </Typography>

      <CreateRecipeForm />
    </>
  )
}