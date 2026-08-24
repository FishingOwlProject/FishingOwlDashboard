import { Container, Typography } from "@mui/material";
import MainContainer from "../Components/MainContainer/MainContainer";

export default function SamplePage() {
  return (
    <MainContainer>
      <Container>
        <Typography variant='h1'>
          Sample Page
        </Typography>
      </Container>
    </MainContainer>
  )
}