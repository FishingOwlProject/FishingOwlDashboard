import AddIcon from '@mui/icons-material/Add'
import { Typography } from '@mui/material'
import MainContainer from '../../Components/MainContainer/MainContainer'
import { ButtonLink } from '../../Components/Links/ButtonLink'
import RecipeDataTable from './RecipeTable/RecipeDataTable'

export default function RecipePage() {
  return (
    <MainContainer>
      <Typography variant='h1'>
        Zarządzanie przepisami
      </Typography>

      <ButtonLink
        variant='contained'
        size='large'
        startIcon={<AddIcon />}
        to='/recipe/create'
      >
        Dodaj przepis
      </ButtonLink>

      <RecipeDataTable />
    </MainContainer>
  )
}