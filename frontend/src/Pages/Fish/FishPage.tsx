import AddIcon from '@mui/icons-material/Add';
import { Typography } from "@mui/material";
import MainContainer from '../../Components/MainContainer/MainContainer';
import { ButtonLink } from '../../Components/Links/ButtonLink';
import FishTable from './FishTable/FishTable';

export default function FishPage() {
  
  return (
    <MainContainer>
      <Typography variant='h1'>
        Fish Management
      </Typography>
      <ButtonLink
        variant='contained'
        size='large'
        startIcon={<AddIcon/>}
        to='/fish/create'
      >
        Create Fish
      </ButtonLink>
      <FishTable />
    </MainContainer>
  )
}