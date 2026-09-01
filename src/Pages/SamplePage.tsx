import { Typography } from "@mui/material";
import MainContainer from "../Components/MainContainer/MainContainer";
import SamplePageForm from "../Components/SamplePageForm/SamplePageForm";

export default function SamplePage() {
  return (
    <MainContainer>
        <Typography variant='h1'>
          Sample Page
        </Typography>
        <SamplePageForm />
    </MainContainer>
  )
}