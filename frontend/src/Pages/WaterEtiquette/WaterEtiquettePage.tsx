import WaterEtiquetteDataTable from './WaterEtiquetteTable/WaterEtiquetteDataTable'
import PageLayout from '../../Components/Page/PageLayout'

export default function WaterEtiquettePage() {
  return (
   <PageLayout
    title='Jak zachować się nad wodą'
    description='Dodawaj i zarządzaj poradami dotyczącymi zachowania nad wodą.'
   >
    <WaterEtiquetteDataTable />
   </PageLayout>
  )
}
