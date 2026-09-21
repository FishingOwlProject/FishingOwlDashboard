import AddIcon from '@mui/icons-material/Add';
import { Typography } from "@mui/material";
import MainContainer from '../../Components/MainContainer/MainContainer';
import { ButtonLink } from '../../Components/Links/ButtonLink';
// import FishTable from './FishTable/FishTable';
import FishDataTable from './FishTable/FishDataTable';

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
      {/* <FishTable /> */}
      <FishDataTable />
    </MainContainer>
  )
}