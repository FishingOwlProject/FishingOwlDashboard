import QuizDataTable from './components/QuizDataTable'
import PageLayout from '../../Components/Page/PageLayout'

export default function QuizPage() {
  return (
    <PageLayout
      title='Zarządzaj quizami'
      description='Twórz, edytuj i zarządzaj quizami edukacyjnymi'
    >
      <QuizDataTable />
    </PageLayout>
  )
}
