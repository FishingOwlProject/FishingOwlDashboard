import MaterialDataTable from './MaterialDataTable'
import PageLayout from '../../Components/Page/PageLayout'

export default function MaterialPage() {
  return (
    <PageLayout
      title='Zarządzanie materiałami'
      description='Dodawaj i zarządzaj materiałami edukacyjnymi.'
    >
      <MaterialDataTable />
    </PageLayout>
  )
}