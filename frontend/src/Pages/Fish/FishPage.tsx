import AddIcon from '@mui/icons-material/Add';
import { Typography } from "@mui/material";
import { ButtonLink } from '../../Components/Links/ButtonLink';
import FishDataTable from './components/FishTable/FishDataTable';

export default function FishPage() {
  return (
    <>
      <Typography variant='h1'>
        Zarządzanie rybami
      </Typography>
      <ButtonLink
        variant='contained'
        size='large'
        startIcon={<AddIcon/>}
        to='/fish/create'
      >
        Dodaj rybę
      </ButtonLink>
      
      <FishDataTable />      
    </>
  )
}