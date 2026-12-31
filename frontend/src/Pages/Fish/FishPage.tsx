import PageLayout from '../../Components/Page/PageLayout'
import FishDataList from './components/FishDataList/FishDataList'

export default function FishPage() {
  return (
    <PageLayout title="Zarządzanie rybami" description="Dodawaj, edytuj i zarządzaj bazą ryb.">
      <FishDataList />
    </PageLayout>
  )
}
