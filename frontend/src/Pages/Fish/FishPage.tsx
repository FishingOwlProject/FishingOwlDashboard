import PageLayout from '../../Components/Page/PageLayout'
import FishDataTable from './components/FishTable/FishDataTable'

export default function FishPage() {
  return (
    <PageLayout title="Zarządzanie rybami" description="Dodawaj, edytuj i zarządzaj bazą ryb.">
      <FishDataTable />
    </PageLayout>
  )
}
