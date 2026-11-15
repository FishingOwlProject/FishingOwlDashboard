import { Typography } from '@mui/material'
import { useParams } from '@tanstack/react-router'

import MainContainer from '../../Components/MainContainer/MainContainer'
import UpdateRecipeForm from './RecipeForms/Update/UpdateRecipeForm'

export default function UpdateRecipePage() {
  const { id } = useParams({
    from: '/recipe/$id/update',
  })

  return (
    <MainContainer>
      <Typography
        variant='h1'
        sx={{
          fontWeight: 400,
        }}
      >
        Edytuj przepis
      </Typography>

      <UpdateRecipeForm recipeId={Number(id)} />
    </MainContainer>
  )
}